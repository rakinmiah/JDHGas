import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileActionBarRated } from "@/components/layout/MobileActionBarRated";
import { SiteJsonLd } from "@/components/seo/SiteJsonLd";
import { Analytics } from "@/components/analytics/Analytics";
import { Clarity } from "@/components/analytics/Clarity";
import { CookieBanner } from "@/components/analytics/CookieBanner";

// Self-hosted variable fonts (see src/fonts/). next/font/google downloads
// from fonts.gstatic.com at build time, and Google rotating font versions
// against a stale build cache 404'd and failed the Vercel build. Local files
// remove the network dependency entirely.
const display = localFont({
  src: "../fonts/manrope-latin.woff2",
  variable: "--font-display-src",
  weight: "600 800",
  display: "swap",
});

const body = localFont({
  src: "../fonts/inter-latin.woff2",
  variable: "--font-body-src",
  weight: "400 600",
  display: "swap",
});

const SITE_URL = "https://www.jdhgas.co.uk";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Gas & Heating Engineers in Burgess Hill & Mid Sussex | JDH Gas",
  description:
    "Heating and hot water experts in Burgess Hill, Haywards Heath, Hassocks and Mid Sussex. Gas Safe registered boiler servicing, repairs and landlord certificates.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "JDH Gas Services",
    title: "Gas & Heating Engineers in Burgess Hill & Mid Sussex | JDH Gas",
    description:
      "Gas Safe registered heating and hot water experts. Boiler servicing, repairs and landlord gas safety certificates across Burgess Hill and Mid Sussex.",
    url: SITE_URL,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gas & Heating Engineers in Burgess Hill & Mid Sussex | JDH Gas",
    description:
      "Gas Safe registered heating and hot water experts. Boiler servicing, repairs and landlord gas safety certificates across Burgess Hill and Mid Sussex.",
  },
  // Google Search Console verification — set GOOGLE_SITE_VERIFICATION to the
  // token from GSC's "HTML tag" method to verify ownership (no-op until set).
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-GB"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-surface text-text">
        <Analytics />
        <Clarity />
        <SiteJsonLd />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-(--z-skip) focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-inverse"
        >
          Skip to content
        </a>
        <div className="sticky top-0 z-(--z-sticky)">
          <SiteHeader />
        </div>
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <MobileActionBarRated />
        <CookieBanner />
      </body>
    </html>
  );
}
