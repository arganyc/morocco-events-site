import { MetadataRoute } from "next";
import { business } from "@/content/business";
import { services } from "@/content/services";
import { destinations } from "@/content/destinations";
import { programs } from "@/content/programs";
import { insightArticles } from "@/content/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/why-morocco",
    "/services",
    "/destinations",
    "/programs",
    "/case-studies",
    "/planner-resources",
    "/insights",
    "/blog",
    "/safety-risk-management",
    "/sustainability",
    "/north-america",
    "/request-proposal",
    "/contact",
    "/privacy",
    "/terms",
    "/cookies",
  ];

  const dynamicRoutes = [
    ...services.map((s) => `/services/${s.slug}`),
    ...destinations.map((d) => `/destinations/${d.slug}`),
    ...programs.map((p) => `/programs/${p.slug}`),
  ];

  const now = new Date();

  return [
    ...[...staticRoutes, ...dynamicRoutes].map((route) => ({
      url: `${business.siteUrl}${route}`,
      lastModified: now,
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : route.split("/").length <= 2 ? 0.8 : 0.6,
    })),
    ...insightArticles.map((article) => ({
      url: `${business.siteUrl}/insights/${article.slug}`,
      lastModified: new Date(article.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
