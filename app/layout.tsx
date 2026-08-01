import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { business } from "@/content/business";
import OrganizationSchema from "@/components/schema/OrganizationSchema";

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: {
    default: `${business.shortName} | ${business.tagline}`,
    template: `%s | ${business.shortName}`,
  },
  description:
    "Morocco Events is a Morocco-based destination management company designing and operating meetings, incentives, conferences, retreats, weddings, and tailor-made journeys for international clients.",
  openGraph: {
    type: "website",
    siteName: business.shortName,
    url: business.siteUrl,
    title: business.tagline,
    description:
      "One experienced local partner for program design, venues, accommodation, transportation, production, activities, guest services, and on-site delivery throughout Morocco.",
  },
  twitter: {
    card: "summary_large_image",
    title: business.tagline,
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-sand text-ink font-body antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <OrganizationSchema />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
