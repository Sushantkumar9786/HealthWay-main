## Summary

<!-- Briefly describe what this pull request changes and why. -->

Related issue / milestone: `#`

## Type of Change

- [ ] Feature (`feat`)
- [ ] Bug fix (`fix`)
- [ ] Refactor (`refactor`)
- [ ] Documentation (`docs`)
- [ ] Automated tests (`test`)
- [ ] DevOps / CI / Docker (`chore` / `ci`)

## Verification & Build Checks

- [ ] `npx tsc --noEmit` passes with exit code `0`
- [ ] `npm run build` completes cleanly
- [ ] `npm test` (frontend test suite) passes with `0` failures
- [ ] `cd backend && npm test` (backend test suite) passes with `0` failures
- [ ] `node scripts/check_emojis.cjs` reports `0` emojis

## Architecture, SOLID & Security

- [ ] Backend changes preserve `routes -> controllers -> services -> repositories` separation
- [ ] Input validation returns `400 VALIDATION_ERROR` on malformed/invalid payloads
- [ ] Errors use centralized `AppError` / `errorHandler` with no stack traces leaked in responses
- [ ] No hardcoded secrets, API keys, or plaintext password storage/comparisons
- [ ] No empty `catch` blocks or business logic inside React view components

## Documentation

- [ ] `README.md` updated (if setup, scripts, architecture, or flows changed)
- [ ] `API_DOCS.md` and `backend/docs/openapi.json` updated (if API contracts changed)

## `GEMINI.md` Compliance

- [ ] Neutral **HealthWay** branding only (no state-specific government links or regional prefixes per `GEMINI.md`)
- [ ] English-only copy (zero Devanagari characters)
- [ ] Tailwind CSS v3.4.x compatible classes only (no Tailwind v4-only classes)
- [ ] Desktop header/footer layout and UI control hygiene preserved
