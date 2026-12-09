# HealthWay — Integrated Rural Healthcare Access Platform

[![HealthWay Network](https://img.shields.io/badge/HealthWay-Care%20Network-0B2545.svg)](#)
[![ABDM Ready](https://img.shields.io/badge/ABDM-M1%20%7C%20M2%20%7C%20M3-10B981.svg)](#)
[![FHIR R4 Compliant](https://img.shields.io/badge/FHIR-R4%20Standard-0284C7.svg)](https://hl7.org/fhir/)
[![OpenAPI 3.0.3](https://img.shields.io/badge/OpenAPI-3.0.3-6BA539.svg)](#api-overview--interactive-docs)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](#contributing--license)

An institutional digital healthcare ecosystem connecting rural patients, frontline ASHA workers, Primary Health Centres (PHC), Community Health Centres (CHC), and Regional Hospitals across the HealthWay care network.

---

## Table of Contents

1. [Key Pillars & Capabilities](#key-pillars--capabilities)
2. [Tech Stack](#tech-stack)
3. [Project Architecture](#project-architecture)
4. [Local Setup & Running](#local-setup--running)
5. [Verification & Automated Tests](#verification--automated-tests)
6. [API Overview & Interactive Docs](#api-overview--interactive-docs)
7. [Core User Flows](#core-user-flows)
8. [Docker & Containerized Deployment](#docker--containerized-deployment)
9. [Team Contributions & Responsibilities](#team-contributions--responsibilities)
10. [Contributing & License](#contributing--license)

---

## Key Pillars & Capabilities

1. **Assisted Teleconsultation**: Low-bandwidth video & audio consultation connecting Sub-Centres to PHC Medical Officers with frontline ASHA assistance.
2. **Digital Appointment & Queue Management**: Token generation, real-time waiting times, and digital Queue TV screen (`/queue-display`).
3. **Digital Clinical Triage**: Standardized severity scoring (Emergency RED, Urgent ORANGE, Medium YELLOW, Routine GREEN).
4. **Longitudinal Patient Records (ABHA)**: Universal 14-digit Ayushman Bharat Health Account integration, past visit history, and verified EHR archive.
5. **7-Stage Referral Tracking Pipeline**: Real-time status tracker from PHC referral to 108 ambulance transit and regional hospital admission, with counter-referral feedback.
6. **Diagnostic Coordination & Lab Hub**: 40+ pathology test orders, nearby empanelled lab locator, and NABL report synchronization.
7. **Real-Time Medicine Stock Visibility**: Live inventory tracking across 36 health facilities with low-stock buffer alerts and restock indents.
8. **High-Risk Maternal & NCD Cohort Monitoring**: Automated surveillance for pregnant mothers (ANC), hypertension, diabetes, and TB patients.
9. **Facility Command Center**: Real-time KPIs, staff attendance tracking, and performance grading across networked health facilities.
10. **Low-Connectivity & Offline PWA**: IndexedDB local storage cache with automatic background batch sync when connectivity is restored.
11. **Voice Assistance & Accessibility**: Clear English interface with Web Speech audio readouts and voice-guided triage support.
12. **108 Emergency Escalation**: 1-Tap SOS dispatch with GPS coordinate transmission and live ambulance tracking.
13. **Healthcare Interoperability (ABDM / FHIR R4 / HMIS)**: DPDP consent management, HL7 FHIR R4 Bundle generation/validation, and NHM reporting.

---

## Tech Stack

- **Frontend Web & PWA**: React 18, TypeScript, Tailwind CSS v3.4, Vite 5, Lucide React, Recharts, Three.js
- **Backend API Services**: Node.js (v20–v24), Express 4 (CommonJS), `jsonwebtoken`, `bcryptjs`, `cors`, `dotenv`
- **Mobile Application**: React Native, Expo, TypeScript (`mobile/`)
- **Data & Interoperability Standards**: HL7 FHIR R4, ABDM Milestones 1–3, OpenAPI 3.0.3, IndexedDB, Service Workers
- **Testing & DevOps**: Node `node:test` + `esbuild`, Docker + Nginx, GitHub Actions CI

---

## Project Architecture

```text
HealthWay-main/
├── .github/
│   ├── pull_request_template.md    # Standardized PR review & GEMINI.md checklist
│   └── workflows/ci.yml            # CI pipeline (type-check, build, frontend & backend tests)
├── backend/
│   ├── config/                     # Centralized env configuration (PORT, JWT_SECRET, ABDM_*)
│   ├── errors/                     # Operational AppError hierarchy (400/401/403/404/409/500)
│   ├── middleware/                 # Auth guard, requestLogger (X-Request-Id), validate, errorHandler
│   ├── repositories/               # Pure data-access & in-memory seed stores
│   ├── services/                   # Domain logic, FHIR/ABDM/NHM adapters, alert engines
│   ├── controllers/                # Thin HTTP adapters (req -> service -> res)
│   ├── routes/                     # Express route definitions + OpenAPI Explorer (/api/docs)
│   ├── models/                     # Domain schemas & bcrypt-backed User model
│   ├── docs/openapi.json           # OpenAPI 3.0.3 specification
│   ├── tests/                      # Backend integration (backend.test.js) & unit tests
│   ├── .env.example                # Backend environment variable template
│   ├── Dockerfile                  # Backend production container image (port 5000)
│   └── server.js                   # Express app entry point
├── src/
│   ├── config/constants.ts         # Centralized triage, risk, and dashboard thresholds
│   ├── services/                   # Clinical engines, offlineDB, auth, sync, and API clients
│   ├── utils/                      # Shared domain helpers & notification utilities
│   ├── components/                 # Modular UI components (auth, medicine, referral, interop, etc.)
│   ├── pages/                      # Role-based portals (public, patient, asha, doctor, admin, queue)
│   ├── context/                    # Auth & localization React contexts
│   ├── hooks/                      # Custom hooks (useDashboard, useOffline, useSync)
│   ├── layouts/                    # Shared dashboard shell layouts
│   └── tests/                      # Frontend unit & integration tests (node:test + esbuild)
├── mobile/                         # Expo React Native companion application
├── public/                         # Static PWA assets, manifest.json, sw.js, offline.html
├── scripts/                        # Hygiene & test runner scripts (check_emojis.cjs, run-frontend-tests.mjs)
├── .env.example                    # Root Vite environment variable template
├── API_DOCS.md                     # Developer REST API reference
├── CONTRIBUTING.md                 # Branching, commit, code review & workspace standards
├── Dockerfile                      # Multi-stage frontend build -> nginx:alpine
├── nginx.conf                      # Nginx SPA fallback & /api/ reverse proxy to backend:5000
└── docker-compose.yml              # Full-stack local container orchestration (ports 3000 & 5000)
```

---

## Local Setup & Running

### Prerequisites

- **Node.js**: v20+ (tested on Node v24.15.0)
- **npm**: v9+
- **Docker & Docker Compose** (optional, for containerized deployment)

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/sahilgaur730-web/HealthWay.git
cd HealthWay-main

# Install root frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### 2. Configure Environment Variables

Create local `.env` files from the provided templates (never commit `.env` files):

```bash
# Root frontend environment (Vite)
cp .env.example .env

# Backend API environment
cp backend/.env.example backend/.env
```

Key environment variables:
- **Root `.env`**:
  - `VITE_API_URL=http://localhost:5000` (local API origin; Vite also proxies `/api` to `http://localhost:5000`)
  - `VITE_APP_NAME=HealthWay`
- **Backend `backend/.env`**:
  - `NODE_ENV=development`
  - `PORT=5000`
  - `JWT_SECRET` (required in `production`; auto-generated ephemeral dev secret if omitted in `development`/`test`)
  - `JWT_EXPIRES_IN=7d`
  - `CORS_ORIGIN=*`
  - `ABDM_CLIENT_ID`, `ABDM_CLIENT_SECRET`, `ABDM_GATEWAY_URL`, `ABDM_DEMO_OTP` (sandbox configuration)

### 3. Run Locally (Development Ports `3000` & `5000`)

Start the backend API server and frontend Vite dev server in separate terminals:

```bash
# Terminal 1 — Backend Express Server (http://localhost:5000)
cd backend
npm start
```

```bash
# Terminal 2 — Frontend Vite Dev Server (http://localhost:3000)
npm run dev
```

Access points:
- **Web App**: `http://localhost:3000/`
- **Backend Health Check**: `http://localhost:5000/api/health`
- **Interactive API Docs**: `http://localhost:5000/api/docs`

### 4. Mobile App (Optional — Expo)

```bash
cd mobile
npm install
npx expo start
```

---

## Verification & Automated Tests

Run the full verification suite from `HealthWay-main/`:

```bash
# TypeScript static type check
npx tsc --noEmit

# Production Vite bundle build
npm run build

# Frontend unit & integration tests (triage, risk, medicine, referral, queue, auth)
npm test

# Backend integration & service unit tests
cd backend && npm test
```

In Windows PowerShell:

```powershell
npx tsc --noEmit
npm run build
npm test
cd backend; npm test
```

Hygiene check (verifies zero unicode emojis in `src/`):

```bash
node scripts/check_emojis.cjs
```

---

## API Overview & Interactive Docs

When the backend is running, open **`http://localhost:5000/api/docs`** for the zero-dependency interactive OpenAPI 3.0.3 API Explorer (backed by `GET /api/docs/openapi.json`), or read [`API_DOCS.md`](API_DOCS.md) for full request/response contracts.

| Endpoint Group | Base Path | Key Capabilities |
| :--- | :--- | :--- |
| **Health & Docs** | `/api/health`, `/api/docs` | Health diagnostics, uptime, memory metrics, OpenAPI Explorer |
| **Authentication** | `/api/auth` | JWT login/signup (`bcryptjs` hashing), `/me`, role permission checks |
| **Referrals** | `/api/referrals` | 7-stage referral pipeline, SLA overdue checks, feedback, pagination, CSV/JSON export |
| **Diagnostics** | `/api/diagnostics` | Lab test catalog, order creation, sample tracking, NABL result uploads |
| **Medicines** | `/api/medicines` | Essential medicine catalog, facility stock updates, indents, pagination, CSV/JSON export |
| **High-Risk Cohort** | `/api/highrisk` | Maternal (ANC) & NCD beneficiary surveillance, visits, escalations, analytics |
| **Dashboard** | `/api/dashboard` | 36-facility command center metrics, KPI summaries, facility action logs |
| **Emergency** | `/api/emergency` | 108 SOS dispatch, GPS tracking, cancellation, helpline directory |
| **Offline Sync** | `/api/sync` | Connectivity probe and offline batch mutation reconciliation |
| **ABDM Gateway** | `/api/abdm` | ABHA auth flows, care-context linking, DPDP consent grant/revoke |
| **HL7 FHIR R4** | `/api/fhir` | `CapabilityStatement`, Patient/Observation/Condition queries, Bundle validation |
| **Interop & NHM** | `/api/interop` | External system sync, HMIS/MCTS/Nikshay/NCD reporting, CSV/JSON export |

---

## Core User Flows

- **Citizen & Patient (`/patient`)**: Run 5-step symptom triage (`/patient/triage`), book appointments (`/patient/book`), join teleconsultations (`/patient/consultation`), view ABHA health records (`/patient/records`), check medicine stock (`/patient/medicines`), track referrals (`/patient/referral`), or trigger 1-tap 108 SOS (`/emergency`).
- **ASHA Field Worker (`/asha`)**: Register new rural beneficiaries (`/asha/register`), conduct voice-assisted triage (`/asha/triage`, `/asha-mode`), facilitate doctor teleconsultations (`/asha/consultation`), monitor high-risk mothers and NCD patients (`/asha/high-risk`), and sync offline field records when reconnected.
- **Medical Officer / Doctor (`/doctor`)**: Manage incoming queue and video calls (`/doctor/call`), review patient caseload (`/doctor/patients`), order diagnostic tests (`/doctor/diagnostics`), issue referrals, and submit counter-referral feedback (`/doctor/referrals`).
- **Regional Health Administrator (`/admin`)**: Monitor 36-facility KPIs (`/admin/district-dashboard`), audit medicine stock and approve emergency indents (`/admin/medicines`), oversee high-risk epidemiology (`/admin/high-risk`), and manage ABDM / FHIR / HMIS interoperability (`/admin/interop`).
- **Public Queue Display (`/queue`, `/staff/queue`)**: Live waiting-room token display and health-center queue controller.

---

## Docker & Containerized Deployment

Build and start both the Nginx-served React frontend (port `3000`) and Express API backend (port `5000`) with Docker Compose:

```bash
# Build and launch services
docker compose up --build

# Or override JWT_SECRET for staging/production
JWT_SECRET="your-strong-random-secret" docker compose up --build -d
```

- Frontend container (`healthway-frontend`) exposes port `3000` (mapped to Nginx port `80`), serves the compiled Vite bundle with SPA fallback, and reverse-proxies `/api/*` to `http://backend:5000`.
- Backend container (`healthway-backend`) exposes port `5000` with a built-in `/api/health` healthcheck.

---

## Team Contributions & Responsibilities

| Contributor | Git Commits | Primary Module Ownership | Key Responsibilities |
| :--- | :---: | :--- | :--- |
| **Sushant kumar** | 2 | Core Platform & Full-Stack Integration | Initial platform architecture, frontend portals, backend Express API & interoperability modules |
| **[Team Member Name]** | — | Backend Architecture & Security | Layered refactoring (`routes/controllers/services/repositories`), `AppError` handling, validation, JWT & bcrypt security |
| **[Team Member Name]** | — | Frontend Engines & Clinical UI | `src/config/constants.ts`, service/component separation, offline auth hygiene, TSDoc documentation |
| **[Team Member Name]** | — | QA Testing, Docs & DevOps | Unit/integration test suites (`npm test`, `backend/tests`), `API_DOCS.md`, OpenAPI Explorer, Docker & GitHub CI |

---

## Contributing & License

Please read [`CONTRIBUTING.md`](CONTRIBUTING.md) before submitting a pull request.

This project is licensed under the **MIT License** (no separate LICENSE file included in repository).
