import { Destination } from "./types";

export const destinations: Destination[] = [
  {
    slug: "marrakech",
    name: "Marrakech",
    region: "Imperial City",
    summary:
      "The core of Morocco's meetings market — international-standard hotels, riad venues, and the gateway to the desert and Atlas Mountains.",
    description: [
      "Marrakech carries the widest range of venue types of any Moroccan city: international conference hotels, restored palaces, and private riads within the medina walls. For most incentive and conference programs, it is the natural home base.",
      "The city also functions as a hub — the Agafay desert and Atlas foothills are both under an hour away, making single- and multi-destination programs equally practical.",
    ],
    bestFor: ["Incentive programs", "Conferences", "Executive retreats", "Destination weddings"],
    gettingThere: "Marrakech Menara Airport (RAK) receives direct and connecting flights from major U.S. and European gateways. [VERIFY current route list before publishing specific airline claims.]",
    season: "[VERIFY seasonal guidance — Marrakech summers run hot; spring and autumn are typically favored for outdoor programming, but confirm current advisories before publishing.]",
    relatedServices: ["meetings-incentives", "executive-retreats-team-building", "destination-weddings-celebrations"],
  },
  {
    slug: "casablanca",
    name: "Casablanca",
    region: "Business Capital",
    summary:
      "Morocco's commercial and financial center — business-district hotels and convention facilities suited to corporate conferences.",
    description: [
      "As Morocco's largest city and primary international gateway, Casablanca offers the modern venue infrastructure that large corporate conferences and government delegations expect, paired with strong air connectivity for multi-market attendee groups.",
      "Programs based here often pair a Casablanca conference with a Marrakech or coastal extension for delegates staying beyond the core agenda.",
    ],
    bestFor: ["Conferences & congresses", "Corporate events", "Government delegations"],
    gettingThere: "Mohammed V International Airport (CMN) is Morocco's principal long-haul gateway. [VERIFY current route list before publishing.]",
    season: "Year-round business destination; [VERIFY specific seasonal notes].",
    relatedServices: ["conferences-congresses", "corporate-events-production", "transportation-logistics"],
  },
  {
    slug: "rabat",
    name: "Rabat",
    region: "Administrative Capital",
    summary:
      "Morocco's political capital — a calmer, protocol-appropriate setting for government and institutional programs.",
    description: [
      "Rabat's role as the administrative capital makes it a natural fit for government-adjacent conferences, diplomatic programs, and association congresses that benefit from proximity to ministries and embassies.",
      "The city is quieter and more formal than Marrakech or Casablanca, with a compact, walkable historic core (the Kasbah of the Udayas and the medina) available for cultural programming around the core agenda.",
    ],
    bestFor: ["Government & institutional programs", "Association congresses"],
    gettingThere: "Served via Rabat–Salé Airport (RBA) or a short transfer from Casablanca (CMN). [VERIFY current routing.]",
    season: "[VERIFY seasonal guidance before publishing.]",
    relatedServices: ["conferences-congresses", "transportation-logistics"],
  },
  {
    slug: "fez",
    name: "Fez",
    region: "Spiritual Capital",
    summary:
      "Morocco's spiritual and intellectual capital — the country's best-preserved medina and a center for artisan heritage.",
    description: [
      "Fez holds one of the world's largest car-free urban environments — a medina of narrow lanes, historic madrasas, and working artisan workshops. For educational, cultural, and heritage-focused groups, it offers a depth of programming that coastal or resort destinations cannot.",
      "It works best as a dedicated cultural stop within a multi-city itinerary rather than a conference base, given its more limited large-venue infrastructure.",
    ],
    bestFor: ["Tailor-made tours", "University & educational travel", "Heritage-focused groups"],
    gettingThere: "Fès–Saïss Airport (FEZ) or a scenic overland transfer from Casablanca or Rabat.",
    season: "[VERIFY seasonal guidance before publishing.]",
    relatedServices: ["tailor-made-tours", "luxury-group-travel"],
  },
  {
    slug: "tangier",
    name: "Tangier",
    region: "Northern Gateway",
    summary:
      "A coastal, European-facing city — a natural pre- or post-program extension and a road-show-friendly production base.",
    description: [
      "Tangier's position at the meeting point of the Mediterranean and the Atlantic gives it a distinct character from Morocco's interior cities, with strong ferry and air links to Europe. It works well as an extension city for groups adding a second destination, or as a base for brand activations wanting a European-adjacent backdrop.",
    ],
    bestFor: ["Pre/post-program extensions", "Corporate events & production"],
    gettingThere: "Ibn Battouta Airport (TNG), with additional ferry connections from Spain.",
    season: "[VERIFY seasonal guidance before publishing.]",
    relatedServices: ["corporate-events-production", "tailor-made-tours"],
  },
  {
    slug: "essaouira",
    name: "Essaouira",
    region: "Atlantic Coast",
    summary:
      "A windswept fortified port town — the relaxed counterpoint to Marrakech's energy, popular for wellness and leisure extensions.",
    description: [
      "Essaouira's UNESCO-listed medina, Atlantic light, and slower pace make it a favored extension for groups wanting a wellness, culinary, or leisure add-on after a Marrakech-based program. It is also a popular choice for smaller destination weddings seeking a coastal setting.",
    ],
    bestFor: ["Wellness & leisure extensions", "Smaller destination weddings", "Luxury group travel"],
    gettingThere: "Essaouira–Mogador Airport (SOU), or roughly a 2.5-hour overland transfer from Marrakech. [VERIFY drive time before publishing.]",
    season: "[VERIFY seasonal guidance — coastal winds are a known factor; confirm current advisories.]",
    relatedServices: ["luxury-group-travel", "destination-weddings-celebrations"],
  },
  {
    slug: "agadir",
    name: "Agadir",
    region: "Southern Coast",
    summary:
      "A resort-style beach destination with expanding convention infrastructure.",
    description: [
      "Agadir offers Morocco's most resort-oriented beachfront, with large hotel properties suited to incentive groups wanting a beach-based program. [VERIFY current and planned convention-center capacity before publishing specific figures — infrastructure in this region is actively expanding.]",
    ],
    bestFor: ["Beach-based incentive programs", "Large-scale conferences (subject to verified venue capacity)"],
    gettingThere: "Al Massira Airport (AGA).",
    season: "[VERIFY seasonal guidance before publishing.]",
    relatedServices: ["meetings-incentives", "conferences-congresses"],
  },
  {
    slug: "atlas-mountains",
    name: "Atlas Mountains",
    region: "Mountain Region",
    summary:
      "Berber villages, high-altitude terrain, and team-building landscapes within reach of Marrakech.",
    description: [
      "The Atlas foothills, roughly 45–90 minutes from Marrakech depending on the valley, offer hiking, village visits, and team-building terrain that contrasts sharply with the city and desert legs of a program. [VERIFY drive times for specific valleys before publishing.]",
    ],
    bestFor: ["Team-building days", "Executive retreat excursions"],
    gettingThere: "Overland transfer from Marrakech; no direct commercial airport.",
    season: "[VERIFY seasonal guidance — mountain routes can be affected by winter weather.]",
    relatedServices: ["executive-retreats-team-building"],
  },
  {
    slug: "agafay-desert",
    name: "Agafay Desert",
    region: "Near Marrakech",
    summary:
      "A rocky desert landscape roughly 45 minutes from Marrakech — Morocco Events' signature closing-night setting.",
    description: [
      "Agafay's proximity to Marrakech makes it uniquely practical among desert destinations: guests can experience a private dinner under the stars, a desert camp evening, or team-building activities without the multi-day travel the Sahara requires.",
      "It scales from an intimate 15-person dinner to a full incentive-group takeover with staging and production.",
    ],
    bestFor: ["Closing-night dinners", "Team building", "Incentive program evenings"],
    gettingThere: "Roughly 45 minutes by road from Marrakech. [VERIFY exact drive time before publishing.]",
    season: "Accessible year-round; [VERIFY seasonal temperature guidance before publishing].",
    relatedServices: ["meetings-incentives", "executive-retreats-team-building"],
  },
  {
    slug: "sahara-desert",
    name: "Sahara Desert",
    region: "Multi-Day Extension",
    summary:
      "The full Sahara experience — multi-day journeys to Merzouga or Zagora for groups with the time to go further.",
    description: [
      "Unlike Agafay, a genuine Sahara program (Merzouga or Zagora) requires a multi-day overland journey or a domestic flight connection. It suits smaller groups and tailor-made itineraries with the flexibility to build in the extra travel time, rather than large conference groups on a tight schedule.",
    ],
    bestFor: ["Tailor-made tours", "Luxury group travel", "Small-group incentive extensions"],
    gettingThere: "Multi-day overland journey from Marrakech, or a domestic flight connection where available. [VERIFY current routing and drive times.]",
    season: "[VERIFY seasonal guidance — desert temperature swings are significant; confirm current advisories.]",
    relatedServices: ["luxury-group-travel", "tailor-made-tours"],
  },
];

export function getDestinationBySlug(slug: string) {
  return destinations.find((d) => d.slug === slug);
}
