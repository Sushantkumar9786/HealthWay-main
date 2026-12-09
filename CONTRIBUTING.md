# Contributing to HealthWay

Thank you for contributing to **HealthWay**, an integrated rural healthcare access and interoperability platform. Please follow these guidelines to keep the codebase modular, secure, and consistent.

---

## Branch Naming Conventions

Create topic branches from `main` using one of the following prefixes:

- `feature/<short-description>` — New user-facing capabilities or API endpoints (e.g., `feature/referral-csv-export`)
- `fix/<short-description>` — Bug fixes in frontend, backend, or mobile modules (e.g., `fix/diagnostics-404-guard`)
- `docs/<short-description>` — Documentation updates (`README.md`, `API_DOCS.md`, OpenAPI specs)
- `refactor/<short-description>` — Structural or SOLID improvements with no behavioral regressions
- `test/<short-description>` — Unit, integration, or contract test additions
- `chore/<short-description>` — CI/CD, Docker, dependency, or tooling maintenance

---

## Commit Message Standards

Use **Conventional Commits** (`<type>(<scope>): <imperative summary>`):

- `feat(api): add pagination and CSV export to referrals endpoint`
- `fix(auth): remove plaintext password caching from offline store`
- `refactor(backend): extract referral controller and repository layers`
- `docs(readme): document local setup, ports, and team contributions`
- `test(triage): add boundary unit tests for pediatric and adult scoring`
- `ci(github): add build, type-check, and test workflow`

Keep subject lines under 72 characters in imperative mood.

---

## Local Verification & Pull Request Checklist

Before opening a pull request, run all verification commands from the repository root (`HealthWay-main/`):

```bash
# 1. TypeScript type-check
npx tsc --noEmit

# 2. Frontend production build
npm run build

# 3. Frontend unit & integration tests
npm test

# 4. Backend integration & unit service tests
cd backend && npm test

# 5. Emoji hygiene scan
node scripts/check_emojis.cjs
```

(In Windows PowerShell, use `cd backend; npm test`.)

---

## Code Review & Architecture Guidelines

1. **Backend Layered Architecture (`backend/`)**:
   - Keep routes (`backend/routes/`) thin: route mounting and request validation middleware only.
   - Keep controllers (`backend/controllers/`) focused on HTTP request/response adaptation.
   - Place business rules in services (`backend/services/`) and data/seed access in repositories (`backend/repositories/`).
   - Throw operational `AppError` subclasses (`ValidationError`, `NotFoundError`, `UnauthorizedError`, `ForbiddenError`, `ConflictError`) and wrap async handlers with `asyncHandler`. Never leak stack traces (`err.stack`) to HTTP clients.
   - Never hardcode production secrets or compare/store plaintext passwords. Read secrets via `backend/config/env.js`.
2. **Frontend Cleanliness (`src/`)**:
   - Keep clinical calculations, filtering, and persistence in `src/services/` rather than React components.
   - Store shared thresholds, weights, and configuration constants in `src/config/constants.ts`.
   - Never leave empty `catch` blocks; handle or log recoverable failures explicitly.
   - Never persist plaintext passwords in `localStorage` or `IndexedDB`.
   - Document exported service classes and functions with TSDoc comments.
3. **Documentation Sync**:
   - Update `API_DOCS.md` and `backend/docs/openapi.json` whenever API routes, request schemas, or status codes change.

---

## Workspace & Branding Constraints (`GEMINI.md`)

All contributions must strictly adhere to `GEMINI.md`:

- **Neutral HealthWay Branding**: Keep all user-facing copy, metadata, API payloads, and test fixtures neutrally branded as **HealthWay**. Never introduce regional government references, emblems, state-specific government URLs, or regional registration prefixes (see `GEMINI.md`).
- **English-Only Localization**: Keep UI text, comments, and backend messages strictly in English (`en`). Do not introduce Devanagari characters (`[\u0900-\u097F]`).
- **Zero Unicode Emojis**: Keep source files and documentation free of unicode emojis.
- **Tailwind CSS v3 Compatibility**: Use Tailwind CSS v3.4.x classes only; avoid Tailwind v4-only utilities (`rounded-xs`, `outline-hidden`, `bg-radial`, `ring-12`, `border-3`, `border-current/20`).
- **UI & Control Hygiene**: Preserve single-line desktop header navigation (`whitespace-nowrap shrink-0`), `shrink-0` emblems, clean responsive separators, and avoid duplicate buttons or dead links.
- **Standard Local Ports**: Frontend Vite server on port `3000`, Express backend on port `5000`.
