"use client";
import { useState } from "react";
import { browserClient, normalizeMobile } from "@/lib/supabaseBrowser";
const inp = "border border-champagne bg-white px-3 py-2 w-full";
export default function Wholesale() {
  const [f, setF] = useState({ name: "", whatsapp: "", message: "" });
  const [msg, setMsg] = useState(""); const [done, setDone] = useState(false); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg("");
    const db = browserClient(); const wa = normalizeMobile(f.whatsapp);
    if (f.name.trim().length < 2) return setMsg("Please enter your name.");
    if (!wa) return setMsg("Enter a valid 10-digit WhatsApp number.");
    if (!db) return setMsg("This form is not available yet. Please check back soon.");
    setBusy(true);
    const { error } = await db.from("wholesale_requests").insert({ name: f.name.trim(), whatsapp: wa, message: f.message.trim() || null });
    setBusy(false);
    if (error) return setMsg("Could not send your request. Please try again.");
    setDone(true);
  }
  if (done) return <div className="max-w-md mx-auto px-4 mt-10"><h1 className="text-4xl mb-4">Thank you</h1><p>We have your request and will reach out on WhatsApp soon.</p></div>;
  return (
    <div className="max-w-md mx-auto px-4 mt-10">
      <h1 className="text-4xl mb-2">Wholesale enquiries</h1>
      <p className="mb-6 text-sm">Interested in buying at wholesale rates? Share your details and we will connect with you on WhatsApp.</p>
      <form onSubmit={submit} className="space-y-3">
        <input className={inp} placeholder="Your name" autoComplete="name" onChange={e => setF({ ...f, name: e.target.value })} />
        <input className={inp} placeholder="WhatsApp number" inputMode="tel" autoComplete="tel" onChange={e => setF({ ...f, whatsapp: e.target.value })} />
        <textarea className={inp} rows={3} maxLength={500} placeholder="What are you looking for? (optional)" onChange={e => setF({ ...f, message: e.target.value })} />
        {msg && <p role="alert" className="text-burgundy text-sm">{msg}</p>}
        <button disabled={busy} className="bg-burgundy text-ivory px-8 py-3 w-full disabled:opacity-60">{busy ? "Sending…" : "Request wholesale rates"}</button>
      </form>
    </div>);
}
