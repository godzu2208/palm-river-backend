import { supabaseAdmin } from "../config/supabaseAdmin.js";

const TABLE = "articles";

export async function listArticles() {
  const { data, error } = await supabaseAdmin
    .from(TABLE)
    .select("*")
    .order("published_at", { ascending: false });
  if (error) throw error;
  return data;
}

export async function getArticleById(id) {
  const { data, error } = await supabaseAdmin
    .from(TABLE)
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data; // null nếu không tìm thấy — controller tự trả 404
}

export async function getFeatured() {
  const { data, error } = await supabaseAdmin
    .from(TABLE)
    .select("*")
    .order("published_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function getHighlights(excludeId, count = 2) {
  const { data, error } = await supabaseAdmin
    .from(TABLE)
    .select("*")
    .neq("id", excludeId ?? "")
    .order("published_at", { ascending: false })
    .limit(count);
  if (error) throw error;
  return data;
}

export async function getRelated(excludeId, count = 2) {
  // Hiện tại giống getHighlights; để riêng hàm vì logic "liên quan" có thể
  // đổi sau này (vd: lọc theo tag, hoặc dùng cột related_ids do admin tự chọn)
  return getHighlights(excludeId, count);
}

// ---- Ghi dữ liệu — chỉ gọi được từ route có requireAuth + requireAdmin ----

export async function createArticle(payload) {
  const { data, error } = await supabaseAdmin
    .from(TABLE)
    .insert(payload)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateArticle(id, payload) {
  const { data, error } = await supabaseAdmin
    .from(TABLE)
    .update(payload)
    .eq("id", id)
    .select()
    .maybeSingle();
  if (error) throw error;
  return data; // null nếu id không tồn tại
}

export async function deleteArticle(id) {
  const { error } = await supabaseAdmin.from(TABLE).delete().eq("id", id);
  if (error) throw error;
}
