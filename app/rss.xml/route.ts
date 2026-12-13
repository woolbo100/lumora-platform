import { getBlogExcerpt, listIndexableBlogPosts } from "@/lib/blog-posts";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

export const revalidate = 3600;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const posts = await listIndexableBlogPosts();
  const nowRfc = new Date().toUTCString();

  const itemsXml = posts
    .map((post) => {
      const link = `${SITE_URL}/blog/${encodeURIComponent(post.slug)}`;
      const modDate = post.updatedAt ?? post.publishedAt;
      const pubDate = modDate ? new Date(modDate).toUTCString() : nowRfc;
      const description =
        post.metaDescription?.trim() ||
        post.summary?.trim() ||
        getBlogExcerpt(post.content);

      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <description>${escapeXml(description)}</description>`,
        `      <category>${escapeXml(post.category)}</category>`,
        `      <pubDate>${pubDate}</pubDate>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(`${SITE_NAME} 공식 칼럼`)}</title>`,
    `    <link>${SITE_URL}/blog</link>`,
    `    <description>${escapeXml("연애 심리, 애착 유형, 재회 흐름, 자존감과 매력 에너지를 풀어내는 루모라 공식 칼럼 피드입니다.")}</description>`,
    "    <language>ko</language>",
    `    <lastBuildDate>${nowRfc}</lastBuildDate>`,
    `    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />`,
    itemsXml,
    "  </channel>",
    "</rss>",
  ]
    .filter(Boolean)
    .join("\n");

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=600",
    },
  });
}
