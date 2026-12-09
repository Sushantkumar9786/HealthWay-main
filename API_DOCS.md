# HealthWay API Documentation

Developer reference for the HealthWay Express REST API (`backend/`).

- **Local Base URL**: `http://localhost:5000/api`
- **Proxied Base URL (Vite Dev / Nginx Docker)**: `/api`
- **Interactive API Explorer**: `GET http://localhost:5000/api/docs`
- **OpenAPI 3.0.3 Specification**: `GET http://localhost:5000/api/docs/openapi.json` (source: `backend/docs/openapi.json`)

---

## Conventions

### Request Tracing
Every response includes an `X-Request-Id` header generated or forwarded by `backend/middleware/requestLogger.js`. Include this header when reporting or debugging API errors.

### Standard Error Envelope
All non-FHIR `4xx` and `5xx` responses return a consistent JSON structure:

```json
{
  "success": false,
  "error": "Human-readable error message",
  "code": "VALIDATION_ERROR",
  "details": []
}
```

Standard `code` values:
- `VALIDATION_ERROR` (`400`) — Invalid body, query parameter, enum, or missing required field
- `UNAUTHORIZED` (`401`) — Missing or invalid credentials / bearer token
- `FORBIDDEN` (`403`) — Insufficient role permissions or expired/invalid JWT
- `NOT_FOUND` (`404`) — Resource or route does not exist
- `CONFLICT` (`409`) — Duplicate username or conflicting state transition
- `INTERNAL_ERROR` (`500`) — Unexpected server error (stack traces are never exposed in responses)

> **Note**: `POST /api/fhir/Bundle` preserves HL7 FHIR R4 `OperationOutcome` payloads on `201` / `400`.

### Authentication
Protected endpoints require `Authorization: Bearer <JWT>`. Obtain a token from `POST /api/auth/login` or `POST /api/auth/signup`.
Supported roles: `patient`, `asha`, `doctor`, `admin`.

---

## 1. System, Health & Interactive Docs

| Method | Path | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service status, uptime, `environment`, `memoryUsageMb`, `checks`, and `supportedModules` |
| `ALL` | `/api/ping` | Lightweight latency check (`{ status: "pong", timestamp }`) |
| `GET` | `/api/docs` | Zero-dependency interactive HTML OpenAPI Explorer |
| `GET` | `/api/docs/openapi.json` | Machine-readable OpenAPI 3.0.3 specification |

---

## 2. Authentication (`/api/auth`)

| Method | Path | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Public | Authenticate with `username` and `password`; returns `token`, `user`, `session` |
| `POST` | `/api/auth/signup` | Public | Register user (`username`, `password`, `name`, required `role`); hashes password with `bcryptjs` |
| `GET` | `/api/auth/me` | Bearer JWT | Return current authenticated user profile |
| `GET` | `/api/auth/users` | Public (Sanitized) | List sanitized user accounts (password hashes omitted) |
| `POST` | `/api/auth/verify-permission` | Public | Verify role access for `{ role, portalPath, permission }` (`role` and `portalPath` required, optional `permission`) |

---

## 3. Referrals Pipeline (`/api/referrals`)

### Pagination & Search (`GET /api/referrals`)
- Optional query params: `search`, `stage`, `urgency`, `page`, `limit`
- When `page` or `limit` is provided, both must be integers with `page >= 1` and `1 <= limit <= 100` (otherwise `400 VALIDATION_ERROR`). Response includes `pagination: { page, limit, total, totalPages }` alongside `referrals`, `data`, and `count`.
- When `page` and `limit` are omitted, all matching records are returned.

### Export (`GET /api/referrals/export`)
- Query param `format`: `csv` (default) or `json` (case-insensitive). Invalid formats return `400 VALIDATION_ERROR`.
- CSV responses set `Content-Type: text/csv` and `Content-Disposition: attachment; filename="healthway_referrals.csv"` with RFC-4180 quoting/escaping.

| Method | Path | Validation / Contract |
| :--- | :--- | :--- |
| `GET` | `/api/referrals` | List referrals with optional `search`, `page`, `limit` |
| `GET` | `/api/referrals/export` | Export referrals as CSV (default) or JSON (`?format=json`) |
| `GET` | `/api/referrals/overdue` | List referrals breaching SLA thresholds |
| `GET` | `/api/referrals/patient/:patientId` | List referrals for a given patient ID |
| `GET` | `/api/referrals/:id` | Fetch single referral (`404 NOT_FOUND` if missing) |
| `POST` | `/api/referrals` | Create referral; requires non-empty `patientNameEn` or `name`; optional `urgency` in `['EMERGENCY','URGENT','ROUTINE','ELECTIVE']` |
| `PATCH` | `/api/referrals/:id/stage` | Advance stage; `stage` must be in `['CREATED','NOTIFIED','ACCEPTED','IN_TRANSIT','REACHED','ADMITTED','COMPLETED','OVERDUE','CANCELLED']` |
| `POST` | `/api/referrals/:id/feedback` | Submit counter-referral feedback (non-empty plain object) |
| `POST` | `/api/referrals/:id/reminders` | Dispatch referral reminder (`recipient`, `message`, `channel`) |
| `POST` | `/api/referrals/:id/escalate` | Escalate overdue referral |

---

## 4. Diagnostics & Lab Hub (`/api/diagnostics`)

| Method | Path | Validation / Contract |
| :--- | :--- | :--- |
| `GET` | `/api/diagnostics/orders` | List diagnostic test orders (supports filtering) |
| `GET` | `/api/diagnostics/orders/:id` | Fetch order by `orderId` or `barcode` (`404` if missing) |
| `POST` | `/api/diagnostics/orders` | Create test order; requires `patientNameEn` / `patientName`, or `patientId` + `testCode` |
| `PATCH` | `/api/diagnostics/orders/:id/status` | Update status; must be in `['ORDERED','SAMPLE_COLLECTED','COLLECTED','IN_TRANSIT','PROCESSING','COMPLETED','CANCELLED']` |
| `POST` | `/api/diagnostics/orders/:id/results` | Upload lab results (`404` if order missing; requires `results` object/non-empty array) |
| `GET` | `/api/diagnostics/labs` | List empanelled diagnostic labs |
| `GET` | `/api/diagnostics/tests` | List pathology test catalog (40+ tests) |

---

## 5. Medicines & Supply Chain (`/api/medicines`)

### Pagination & Export
- `GET /api/medicines` supports optional `search`, `category`, `page` (`>= 1`), and `limit` (`1..100`) returning `pagination: { page, limit, total, totalPages }`.
- `GET /api/medicines/export` supports `?format=csv` (default) or `?format=json` (`400 VALIDATION_ERROR` otherwise).

| Method | Path | Validation / Contract |
| :--- | :--- | :--- |
| `GET` | `/api/medicines` | List essential medicines catalog |
| `GET` | `/api/medicines/export` | Export medicine catalog/stock as CSV or JSON |
| `GET` | `/api/medicines/stock` | List facility-level stock entries (`?facilityId=...`) |
| `GET` | `/api/medicines/:id` | Fetch single medicine details (`404` if missing) |
| `POST` | `/api/medicines/stock/update` | Update stock (`facilityId`, `medicineId`, `quantity >= 0`); computes tier using catalog `minimumStockDefault` |
| `POST` | `/api/medicines/indent` | Create restock indent (`facilityId`, non-empty `items` array, optional `urgency` in `['STANDARD','ROUTINE','URGENT','CRITICAL_EMERGENCY']`) |
| `POST` | `/api/medicines/subscribe-alert` | Subscribe to low-stock threshold alerts |

---

## 6. High-Risk Cohort Surveillance (`/api/highrisk`)

| Method | Path | Description |
| :--- | :--- | :--- |
| `GET` | `/api/highrisk/patients` | List high-risk maternal & NCD cohort patients |
| `GET` | `/api/highrisk/patients/:id` | Fetch single high-risk patient record |
| `POST` | `/api/highrisk/patients` | Register a patient into the high-risk surveillance cohort |
| `POST` | `/api/highrisk/visit` | Log an ASHA / clinician follow-up visit |
| `POST` | `/api/highrisk/escalate` | Escalate missed follow-up or critical risk alert |
| `GET` | `/api/highrisk/analytics` | Return cohort summary counts, overdue metrics, and risk distribution |

---

## 7. Facility Command Center (`/api/dashboard`)

| Method | Path | Description |
| :--- | :--- | :--- |
| `GET` | `/api/dashboard/facilities` | Returns raw JSON array of networked health facilities (`Array.isArray(res) === true`) |
| `GET` | `/api/dashboard/summary` | Aggregate KPI summary across facilities |
| `GET` | `/api/dashboard/district` | Network command matrix, trends, and alerts |
| `GET` | `/api/dashboard/facility/:id` | Detailed metrics for a single facility |
| `POST` | `/api/dashboard/facility/:id/action` | Record administrative action for a facility |

---

## 8. Emergency 108 SOS (`/api/emergency`)

| Method | Path | Description |
| :--- | :--- | :--- |
| `POST` | `/api/emergency/dispatch` | Dispatch SOS ambulance (`type`, optional `location`, `patient`, `emergencyId`) |
| `GET` | `/api/emergency/track/:emergencyId` | Track live dispatch status, ambulance ETA, and stage progression |
| `POST` | `/api/emergency/cancel/:emergencyId` | Cancel an active dispatch with optional `reason` |
| `GET` | `/api/emergency/contacts` | List emergency helplines and nearest trauma centers |

---

## 9. Offline PWA Sync (`/api/sync`)

| Method | Path | Description |
| :--- | :--- | :--- |
| `ALL` | `/api/sync/ping` | Connectivity probe for offline client sync manager |
| `GET` | `/api/sync/status` | Server sync queue status and timestamp |
| `POST` | `/api/sync/batch` | Process queued offline mutations (`items` array required, optional `clientId`) |

---

## 10. ABDM Gateway (`/api/abdm`)

| Method | Path | Description |
| :--- | :--- | :--- |
| `GET` | `/api/abdm/status` | ABDM gateway milestone & session status |
| `POST` | `/api/abdm/sessions` | Initialize gateway sandbox session |
| `POST` | `/api/abdm/users/auth/init` | Initiate ABHA user authentication |
| `POST` | `/api/abdm/users/auth/confirmWithAadhaarOtp` | Confirm ABHA auth via Aadhaar OTP |
| `POST` | `/api/abdm/users/auth/confirmWithMobileOtp` | Confirm ABHA auth via Mobile OTP |
| `GET` | `/api/abdm/patients/search` | Search ABHA directory |
| `POST` | `/api/abdm/links/link/init` | Initiate care-context linking (`abhaAddress` or `patientIdentifier` required) |
| `POST` | `/api/abdm/links/link/confirm` | Confirm care-context link (`patientReference` and non-empty `careContexts` required) |
| `POST` | `/api/abdm/consent-requests/init` | Create DPDP health-info consent request (optional `purposeCode`, `dataTypes`) |
| `GET` | `/api/abdm/consents` | List consent artifacts |
| `POST` | `/api/abdm/consents/:id/grant` | Grant consent (`404 NOT_FOUND` if missing) |
| `POST` | `/api/abdm/consents/:id/revoke` | Revoke consent (`404 NOT_FOUND` if missing) |
| `POST` | `/api/abdm/health-information/hip/request` | Request encrypted health information bundle |

---

## 11. HL7 FHIR R4 (`/api/fhir`)

| Method | Path | Description |
| :--- | :--- | :--- |
| `GET` | `/api/fhir/metadata` | FHIR R4 `CapabilityStatement` |
| `GET` | `/api/fhir/Patient/:id` | Retrieve FHIR `Patient` resource |
| `POST` | `/api/fhir/generate/:docType` | Generate clinical document (`OPConsultation`, `DischargeSummary`, `DiagnosticReport`, etc.) |
| `GET` | `/api/fhir/Bundle/:id` | Retrieve stored FHIR `Bundle` |
| `POST` | `/api/fhir/Bundle` | Validate and ingest FHIR `Bundle` (returns FHIR `OperationOutcome`) |
| `GET` | `/api/fhir/Observation` | Query FHIR `Observation` resources |
| `GET` | `/api/fhir/Condition` | Query FHIR `Condition` resources |
| `GET` | `/api/fhir/MedicationRequest` | Query FHIR `MedicationRequest` resources |

---

## 12. Interoperability & NHM Reporting (`/api/interop`)

| Method | Path | Description |
| :--- | :--- | :--- |
| `GET` | `/api/interop/systems` | List integrated external health systems and sync status |
| `POST` | `/api/interop/systems/:systemCode/sync` | Trigger manual sync for an external system |
| `POST` | `/api/interop/systems/:systemCode/test-connection` | Test connectivity to an external system |
| `GET` | `/api/interop/nhm/hmis-report` | Generate monthly HMIS report payload |
| `POST` | `/api/interop/nhm/hmis-report/submit` | Submit HMIS report |
| `GET` | `/api/interop/nhm/mcts-report` | Generate MCTS maternal/child tracking report |
| `GET` | `/api/interop/nhm/nikshay-report` | Generate TB surveillance report |
| `GET` | `/api/interop/nhm/ncd-report` | Generate NCD screening report |
| `GET` | `/api/interop/queue/failed` | Inspect failed outbound interop sync items |
| `POST` | `/api/interop/queue/retry` | Retry failed outbound interop sync items |
| `GET` | `/api/interop/export/:format` | Export interop summary (`csv` or `json`; `400` on invalid format) |

---

## Quick Verification Examples

```bash
# Check server health & readiness
curl -s http://localhost:5000/api/health

# Fetch paginated referrals (page 1, limit 5)
curl -s "http://localhost:5000/api/referrals?page=1&limit=5"

# Export medicines catalog as CSV
curl -s "http://localhost:5000/api/medicines/export?format=csv"
```
