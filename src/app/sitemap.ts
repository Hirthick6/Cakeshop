import { siteConfig } from "@/lib/config";
import { getAllSlugs } from "@/lib/cakes";
import { OCCASIONS, DESIGNS, FLAVOURS } from "@/lib/categories";
import { blogPosts } from "@/lib/content";

export default function sitemap() {
  const base = siteConfig.url;
  const cakeSlugs = getAllSlugs();

  const staticPages = [
    "",
    "/about",
    "/cakes",
    "/occasion",
    "/design",
    "/flavour",
    "/custom-cakes",
    "/faq",
    "/testimonials",
    "/blog",
    "/contact",
  ];

  const routes = [
    ...staticPages.map((path) => ({
      url: `${base}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...OCCASIONS.map((o) => ({
      url: `${base}/occasion/${o.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...DESIGNS.map((d) => ({
      url: `${base}/design/${d.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...FLAVOURS.map((f) => ({
      url: `${base}/flavour/${f.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...cakeSlugs.map((slug) => ({
      url: `${base}/cakes/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...blogPosts.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];

  return routes;
}
