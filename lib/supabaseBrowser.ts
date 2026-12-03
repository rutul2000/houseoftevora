import { createClient, SupabaseClient } from "@supabase/supabase-js";
let client: SupabaseClient | null = null;
export const browserClient = () => {
  const u = process.env.NEXT_PUBLIC_SUPABASE_URL, k = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!u || !k) return null;
  return (client ??= createClient(u, k));
};
// Accepts 9876543210, 09876543210 or +91 98765 43210; returns +919876543210 or null.
export const normalizeMobile = (v: string) => {
  const d = v.replace(/[^\d]/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(d) ? "+91" + d : null;
};
