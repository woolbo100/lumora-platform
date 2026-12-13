import type { MetadataRoute } from "next";

import { listIndexableBlogPosts } from "@/lib/blog-posts";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 3600;

const staticPublicRoutes: ReadonlyArray<{
  path: string;
  changeFrequency: NonNullable<
    MetadataRoute.Sitemap[number]["changeFrequency"]
  >;
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.9 },
  { path: "/freebies", changeFrequency: "weekly", priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.6 },
  { path: "/tarot", changeFrequency: "monthly", priority: 0.8 },
  { path: "/attachment-code", changeFrequency: "monthly", priority: 0.8 },
  { path: "/relationship-pattern", changeFrequency: "monthly", priority: 0.8 },
  { path: "/reunion-test", changeFrequency: "monthly", priority: 0.8 },
  { path: "/attraction-code", changeFrequency: "monthly", priority: 0.8 },
  { path: "/aura-code", changeFrequency: "monthly", priority: 0.8 },
  { path: "/egen-vs-teto", changeFrequency: "monthly", priority: 0.8 },
  { path: "/love-code", changeFrequency: "monthly", priority: 0.8 },
  { path: "/dream", changeFrequency: "monthly", priority: 0.8 },
  { path: "/emotion", changeFrequency: "monthly", priority: 0.8 },
  { path: "/saju", changeFrequency: "monthly", priority: 0.8 },
  { path: "/naming", changeFrequency: "monthly", priority: 0.8 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = staticPublicRoutes.map(
    ({ path, changeFrequency, priority }) => ({
      url: new URL(path, SITE_URL).toString(),
      changeFrequency,
      priority,
    }),
  );

  const publishedPosts = await listIndexableBlogPosts();
  const seenUrls = new Set(staticRoutes.map((item) => item.url));

  const blogRoutes: MetadataRoute.Sitemap = [];
  for (const post of publishedPosts) {
    const url = new URL(`/blog/${encodeURIComponent(post.slug)}`, SITE_URL).toString();
    if (seenUrls.has(url)) continue;
    seenUrls.add(url);
    const modDate = post.updatedAt ?? post.publishedAt;
    blogRoutes.push({
      url,
      ...(modDate ? { lastModified: new Date(modDate) } : {}),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return [...staticRoutes, ...blogRoutes];
}
