import type { Metadata } from "next";
import Script from "next/script";

import NewHeader from "@/components/shared/NewHeader";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { PageBackground } from "@/components/shared/PageBackground";
import KakaoInit from "@/components/shared/KakaoInit";
import JsonLd from "@/components/seo/JsonLd";
import { buildBrandGraphJsonLd } from "@/lib/jsonld";

import "./globals.css";

import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";

const naverVerification =
  process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION?.trim() ||
  "90c5e49804ab90e2b00f7c951709cc49cdf0997b";
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim();
const verificationOther: Record<string, string> = {};
if (naverVerification) verificationOther["naver-site-verification"] = naverVerification;
if (bingVerification) verificationOther["msvalidate.01"] = bingVerification;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...(Object.keys(verificationOther).length > 0
    ? { verification: { other: verificationOther } }
    : {}),
  alternates: {
    types: {
      "application/rss+xml": `${SITE_URL}/rss.xml`,
    },
  },
  title: "LUMORA | 마음 코드 해석 플랫폼",
  description:
    "타로리딩, 애착유형 분석, 관계 흐름 해석과 감정 해석을 통해 내 마음의 패턴을 읽어주는 루모라 플랫폼입니다.",
  openGraph: {
    title: "LUMORA | 마음 코드 해석 플랫폼",
    description:
      "타로리딩, 애착유형 분석, 관계 흐름 해석과 감정 해석을 통해 내 마음의 패턴을 읽어주는 루모라 플랫폼입니다.",
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1456,
        height: 816,
        alt: "LUMORA | 마음 코드 해석 플랫폼",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LUMORA | 마음 코드 해석 플랫폼",
    description:
      "타로리딩, 애착유형 분석, 관계 흐름 해석과 감정 해석을 통해 내 마음의 패턴을 읽어주는 루모라 플랫폼입니다.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full scroll-smooth" suppressHydrationWarning>
      <head>
        <meta
          name="google-site-verification"
          content="Cyw4aUDav7WKHtcNDrnjhHmuRF_v2HKk0pi0p81SRh4"
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-PV553EDK9W"
          strategy="afterInteractive"
        />
        <Script id="ga-script" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-PV553EDK9W');
          `}
        </Script>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6109659306037375"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body
        className="min-h-full bg-transparent text-[var(--foreground)] antialiased"
        suppressHydrationWarning
      >
        <JsonLd data={buildBrandGraphJsonLd()} />
        <KakaoInit />
        <PageBackground />
        <NewHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
