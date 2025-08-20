// scripts/copy-cb-assets.cjs
/* Копирует node_modules/cm-chessboard/assets/* → public/cm-chessboard/
   Кроссплатформенно, без доп. зависимостей. */

const fs = require("fs");
const path = require("path");

const SRC = path.join(process.cwd(), "node_modules", "cm-chessboard", "assets");
const DEST = path.join(process.cwd(), "public", "cm-chessboard");

function copyDir(src, dest) {
  if (!fs.existsSync(src)) {
    console.error("[copy:cb] Источник не найден:", src);
    process.exitCode = 1;
    return;
  }
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(s, d);
    } else {
      fs.copyFileSync(s, d);
    }
  }
}

try {
  copyDir(SRC, DEST);
  const cssPath = path.join(DEST, "chessboard.css");
  if (fs.existsSync(cssPath)) {
    console.log("[copy:cb] Готово:", DEST);
  } else {
    console.warn("[copy:cb] Внимание: chessboard.css не найден. Проверь содержимое", DEST);
  }
} catch (e) {
  console.error("[copy:cb] Ошибка:", e.message);
  process.exitCode = 1;
}
