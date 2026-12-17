import type { Metadata } from "next";
import { business } from "@/content/business";

const BRAND_SUFFIX = ` | ${business.shortName}`;
export const MAX_TITLE_LENGTH = 60;
export const MAX_DESCRIPTION_LENGTH = 160;
export const DEFAULT_SOCIAL_IMAGE = "/og-default.png";

/**
 * Adds the brand to a page title only when the full title tag still fits in
 * 60 characters, so search results don't cut it off.
 */
export function fitTitle(base: string): string {
  const withBrand = `${base}${BRAND_SUFFIX}`;
  return withBrand.length <= MAX_TITLE_LENGTH ? withBrand : base;
}

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  publishedTime?: string;
};

/**
 * Per-page metadata: title tag, description, canonical, and Open Graph /
 * Twitter tags that describe this page (not the homepage).
 */
export function pageMetadata({ title, description, path, image, imageAlt, publishedTime }: PageMetadataInput): Metadata {
  const fullTitle = fitTitle(title);
  const socialImage = image || DEFAULT_SOCIAL_IMAGE;
  const shared = {
    siteName: business.shortName,
    url: path,
    title: fullTitle,
    description,
    images: [{ url: socialImage, alt: imageAlt || title }],
  };
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: publishedTime
      ? { ...shared, type: "article", publishedTime }
      : { ...shared, type: "website" },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [socialImage],
    },
  };
}
