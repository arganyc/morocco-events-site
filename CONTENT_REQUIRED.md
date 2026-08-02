# Content Required Before Launch

Every item below is currently either absent or marked `[VERIFY]` somewhere
in the codebase (search for `[VERIFY]` to find every instance — it appears
in `content/business.ts`, several page components, and inline copy). Nothing
in this list has been invented; the site intentionally shows a placeholder,
an empty state, or omits the claim entirely rather than guessing.

Legend:
- 🔴 **Verified/public** — factual claims about Morocco or the industry that
  need a current source before publishing (tourism stats, flight routes,
  seasonal guidance, infrastructure).
- 🟡 **Client-supplied** — facts about Capital Strategy Consulting / Morocco
  Events that only the company can provide.
- 🟢 **Suggested copy requiring approval** — draft language already written
  that a stakeholder should review, not verify from scratch.
- ⚪ **Optional future enhancement** — not required for launch.

---

## 🟡 Client-supplied — company facts

| Item | Where it's used | File |
|---|---|---|
| Founding year / years in business | Homepage trust strip, About, Insights timeline pattern | `content/business.ts` → `foundedYear` |
| Team member names, titles, bios, photos | About page | `app/about/page.tsx` |
| Office location(s) and address(es) | About, Organization schema, footer | `content/business.ts` → `offices` |
| ~~Monitored general inbox~~ — resolved: `admin@moroccoevents.pro` created and SMTP configured | Contact, RFP notifications | `content/business.ts` → `email.general` |
| ~~Monitored proposals inbox~~ — resolved: `info@moroccoevents.pro` created and SMTP configured | RFP notifications | `content/business.ts` → `email.proposals` |
| U.S. phone number (if any) | Contact, footer | `content/business.ts` → `phone.us` |
| Morocco office phone number | Contact, footer | `content/business.ts` → `phone.morocco` |
| WhatsApp Business number (only if verified/official) | Contact page (not yet built out — add once confirmed) | `content/business.ts` → `whatsapp` |
| North American representative — name, title, direct email/phone, signed agreement | `/north-america` page (currently shows "not yet authorized" state) | `content/business.ts` → `northAmericaRepresentative` |
| Legal entity type, registration number, VAT number | Terms, footer legal line | `content/business.ts` → `legal` |
| Verified LinkedIn / Instagram URLs | Footer, Organization schema | `content/business.ts` → `socials` |
| Logo file (SVG/PNG) | Header, Organization schema `logo` field (currently commented out) | `components/Header.tsx`, `components/schema/OrganizationSchema.tsx` |
| Calendly or Cal.com scheduling link | Contact page "Schedule a briefing" | `content/business.ts` → `booking.calendlyUrl` |

## 🟡 Client-supplied — trust & operations

| Item | Where it's used | File |
|---|---|---|
| Business registration & liability insurance documentation (English) | Safety & Risk Management page | `app/safety-risk-management/page.tsx` |
| Transportation/driver vetting standards | Safety & Risk Management, Transportation & Logistics service page | same + `content/services.ts` |
| Emergency response protocol, on-call hours, escalation path | Safety & Risk Management, homepage emergency-support mention | `app/safety-risk-management/page.tsx` |
| Site-inspection / risk-assessment process | Safety & Risk Management | same |
| Standard deposit schedule, cancellation terms, client-funds handling | Safety & Risk Management, Terms of Service | `app/terms/page.tsx` |
| Data retention period for RFP/contact submissions | Privacy Policy | `app/privacy/page.tsx` |
| Sustainability practices — specific, verifiable only (see file for the exact list of 6 items needed) | Sustainability page | `app/sustainability/page.tsx` |
| At least one client-approved case study (industry, group size, objective, services, challenge, solution, result, testimonial, gallery) | Case Studies page (currently correctly empty) | `content/case-studies.ts`, `app/case-studies/page.tsx` |
| At least one client-approved testimonial | Homepage, Case Studies | (not yet wired to a component — add once available) |
| Client logos, with written permission to display | Homepage trust strip | `components/TrustStrip.tsx` (currently only shows verified numeric stats, no logo row yet) |

## 🔴 Verified/public — Morocco/industry facts

| Item | Where it's used | File |
|---|---|---|
| Current flight routes/times from key U.S. origin markets to Marrakech (RAK) and Casablanca (CMN) | Why Morocco, Marrakech/Casablanca destination pages | `app/why-morocco/page.tsx`, `content/destinations.ts` |
| Seasonal guidance per destination (temperature, best months) | Every destination page | `content/destinations.ts` — each entry's `season` field |
| Drive times (Marrakech↔Agafay, Marrakech↔Atlas, Marrakech↔Essaouira, Marrakech↔Sahara) | Agafay, Atlas Mountains, Essaouira, Sahara destination pages | `content/destinations.ts` |
| Agadir convention-center capacity and timeline | Agadir destination page | `content/destinations.ts` |
| Any claim about major upcoming international events in Morocco (tournaments, expos) and their effect on hotel inventory/pricing | Why Morocco (currently deliberately omitted, not guessed) | `app/why-morocco/page.tsx` |
| Current Morocco tourism-sector statistics, if you want to cite any (visitor targets, MICE seat counts, etc.) | Why Morocco | `app/why-morocco/page.tsx` |

## 🟢 Suggested copy requiring approval

All service, destination, and program descriptions in `content/services.ts`,
`content/destinations.ts`, and `content/programs.ts` are original draft copy
written for this build, based on the business brief provided. None of it
contains invented statistics or claims — but it has not been reviewed by
anyone at Capital Strategy Consulting / Morocco Events for tone, accuracy of
operational detail, or brand voice. Review before publishing, particularly:

- The two seeded Insights articles (`content/insights.ts`) — general
  industry advice, not company-specific, but still worth a tone check.
- Privacy Policy and Terms of Service drafts (`app/privacy`, `app/terms`,
  `app/cookies`) — structurally complete but explicitly marked as needing
  legal review before publication.

## ⚪ Optional future enhancements

- French (and later Arabic) translations — see README.md "Internationalization."
- A downloadable Morocco planning-guide PDF (`/planner-resources` links to
  where it should go once it exists).
- A real headless CMS integration (see README.md "Content editing").
- Turnstile/reCAPTCHA verification (env vars are present, verification call
  is not yet implemented).
- A proper database instead of the local-file dev fallback.
- Additional Insight articles / an RSS feed.
