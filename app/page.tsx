import HomeContent from "./home-content";
import {
  GOOGLE_BUSINESS_PROFILE_URL,
  GOOGLE_MAPS_URL,
  INTERNATIONAL_PHONE,
  SITE_NAME,
  SITE_URL,
} from "./site-config";

const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["EducationalOrganization", "LocalBusiness"],
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: "Rishi Classes Daman",
      description:
        "Tuition classes in Amaliya, Dabhel, Daman for Classes 1st to 10th in English and Hindi medium, offering Mathematics and Science special guidance, weekly Saturday tests, and 7 days of free classes.",
      url: SITE_URL,
      logo: `${SITE_URL}/rishi-classes-daman-emblem.webp`,
      image: `${SITE_URL}/rishi-classes-daman-logo.webp`,
      telephone: INTERNATIONAL_PHONE,
      address: {
        "@type": "PostalAddress",
        streetAddress: "2nd Floor, Sagar B Building, Amaliya, Dabhel",
        addressLocality: "Dabhel, Daman",
        addressRegion: "Dadra and Nagar Haveli and Daman and Diu",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "City", name: "Daman" },
        { "@type": "Place", name: "Dabhel" },
        { "@type": "Place", name: "Amaliya" },
      ],
      hasMap: GOOGLE_MAPS_URL,
      ...(GOOGLE_BUSINESS_PROFILE_URL !== GOOGLE_MAPS_URL
        ? { sameAs: [GOOGLE_BUSINESS_PROFILE_URL] }
        : {}),
      knowsLanguage: ["en", "hi"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Rishi Classes Daman",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeStructuredData),
        }}
      />
      <HomeContent />
    </>
  );
}
