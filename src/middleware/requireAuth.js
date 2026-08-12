// src/middleware/requireAuth.js
// requireAuth: xác thực Bearer token qua Supabase Auth, gắn req.user nếu hợp lệ.
// requireAdmin: kiểm tra req.user.id có trong bảng `admins` không.
// Dùng chung: router.post("/", requireAuth, requireAdmin, controller.create)

import { supabaseAdmin } from "../config/supabaseAdmin.js";

export async function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;

    if (!token) {
      return res.status(401).json({ error: "Thiếu token xác thực" });
    }

    const { data, error } = await supabaseAdmin.auth.getUser(token);
    if (error || !data?.user) {
      return res
        .status(401)
        .json({ error: "Token không hợp lệ hoặc đã hết hạn" });
    }

    req.user = data.user;
    next();
  } catch (err) {
    next(err);
  }
}

export async function requireAdmin(req, res, next) {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Chưa xác thực" });
    }

    const { data, error } = await supabaseAdmin
      .from("admins")
      .select("user_id")
      .eq("user_id", req.user.id)
      .maybeSingle();

    if (error) throw error;
    if (!data) {
      return res.status(403).json({ error: "Tài khoản không có quyền admin" });
    }

    next();
  } catch (err) {
    next(err);
  }
}
