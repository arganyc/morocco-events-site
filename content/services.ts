import { Service } from "./types";

export const services: Service[] = [
  {
    slug: "meetings-incentives",
    name: "Meetings & Incentives",
    audience: "Incentive houses, sales-performance teams, and corporate travel buyers",
    summary:
      "Reward trips and incentive programs built around Morocco's landscapes, hospitality, and sense of exclusivity.",
    description: [
      "An incentive trip has one job: make top performers feel like the company went further for them than any competitor would. Morocco does that work for you — a desert dinner under the stars or a private riad reception reads as effort, not a line item.",
      "We design the full arc of the trip, from VIP arrival through the closing gala, and handle every supplier relationship directly so your team has one point of contact instead of a chain of subcontractors.",
    ],
    capabilities: [
      "Program design and day-by-day itinerary planning",
      "Hotel and venue contracting at incentive-grade properties",
      "Gala dinners, awards ceremonies, and stage production",
      "VIP arrival and airport meet-and-greet coordination",
      "Spouse/partner and leisure-extension programming",
      "On-site program management for the full stay",
    ],
    relatedDestinations: ["marrakech", "agafay-desert", "atlas-mountains"],
    relatedPrograms: ["morocco-incentive-program"],
    icon: "award",
  },
  {
    slug: "conferences-congresses",
    name: "Conferences & Congresses",
    audience: "Associations, corporate meeting planners, and congress organizers",
    summary:
      "Full-scale conference logistics — registration through closing gala — for programs from 150 to 500+ attendees.",
    description: [
      "Association congresses and corporate conferences carry a different kind of pressure: hundreds of attendees, a fixed agenda, and no room for logistical surprises. We build the operational backbone — registration, transfers, staging, and translation — so the program runs on schedule.",
      "Every conference program is scoped against your actual attendee count and venue requirements; we do not propose capacities we have not verified with a specific property.",
    ],
    capabilities: [
      "Attendee registration and on-site check-in systems",
      "Airport transfers at scale",
      "Staging, lighting, AV, and simultaneous translation",
      "Breakout room and general session logistics",
      "Exhibitor and sponsor coordination",
      "Closing gala and entertainment production",
    ],
    relatedDestinations: ["casablanca", "marrakech", "rabat"],
    relatedPrograms: ["conference-association-program"],
    icon: "presentation",
  },
  {
    slug: "corporate-events-production",
    name: "Corporate Events & Production",
    audience: "Marketing, communications, and brand teams",
    summary:
      "Product launches, road shows, and brand activations produced with full staging, décor, and technical crews.",
    description: [
      "A product launch or road show is a brand moment — the production values need to match the brand, not just the budget line for 'event.' Our production team handles staging, décor, lighting, and technical crews so the creative vision survives contact with a real venue.",
      "We work from your creative brief and brand guidelines, and coordinate press, VIP, and guest logistics alongside the production build.",
    ],
    capabilities: [
      "Product launch and road show production",
      "Staging, décor, and technical crew coordination",
      "Press and VIP guest logistics",
      "Multi-city activation planning",
      "Corporate parties and awards-night staging",
      "Brand-aligned venue sourcing",
    ],
    relatedDestinations: ["casablanca", "marrakech", "tangier"],
    relatedPrograms: [],
    icon: "megaphone",
  },
  {
    slug: "executive-retreats-team-building",
    name: "Executive Retreats & Team Building",
    audience: "Leadership teams, boards, and HR/people teams",
    summary:
      "Small-group retreats that combine real meeting productivity with a setting that leadership actually wants to return to.",
    description: [
      "Executive retreats fail when the setting overwhelms the agenda, or the agenda ignores the setting entirely. We balance both: private meeting space with real AV support, paired with desert, mountain, or medina experiences that give a leadership team something to talk about besides the slide deck.",
      "Team-building activities are chosen for the group's actual dynamic — competitive, collaborative, or reflective — not a generic activity list.",
    ],
    capabilities: [
      "Private meeting space with full AV support",
      "Desert, mountain, and cultural team-building formats",
      "Boutique riad and 5-star resort accommodation sourcing",
      "Wellness and reflection-focused programming options",
      "Airport meet-and-greet and ground transport",
      "Off-site dinner and evening-experience production",
    ],
    relatedDestinations: ["agafay-desert", "atlas-mountains", "marrakech"],
    relatedPrograms: ["executive-retreat-marrakech-agafay"],
    icon: "compass",
  },
  {
    slug: "destination-weddings-celebrations",
    name: "Destination Weddings & Celebrations",
    audience: "Wedding planners and families planning milestone celebrations",
    summary:
      "Multi-day wedding and celebration production across Morocco's riads, palaces, and desert venues.",
    description: [
      "A Morocco wedding is a multi-day production — welcome dinner, ceremony, reception, and farewell brunch, often across more than one venue. We coordinate décor, catering, guest transportation, and accommodation blocks as one program, not a series of separate vendor bookings.",
      "We work directly with U.S. and international wedding planners as the local operating partner, handling everything that requires an in-country presence.",
    ],
    capabilities: [
      "Multi-day itinerary and venue sequencing",
      "Décor, floral, and catering coordination",
      "Guest transportation and accommodation blocks",
      "Cultural and religious ceremony coordination",
      "Vendor management across photography, entertainment, and production",
      "Backup and weather contingency planning",
    ],
    relatedDestinations: ["marrakech", "essaouira", "fez"],
    relatedPrograms: [],
    icon: "heart",
  },
  {
    slug: "luxury-group-travel",
    name: "Luxury Group Travel",
    audience: "Luxury travel advisors and private group organizers",
    summary:
      "High-touch private group journeys — family trips, milestone celebrations, and special-interest travel.",
    description: [
      "Not every group needs a conference agenda. Family trips, milestone birthdays, and special-interest groups (culinary, photography, wellness, heritage) need a different kind of attention: pacing, privacy, and a guide who can read the room.",
      "We build these as bespoke itineraries rather than packaged tours, with the flexibility to adjust once the group is on the ground.",
    ],
    capabilities: [
      "Multigenerational and family-trip itinerary design",
      "Culinary, wellness, and heritage-focused programming",
      "Private guiding and small-group logistics",
      "Boutique and luxury accommodation sourcing",
      "Flexible, on-the-ground itinerary adjustments",
      "Private dining and experience curation",
    ],
    relatedDestinations: ["marrakech", "fez", "essaouira", "sahara-desert"],
    relatedPrograms: [],
    icon: "sparkles",
  },
  {
    slug: "tailor-made-tours",
    name: "Tailor-Made Tours",
    audience: "Universities, nonprofits, alumni groups, and independent travelers",
    summary:
      "Fully custom FIT and small-group itineraries for educational, cultural, and leisure travel.",
    description: [
      "Study-abroad programs, alumni trips, and independent travelers all need the same thing: an itinerary built around their actual interests, not a fixed template. We design custom routes across Morocco's cities, coast, mountains, and desert, scaled from a single traveler to a full group.",
      "Educational and cultural groups receive itineraries with academic or thematic framing where relevant, coordinated with local experts and institutions.",
    ],
    capabilities: [
      "Custom FIT and small-group itinerary design",
      "Study-abroad and educational program coordination",
      "Alumni and donor trip planning",
      "Cultural and heritage-focused routing",
      "Local expert and guide coordination",
      "Pre- and post-program extensions",
    ],
    relatedDestinations: ["fez", "marrakech", "tangier", "sahara-desert"],
    relatedPrograms: [],
    icon: "map",
  },
  {
    slug: "transportation-logistics",
    name: "Transportation & Logistics",
    audience: "All program types requiring ground transport, transfers, or air coordination",
    summary:
      "The operational layer underneath every program: vetted drivers, fleet coordination, and airport logistics.",
    description: [
      "Every program above depends on this layer working invisibly: vehicles that show up on time, drivers who know the route, and airport logistics that scale from a 10-person retreat to a 500-person conference.",
      "[VERIFY] Vehicle standards, driver vetting procedures, and fleet size are pending confirmation — see CONTENT_REQUIRED.md before publishing specific claims.",
    ],
    capabilities: [
      "Private and group ground transportation",
      "Airport meet-and-greet and transfer coordination",
      "Multi-city routing and logistics planning",
      "Corporate travel booking and airline ticketing",
      "Accessibility-adapted transport, on request",
      "Large-scale transfer coordination for conference groups",
    ],
    relatedDestinations: ["marrakech", "casablanca", "agafay-desert"],
    relatedPrograms: [],
    icon: "car",
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
