import { MetadataRoute } from "next";
import { business } from "@/content/business";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/request-proposal/confirmation", "/api/"],
      },
    ],
    sitemap: `${business.siteUrl}/sitemap.xml`,
  };
}
