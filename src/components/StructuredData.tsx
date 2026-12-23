import { SITE } from "@/lib/metadata";

export function MortgageBrokerSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: `${SITE.url}/`,
        name: SITE.name,
        description: SITE.description,
        inLanguage: "en-GB",
        publisher: {
          "@id": `${SITE.url}/#business`,
        },
      },
      {
        "@type": ["FinancialService", "LocalBusiness"],
        "@id": `${SITE.url}/#business`,
        name: SITE.name,
        description: SITE.description,
        url: `${SITE.url}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE.url}/icon-512.png`,
          width: 512,
          height: 512,
        },
        image: `${SITE.url}/og-home.jpg`,
        telephone: SITE.phone,
        email: SITE.email,
        priceRange: "££",
        founder: {
          "@type": "Person",
          name: SITE.author,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "139 Westbrook Avenue",
          addressLocality: "Margate",
          addressRegion: "Kent",
          postalCode: "CT9 5HH",
          addressCountry: "GB",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 51.38287039214657,
          longitude: 1.3526967270847061,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
            ],
            opens: "09:00",
            closes: "17:00",
          },
        ],
        areaServed: [
          { "@type": "City", name: "Margate" },
          { "@type": "City", name: "Broadstairs" },
          { "@type": "City", name: "Ramsgate" },
          { "@type": "City", name: "Cliftonville" },
          { "@type": "City", name: "Birchington" },
          { "@type": "AdministrativeArea", name: "Thanet" },
          { "@type": "AdministrativeArea", name: "Kent" },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "5.0",
          reviewCount: "106",
          bestRating: "5",
          worstRating: "1",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FAQSchema({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbSchema({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? `${SITE.url}/` : `${SITE.url}${item.path}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BlogPostingSchema({
  title,
  description,
  slug,
  author,
  image,
  publishedAt,
  updatedAt,
}: {
  title: string;
  description: string;
  slug: string;
  author: string;
  image?: string | null;
  publishedAt: Date;
  updatedAt: Date;
}) {
  const imageUrl = image
    ? image.startsWith("http")
      ? image
      : `${SITE.url}${image.startsWith("/") ? image : `/${image}`}`
    : `${SITE.url}/og-default.jpg`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    image: imageUrl,
    url: `${SITE.url}/${slug}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE.url}/${slug}`,
    },
    datePublished: publishedAt.toISOString(),
    dateModified: updatedAt.toISOString(),
    author: {
      "@type": "Person",
      name: author || SITE.author,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE.url}/#business`,
      name: SITE.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE.url}/icon-512.png`,
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
