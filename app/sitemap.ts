import type { MetadataRoute } from "next";

import { listBlogPosts } from "@/lib/blog-posts";
import { SITE_URL } from "@/lib/seo";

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
  const lastModified = new Date();

  const staticRoutes = staticPublicRoutes.map(
    ({ path, changeFrequency, priority }) => ({
      url: new URL(path, SITE_URL).toString(),
      lastModified,
      changeFrequency,
      priority,
    }),
  );

  const publishedPosts = await listBlogPosts();
  const seenUrls = new Set(staticRoutes.map((item) => item.url));

  const blogRoutes: MetadataRoute.Sitemap = [];
  for (const post of publishedPosts) {
    const url = new URL(`/blog/${post.slug}`, SITE_URL).toString();
    if (seenUrls.has(url)) continue;
    seenUrls.add(url);
    blogRoutes.push({
      url,
      lastModified: new Date(post.updatedAt ?? post.publishedAt),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return [...staticRoutes, ...blogRoutes];
}
