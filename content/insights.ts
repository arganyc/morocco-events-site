export type InsightArticle = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  publishedAt: string; // ISO date — update when real publish dates are set
  body: string[];
};

/**
 * Insights / SEO article template data. Only evergreen, non-claim-dependent
 * articles are seeded here — anything requiring a statistic, date, or fact
 * about Morocco's current infrastructure should go through the same
 * [VERIFY] research process as the rest of the site before publishing.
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
];

export function getInsightBySlug(slug: string) {
  return insightArticles.find((a) => a.slug === slug);
}
