export type InsightArticle = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  publishedAt: string; // ISO date — update when real publish dates are set
  body: string[];
  heroImage?: string;
  heroAlt?: string;
  sections?: { heading: string; paragraphs: string[] }[];
  faqs?: { question: string; answer: string }[];
  internalLinks?: { label: string; href: string }[];
  sources?: { label: string; href: string }[];
};

/**
 * Insights / SEO article template data. Only evergreen, non-claim-dependent
 * articles are seeded here — anything requiring a statistic, date, or fact
 * about Morocco's current infrastructure should go through the same
 * verification research process as the rest of the site before publishing.
 */
export const insightArticles: InsightArticle[] = [
  {
    slug: "how-to-evaluate-a-morocco-dmc",
    title: "How to Evaluate a Morocco DMC: Questions to Ask Before You Book",
    category: "Planning guides",
    excerpt:
      "A practical checklist for vetting a destination management company in Morocco — insurance, references, response time, and operational depth.",
    publishedAt: "2026-01-01",
    body: [
      "Choosing a destination management company from abroad is inherently harder than choosing a local vendor — you can't easily visit the office or ask a colleague for a reference. That makes the vetting questions you ask upfront more important than they would be for a domestic booking.",
      "Start with operational depth: does the company contract directly with hotels, transport, and production vendors, or subcontract through another agency? Direct contracting usually means faster proposal turnaround and clearer accountability if something goes wrong on the ground.",
      "Ask for documentation, not just assurances: current liability insurance, business registration, and — for larger programs — references from groups of a comparable size. A DMC confident in its operations will have these ready.",
      "Response time is a good proxy for how the company will behave during your actual program. If a detailed RFP takes two weeks to get a reply, that is useful information before you're relying on them for a 300-person conference.",
      "Finally, ask how emergency situations are handled during a program — who is on call, what the escalation path looks like, and what happens if a flight is missed or a guest needs medical attention. A company that has a clear, specific answer has almost certainly needed it before.",
    ],
  },
  {
    slug: "morocco-incentive-trip-planning-timeline",
    title: "A Realistic Planning Timeline for a Morocco Incentive Trip",
    category: "Planning guides",
    excerpt:
      "How far in advance to start planning a 50–150 person incentive program in Morocco, and what happens at each stage.",
    publishedAt: "2026-01-01",
    body: [
      "Incentive programs of 50–150 guests generally benefit from a longer runway than a domestic program of the same size, mainly because of hotel room-block negotiation and international group air coordination.",
      "A workable timeline starts with a destination and rough date range roughly nine to twelve months out, allowing time for a detailed proposal, a site inspection if the budget allows it, and contracting with hotels before their group inventory fills for peak season.",
      "Three to six months out is typically when production details firm up — the gala concept, activity choices, and any custom entertainment or décor. This is also when rooming lists and final headcounts start to matter for supplier contracts.",
      "In the final one to two months, the focus shifts to attendee-facing logistics: travel documents, arrival windows, and final confirmations with every vendor. A well-run program treats this stage as confirmation, not negotiation — the harder decisions should already be settled.",
    ],
  },
  {
    slug: "morocco-site-inspection-guide-for-planners",
    title: "Morocco Site Inspection Guide for Planners",
    category: "Planning guides",
    excerpt: "What to inspect, measure, photograph and get in writing on a Morocco site visit, so proposals can be compared before you contract.",
    publishedAt: "2026-12-16",
    body: [],
    heroImage: "/insights/morocco-site-inspection-guide-for-planners.webp",
    heroAlt: "Illustration of a planner measuring a generic Moroccan-inspired courtyard venue during a site inspection",
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "A Morocco site inspection should test the program you actually intend to run, not just tour attractive spaces. Walk the arrival, meeting, meal and departure sequence in order; measure and photograph each space; confirm access, power, weather backup and staffing in writing; and leave with the same evidence for every property so proposals can be compared fairly. If a claim matters to the contract, it should be documented by the property or supplier, not remembered from a tour.",
        ],
      },
      {
        heading: "Prepare one inspection sheet before you travel",
        paragraphs: [
          "Use one sheet per property with identical fields: program dates and group profile, spaces needed, room types, food and beverage, production, transport access, accessibility, contingency space, inclusions, exclusions and decision deadlines. Meeting Professionals International's practical planning guide treats defining the meeting profile, budget, request for proposal and site inspection as connected steps; the inspection works best when it checks answers already requested in writing rather than starting the conversation from zero.",
        ],
      },
      {
        heading: "Walk the guest journey, in sequence",
        paragraphs: [
          "Start where vehicles would set guests down and follow the real route to check-in, bedrooms, meeting space, restrooms, meals and the evening event. Note steps, thresholds, narrow passages, lift size, walking surfaces, shade and places where a group would queue. Historic and courtyard properties can be beautiful and still have level changes or constrained access, so record the route itself rather than accepting a general description of it.",
        ],
      },
      {
        heading: "Measure the space you will use",
        paragraphs: [
          "Ask for a dimensioned floor plan and check it against the room: ceiling height, columns, door widths, stage and screen sightlines, natural light, blackout, acoustics and where interpretation, registration or exhibits would go. Photograph the room empty and, if the property can show it, set for a comparable layout. Do not carry a capacity figure into a proposal unless the property has confirmed that layout, date and fire or licensing constraint in writing.",
        ],
      },
      {
        heading: "Test production and back-of-house",
        paragraphs: [
          "Confirm who supplies audio, lighting, staging and connectivity, what is built in, what is rented, and who is present during show hours. Check power locations, load-in access, storage, kitchen distance, service routes and noise or curfew limits. Ask what other events could run at the same time and how sound travels between spaces. These details decide whether a design is feasible; they rarely appear in a sales brochure.",
        ],
      },
      {
        heading: "Inspect the weather and contingency plan",
        paragraphs: [
          "For every outdoor moment, identify the indoor or covered alternative and walk it. Ask when the weather call is made, who makes it, how long a reset takes and what it costs. Do the same for a late arrival, a vehicle problem or a speaker who cannot travel: you are inspecting decision-making as much as real estate. General contingency questions are appropriate for any supplier; specific insurance, medical or emergency arrangements should be evidenced in documents before they are relied on.",
        ],
      },
      {
        heading: "Document findings the same day",
        paragraphs: [
          "Label photographs by property and space, attach floor plans and written answers, and separate verified facts from impressions and open questions. Score every property against the same criteria while the visit is fresh, and send the open-question list before you leave Morocco. A short decision memo that states what was seen, what was promised and what remains unconfirmed protects the program far better than a folder of attractive photos.",
        ],
      },
      {
        heading: "What a site inspection cannot prove",
        paragraphs: [
          "One visit cannot prove seasonal weather, future flight schedules, a supplier's finances or how a team performs under pressure. Check changeable travel guidance with official sources close to departure, including the U.S. Department of State's Morocco page for U.S. travelers, and keep contract milestones for anything that must be reconfirmed. Treat the inspection as evidence gathering, not as a guarantee.",
        ],
      },
    ],
    faqs: [
      { question: "Should I inspect before or after requesting proposals?", answer: "After an initial written proposal, where possible. Then the visit can test specific spaces, layouts and inclusions instead of collecting general impressions." },
      { question: "What should I photograph on a Morocco site inspection?", answer: "Arrival and access routes, each space empty and set if possible, bedroom and bathroom types, restrooms, back-of-house and load-in, weather backup, and any steps, thresholds or constraints." },
      { question: "Can I rely on a venue capacity quoted during a tour?", answer: "Only once the property confirms it in writing for your layout and date, with any licensing or safety constraint stated." },
      { question: "Who should attend the inspection?", answer: "The planner who will own the program, plus production or accessibility expertise where the program needs it, in person or reviewing documented findings." },
    ],
    internalLinks: [
      { label: "Planner Resources", href: "/planner-resources" },
      { label: "How to Evaluate a Morocco DMC", href: "/insights/how-to-evaluate-a-morocco-dmc" },
      { label: "Corporate Events & Production", href: "/services/corporate-events-production" },
      { label: "Destinations", href: "/destinations" },
      { label: "Request a Proposal", href: "/request-proposal" },
    ],
    sources: [
      { label: "Meeting Professionals International, Practical Guide to Meeting Planning", href: "https://www.mpi.org/docs/default-source/membership/mpi_practicalmeetingplanningguide.pdf" },
      { label: "U.S. Department of State, Morocco Travel Advisory", href: "https://travel.state.gov/en/international-travel/travel-advisories/morocco.html" },
    ],
  },
  {
    slug: "accessible-and-inclusive-group-travel-morocco",
    title: "Accessible and Inclusive Group Travel in Morocco: A Planner's Checklist",
    category: "Planning guides",
    excerpt: "How to plan accessibility, dietary and religious requirements for a Morocco group by verifying each property and route, not assuming.",
    publishedAt: "2026-12-16",
    body: [],
    heroImage: "/insights/accessible-and-inclusive-group-travel-morocco.webp",
    heroAlt: "Illustration of travelers, including a wheelchair user on a ramp, arriving at a generic Moroccan-inspired courtyard",
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "Plan accessibility and inclusion in Morocco property by property and route by route. The U.S. Department of State advises travelers to expect accessibility to be limited in public transportation, lodging, communication and general infrastructure, and notes that building codes do not apply to many older buildings. That does not make a group program impossible; it means a planner should collect requirements early, verify the exact rooms, vehicles and routes, and never sell a general promise of accessibility.",
        ],
      },
      {
        heading: "Ask about requirements early, and privately",
        paragraphs: [
          "Include mobility, sensory, dietary, medical-equipment, prayer and other religious requirements in registration, with a private route for anything a guest does not want on a general form. Ask functional questions: what distances, steps, surfaces, seating, bathroom arrangements and meal requirements work for this person? A diagnosis is rarely the useful planning unit; the practical requirement is.",
        ],
      },
      {
        heading: "Verify the property, not the label",
        paragraphs: [
          "For each hotel or venue, confirm step-free arrival, lift dimensions and reliability, bedroom and bathroom layout, door widths, shower arrangement, emergency egress, restaurant and meeting access, and the route between them. Request measurements and photographs of the actual room type. Older and historic buildings vary enormously, which is precisely why the State Department's general caution should be turned into property-specific evidence.",
        ],
      },
      {
        heading: "Check transport as a complete chain",
        paragraphs: [
          "A suitable vehicle does not help if the set-down point, pavement or venue entrance breaks the chain. Confirm vehicle access and securement where relevant, luggage and mobility-equipment handling, driver assistance boundaries, journey breaks and what happens if the planned vehicle is substituted. The State Department notes accessibility is common in the national rail service, with wheelchair ramps, accessible bathrooms and designated seating; any rail leg should still be checked for the specific stations and service.",
        ],
      },
      {
        heading: "Design the program with choices",
        paragraphs: [
          "Build in seating, shade, rest points, realistic walking distances and an alternative for any activity that not everyone can or wants to do. State walking surfaces and distances honestly in guest materials. In medinas and historic sites, a shorter, well-chosen route with time to sit and look is usually a better group experience than a long route that quietly excludes people.",
        ],
      },
      {
        heading: "Food, faith and daily rhythm",
        paragraphs: [
          "Send dietary requirements to every kitchen in writing, distinguish allergy from preference, and confirm how dishes will be identified at buffets and group meals. Ask guests what prayer space, timing or food requirements they need rather than assuming from a name or background. If travel overlaps a religious observance, check current official guidance and supplier opening arrangements for those exact dates instead of relying on a generic calendar.",
        ],
      },
      {
        heading: "Communication and dignity",
        paragraphs: [
          "Brief guides and hosts on requirements without sharing private details more widely than needed. Use the language guests use about themselves, offer assistance rather than imposing it, and give one named contact for problems during the program. Inclusion fails most often in small moments: a microphone that cannot be reached, a buffet with no labels, a coach step nobody mentioned.",
        ],
      },
      {
        heading: "Put it in the contract",
        paragraphs: [
          "List confirmed accessible rooms, vehicles, routes, meals and alternatives as deliverables, with a substitution rule that any replacement must meet the same requirement. Keep the evidence file with measurements and photographs. If a supplier cannot confirm a requirement, change the property or the program design before guests are promised something that may not exist.",
        ],
      },
    ],
    faqs: [
      { question: "Is Morocco accessible for group travel?", answer: "It varies greatly by property and route. The U.S. Department of State advises expecting limited accessibility in transport, lodging and infrastructure, so verify exact rooms, vehicles and routes." },
      { question: "When should a planner collect accessibility and dietary needs?", answer: "At registration, with a private channel, and early enough to change properties or program design if a requirement cannot be met." },
      { question: "What should a venue confirm in writing?", answer: "Step-free routes, lift and door dimensions, bedroom and bathroom layout, emergency egress, meal arrangements and any limits, for the actual spaces booked." },
      { question: "Should historic sites be dropped from an inclusive program?", answer: "Not automatically. Choose routes, distances and alternatives based on verified surfaces and steps, and describe them honestly to guests." },
    ],
    internalLinks: [
      { label: "Planner Resources", href: "/planner-resources" },
      { label: "Tailor-Made Tours", href: "/services/tailor-made-tours" },
      { label: "Transportation & Logistics", href: "/services/transportation-logistics" },
      { label: "Destinations", href: "/destinations" },
      { label: "Request a Proposal", href: "/request-proposal" },
    ],
    sources: [
      { label: "U.S. Department of State, Morocco Travel Advisory (accessibility section)", href: "https://travel.state.gov/en/international-travel/travel-advisories/morocco.html" },
    ],
  },
  {
    slug: "educational-and-alumni-travel-morocco-planning",
    title: "Educational and Alumni Travel in Morocco: How to Plan a Study Program",
    category: "Planning guides",
    excerpt: "A planning framework for university, alumni and nonprofit groups in Morocco: academic framing, heritage routing, pacing and group care.",
    publishedAt: "2026-12-16",
    body: [],
    heroImage: "/insights/educational-and-alumni-travel-morocco-planning.webp",
    heroAlt: "Illustration of a small study group with notebooks listening to a guide in a generic Moroccan medina lane",
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "A strong educational or alumni program in Morocco starts with a question, not a list of sights. Choose one academic thread, route the group through fewer places in greater depth, pair site visits with time to discuss them, and plan group care, access and pacing with the same seriousness as the content. Heritage claims should come from primary sources such as UNESCO, and any lecturer, institution or community visit should be confirmed with the people involved before it is advertised.",
        ],
      },
      {
        heading: "Choose the thread before the route",
        paragraphs: [
          "Architecture and urban history, craft and trade, religion and scholarship, landscape and water, or contemporary Morocco each imply different places, speakers and reading. Write the learning goals in one page and test every proposed stop against them. A program that tries to cover everything usually becomes a transfer schedule with lectures attached.",
        ],
      },
      {
        heading: "Use heritage status accurately",
        paragraphs: [
          "UNESCO lists the Medina of Fez as a World Heritage property and describes it as one of the most extensive and best conserved historic towns of the Arab-Muslim world; its Morocco page is the right place to check which properties are inscribed and which are only on the tentative list. Quote that status precisely, and do not upgrade a site, date or superlative in marketing copy beyond what the primary source says.",
        ],
      },
      {
        heading: "Fewer bases, deeper days",
        paragraphs: [
          "Educational groups gain more from two or three bases with time to return to a neighborhood than from a new hotel every night. Sequence each day as preparation, site time and discussion, and protect unstructured time: alumni and adult learners often value the conversation after a visit as much as the visit. Build transfer days honestly into the schedule instead of hiding them.",
        ],
      },
      {
        heading: "Speakers, guides and community visits",
        paragraphs: [
          "Confirm who will actually teach or host each session, their subject, language, fee and what happens if they are unavailable. Do not name a university, museum, artisan or community organization in a brochure until that organization has agreed. Pay hosts properly, agree photography rules in advance, and prepare guests to be visitors in working and residential places, not an audience at a performance.",
        ],
      },
      {
        heading: "Group care and access",
        paragraphs: [
          "Collect mobility, dietary and health-related requirements early, state walking distances and surfaces honestly, and check historic routes for steps and rest points. Alumni groups can span a wide age range; pacing, seating, shade and a dignified alternative to a long walk are academic decisions as well as logistical ones, because exhausted guests stop learning.",
        ],
      },
      {
        heading: "Preparation and follow-through",
        paragraphs: [
          "Send a short reading list, a map, practical guidance and current official travel information before departure, and recheck changeable guidance close to travel. After the program, share lecture notes or references where speakers permit, collect structured feedback, and record what was verified on the ground. That record, not a brochure, is what makes the next program better.",
        ],
      },
      {
        heading: "What to confirm before you advertise",
        paragraphs: [
          "Dates, bases, confirmed speakers and hosts, site access, walking demands, inclusions, cancellation terms and who is responsible on the ground each day. If an element is still being arranged, label it as such. Educational travelers forgive a changed lecture far more readily than a promised institution that was never booked.",
        ],
      },
    ],
    faqs: [
      { question: "How many places should a Morocco study program include?", answer: "Usually fewer than a sightseeing tour: two or three bases chosen for one academic thread, with time for discussion and return visits." },
      { question: "Can we advertise a university or community visit?", answer: "Only after the institution or hosts have agreed to the date, subject and format. Label anything still being arranged." },
      { question: "How should heritage claims be sourced?", answer: "From primary sources such as the UNESCO World Heritage Centre, quoted precisely, including the difference between inscribed and tentative-list properties." },
      { question: "What matters most for alumni group pacing?", answer: "Honest walking distances and surfaces, rest points, seating, alternatives to long walks, and protected discussion and free time." },
    ],
    internalLinks: [
      { label: "Tailor-Made Tours", href: "/services/tailor-made-tours" },
      { label: "Fez", href: "/destinations/fez" },
      { label: "Why Morocco", href: "/why-morocco" },
      { label: "Planner Resources", href: "/planner-resources" },
      { label: "Request a Proposal", href: "/request-proposal" },
    ],
    sources: [
      { label: "UNESCO World Heritage Centre, Medina of Fez", href: "https://whc.unesco.org/en/list/170" },
      { label: "UNESCO World Heritage Centre, Morocco", href: "https://whc.unesco.org/en/statesparties/ma" },
      { label: "U.S. Department of State, Morocco Travel Advisory", href: "https://travel.state.gov/en/international-travel/travel-advisories/morocco.html" },
    ],
  },
];

export function getInsightBySlug(slug: string) {
  return insightArticles.find((a) => a.slug === slug);
}
