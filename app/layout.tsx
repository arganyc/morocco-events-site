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
    images: [{ url: "/og-default.png", width: 1200, height: 630, alt: business.shortName }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-default.png"],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "Mcz8Gi6Fg3PTkeo3TRHNxare4XMs3n9fsJQV1WcPRrU",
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
