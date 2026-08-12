import { supabaseAdmin } from "../config/supabaseAdmin.js";

export async function getSetting(key) {
  const { data, error } = await supabaseAdmin
    .from("site_settings")
    .select("value")
    .eq("key", key)
    .maybeSingle();
  if (error) throw error;
  return data?.value ?? null;
}
