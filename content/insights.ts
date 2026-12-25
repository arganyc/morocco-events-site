export type InsightArticle = {
  slug: string;
  title: string;
  /** Title tag text when the full title is too long; the brand is added only if it fits in 60 characters. */
  seoTitle?: string;
  category: string;
  excerpt: string;
  publishedAt: string; // ISO date — update when real publish dates are set
  updatedAt?: string;
  body: string[];
  heroImage?: string;
  heroAlt?: string;
  heroCaption?: string;
  /** Photographer credit for a licensed photo, shown under the hero image. */
  heroCredit?: { name: string; url: string; source: string };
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
    seoTitle: "How to Evaluate a Morocco DMC",
    category: "Planning guides",
    excerpt:
      "A practical checklist for vetting a destination management company in Morocco — insurance, references, response time, and operational depth.",
    publishedAt: "2026-08-01",
    heroImage: "https://images.pexels.com/photos/5504460/pexels-photo-5504460.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&fit=crop",
    heroAlt: "Blue and yellow painted arches and carved woodwork around a Moroccan palace courtyard",
    heroCredit: { name: "Mike van Schoonderwalt", url: "https://www.pexels.com/photo/traditional-architecture-elements-5504460/", source: "Pexels" },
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
    seoTitle: "Morocco Incentive Trip Planning Timeline",
    category: "Planning guides",
    excerpt:
      "How far in advance to start planning a 50–150 person incentive program in Morocco, and what happens at each stage.",
    publishedAt: "2026-08-01",
    heroImage: "https://images.pexels.com/photos/5435195/pexels-photo-5435195.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&fit=crop",
    heroAlt: "A garden of palms and cactus beside a cobalt-blue building",
    heroCredit: { name: "Nicole Densmoor", url: "https://www.pexels.com/photo/a-garden-full-of-cactus-plants-near-a-blue-house-5435195/", source: "Pexels" },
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
    heroImage: "https://images.pexels.com/photos/5208318/pexels-photo-5208318.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&fit=crop",
    heroAlt: "An ornate doorway with carved stucco arches, zellige tilework and hanging lanterns",
    heroCredit: { name: "Alberto Capparelli", url: "https://www.pexels.com/photo/white-and-brown-concrete-building-5208318/", source: "Pexels" },
    body: [],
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
    seoTitle: "Accessible Group Travel in Morocco: Checklist",
    category: "Planning guides",
    excerpt: "How to plan accessibility, dietary and religious requirements for a Morocco group by verifying each property and route, not assuming.",
    publishedAt: "2026-12-16",
    heroImage: "https://images.pexels.com/photos/19084081/pexels-photo-19084081.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&fit=crop",
    heroAlt: "The sandstone walls of the coastal citadel in Rabat, with white houses above",
    heroCredit: { name: "Jean Marc Bonnel", url: "https://www.pexels.com/photo/sandstone-walls-of-the-citadel-on-the-coast-of-rabat-19084081/", source: "Pexels" },
    body: [],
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
    seoTitle: "Planning Educational Travel in Morocco",
    category: "Planning guides",
    excerpt: "A planning framework for university, alumni and nonprofit groups in Morocco: academic framing, heritage routing, pacing and group care.",
    publishedAt: "2026-12-16",
    heroImage: "https://images.pexels.com/photos/6441048/pexels-photo-6441048.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&fit=crop",
    heroAlt: "The carved courtyard and reflecting pool of a historic madrasa in Morocco",
    heroCredit: { name: "Piotr Arnoldes", url: "https://www.pexels.com/photo/courtyard-with-pool-of-aged-islamic-college-in-morocco-6441048/", source: "Pexels" },
    body: [],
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
  {
    slug: "morocco-entry-requirements-us-group-travelers",
    title: "Morocco Entry Requirements for U.S. Group Travelers: A Planner's Checklist",
    seoTitle: "Morocco Entry Requirements for U.S. Groups",
    category: "Planning guides",
    excerpt: "Passport validity, visa-free stays, vaccinations and currency rules for U.S. citizens entering Morocco, turned into a checklist for group planners.",
    publishedAt: "2026-12-17",
    heroImage: "https://images.pexels.com/photos/6095564/pexels-photo-6095564.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&fit=crop",
    heroAlt: "An earthen fortified village rising above a green desert valley in Morocco",
    heroCredit: { name: "Ramon Perucho", url: "https://www.pexels.com/photo/ancient-city-on-desert-6095564/", source: "Pexels" },
    body: [],
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "U.S. citizens do not need a visa to visit Morocco for 90 days or less. According to the U.S. Department of State, each traveler needs a passport with at least six months' validity at the time of entry and one blank page available per entry stamp. No vaccinations are required for entry. Morocco's currency is closed, so dirhams are obtained after arrival and cannot be taken out of the country. Entry rules can change, so recheck the official page close to departure and before you send final instructions to attendees.",
        ],
      },
      {
        heading: "Passports: check every attendee, early",
        paragraphs: [
          "The six-month rule is counted from the date of entry, not the date of booking. For a group, the practical risk is one attendee whose passport expires a few months after the program, or a passport that is nearly full. Collect passport expiry dates with your registration data and flag anyone below the threshold early enough to renew. Ask attendees to confirm they have blank pages, since a missing page is just as disruptive at the border as an expired document.",
          "Attendees who are not U.S. citizens follow the rules for their own nationality. Mixed-nationality groups, which are common for multinational companies and associations, should be checked traveler by traveler against the official guidance for each passport.",
        ],
      },
      {
        heading: "Visa-free stays and the 90-day limit",
        paragraphs: [
          "For U.S. citizens, the State Department states that no visa is required for visits of 90 days or less. Very few meetings or incentive programs come close to that limit, but extended stays for staff, production crews or attendees adding long personal trips should be checked. The State Department warns that travelers who stay longer without requesting an extension must appear before a judge before departing.",
          "Business visitors attending a meeting fall within ordinary travel for most programs. If any participant will be working in Morocco, for example as paid local staff or a contracted performer, take advice on the right status rather than assuming visitor rules apply.",
        ],
      },
      {
        heading: "Health requirements",
        paragraphs: [
          "No vaccinations are required to enter Morocco, according to the State Department. Attendees should still follow the routine travel-health advice their own doctors give them. For group programs, the more useful planning step is a confidential way for attendees to share medical, mobility or dietary needs that affect transport, rooms, meals and activities.",
        ],
      },
      {
        heading: "Currency rules that affect attendees",
        paragraphs: [
          "The Moroccan dirham is a closed currency. Travelers exchange money after arrival and change remaining dirhams back before leaving, because exporting dirhams is prohibited. The State Department adds that foreign currency equivalent to 15,000 dirhams or more must be declared on arrival. Tell attendees to expect to exchange money or use cards and ATMs in Morocco, and to keep exchange receipts in case they want to convert dirhams back on departure.",
        ],
      },
      {
        heading: "Duty of care: what to read before you brief attendees",
        paragraphs: [
          "Read the full country page and the current travel advisory, not just the entry section. In December 2026 the State Department rated Morocco Level 2, Exercise Increased Caution, with terrorism as the stated risk indicator. The same page notes that accessibility is generally limited outside newer infrastructure, and that some laws differ from U.S. law, including the criminalization of same-sex relations. Planners can use this information to brief attendees respectfully and to plan accessible, inclusive arrangements property by property.",
          "Encourage U.S. attendees to enroll in the State Department's Smart Traveler Enrollment Program (STEP), and keep a list of emergency contacts and the nearest U.S. consulate or embassy in your program documents.",
        ],
      },
      {
        heading: "A pre-departure checklist for planners",
        paragraphs: [
          "Collect passport expiry dates and nationalities at registration. Flag anyone whose passport would have less than six months' validity on arrival. Confirm blank pages. Check visa rules for every non-U.S. passport in the group. Share currency guidance and the advisory link in the joining instructions. Recheck the official pages two to four weeks before departure and again in the final week, because government guidance can change without notice.",
        ],
      },
    ],
    faqs: [
      { question: "Do U.S. citizens need a visa for Morocco?", answer: "Not for visits of 90 days or less, according to the U.S. Department of State. Longer stays need an extension." },
      { question: "How long must a U.S. passport be valid to enter Morocco?", answer: "At least six months from the date of entry, with one blank page available per entry stamp." },
      { question: "Are any vaccinations required to enter Morocco?", answer: "No vaccinations are required for entry, according to the State Department. Attendees should follow their own doctor's routine travel-health advice." },
      { question: "Can attendees bring Moroccan dirhams home?", answer: "No. The dirham is a closed currency and exporting it is prohibited, so attendees should exchange leftover dirhams before departure." },
    ],
    internalLinks: [
      { label: "Accessible and Inclusive Group Travel in Morocco", href: "/insights/accessible-and-inclusive-group-travel-morocco" },
      { label: "Getting a Group from North America to Morocco", href: "/insights/group-air-travel-north-america-to-morocco" },
      { label: "Safety & Risk Management", href: "/safety-risk-management" },
      { label: "Planner Resources", href: "/planner-resources" },
      { label: "Request a Proposal", href: "/request-proposal" },
    ],
    sources: [
      { label: "U.S. Department of State, Morocco International Travel Information", href: "https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages/Morocco.html" },
      { label: "U.S. Department of State, Morocco Travel Advisory", href: "https://travel.state.gov/en/international-travel/travel-advisories/morocco.html" },
    ],
  },
  {
    slug: "planning-corporate-events-morocco-ramadan",
    title: "Planning a Corporate Event in Morocco During Ramadan",
    seoTitle: "Corporate Events in Morocco During Ramadan",
    category: "Planning guides",
    excerpt: "Expected Ramadan 2027 dates, how Morocco confirms them, and how to schedule meetings, meals and activities respectfully during the holy month.",
    publishedAt: "2026-12-17",
    heroImage: "https://images.pexels.com/photos/28221507/pexels-photo-28221507.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&fit=crop",
    heroAlt: "Glowing patterned lanterns hanging together",
    heroCredit: { name: "Carolina Basi", url: "https://www.pexels.com/photo/a-variety-of-lamps-with-different-patterns-hanging-28221507/", source: "Pexels" },
    body: [],
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "Ramadan 2027 is expected to begin on or around Monday, February 8, 2027, with Eid al-Fitr expected around Wednesday, March 10, according to published astronomical forecasts. Morocco confirms the start and end by local moon sighting, so the official dates can move by a day. Programs can run well during Ramadan if you plan for it: schedule meetings earlier in the day, offer discreet meals for guests who are not fasting, build an iftar into the program, and avoid placing your most demanding days on Eid itself.",
        ],
      },
      {
        heading: "How Ramadan dates are set in Morocco",
        paragraphs: [
          "Ramadan follows the Islamic lunar calendar, which is about 354 days long, so the month moves roughly 10 to 11 days earlier each year. Morocco relies on traditional moon sighting: committees tasked by the Ministry of Islamic Affairs look for the crescent and the date is announced shortly before the month begins. Astronomical calculations give a reliable estimate for planning, but they do not decide the official date.",
          "For contracts and schedules, treat the forecast as a window rather than a fixed day. Hold one day of flexibility at the start and the end of the month, and avoid contract deadlines or travel days that only work if the official date matches the forecast. Looking further ahead, Ramadan 2028 is expected to begin in late January 2028.",
        ],
      },
      {
        heading: "What changes for a group program",
        paragraphs: [
          "Many Moroccans fast from dawn to sunset, and the evening meal that breaks the fast, iftar, becomes the social center of the day. Business and supplier hours often shift, energy is lower in the afternoon for people who are fasting, and evenings are busy and lively. None of this prevents a program from running, but it does change when things are easiest to do. Ask every supplier, from venues to transport companies to guides, to confirm their Ramadan working hours and staffing in writing for your dates.",
        ],
      },
      {
        heading: "Scheduling meetings and sessions",
        paragraphs: [
          "Put plenaries, workshops and site visits in the morning and early afternoon. Keep late-afternoon sessions short or optional, and give local speakers, staff and attendees who are fasting the option of a lighter role close to sunset. If the agenda must run late, end before sunset or pause for iftar rather than running through it.",
        ],
      },
      {
        heading: "Food and beverage for a mixed group",
        paragraphs: [
          "International attendees who are not fasting still need breakfast, coffee breaks and lunch. Serve them in a private room or a designated area rather than in public view, which is the respectful norm during Ramadan. Confirm every catering and beverage detail with each property in writing for your exact dates, including service hours, menus and any change to bar or restaurant service, rather than assuming normal arrangements apply.",
        ],
      },
      {
        heading: "Turn iftar into a program highlight",
        paragraphs: [
          "A shared iftar is one of the most memorable experiences a group can have in Morocco. Hosted thoughtfully, with local staff and partners invited and the meal timed to sunset, it gives attendees a genuine view of Moroccan hospitality. Plan the evening around the meal: arrival before sunset, the breaking of the fast, then a relaxed dinner and evening program.",
        ],
      },
      {
        heading: "Eid al-Fitr and the days around it",
        paragraphs: [
          "Eid al-Fitr marks the end of Ramadan and is a public holiday in Morocco, when many people travel to be with family. Expect reduced staffing at some suppliers and busier roads and rail around the holiday. Avoid scheduling arrivals, departures or complex production days on Eid unless your partners have confirmed availability. Some groups choose dates just after Eid, when the festive atmosphere continues and normal schedules return.",
        ],
      },
    ],
    faqs: [
      { question: "When is Ramadan 2027 in Morocco?", answer: "It is expected to begin on or around February 8, 2027, with Eid al-Fitr around March 10. Morocco confirms both dates by local moon sighting." },
      { question: "Can we hold a corporate event in Morocco during Ramadan?", answer: "Yes. Schedule sessions earlier in the day, serve meals discreetly for guests who are not fasting, and confirm supplier hours for your dates." },
      { question: "Should we avoid Eid al-Fitr for travel days?", answer: "Usually yes. Eid is a public holiday, staffing can be reduced and transport is busy, so avoid key travel or production days unless partners confirm availability." },
      { question: "Is an iftar dinner appropriate for an international group?", answer: "Yes, when it is hosted respectfully and timed to sunset. It is often one of the most memorable evenings of a Morocco program." },
    ],
    internalLinks: [
      { label: "A Realistic Planning Timeline for a Morocco Incentive Trip", href: "/insights/morocco-incentive-trip-planning-timeline" },
      { label: "Accessible and Inclusive Group Travel in Morocco", href: "/insights/accessible-and-inclusive-group-travel-morocco" },
      { label: "Meetings & Incentives", href: "/services/meetings-incentives" },
      { label: "Planner Resources", href: "/planner-resources" },
      { label: "Request a Proposal", href: "/request-proposal" },
    ],
    sources: [
      { label: "Gulf News, When is Ramadan 2027? Expected date and moon sighting explained", href: "https://gulfnews.com/uae/ramadan/when-is-ramadan-2027-the-expected-date-moon-sighting-and-eid-explained-1.500630523" },
      { label: "Morocco World News, How Ramadan dates are determined in Morocco", href: "https://www.moroccoworldnews.com/2026/02/278542/when-is-ramadan-2026-in-morocco/" },
      { label: "Time and Date, Ramadan start dates in Morocco", href: "https://www.timeanddate.com/holidays/morocco/ramadan-begins" },
    ],
  },
  {
    slug: "marrakech-casablanca-rabat-conference-city",
    title: "Marrakech, Casablanca or Rabat: Choosing a Morocco Conference City",
    seoTitle: "Marrakech vs Casablanca vs Rabat for Conferences",
    category: "Destination guides",
    excerpt: "How Marrakech, Casablanca and Rabat compare for conferences and meetings, by air access, rail links, venue style and the kind of program each suits.",
    publishedAt: "2026-12-17",
    heroImage: "https://images.pexels.com/photos/30411801/pexels-photo-30411801.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&fit=crop",
    heroAlt: "Hassan Tower in Rabat under a clear blue sky",
    heroCredit: { name: "Moussa Idrissi", url: "https://www.pexels.com/photo/hassan-tower-under-a-clear-blue-sky-in-rabat-30411801/", source: "Pexels" },
    body: [],
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "Choose Marrakech when the program is as much about experience as agenda, such as incentives, executive retreats and conferences with a strong social program. Choose Casablanca when attendees are flying in from many markets and the event is business-first, since it is the country's main international air gateway. Choose Rabat for government, diplomatic and association meetings that benefit from being in the capital. Many programs combine two: a Casablanca or Rabat meeting followed by a Marrakech extension.",
        ],
      },
      {
        heading: "Start with where attendees are coming from",
        paragraphs: [
          "Air access is usually the deciding factor. Casablanca's Mohammed V International Airport (CMN) is Morocco's main international gateway and the hub of Royal Air Maroc, which links it with North America, Europe and Africa. Marrakech Menara (RAK) has many direct flights from Europe, while travelers from North America often connect through Casablanca or a European hub. Rabat–Salé (RBA) is smaller, and many international attendees reach Rabat through Casablanca by road or rail. Map your attendees' origins before you shortlist venues.",
        ],
      },
      {
        heading: "Marrakech: for incentives, retreats and experience-led meetings",
        paragraphs: [
          "Marrakech offers the widest range of venue types in Morocco: international conference hotels, restored palaces and private riads within the medina. It is the natural base for incentive programs and executive retreats, and for conferences that want evening events with a strong sense of place. The Agafay desert and the Atlas foothills are close enough for day programs. The trade-off is that Marrakech is a leisure destination first, so peak-season hotel inventory and dates should be secured early.",
        ],
      },
      {
        heading: "Casablanca: for business-first conferences",
        paragraphs: [
          "As Morocco's largest city and commercial center, Casablanca has business-district hotels and convention facilities suited to corporate conferences and multi-market delegations. Its air connections make it the simplest choice when attendees come from several continents. Casablanca is also on Al Boraq, Morocco's high-speed rail service, which opened in November 2018 and cut the Tangier to Casablanca journey from about 4 hours 45 minutes to about 2 hours 10 minutes, with stops including Kenitra and Rabat.",
        ],
      },
      {
        heading: "Rabat: for government, diplomatic and association programs",
        paragraphs: [
          "Rabat is Morocco's political and administrative capital, home to ministries and embassies. It suits government-adjacent conferences, diplomatic programs and association congresses that need proximity to institutions and a calmer, more formal setting. The Kasbah of the Udayas and the medina give a compact cultural program within the city, and the high-speed line makes Rabat easy to combine with Casablanca or Tangier.",
        ],
      },
      {
        heading: "Combining cities in one program",
        paragraphs: [
          "A two-city program can give attendees both a productive meeting and a memorable experience. Common patterns are a Casablanca conference followed by an optional Marrakech extension, or a Rabat meeting with a post-program stay in Fez or Tangier. Casablanca and Marrakech are also linked by conventional rail and highway. Check current journey times with the national rail operator and your transport provider for your dates, and allow a full half day for each transfer in the schedule.",
        ],
      },
      {
        heading: "How to make the final choice",
        paragraphs: [
          "Score each city on the same criteria: attendee flight options, venue fit for your largest session, hotel inventory for your dates, ground program, protocol needs and budget. Then confirm the venue's capacity for your exact layout in writing before you commit, as covered in our site inspection guide.",
        ],
      },
    ],
    faqs: [
      { question: "Which Moroccan city is best for an international conference?", answer: "Casablanca is usually the simplest for multi-market attendees because CMN is the main international gateway. Marrakech suits conferences with a strong social program." },
      { question: "Is Marrakech good for incentive trips?", answer: "Yes. It has the widest range of hotels, palaces and riads, plus easy access to the Agafay desert and Atlas foothills." },
      { question: "How long is the train from Tangier to Casablanca?", answer: "About 2 hours 10 minutes on the Al Boraq high-speed service, which also stops in Rabat. Check current timetables for your dates." },
      { question: "Can one program combine Casablanca and Marrakech?", answer: "Yes. A Casablanca meeting with a Marrakech extension is a common pattern. Allow about half a day for the transfer." },
    ],
    internalLinks: [
      { label: "Marrakech", href: "/destinations/marrakech" },
      { label: "Casablanca", href: "/destinations/casablanca" },
      { label: "Rabat", href: "/destinations/rabat" },
      { label: "Conferences & Congresses", href: "/services/conferences-congresses" },
      { label: "Morocco Site Inspection Guide for Planners", href: "/insights/morocco-site-inspection-guide-for-planners" },
    ],
    sources: [
      { label: "International Railway Journal, Morocco inaugurates Africa's first high-speed line", href: "https://www.railjournal.com/regions/africa/morocco-inaugurates-africas-first-high-speed-line/" },
      { label: "AirlineGeeks, Royal Air Maroc adds new U.S. route", href: "https://airlinegeeks.com/2025/12/11/royal-air-maroc-adds-new-u-s-route/" },
    ],
  },
  {
    slug: "group-air-travel-north-america-to-morocco",
    title: "Getting a Group from North America to Morocco: Gateways, Group Air and Transfers",
    seoTitle: "Group Air from North America to Morocco",
    category: "Planning guides",
    excerpt: "Which North American gateways connect to Casablanca, how group air bookings work, and how to plan arrival windows and transfers for a Morocco program.",
    publishedAt: "2026-12-17",
    heroImage: "https://images.pexels.com/photos/18487344/pexels-photo-18487344.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&fit=crop",
    heroAlt: "A blue-painted lane and stairway in Chefchaouen decorated with pottery",
    heroCredit: { name: "Christophe RASCLE", url: "https://www.pexels.com/photo/blue-building-in-an-old-town-18487344/", source: "Pexels" },
    body: [],
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "Most North American groups reach Morocco through Casablanca's Mohammed V International Airport (CMN). Royal Air Maroc, Morocco's national airline, has served Casablanca from New York, Washington Dulles, Miami, Toronto and Montreal, and announced a Los Angeles route starting June 7, 2026. From Casablanca, groups connect by air to cities such as Marrakech, Fez, Tangier and Agadir, or continue by rail or road. Other groups connect through a European hub. Book group air early, plan for an overnight eastbound flight, and keep the first day light.",
        ],
      },
      {
        heading: "Choosing a gateway",
        paragraphs: [
          "Start with where your attendees live. A group concentrated near one city can often travel together on a nonstop to Casablanca. A group spread across the U.S. and Canada usually works better with a few gateways that feed one arrival window. Nonstop service on these routes typically runs on set days of the week, not daily: Washington Dulles to Casablanca, for example, was announced at three flights a week on a Boeing 787. Check current schedules and days of operation before you set program dates, because a route's days can decide your arrival day.",
        ],
      },
      {
        heading: "How group air works",
        paragraphs: [
          "Airlines handle groups, often ten or more passengers traveling together, through group desks with their own fares and rules. A group contract usually sets a deposit, deadlines for names and ticketing, and limits on changes. Ask for those terms in writing and line the name deadline up with your registration deadline. For mixed groups, some attendees will book their own flights. Give them a recommended arrival and departure window so transfers can still be grouped.",
        ],
      },
      {
        heading: "Arrival windows and connections",
        paragraphs: [
          "Eastbound flights from North America usually arrive in the morning after an overnight flight. Set one or two arrival windows and run grouped transfers within each. If the program starts in Marrakech or Fez, decide whether the group connects by air through Casablanca, travels by road, or uses rail. The Al Boraq high-speed line links Casablanca, Rabat and Tangier, and conventional rail and highways reach Marrakech. Build in a realistic buffer for international connections, and have a plan for attendees who miss a connection.",
        ],
      },
      {
        heading: "The first day on the ground",
        paragraphs: [
          "Plan day one around rest: check-in, a light lunch, an optional short walk, and a welcome dinner rather than a full agenda. Remind attendees that the dirham is a closed currency, so they will exchange money or use cards and ATMs after arrival. Have a host at the airport with a printed arrivals list, mobile contacts and the transfer plan for late or rebooked guests.",
        ],
      },
      {
        heading: "What to collect from attendees",
        paragraphs: [
          "Collect full names exactly as in passports, passport expiry dates and nationalities, flight details, mobility and dietary needs, and an emergency contact. Set a clear deadline for flight details and send a reminder two weeks before travel. This data feeds both the airline group contract and the ground transfer plan, so collect it once and share it with the people who need it.",
        ],
      },
    ],
    faqs: [
      { question: "Are there nonstop flights from the U.S. to Morocco?", answer: "Yes. Royal Air Maroc has served Casablanca from New York, Washington Dulles and Miami, and announced Los Angeles from June 2026. Check current schedules." },
      { question: "Which airport do most North American groups arrive at?", answer: "Casablanca's Mohammed V International Airport (CMN), Royal Air Maroc's hub, with onward connections across Morocco." },
      { question: "How do we get a group from Casablanca to Marrakech?", answer: "By a connecting flight, by road, or by rail. Allow about half a day and group the transfer around your arrival windows." },
      { question: "How early should we book group air to Morocco?", answer: "As soon as dates and gateways are set, because nonstop routes operate on set days and group seats on a flight are limited." },
    ],
    internalLinks: [
      { label: "Morocco Entry Requirements for U.S. Group Travelers", href: "/insights/morocco-entry-requirements-us-group-travelers" },
      { label: "Transportation & Logistics", href: "/services/transportation-logistics" },
      { label: "North American Representation", href: "/north-america" },
      { label: "A Realistic Planning Timeline for a Morocco Incentive Trip", href: "/insights/morocco-incentive-trip-planning-timeline" },
      { label: "Request a Proposal", href: "/request-proposal" },
    ],
    sources: [
      { label: "AirlineGeeks, Royal Air Maroc adds new U.S. route (Los Angeles)", href: "https://airlinegeeks.com/2025/12/11/royal-air-maroc-adds-new-u-s-route/" },
      { label: "Metropolitan Washington Airports Authority, Royal Air Maroc nonstop Dulles to Casablanca", href: "https://www.mwaa.com/news/royal-air-maroc-launches-non-stop-service-dulles-international-casablanca" },
      { label: "International Railway Journal, Morocco's high-speed line", href: "https://www.railjournal.com/regions/africa/morocco-inaugurates-africas-first-high-speed-line/" },
      { label: "U.S. Department of State, Morocco International Travel Information", href: "https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages/Morocco.html" },
    ],
  },
  {
    slug: "how-to-write-morocco-event-rfp",
    title: "How to Write an RFP for a Morocco Meeting or Incentive",
    seoTitle: "How to Write a Morocco Event RFP",
    category: "Planning guides",
    excerpt: "The eight things a Morocco event RFP should cover, from group profile and dates to budget and decision timeline, so you get comparable proposals back.",
    publishedAt: "2026-12-17",
    heroImage: "https://images.pexels.com/photos/7391598/pexels-photo-7391598.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&fit=crop",
    heroAlt: "A tea room with carved wood ceilings, zellige walls and a lantern in a Moroccan medina",
    heroCredit: { name: "Abdelmoughit LAHBABI", url: "https://www.pexels.com/photo/tea-room-moorish-decor-in-medina-7391598/", source: "Pexels" },
    body: [],
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "A good RFP for a Morocco event tells suppliers who you are, why the event exists, who is coming and from where, what dates and space you need, what you can spend, and when you will decide. Add the Morocco-specific details that change a proposal: date flexibility around Ramadan and public holidays, room style (hotel or riad), accessibility and dietary needs, ground transport and the activities you have in mind. The clearer the RFP, the easier it is to compare proposals line by line.",
        ],
      },
      {
        heading: "1. Organization and purpose",
        paragraphs: [
          "Describe your organization, the event and why you are issuing the RFP. Event-industry guidance from Cvent stresses telling the story and stating what you want from the supplier. Say whether the event is one-time or recurring, and what success looks like: a sales incentive, a leadership offsite or an association congress need very different proposals.",
        ],
      },
      {
        heading: "2. Dates, pattern and flexibility",
        paragraphs: [
          "Give preferred dates, the number of nights and how flexible you are. In Morocco, say whether you can work around Ramadan and Eid, which move each year with the lunar calendar. A range of acceptable weeks often produces better availability and pricing than one fixed date.",
        ],
      },
      {
        heading: "3. Group profile and origins",
        paragraphs: [
          "State the expected number of attendees, the range you are planning for, and where they are traveling from. Origins shape the gateway airport, arrival windows and transfers. Include who the attendees are, such as executives, top sales performers, association members or students, because that changes the right hotels and activities.",
        ],
      },
      {
        heading: "4. Rooms and meeting space",
        paragraphs: [
          "Give a room block by night, room types and how many single and double rooms you need. List each meeting session with its layout and number of seats, plus breakout rooms, registration and storage. Say whether you want an international hotel, a palace venue or a riad buyout, since Morocco offers all three and they suit different program sizes.",
        ],
      },
      {
        heading: "5. Food, beverage and dietary needs",
        paragraphs: [
          "List every meal and event you expect the supplier to provide, with the style you have in mind. Flag dietary, religious and allergy needs early so they can be checked with each property and caterer. Ask suppliers to state what is included and what is charged separately.",
        ],
      },
      {
        heading: "6. Transport and transfers",
        paragraphs: [
          "Describe airport arrivals and departures, transfers between cities, and daily movements. Note accessibility requirements for vehicles and routes. If the program covers more than one city, ask each supplier to propose the mode, timing and vehicle type for each leg.",
        ],
      },
      {
        heading: "7. Budget range and inclusions",
        paragraphs: [
          "Share a realistic budget range, per person or in total, and what it must cover. Cvent's guidance recommends sharing budget guidelines and asking for detail on fees and charges. Without a range, suppliers guess, and proposals become hard to compare.",
        ],
      },
      {
        heading: "8. Deadline and decision process",
        paragraphs: [
          "Give the proposal due date, who will review proposals, whether there will be a shortlist, presentations or a site inspection, and when you will decide. Include your contact details and a backup contact. Industry templates such as the Events Industry Council's APEX formats are a useful starting point for structure.",
        ],
      },
      {
        heading: "Ask for proposals in the same format",
        paragraphs: [
          "Ask every supplier to answer in the same order, with prices per item, what is included, what is excluded, validity dates and the cancellation terms. Comparable answers make it far easier to judge value, and they make it obvious which proposals are missing something.",
        ],
      },
    ],
    faqs: [
      { question: "What should a Morocco event RFP include?", answer: "Your organization and purpose, dates and flexibility, group profile and origins, rooms and space, food and beverage, transport, budget range, and your deadline and decision process." },
      { question: "Should I share my budget in an RFP?", answer: "Yes, as a range. It lets suppliers propose realistic options and makes proposals easier to compare." },
      { question: "How do Ramadan and public holidays affect a Morocco RFP?", answer: "They affect supplier hours and availability. State your date flexibility so suppliers can propose the best weeks around them." },
      { question: "Is there a standard RFP template for events?", answer: "Industry templates such as the Events Industry Council's APEX formats are widely used as a starting structure." },
    ],
    internalLinks: [
      { label: "Request a Proposal", href: "/request-proposal" },
      { label: "How to Evaluate a Morocco DMC", href: "/insights/how-to-evaluate-a-morocco-dmc" },
      { label: "Planning a Corporate Event in Morocco During Ramadan", href: "/insights/planning-corporate-events-morocco-ramadan" },
      { label: "Morocco Site Inspection Guide for Planners", href: "/insights/morocco-site-inspection-guide-for-planners" },
      { label: "Sample Programs", href: "/programs" },
    ],
    sources: [
      { label: "Cvent, Event planning basics: writing the perfect RFP", href: "https://www.cvent.com/en/blog/events/event-planning-basics-writing-perfect-rfp" },
      { label: "Meetings & Conventions, CIC releases APEX tool for RFPs", href: "https://www.meetings-conventions.com/News/Third-Party/CIC-Releases-APEX-Tool-for-RFPs" },
      { label: "Meeting Professionals International, Practical Guide to Meeting Planning", href: "https://www.mpi.org/docs/default-source/membership/mpi_practicalmeetingplanningguide.pdf" },
    ],
  },
  {
    slug: "what-a-morocco-dmc-does",
    title: "What a Morocco DMC Does — and When You Need One",
    seoTitle: "What a Morocco DMC Does",
    category: "Planning guides",
    excerpt:
      "What a Morocco destination management company actually does, how DMC pricing models work, and the signs your program needs one.",
    publishedAt: "2026-12-24",
    body: [],
    heroImage: "/insights/what-a-morocco-dmc-does.webp",
    heroAlt: "A luxury tent camp in the Moroccan Sahara at twilight, with white tents set among the dunes",
    heroCaption: "The core DMC functions covered in this guide: logistics, venues, vendors and production.",
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "A destination management company (DMC) is the local operating company for a meeting, incentive, conference or event held away from home. In Morocco, a DMC contracts and supervises the ground elements you cannot easily manage from abroad: transport, venues, local vendors, production, staffing and guest activities. You most likely need one when a program spans several suppliers or cities, involves live production, or carries duty-of-care obligations for a group. A single meeting in one hotel, run by that hotel's own events team, may not need one at all.",
        ],
      },
      {
        heading: "What a DMC is — and what it is not",
        paragraphs: [
          "The DMC is a business-to-business service company. It is not a travel agency selling trips to the public, and it is not a tour operator packaging its own fixed itineraries. Its client is usually a company, an association, a meeting planner or an event agency that owns the relationship with the end client.",
          "That distinction matters in practice. Agencies and planners often work through a DMC on a white-label basis: the DMC operates the program on the ground while the agency keeps the strategy, creative and client relationship. When you brief a DMC, you are buying local contracting power, local knowledge and an accountable team in the destination — not a retail product.",
        ],
      },
      {
        heading: "Ground logistics and transportation",
        paragraphs: [
          "Transport is usually the largest single block of DMC work in Morocco. It covers airport meet-and-greet, arrival and departure transfers, vehicle fleets sized to the group, drivers briefed on the program, and movements between cities and venues across the week.",
          "Morocco programs often combine gateways and destinations — flying into Casablanca, meeting in Rabat, finishing in Marrakech, for example. A DMC sequences those legs, builds in buffers for traffic and flight changes, and handles the unglamorous details that decide whether a program feels smooth: luggage handling, late arrivals, substituted vehicles and a named contact when something changes at midnight.",
        ],
      },
      {
        heading: "Venue sourcing and contracting",
        paragraphs: [
          "A DMC sources and contracts the spaces a program needs: hotel room blocks, conference and meeting space, and private venues for dinners and receptions. Because it contracts locally and repeatedly, it can usually hold space, negotiate terms and flag constraints — access, curfews, exclusivity, weather backup — that are not visible in a brochure.",
          "Contracts and payments also run through the DMC, which matters in Morocco: supplier agreements are local, deposits are staged, and the dirham is a closed currency. One local contract and one accountable counterparty is simpler and safer than a foreign planner trying to hold ten separate supplier agreements together.",
        ],
      },
      {
        heading: "Vendor management and production",
        paragraphs: [
          "Catering, audio-visual, staging, lighting, décor, entertainment, translation and interpretation, printing, staffing and security are typically sourced and managed by the DMC. It builds the production schedule, runs load-in and rehearsals, and is the single point of accountability when a vendor is late or a specification changes.",
          "This is the part of the service that is hardest to replace from abroad. A planner in another time zone cannot easily verify a stage build or re-crew a transfer at short notice; a local operating team can. Ask any DMC you brief to describe who is physically on site during your program and what their escalation path looks like — the answer tells you a great deal about operational depth.",
        ],
      },
      {
        heading: "Program design and guest experience",
        paragraphs: [
          "Beyond logistics, a DMC designs the destination content of the program: excursions and activities, spouse and guest programs, team activities, cultural experiences, dine-arounds and gala concepts. The value is curation backed by operations — knowing which experience works for 40 guests and which only works for 12, what the real transfer time is, and what the weather does to the plan in a given month.",
          "Good program design also protects the meeting itself. Activities are sequenced around session times and energy levels, alternatives are planned for guests who opt out, and every guest-facing element is checked against the group's accessibility, dietary and religious requirements rather than assumed.",
        ],
      },
      {
        heading: "How DMC pricing generally works",
        paragraphs: [
          "DMC pricing usually follows one of three models, and many proposals blend them. Under a management-fee model, you pay a stated fee for the DMC's services and supplier costs are passed through at cost or at documented net rates. Under a markup model, the DMC quotes one all-in price and earns its margin within the rates it negotiates with suppliers. A hybrid model charges a fee for program management and applies margins to some supplier categories.",
          "None of these models is automatically better. What matters is transparency: ask for line-item pricing, what is included and excluded, which currency the quote is in, the payment and deposit schedule, and the cancellation terms. Ask, too, how supplier changes after contracting are priced. A DMC that answers these questions clearly at proposal stage is showing you how it will behave during the program.",
        ],
      },
      {
        heading: "When you need a DMC — and when you may not",
        paragraphs: [
          "You most likely need a DMC if your program involves more than one city or venue, live production or entertainment, a group large enough that transfers need coordinating, contracted activities outside the hotel, or attendees for whom your organization carries a duty of care. Language, contracting practice and supplier payment norms in Morocco all add friction for a planner operating from abroad.",
          "You may not need one for a small, single-hotel meeting where the property's own conference team can contract everything under one roof, or for a simple room block with an airport transfer. In those cases a DMC can still quote for the ground elements, but be honest with yourself about whether the added layer earns its cost. A good DMC will tell you when a program does not need it.",
        ],
      },
      {
        heading: "How to evaluate a DMC once you have decided to use one",
        paragraphs: [
          "Deciding to use a DMC and choosing which one are separate decisions. Evaluation comes down to operational depth, documentation and behavior: direct contracting versus subcontracting, insurance and registration documents, references from comparable programs, response time during the proposal process, and a specific answer on emergency handling. Our companion guide walks through the vetting questions in detail.",
        ],
      },
    ],
    faqs: [
      { question: "What does DMC stand for?", answer: "Destination management company — a local business-to-business company that designs and operates the ground elements of meetings, incentives, conferences and events in its destination." },
      { question: "Is a DMC the same as a travel agency?", answer: "No. A travel agency sells travel to the public. A DMC contracts and operates program elements — transport, venues, vendors, production — for companies, planners and agencies." },
      { question: "How do DMCs charge for their services?", answer: "Usually through a management fee, a margin within supplier rates, or a blend of both. Ask for line-item pricing, the quote currency, payment schedule and cancellation terms before you contract." },
      { question: "Can our agency use a DMC without giving up the client relationship?", answer: "Yes. DMCs commonly work white-label behind agencies and planners, operating the program locally while the agency keeps strategy, creative and the client relationship." },
    ],
    internalLinks: [
      { label: "How to Evaluate a Morocco DMC", href: "/insights/how-to-evaluate-a-morocco-dmc" },
      { label: "Meetings & Incentives", href: "/services/meetings-incentives" },
      { label: "Transportation & Logistics", href: "/services/transportation-logistics" },
      { label: "Planner Resources", href: "/planner-resources" },
      { label: "Request a Proposal", href: "/request-proposal" },
    ],
    sources: [
      { label: "Association of Destination Management Executives International (ADMEI)", href: "https://www.admei.org" },
      { label: "Meeting Professionals International, Practical Guide to Meeting Planning", href: "https://www.mpi.org/docs/default-source/membership/mpi_practicalmeetingplanningguide.pdf" },
    ],
  },
  {
    slug: "destination-wedding-morocco-planning-guide",
    title: "Destination Wedding in Morocco: A Planning Guide",
    seoTitle: "Destination Wedding in Morocco: Guide",
    category: "Planning guides",
    excerpt:
      "Venue types, seasons, a realistic timeline and the legal paperwork question for a destination wedding in Morocco or Marrakech.",
    publishedAt: "2026-12-24",
    body: [],
    heroImage: "/insights/destination-wedding-morocco-planning-guide.webp",
    heroAlt: "An outdoor wedding reception with long banquet tables set under warm evening lights",
    heroCaption: "Venue types, seasons and planning stages covered in this guide.",
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "A destination wedding in Morocco usually means a multi-day celebration built around one distinctive setting — a Marrakech palace or riad, a desert camp in the Agafay, a coastal venue near Essaouira, or a mountain lodge in the Atlas foothills. Plan on 12 months or more for popular dates, choose spring or autumn for the most comfortable weather, and decide early how you will handle the legal ceremony: many international couples complete the legal marriage at home and hold the celebration in Morocco, because marrying legally in Morocco involves local procedures that vary by nationality. Confirm your own position with your consulate before you commit to a plan.",
        ],
      },
      {
        heading: "Why couples choose Morocco",
        paragraphs: [
          "Morocco offers an unusual range of settings within short distances of each other. A wedding weekend can pair a welcome evening in a medina riad, a ceremony in a palm-grove garden and a night under desert skies, all from one base. Marrakech is the most common choice because of its venue stock and flight connections, which is why searches for a wedding in Marrakech dominate this niche.",
          "The other draw is hospitality as an experience: Moroccan celebrations are traditionally generous, musical and food-led, and local vendors are used to events that run across several days rather than a single evening. For guests traveling from North America or Europe, the wedding doubles as a trip most would not otherwise take.",
        ],
      },
      {
        heading: "Venue types to consider",
        paragraphs: [
          "Historic palaces and large riads suit couples who want architecture to do the decorating — courtyards, tilework and gardens — and who are comfortable with the access and layout quirks of older buildings. Resort hotels and private villas outside the medina offer easier logistics, more bedrooms on site and purpose-built event lawns.",
          "Desert camps in the Agafay, about an hour from Marrakech, host ceremonies at sunset and dinners under the stars, with guests transferred in and out or staying in luxury tents. Coastal venues around Essaouira and Agadir trade the desert palette for Atlantic light and sea air, and Atlas foothill properties suit smaller, cooler mountain celebrations. Treat any capacity or capability figure as provisional until the venue confirms it in writing for your layout and date.",
        ],
      },
      {
        heading: "The legal side, in general terms",
        paragraphs: [
          "Be clear-eyed about the paperwork. A legally binding marriage in Morocco for foreign nationals involves Moroccan legal procedures, documents from your home country, certified translations and appointments with local authorities and officials. The exact requirements differ by nationality, by the couple's circumstances and sometimes by the city where the marriage is registered — and they change.",
          "For that reason, many international couples sign the legal marriage in their home country, before or after the trip, and treat the Moroccan event as the wedding celebration itself, with a symbolic or religious ceremony designed around them. Others do complete the Moroccan legal process, allowing extra weeks and local legal help. Neither route is wrong, but the decision shapes your timeline and document list, so take it early — and verify the current requirements for your nationality with your consulate and a Moroccan legal professional rather than relying on any guide, including this one.",
        ],
      },
      {
        heading: "Seasons and weather",
        paragraphs: [
          "Spring (roughly March to May) and autumn (roughly September to November) are the most comfortable windows for most of Morocco: warm days, mild evenings and the best conditions for outdoor ceremonies. These are also the most requested periods, so venues and key vendors are booked earliest for these months.",
          "Summer brings serious heat inland — Marrakech regularly exceeds temperatures at which a midday outdoor ceremony is comfortable — though the coast stays cooler. Winter days are often mild and bright, but desert and mountain evenings are cold, and heating and cover need planning. Check where Ramadan falls in your year, too: it affects supplier hours and the rhythm of the country, and your planner should confirm arrangements for your exact dates.",
        ],
      },
      {
        heading: "A realistic planning timeline",
        paragraphs: [
          "Twelve to eighteen months out is not too early to hold a venue for a peak-season date and to book a planner or destination management partner. This is also when the legal-ceremony decision belongs, because document gathering runs on government timescales, not wedding ones.",
          "Nine to twelve months out, contract the core vendors — catering, photography, music, décor and production — and block guest rooms. Six to nine months out, send invitations with clear travel guidance: most guests will fly into Marrakech directly from Europe or connect through Casablanca. In the final three months, confirm guest numbers, finalize transfers and rooming lists, and lock the running order for each day of the celebration.",
        ],
      },
      {
        heading: "Guest logistics and the multi-day shape",
        paragraphs: [
          "Destination weddings in Morocco typically run two to four days: an arrival and welcome evening, the wedding day itself, and a relaxed final event such as a pool day, a souk visit or a desert excursion. Build the schedule around rest as much as celebration — guests arriving from North America have crossed several time zones.",
          "Group your transfers around arrival windows, give guests one clear information source for times and meeting points, and collect dietary and accessibility needs with your RSVPs. The same discipline that runs a good corporate program is what makes a wedding weekend feel effortless to the people attending it.",
        ],
      },
      {
        heading: "Working with local vendors",
        paragraphs: [
          "Whether you work through a wedding planner, a DMC or a venue team, insist on written confirmations for the things that matter: the exact spaces you have, setup and curfew times, what production is included, weather backup, and who is in charge on the day. Verify claims that affect the contract with documents, and hold a contingency plan for heat, wind or rain appropriate to your venue type and season.",
        ],
      },
    ],
    faqs: [
      { question: "Can foreigners legally marry in Morocco?", answer: "It is possible, but it involves Moroccan legal procedures and documents that vary by nationality and circumstance. Many couples complete the legal marriage at home and celebrate in Morocco. Confirm current requirements with your consulate." },
      { question: "What is the best time of year for a wedding in Marrakech?", answer: "Spring and autumn offer the most comfortable weather for outdoor celebrations. Summer is very hot inland, and winter evenings in the desert and mountains are cold." },
      { question: "How far in advance should we book?", answer: "For peak-season dates, hold the venue 12 to 18 months ahead, contract core vendors at 9 to 12 months, and invite guests early enough for international travel planning." },
      { question: "How many days does a Morocco destination wedding usually run?", answer: "Typically two to four days: a welcome event, the wedding day, and a relaxed closing activity, with transfers and rest time built around them." },
    ],
    internalLinks: [
      { label: "Destination Weddings & Celebrations", href: "/services/destination-weddings-celebrations" },
      { label: "Marrakech", href: "/destinations/marrakech" },
      { label: "Agafay Desert", href: "/destinations/agafay-desert" },
      { label: "Essaouira", href: "/destinations/essaouira" },
      { label: "Request a Proposal", href: "/request-proposal" },
    ],
    sources: [
      { label: "U.S. Department of State, Morocco International Travel Information", href: "https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages/Morocco.html" },
    ],
  },
  {
    slug: "meetings-and-conferences-in-casablanca",
    title: "Meetings and Conferences in Casablanca: A Planner's Guide",
    seoTitle: "Meetings & Conferences in Casablanca",
    category: "Destination guides",
    excerpt:
      "Why Casablanca works for corporate meetings: venue types, districts, airport and rail logistics, and how to plan a conference there.",
    publishedAt: "2026-12-24",
    body: [],
    heroImage: "/insights/meetings-and-conferences-in-casablanca.webp",
    heroAlt: "The Hassan II Mosque in Casablanca, Morocco, under a blue sky",
    heroCaption: "Districts, venue types and logistics covered in this guide.",
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "Casablanca is Morocco's business-first meeting city: it is the country's largest city and commercial center, home to its main international airport, and stocked with the business hotels and conference facilities that corporate programs need. Choose it when attendees fly in from several markets, when the agenda matters more than the setting, and when you want the option of adding Rabat or Marrakech as an extension. Plan around traffic — build generous transfer times into the schedule — and confirm every venue's capacity and services in writing for your dates and layout.",
        ],
      },
      {
        heading: "Why Casablanca works for business events",
        paragraphs: [
          "Casablanca is where Morocco does business. Corporate headquarters, banks, professional services and the country's main port are concentrated here, and that shows in the event infrastructure: international business hotels with dedicated meeting floors, professional AV and interpretation suppliers, and staff used to corporate protocols and timings.",
          "It is also the easiest Moroccan city to reach. Mohammed V International Airport (CMN), roughly 30 kilometres south of the centre, is the country's principal international gateway and the hub of Royal Air Maroc, with connections across Europe, Africa and North America. For a delegation arriving from five countries on five different routings, that connectivity is usually the deciding factor.",
        ],
      },
      {
        heading: "Districts, in general terms",
        paragraphs: [
          "The historic centre and the Habous quarter give a program character — government buildings, the old medina and traditional architecture within a compact area — and suit receptions and cultural add-ons more than large conferences. Maârif and the central business streets hold many of the mid-range business hotels and offices, practical for working meetings.",
          "Anfa, the established residential district to the west, hosts larger hotels and quieter meeting settings, while the Ain Diab corniche along the Atlantic is lined with hotels and restaurants suited to executive dinners and social programs. The Casablanca Finance City district in the south has drawn financial institutions and the offices that serve them, and business facilities have grown with it. Match the district to the program: agenda-heavy conferences usually prioritize hotel meeting capacity over neighborhood charm.",
        ],
      },
      {
        heading: "Venue types",
        paragraphs: [
          "Most corporate meetings in Casablanca run in business hotels, which combine meeting rooms, bedrooms, catering and AV under one contract — the simplest format for one- to three-day programs. Larger conferences and congresses use dedicated conference facilities or the biggest hotel ballrooms and meeting floors, sometimes with exhibition space attached.",
          "For receptions and gala elements, planners use private venues, corniche restaurants and hotel terraces. Whatever the format, apply the same rule as anywhere in Morocco: a capacity quoted on a tour is a starting point, not a commitment. Get the capacity for your exact layout, the load-in and production arrangements, interpretation booth space if you need it, and any noise or curfew limits confirmed in writing before you contract.",
        ],
      },
      {
        heading: "Arriving and moving around",
        paragraphs: [
          "Most international attendees arrive at CMN. The airport is connected to the city by road and by a rail link to Casablanca's stations, and a DMC or hotel transfer desk can meet arrivals in groups. Allow generous time for the airport run: traffic on the approach roads and inside the city is heavy at peak hours, and a tight transfer is the most common avoidable stress in a Casablanca program.",
          "Within the city, attendees move by taxi, private vehicle or the modern tramway that crosses the main districts. Casablanca is also a rail hub: the Al Boraq high-speed service links the city with Kenitra, Rabat and Tangier — cutting the Tangier journey to about 2 hours 10 minutes — and conventional trains and the highway connect it with Marrakech. That makes day sessions, speaker arrivals and two-city programs practical.",
        ],
      },
      {
        heading: "Combining Casablanca with Rabat or Marrakech",
        paragraphs: [
          "A common pattern is to meet in Casablanca and extend elsewhere: Rabat, the capital, is an easy rail hop for a government-adjacent session or a cultural day, and Marrakech offers the incentive-style extension — palaces, gardens and the Agafay desert — after the business is done. Our comparison guide to the three conference cities works through which city suits which program in more detail.",
          "When you combine cities, schedule the transfer as part of the program rather than dead time: a half day for the move, luggage handled separately where possible, and no critical session scheduled against a best-case arrival.",
        ],
      },
      {
        heading: "Practical details that affect the plan",
        paragraphs: [
          "Business in Casablanca runs Monday to Friday, with Friday midday prayer a normal scheduling consideration for sessions involving local speakers and staff. French is widely used in business alongside Arabic, and English is common in international hotels and larger suppliers; for plenary content, confirm whether your audience needs simultaneous interpretation and book it as a production line, not an afterthought.",
          "As elsewhere in Morocco, the dirham is a closed currency, so attendees exchange money after arrival. And if your dates may fall in Ramadan, check the expected dates for your year and confirm supplier hours in writing — sessions earlier in the day and a program built around iftar work well, as our Ramadan planning guide explains.",
        ],
      },
    ],
    faqs: [
      { question: "Which airport serves Casablanca meetings?", answer: "Mohammed V International Airport (CMN), about 30 kilometres south of the centre. It is Morocco's main international gateway and Royal Air Maroc's hub." },
      { question: "Is Casablanca or Marrakech better for a conference?", answer: "Casablanca suits business-first conferences with attendees flying in from many markets. Marrakech suits conferences with a strong social or incentive program. Many programs combine both." },
      { question: "How do attendees get from Casablanca to Rabat?", answer: "By the Al Boraq high-speed rail service, which also continues to Tangier, or by road. Check current timetables with the national rail operator for your dates." },
      { question: "What languages are used at business events in Casablanca?", answer: "French and Arabic are the working languages of business; English is common in international hotels and suppliers. Confirm interpretation needs for plenary sessions in advance." },
    ],
    internalLinks: [
      { label: "Casablanca", href: "/destinations/casablanca" },
      { label: "Conferences & Congresses", href: "/services/conferences-congresses" },
      { label: "Meetings & Incentives", href: "/services/meetings-incentives" },
      { label: "Marrakech, Casablanca or Rabat: Choosing a Morocco Conference City", href: "/insights/marrakech-casablanca-rabat-conference-city" },
      { label: "Request a Proposal", href: "/request-proposal" },
    ],
    sources: [
      { label: "International Railway Journal, Morocco inaugurates Africa's first high-speed line", href: "https://www.railjournal.com/regions/africa/morocco-inaugurates-africas-first-high-speed-line/" },
      { label: "U.S. Department of State, Morocco International Travel Information", href: "https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages/Morocco.html" },
    ],
  },
  {
    slug: "best-time-for-group-events-morocco",
    title: "The Best Time of Year for a Group Event or Incentive in Morocco",
    seoTitle: "Best Time for a Group Event in Morocco",
    category: "Planning guides",
    excerpt: "Month-by-month guidance on Morocco's seasons for meetings, incentives and retreats: heat, cool nights, rain, Ramadan and what each means for your program.",
    publishedAt: "2026-12-25",
    heroImage: "https://images.pexels.com/photos/33662300/pexels-photo-33662300.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&fit=crop",
    heroAlt: "The snow-capped Atlas Mountains under a blue sky",
    heroCredit: { name: "Alexis Leandro Jeria Bocca", url: "https://www.pexels.com/photo/snow-capped-atlas-mountains-under-blue-sky-33662300/", source: "Pexels" },
    body: [],
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "For most groups, the strongest windows in Marrakech and inland Morocco are spring (mid-March to late June) and autumn (mid-September to mid-November). Daytime weather suits outdoor activities, evenings are comfortable for terrace and garden dinners, and rain is light. Summer is hot inland, with average daily highs in Marrakech above 34°C (93°F) from late June to early September. Winter is mild by day but cold at night, especially in the desert and mountains. Check the Ramadan dates for your year before you fix dates in any season.",
        ],
      },
      {
        heading: "Spring: the busiest window for incentives",
        paragraphs: [
          "Spring combines warm days with cool evenings, which is why it is popular with incentive programs and executive retreats. Climate averages for Marrakech put the peak for general outdoor comfort around the third week of May. March can still bring a few wet days, so keep a covered option for any outdoor dinner early in the season.",
          "Because spring is in demand, hotels, riads and desert camps fill early for group dates. Treat spring programs as a long-lead booking and hold space as soon as your dates and room block are clear.",
        ],
      },
      {
        heading: "Summer: plan around the heat",
        paragraphs: [
          "July and August are the hottest months in Marrakech, with average highs near 37°C (98°F) and lows around 21°C (70°F). Summer programs still work, but the shape of each day changes: activities move to early morning and evening, midday becomes pool, spa or indoor sessions, and long road transfers are best scheduled early.",
          "Coastal cities such as Essaouira, Agadir and Tangier are usually milder than Marrakech in summer, so a coastal base or a split program can help. Ask each desert camp and outdoor venue whether it operates in the hot months, because some reduce operations or close.",
        ],
      },
      {
        heading: "Autumn: a second strong window",
        paragraphs: [
          "From mid-September to mid-November, temperatures ease and outdoor events return to the full day. Autumn often works well for conferences and association meetings that avoid the spring rush. November is the wettest month in Marrakech on average, at about 36 mm of rain, which is still modest, but it is worth a weather plan for open-air gala dinners late in the season.",
        ],
      },
      {
        heading: "Winter: mild days, cold nights",
        paragraphs: [
          "From mid-November to early March, average daily highs in Marrakech stay below 22°C (72°F). January averages a high near 19°C (66°F) and a low near 7°C (44°F). Days are pleasant for city programs, but evenings outdoors need heaters, blankets and a warm layer, and desert camps and the Atlas Mountains are colder still. Winter can be good value for meetings that run mostly indoors.",
        ],
      },
      {
        heading: "Ramadan, holidays and other date checks",
        paragraphs: [
          "Ramadan moves earlier each year on the Western calendar. It is expected to begin around February 8 in 2027 and in late January in 2028, with exact dates confirmed by local moon sighting. Programs still run during Ramadan, but daytime dining, meeting hours and evening schedules change. Read our Ramadan planning guide before fixing dates in those weeks.",
          "Also check public holidays, school holiday periods in your attendees' home countries, and major events in your chosen city, any of which can affect flights and hotel availability.",
        ],
      },
    ],
    faqs: [
      { question: "What is the best month for a corporate event in Marrakech?", answer: "April, May, October and early November are usually the most comfortable. Climate averages put the peak for outdoor comfort around mid to late May." },
      { question: "Is summer too hot for a group trip to Morocco?", answer: "Inland it is hot, with Marrakech averaging highs near 37°C (98°F) in July and August. Groups can still travel by shifting activities to mornings and evenings or using a coastal base." },
      { question: "Does it get cold in Morocco in winter?", answer: "Days are mild, but nights are cold. Marrakech averages a January low near 7°C (44°F), and the desert and mountains are colder." },
      { question: "Can we hold an event in Morocco during Ramadan?", answer: "Yes. Meeting hours, daytime dining and evening schedules change, so plan the program around the fast and confirm venue policies early." },
    ],
    internalLinks: [
      { label: "Planning a Corporate Event in Morocco During Ramadan", href: "/insights/planning-corporate-events-morocco-ramadan" },
      { label: "A Realistic Planning Timeline for a Morocco Incentive Trip", href: "/insights/morocco-incentive-trip-planning-timeline" },
      { label: "Marrakech", href: "/destinations/marrakech" },
      { label: "Agafay Desert", href: "/destinations/agafay-desert" },
      { label: "Request a Proposal", href: "/request-proposal" },
    ],
    sources: [
      { label: "WeatherSpark, Climate and average weather year round in Marrakesh", href: "https://weatherspark.com/y/32742/Average-Weather-in-Marrakesh-Morocco-Year-Round" },
      { label: "Time and Date, Ramadan dates", href: "https://www.timeanddate.com/holidays/morocco/ramadan-begins" },
    ],
  },
  {
    slug: "morocco-incentive-trip-budget",
    title: "How to Budget a Morocco Incentive Trip: What Drives the Cost Per Person",
    seoTitle: "Morocco Incentive Trip Budget: Cost Drivers",
    category: "Planning guides",
    excerpt: "The line items that shape a Morocco incentive budget, from air and hotels to taxes, activities and contingency, plus ways to protect the guest experience.",
    publishedAt: "2026-12-25",
    heroImage: "https://images.pexels.com/photos/38785627/pexels-photo-38785627.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&fit=crop",
    heroAlt: "Historic ramparts and cannons overlooking the sea in Essaouira",
    heroCredit: { name: "Msaidi Art", url: "https://www.pexels.com/photo/historic-fort-and-cannons-in-essaouira-morocco-38785627/", source: "Pexels" },
    body: [],
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "A Morocco incentive budget is driven mostly by four things: how far attendees fly, the hotel tier and season, how many fully hosted meals and events you include, and how much you move the group around. Across the industry, the Incentive Research Foundation reports average per-person incentive spend of about $5,100 in its 2025 Incentive Travel Index. Treat that as context, not a quote: your own figure depends on dates, headcount and program design, so build the budget line by line and get a costed proposal against a clear brief.",
        ],
      },
      {
        heading: "Air: usually the largest single line",
        paragraphs: [
          "For North American groups, air often outweighs any one ground cost. Nonstop routes to Casablanca operate on set days of the week, and group seats on a given flight are limited, so fares depend heavily on how early you book and how flexible your dates are. Decide early whether you will buy group air, let attendees book within an arrival window, or mix the two. Our group air guide covers the options.",
        ],
      },
      {
        heading: "Accommodation and taxes",
        paragraphs: [
          "Room rates move with hotel category, season and how many rooms you need on peak nights. A riad buyout, a resort block and a villa estate are priced very differently, and minimum stays or full buyouts can apply at small properties. Ask whether quoted rates include breakfast, service and taxes.",
          "Morocco charges tourist taxes per person, per night, which vary by accommodation category and city and are often not included in the room rate. Ask every hotel to state its current amounts in writing so they land in your budget, not on attendees' bills at checkout.",
        ],
      },
      {
        heading: "Food, beverage and hosted events",
        paragraphs: [
          "Each fully hosted dinner, especially an off-site gala in a palace, garden or desert setting, adds venue hire, catering, staffing, lighting, transport and often entertainment. Alcohol availability and pricing vary by venue, so confirm beverage packages early. Many programs balance one or two signature dinners with hosted meals at the hotel and an evening of free time.",
        ],
      },
      {
        heading: "Ground transport, activities and production",
        paragraphs: [
          "Coaches, minibuses and 4x4 vehicles are priced by vehicle and distance, so the number of transfers and the size of vehicles matter more than headcount alone. Activities such as cooking classes, desert experiences and guided visits are usually priced per person with minimums. Audiovisual, staging and branding for meetings or awards evenings can be a significant line, so share your production needs in the brief rather than adding them later.",
        ],
      },
      {
        heading: "Currency, contingency and ways to save",
        paragraphs: [
          "The Moroccan dirham is a closed currency, and many local suppliers price in dirhams, so ask how your contract handles currency and when payments fall due. Hold a contingency line for exchange movements, late additions and on-site changes.",
          "When budgets are tight, the IRF reports that buyers most often trim gifting, choose less expensive destinations or shorten trips. In Morocco, practical levers include traveling in a shoulder season, keeping the group in one or two bases instead of touring, replacing a second gala with a hosted dinner at the hotel, and choosing a destination close to Marrakech, such as the Agafay Desert, rather than a long Sahara transfer.",
        ],
      },
    ],
    faqs: [
      { question: "How much does an incentive trip to Morocco cost per person?", answer: "It depends on air, hotel tier, season and program design. For industry context, the IRF reports average incentive spend of about $5,100 per person in 2025. Ask for a costed proposal against your brief." },
      { question: "Are Moroccan tourist taxes included in hotel rates?", answer: "Often not. Tourist taxes are charged per person, per night and vary by hotel category and city, so ask each hotel to confirm its amounts in writing." },
      { question: "What is the biggest cost in a Morocco incentive budget?", answer: "For North American groups, air is often the largest single line, followed by accommodation and hosted events." },
      { question: "How can we reduce the cost of a Morocco incentive trip?", answer: "Travel in a shoulder season, limit hotel moves, swap one off-site gala for a hosted hotel dinner, and choose experiences near your base." },
    ],
    internalLinks: [
      { label: "Getting a Group from North America to Morocco", href: "/insights/group-air-travel-north-america-to-morocco" },
      { label: "How to Write an RFP for a Morocco Meeting or Incentive", href: "/insights/how-to-write-morocco-event-rfp" },
      { label: "Meetings & Incentives", href: "/services/meetings-incentives" },
      { label: "Sample Morocco Incentive Program", href: "/programs/morocco-incentive-program" },
      { label: "Request a Proposal", href: "/request-proposal" },
    ],
    sources: [
      { label: "Incentive Research Foundation, IRF 2026 Trends Report", href: "https://theirf.org/research_post/irf-2026-trends-report/" },
      { label: "Wise, Morocco tourist tax: what you need to know", href: "https://wise.com/gb/blog/morocco-tourist-tax" },
      { label: "U.S. Department of State, Morocco International Travel Information", href: "https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages/Morocco.html" },
    ],
  },
  {
    slug: "corporate-retreat-marrakech-venue-types",
    title: "Planning a Corporate Retreat in Marrakech: Riad, Villa or Resort?",
    seoTitle: "Corporate Retreat in Marrakech: Venue Types",
    category: "Planning guides",
    excerpt: "How to choose between a medina riad buyout, a Palmeraie villa estate and a full-service resort for a Marrakech corporate retreat or leadership offsite.",
    publishedAt: "2026-12-25",
    heroImage: "https://images.pexels.com/photos/10573397/pexels-photo-10573397.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&fit=crop",
    heroAlt: "A riad courtyard with a turquoise pool, arches and potted plants",
    heroCredit: { name: "Zakaria HANIF", url: "https://www.pexels.com/photo/courtyard-with-a-pool-in-riad-maktoub-hotel-ajt-bin-haddu-morocco-10573397/", source: "Pexels" },
    body: [],
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "Marrakech suits corporate retreats because it combines a busy international airport, a wide range of private venues and easy access to desert and mountain settings. Choose a medina riad buyout for a small, immersive group; a villa estate for a self-contained offsite where the team meets, eats and stays on one property; and a full-service resort for larger groups that need meeting rooms, room inventory and on-site services. Group size, meeting needs and how much the team will move around decide the choice.",
        ],
      },
      {
        heading: "Why Marrakech works for retreats",
        paragraphs: [
          "Marrakech-Menara Airport handled about 10.2 million passengers in 2025, up about 10% on 2024, according to Morocco's airports authority, ONDA. Strong air links make it easier to assemble a group from several countries. The historic medina, a UNESCO World Heritage Site since 1985, gives retreats a setting for evening walks, private dinners and cultural sessions, while the Agafay Desert and the Atlas foothills offer a change of scene within a short drive.",
        ],
      },
      {
        heading: "Option 1: a medina riad buyout",
        paragraphs: [
          "A riad is a traditional house built around an inner courtyard. Taking over a whole riad gives a small leadership group privacy and atmosphere. Most riads have limited room counts, so larger groups may need two neighboring properties. Many medina lanes are too narrow for coaches, so plan for luggage porters, short walks from the nearest drop-off point and clear guidance for attendees with limited mobility.",
          "Check meeting space carefully: courtyards and salons are beautiful but may need extra audiovisual equipment, and sound carries in open courtyards.",
        ],
      },
      {
        heading: "Option 2: a villa or estate",
        paragraphs: [
          "Villa estates, often in the Palmeraie or on the city's outskirts, let a team stay, meet and dine on one site with gardens and pools. They suit offsites that mix strategy sessions with downtime. Confirm the number of bedrooms and how rooms are shared, whether the property can supply a dedicated meeting room with reliable Wi-Fi, and how meals, staffing and transport to the city will be handled.",
        ],
      },
      {
        heading: "Option 3: a full-service resort",
        paragraphs: [
          "Resorts and large hotels offer meeting rooms, breakout spaces, room inventory, spa and restaurants under one roof. They suit groups that need dependable audiovisual support, plenary space or more rooms than a riad or villa can provide. Some resorts accept partial or full buyouts. Ask about minimum spend, room block terms and attrition, and what is included in day meeting packages.",
        ],
      },
      {
        heading: "Questions to settle before you choose",
        paragraphs: [
          "How many attendees, and do they share rooms? How many hours of meetings a day, and in what format? Will you hold off-site dinners or a desert evening? Are there accessibility needs? What season are you traveling in, and does the venue have heating or cooling for that time of year? The answers usually point clearly to one venue type, and a local partner can then shortlist properties with current availability.",
        ],
      },
    ],
    faqs: [
      { question: "What kind of venue is best for a corporate retreat in Marrakech?", answer: "A riad buyout suits small, immersive groups, a villa estate suits self-contained offsites, and a resort suits larger groups that need meeting rooms and services on site." },
      { question: "Can coaches reach riads in the Marrakech medina?", answer: "Often not. Many medina lanes are too narrow for coaches, so groups usually walk a short way from the nearest drop-off point while porters carry luggage." },
      { question: "Is Marrakech easy to reach for an international team?", answer: "Yes. Marrakech-Menara Airport handled about 10.2 million passengers in 2025, with connections across Europe and onward links via Casablanca." },
      { question: "Can we combine a Marrakech retreat with a desert evening?", answer: "Yes. The Agafay Desert is less than an hour from the medina, so a desert dinner or overnight fits easily into a retreat program." },
    ],
    internalLinks: [
      { label: "Executive Retreats & Team Building", href: "/services/executive-retreats-team-building" },
      { label: "Sample Executive Retreat: Marrakech & Agafay", href: "/programs/executive-retreat-marrakech-agafay" },
      { label: "Marrakech", href: "/destinations/marrakech" },
      { label: "Morocco Site Inspection Guide for Planners", href: "/insights/morocco-site-inspection-guide-for-planners" },
      { label: "Request a Proposal", href: "/request-proposal" },
    ],
    sources: [
      { label: "Infomédiaire, Marrakech-Menara airport 2025 passenger traffic (ONDA figures)", href: "https://www.infomediaire.net/aeroport-marrakech-menara-10-millions-passagers-2025/" },
      { label: "UNESCO World Heritage Centre, Medina of Marrakesh", href: "https://whc.unesco.org/en/list/331" },
      { label: "Fodor's, Agafay", href: "https://www.fodors.com/world/africa-and-middle-east/morocco/marrakesh/neighborhoods/agafay" },
    ],
  },
  {
    slug: "team-building-activities-marrakech",
    title: "Team-Building Activities in Marrakech: What Works for Corporate Groups",
    seoTitle: "Team Building in Marrakech: A Planner's Guide",
    category: "Planning guides",
    excerpt: "Team-building ideas for corporate groups in Marrakech, from cooking classes and souk challenges to desert and mountain outings, with safety checks for each.",
    publishedAt: "2026-12-25",
    heroImage: "https://images.pexels.com/photos/8428013/pexels-photo-8428013.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&fit=crop",
    heroAlt: "A guide leading camels across golden sand dunes",
    heroCredit: { name: "Sergey Pesterev", url: "https://www.pexels.com/photo/person-leading-camels-in-the-desert-during-daytime-8428013/", source: "Pexels" },
    body: [],
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "The team-building activities that work best in Marrakech are the ones that use the place: hands-on cooking and craft workshops, guided challenges in the medina, and outings to the nearby Agafay Desert or the Atlas foothills. Match each activity to your group's fitness, the season and the goal of the session, and check every supplier's insurance, licensing and safety practices before you book, especially for motorized and aerial activities.",
        ],
      },
      {
        heading: "In the city: workshops and challenges",
        paragraphs: [
          "Cooking classes, where small teams shop for ingredients and prepare a shared meal, work for almost any group and need little physical effort. Craft sessions with local artisans, such as pottery, calligraphy or leather, give teams something to make together and take home.",
          "A guided medina challenge, with teams solving clues as they move through the souks, builds communication and gives first-time visitors a confident introduction to the old city. Use local guides, keep teams small, set a clear meeting point and time, and brief attendees on bargaining etiquette and respectful photography.",
        ],
      },
      {
        heading: "In the desert: Agafay outings",
        paragraphs: [
          "The Agafay Desert is a stony landscape less than an hour from the medina, which makes it practical for a half-day activity followed by dinner. Common options include guided walks, camel rides, quad or buggy convoys and sunset sessions with the Atlas Mountains on the horizon. For motorized activities, ask about vehicle maintenance, helmets and safety briefings, guide ratios and driver age and license rules, and offer a non-driving alternative for attendees who prefer it.",
        ],
      },
      {
        heading: "Hot-air balloon flights: check the operator",
        paragraphs: [
          "Sunrise balloon flights near Marrakech are popular with incentive groups, but treat them as a regulated aviation activity. In May 2025, Morocco's Ministry of Transport and Logistics revoked the licenses of two balloon operators near Marrakech and suspended others, citing flights without legal authorization and breaches of altitude limits. Ask any operator for proof of current authorization, confirm it is not suspended, and ask how it manages weather cancellations and refunds.",
        ],
      },
      {
        heading: "In the mountains: walks and village visits",
        paragraphs: [
          "The Atlas foothills offer guided walks at different levels, picnic lunches and visits to mountain villages. Mountain outings suit groups that want fresh air and conversation rather than competition. Check walking times and terrain against your group's fitness, plan for cooler temperatures than in the city, and work with guides who know the area and the local communities.",
        ],
      },
      {
        heading: "Choosing activities that fit the group",
        paragraphs: [
          "Start with the purpose: celebration, collaboration, leadership development or rest. Offer choices so no one feels pushed into an activity, schedule active sessions for cooler parts of the day, especially from late June to early September when Marrakech averages highs above 34°C (93°F), and leave free time. A good program mixes one shared signature activity with smaller optional tracks.",
        ],
      },
    ],
    faqs: [
      { question: "What are good team-building activities in Marrakech?", answer: "Cooking classes, artisan workshops, guided medina challenges, Agafay Desert outings and Atlas foothill walks all work well for corporate groups." },
      { question: "Are hot-air balloon rides in Marrakech safe for groups?", answer: "Choose an operator with current authorization. In May 2025, Morocco's transport ministry revoked or suspended several operators near Marrakech over safety and licensing violations." },
      { question: "How far is the Agafay Desert from Marrakech?", answer: "Less than an hour's drive from the medina, which makes it suitable for half-day activities and evening events." },
      { question: "What team-building suits mixed fitness levels?", answer: "Cooking classes, craft workshops and gentle guided walks work for most groups. Offer optional tracks for more active attendees." },
    ],
    internalLinks: [
      { label: "Executive Retreats & Team Building", href: "/services/executive-retreats-team-building" },
      { label: "Agafay Desert", href: "/destinations/agafay-desert" },
      { label: "Atlas Mountains", href: "/destinations/atlas-mountains" },
      { label: "Safety & Risk Management", href: "/safety-risk-management" },
      { label: "Request a Proposal", href: "/request-proposal" },
    ],
    sources: [
      { label: "Bladi.net, Morocco revokes hot air balloon licenses in Marrakech over safety violations (May 2025)", href: "https://en.bladi.net/morocco-revokes-hot-air-balloon-licenses-marrakech-over-safety-violations,114943.html" },
      { label: "Fodor's, Agafay", href: "https://www.fodors.com/world/africa-and-middle-east/morocco/marrakesh/neighborhoods/agafay" },
      { label: "WeatherSpark, Climate and average weather year round in Marrakesh", href: "https://weatherspark.com/y/32742/Average-Weather-in-Marrakesh-Morocco-Year-Round" },
    ],
  },
  {
    slug: "agafay-desert-corporate-events",
    title: "Agafay Desert Events: What Planners Should Know Before Booking",
    seoTitle: "Agafay Desert Events: A Planner's Guide",
    category: "Planning guides",
    excerpt: "What to know before booking a corporate dinner, gala or overnight in the Agafay Desert near Marrakech: terrain, transfers, seasons, power and safety.",
    publishedAt: "2026-12-25",
    heroImage: "https://images.pexels.com/photos/25447708/pexels-photo-25447708.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&fit=crop",
    heroAlt: "Chairs on the terrace of a desert camp in Morocco, looking over stony hills",
    heroCredit: { name: "Chai Carabuena", url: "https://www.pexels.com/photo/terrace-in-a-desert-glamping-camp-in-morocco-25447708/", source: "Pexels" },
    body: [],
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "The Agafay Desert gives groups a desert setting less than an hour from Marrakech's medina, without the long transfers a Sahara trip requires. It is a stony, rolling landscape rather than sand dunes, with the High Atlas Mountains on the horizon. It works well for sunset receptions, gala dinners, award evenings and one-night camp stays. Plan transfers, lighting, power, weather cover and evening temperatures in detail, because everything comes in from outside.",
        ],
      },
      {
        heading: "Agafay or the Sahara?",
        paragraphs: [
          "Choose Agafay when the program is based in Marrakech and the desert is one evening or one night of it. Choose the Sahara dunes when the desert is the heart of the trip and the group can absorb long road or air transfers in each direction. Set expectations clearly: attendees who picture tall sand dunes should know that Agafay's beauty is its open stony plateau, wide views and mountain backdrop.",
        ],
      },
      {
        heading: "Transfers and timing",
        paragraphs: [
          "Plan transfers by vehicle, not headcount. Coaches may not reach every camp, so the last stretch can need 4x4 vehicles or shuttles. Allow time for loading, and schedule arrival before sunset so guests see the landscape in daylight. Plan the return for late evening with clear departure times, a few early-return seats for those who want them, and lighting at the boarding point.",
        ],
      },
      {
        heading: "Seasons and temperatures",
        paragraphs: [
          "Evenings in the desert are cooler than in the city. In winter, Marrakech averages lows near 7°C (44°F) in January, and open desert nights can feel colder, so plan heaters, blankets and enclosed tent space. In the hot season, from late June to early September, daytime activities need shade and water, and evening events become the main draw. Ask each camp whether it operates in summer and what cooling it offers.",
        ],
      },
      {
        heading: "Power, production and facilities",
        paragraphs: [
          "Ask how the venue provides power for lighting, sound and catering, whether generators are on site and who supplies backup. Confirm restroom facilities for your headcount, catering kitchen arrangements, wind protection for stages and tables, and where vehicles park. For awards or speeches, plan staging and sound that work outdoors and a covered alternative if wind picks up.",
        ],
      },
      {
        heading: "Safety and responsible use",
        paragraphs: [
          "Map the site at night: walkways, steps, lighting and the route to vehicles. Confirm first-aid cover and the nearest medical facility, and brief guests on staying within lit areas. If the program includes quads, buggies or camel rides, check operator safety practices separately. Ask camps how they handle waste and water, keep noise within agreed hours, and respect nearby villages.",
        ],
      },
    ],
    faqs: [
      { question: "How far is the Agafay Desert from Marrakech?", answer: "Less than an hour's drive from the medina, which makes it practical for an evening event or a single overnight." },
      { question: "Does the Agafay Desert have sand dunes?", answer: "No. Agafay is a stony, rolling desert with views of the High Atlas. For tall sand dunes, groups travel much farther, to the Sahara." },
      { question: "Is Agafay cold at night?", answer: "It can be, especially from November to March. Plan heaters, blankets and enclosed tent space for winter evenings." },
      { question: "Can we hold a gala dinner in the Agafay Desert?", answer: "Yes. Many camps host dinners and receptions. Confirm transfers, power, lighting, restrooms and a weather backup before you book." },
    ],
    internalLinks: [
      { label: "Agafay Desert", href: "/destinations/agafay-desert" },
      { label: "Sahara Desert", href: "/destinations/sahara-desert" },
      { label: "Corporate Events & Production", href: "/services/corporate-events-production" },
      { label: "Sample Executive Retreat: Marrakech & Agafay", href: "/programs/executive-retreat-marrakech-agafay" },
      { label: "Request a Proposal", href: "/request-proposal" },
    ],
    sources: [
      { label: "Fodor's, Agafay", href: "https://www.fodors.com/world/africa-and-middle-east/morocco/marrakesh/neighborhoods/agafay" },
      { label: "WeatherSpark, Climate and average weather year round in Marrakesh", href: "https://weatherspark.com/y/32742/Average-Weather-in-Marrakesh-Morocco-Year-Round" },
    ],
  },
];

export function getInsightBySlug(slug: string) {
  return insightArticles.find((a) => a.slug === slug);
}
