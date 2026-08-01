import { Program } from "./types";

export const programs: Program[] = [
  {
    slug: "executive-retreat-marrakech-agafay",
    code: "Program A",
    name: "Executive Retreat — Marrakech & Agafay",
    audience: "Leadership teams, boards, and small executive groups",
    groupSize: "15–30 guests",
    duration: "4–5 nights",
    route: "Marrakech & Agafay Desert",
    objective:
      "Combine genuine meeting productivity with a setting distinctive enough that leadership remembers the trip, not just the agenda.",
    atAGlance: [
      { label: "Group size", value: "15–30 guests" },
      { label: "Duration", value: "4–5 nights" },
      { label: "Base", value: "Marrakech, with a desert evening in Agafay" },
      { label: "Meeting format", value: "Private meeting space with full AV support" },
      { label: "Pricing", value: "Illustrative only — final scope and pricing depend on season, hotel category, and group profile" },
    ],
    itinerary: [
      { day: "Day 1", title: "Arrival & welcome", description: "Private airport meet-and-greet, hotel check-in, and an informal welcome dinner to open the retreat." },
      { day: "Day 2", title: "Meeting sessions", description: "Full-day meeting sessions in a private venue with AV support, working lunch, and a free evening in Marrakech." },
      { day: "Day 3", title: "Culture & continued sessions", description: "Morning medina experience or guided cultural activity, afternoon meeting sessions, and a chef's-table dinner." },
      { day: "Day 4", title: "Agafay desert evening", description: "Transfer to Agafay for a team-building activity or wellness session, followed by a private dinner under the stars." },
      { day: "Day 5", title: "Departure", description: "Leisure morning and private airport transfers home." },
    ],
    includedCategories: [
      "Boutique riad or 5-star resort accommodation",
      "Private meeting space with full AV support",
      "Desert camp dinner and evening experience",
      "Guided medina and cultural activity",
      "All private ground transportation and airport transfers",
      "Dedicated on-site program manager",
    ],
    customization: [
      "Extend with a coastal or mountain add-on for partners/spouses",
      "Add a facilitated offsite or leadership workshop component",
      "Scale accommodation tier up or down",
      "Add wellness programming (yoga, spa, guided walks)",
    ],
    seasonalNotes:
      "[VERIFY current seasonal guidance for Marrakech and Agafay before publishing specific temperature or timing claims.]",
    relatedDestinations: ["marrakech", "agafay-desert"],
    relatedServices: ["executive-retreats-team-building"],
  },
  {
    slug: "morocco-incentive-program",
    code: "Program B",
    name: "Morocco Incentive Program",
    audience: "Incentive houses and corporate sales-recognition teams",
    groupSize: "50–150 guests",
    duration: "5–6 nights",
    route: "Marrakech, Atlas Mountains, optional Casablanca extension",
    objective:
      "Deliver a reward trip that reads as genuinely exclusive — daily activity choices, a full gala production, and a setting few competitors can match.",
    atAGlance: [
      { label: "Group size", value: "50–150 guests" },
      { label: "Duration", value: "5–6 nights" },
      { label: "Base", value: "Marrakech, with an Atlas Mountains day and optional Casablanca extension" },
      { label: "Signature moment", value: "Gala dinner & awards ceremony" },
      { label: "Pricing", value: "Illustrative only — final scope and pricing depend on season, hotel category, and group profile" },
    ],
    itinerary: [
      { day: "Day 1", title: "VIP arrival", description: "Private arrival experience, welcome reception, and hotel check-in." },
      { day: "Day 2", title: "Choice-based activities", description: "Guests choose among cultural, adventure, or wellness activity tracks; group dinner in the evening." },
      { day: "Day 3", title: "Atlas Mountains excursion", description: "Full-day excursion into the Atlas foothills with village visits and a team-building format." },
      { day: "Day 4", title: "Free day & leisure options", description: "Optional spa, shopping, or golf, with an open evening in Marrakech." },
      { day: "Day 5", title: "Gala & awards ceremony", description: "The program's signature evening — full staging, entertainment, and awards production." },
      { day: "Day 6", title: "Departure or Casablanca extension", description: "Direct departure, or an optional Casablanca extension for guests staying longer." },
    ],
    includedCategories: [
      "Full incentive itinerary with daily activity choices",
      "Gala dinner and awards-ceremony production",
      "Atlas Mountains team-building day",
      "Optional spouse/partner program",
      "All group transfers and ground transportation",
      "Dedicated on-site program management team",
    ],
    customization: [
      "Add a Casablanca or coastal extension",
      "Adjust activity tracks to match the group's demographic",
      "Scale production level for the gala evening",
      "Add a CSR or community-engagement activity",
    ],
    seasonalNotes:
      "[VERIFY current seasonal guidance for Marrakech and the Atlas Mountains before publishing specific claims.]",
    relatedDestinations: ["marrakech", "atlas-mountains", "casablanca"],
    relatedServices: ["meetings-incentives"],
  },
  {
    slug: "conference-association-program",
    code: "Program C",
    name: "Conference / Association Program",
    audience: "Associations, corporate conference planners, and congress organizers",
    groupSize: "150–500+ attendees — [verified venue capacity required before this figure is quoted to a client]",
    duration: "Scoped to agenda; typically 3–5 nights",
    route: "Hotel or convention venue (Casablanca, Marrakech, or Rabat)",
    objective:
      "Run the operational backbone of a large conference — registration through closing gala — so the program executes on schedule at scale.",
    atAGlance: [
      { label: "Group size", value: "150–500+ attendees, subject to verified venue capacity" },
      { label: "Duration", value: "Typically 3–5 nights, scoped to the agenda" },
      { label: "Base", value: "Convention hotel or dedicated venue" },
      { label: "Core deliverable", value: "Registration, transfers, production, and closing gala" },
      { label: "Pricing", value: "Illustrative only — quoted per RFP against a specific venue and attendee count" },
    ],
    itinerary: [
      { day: "Pre-event", title: "Registration opens", description: "Attendee registration and pre-arrival communication managed centrally." },
      { day: "Day 1", title: "Arrivals & opening", description: "Airport transfers at scale, badge pickup, and an opening reception." },
      { day: "Day 2–3", title: "General sessions & breakouts", description: "Full conference programming with staging, AV, and simultaneous translation as required." },
      { day: "Day 3–4", title: "Excursions & networking", description: "Optional half-day excursions or sponsor-hosted networking events." },
      { day: "Final night", title: "Closing gala", description: "Closing dinner and program wrap, with departure logistics coordinated the following day." },
    ],
    includedCategories: [
      "Attendee registration and on-site check-in systems",
      "Airport transfers at scale",
      "Staging, AV, and simultaneous translation",
      "Speaker and VIP logistics",
      "Optional pre/post excursions",
      "Closing gala production",
    ],
    customization: [
      "Add exhibitor and sponsor logistics",
      "Add multilingual interpretation for additional languages",
      "Layer in a CSR or legacy-project component",
      "Add pre- or post-conference tour options for delegates",
    ],
    seasonalNotes:
      "[VERIFY venue-specific capacity and seasonal availability before publishing or quoting.]",
    relatedDestinations: ["casablanca", "marrakech", "rabat"],
    relatedServices: ["conferences-congresses"],
  },
];

export function getProgramBySlug(slug: string) {
  return programs.find((p) => p.slug === slug);
}
