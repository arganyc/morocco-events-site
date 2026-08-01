import { z } from "zod";

/**
 * Shared validation schemas — used by both the client-side multi-step
 * form (per-step validation) and the API route (full server-side
 * validation). Keeping one schema per form avoids client/server drift.
 */

export const contactSchema = z.object({
  name: z.string().min(2, "Enter your full name").max(120),
  email: z.string().email("Enter a valid email address"),
  company: z.string().max(160).optional().or(z.literal("")),
  message: z.string().min(10, "Tell us a bit more (10+ characters)").max(4000),
  consent: z.literal(true, { errorMap: () => ({ message: "Consent is required to submit this form" }) }),
  // Honeypot — real users never see or fill this field (it's visually hidden).
  // Deliberately NOT constrained here: if we rejected a non-empty value at the
  // schema level, the API would return a 400 that tells a bot its submission
  // was flagged. Instead the schema accepts any value, and the route handler
  // checks it after parsing and silently no-ops on a non-empty value — see
  // app/api/contact/route.ts.
  companyWebsite: z.string().optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const rfpSchema = z.object({
  // Step 1 — Contact
  contactName: z.string().min(2, "Enter your full name").max(120),
  jobTitle: z.string().max(160).optional().or(z.literal("")),
  company: z.string().min(1, "Company or organization is required").max(160),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().max(40).optional().or(z.literal("")),
  country: z.string().min(1, "Select your country").max(80),
  preferredContact: z.enum(["email", "phone", "either"]),

  // Step 2 — Program
  plannerType: z.enum([
    "incentive_agency",
    "independent_planner",
    "meeting_management_company",
    "corporate_in_house",
    "association",
    "luxury_travel_advisor",
    "wedding_planner",
    "university_nonprofit",
    "sports_special_interest",
    "private_traveler",
    "other",
  ]),
  eventType: z.enum([
    "meetings_incentives",
    "conference_congress",
    "corporate_event_production",
    "executive_retreat_team_building",
    "destination_wedding",
    "luxury_group_travel",
    "tailor_made_tour",
    "other",
  ]),
  destinations: z.array(z.string()).min(1, "Select at least one destination"),
  preferredDates: z.string().max(160).optional().or(z.literal("")),
  dateFlexibility: z.enum(["fixed", "flexible_within_month", "flexible_within_quarter", "not_determined"]),
  nights: z.string().max(20).optional().or(z.literal("")),
  attendeeCount: z.string().min(1, "Estimated attendee/guest count is required").max(40),
  originMarkets: z.string().max(300).optional().or(z.literal("")),
  airportNeeds: z.string().max(300).optional().or(z.literal("")),

  // Step 3 — Requirements
  accommodationLevel: z.enum(["boutique", "four_star", "five_star", "mixed", "not_determined"]),
  roomBlockNeeds: z.string().max(500).optional().or(z.literal("")),
  meetingRequirements: z.string().max(1000).optional().or(z.literal("")),
  productionRequirements: z.string().max(1000).optional().or(z.literal("")),
  registrationNeeds: z.string().max(500).optional().or(z.literal("")),
  transportRequirements: z.string().max(500).optional().or(z.literal("")),
  diningRequirements: z.string().max(500).optional().or(z.literal("")),
  activityRequirements: z.string().max(500).optional().or(z.literal("")),
  accessibilityRequirements: z.string().max(500).optional().or(z.literal("")),
  dietaryRequirements: z.string().max(500).optional().or(z.literal("")),
  securityRequirements: z.string().max(500).optional().or(z.literal("")),
  languageRequirements: z.string().max(300).optional().or(z.literal("")),

  // Step 4 — Budget & timeline
  budgetRange: z.enum([
    "under_50k",
    "50k_150k",
    "150k_350k",
    "350k_750k",
    "750k_plus",
    "not_determined",
  ]),
  budgetCurrency: z.enum(["usd", "eur", "gbp", "other"]),
  decisionTimeline: z.string().max(160).optional().or(z.literal("")),
  proposalDeadline: z.string().max(60).optional().or(z.literal("")),
  howHeard: z.string().max(160).optional().or(z.literal("")),

  // Step 5 — Consent
  newsletterOptIn: z.boolean().default(false),
  consent: z.literal(true, { errorMap: () => ({ message: "Consent is required to submit this RFP" }) }),

  // Attribution (populated automatically, not shown to the user)
  utm: z
    .object({
      source: z.string().optional(),
      medium: z.string().optional(),
      campaign: z.string().optional(),
      term: z.string().optional(),
      content: z.string().optional(),
    })
    .optional(),
  referrer: z.string().optional(),
  landingPage: z.string().optional(),

  // Honeypot — see the contactSchema comment above for why this is
  // intentionally unconstrained at the schema level.
  companyWebsite: z.string().optional().or(z.literal("")),
});

export type RfpInput = z.infer<typeof rfpSchema>;

/** Field groups used to drive the multi-step client form + per-step validation. */
export const rfpSteps = [
  {
    id: "contact",
    title: "Contact details",
    fields: ["contactName", "jobTitle", "company", "email", "phone", "country", "preferredContact"] as const,
  },
  {
    id: "program",
    title: "Program details",
    fields: [
      "plannerType",
      "eventType",
      "destinations",
      "preferredDates",
      "dateFlexibility",
      "nights",
      "attendeeCount",
      "originMarkets",
      "airportNeeds",
    ] as const,
  },
  {
    id: "requirements",
    title: "Requirements",
    fields: [
      "accommodationLevel",
      "roomBlockNeeds",
      "meetingRequirements",
      "productionRequirements",
      "registrationNeeds",
      "transportRequirements",
      "diningRequirements",
      "activityRequirements",
      "accessibilityRequirements",
      "dietaryRequirements",
      "securityRequirements",
      "languageRequirements",
    ] as const,
  },
  {
    id: "budget",
    title: "Budget & timeline",
    fields: ["budgetRange", "budgetCurrency", "decisionTimeline", "proposalDeadline", "howHeard"] as const,
  },
  {
    id: "review",
    title: "Review & submit",
    fields: ["newsletterOptIn", "consent"] as const,
  },
] as const;
