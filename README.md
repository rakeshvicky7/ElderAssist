# ElderAssist

*Verified local care for elderly parents in India, booked from anywhere in the world*

![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-6-blue)
![Vite](https://img.shields.io/badge/Vite-8-646CFF)
![Supabase](https://img.shields.io/badge/Supabase-Backend-3ECF8E)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-336791)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-38B2AC)

---

## What this is

Migration and population ageing have produced a large and growing category of
Indian household in which an elderly parent lives independently while an adult
child resides in another city or country. The small, practical needs that arise
— collecting prescribed medicines, attending a hospital appointment with a
companion, renewing a life certificate, arranging a household repair — are met,
if at all, through informal networks of relatives and neighbours that offer
neither reliability nor visibility.

ElderAssist converts that unreliable informal arrangement into a **recorded,
observable and accountable** one, while directing paid work to people living in
the same locality as the elders they serve.

Two products in one codebase:

| Surface | Route prefix | Purpose |
|---|---|---|
| Marketing site | `/`, `/services`, `/pricing`, `/trust`, `/partners`, `/investors`, `/about`, `/contact` | Acquisition for families and Care Partners; the market and business case for investors |
| Product | `/app/*` | The authenticated two-sided application |

> **Provenance.** This began as a Master's Software Engineering dissertation
> prototype. That version is preserved on the `main` branch, limitations and
> all. This branch is the commercial platform built from it.

---

## Product

### Two roles, structurally distinct

**Family member** — registers parent profiles, posts care requests carrying a
category, description, address, schedule, budget, priority and recurrence,
watches each request advance, holds a prepaid care wallet, rates completed
visits, and raises emergency alerts.

**Care Partner** — browses the pool of open requests, filters and sorts it,
accepts one, moves it through the visit lifecycle, and tracks earnings at a 68%
share of every completed booking.

### The visit lifecycle

```
open ──▶ accepted ──▶ en-route ──▶ in-progress ──▶ completed
  │
  └────▶ cancelled
```

Exactly one partner is assigned on acceptance. The acceptance write is
conditional on the row still being `open`, so two partners cannot take the same
request. Every transition is timestamped and notifies the counterparty.

### Feature set

| Capability | Notes |
|---|---|
| Registration, login, session persistence, role-based routing | Supabase Auth, JWT |
| Addressable URLs for every view | `react-router-dom`; bookmarkable and shareable |
| Family and Care Partner dashboards | Live counts, six-month spend/earnings chart, category breakdown |
| Request creation | Category, schedule, recurrence, priority, elder linkage, photo upload, price-floor validation, fee split shown before posting |
| Search, category filter, four sort orders | Client-side over a scoped query |
| Full request lifecycle with conditional accept | Prevents double assignment |
| Live propagation | Realtime channels on `tasks`, `notifications` and `emergency_alerts` |
| Parent profiles — full CRUD | Create, edit and delete; blood group, conditions, medication, mobility, languages, preferred hospital, emergency contacts |
| Ratings and reviews | Written back to the partner's aggregate rating by database trigger |
| Care wallet | Ledger of top-ups and charges; helper-side earnings view |
| Emergency SOS | Raise, dispatch, resolve; live board for partners |
| Notifications | Live, with unread badge, per-item and bulk mark-as-read |
| Printable request record | Print stylesheet; "save as PDF" from any request |
| Accessibility | 17px base, `prefers-reduced-motion` honoured, visible focus rings, skip link, labelled controls |

### What changed from the prototype

Every documented limitation of the dissertation version is addressed:

| Prototype limitation | Now |
|---|---|
| Emergency alerts not live | `emergency_alerts` added to the realtime publication and subscribed |
| Notifications read-only, never sent to helpers, `read` never written | Live channel, mark-as-read (single and bulk), sent to both parties on every transition |
| Write results discarded — rejected writes failed silently | All data access goes through `src/lib/api.ts`, which returns `{ data, error }`; callers surface the error |
| Elder profiles could not be edited or deleted | Full CRUD |
| No addressable URLs | Real routing throughout |
| Fixed-width sidebar, no mobile chrome | Responsive shell with a mobile drawer |
| Dead context files | Removed |
| No ratings | Ratings, reviews and a trigger-maintained partner aggregate |
| No payments | Care wallet ledger, fee split surfaced, gateway-ready |

Two limitations are unchanged and remain **open**: the `task-images` storage
bucket is still public, and there is still no automated test suite. Both are at
the top of the roadmap below.

---

## Technology

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript 6, Tailwind CSS 4, React Router 7 |
| Charts | Recharts, on a palette validated for colour-vision deficiency |
| Build | Vite 8, route-level code splitting |
| Backend | Supabase — Auth, PostgREST, Realtime, Storage |
| Database | PostgreSQL with row-level security |
| Hosting | Netlify |

### Architecture

Three-tier and client-centric, with **no bespoke application server**:

```
Browser — React SPA (routes, design system, AuthContext, api.ts, Supabase client)
    │  HTTPS · REST          WSS · realtime channels
    ▼
Supabase — Auth │ Data API (PostgREST) │ Realtime │ Storage
    │
    ▼
PostgreSQL — 6 tables │ RLS on every table │ triggers │ realtime publication
```

Because no server sits between the client and the data, **client-side validation
is advisory only**. Any rule that must genuinely hold is expressed in the
database: ownership is enforced by row-level security keyed on `auth.uid()`, and
status, priority and rating ranges are enforced by check constraints.

### Data model

| Table | Purpose |
|---|---|
| `profiles` | One-to-one with the authenticated user; name, phone, city, role, languages, verification status, aggregate rating |
| `elders` | Parent reference records owned by a family member |
| `tasks` | Care requests; poster, assignee, lifecycle timestamps, evidence, rating |
| `emergency_alerts` | Urgent broadcast requests with active/resolved status |
| `notifications` | Messages addressed to a single user, optionally linked to a request |
| `wallet_transactions` | Care-wallet ledger |

### Bundle

Route-level code splitting keeps the charting library and the entire
authenticated product out of the landing-page bundle:

```
entry (landing page)   498 kB │ gzip 147 kB
charts (lazy)          338 kB │ gzip  99 kB   loaded on /investors and /app only
each app route        2–33 kB │ gzip 1–11 kB
```

---

## Getting started

### Prerequisites

- Node.js 20 LTS or later
- npm 10 or later
- A Supabase project

### Install and configure

```bash
git clone https://github.com/rakeshvicky7/ElderAssist.git
cd ElderAssist
npm install
```

Create a `.env` in the project root:

```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

The application validates both at startup and halts with an explicit diagnostic
if either is missing, rather than failing at the first query.

### Apply the database schema

Files in [`db/`](db/) are applied **in numbered order** against an empty
Supabase project:

```
01_schema.sql            tables and indexes
02_functions.sql         helper functions
03_trigger.sql           profile creation on sign-up
04_policies.sql          row-level security
05_realtime.sql          realtime publication (tasks)
06_seed.sql              evaluation accounts
07_platform_upgrade.sql  ← the commercial platform
```

`07_platform_upgrade.sql` is **idempotent and additive**. It extends `profiles`,
`tasks`, `elders`, `notifications` and `emergency_alerts`, creates
`wallet_transactions` with its policies, adds `notifications` and
`emergency_alerts` to the realtime publication, and installs the trigger that
maintains each partner's aggregate rating. Run it on an existing project without
dropping anything.

The application degrades gracefully against a database where `07` has not been
applied: the wallet page says so explicitly, and profile writes fall back to the
core columns rather than failing.

### Run

```bash
npm run dev         # development server at http://localhost:5173
npm run build       # type-check (tsc -b) then production bundle
npm run preview     # serve the production build
npm run lint        # static analysis
npm run build:demo  # single-file interactive demo (see below)
```

### The standalone demo

`npm run build:demo` produces **`elderassist-demo.html`** — one self-contained
file holding the entire product: marketing site, family app and Care Partner
app, with all CSS and JavaScript inlined. It needs no server, no database and no
environment variables. Open it directly, email it, or drop it on any static
host.

It works because `vite.demo.config.ts` swaps `src/lib/supabase.ts` for
`src/preview/mockSupabase.ts` — an in-memory stand-in implementing the same
query-builder, auth, storage and realtime surface, backed by the fixtures in
`src/preview/fixtures.ts`. Writes really mutate that in-memory store, so
accepting a request moves it, adding a parent creates one, and rating a visit
changes the partner's average. Nothing survives a reload, which is the point.

The demo uses `HashRouter` rather than `BrowserRouter`, because a single static
file is served from a host that knows nothing about the app's routes. A small
`DemoBar` — present only in this build — lets a reader switch between the
marketing site, the family app and the partner app without inventing
credentials. Any email and password will sign you in; an address containing
"partner" lands on the Care Partner side.

**None of this touches the real application.** `vite.config.ts`, `src/main.tsx`
and every file under `src/pages` and `src/components` are shared and unmodified;
the demo is additive.

### Run with Docker

```bash
cp .env.example .env     # then fill in your Supabase URL and anon key
docker compose up --build
```

Available at <http://localhost:8080>. Only the frontend is containerised; the
backend is Supabase, a managed service. This follows from the architecture
rather than being an omission — the system has no server of its own.

### Evaluating the two roles

Register two accounts — one family member, one Care Partner — and open them in
**two independent browser sessions** (one ordinary window, one incognito). A
single browser profile cannot hold both, and the properties that distinguish
this system are those in which an action by one role becomes visible to the
other, live, without a refresh.

---

## Design system

Defined once in `src/index.css` as Tailwind 4 theme tokens.

- **Palette** — deep teal (trust without the coldness of default SaaS blue),
  marigold accent, cream ground. Chart colours live in `src/lib/chartTheme.ts`
  and were validated against a colour-vision-deficiency checker: lightness band,
  chroma floor, adjacent-pair CVD separation, normal-vision floor and 3:1
  contrast against the chart surface all pass. Do not add a fourth categorical
  hue without re-running that check.
- **Type** — Fraunces for display, Plus Jakarta Sans for UI, on a **17px base**.
  One step larger than a typical SaaS product, because a meaningful share of end
  users are over 60.
- **Motion** — a single `IntersectionObserver` reveals sections on scroll, with
  a scroll-driven safety sweep so fast scrolling can never leave a section
  blank, and the whole system disabled under `prefers-reduced-motion`.

---

## Roadmap

Ordered by consequence:

1. Make the `task-images` bucket private; adopt signed URLs
2. Automated test suite — unit, and end-to-end against a seeded project
3. Live payment gateway (Razorpay or Stripe) behind the existing wallet ledger
4. Server-side scheduled job to materialise recurring requests
5. Vernacular voice interface for the parent, not only the child
6. Longitudinal care record; ABDM linkage
7. Push and WhatsApp notification channels
8. Partner mobile application with background location during an active visit
9. Insurer and corporate-benefit distribution

---

## Author

**Rakesh Vicky** — 2026
