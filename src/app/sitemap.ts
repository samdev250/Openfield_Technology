import type { MetadataRoute } from "next";
import { BUSINESS_DIVISIONS } from "@/data/divisions";
import { getSiteUrl } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl().replace(/\/$/, "");

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/solutions",
    "/industries",
    "/innovation",
    "/projects",
    "/careers",
    "/insights",
    "/contact",
    "/privacy-policy",
    "/terms-of-service",
    "/cookie-policy",
  ];

  const divisionRoutes = BUSINESS_DIVISIONS.map(
    (division) => `/services/${division.slug}`
  );

  return [...staticRoutes, ...divisionRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/services") ? 0.9 : 0.8,
  }));
}
