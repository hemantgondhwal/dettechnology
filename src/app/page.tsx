import React from "react";
import { HomePageClient } from "@/components/HomePageClient";
import { FAQ_ITEMS } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

export default function HomePage() {
  const verifiedSameAs = Object.values(siteConfig.socials).filter(Boolean);

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.brandName,
    url: siteConfig.url,
    description: siteConfig.seo.description,
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    ...(siteConfig.contact.isPlaceholderEmail
      ? {}
      : { email: siteConfig.contact.emailDisplay }),
    ...(siteConfig.contact.isPlaceholderPhone
      ? {}
      : { telephone: siteConfig.contact.phoneDisplay }),
    ...(siteConfig.contact.isPlaceholderAddress
      ? {}
      : {
          address: {
            "@type": "PostalAddress",
            streetAddress:
              "HNo. 99, Rajendra Park, Sector 105, Near Uphaar Restaurant and Sweets, Khasra No. 11080 5579 28 5581 31",
            addressLocality: "Gurugram",
            addressRegion: "Haryana",
            postalCode: "122006",
            addressCountry: "IN",
          },
        }),
    ...(verifiedSameAs.length > 0 ? { sameAs: verifiedSameAs } : {}),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
      <HomePageClient />
    </>
  );
}
