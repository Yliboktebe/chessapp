[![CI](https://github.com/<Yliboktebe>/<chessapp>/actions/workflows/ci.yml/badge.svg)](https://github.com/<Yliboktebe>/<chessapp>/actions/workflows/ci.yml)

# CHESSAPP  Этап 1 (Структура + зависимости)

## Требования
- Node.js >= 20
- npm >= 10

## Установка и запуск
```powershell
npm ci          # либо npm install
npm run dev     # Vite (порт 5173)
Структура (ключевые директории)
public/cm-chessboard  локальные ассеты доски (копируются автоматически)

src/styles/main.css  импортирует /cm-chessboard/chessboard.css

src/main.ts  подключение базовых стилей

src/core, src/screens, src/trees, src/services, src/utils  каркас (без бизнес-логики)

Порт разработки
Vite слушает http://localhost:5173 (см. vite.config.ts).

strictPort не включён на Этапе 1.

Ассеты cm-chessboard
Источник: node_modules/cm-chessboard/assets/*

При установке зависимостей копируются в public/cm-chessboard/.

Проверка: http://localhost:5173/cm-chessboard/chessboard.css (должен вернуть 200)

Решения Этапа 1
Без алиасов путей  вернёмся на Этапе 34.

tsconfig.json: strict, resolveJsonModule, moduleResolution=bundler, esModuleInterop, skipLibCheck, types=["vite/client"].

vite.config.ts: server.port = 5173 (без strictPort).

Отладка
Версии: node -v, npm -v

Ассеты: DevTools  Network  /cm-chessboard/* (200, без 404/500)

