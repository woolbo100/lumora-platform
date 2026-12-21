"use client";

import { type ReactNode, useState, useEffect } from "react";
import Link from "next/link";

import { GlassPanel } from "@/components/shared/GlassPanel";
import { isSensitiveUrl } from "@/lib/analytics";
import { SITE_URL } from "@/lib/seo";

interface ResultShareActionsProps {
  resultTitle: string;
  resultSummary: string;
  resultUrl?: string; // If not provided, will use current URL
  hubUrl: string;
  otherTestsUrl?: string; // default to /services
  testName: string;
  restartUrl: string;
  nextSection?: ReactNode;
}

export function ResultShareActions({
  resultTitle,
  resultSummary,
  resultUrl: initialResultUrl,
  hubUrl,
  otherTestsUrl = "/#services",
  testName,
  restartUrl,
  nextSection,
}: ResultShareActionsProps) {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [currentUrl, setCurrentUrl] = useState("");
  const [isSdkReady, setIsSdkReady] = useState(false);
  const [sdkError, setSdkError] = useState<string | null>(null);

  useEffect(() => {
    setCurrentUrl(window.location.href);
    
    // 초기 상태 확인
    if (window.isKakaoInitialized) {
      setIsSdkReady(true);
    } else if (window.kakaoInitError) {
      setSdkError(window.kakaoInitError);
    }

    // 성공 이벤트 리스너
    const handleInitComplete = () => {
      setIsSdkReady(true);
      setSdkError(null);
    };

    // 실패 이벤트 리스너
    const handleInitFailed = (e: any) => {
      setSdkError(e.detail || "초기화 실패");
      setIsSdkReady(false);
    };

    window.addEventListener("kakao-init-complete", handleInitComplete);
    window.addEventListener("kakao-init-failed", handleInitFailed);
    
    return () => {
      window.removeEventListener("kakao-init-complete", handleInitComplete);
      window.removeEventListener("kakao-init-failed", handleInitFailed);
    };
  }, []);

  const canonicalHubUrl = hubUrl.startsWith("http")
    ? hubUrl
    : `${SITE_URL}${hubUrl.startsWith("/") ? hubUrl : `/${hubUrl}`}`;

  const rawResultUrl = initialResultUrl || currentUrl || canonicalHubUrl;
  // 민감 파라미터(이름·생년월일·꿈/감정 원문·개인 ID 등)가 포함된 경우
  // 카카오톡 및 외부 공유 링크로 개인정보가 유출되지 않도록 공식 허브 URL을 사용합니다.
  const effectiveResultUrl = isSensitiveUrl(rawResultUrl)
    ? canonicalHubUrl
    : rawResultUrl.replace(/^https:\/\/lumoracode\.kr/i, SITE_URL);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 2000);
  };

  const handleShareResult = async () => {
    // [루모라] 내 테스트 결과
    const title = `[루모라] 내 테스트 결과`;
    // 내 결과는 "{resultTitle}"이야. {resultSummary} 너도 해봐!
    const text = `내 결과는 "${resultTitle}"이야. ${resultSummary} 너도 해봐!`;

    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text,
          url: effectiveResultUrl,
        });
        showToast("내 결과를 공유했어요 ✨");
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          copyToClipboard(`${text}\n\n${effectiveResultUrl}`, "내 결과 링크를 복사했어요 🔗");
        }
      }
    } else {
      copyToClipboard(`${text}\n\n${effectiveResultUrl}`, "내 결과 링크를 복사했어요 🔗");
    }
  };

  const handleRecommendTest = async () => {
    const absoluteHubUrl = canonicalHubUrl;
      
    const title = `[루모라] ${testName} 추천`;
    const text = `이 테스트 재밌어. 너도 해봐.\n결과 해석도 꽤 잘 나와.\n\n${absoluteHubUrl}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text,
          url: absoluteHubUrl,
        });
        showToast("테스트를 추천했어요 💫");
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          copyToClipboard(text, "테스트 링크를 복사했어요 🔗");
        }
      }
    } else {
      copyToClipboard(text, "테스트 링크를 복사했어요 🔗");
    }
  };

  const handleKakaoShare = () => {
    if (!isSdkReady) {
      showToast("카카오톡 SDK를 로딩 중입니다. 잠시 후 다시 시도해주세요.");
      return;
    }

    if (typeof window !== "undefined" && window.Kakao) {
      try {
        window.Kakao.Share.sendDefault({
          objectType: "feed",
          content: {
            title: `[루모라] ${resultTitle}`,
            description: resultSummary,
            imageUrl: `${SITE_URL}/images/main/main-background.png`,
            link: {
              mobileWebUrl: effectiveResultUrl,
              webUrl: effectiveResultUrl,
            },
          },
          buttons: [
            {
              title: "결과 보러가기",
              link: {
                mobileWebUrl: effectiveResultUrl,
                webUrl: effectiveResultUrl,
              },
            },
          ],
        });
      } catch (error) {
        console.error("카카오톡 공유 에러 상세:", error);
        showToast("공유 중 오류가 발생했습니다.");
      }
    }
  };

  const copyToClipboard = async (text: string, successMessage: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMessage);
    } catch (err) {
      console.error("복사 실패:", err);
      showToast("복사에 실패했습니다. 다시 시도해주세요.");
    }
  };

  return (
    <div className="relative flex w-full flex-col gap-8">
      {/* 3. 테스트 결과 공유 및 추천 영역 (독립 섹션: PC 가로 배치, 모바일 세로 배치) */}
      <GlassPanel className="result-panel-glow p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col items-center text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-label)]">
            SHARE RESULTS
          </p>
          <p className="mt-2.5 text-sm font-medium text-[var(--foreground-soft)] sm:text-base">
            결과를 공유하거나 테스트를 추천해보세요
          </p>

          <div className="mt-6 grid w-full grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
            {/* 카카오톡 공유하기 (카카오 브랜드 식별성 유지 + 백도화 CTA보다 차분한 보조 액션 위계) */}
            <button
              type="button"
              onClick={handleKakaoShare}
              disabled={!isSdkReady}
              className={`aurora-hover-surface relative z-20 flex min-h-[54px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#FEE500]/38 bg-[rgba(48,38,63,0.78)] px-5 py-3.5 text-sm font-semibold tracking-[0.03em] text-[var(--foreground)] transition duration-300 sm:text-[15px] ${
                isSdkReady
                  ? "hover:-translate-y-0.5 hover:border-[#FEE500]/65 hover:bg-[rgba(58,46,77,0.9)] active:scale-[0.98]"
                  : "cursor-wait opacity-75"
              }`}
            >
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FEE500]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 3C7.029 3 3 6.128 3 9.986C3 12.482 4.603 14.68 7.032 15.932L6.012 19.673C5.928 19.981 6.282 20.218 6.541 20.046L11.002 17.075C11.33 17.108 11.662 17.126 12 17.126C16.971 17.126 21 13.998 21 10.14C21 6.282 16.971 3 12 3Z" fill="#191919"/>
                </svg>
              </span>
              <span>카카오톡 공유하기</span>
              {!isSdkReady && sdkError ? (
                <span className="text-xs font-normal text-[var(--foreground-muted)]">(준비 중)</span>
              ) : null}
            </button>

            {/* 내 테스트 결과 공유하기 (보조 글라스 액션 스타일) */}
            <button
              type="button"
              onClick={handleShareResult}
              className="aurora-hover-surface aurora-hover-soft relative z-20 flex min-h-[54px] w-full items-center justify-center whitespace-nowrap rounded-full border border-[rgba(220,197,255,0.34)] bg-[rgba(48,38,63,0.78)] px-5 py-3.5 text-sm font-semibold tracking-[0.03em] text-[var(--foreground)] transition duration-300 hover:-translate-y-0.5 hover:border-[rgba(220,197,255,0.56)] hover:bg-[rgba(58,46,77,0.9)] active:scale-[0.98] sm:text-[15px]"
            >
              내 테스트 결과 공유하기
            </button>

            {/* 이 테스트 추천하기 (보조 글라스 액션 스타일) */}
            <button
              type="button"
              onClick={handleRecommendTest}
              className="aurora-hover-surface aurora-hover-soft relative z-20 flex min-h-[54px] w-full items-center justify-center whitespace-nowrap rounded-full border border-white/20 bg-[rgba(48,38,63,0.62)] px-5 py-3.5 text-sm font-semibold tracking-[0.03em] text-[var(--foreground-soft)] transition duration-300 hover:-translate-y-0.5 hover:border-white/36 hover:bg-[rgba(58,46,77,0.82)] hover:text-[var(--foreground)] active:scale-[0.98] sm:text-[15px]"
            >
              이 테스트 추천하기
            </button>
          </div>
        </div>
      </GlassPanel>

      {/* 4. 다음 리딩 또는 관련 테스트 안내 영역 (선택적 독립 섹션) */}
      {nextSection ? <div className="w-full">{nextSection}</div> : null}

      {/* 5. 다시 분석하기 및 루모라 홈 이동 버튼 (최하단 독립 영역) */}
      <div className="flex w-full flex-col items-center gap-4 pt-2 pb-4">
        <div className="grid w-full max-w-md grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          <Link
            href={restartUrl}
            className="inline-flex min-h-[52px] items-center justify-center whitespace-nowrap rounded-full border border-white/16 bg-[linear-gradient(135deg,rgba(147,131,235,0.88),rgba(112,96,204,0.86)_52%,rgba(77,62,152,0.88))] px-6 py-3 text-sm font-semibold tracking-wide text-white transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(88,69,173,0.3)] active:scale-[0.98]"
          >
            다시 분석하기
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-[52px] items-center justify-center whitespace-nowrap rounded-full border border-white/16 bg-white/6 px-6 py-3 text-sm font-semibold tracking-wide text-[var(--foreground)] backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-white/28 hover:bg-white/12 active:scale-[0.98]"
          >
            LUMORA 홈
          </Link>
        </div>

        <Link
          href={otherTestsUrl}
          className="relative z-20 inline-flex items-center justify-center px-5 py-2 text-sm font-medium text-[var(--foreground-muted)] no-underline transition-colors hover:text-[var(--color-emphasis)]"
        >
          다른 테스트 보러가기 →
        </Link>
      </div>

      {/* 토스트 메시지 */}
      {toastMessage && (
        <div className="fixed bottom-12 left-1/2 z-[100] -translate-x-1/2 animate-toast-in">
          <div className="flex items-center justify-center rounded-full border border-white/20 bg-black/80 backdrop-blur-2xl px-6 py-3 text-sm font-medium text-white shadow-[0_8px_32px_rgba(0,0,0,0.4)] whitespace-nowrap">
            {toastMessage}
          </div>
        </div>
      )}
    </div>
  );
}
