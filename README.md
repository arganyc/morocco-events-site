# Morocco Events — moroccoevents.pro

Marketing site and lead-generation platform for **Morocco Events** (a DBA of
**Capital Strategy Consulting**) — a Morocco-based destination management
company serving international meetings, incentives, conferences, retreats,
weddings, and tailor-made travel clients.

Built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

---

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in real values — see below
npm run dev                  # http://localhost:3000
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Local dev server with hot reload |
| `npm run build` | Production build (`next build`) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint (`next lint`) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run test` | Vitest unit/component tests |

**Verified in this sandbox:** `typecheck`, `lint`, `build`, and `test` all
pass cleanly. `next start` was smoke-tested against the homepage, a service
page, a destination page, a program page, the RFP page, and a nonexistent
route (correct 404). Both API routes (`/api/contact`, `/api/rfp`) were
exercised directly with curl: valid submissions, validation failures,
honeypot spam, and an invalid file-upload type all behaved as documented.
See "What was NOT verified" below for what's outside this sandbox's reach.

---

## Architecture

```
app/                      Routes (App Router). One folder per URL.
  services/[slug]/        Dynamic template — one file drives 8 service pages
  destinations/[slug]/    Dynamic template — one file drives 10 destination pages
  programs/[slug]/        Dynamic template — one file drives 3 sample programs
  insights/[slug]/        Dynamic template for the articles/SEO section
  api/rfp/route.ts        RFP form handler (multipart, file upload, email, CRM)
  api/contact/route.ts    Contact form handler
  sitemap.ts, robots.ts   Generated from the same content/ data below

components/                Reusable UI: Header (mega-menu), Footer, Hero,
  schema/                  CtaBand, cards, Accordion, Breadcrumbs, forms
  rfp/                     JSON-LD structured data components

content/                  DATA LAYER — the single source of truth.
  business.ts              Central business-info config (see below)
  services.ts               8 services, each with real copy
  destinations.ts          10 destinations, each with real copy
  programs.ts                3 sample programs with day-by-day itineraries
  faqs.ts, nav.ts, insights.ts, case-studies.ts, types.ts

lib/
  validation.ts            Zod schemas — shared by client form + API route
  email.ts                 SMTP adapter (falls back to console log if unset)
  rateLimit.ts              In-memory rate limiter (swap for Redis at scale)
  store.ts                  Dev-only local JSON-lines submission log
  crm.ts                    Optional webhook forwarder (HubSpot/Airtable/etc.)

tests/                     Vitest + Testing Library
```

### Why this shape

Every service, destination, and program is **data, not a hand-written
page**. Adding an 11th destination means adding one object to
`content/destinations.ts` — the route, metadata, schema.org markup,
breadcrumbs, and related-content links all follow automatically. This is
what "CMS-ready" means in this codebase: swapping the static `content/*.ts`
files for calls into a headless CMS (Sanity, Contentful, Payload, etc.) is a
localized change to those files, not a rewrite of the route tree.

---

## The central business-info config

**`content/business.ts`** is the single place unverified or business-critical
facts live: legal name, DBA, domain, contact emails/phone, office locations,
North American representative details, and social links.

Anything not yet confirmed is `null` or flagged `[VERIFY]` in a comment —
**never a fabricated placeholder value**. Components that display these
facts (like `TrustStrip` on the homepage) check for `null` and omit the
item entirely rather than rendering a fake number. See
**`CONTENT_REQUIRED.md`** for the full list of what's outstanding.

---

## Forms: RFP and contact

### How submissions flow

1. Client-side Zod validation (immediate feedback, per-step for the RFP).
2. Server-side re-validation with the **same Zod schema** (`lib/validation.ts`)
   — the client can't bypass this by editing JS.
3. Honeypot check (`companyWebsite` field, visually hidden). A bot that fills
   every field trips this; the API returns a normal-looking `200 OK` with no
   further action, rather than a `400` that would tell the bot it was caught.
4. In-memory rate limiting per IP (`lib/rateLimit.ts`) — 5 requests per
   10-minute window per form. **This resets on every server restart and does
   not share state across multiple instances.** Replace with a Redis-backed
   limiter (Upstash Ratelimit is a drop-in fit) before a multi-instance
   production deployment.
5. Email notification to the company + branded auto-acknowledgment to the
   submitter (`lib/email.ts`).
6. Optional CRM webhook forward (`lib/crm.ts`) if `CRM_WEBHOOK_URL` is set.
7. Optional local submission log (`lib/store.ts`) for dev/testing.

### Email

**No email is actually delivered unless `SMTP_HOST` is set in `.env.local`.**
Without it, `lib/email.ts` logs the message to the server console — this
keeps the app fully functional in development (and in this sandbox) without
real credentials, but **it is not a production delivery path.** Configure
SMTP via any provider (Postmark, SES, SendGrid, Resend, etc. all support
plain SMTP), or replace `lib/email.ts` with that provider's SDK — every
caller uses the same `sendMail()` function, so the swap is localized to one
file.

### File uploads

The RFP form accepts one optional PDF/Word/Excel attachment (max 10MB,
type-checked). Files are written to `data/uploads/` — **outside `/public`**,
so they're never web-accessible or executable. This is a local-disk store,
fine for a single-instance deployment but not for anything horizontally
scaled or ephemeral (e.g. most serverless hosts wipe local disk between
invocations). For production, swap the `fs.writeFile` call in
`app/api/rfp/route.ts` for an S3/GCS/R2 upload and store the resulting URL
instead.

### CRM / webhook

Set `CRM_WEBHOOK_URL` (and optionally `CRM_WEBHOOK_SECRET` for a bearer
token) to POST every submission as JSON to any endpoint — a native HubSpot
webhook, an Airtable automation, a Zapier/Make catch-hook, etc. No specific
CRM SDK is hard-coded, so you aren't locked into one provider.

### Storage

`lib/store.ts` appends submissions to `data/submissions.local.json`
(git-ignored). This is **not a database** — no concurrency safety, no
encryption at rest, no retention policy. It exists purely so local testing
doesn't lose data. Set `STORE_SUBMISSIONS=false` to disable it once you have
a real database or are relying solely on email + CRM forwarding.

**No database is wired into this build.** The spec allows either a database
or a documented email-only fallback; given no database credentials or schema
were available, this build ships the email-only path with the local-file
fallback described above. If you want a real database, the cleanest path is
Postgres + an ORM (Prisma or Drizzle) with a `submissions` table shaped like
the Zod schema — `lib/store.ts` is written as a single-function seam
(`saveSubmission`) specifically so that swap doesn't touch the API routes.

### Spam protection

Currently: honeypot field + in-memory rate limiting. `TURNSTILE_SECRET_KEY`
and `RECAPTCHA_SECRET_KEY` are present in `.env.example` as **placeholders
for future wiring** — no Turnstile/reCAPTCHA verification call is
implemented yet. Add the verification call at the top of each API route
handler if/when you enable one of those.

---

## SEO

- Per-page `metadata` (title, description, canonical) on every route.
- `app/sitemap.ts` and `app/robots.ts` generate `/sitemap.xml` and
  `/robots.txt` automatically from the same `content/*.ts` data — add a
  destination and it appears in the sitemap without touching either file.
- JSON-LD: `Organization`/`TravelAgency` sitewide, `BreadcrumbList` on every
  detail page, `Service` on service pages, `FAQPage` on Planner Resources,
  `Article` on Insight posts. **No `Review`/`AggregateRating` schema is
  used anywhere** — there are no real reviews to attach it to yet, and
  fabricating one would violate both this project's content-integrity rule
  and Google's structured-data guidelines.
- The RFP confirmation page is `noindex` (`robots: { index: false }`) and
  excluded in `robots.ts` — it's a transient state page, not content.

---

## Internationalization

**Not implemented in this build.** The spec asked the architecture to
*support* English/French (Arabic later) without necessarily shipping
translated content now. Given no French copy was provided or verified,
shipping a French route tree with machine-translated placeholder text would
violate the project's own content-integrity rule ("do not publish
machine-translated French as final without review").

If/when you're ready: the cleanest retrofit path is `next-intl` or the
built-in App Router i18n routing (`app/[locale]/...`), pulling strings out of
the `content/*.ts` files into locale-keyed JSON. Budget this as a discrete
follow-up project, not a toggle.

---

## Analytics & consent

No analytics are enabled by default. Set **one** of `NEXT_PUBLIC_GA4_ID` or
`NEXT_PUBLIC_PLAUSIBLE_DOMAIN` to enable Google Analytics 4 or Plausible —
neither is wired into `app/layout.tsx` yet in this build (the env vars are
read in `content/business.ts` in anticipation of that), so add the relevant
script tag/component to the layout once you've picked one, and add a consent
banner appropriate to your target markets before enabling any tracking for
EU visitors.

---

## Security

- Security headers (CSP, X-Frame-Options, Referrer-Policy,
  Permissions-Policy) are set in `next.config.mjs` for every route.
- No secrets are committed. `.env.example` contains only descriptive dummy
  values.
- Uploaded files are validated by MIME type and size, and stored outside the
  public web root.
- API routes never log full submission contents to error logs — only
  failure conditions are logged, and the console-fallback email logger
  (dev-only) intentionally logs message contents since it's standing in for
  a real inbox.

---

## Content editing without touching layout code

Every editable fact lives in `content/*.ts`:

- Add a destination → add an object to `content/destinations.ts`. The page,
  sitemap entry, and cross-links from related services/programs appear
  automatically.
- Same pattern for `services.ts`, `programs.ts`, `faqs.ts`, `insights.ts`.
- Business facts (contact info, North America rep, offices) → `business.ts`.
- Case studies → `content/case-studies.ts` is intentionally empty. See the
  comment in that file and in `app/case-studies/page.tsx` for the field
  shape a published case study needs.

**This is CMS-ready, not CMS-integrated.** If you want non-developers
editing content directly, the recommended next step is a lightweight
headless CMS (Sanity or a git-based one like Tina/Contentlayer both fit a
Next.js App Router project well) that exports data matching the shapes in
`content/types.ts` — swap the imports in each page from `content/*.ts` to
the CMS client, and nothing else changes. This build does **not** provision
or pay for any CMS on your behalf, per the project's own instruction not to
auto-purchase tooling.

---

## What was NOT verified in this sandbox

Being transparent about the edges of what "tested" means here:

- **No Playwright/browser e2e tests.** This sandbox's network allowlist
  doesn't include the domains Playwright needs to download browser
  binaries, so true end-to-end browser tests were not run. `tests/` covers
  critical logic (form validation schemas, rate limiting) and one component
  (Accordion) with Vitest + Testing Library instead. If you want e2e
  coverage, `npx playwright install` and a `tests-e2e/` directory covering
  homepage → RFP → confirmation and mobile nav are the natural next
  addition — the RFP form's `data-*`-free, semantic markup should make
  selectors straightforward to write.
- **No Lighthouse run.** No headless Chrome was available to run Lighthouse
  in this sandbox. The build ships small (First Load JS ~87–118KB per
  route), uses no client-side image libraries, and follows the accessibility
  practices below, but the 90+ target scores are not independently measured
  here — run `npx lighthouse` locally or in CI against a deployed preview
  before launch.
- **No real email delivery.** Verified the code path (validation → honeypot
  → rate limit → `sendMail()` → CRM forward → local store) via the console
  fallback; never sent a real SMTP message, since no credentials exist.
- **No real database.** See "Storage" above.
- **No visual design review against real photography.** Every image slot in
  the design is a labeled placeholder — see `IMAGE_MANIFEST.md`.

---

## Deployment

This is a standard Next.js App Router project — it deploys to Vercel,
Netlify, or any Node host without modification. For the file-upload and
rate-limiting caveats above, a platform with persistent disk (or an S3
adapter swapped in first) and a single-instance or session-affinity setup
will behave most predictably until those two pieces are upgraded.

See `LAUNCH_CHECKLIST.md` for the pre-launch checklist and
`CONTENT_REQUIRED.md` for the business facts still needed before this can go
live.
