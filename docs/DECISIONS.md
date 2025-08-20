# CHESSAPP  Decisions & Risks (Stage 1)

## Decisions
- Не вводим алиасы путей на Этапе 1; вернёмся к ним на Этапе 3–4.
- Ассеты cm-chessboard копируются локально в `/public/cm-chessboard` (без CDN).
- Dev-порт Vite: `5173` (strictPort включим при интеграции с Telegram).
- `tsconfig.json`: только необходимые опции для Vite/ESM/JSON.

## Risks & Mitigations
| Риск | Последствие | Мера |
|---|---|---|
| Деплой в поддиректорию | 404 на ассеты | На этапе развёртывания настроить `base` в Vite |
| Забыли ассеты | Мыльные фигуры, 404 | `postinstall`-скрипт `copy:cb` (автокопирование) |
| Разнобой окружений | Сборка/рантайм расходятся | `engines` + `packageManager` + lockfile |
