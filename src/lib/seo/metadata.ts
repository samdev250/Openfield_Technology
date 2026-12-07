import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/lib/brand";
import { getSiteUrl } from "@/lib/env";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: PageMetadataInput): Metadata {
  const baseUrl = getSiteUrl().replace(/\/$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${baseUrl}${normalizedPath === "/" ? "" : normalizedPath}`;

  return {
    title,
    description,
    keywords: [
      "Open Field Technologies",
      "Open Field",
      "Rwanda technology company",
      "Software Engineering",
      "Artificial Intelligence",
      "Digital Transformation",
      ...keywords,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      siteName: BRAND_CONFIG.companyName,
      title,
      description,
      url: canonicalUrl,
      locale: "en_RW",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
