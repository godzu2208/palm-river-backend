// server/scripts/seed-admins.js
// Chạy 1 lần để tạo sẵn 3 tài khoản admin test bằng email/password,
// và tự động cấp quyền admin (insert vào bảng `admins`).
//
// Cách chạy:
//   cd server
//   node scripts/seed-admins.js

import "dotenv/config";
import { supabaseAdmin } from "../src/config/supabaseAdmin.js";

const TEST_ADMINS = [
  { email: "it@rever.vn", password: "ChangeMe123!" },
  { email: "linhlh@rever.vn", password: "ChangeMe123!" },
  { email: "test@rever.vn", password: "ChangeMe123!" },
];

async function main() {
  for (const { email, password } of TEST_ADMINS) {
    console.log(`\n→ Xử lý ${email}...`);

    // Tạo user trong Supabase Auth (bỏ qua nếu email đã tồn tại)
    const { data: created, error: createError } =
      await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true, // bỏ qua bước xác nhận email, login được ngay
      });

    let userId = created?.user?.id;

    if (createError) {
      if (createError.message.includes("already been registered")) {
        console.log("  Email đã tồn tại, tìm lại user_id...");
        const { data: list, error: listError } =
          await supabaseAdmin.auth.admin.listUsers();
        if (listError) throw listError;
        const existing = list.users.find((u) => u.email === email);
        if (!existing) throw new Error(`Không tìm thấy user cho ${email}`);
        userId = existing.id;
      } else {
        throw createError;
      }
    } else {
      console.log(`  Đã tạo user mới, id = ${userId}`);
    }

    // Cấp quyền admin (upsert để chạy lại script không lỗi trùng)
    const { error: adminError } = await supabaseAdmin
      .from("admins")
      .upsert({ user_id: userId, email }, { onConflict: "user_id" });

    if (adminError) throw adminError;
    console.log(`  Đã cấp quyền admin cho ${email}`);
  }

  console.log("\nXong! Mật khẩu mặc định cho cả 3 tài khoản: ChangeMe123!");
  console.log("Đổi mật khẩu ngay sau lần đăng nhập đầu tiên.");
}

main().catch((err) => {
  console.error("Lỗi:", err.message);
  process.exit(1);
});
