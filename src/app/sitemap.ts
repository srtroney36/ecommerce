import type { MetadataRoute } from "next";
import { RESOURCE_GUIDES, SITE_URL, SOLUTIONS_LIST } from "@/data/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/solutions`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/how-it-works`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/pricing`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/resources`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/faq`, changeFrequency: "monthly", priority: 0.8 },
    // Company pages
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/team`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/contact`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/registration`, changeFrequency: "yearly", priority: 0.5 },
    // Legal & Policies
    { url: `${SITE_URL}/terms`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/payment-policy`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/licensing`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/cookie-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/security`, changeFrequency: "yearly", priority: 0.5 },
  ];

  const solutionRoutes: MetadataRoute.Sitemap = SOLUTIONS_LIST.map((s) => ({
    url: `${SITE_URL}/solutions/${s.slug}`,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const resourceRoutes: MetadataRoute.Sitemap = RESOURCE_GUIDES.map((g) => ({
    url: `${SITE_URL}/resources/${g.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...solutionRoutes, ...resourceRoutes];
}
