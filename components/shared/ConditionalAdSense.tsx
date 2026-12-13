"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

import { isSensitiveUrl } from "@/lib/analytics";

const ADSENSE_SCRIPT_ID = "lumora-adsense-script";
const ADSENSE_SRC =
  "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6109659306037375";

const SENSITIVE_ROUTE_PATTERN = /\/(result|reading|loading|start|select|test)$|^\/admin/i;

/**
 * 민감한 개인 입력값(이름·생년월일·꿈/감정 원문 등)이 포함될 수 있는
 * 테스트 진행·결과 페이지에서는 AdSense 외부 스크립트를 로드하지 않습니다.
 * 공개 페이지(홈·블로그 등)에서만 안전하게 로드합니다.
 */
export function ConditionalAdSense() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined" || !pathname) return;
    if (SENSITIVE_ROUTE_PATTERN.test(pathname)) return;
    if (isSensitiveUrl(window.location.href)) return;
    if (document.getElementById(ADSENSE_SCRIPT_ID)) return;

    const script = document.createElement("script");
    script.id = ADSENSE_SCRIPT_ID;
    script.async = true;
    script.src = ADSENSE_SRC;
    script.crossOrigin = "anonymous";
    document.head.appendChild(script);
  }, [pathname]);

  return null;
}
