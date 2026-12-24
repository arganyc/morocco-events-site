import { services } from "./services";
import { destinations } from "./destinations";
import { programs } from "./programs";

export const primaryNav = [
  { label: "About", href: "/about" },
  { label: "Why Morocco", href: "/why-morocco" },
  {
    label: "Services",
    href: "/services",
    children: services.map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
  },
  {
    label: "Destinations",
    href: "/destinations",
    children: destinations.map((d) => ({ label: d.name, href: `/destinations/${d.slug}` })),
  },
  {
    label: "Programs",
    href: "/programs",
    children: programs.map((p) => ({ label: p.name, href: `/programs/${p.slug}` })),
  },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Planner Resources", href: "/planner-resources" },
  { label: "Insights", href: "/insights" },
  { label: "Blog", href: "/blog" },
];

export const footerNav = [
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Why Morocco", href: "/why-morocco" },
      { label: "Safety & Risk Management", href: "/safety-risk-management" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "North America", href: "/north-america" },
    ],
  },
  {
    heading: "Plan",
    links: [
      { label: "Services", href: "/services" },
      { label: "Destinations", href: "/destinations" },
      { label: "Sample Programs", href: "/programs" },
      { label: "Request a Proposal", href: "/request-proposal" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Planner Resources", href: "/planner-resources" },
      { label: "Insights", href: "/insights" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
    ],
  },
];
