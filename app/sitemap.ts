import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.mindiii.com";
  const lastModDate = new Date("2025-01-01");

  const pages = [
    "",
    "/services",
    "/industries",
    "/portfolio",
    "/career",
    "/about-us",
    "/blog",
    "/contact-us",
  ];

  return pages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: lastModDate,
    changeFrequency: "monthly",
    priority: page === "" ? 1 : 0.8,
  }));
}
