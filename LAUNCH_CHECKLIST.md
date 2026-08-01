# Launch Checklist

Work through this after `CONTENT_REQUIRED.md` is resolved and before pointing
DNS at production.

## Domain & hosting
- [ ] `moroccoevents.pro` registered and accessible
- [ ] Hosting platform chosen (Vercel is the lowest-friction fit for Next.js App Router)
- [ ] Production environment variables set from `.env.example` (real SMTP, CRM webhook if used, analytics ID if used)
- [ ] `NEXT_PUBLIC_*` variables confirmed correct at build time, not just runtime (Next.js inlines these at build)

## DNS & email authentication
- [ ] A/CNAME records pointed at hosting platform
- [x] `www` vs apex canonicalization decided — deployed and live at the apex domain (`https://moroccoevents.pro`, no `www`); `content/business.ts` → `siteUrl` matches. If `www.moroccoevents.pro` should also resolve, add it as a domain alias on Hostinger with a redirect to the apex.
- [ ] SPF record covering your transactional email sender
- [ ] DKIM configured for the sending domain
- [ ] DMARC policy set (start at `p=none` and tighten after monitoring)

## Forms
- [ ] Real SMTP credentials in production env — confirm a live send with `npm run start` locally against production env vars before deploying
- [ ] Confirm `business.email.general` and `business.email.proposals` inboxes exist and are monitored
- [ ] Decide on file-upload storage for production (local disk only works on a persistent-disk host — see README "File uploads") and swap `app/api/rfp/route.ts` if using S3/GCS/R2
- [ ] If deploying to a serverless/ephemeral host, either move uploads to object storage first or accept that `data/uploads` and `data/submissions.local.json` will not persist
- [ ] CRM webhook URL configured and tested end-to-end, if used
- [ ] Rate limiter upgraded from in-memory to a shared store if deploying more than one instance
- [ ] Turnstile/reCAPTCHA wired in if spam volume warrants it beyond the honeypot

## Analytics & consent
- [ ] Analytics provider chosen (GA4 or Plausible) and env var set — currently neither is wired into `app/layout.tsx`; add the script/component there once chosen
- [ ] Consent banner implemented if serving EU visitors or otherwise required in your target markets
- [ ] `app/cookies/page.tsx` updated to accurately describe whatever is actually enabled

## Legal approval
- [ ] Privacy Policy reviewed by counsel and finalized (`app/privacy/page.tsx`)
- [ ] Terms of Service reviewed by counsel and finalized (`app/terms/page.tsx`)
- [ ] Cookie Policy finalized to match actual analytics/consent setup
- [ ] Data retention policy for RFP/contact submissions decided and reflected in Privacy Policy

## Redirects & technical SEO
- [ ] No stray `#` or dead links — see verification note below
- [ ] `content/business.ts` → `siteUrl` matches the real production URL exactly (this feeds canonical tags, sitemap, and JSON-LD)
- [ ] Sitemap reachable at `/sitemap.xml` and robots at `/robots.txt` on production
- [ ] Submit sitemap to Google Search Console and Bing Webmaster Tools
- [ ] Verify structured data with Google's Rich Results Test on at least: homepage, one service page, one destination page, Planner Resources (FAQ schema)

## Backups & monitoring
- [ ] If a database is added later, confirm automated backups are enabled
- [ ] Error monitoring configured (Sentry or platform-native equivalent) — none is wired in this build
- [ ] Uptime monitoring on the homepage and `/api/rfp`

## Form tests (re-run against the live production URL before announcing launch)
- [ ] Submit the contact form with valid data — confirm both the internal notification and the auto-acknowledgment arrive
- [ ] Submit the contact form with an invalid email — confirm the inline error shows correctly
- [ ] Submit the RFP form through all 5 steps, including a file upload — confirm the confirmation page shows a reference number and the internal email arrives with an attachment reference
- [ ] Attempt an RFP submission with the honeypot field populated via browser devtools — confirm it returns a normal success response with no email sent
- [ ] Submit six requests to the same form within 10 minutes — confirm the 6th is rate-limited

## Mobile & accessibility spot-check
- [ ] Test primary nav (mega-menu) and mobile nav (hamburger) at 375px, 768px, 1024px, 1440px widths
- [ ] Tab through the RFP form with keyboard only — confirm focus is visible at every step and the progress indicator is announced sensibly
- [ ] Run a screen reader pass (VoiceOver or NVDA) over the homepage and RFP form
- [ ] Run Lighthouse against the deployed production URL (not localhost) — this was not run in the build sandbox; see README "What was NOT verified"

## Search engine submission
- [ ] Google Search Console property verified
- [ ] Bing Webmaster Tools property verified
- [ ] Sitemap submitted to both
