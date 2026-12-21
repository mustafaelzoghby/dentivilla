import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";
import { TREATMENTS } from "@/lib/clinic-data";
import { BLOG_POSTS } from "@/lib/blog-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/treatments",
    "/about",
    "/cases",
    "/blogs",
    "/contact",
    "/booking",
    "/booking/status",
    "/privacy",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1 : route === "/booking" ? 0.9 : 0.75,
  }));

  const treatmentRoutes = TREATMENTS.map((t) => ({
    url: `${SITE_URL}/treatments/${t.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blogRoutes = BLOG_POSTS.map((p) => ({
    url: `${SITE_URL}/blogs/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [...staticRoutes, ...treatmentRoutes, ...blogRoutes];
}
