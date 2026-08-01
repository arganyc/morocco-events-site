export type Service = {
  slug: string;
  name: string;
  audience: string;
  summary: string;
  description: string[];
  capabilities: string[];
  relatedDestinations: string[];
  relatedPrograms: string[];
  icon: string; // lucide-style keyword used by the icon renderer
};

export type Destination = {
  slug: string;
  name: string;
  region: string;
  summary: string;
  description: string[];
  bestFor: string[];
  gettingThere: string;
  season: string;
  relatedServices: string[];
};

export type Program = {
  slug: string;
  code: string;
  name: string;
  audience: string;
  groupSize: string;
  duration: string;
  route: string;
  objective: string;
  atAGlance: { label: string; value: string }[];
  itinerary: { day: string; title: string; description: string }[];
  includedCategories: string[];
  customization: string[];
  seasonalNotes: string;
  relatedDestinations: string[];
  relatedServices: string[];
};

export type FAQ = { question: string; answer: string; category: string };

export type CaseStudyStub = {
  slug: string;
  industry: string;
  groupSize: string;
  destinations: string[];
  status: "available_on_request" | "published";
};
