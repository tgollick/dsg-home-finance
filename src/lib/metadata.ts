import type { Metadata } from "next";

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.dsgmortgages.com";

export const SITE = {
  name: "DSG Home Finance",
  url: rawSiteUrl.replace(/\/+$/, ""),
  description:
    "Independent mortgage broker in Margate serving Thanet and Kent. 5-star rated, 20+ years' experience, whole-of-market access.",
  author: "David Gollick",
  email: "david@dsgmortgages.com",
  phone: "+44-1843-292935",
  twitter: "@dsg_home_finance",
};

type PageMeta = {
  title: string;
  description?: string;
  image?: string;
  path?: string;
  noIndex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  keywords?: string[];
};

export const buildMetadata = ({
  title,
  description = SITE.description,
  image = "/og-default.jpg",
  path = "/",
  noIndex = false,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  keywords,
}: PageMeta): Metadata => {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url =
    normalizedPath === "/" ? `${SITE.url}/` : `${SITE.url}${normalizedPath}`;

  return {
    metadataBase: new URL(SITE.url),
    title,
    description,
    keywords,
    authors: [{ name: SITE.author }],
    creator: SITE.author,
    publisher: SITE.name,
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
      locale: "en_GB",
      type,
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime,
            authors: authors ?? [SITE.author],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      creator: SITE.twitter,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    alternates: {
      canonical: url,
    },
  };
};
