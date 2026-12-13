import type { Metadata } from "next";

export const SITE_URL = "https://www.lumoracode.kr";
export const SITE_NAME = "LUMORA";
export const DEFAULT_OG_IMAGE = "/images/main/main-background.png";

export const NOINDEX_METADATA: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export function createPublicPageMetadata(params: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const imageUrl = params.image || DEFAULT_OG_IMAGE;
  return {
    title: params.title,
    description: params.description,
    alternates: {
      canonical: params.path,
    },
    openGraph: {
      title: params.title,
      description: params.description,
      url: `${SITE_URL}${params.path === "/" ? "" : params.path}`,
      siteName: SITE_NAME,
      type: "website",
      locale: "ko_KR",
      images: [
        {
          url: imageUrl,
          alt: params.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: params.title,
      description: params.description,
      images: [imageUrl],
    },
  };
}
