/**
 * palm-river-backend/scripts/import-news.js
 * ---------------------------------------------------------------------------
 * Bước 7.3 — Import 9 bài viết cũ (từ palm-river-mkt/src/data/news.js) vào
 * bảng `articles` trên Supabase.
 *
 * CÁCH DÙNG:
 *   1. Đặt file `articles-export.json` (đã export sẵn, xem hướng dẫn đi kèm)
 *      vào cùng thư mục `scripts/` này.
 *   2. Đảm bảo `palm-river-backend/.env` đã có SUPABASE_URL và
 *      SUPABASE_SERVICE_ROLE_KEY (giống các script khác như seed-admins.js).
 *   3. Chạy:  node scripts/import-news.js
 *      (dùng upsert theo id nên chạy lại nhiều lần vẫn an toàn, không lỗi trùng khoá)
 * ---------------------------------------------------------------------------
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import "dotenv/config";
import { createClient } from "@supabase/supabase-js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error(
    "Thiếu SUPABASE_URL hoặc SUPABASE_SERVICE_ROLE_KEY trong .env. Kiểm tra lại palm-river-backend/.env.",
  );
  process.exit(1);
}

const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

const JSON_PATH = path.join(__dirname, "articles-export.json");

async function main() {
  if (!fs.existsSync(JSON_PATH)) {
    console.error(
      `Không tìm thấy ${JSON_PATH}. Copy file articles-export.json vào thư mục scripts/ trước khi chạy.`,
    );
    process.exit(1);
  }

  const articles = JSON.parse(fs.readFileSync(JSON_PATH, "utf8"));
  console.log(`Đọc được ${articles.length} bài viết từ articles-export.json\n`);

  let ok = 0;
  let fail = 0;

  for (const article of articles) {
    process.stdout.write(`→ Import "${article.id}"... `);

    const { error } = await supabaseAdmin
      .from("articles")
      .upsert(article, { onConflict: "id" });

    if (error) {
      fail++;
      console.log("LỖI");
      console.log(`   ${error.message}`);
    } else {
      ok++;
      console.log("OK");
    }
  }

  console.log(
    `\nXong! Thành công: ${ok} — Lỗi: ${fail} — Tổng: ${articles.length}`,
  );

  if (fail > 0) {
    process.exitCode = 1;
  }
}

main();
