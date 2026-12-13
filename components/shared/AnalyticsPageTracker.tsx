"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

import {
  resetEventDedupe,
  resetTestCompleteDedupe,
  trackLumoraEvent,
  trackPageView,
} from "@/lib/analytics";
import type { LumoraTestKey } from "@/lib/baekdohwa-funnel";

const TEST_START_PATHS: Record<string, LumoraTestKey> = {
  "/saju/reading": "saju",
  "/naming/start": "naming",
  "/love-code/start": "love-code",
  "/egen-vs-teto/test": "egen-vs-teto",
  "/aura-code/test": "aura-code",
  "/tarot/select": "tarot",
  "/attachment-code/test": "attachment-code",
  "/relationship-pattern/test": "relationship-pattern",
  "/reunion-test/test": "reunion-test",
  "/attraction-code/test": "attraction-code",
  "/dream/start": "dream",
  "/emotion/start": "emotion",
};

const TEST_RESULT_PATHS: Record<string, LumoraTestKey> = {
  "/saju/result": "saju",
  "/naming/result": "naming",
  "/love-code/result": "love-code",
  "/egen-vs-teto/result": "egen-vs-teto",
  "/aura-code/result": "aura-code",
  "/tarot/result": "tarot",
  "/attachment-code/result": "attachment-code",
  "/relationship-pattern/result": "relationship-pattern",
  "/reunion-test/result": "reunion-test",
  "/attraction-code/result": "attraction-code",
  "/dream/result": "dream",
  "/emotion/result": "emotion",
};

/**
 * 전역 라우트 기반 GA4 페이지뷰 + 테스트 시작/완료 추적 컴포넌트
 * - 모든 페이지뷰에서 민감 쿼리 파라미터를 제거한 공개 경로만 전송
 * - 테스트 결과페이지 단순 새로고침 시 test_complete 중복 집계 방지
 */
export function AnalyticsPageTracker() {
  const pathname = usePathname();
  const lastTrackedPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname) return;

    if (lastTrackedPathRef.current !== pathname) {
      lastTrackedPathRef.current = pathname;
      trackPageView(pathname);
    }

    const startTestKey = TEST_START_PATHS[pathname];
    if (startTestKey) {
      // 새로 테스트를 시작하면 해당 테스트의 완료 중복 방지 플래그를 초기화
      resetTestCompleteDedupe(startTestKey);
      trackLumoraEvent(
        "test_start",
        { test_key: startTestKey },
        { dedupeKey: `test_start:${startTestKey}` },
      );
      return;
    }

    const resultTestKey = TEST_RESULT_PATHS[pathname];
    if (resultTestKey) {
      // 완료 후 다시 테스트를 시작할 수 있도록 test_start 플래그는 해제하고,
      // test_complete는 sessionStorage로 결과페이지 새로고침 중복 집계를 차단
      resetEventDedupe(`test_start:${resultTestKey}`);
      trackLumoraEvent(
        "test_complete",
        { test_key: resultTestKey },
        { dedupeKey: `test_complete:${resultTestKey}` },
      );
    }
  }, [pathname]);

  return null;
}
