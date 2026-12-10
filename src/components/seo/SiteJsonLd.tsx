import { SITE } from "@/lib/site";
import { getGoogleReviews } from "@/lib/google-reviews";
import { LOCAL_TOWNS } from "@/lib/local-pages";
import { HOME_SERVICES } from "@/lib/home-services";
import { TRUSTPILOT } from "@/lib/reviews";

export async function SiteJsonLd() {
  const { rating, count } = await getGoogleReviews();
  const business = {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "@id": `${SITE.url}/#business`,
    name: SITE.name,
    image: `${SITE.url}/images/jamie-van-wide.jpg`,
    logo: `${SITE.url}/shield-logo.png`,
    url: `${SITE.url}/`,
    telephone: SITE.phoneHref.replace("tel:", ""),
    email: SITE.email,
    priceRange: "££",
    // Every town with a live page, plus home and the wider area, so AI
    // answers and Google read the same coverage the site shows (30 Nov 2026).
    areaServed: [
      ...["Burgess Hill", ...LOCAL_TOWNS.map((t) => t.name)].map((name) => ({ "@type": "City", name })),
      { "@type": "AdministrativeArea", name: "Mid Sussex" },
    ],
    // What we do, without prices (Jamie quotes on enquiry).
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Gas and heating services",
      itemListElement: HOME_SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, description: s.line, url: `${SITE.url}${s.href}` },
      })),
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Burgess Hill",
      addressRegion: "West Sussex",
      postalCode: "RH15",
      addressCountry: "GB",
    },
    geo: { "@type": "GeoCoordinates", latitude: 50.957, longitude: -0.131 },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "08:00",
        closes: "14:00",
      },
    ],
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Gas Safe Register",
      identifier: SITE.gasSafe,
    },
    founder: {
      "@type": "Person",
      name: SITE.engineer,
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Gas Safe Register",
        identifier: SITE.gasSafe,
      },
    },
    sameAs: [SITE.instagram, SITE.facebook, TRUSTPILOT.url, SITE.checkatrade],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: rating,
      reviewCount: count,
      bestRating: "5",
      worstRating: "1",
    },
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: `${SITE.url}/`,
    name: SITE.name,
    publisher: { "@id": `${SITE.url}/#business` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}
