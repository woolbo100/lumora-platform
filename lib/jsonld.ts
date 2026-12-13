import { getBlogExcerpt } from "@/lib/blog-utils";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";
import type { BlogPost } from "@/types/blog";

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

function toAbsoluteUrl(pathOrUrl: string): string {
  if (!pathOrUrl) return `${SITE_URL}${DEFAULT_OG_IMAGE}`;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}

export function buildBrandGraphJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: SITE_NAME,
        alternateName: "루모라",
        url: SITE_URL,
        description:
          "타로리딩, 애착유형 분석, 관계 흐름 해석과 감정 해석을 통해 내 마음의 패턴을 읽어주는 루모라 플랫폼입니다.",
        logo: {
          "@type": "ImageObject",
          url: toAbsoluteUrl(DEFAULT_OG_IMAGE),
        },
        email: "buzasun@naver.com",
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: "ko-KR",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(
  items: ReadonlyArray<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

export function buildBlogPostingJsonLd(post: BlogPost) {
  const url = `${SITE_URL}/blog/${encodeURIComponent(post.slug)}`;
  const description =
    post.metaDescription?.trim() ||
    post.summary?.trim() ||
    getBlogExcerpt(post.content);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description,
    image: [toAbsoluteUrl(post.imageUrl || DEFAULT_OG_IMAGE)],
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    inLanguage: "ko-KR",
    ...(post.tags && post.tags.length > 0 ? { keywords: post.tags } : {}),
    ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
    ...(post.updatedAt || post.publishedAt
      ? { dateModified: post.updatedAt || post.publishedAt }
      : {}),
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

export function buildFreeWebAppJsonLd(params: {
  name: string;
  description: string;
  path: string;
}) {
  const url = toAbsoluteUrl(params.path);
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${url}#webapp`,
    name: params.name,
    description: params.description,
    url,
    applicationCategory: "LifestyleApplication",
    operatingSystem: "All",
    inLanguage: "ko-KR",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "KRW",
    },
    provider: { "@id": ORG_ID },
  };
}

export function buildCollectionPageJsonLd(params: {
  name: string;
  description: string;
  path: string;
}) {
  const url = toAbsoluteUrl(params.path);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#collection`,
    name: params.name,
    description: params.description,
    url,
    inLanguage: "ko-KR",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
  };
}
