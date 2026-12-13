<div align="center">

# Bhulekh AI

**AI-assisted land record digitization, verification & citizen access platform**

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)
![Gemini](https://img.shields.io/badge/Gemini_AI-4285F4?logo=google&logoColor=white)

A full-stack government land records platform built around the **Digital India Land Records Modernisation Programme (DILRMP 2.0)**.

[Overview](#overview) · [Features](#features) · [Interface](#interface-design) · [Roles](#role-based-workspaces) · [Getting started](#getting-started) · [API](#api-overview)

</div>

---

## Overview

Bhulekh AI digitises scanned Indian land records such as **7/12 extracts, Khatauni and Record of Rights (RoR)** documents. A multimodal AI pipeline extracts ownership, survey, khata, area, boundary and crop details with per-field confidence scores. Uncertain records are routed to a maker-checker verification workflow before being published to citizens.

Verified records are sealed with a SHA-256-backed QR code and exposed through a public citizen portal with multilingual search, cadastral GIS maps, certified extracts and tamper verification.

The interface uses a warm paper-and-forest visual system with editorial typography, role-aware navigation and responsive layouts from small phones to wide desktops.

> **Note:** This is an SIH 2026 demonstration project with synthetic data. It is **not** an official Government of India service.

---

## Features

### Public landing & authentication
- Responsive government landing page with sticky section navigation and a secure single sign-on card
- Four role-based workspaces with demo accounts
- Citizen self-registration with state and district selection
- 11 Indian languages (English, हिन्दी, मराठी, বাংলা, తెలుగు, தமிழ், ગુજરાતી, ಕನ್ನಡ, മലയാളം, ਪੰਜਾਬੀ, ଓଡ଼ିଆ)
- Password login plus an OTP reset flow
- JWT access/refresh tokens and bcrypt password hashing

### AI-assisted ingestion
- Upload PDF, PNG or JPG land documents
- Gemini multimodal OCR with per-field confidence scores
- Deterministic fallback extraction when no Gemini key is configured
- Processing timeline, OCR telemetry and low-confidence field highlighting

### Human verification
- Side-by-side source document and AI-extracted values
- Accept, edit, reject or flag individual fields
- Approve and digitally sign, return for correction, or reject records
- Assignment queue and immutable verification audit trail

### Citizen portal
- Search published records by owner, survey/khasra number, khata, village or district
- State → District → Village hierarchical filters
- Certified 7/12 extract view and print layout
- SHA-256 QR verification and tamper reporting
- Text-to-speech summaries in the selected language

### Cadastral GIS
- Leaflet-based parcel map with GPS coordinates and boundaries
- Parcel inspector and satellite/map layers
- Record-level "view on map" navigation

### Governance & administration
- District KPI dashboards and analytics
- Semantic natural-language search (Gemini with a rule-based fallback)
- Audit ledger, dispute scores and tamper reports
- User management, notifications and integration module status
- CSV report export

---

## Interface design

The portal uses one editorial design system across public pages, officer workstations and the citizen portal:

- **Warm paper canvas** (`#F6F3EA`) with off-white paper cards, fine borders and restrained shadows.
- **Forest green** (`#123B2A` / `#0A2A1D`) for hero panels, the authenticated sidebar and the public footer, with **gold** accents for seals, highlights and status details.
- **Manrope** display headings, **Inter** body copy and **JetBrains Mono** for record IDs and technical labels.
- A sticky, role-aware header with the tricolour strip. The public navigation includes a highlighted **Citizen portal** entry that opens citizen sign-in, and collapses into an accessible menu below `1100px` so labels never wrap.
- Consistent navigation patterns across roles: a dark forest sidebar for officers and administrators, and a citizen-only public portal without officer menus.
- Responsive layouts from 320px phones to wide desktops, with visible focus rings and status conveyed by text and icons as well as colour.

---

## Role-based workspaces

All seeded demo accounts use the password **`GovPortal@2026`** unless changed.

| Role | Workspace | Demo email |
| --- | --- | --- |
| Government Officer | Upload, OCR and process records | `rajesh.sharma@bhulekh.gov.in` |
| Verification Officer | Review, edit and endorse AI extraction | `sunita.kulkarni@bhulekh.gov.in` |
| District Administrator | District analytics and governance | `dm.nashik@maharashtra.gov.in` |
| Citizen | Search and download certified records | `anurudh.singh@gmail.com` |

The OTP demo flow accepts **`123456`**.

### Access rules

- Citizen accounts are restricted to the public citizen portal.
- Officers can open the citizen search preview without changing their signed-in role.
- Navigation is derived from the authenticated account; citizens never receive officer or administrator menus.

---

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, TypeScript, Vite 8, Tailwind CSS 4 |
| Design system | Warm paper and forest-green tokens, paper-card surfaces, Manrope + Inter |
| UI & maps | Lucide React, Leaflet, OpenStreetMap |
| Backend | Node.js, Express 4, tsx |
| AI | Google Gemini via `@google/genai` |
| Auth & security | JWT, bcryptjs, SHA-256 QR seals |
| Persistence | Disk-backed JSON table store (`data/*.json`) |
| Build | Vite + esbuild bundle for the server |

---

## Architecture

```text
┌──────────────────────────────┐
│   React SPA (Vite, Tailwind) │
│  landing · dashboards · maps │
└──────────────┬───────────────┘
               │ /api/v1/*
┌──────────────▼───────────────┐
│      Express server.ts       │
│  auth · records · GIS · KPI  │
└───────┬──────────────┬───────┘
        │              │
┌───────▼───────┐ ┌────▼─────────────┐
│ Gemini AI     │ │ JSON table store │
│ OCR & NLP     │ │ data/*.json      │
└───────────────┘ └──────────────────┘
```

In development, Express mounts Vite as middleware for HMR. In production, Vite builds the client to `dist/` and esbuild bundles the server to `dist/server.cjs`.

---

## Project structure

```text
.
├── data/                    # Persisted demo tables (auto-seeded)
├── public/                  # Static assets such as robots.txt
├── server/
│   ├── db/                  # Table store, schema and seed data
│   ├── services/            # Optional integration modules
│   ├── auth.ts              # JWT, bcrypt and session helpers
│   └── geminiService.ts     # OCR and semantic-search AI
├── src/
│   ├── components/          # Landing, dashboards, modals, views
│   ├── data/                # Pan-India geography dataset
│   ├── i18n/                # 11-language dictionary and provider
│   ├── services/api.ts      # Typed API client
│   ├── types.ts
│   ├── App.tsx
│   └── index.css
├── server.ts                # Express API + Vite middleware
├── vite.config.ts
└── package.json
```

---

## Getting started

### Prerequisites

- Node.js 20+ **or** Bun 1.x
- A Gemini API key (optional — the app falls back to deterministic extraction)

### Installation

```bash
git clone https://github.com/deepsingh-co/bhulekh-ai.git
cd bhulekh-ai

# Bun
bun install

# or npm
npm install
```

### Environment

```bash
cp .env.example .env
```

Set at least:

```env
GEMINI_API_KEY="your_key"
JWT_SECRET="replace_with_a_long_random_secret"
JWT_REFRESH_SECRET="replace_with_another_long_random_secret"
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

### Run

```bash
npm run dev
```

Open **http://localhost:3000**.

The server binds to port `3000`, seeds the demo database on first run, and serves the React app through Vite.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Express + Vite with HMR |
| `npm run build` | Build the client and bundle the server |
| `npm run start` | Run the production server (`NODE_ENV=production`) |
| `npm run lint` | Type-check with `tsc --noEmit` |
| `npm run preview` | Preview the built client with Vite |

### Production

```bash
npm run build

# Linux / macOS
NODE_ENV=production npm run start

# Windows PowerShell
$env:NODE_ENV="production"; npm run start
```

The `data/` directory must be writable and persistent.

---

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | Optional | Gemini multimodal OCR and semantic search |
| `APP_URL` | Optional | Public application URL |
| `JWT_SECRET` | Recommended | Access-token signing secret |
| `JWT_REFRESH_SECRET` | Recommended | Refresh-token signing secret |
| `DIGILOCKER_CLIENT_ID` / `SECRET` | Optional | DigiLocker / Aadhaar e-KYC integration |
| `BHUVAN_GIS_API_KEY` | Optional | ISRO Bhuvan cadastral GIS layers |
| `SMS_GATEWAY_API_KEY` / `SMS_SENDER_ID` | Optional | NIC SMS / WhatsApp alerts |
| `PAYMENT_GATEWAY_KEY_ID` / `SECRET` | Optional | GRAS / Bharatkosh certified-copy payments |
| `NGDRS_API_KEY` / `NGDRS_API_ENDPOINT` | Optional | Sub-Registrar deed sync |
| `ECOURTS_API_KEY` | Optional | e-Courts / NJDG caveat and stay status |

Optional integrations degrade to standalone fallbacks and are reported on the **Integrations** screen.

---

## API overview

Base path: `/api/v1`

| Group | Endpoints |
| --- | --- |
| Health | `GET /health`, `GET /system/integrations` |
| Auth | `POST /auth/login`, `POST /auth/logout`, `POST /auth/refresh`, `GET /auth/me`, `POST /auth/forgot-password`, `POST /auth/reset-password`, `POST /auth/otp/send`, `POST /auth/otp/verify` |
| Records | `GET /records`, `GET /records/:id`, `POST /records/upload`, `POST /records/analyze-document`, `POST /records/:id/process`, `PATCH /records/:id/fields` |
| Verification | `POST /records/:id/approve`, `POST /records/:id/publish`, `POST /records/:id/reject`, `POST /records/:id/return`, `PATCH /records/:id/assign` |
| Search & GIS | `POST /search/semantic`, `GET /gis/parcels` |
| Governance | `GET /analytics`, `GET /reports/export`, `GET /audit-logs`, `GET /disputes`, `GET /tamper-reports` |
| Users & alerts | `GET /users`, `POST /users`, `PATCH /users/:id`, `POST /users/:id/reset-password`, `GET /notifications`, `PATCH /notifications/:id/read`, `PATCH /notifications/mark-all-read` |

Example:

```bash
curl http://localhost:3000/api/v1/health
```

---

## Demo data

- **140 synthetic land records** across Indian states and districts are generated on first run.
- Seed users, GIS parcels, dispute scores, tamper reports, notifications and audit entries are created automatically.
- Data is stored as JSON under `data/`. Delete the contents of `data/` and restart to reseed the demo dataset.
- The JSON store is synchronous and intended for demos and single-instance use — replace it with PostgreSQL/PostGIS before any real deployment.

---

## Security notes

- Passwords are hashed with bcrypt; API access uses JWT access and refresh tokens.
- Approved records receive a SHA-256 digital seal exposed through a QR verification flow.
- Sensitive actions are written to an audit ledger.
- Demo defaults (`GovPortal@2026`, example JWT secrets, OTP `123456`) **must** be changed for any non-demo deployment.
- The project does not yet include TLS termination, rate limiting, CSRF protection or production hardening.

---

## Branching

- `main` — stable branch
- `develop` — active development and integration branch

Open a pull request from `develop` into `main` when a feature set is ready.

---

## Disclaimer

This repository is an educational hackathon prototype. It is not affiliated with, endorsed by, or operated by the Government of India. All records, users and documents are fictional demonstration data. Do not upload real personal or land records.
