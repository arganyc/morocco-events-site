import { describe, it, expect } from "vitest";
import { existsSync } from "fs";
import path from "path";
import { insightArticles } from "@/content/insights";
import { services } from "@/content/services";
import { destinations } from "@/content/destinations";
import { programs } from "@/content/programs";
import { fitTitle, MAX_TITLE_LENGTH, MAX_DESCRIPTION_LENGTH } from "@/lib/seo";

const staticRoutes = [
  "/", "/about", "/why-morocco", "/services", "/destinations", "/programs", "/case-studies",
  "/planner-resources", "/insights", "/blog", "/safety-risk-management", "/sustainability",
  "/north-america", "/request-proposal", "/contact",
];

const knownRoutes = new Set([
  ...staticRoutes,
  ...services.map((s) => `/services/${s.slug}`),
  ...destinations.map((d) => `/destinations/${d.slug}`),
  ...programs.map((p) => `/programs/${p.slug}`),
  ...insightArticles.map((a) => `/insights/${a.slug}`),
]);

describe("insight articles SEO", () => {
  it("has unique slugs and descriptions", () => {
    const slugs = insightArticles.map((a) => a.slug);
    const excerpts = insightArticles.map((a) => a.excerpt);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(excerpts).size).toBe(excerpts.length);
  });

  for (const article of insightArticles) {
    describe(article.slug, () => {
      it("keeps the title tag within 60 characters", () => {
        expect(fitTitle(article.seoTitle || article.title).length).toBeLessThanOrEqual(MAX_TITLE_LENGTH);
      });

      it("keeps the description within 160 characters", () => {
        expect(article.excerpt.length).toBeLessThanOrEqual(MAX_DESCRIPTION_LENGTH);
      });

      it("uses a real ISO date", () => {
        expect(article.publishedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      });

      it("has a hero image file and alt text when an image is set", () => {
        if (!article.heroImage) return;
        expect(article.heroAlt).toBeTruthy();
        if (article.heroImage.startsWith("https://")) {
          // Remote photos must come from the allowed host and carry a credit.
          expect(article.heroImage.startsWith("https://images.pexels.com/photos/")).toBe(true);
          expect(article.heroCredit?.name).toBeTruthy();
          return;
        }
        expect(existsSync(path.join(process.cwd(), "public", article.heroImage))).toBe(true);
      });

      it("links only to pages that exist", () => {
        for (const link of article.internalLinks || []) {
          expect(knownRoutes.has(link.href), link.href).toBe(true);
        }
      });

      it("cites sources over https", () => {
        for (const source of article.sources || []) {
          expect(source.href.startsWith("https://")).toBe(true);
        }
      });

      it("shows no editor notes to readers", () => {
        expect(JSON.stringify(article)).not.toMatch(/\[VERIFY\]|TODO|TBD|lorem ipsum/i);
      });
    });
  }
});
