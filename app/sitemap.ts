import { ROUTES } from "@/utils/constants";
import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.mindiii.com";
  const lastModDate = new Date("2026-01-01");

  const allRoutes = Object.values(ROUTES);

  return allRoutes.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: lastModDate,
    changeFrequency: "monthly",
    priority: page === "" ? 1 : 0.8,
  }));
}
