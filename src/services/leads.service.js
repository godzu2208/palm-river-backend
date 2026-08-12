import { z } from "zod";
import { supabaseAdmin } from "../config/supabaseAdmin.js";

export const leadSchema = z.object({
  name: z.string().trim().min(1, "Vui lòng nhập họ và tên"),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9]{9,11}$/, "Số điện thoại không hợp lệ (9-11 chữ số)"),
  email: z.string().trim().email().optional().or(z.literal("")),
  message: z.string().trim().optional(),
  apartmentTypes: z.string().trim().optional(),
  source: z.string().trim().optional(), // "popup" | "csbh" | "getinfor"...
});

export async function createLead(input) {
  const parsed = leadSchema.parse(input);

  const { data, error } = await supabaseAdmin
    .from("leads")
    .insert({
      name: parsed.name,
      phone: parsed.phone,
      email: parsed.email || null,
      message: parsed.message || null,
      apartment_types: parsed.apartmentTypes || null,
      source: parsed.source || null,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}
