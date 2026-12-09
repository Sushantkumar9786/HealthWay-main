---
description: HealthWay branding, English-only copy, UI hygiene, and stack constraints.
---

# HealthWay Workspace Guidelines

- **Neutral HealthWay Branding**: Keep all user-facing copy, metadata, API payloads, and test fixtures branded neutrally as **HealthWay**. Never introduce Maharashtra Government references, emblems, `.gov.in` state-specific URLs, or regional prefixes such as `MMC-`.
- **English-Only Localization**: Keep all UI text, comments, and backend messages strictly in English (`en`). Do not re-add Marathi/Devanagari (`[\u0900-\u097F]`) strings or multi-language selector clutter unless explicitly requested.
- **UI & Control Hygiene**: Avoid duplicate identical action buttons, redundant switcher banners, or dead links within any view. Ensure desktop header navigation items stay single-line (`whitespace-nowrap shrink-0`), logo emblems use `shrink-0`, and inline `·` separators hide cleanly on wrapped mobile lines (`hidden sm:inline`).
- **Tailwind CSS v3 Compatibility**: This repo uses Tailwind CSS v3 (`tailwindcss: ^3.4.x`). Do not use Tailwind v4-only classes (`rounded-xs`, `outline-hidden`, `bg-radial`, `ring-12`, `border-3`, `border-current/20`).
- **Architecture & Security Hygiene**: Keep backend code separated into `routes -> controllers -> services -> repositories`, route errors through `backend/errors/AppError.js` + `backend/middleware/errorHandler.js` without stack trace leaks, keep hardcoded secrets out of source (`backend/config/env.js`), and place shared frontend clinical/scoring thresholds in `src/config/constants.ts`.
- **Local Development & Verification**: The application root is `HealthWay-main/` (frontend Vite on port `3000`, Express backend in `backend/` on port `5000`). Run `npx tsc --noEmit`, `npm run build`, `npm test`, and `cd backend; npm test` to verify changes.
