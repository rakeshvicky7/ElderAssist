# ElderAssist

*A web-based platform for coordinating non-clinical assistance for elderly parents living at a distance*

![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-6-blue)
![Vite](https://img.shields.io/badge/Vite-8-646CFF)
![Supabase](https://img.shields.io/badge/Supabase-Backend-3ECF8E)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-336791)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-38B2AC)
![Status](https://img.shields.io/badge/status-prototype-orange)

**Live deployment:** https://elderassists.netlify.app

---

## Overview

Migration and population ageing in India have produced a growing category of household in which an elderly parent lives independently while an adult child resides in another city or country. The small, practical needs that arise — collecting prescribed medicines, attending a hospital appointment with a companion, arranging a household repair — are met, if at all, through informal networks of relatives and neighbours that offer neither reliability nor visibility.

Existing platforms address adjacent problems but not this one: each treats a standardised transaction as its unit of service rather than the coordination of assistance for a particular elderly individual. ElderAssist converts an unreliable informal arrangement into a recorded, observable and accountable one, while directing paid work to people in the same locality.

This is a **Master's Software Engineering project prototype**. It is not production software; see [Known limitations](#known-limitations) before drawing conclusions from it.

---

## How it works

The system defines two roles, assigned at registration and structurally distinct — each has its own dashboard, navigation and permitted pages.

**Family member** — registers elder profiles, posts assistance requests carrying a category, description, location, budget and optional photograph, monitors their progress, and raises emergency alerts.

**Helper** — browses the pool of open requests, searches and filters them, accepts one, and marks it complete.

Each request is a discrete unit advancing through an explicit lifecycle — `open` → `accepted` → `completed` — with exactly one helper assigned on acceptance, and timestamps recorded at each transition.

---

## Current status

This repository is a development-phase prototype evaluated through two cycles of manual functional testing. The table reflects verified behaviour rather than intent.

| Capability | Status |
|---|---|
| Registration, login, session persistence, logout | Implemented |
| Role-based access control (pages and records) | Implemented |
| Family and helper dashboards with live counts | Implemented |
| Post a request with photograph upload | Implemented |
| Search, category filter and budget sort | Implemented |
| Accept and complete a request | Implemented |
| Realtime propagation of task state | Implemented — helper task views only |
| Row-level security (13 ownership-scoped policies) | Implemented |
| Elder profiles | Partial — create and list; **no edit or delete** |
| In-app notifications | Partial — delivered on page load; **not live, no mark-as-read, never sent to helpers** |
| Emergency alerts | Partial — raise and resolve work; **not live, requires refresh** |
| Payment settlement | Not implemented — budgets recorded only |
| Helper verification | Not implemented — specified, not integrated |
| Helper ratings and reviews | Not implemented — descoped |
| Automated test suite | Not implemented |

---

## Technology stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript 6, Tailwind CSS 4 |
| Build tool | Vite 8 |
| Backend | Supabase (backend-as-a-service) |
| Database | PostgreSQL (managed) |
| Authentication | Supabase Auth — email and password, JWT sessions |
| File storage | Supabase Storage (`task-images` bucket) |
| Realtime | Supabase Realtime over WebSocket |
| Hosting | Netlify |

---

## Architecture

Three-tier and client-centric, with **no bespoke application server**:

```
Browser — React SPA (pages, shared components, AuthContext, Supabase client)
    │  HTTPS · REST          WSS · realtime channel
    ▼
Supabase — Auth │ Data API (PostgREST) │ Realtime │ Storage
    │
    ▼
PostgreSQL — 5 tables │ 13 RLS policies │ profile-creation trigger │ realtime publication
```

Because no server sits between the client and the data, **client-side validation is advisory only**. Any rule that must genuinely hold is expressed in the database. Record ownership is enforced by row-level security keyed on `auth.uid()`, not by the query filters in the application.

### Data model

Five tables in the `public` schema, organised as a hub and spokes. Every relationship resolves to `auth.users.id`; the public tables hold no foreign keys to one another.

| Table | Purpose |
|---|---|
| `profiles` | One-to-one with the authenticated user; name, phone, city, role |
| `elders` | Elder reference records owned by a family member |
| `tasks` | Assistance requests; carries both `user_id` (poster) and `accepted_by` (helper) |
| `emergency_alerts` | Urgent broadcast requests with `active` / `resolved` status |
| `notifications` | Messages addressed to a single user |

---

## Getting started

### Prerequisites

- **Node.js 20 LTS or later** (`node -v`)
- **npm 10 or later** (`npm -v`)
- Git
- Outbound HTTPS and WebSocket access — the application does not run offline

### Install

```bash
git clone https://github.com/rakeshvicky7/ElderAssist.git
cd ElderAssist
npm install
```

### Configure

Create a `.env` file in the project root:

```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

The application validates both at startup and halts with an explicit diagnostic if either is missing, rather than failing at the first query.

> **Note on the database schema.** The schema, functions, registration trigger, thirteen RLS policies and realtime publication are versioned under [`db/`](db/) and can be applied in numbered order to an empty Supabase project — see [`db/README.md`](db/README.md). During development these existed only in the Supabase console; bringing them under version control was part of the finalisation phase. What remains console-only is the storage bucket, authentication and project configuration, which the platform does not expose as files.

### Run

```bash
npm run dev      # development server at http://localhost:5173
npm run build    # type-check (tsc -b) then production bundle
npm run preview  # serve the production build
npm run lint     # static analysis
```

### Run with Docker

A `docker-compose.yml` and multi-stage `Dockerfile` are provided. The image
builds the bundle with Node and serves it from nginx, with a catch-all fallback
to `index.html` so that reloading on any path resolves correctly.

```bash
cp .env.example .env     # then fill in your Supabase URL and anon key
docker compose up --build
```

The application is then available at <http://localhost:8080>. Verified working
on Docker Desktop for Windows.

Only the frontend is containerised. The backend — database, authentication,
storage and realtime — is Supabase, a managed service, and the container
connects to the same project the deployed application uses. This follows from
the architecture rather than being an omission: the system has no server of its
own. To provision the backend from scratch instead, apply the files in `db/`
in numbered order; see [`db/README.md`](db/README.md).

### Test accounts

The application is pre-populated, so no registration is required.

| Role | Email | Password |
|---|---|---|
| Family member | `rakesh@gmail.com` | `rakesh` |
| Helper | `chethan@gmail.com` | `chethan` |

Open the two in separate browser sessions — one ordinary window, one incognito.
A single browser profile cannot hold both, and the behaviour that distinguishes
this system is an action by one role becoming visible to the other.

### Evaluating the two roles

Register two accounts — one family member, one helper — and open them in **two independent browser sessions** (one ordinary window, one incognito). A single browser profile cannot hold both. The properties that distinguish this system are those in which an action by one role becomes visible to the other, and they cannot be observed from one session.

---

## Testing

Verification was performed **manually** across two cycles against the deployed application, using two concurrent accounts. Of sixteen functional requirements, eleven are fully met, four partially met and one descoped. Six of eight project objectives are met.

The second cycle exists because corrective action taken between cycles — replacing permissive row-level security policies with ownership-scoped ones — introduced two regressions that only re-testing revealed. There is no automated test suite; this is the principal gap in the project's verification practice.

---

## Known limitations

These are documented, not accidental:

- **Emergency alerts are not live.** `EmergencyPage` opens no realtime channel, and `emergency_alerts` is not in the realtime publication. A helper must refresh to see a new alert.
- **Notifications are read-only and incomplete.** They are written by the client on task acceptance and completion, always addressed to the task's owner. Helpers never receive one, no notification is sent when an alert is resolved, and the `read` column is never written.
- **Write results are not checked.** Notification inserts discard their outcome, so a rejected write fails silently.
- **Elder profiles cannot be edited or deleted.**
- **No addressable URLs.** Navigation is a single state variable with History API support; individual views cannot be linked to or bookmarked.
- **Storage bucket is public.** `task-images` has no access policies; uploaded images are retrievable by URL.
- **Fixed-width sidebar.** Dashboard chrome does not adapt below desktop viewport widths.
- **Dead code.** `TaskContext.tsx` and `ProfileContext.tsx` are unmounted remnants of an abandoned state-management approach.

---

## Roadmap

Ordered by consequence:

1. Check and surface the result of every write
2. Make the storage bucket private; adopt signed URLs
3. Versioned schema migrations; configure backups
4. Notification on alert resolution; notifications to helpers
5. Elder profile amendment and removal
6. Automated test suite
7. Realtime propagation for emergency alerts and remaining views
8. Addressable URLs via a routing library
9. Numeric types for `budget` and `age`; link `emergency_alerts` to `elders`
10. Structured requirements elicitation with elderly users and prospective helpers

---

## Project structure

```
elderassist-v2
├── public/                 favicon, icons
├── src/
│   ├── components/         shared UI + dashboard shell
│   ├── context/            AuthContext (the only mounted provider)
│   ├── layouts/
│   ├── lib/                supabase.ts — single client instance
│   ├── pages/              14 view components
│   ├── types/              app.ts — data contract with the schema
│   ├── App.tsx             view state, role allow-lists, History API
│   └── main.tsx
├── netlify.toml            build config + SPA catch-all redirect
├── vite.config.ts
└── tsconfig*.json
```

---

## Academic context

Developed as a Master's Software Engineering project. Requirements were derived through **autobiographical design** (Neustaedter & Sengers, 2012) — the developer is an Indian national studying in Germany whose family remains in India, and therefore a member of the primary stakeholder group rather than an external observer of it. The needs of the other two stakeholder groups, elderly users and prospective helpers, are inferred rather than observed; neither group was consulted.

---

## Author

**Rakesh Vicky** — 2026

Developed for academic purposes as part of a Master's Software Engineering programme.
