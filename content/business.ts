/**
 * CENTRAL BUSINESS INFORMATION CONFIG
 * ------------------------------------------------------------------
 * This is the single source of truth for unverified/verifiable business
 * facts: legal name, DBA, domain, contact channels, and any claim that
 * must not be hard-coded into page copy. Update this file once real
 * information is confirmed — every page that references these values
 * will update automatically.
 *
 * Anything marked `null` or with a `[VERIFY]` comment is NOT yet
 * confirmed and must not be treated as real. See CONTENT_REQUIRED.md
 * for the full checklist.
 */

export const business = {
  legalName: "Capital Strategy Consulting",
  dba: "Morocco Events",
  domain: "moroccoevents.pro",
  siteUrl: "https://www.moroccoevents.pro",
  shortName: "Morocco Events",
  tagline: "Morocco Meetings, Events & Tailor-Made Journeys — Delivered Locally, Supported Internationally",

  // [VERIFY] Founding date / years in operation — do not display until confirmed.
  foundedYear: null as number | null,

  // [VERIFY] Primary contact channels — replace placeholders before launch.
  email: {
    general: "hello@moroccoevents.pro", // [VERIFY] confirm inbox exists and is monitored
    proposals: "proposals@moroccoevents.pro", // [VERIFY]
  },
  phone: {
    us: null as string | null, // [VERIFY] U.S. number, if a North American line is authorized
    morocco: null as string | null, // [VERIFY] Morocco office line
  },
  whatsapp: null as string | null, // [VERIFY] verified WhatsApp Business number only

  offices: [] as Array<{ city: string; country: string; address: string | null; isHQ: boolean }>,
  // [VERIFY] Replace with confirmed, addressable office locations only, e.g.:
  // { city: "Casablanca", country: "Morocco", address: null, isHQ: true }

  northAmericaRepresentative: {
    // [VERIFY] Populate only once a representation agreement is signed.
    authorized: false,
    name: null as string | null,
    title: "Director of North American Partnerships",
    email: null as string | null,
    phone: null as string | null,
    region: "Washington, D.C. area",
  },

  socials: {
    // [VERIFY] Add only verified, live profile URLs.
    linkedin: null as string | null,
    instagram: null as string | null,
  },

  legal: {
    entityType: "[VERIFY entity type, e.g. SARL / LLC]",
    registrationNumber: null as string | null,
    vatNumber: null as string | null,
  },

  booking: {
    calendlyUrl: null as string | null, // [VERIFY] wire up once a scheduling tool is chosen
  },

  analytics: {
    // Populated via environment variables at build time — see .env.example.
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID || null,
    plausibleDomain: process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || null,
  },
};

export type Business = typeof business;
