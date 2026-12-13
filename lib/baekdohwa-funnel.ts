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

export type BaekdohwaUtmMedium = "test_result" | "blog";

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
    kind: "report",
    isActive: true,
    defaultActionLabel: "나의 선천코드 발견하기",
  },
  "love-secret": {
    key: "love-secret",
    name: "연애비급",
    shortLabel: "연애비급",
    path: "/reports/love-secret",
    kind: "ebook",
    isActive: true,
    defaultActionLabel: "매력의 비밀 읽기",
  },
  "reunion-secret": {
    key: "reunion-secret",
    name: "재회비방",
    shortLabel: "재회비방",
    path: "/reports/reunion-secret",
    kind: "ebook",
    isActive: true,
    defaultActionLabel: "재회의 방향 찾기",
  },
  "abundance-secret": {
    key: "abundance-secret",
    name: "풍요비책",
    shortLabel: "풍요비책",
    path: "/reports/abundance-secret",
    kind: "ebook",
    isActive: true,
    defaultActionLabel: "풍요의 기준 찾기",
  },
  "love-reunion-bundle": {
    key: "love-reunion-bundle",
    name: "연애·재회 비급 세트",
    shortLabel: "연애·재회 비급 세트",
    path: "/reports/love-reunion-bundle",
    kind: "bundle",
    isActive: true,
    defaultActionLabel: "관계의 해법 한 번에 보기",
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
    primaryProductKey: "seoncheon-code-bigi",
    campaign: "saju_test_cta",
    title: "당신은 자신을 얼마나 알고 있나요?",
    subtitle: "타고난 기질의 결에서 나만의 선택 기준을 발견하세요.",
    buttonLabel: "나의 선천코드 발견하기",
  },
  naming: {
    testKey: "naming",
    primaryProductKey: "seoncheon-code-bigi",
    campaign: "naming_test_cta",
    title: "이름 너머, 타고난 나의 결은 어떨까?",
    subtitle: "겉으로 비치는 인상 속 본래 기질의 구조를 읽어보세요.",
    buttonLabel: "내 기질의 구조 읽기",
  },
  "love-code": {
    testKey: "love-code",
    primaryProductKey: "premium-compatibility-report",
    campaign: "love_code_test_cta",
    title: "사랑하는데, 왜 자꾸 어긋날까?",
    subtitle: "두 사람의 서로 다른 사랑 방식과 온도를 읽어보세요.",
    buttonLabel: "우리의 관계 코드 읽기",
  },
  "egen-vs-teto": {
    testKey: "egen-vs-teto",
    primaryProductKey: "baekdohwa-report",
    campaign: "egen_vs_teto_test_cta",
    title: "내 연애 성향, 실제 관계에선 어떻게 흐를까?",
    subtitle: "타고난 연애 기질과 나에게 맞는 사랑의 호흡을 확인하세요.",
    buttonLabel: "내 연애 기질 확인하기",
  },
  "aura-code": {
    testKey: "aura-code",
    primaryProductKey: "seoncheon-code-bigi",
    campaign: "aura_code_test_cta",
    title: "내 분위기는 어디에서 비롯될까?",
    subtitle: "지금의 오라가 가장 자연스럽게 빛나는 기질을 읽어보세요.",
    buttonLabel: "나의 본래 결 읽기",
  },
  tarot: {
    testKey: "tarot",
    primaryProductKey: "baekdohwa-report",
    campaign: "tarot_test_cta",
    title: "카드가 비춘 마음, 내 패턴과 연결된다면?",
    subtitle: "지금의 고민 아래 숨은 나의 연애 흐름을 확인하세요.",
    buttonLabel: "나의 연애 코드 읽기",
  },
  "attachment-code": {
    testKey: "attachment-code",
    primaryProductKey: "baekdohwa-report",
    campaign: "attachment_code_test_cta",
    title: "사랑할수록 왜 불안하거나 멀어질까?",
    subtitle: "애착 반응과 타고난 연애 기질이 만나는 지점을 읽어보세요.",
    buttonLabel: "내 애착과 연애 읽기",
  },
  "relationship-pattern": {
    testKey: "relationship-pattern",
    primaryProductKey: "baekdohwa-report",
    campaign: "relationship_pattern_test_cta",
    title: "사람은 바뀌는데, 왜 사랑은 반복될까?",
    subtitle: "나도 몰랐던 나의 연애 패턴과 관계의 기준을 발견하세요.",
    buttonLabel: "나의 연애 코드 읽기",
  },
  "reunion-test": {
    testKey: "reunion-test",
    primaryProductKey: "reunion-secret",
    campaign: "reunion_test_cta",
    title: "다시 연락할까, 조금 더 기다릴까?",
    subtitle: "흔들리는 마음에 필요한 건 감정이 아닌 분명한 기준입니다.",
    buttonLabel: "재회의 방향 찾기",
  },
  "attraction-code": {
    testKey: "attraction-code",
    primaryProductKey: "love-secret",
    campaign: "attraction_code_test_cta",
    title: "오래 기억되는 사람은 무엇이 다를까?",
    subtitle: "애쓰지 않아도 깊은 인상을 남기는 매력의 기준을 읽어보세요.",
    buttonLabel: "매력의 비밀 읽기",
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
          title: "지금 이 끌림, 어디로 흘러가고 있을까?",
          subtitle: "타로 너머 타고난 나의 연애 흐름과 기준을 읽어보세요.",
          buttonLabel: "나의 연애 코드 읽기",
        };
      case "money":
        return {
          testKey: "tarot",
          primaryProductKey: "abundance-report",
          campaign: "tarot_money_cta",
          title: "노력만큼 돈의 흐름이 따라오지 않는다면?",
          subtitle: "타고난 성향에 맞는 나만의 풍요 리듬을 발견하세요.",
          buttonLabel: "나의 풍요 흐름 읽기",
        };
      case "relationship":
        return {
          testKey: "tarot",
          primaryProductKey: "love-secret",
          campaign: "tarot_relationship_cta",
          title: "사람 사이에서 유독 지치는 이유가 뭘까?",
          subtitle: "나를 소모하지 않고 편안한 거리감을 지키는 관계의 기술.",
          buttonLabel: "관계의 기준 읽기",
        };
      case "career":
        return {
          testKey: "tarot",
          primaryProductKey: "abundance-report",
          campaign: "tarot_career_cta",
          title: "지금의 방향이 내 기질과 맞고 있을까?",
          subtitle: "에너지가 쌓이는 일의 구조와 현실적인 강점을 확인하세요.",
          buttonLabel: "내 일의 흐름 확인하기",
        };
      case "inner-self":
      case "daily-message":
      default:
        return null;
    }
  }

  return TEST_RESULT_CTA_MAP[testKey];
}
