import type { TarotCategoryKey } from "@/data/tarotCards";

export const BAEKDOHWA_ORIGIN = "https://www.baekdohwa.com";

export type BaekdohwaProductKey =
  | "baekdohwa-report"
  | "abundance-report"
  | "premium-compatibility-report"
  | "seoncheon-code-bigi"
  | "love-secret"
  | "reunion-secret"
  | "abundance-secret"
  | "love-reunion-bundle";

export type LumoraTestKey =
  | "saju"
  | "naming"
  | "love-code"
  | "egen-vs-teto"
  | "aura-code"
  | "tarot"
  | "attachment-code"
  | "relationship-pattern"
  | "reunion-test"
  | "attraction-code"
  | "dream"
  | "emotion";

export type BaekdohwaUtmMedium = "test_result" | "blog" | "home";

export type BaekdohwaProduct = {
  key: BaekdohwaProductKey;
  name: string;
  shortLabel: string;
  path: string;
  imageUrl?: string;
  kind: "report" | "ebook" | "bundle";
  isActive: boolean;
  defaultActionLabel: string;
};

/**
 * 백도화 실제 구매 가능 상품 카탈로그 (비록 제외, 판매 페이지 검증 완료)
 * 가격은 하드코딩하지 않습니다.
 */
export const BAEKDOHWA_PRODUCTS: Record<BaekdohwaProductKey, BaekdohwaProduct> = {
  "baekdohwa-report": {
    key: "baekdohwa-report",
    name: "선천코드 연애 리포트",
    shortLabel: "연애 리포트",
    path: "/reports/baekdohwa-report",
    imageUrl: `${BAEKDOHWA_ORIGIN}/image/baekdohwa-love-destiny.webp`,
    kind: "report",
    isActive: true,
    defaultActionLabel: "나의 연애 코드 읽기",
  },
  "abundance-report": {
    key: "abundance-report",
    name: "선천코드 풍요 리포트",
    shortLabel: "풍요 리포트",
    path: "/reports/abundance-report",
    imageUrl: `${BAEKDOHWA_ORIGIN}/image/baekdohwa-wealth-destiny.webp`,
    kind: "report",
    isActive: true,
    defaultActionLabel: "나의 풍요 흐름 읽기",
  },
  "premium-compatibility-report": {
    key: "premium-compatibility-report",
    name: "프리미엄 궁합 리포트",
    shortLabel: "궁합 리포트",
    path: "/reports/premium-compatibility-report",
    imageUrl: `${BAEKDOHWA_ORIGIN}/image/baekdohwa-romantic-compatibility.webp`,
    kind: "report",
    isActive: true,
    defaultActionLabel: "우리의 관계 코드 읽기",
  },
  "seoncheon-code-bigi": {
    key: "seoncheon-code-bigi",
    name: "선천코드 비기",
    shortLabel: "선천코드 비기",
    path: "/reports/seoncheon-code-bigi",
    imageUrl: `${BAEKDOHWA_ORIGIN}/image/seoncheon-code-bigi/why-secret-code-bg.webp`,
    kind: "report",
    isActive: true,
    defaultActionLabel: "선천코드 비기 리포트 보기",
  },
  "love-secret": {
    key: "love-secret",
    name: "연애비급",
    shortLabel: "연애비급",
    path: "/reports/love-secret",
    imageUrl: `${BAEKDOHWA_ORIGIN}/image/love-secret/package-mockup2.png`,
    kind: "ebook",
    isActive: true,
    defaultActionLabel: "연애비급 핵심 가이드 보기",
  },
  "reunion-secret": {
    key: "reunion-secret",
    name: "재회비방",
    shortLabel: "재회비방",
    path: "/reports/reunion-secret",
    imageUrl: `${BAEKDOHWA_ORIGIN}/image/reunion-secret/r7.webp`,
    kind: "ebook",
    isActive: true,
    defaultActionLabel: "재회비방 가이드 보기",
  },
  "abundance-secret": {
    key: "abundance-secret",
    name: "풍요비책",
    shortLabel: "풍요비책",
    path: "/reports/abundance-secret",
    imageUrl: `${BAEKDOHWA_ORIGIN}/image/abundance-secret/baekdohwa-abundance-book-set.webp`,
    kind: "ebook",
    isActive: true,
    defaultActionLabel: "풍요비책 가이드 보기",
  },
  "love-reunion-bundle": {
    key: "love-reunion-bundle",
    name: "연애·재회 비급 세트",
    shortLabel: "연애·재회 비급 세트",
    path: "/reports/love-reunion-bundle",
    imageUrl: `${BAEKDOHWA_ORIGIN}/image/baekdohwa-hero-garden-pc.webp`,
    kind: "bundle",
    isActive: true,
    defaultActionLabel: "연애·재회 비급 세트 보기",
  },
};

export const VALID_BAEKDOHWA_PATHS = new Set<string>(
  Object.values(BAEKDOHWA_PRODUCTS)
    .filter((product) => product.isActive)
    .map((product) => product.path),
);

export function isBaekdohwaProductKey(value: string): value is BaekdohwaProductKey {
  return value in BAEKDOHWA_PRODUCTS;
}

export function isLumoraTestKey(value: string): value is LumoraTestKey {
  return value in TEST_RESULT_CTA_MAP;
}

function sanitizeUtmValue(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * 백도화 STEP 17 연동 규격에 맞춘 안전한 UTM 링크 생성기
 * - 판매 상품 8종 공식 경로만 허용 (비록 제외)
 * - 오직 utm_source, utm_medium, utm_campaign, utm_content 4개 공개 식별자만 전달
 */
export function buildBaekdohwaUrl(params: {
  productKey: BaekdohwaProductKey;
  medium: BaekdohwaUtmMedium;
  campaign: string;
  content: string;
}): string {
  const product = BAEKDOHWA_PRODUCTS[params.productKey];
  if (!product || !product.isActive) {
    throw new Error(`Inactive or unknown Baekdohwa product: ${params.productKey}`);
  }

  const url = new URL(product.path, BAEKDOHWA_ORIGIN);
  url.searchParams.set("utm_source", "lumora");
  url.searchParams.set("utm_medium", params.medium);
  url.searchParams.set("utm_campaign", sanitizeUtmValue(params.campaign));
  url.searchParams.set("utm_content", sanitizeUtmValue(params.content));

  return url.toString();
}

/**
 * 백도화 브랜드 홈 연결용 UTM 링크 생성기
 * (메인 페이지 및 직접 매칭 상품이 없는 테스트의 간결한 브랜드 안내 카드용)
 */
export function buildBaekdohwaBrandUrl(params: {
  medium: BaekdohwaUtmMedium;
  campaign: string;
  content: string;
}): string {
  const url = new URL("/", BAEKDOHWA_ORIGIN);
  url.searchParams.set("utm_source", "lumora");
  url.searchParams.set("utm_medium", params.medium);
  url.searchParams.set("utm_campaign", sanitizeUtmValue(params.campaign));
  url.searchParams.set("utm_content", sanitizeUtmValue(params.content));

  return url.toString();
}

/**
 * 기존 DB(lead_magnets.related_url 등)에 저장된 백도화 URL을 검증하고
 * 판매 상품 8종에 한해 STEP 17 UTM 규격과 맞춤형 버튼 문구를 반환합니다.
 */
export function normalizeBaekdohwaExternalUrl(
  rawUrl: string | null | undefined,
  utm: {
    medium: BaekdohwaUtmMedium;
    campaign: string;
    content: string;
  },
): { url: string; productKey: BaekdohwaProductKey; actionLabel: string } | null {
  if (!rawUrl || !rawUrl.trim()) {
    return null;
  }

  try {
    const parsed = new URL(rawUrl.trim());
    const normalizedHost = parsed.hostname.toLowerCase();
    if (normalizedHost !== "www.baekdohwa.com" && normalizedHost !== "baekdohwa.com") {
      return null;
    }

    const normalizedPath = parsed.pathname.replace(/\/+$/, "") || "/";
    const matchedProduct = Object.values(BAEKDOHWA_PRODUCTS).find(
      (product) => product.isActive && product.path === normalizedPath,
    );

    if (!matchedProduct) {
      return null;
    }

    return {
      url: buildBaekdohwaUrl({
        productKey: matchedProduct.key,
        medium: utm.medium,
        campaign: utm.campaign,
        content: utm.content,
      }),
      productKey: matchedProduct.key,
      actionLabel: matchedProduct.defaultActionLabel,
    };
  } catch {
    return null;
  }
}

export type TestResultCtaConfig = {
  testKey: LumoraTestKey;
  primaryProductKey: BaekdohwaProductKey;
  campaign: string;
  title: string;
  subtitle: string;
  buttonLabel: string;
};

/**
 * 무료 테스트 12종별 백도화 상품 후킹 CTA 중앙 설정
 * - 구조: 상단 배지(브랜드+상품명) + 후킹 제목(15~30자) + 보조 문구 1문장(20~45자) + 버튼 1개(7~15자)
 * - 비록 전면 제외, 관련 상품 없는 테스트(dream, emotion)는 null(CTA 생략)
 */
export const TEST_RESULT_CTA_MAP: Record<LumoraTestKey, TestResultCtaConfig | null> = {
  saju: {
    testKey: "saju",
    primaryProductKey: "baekdohwa-report",
    campaign: "saju_test_cta",
    title: "내 사주에 담긴 연애 성향, 맞춤형 리포트로 더 깊이 본다면?",
    subtitle: "기본 오행과 성향 요약을 넘어, 내 생년월일에 맞춘 연애 기질과 반복되는 관계의 이유를 1:1 맞춤형 리포트로 확인해 보세요.",
    buttonLabel: "내 맞춤형 연애 리포트 보기",
  },
  naming: {
    testKey: "naming",
    primaryProductKey: "baekdohwa-report",
    campaign: "naming_test_cta",
    title: "남들이 보는 나의 인상과 실제 연애 성향은 같을까?",
    subtitle: "이름이 주는 겉모습 너머, 내가 진짜 끌리는 상대 유형과 사랑할 때 드러나는 본래 기질을 맞춤형 리포트로 확인해 보세요.",
    buttonLabel: "내 맞춤형 연애 리포트 보기",
  },
  "love-code": {
    testKey: "love-code",
    primaryProductKey: "premium-compatibility-report",
    campaign: "love_code_test_cta",
    title: "잘 맞는 것 같다가도, 왜 같은 문제로 부딪힐까?",
    subtitle: "두 사람의 기본 궁합을 넘어 갈등이 생기는 진짜 이유와 서로의 사랑 방식을 맞추는 현실적인 기준을 담았습니다.",
    buttonLabel: "프리미엄 궁합 리포트 보기",
  },
  "egen-vs-teto": {
    testKey: "egen-vs-teto",
    primaryProductKey: "baekdohwa-report",
    campaign: "egen_vs_teto_test_cta",
    title: "내 연애 성향에 진짜 잘 맞는 상대는 어떤 사람일까?",
    subtitle: "가볍게 확인한 성향 테스트에서 한 걸음 더 들어가, 내가 끌리는 상대 유형과 연애에서 자주 흔들리는 포인트를 짚어드립니다.",
    buttonLabel: "내 연애 심층 리포트 보기",
  },
  "aura-code": {
    testKey: "aura-code",
    primaryProductKey: "baekdohwa-report",
    campaign: "aura_code_test_cta",
    title: "지금 내 분위기가 실제 연애에서는 어떻게 작용할까?",
    subtitle: "일시적인 감정 상태를 넘어, 타고난 내 기질이 관계와 사랑에서 어떻게 드러나는지 맞춤형 리포트로 확인해 보세요.",
    buttonLabel: "내 맞춤형 연애 리포트 보기",
  },
  tarot: {
    testKey: "tarot",
    primaryProductKey: "baekdohwa-report",
    campaign: "tarot_test_cta",
    title: "지금 이 관계가 유독 신경 쓰이는 진짜 이유는?",
    subtitle: "오늘 뽑은 카드가 비춘 감정 뒤에 숨어 있는 나의 연애 패턴과 상대 선택 기준을 깊이 확인해 보세요.",
    buttonLabel: "선천코드 연애 리포트 보기",
  },
  "attachment-code": {
    testKey: "attachment-code",
    primaryProductKey: "baekdohwa-report",
    campaign: "attachment_code_test_cta",
    title: "내 애착유형은 알겠는데, 왜 연애만 하면 또 흔들릴까?",
    subtitle: "유형 이름만 알아서는 반복되는 불안과 회피가 바뀌지 않습니다. 애착 반응의 원인과 지치지 않는 관계 기준을 리포트로 확인해 보세요.",
    buttonLabel: "내 애착·연애 리포트 보기",
  },
  "relationship-pattern": {
    testKey: "relationship-pattern",
    primaryProductKey: "baekdohwa-report",
    campaign: "relationship_pattern_test_cta",
    title: "사람은 바뀌는데, 왜 같은 이별이 반복될까?",
    subtitle: "내가 반복해서 끌리는 상대와 관계가 흔들리는 이유, 나에게 맞는 사랑의 기준을 확인해 보세요.",
    buttonLabel: "내 연애 패턴 심층 리포트 보기",
  },
  "reunion-test": {
    testKey: "reunion-test",
    primaryProductKey: "reunion-secret",
    campaign: "reunion_test_cta",
    title: "지금 연락하면 후회할까, 기다리면 더 멀어질까?",
    subtitle: "감정에 휩쓸리기 전에 지금 피해야 할 행동과 재회를 위한 현실적인 기준을 확인해 보세요.",
    buttonLabel: "재회비방 가이드 보기",
  },
  "attraction-code": {
    testKey: "attraction-code",
    primaryProductKey: "love-secret",
    campaign: "attraction_code_test_cta",
    title: "잘해주는데도 왜 상대의 마음이 금방 식어버릴까?",
    subtitle: "억지로 맞추지 않아도 오래 기억되는 사람들의 관계 방식은 다릅니다. 내 매력을 실제 연애의 끌림으로 이어가는 기준을 확인해 보세요.",
    buttonLabel: "연애비급 핵심 가이드 보기",
  },
  // 꿈해몽·감정코드 리딩은 직접 매칭되는 백도화 판매 상품이 없어 CTA 생략
  dream: null,
  emotion: null,
};

/**
 * 테스트 및 타로 카테고리별 백도화 상품 후킹 CTA 매칭
 * - 관련 상품이 없는 테스트(dream, emotion) 및 타로(inner-self, daily-message)는 null(CTA 생략)
 */
export function resolveTestResultCta(
  testKey: LumoraTestKey,
  options?: { tarotCategory?: TarotCategoryKey },
): TestResultCtaConfig | null {
  if (testKey === "tarot" && options?.tarotCategory) {
    switch (options.tarotCategory) {
      case "love":
        return {
          testKey: "tarot",
          primaryProductKey: "baekdohwa-report",
          campaign: "tarot_love_cta",
          title: "지금 이 관계가 유독 신경 쓰이는 진짜 이유는?",
          subtitle: "오늘 뽑은 카드가 비춘 감정 뒤에 숨어 있는 나의 연애 패턴과 상대 선택 기준을 깊이 확인해 보세요.",
          buttonLabel: "선천코드 연애 리포트 보기",
        };
      case "money":
        return {
          testKey: "tarot",
          primaryProductKey: "abundance-report",
          campaign: "tarot_money_cta",
          title: "열심히 일하는데도 돈이 모이지 않고 새는 느낌이 든다면?",
          subtitle: "남들 방식대로 애쓰기보다 내 성향에 맞는 수입과 지출, 현실적인 재정 기준부터 점검해 보세요.",
          buttonLabel: "선천코드 풍요 리포트 보기",
        };
      case "relationship":
        return {
          testKey: "tarot",
          primaryProductKey: "love-secret",
          campaign: "tarot_relationship_cta",
          title: "가까운 사람 사이에서 유독 나만 지치고 소모된다면?",
          subtitle: "눈치 보며 맞추는 관계에서 벗어나, 나를 지키면서도 편안한 거리감을 만드는 관계의 기준을 확인해 보세요.",
          buttonLabel: "연애비급 관계 가이드 보기",
        };
      case "career":
        return {
          testKey: "tarot",
          primaryProductKey: "abundance-report",
          campaign: "tarot_career_cta",
          title: "지금 하는 일이 내 성향과 맞는지 확신이 서지 않는다면?",
          subtitle: "막연한 고민 대신 내가 지치지 않고 성과를 낼 수 있는 강점과 현실적인 일의 방향을 리포트로 확인해 보세요.",
          buttonLabel: "선천코드 풍요 리포트 보기",
        };
      case "inner-self":
      case "daily-message":
      default:
        return null;
    }
  }

  return TEST_RESULT_CTA_MAP[testKey];
}
