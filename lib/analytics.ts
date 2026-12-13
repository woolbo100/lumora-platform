"use client";

export const GA_MEASUREMENT_ID = "G-PV553EDK9W";

export type LumoraAnalyticsEventName =
  | "test_start"
  | "test_complete"
  | "baekdohwa_cta_impression"
  | "baekdohwa_cta_click"
  | "lead_magnet_submit"
  | "lead_magnet_download"
  | "lead_magnet_baekdohwa_click";

/**
 * 외부 분석 도구에 전달할 수 있는 비개인 식별 파라미터만 명시적으로 허용합니다.
 * 이름, 이메일, 생년월일, 꿈/감정 원문, 개인 결과 ID 등은 구조적으로 차단됩니다.
 */
export type SafeAnalyticsParams = {
  test_key?: string;
  post_slug?: string;
  product_key?: string;
  campaign?: string;
  placement?: string;
  utm_medium?: "test_result" | "blog";
  utm_campaign?: string;
  utm_content?: string;
  lead_magnet_slug?: string;
  tarot_category?: string;
};

const SENSITIVE_QUERY_KEYS = new Set([
  "name",
  "mybirthdate",
  "partnerbirthdate",
  "birthdate",
  "birth",
  "birthtime",
  "dream_text",
  "emotion_text",
  "id",
  "type",
  "egen",
  "teto",
  "cards",
  "email",
  "phone",
]);

const SENSITIVE_PATH_SEGMENTS = ["/result", "/reading", "/loading", "/start", "/select", "/test"];

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function isSensitiveUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl, "https://www.lumoracode.kr");
    const lowerPath = parsed.pathname.toLowerCase();
    if (SENSITIVE_PATH_SEGMENTS.some((segment) => lowerPath.endsWith(segment))) {
      return parsed.search.length > 0;
    }

    for (const key of parsed.searchParams.keys()) {
      if (SENSITIVE_QUERY_KEYS.has(key.toLowerCase())) {
        return true;
      }
    }

    return false;
  } catch {
    return true;
  }
}

/**
 * 민감 파라미터가 포함될 수 있는 URL에서 쿼리 스트링을 제거하고
 * 안전한 공개 경로(origin + pathname)만 반환합니다.
 */
export function sanitizeUrlForExternal(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl, "https://www.lumoracode.kr");
    if (isSensitiveUrl(parsed.toString())) {
      return `${parsed.origin}${parsed.pathname}`;
    }

    // 허용된 공개 블로그 카테고리 쿼리 등 비민감 파라미터만 유지
    const safeParams = new URLSearchParams();
    parsed.searchParams.forEach((value, key) => {
      if (!SENSITIVE_QUERY_KEYS.has(key.toLowerCase())) {
        safeParams.set(key, value);
      }
    });
    const qs = safeParams.toString();
    return `${parsed.origin}${parsed.pathname}${qs ? `?${qs}` : ""}`;
  } catch {
    return "https://www.lumoracode.kr/";
  }
}

export function getSafePageLocation(): string {
  if (typeof window === "undefined") {
    return "https://www.lumoracode.kr/";
  }
  return sanitizeUrlForExternal(window.location.href);
}

export function getSafePageReferrer(): string {
  if (typeof document === "undefined" || !document.referrer) {
    return "";
  }
  try {
    const ref = new URL(document.referrer);
    if (
      ref.hostname === "www.lumoracode.kr" ||
      ref.hostname === "lumoracode.kr" ||
      (typeof window !== "undefined" && ref.origin === window.location.origin)
    ) {
      return sanitizeUrlForExternal(ref.toString());
    }
    return `${ref.origin}${ref.pathname}`;
  } catch {
    return "";
  }
}

/**
 * sessionStorage 기반 이벤트 중복 방지 키 체크
 * (예: 결과페이지 단순 새로고침 시 test_complete 중복 집계 방지)
 */
export function markEventOnceInSession(dedupeKey: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    const storageKey = `lumora_ga_once:${dedupeKey}`;
    if (window.sessionStorage.getItem(storageKey) === "1") {
      return false;
    }
    window.sessionStorage.setItem(storageKey, "1");
    return true;
  } catch {
    return true;
  }
}

/**
 * 테스트 시작 시점에 완료 중복 방지 플래그를 초기화하여
 * 사용자가 실제로 테스트를 다시 진행한 경우에만 신규 test_complete로 집계합니다.
 */
export function resetEventDedupe(dedupeKey: string): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(`lumora_ga_once:${dedupeKey}`);
  } catch {
    // ignore storage errors
  }
}

export function resetTestCompleteDedupe(testKey: string): void {
  resetEventDedupe(`test_complete:${testKey}`);
}

export function trackPageView(pathname: string): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }
  try {
    const safeLocation = getSafePageLocation();
    const safeReferrer = getSafePageReferrer();
    window.gtag("set", {
      page_location: safeLocation,
      page_referrer: safeReferrer,
    });
    window.gtag("event", "page_view", {
      page_location: safeLocation,
      page_path: pathname,
      page_referrer: safeReferrer,
    });
  } catch {
    // 분석 전송 실패가 사용자 흐름을 방해하지 않도록 무시
  }
}

export function trackLumoraEvent(
  eventName: LumoraAnalyticsEventName,
  params: SafeAnalyticsParams = {},
  options?: { dedupeKey?: string },
): void {
  if (typeof window === "undefined") {
    return;
  }
  if (options?.dedupeKey && !markEventOnceInSession(options.dedupeKey)) {
    return;
  }
  if (typeof window.gtag !== "function") {
    return;
  }

  try {
    const cleaned: Record<string, string> = {
      page_location: getSafePageLocation(),
    };
    (Object.keys(params) as Array<keyof SafeAnalyticsParams>).forEach((key) => {
      const value = params[key];
      if (typeof value === "string" && value.trim().length > 0) {
        cleaned[key] = value.trim();
      }
    });

    window.gtag("event", eventName, cleaned);
  } catch {
    // 분석 전송 실패가 기존 테스트/링크 이동을 방해하지 않도록 보호
  }
}
