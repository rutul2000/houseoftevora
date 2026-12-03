"use client";
import { useEffect, useState } from "react";
import { browserClient, normalizeMobile } from "@/lib/supabaseBrowser";
const inp = "border border-champagne bg-white px-3 py-2 w-full";
export default function Account() {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [f, setF] = useState({ first: "", last: "", email: "", phone: "", password: "" });
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const [user, setUser] = useState<{ email?: string; meta?: any } | null>(null);
  const db = browserClient();
  useEffect(() => { db?.auth.getSession().then(({ data }) => { const u = data.session?.user; if (u) setUser({ email: u.email, meta: u.user_metadata }); }); }, []);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg("");
    if (!db) return setMsg("Accounts are not available yet. Please check back soon.");
    if (!/^\S+@\S+\.\S+$/.test(f.email) || f.password.length < 8) return setMsg("Enter a valid email and a password of at least 8 characters.");
    setBusy(true);
    if (mode === "up") {
      const phone = normalizeMobile(f.phone);
      if (!f.first.trim() || !f.last.trim()) { setBusy(false); return setMsg("Enter your first name and surname."); }
      if (!phone) { setBusy(false); return setMsg("Enter a valid 10-digit Indian mobile number."); }
      const { data, error } = await db.auth.signUp({ email: f.email, password: f.password, options: { data: { first_name: f.first.trim(), last_name: f.last.trim(), phone } } });
      setBusy(false);
      if (error) return setMsg(error.message);
      if (data.session) setUser({ email: data.user?.email, meta: data.user?.user_metadata });
      else setMsg("Account created. Check your email to confirm your address, then sign in.");
    } else {
      const { data, error } = await db.auth.signInWithPassword({ email: f.email, password: f.password });
      setBusy(false);
      if (error) return setMsg(error.message);
      setUser({ email: data.user.email, meta: data.user.user_metadata });
    }
  }
  if (user) return (
    <div className="max-w-md mx-auto px-4 mt-10">
      <h1 className="text-4xl mb-4">My account</h1>
      <p>{user.meta?.first_name} {user.meta?.last_name}</p><p className="text-sm">{user.email}</p><p className="text-sm">{user.meta?.phone}</p>
      <button onClick={async () => { await db?.auth.signOut(); setUser(null); }} className="mt-6 border border-burgundy text-burgundy px-6 py-3">Sign out</button>
    </div>);
  return (
    <div className="max-w-md mx-auto px-4 mt-10">
      <h1 className="text-4xl mb-4">{mode === "in" ? "Sign in" : "Create account"}</h1>
      <form onSubmit={submit} className="space-y-3">
        {mode === "up" && <>
          <div className="grid grid-cols-2 gap-3"><input className={inp} placeholder="First name" autoComplete="given-name" onChange={set("first")} /><input className={inp} placeholder="Surname" autoComplete="family-name" onChange={set("last")} /></div>
          <input className={inp} placeholder="Mobile number" inputMode="tel" autoComplete="tel" onChange={set("phone")} /></>}
        <input className={inp} type="email" placeholder="Email address" autoComplete="email" onChange={set("email")} />
        <input className={inp} type="password" placeholder="Password (8+ characters)" autoComplete={mode === "in" ? "current-password" : "new-password"} onChange={set("password")} />
        {msg && <p role="alert" className="text-burgundy text-sm">{msg}</p>}
        <button disabled={busy} className="bg-burgundy text-ivory px-8 py-3 w-full disabled:opacity-60">{busy ? "Please wait…" : mode === "in" ? "Sign in" : "Create account"}</button>
      </form>
      <button onClick={() => { setMode(mode === "in" ? "up" : "in"); setMsg(""); }} className="mt-4 text-sm underline">{mode === "in" ? "New here? Create an account" : "Already have an account? Sign in"}</button>
    </div>);
}
