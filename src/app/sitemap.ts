import type { MetadataRoute } from "next";
import { KNOWLEDGE_ARTICLES } from "@/data/knowledge";
import { ASTROLOGY_SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/lineage",
    "/services",
    "/remedies",
    "/vip-international",
    "/knowledge-centre",
    "/book",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
    "/consultation-policy",
    "/disclaimer",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_CONFIG.siteUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/book" ? 0.9 : 0.8,
  }));

  const serviceEntries: MetadataRoute.Sitemap = ASTROLOGY_SERVICES.map((service) => ({
    url: `${SITE_CONFIG.siteUrl}/services/${service.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const articleEntries: MetadataRoute.Sitemap = KNOWLEDGE_ARTICLES.map((article) => ({
    url: `${SITE_CONFIG.siteUrl}/knowledge-centre/${article.slug}`,
    lastModified: article.publishedDate,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...serviceEntries, ...articleEntries];
}
