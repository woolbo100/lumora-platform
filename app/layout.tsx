import type { Metadata } from "next";
import Script from "next/script";

import NewHeader from "@/components/shared/NewHeader";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { PageBackground } from "@/components/shared/PageBackground";
import KakaoInit from "@/components/shared/KakaoInit";
import { AnalyticsPageTracker } from "@/components/shared/AnalyticsPageTracker";
import { ConditionalAdSense } from "@/components/shared/ConditionalAdSense";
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
            (function(){
              var sensitivePath = /\\/(result|reading|loading|start|select|test)$/i;
              var sensitiveKeys = ['name','mybirthdate','partnerbirthdate','birthdate','birth','birthtime','dream_text','emotion_text','id','type','egen','teto','cards','email','phone'];
              function safeUrl(raw) {
                try {
                  var u = new URL(raw, window.location.origin);
                  if (sensitivePath.test(u.pathname) && u.search) return u.origin + u.pathname;
                  var hasSensitive = false;
                  u.searchParams.forEach(function(_, k){
                    if (sensitiveKeys.indexOf(k.toLowerCase()) !== -1) hasSensitive = true;
                  });
                  return hasSensitive ? (u.origin + u.pathname) : u.toString();
                } catch (e) {
                  return window.location.origin + window.location.pathname;
                }
              }
              var safeLocation = safeUrl(window.location.href);
              var safeReferrer = document.referrer ? safeUrl(document.referrer) : '';
              gtag('js', new Date());
              gtag('config', 'G-PV553EDK9W', {
                send_page_view: false,
                page_location: safeLocation,
                page_referrer: safeReferrer
              });
            })();
          `}
        </Script>
      </head>
      <body
        className="min-h-full bg-transparent text-[var(--foreground)] antialiased"
        suppressHydrationWarning
      >
        <JsonLd data={buildBrandGraphJsonLd()} />
        <KakaoInit />
        <AnalyticsPageTracker />
        <ConditionalAdSense />
        <PageBackground />
        <NewHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
