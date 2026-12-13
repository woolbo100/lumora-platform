import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogPostDetail } from "@/components/blog/BlogPostDetail";
import {
  getBlogExcerpt,
  getBlogPostBySlug,
  listBlogPosts,
  listRelatedBlogPosts,
} from "@/lib/blog-posts";
import { getRecommendedLeadMagnetSlug } from "@/lib/lead-magnet-recommend";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { buildBlogPostingJsonLd, buildBreadcrumbJsonLd } from "@/lib/jsonld";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ error?: string | string[]; message?: string | string[] }>;
};

export async function generateStaticParams() {
  const posts = await listBlogPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export const dynamicParams = true;

export async function generateMetadata(
  { params }: Omit<BlogPostPageProps, "searchParams">,
): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found | LUMORA",
      description: "The requested blog post could not be found.",
    };
  }

  const description =
    post.metaDescription?.trim() || post.summary?.trim() || getBlogExcerpt(post.content);
  const ogImage = post.imageUrl?.trim() || DEFAULT_OG_IMAGE;

  return {
    title: `${post.title} | LUMORA`,
    description,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    ...(post.seoIndexable === false
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
    openGraph: {
      title: `${post.title} | LUMORA`,
      description,
      type: "article",
      siteName: SITE_NAME,
      locale: "ko_KR",
      url: `${SITE_URL}/blog/${post.slug}`,
      images: [
        {
          url: ogImage,
          alt: post.imageAltText?.trim() || post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | LUMORA`,
      description,
      images: [ogImage],
    },
  };
}

export default async function BlogPostPage({
  params,
  searchParams,
}: BlogPostPageProps) {
  const { slug } = await params;
  const query = await searchParams;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // leadMagnetSlug가 지정되지 않은 경우 추천 엔진을 작동시켜 자동 연결
  if (!post.leadMagnetSlug) {
    post.leadMagnetSlug = getRecommendedLeadMagnetSlug(post);
  }

  const relatedPosts = await listRelatedBlogPosts(post.category, post.slug);
  const error = Array.isArray(query.error) ? query.error[0] : query.error;
  const message = Array.isArray(query.message)
    ? query.message[0]
    : query.message;

  return (
    <>
      {post.seoIndexable !== false && (
        <>
          <JsonLd data={buildBlogPostingJsonLd(post)} />
          <JsonLd
            data={buildBreadcrumbJsonLd([
              { name: "홈", path: "/" },
              { name: "블로그", path: "/blog" },
              { name: post.title, path: `/blog/${post.slug}` },
            ])}
          />
        </>
      )}
      <BlogPostDetail
        post={post}
        relatedPosts={relatedPosts}
        error={error === "delete-failed" ? "Delete failed." : undefined}
        message={error === "delete-failed" ? message : undefined}
      />
    </>
  );
}
