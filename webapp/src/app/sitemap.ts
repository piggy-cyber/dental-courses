import type { MetadataRoute } from "next";
const origin = "https://fourthcanal.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/queue/about", "/queue/instructions", "/queue/privacy", "/queue/terms", "/visilearn/privacy", "/gecko360", "/gecko360/privacy", "/gecko360/terms"].map((path) => ({
    url: `${origin}${path}`,
    lastModified: new Date(path.startsWith("/gecko360") ? "2026-12-15" : path === "/visilearn/privacy" ? "2026-08-19" : "2026-09-01"),
    changeFrequency: "yearly" as const,
    priority: path === "/" ? 1 : path === "/gecko360" ? 0.8 : path.startsWith("/gecko360/") ? 0.4 : 0.3,
  }));
}
