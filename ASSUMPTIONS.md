# Assumptions & Unresolved Questions

A concise summary of decisions made without a client answer available, and
what's still genuinely open.

## Assumptions made

1. **English-only launch.** The spec allows this explicitly when French
   content isn't ready for review. No route-level i18n was implemented —
   see README "Internationalization" for the retrofit path.
2. **No database.** Given no database credentials or hosting decision was
   available, the build uses the documented email-only fallback (with a
   local-file dev convenience log) rather than provisioning a database.
3. **Next.js 14.2.35, not 16.x.** npm's registry currently offers Next.js
   16.2.x as latest stable. This build intentionally stayed on the 14.x line
   (patched to the latest 14.2.x release, which resolves the security
   advisory present in 14.2.5) because 16.x includes breaking changes to
   the App Router APIs that would need separate verification, and stability
   was prioritized over being on the newest major version. Upgrading is a
   reasonable follow-up but should be its own change, tested independently.
4. **No CMS provisioned.** Per the brief's own instruction not to
   automatically purchase or provision tooling, the content layer is
   TypeScript data files shaped to be CMS-ready rather than connected to a
   live CMS product.
5. **`https://moroccoevents.pro` (apex, no `www`) is the canonical URL**,
   matching how the site is actually deployed on Hostinger. If you later
   want `www.moroccoevents.pro` to be canonical instead, update
   `content/business.ts` → `siteUrl` and set up the domain/redirect on
   Hostinger — every canonical tag, sitemap entry, and JSON-LD reference
   derives from that one value.
6. **No analytics enabled by default**, to avoid shipping a tracking
   decision (and any associated consent obligation) without instruction.
7. **Legal pages are structural drafts, not final documents.** Given the
   spec's own requirement that legal claims be accurate, and that this
   assistant is not a lawyer, Privacy/Terms/Cookies are scaffolded with the
   right sections and explicit "pending legal review" framing rather than
   invented enforceable language.
8. **Two Insight articles seeded** as evergreen, non-claim-dependent content
   (how to evaluate a DMC; a realistic planning timeline) to demonstrate the
   article template without needing Morocco-specific statistics that would
   require live verification.
9. **Case studies and testimonials ship empty**, with an honest "available
   upon request" state, rather than any placeholder that could be mistaken
   for a real (if incomplete) project.

## Open questions for Capital Strategy Consulting / Morocco Events

These block full launch-readiness and are also listed in
`CONTENT_REQUIRED.md`, but the highest-priority subset is:

1. Do you want a **database** at all, or is email + optional CRM webhook
   sufficient long-term? This affects hosting choice materially (a database
   argues for a host with a managed Postgres add-on; email-only works
   anywhere, including fully serverless).
2. **Which CRM (if any)** should the webhook adapter target? The code is
   provider-agnostic; picking one determines what the receiving end needs
   to look like.
3. **Is a North American representative agreement signed yet?** The
   `/north-america` page is built to flip on automatically the moment
   `content/business.ts` → `northAmericaRepresentative.authorized` is set
   to `true` with real details.
4. **What's the realistic timeline for real photography?** This affects how
   much of the current placeholder-heavy visual design should be treated as
   final layout vs. revisited once real images exist (placeholder boxes are
   sized correctly for their slots, but a photo-forward hero, for instance,
   changes the homepage's whole first impression).
5. **Is French content coming, and on what timeline?** Determines whether
   the i18n retrofit is worth scheduling now or later.
