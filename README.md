# ElderAssist

*A local task marketplace for the elderly parents of people who moved away*

![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-6-blue)
![Vite](https://img.shields.io/badge/Vite-8-646CFF)
![Supabase](https://img.shields.io/badge/Supabase-Backend-3ECF8E)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-336791)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-38B2AC)

---

## The idea

Migration has separated a generation of Indian parents from their children.
About 35 million Indians live outside the country, and more than a third of the
population has moved to a metropolitan city. The parents mostly stayed. What
stayed with them are the ordinary jobs a family used to absorb without noticing:
the fan that stopped working, the medicines that need collecting, the form that
must be submitted in person, the hospital appointment nobody should attend alone.

The usual answer is relatives and neighbours, which is unreliable and costs a
favour every time. The organised platforms each solve one standardised
transaction — Urban Company sends a cleaner, Swiggy brings food, Pharmeasy
delivers medicine — and none of them will collect a document from a government
counter, wait in the house while an electrician works, or sit with your father
through a scan.

**Building a company that employs caregivers does not fix this.** These jobs
arise a few times a month, in hundreds of different towns. Paying salaries
against demand that sporadic would cost far more than any family would pay.

The second half of the problem is the answer to the first. Youth unemployment in
India is 9.9% nationally and 13.6% among urban youth, and short-duration,
flexible work barely exists as a category. Students, tradespeople and people
between jobs are looking for exactly this kind of work, in exactly the localities
where it is needed.

So the gap is **twofold and symmetrical**: verified local demand for elder
assistance does not meet available local labour, because nothing mediates
between them. ElderAssist is that mediating layer — a place where a family
posts a bounded, paid task and a nearby helper picks it up.

> ElderAssist is not a substitute for a child's presence. Its intent is narrower
> and more defensible: to convert an unreliable informal arrangement into a
> recorded, observable and accountable one, while directing paid work to people
> in the same locality.

### What it is not

| Not | Because |
|---|---|
| A care agency with employed staff | The demand is too sporadic and too dispersed to pay salaries against. That is the whole economic argument. |
| A subscription service | You pay for a task when it is done. There is no plan, no monthly fee, no joining fee, on either side. |
| A clinical or nursing service | Helpers collect medicines and accompany people. They do not administer medication, dress wounds or give medical opinions. |
| A background-check company | Helpers verify a government photo ID. Third-party criminal-record checks are the top item on the roadmap, and the site says so rather than implying otherwise. |

---

## The two roles

Assigned at registration and structurally distinct — each has its own dashboard,
navigation and permitted pages.

**Family member** — creates elder profiles, posts tasks carrying a title,
category, description, location, budget and optional photograph, follows each
one to completion, raises emergency alerts and rates the helper afterwards.

**Helper** — a local student, job-seeker or tradesperson. Browses open tasks,
searches, filters and sorts them, accepts one, moves it through the lifecycle and
completes it.

### The task lifecycle

```
open ──▶ accepted ──▶ en-route ──▶ in-progress ──▶ completed
  │
  └────▶ cancelled
```

Exactly one helper is assigned on acceptance. The write is conditional on the row
still being `open`, so two helpers cannot take the same task. Every transition is
timestamped and notifies the other party without a page refresh.

### Task taxonomy

Fourteen categories, grouped by the three cases in the problem analysis:

| Group | Examples |
|---|---|
| Repairs & maintenance | Plumbing, electrical, appliance repair, house repairs & carpentry, vehicle service |
| Pickups & errands | Medicines, groceries, documents & paperwork, bill payments, gas cylinder & heavy items |
| Going somewhere with them | Hospital companion, bank & office companion, station & airport help, phone & device help |
| Urgent | Emergency assistance, broadcast to every available helper in the area |

### Pricing

The family names the amount when posting; the helper accepts it or does not. For
repairs where the cost depends on what is actually wrong, the helper inspects and
the amount is agreed before work starts. Materials are reimbursed at cost against
a photographed bill. The platform currently takes nothing — a 10–15% commission
on completed tasks is the model being tested, and the site presents it as such.

---

## Feature set

| Capability | Notes |
|---|---|
| Registration, login, session persistence, role-based routing | Supabase Auth, JWT |
| Addressable URLs for every view | `react-router-dom`; bookmarkable and shareable |
| Family and helper dashboards | Live counts, six-month spend/earnings chart, category breakdown |
| Post a task | Category picker, schedule, recurrence, priority, elder linkage, photo upload, budget guidance from observed ranges |
| Full lifecycle with conditional accept | Prevents double assignment |
| Live propagation | Realtime channels on `tasks`, `notifications` and `emergency_alerts` |
| Elder profiles — full CRUD | Blood group, conditions, medication, mobility, languages, preferred hospital, emergency contacts |
| Ratings and reviews | Written back to the helper's aggregate by database trigger |
| Payments view | Ledger of balance top-ups and settlements; helper-side earnings |
| Emergency alerts | Raise, broadcast, resolve; live board for helpers |
| Notifications | Live, with unread badge, per-item and bulk mark-as-read |
| Printable task record | Print stylesheet; "save as PDF" from any task |
| Accessibility | 17px base, `prefers-reduced-motion` honoured, visible focus rings, skip link, labelled controls |

### What changed from the dissertation prototype

| Prototype limitation | Now |
|---|---|
| Emergency alerts not live | Added to the realtime publication and subscribed |
| Notifications read-only, never sent to helpers, `read` never written | Live channel, mark-as-read, sent to both parties on every transition |
| Write results discarded — rejected writes failed silently | All data access goes through `src/lib/api.ts`, returning `{ data, error }` |
| Elder profiles could not be edited or deleted | Full CRUD |
| No addressable URLs | Real routing throughout |
| Fixed-width sidebar, no mobile chrome | Responsive shell with a mobile drawer |
| No ratings | Ratings, reviews and a trigger-maintained helper aggregate |

Two limitations are **unchanged and open**: the `task-images` storage bucket is
still public, and there is still no automated test suite.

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
database: ownership by row-level security keyed on `auth.uid()`, and status,
priority and rating ranges by check constraints.

### Data model

| Table | Purpose |
|---|---|
| `profiles` | One-to-one with the authenticated user; name, phone, city, role, languages, verification status, aggregate rating |
| `elders` | Elder reference records owned by a family member |
| `tasks` | Posted tasks; poster, assignee, lifecycle timestamps, evidence, rating |
| `emergency_alerts` | Urgent broadcast requests with active/resolved status |
| `notifications` | Messages addressed to a single user, optionally linked to a task |
| `wallet_transactions` | Balance and settlement ledger |

---

## Getting started

### Prerequisites

- Node.js 20 LTS or later, npm 10 or later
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

Files in [`db/`](db/) are applied **in numbered order** against an empty Supabase
project. `07_platform_upgrade.sql` is idempotent and additive — it can be run on
an existing project without dropping anything. The app degrades gracefully if it
has not been applied: the payments page says so, and profile writes fall back to
the core columns.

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
file holding the entire product: marketing site, family app and helper app, with
all CSS and JavaScript inlined. It needs no server, no database and no
environment variables. Open it, email it, or drop it on any static host.

It works because `vite.demo.config.ts` swaps `src/lib/supabase.ts` for
`src/preview/mockSupabase.ts` — an in-memory stand-in implementing the same
query-builder, auth, storage and realtime surface, backed by the fixtures in
`src/preview/fixtures.ts`. Writes really mutate that store, so accepting a task
moves it out of the pool and rating one changes the helper's average. Nothing
survives a reload, which is the point.

The demo uses `HashRouter` rather than `BrowserRouter`, because a single static
file is served from a host that knows nothing about the app's routes. A `DemoBar`
— present only in this build — switches between the marketing site and the two
role dashboards without inventing credentials.

**None of this touches the real application.** `vite.config.ts`, `src/main.tsx`
and every file under `src/pages` and `src/components` are shared and unmodified;
the demo is additive.

### Evaluating the two roles

Register two accounts — one family member, one helper — and open them in **two
independent browser sessions** (one ordinary window, one incognito). A single
browser profile cannot hold both, and the properties that distinguish this system
are those in which an action by one role becomes visible to the other, live.

---

## Design system

Defined once in `src/index.css` as Tailwind 4 theme tokens.

- **Palette** — deep teal, marigold accent, cream ground. Chart colours live in
  `src/lib/chartTheme.ts` and were validated against a colour-vision-deficiency
  checker: lightness band, chroma floor, adjacent-pair CVD separation,
  normal-vision floor and 3:1 contrast all pass. Do not add a fourth categorical
  hue without re-running that check.
- **Type** — Fraunces for display, Plus Jakarta Sans for UI, on a **17px base**,
  one step larger than a typical SaaS product because a share of the end users
  are over 60.
- **Motion** — a single `IntersectionObserver` reveals sections on scroll, with a
  scroll-driven safety sweep so fast scrolling never leaves a section blank, and
  the whole system disabled under `prefers-reduced-motion`.

---

## Roadmap

Ordered by consequence:

1. Third-party background verification, integrated rather than just ID capture
2. Payments held on the platform until a task is marked complete
3. An administrative role — dispute handling has no representation in the system today
4. Make the `task-images` bucket private; adopt signed URLs
5. Automated test suite — unit, and end-to-end against a seeded project
6. Real users from both sides in one town before opening a second
7. Vernacular interface and voice confirmation for the elder, not only the child
8. Server-side job to materialise recurring tasks
9. Diaspora payment rails so a task can be funded from the child's country

---

## Author

**Rakesh Ranjan Vejendla** — 2026
Developed from a Master's Software Engineering project (DLMCSPSE01), IU
Internationale Hochschule.
