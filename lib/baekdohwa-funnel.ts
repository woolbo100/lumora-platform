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
  | "love-reunion-bundle"
  | "birok";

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
  kind: "report" | "ebook" | "bundle" | "birok";
  isActive: boolean;
};

/**
 * 백도화 실제 운영 상품 카탈로그 (HTTP 200 및 판매 상태 검증 완료)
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
  },
  "abundance-report": {
    key: "abundance-report",
    name: "선천코드 풍요 리포트",
    shortLabel: "풍요 리포트",
    path: "/reports/abundance-report",
    imageUrl: `${BAEKDOHWA_ORIGIN}/image/baekdohwa-wealth-destiny.webp`,
    kind: "report",
    isActive: true,
  },
  "premium-compatibility-report": {
    key: "premium-compatibility-report",
    name: "프리미엄 궁합 리포트",
    shortLabel: "궁합 리포트",
    path: "/reports/premium-compatibility-report",
    imageUrl: `${BAEKDOHWA_ORIGIN}/image/baekdohwa-romantic-compatibility.webp`,
    kind: "report",
    isActive: true,
  },
  "seoncheon-code-bigi": {
    key: "seoncheon-code-bigi",
    name: "선천코드 비기",
    shortLabel: "선천코드 비기",
    path: "/reports/seoncheon-code-bigi",
    kind: "report",
    isActive: true,
  },
  "love-secret": {
    key: "love-secret",
    name: "연애비급",
    shortLabel: "연애비급",
    path: "/reports/love-secret",
    kind: "ebook",
    isActive: true,
  },
  "reunion-secret": {
    key: "reunion-secret",
    name: "재회비방",
    shortLabel: "재회비방",
    path: "/reports/reunion-secret",
    kind: "ebook",
    isActive: true,
  },
  "abundance-secret": {
    key: "abundance-secret",
    name: "풍요비책",
    shortLabel: "풍요비책",
    path: "/reports/abundance-secret",
    kind: "ebook",
    isActive: true,
  },
  "love-reunion-bundle": {
    key: "love-reunion-bundle",
    name: "연애·재회 비급 세트",
    shortLabel: "연애·재회 비급 세트",
    path: "/reports/love-reunion-bundle",
    kind: "bundle",
    isActive: true,
  },
  birok: {
    key: "birok",
    name: "백도화 비록",
    shortLabel: "백도화 비록",
    path: "/birok",
    kind: "birok",
    isActive: true,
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
 * - 허용된 공식 상품 경로만 사용
 * - 오직 utm_source, utm_medium, utm_campaign, utm_content 4개 공개 식별자만 전달
 * - 개인 테스트 응답, 이름, 생년월일, 현재 페이지 쿼리 등은 절대 포함하지 않음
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
 * STEP 17 UTM 규격만 깔끔하게 입혀 반환합니다.
 * 허용되지 않은 외부 도메인이나 존재하지 않는 경로는 null을 반환합니다.
 */
export function normalizeBaekdohwaExternalUrl(
  rawUrl: string | null | undefined,
  utm: {
    medium: BaekdohwaUtmMedium;
    campaign: string;
    content: string;
  },
): { url: string; productKey: BaekdohwaProductKey } | null {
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
    };
  } catch {
    return null;
  }
}

export type TestResultCtaConfig = {
  testKey: LumoraTestKey;
  primaryProductKey: BaekdohwaProductKey;
  secondaryProductKey: BaekdohwaProductKey;
  campaign: string;
  eyebrow: string;
  title: string;
  empathy: string;
  valueDescription: string;
  buttonLabel: string;
  secondaryLabel?: string;
};

/**
 * 무료 테스트 12종별 백도화 CTA 중앙 설정
 * 카피 구조: 문제 공감 -> 반복 패턴 통찰 -> 더 깊은 자기이해 -> 자연스러운 행동 유도
 */
export const TEST_RESULT_CTA_MAP: Record<LumoraTestKey, TestResultCtaConfig> = {
  saju: {
    testKey: "saju",
    primaryProductKey: "seoncheon-code-bigi",
    secondaryProductKey: "baekdohwa-report",
    campaign: "saju_test_cta",
    eyebrow: "BAEKDOHWA · 깊은 자기이해",
    title: "타고난 기질의 결을 조금 더 선명하게 읽어보고 싶다면",
    empathy:
      "무료 사주 요약에서 큰 윤곽은 보였지만, 왜 비슷한 시기와 관계에서 늘 같은 고민이 반복되는지는 아직 다 풀리지 않았을 수 있습니다.",
    valueDescription:
      "백도화 선천코드 비기에서는 타고난 성향과 에너지의 균형, 삶과 관계에서 나를 가장 자연스럽게 쓰는 기준을 구조적으로 정리해 드립니다.",
    buttonLabel: "선천코드 비기 자세히 보기",
    secondaryLabel: "연애 리포트 함께 보기",
  },
  naming: {
    testKey: "naming",
    primaryProductKey: "seoncheon-code-bigi",
    secondaryProductKey: "birok",
    campaign: "naming_test_cta",
    eyebrow: "BAEKDOHWA · 타고난 결의 확장",
    title: "이름에 담긴 인상 너머, 나의 본래 기질 구조까지 연결해보세요",
    empathy:
      "이름코드가 보여주는 분위기에 고개가 끄덕여졌다면, 그 인상이 실제 선택과 관계 패턴에서는 어떻게 작동하는지 궁금해지기 마련입니다.",
    valueDescription:
      "선천코드 비기는 겉으로 드러나는 이미지뿐만 아니라 내면의 기질과 흐름의 결을 입체적으로 이해할 수 있도록 돕는 심화 가이드입니다.",
    buttonLabel: "선천코드 비기 살펴보기",
    secondaryLabel: "백도화 비록 읽어보기",
  },
  "love-code": {
    testKey: "love-code",
    primaryProductKey: "premium-compatibility-report",
    secondaryProductKey: "baekdohwa-report",
    campaign: "love_code_test_cta",
    eyebrow: "BAEKDOHWA · 관계 흐름 심화",
    title: "두 사람 사이에 흐르는 온도차의 이유를 더 정교하게 읽고 싶다면",
    empathy:
      "마음이 통하는 순간과 자꾸 어긋나는 순간이 번갈아 찾아올 때, 감정의 크기보다 서로 다른 리듬과 표현 방식을 이해하는 것이 먼저입니다.",
    valueDescription:
      "프리미엄 궁합 리포트는 두 사람의 기질이 만나는 지점과 갈등이 생기기 쉬운 패턴, 관계를 편안하게 이어가는 기준을 차분하게 풀어냅니다.",
    buttonLabel: "프리미엄 궁합 리포트 보기",
    secondaryLabel: "선천코드 연애 리포트 보기",
  },
  "egen-vs-teto": {
    testKey: "egen-vs-teto",
    primaryProductKey: "baekdohwa-report",
    secondaryProductKey: "love-secret",
    campaign: "egen_vs_teto_test_cta",
    eyebrow: "BAEKDOHWA · 연애 성향 심화",
    title: "내 연애 성향이 실제 관계에서 끌림과 거리감으로 이어지는 방식",
    empathy:
      "내가 에겐 성향인지 테토 성향인지 아는 것만으로도 재미있지만, 막상 연애가 시작되면 의외의 지점에서 흔들리거나 같은 패턴을 마주하게 됩니다.",
    valueDescription:
      "선천코드 연애 리포트는 타고난 연애 기질과 감정 반응 구조를 바탕으로 나에게 맞는 관계의 호흡과 선택 기준을 깊이 있게 정리합니다.",
    buttonLabel: "선천코드 연애 리포트 보기",
    secondaryLabel: "연애비급 살펴보기",
  },
  "aura-code": {
    testKey: "aura-code",
    primaryProductKey: "seoncheon-code-bigi",
    secondaryProductKey: "birok",
    campaign: "aura_code_test_cta",
    eyebrow: "BAEKDOHWA · 에너지와 기질",
    title: "나의 오라와 분위기가 어디에서 비롯되는지 뿌리부터 이해해보세요",
    empathy:
      "사람들이 나에게 느끼는 고유의 분위기에는 타고난 기질과 내면의 리듬이 자연스럽게 스며 있습니다.",
    valueDescription:
      "선천코드 비기를 통해 지금의 오라가 가장 편안하게 빛나는 환경과, 에너지를 소모하지 않고 나를 지키는 기준을 함께 정리할 수 있습니다.",
    buttonLabel: "선천코드 비기 알아보기",
    secondaryLabel: "백도화 비록 읽어보기",
  },
  tarot: {
    testKey: "tarot",
    primaryProductKey: "baekdohwa-report",
    secondaryProductKey: "birok",
    campaign: "tarot_test_cta",
    eyebrow: "BAEKDOHWA · 리딩 이후의 정리",
    title: "카드가 비춘 지금의 흐름을 내 삶의 구조와 연결해보고 싶다면",
    empathy:
      "타로 카드는 지금 이 순간의 감정과 상황을 선명하게 비춰주지만, 비슷한 고민이 반복된다면 그 아래 깔린 나의 패턴을 함께 볼 필요가 있습니다.",
    valueDescription:
      "백도화의 심층 리포트와 비록은 일시적인 감정 해소를 넘어, 관계와 선택의 기준을 스스로 세울 수 있도록 돕습니다.",
    buttonLabel: "선천코드 연애 리포트 보기",
    secondaryLabel: "백도화 비록 읽어보기",
  },
  "attachment-code": {
    testKey: "attachment-code",
    primaryProductKey: "baekdohwa-report",
    secondaryProductKey: "love-secret",
    campaign: "attachment_code_test_cta",
    eyebrow: "BAEKDOHWA · 애착과 관계심리",
    title: "불안하거나 거리를 두게 되는 순간, 내 연애 패턴의 뿌리를 읽어보세요",
    empathy:
      "애착 유형을 알고 나면 내 마음이 조금 이해되지만, 실제 연애 장면에서는 여전히 같은 불안이나 방어 반응이 먼저 튀어나오곤 합니다.",
    valueDescription:
      "선천코드 연애 리포트는 나의 애착 반응과 타고난 연애 기질이 만나는 지점을 짚어, 관계 안에서 흔들리지 않는 기준을 세우도록 돕습니다.",
    buttonLabel: "선천코드 연애 리포트 보기",
    secondaryLabel: "연애비급 함께 보기",
  },
  "relationship-pattern": {
    testKey: "relationship-pattern",
    primaryProductKey: "baekdohwa-report",
    secondaryProductKey: "love-secret",
    campaign: "relationship_pattern_test_cta",
    eyebrow: "BAEKDOHWA · 반복 패턴 해독",
    title: "상대가 바뀌어도 비슷한 장면에서 지친다면, 구조부터 바꿀 차례입니다",
    empathy:
      "연애가 끝날 때마다 비슷한 후회나 거리감이 반복된다면, 우연한 인연의 문제가 아니라 내가 관계를 선택하고 반응하는 습관의 신호일 수 있습니다.",
    valueDescription:
      "선천코드 연애 리포트는 반복되는 관계의 흐름을 객관적으로 짚어주고, 다음 연애에서 같은 소모를 줄이는 현실적인 기준을 제시합니다.",
    buttonLabel: "선천코드 연애 리포트 보기",
    secondaryLabel: "연애비급 함께 보기",
  },
  "reunion-test": {
    testKey: "reunion-test",
    primaryProductKey: "reunion-secret",
    secondaryProductKey: "love-reunion-bundle",
    campaign: "reunion_test_cta",
    eyebrow: "BAEKDOHWA · 이별 이후의 선택",
    title: "연락할지 기다릴지 흔들리는 시간, 감정이 아닌 기준으로 정리해보세요",
    empathy:
      "이별 직후에는 사소한 신호 하나에도 마음이 크게 흔들리고, 조급한 행동이 오히려 두 사람의 거리를 더 벌려놓는 경우가 많습니다.",
    valueDescription:
      "재회비방은 무작정 매달리거나 억지로 잊으려 애쓰기보다, 관계의 온도차를 차분히 읽고 나를 지키며 다음 수를 판단하는 기준을 담아낸 가이드입니다.",
    buttonLabel: "재회비방 자세히 보기",
    secondaryLabel: "연애·재회 비급 세트 보기",
  },
  "attraction-code": {
    testKey: "attraction-code",
    primaryProductKey: "love-secret",
    secondaryProductKey: "baekdohwa-report",
    campaign: "attraction_code_test_cta",
    eyebrow: "BAEKDOHWA · 매력의 구조",
    title: "애써 꾸미지 않아도 자연스럽게 끌리는 사람의 태도와 거리감",
    empathy:
      "내 매력의 결을 알았더라도, 정작 좋아하는 사람 앞에서는 긴장하거나 과하게 맞추느라 본래의 여유를 잃어버리기 쉽습니다.",
    valueDescription:
      "연애비급은 관계 안에서 나의 매력이 흐려지지 않도록 지키는 대화의 온도, 거리감, 자기중심의 기준을 실전 관점으로 정리한 비첩입니다.",
    buttonLabel: "연애비급 자세히 보기",
    secondaryLabel: "선천코드 연애 리포트 보기",
  },
  dream: {
    testKey: "dream",
    primaryProductKey: "birok",
    secondaryProductKey: "seoncheon-code-bigi",
    campaign: "dream_test_cta",
    eyebrow: "BAEKDOHWA · 무의식과 마음의 기록",
    title: "꿈이 남긴 여운을 일상의 마음 정리로 이어가고 싶다면",
    empathy:
      "유난히 선명하게 남는 꿈은 요즘 내 무의식이 어떤 감정이나 변화에 민감하게 반응하고 있는지를 조용히 비춰주기도 합니다.",
    valueDescription:
      "백도화 비록에서는 감정, 관계, 무의식과 자기이해를 차분하게 풀어낸 깊이 있는 칼럼들을 부담 없이 이어서 읽어보실 수 있습니다.",
    buttonLabel: "백도화 비록 읽어보기",
    secondaryLabel: "선천코드 비기 보기",
  },
  emotion: {
    testKey: "emotion",
    primaryProductKey: "birok",
    secondaryProductKey: "baekdohwa-report",
    campaign: "emotion_test_cta",
    eyebrow: "BAEKDOHWA · 감정의 결 읽기",
    title: "오늘 마주한 감정이 자주 반복된다면, 마음의 맥락을 천천히 읽어보세요",
    empathy:
      "지금 느끼는 감정에 이름을 붙여주는 것만으로도 한결 가벼워지지만, 비슷한 불안이나 공허함이 자꾸 돌아온다면 그 배경을 이해할 시간이 필요합니다.",
    valueDescription:
      "백도화 비록은 흔들리는 감정을 다그치지 않고 관계와 내면의 패턴을 차분하게 정리할 수 있도록 돕는 깊이 있는 읽을거리를 제공합니다.",
    buttonLabel: "백도화 비록 읽어보기",
    secondaryLabel: "선천코드 연애 리포트 보기",
  },
};

/**
 * 타로 리딩 카테고리별 백도화 상품 맞춤 매칭
 */
export function resolveTestResultCta(
  testKey: LumoraTestKey,
  options?: { tarotCategory?: TarotCategoryKey },
): TestResultCtaConfig {
  if (testKey === "tarot" && options?.tarotCategory) {
    switch (options.tarotCategory) {
      case "love":
        return {
          ...TEST_RESULT_CTA_MAP.tarot,
          primaryProductKey: "baekdohwa-report",
          secondaryProductKey: "love-secret",
          campaign: "tarot_love_cta",
          eyebrow: "BAEKDOHWA · 연애 흐름 심화",
          title: "연애 타로가 비춘 신호 너머, 나의 연애 패턴까지 정리해보세요",
          empathy:
            "카드가 지금 두 사람의 분위기를 보여주었다면, 다음 단계는 내가 관계에서 왜 같은 지점에 흔들리는지를 아는 것입니다.",
          valueDescription:
            "선천코드 연애 리포트는 타고난 연애 기질과 감정 흐름을 바탕으로, 지금 관계에서 중심을 잃지 않는 기준을 정리해 드립니다.",
          buttonLabel: "선천코드 연애 리포트 보기",
          secondaryLabel: "연애비급 함께 보기",
        };
      case "money":
        return {
          ...TEST_RESULT_CTA_MAP.tarot,
          primaryProductKey: "abundance-report",
          secondaryProductKey: "abundance-secret",
          campaign: "tarot_money_cta",
          eyebrow: "BAEKDOHWA · 풍요와 선택의 흐름",
          title: "금전 흐름의 고민이 반복된다면, 나만의 풍요 구조를 점검해보세요",
          empathy:
            "돈과 일에 대한 불안은 단순한 운의 문제가 아니라, 내가 기회를 잡고 에너지를 쓰는 방식과 맞닿아 있는 경우가 많습니다.",
          valueDescription:
            "선천코드 풍요 리포트는 타고난 성향과 현실 감각을 바탕으로 나에게 맞는 일의 방향과 풍요의 리듬을 차분히 정리하도록 돕습니다.",
          buttonLabel: "선천코드 풍요 리포트 보기",
          secondaryLabel: "풍요비책 함께 보기",
        };
      case "relationship":
        return {
          ...TEST_RESULT_CTA_MAP.tarot,
          primaryProductKey: "love-secret",
          secondaryProductKey: "birok",
          campaign: "tarot_relationship_cta",
          eyebrow: "BAEKDOHWA · 관계의 거리감",
          title: "사람 사이에서 유독 지치는 이유, 관계의 거리감에서 답을 찾아보세요",
          empathy:
            "대인관계 타로에서 거리감이나 오해의 신호가 보였다면, 상대의 마음보다 내가 관계를 대하는 기준을 먼저 정리해볼 시점입니다.",
          valueDescription:
            "연애비급과 백도화 비록은 가까운 관계에서 나를 소모하지 않고 건강한 선과 매력을 유지하는 태도를 깊이 있게 다룹니다.",
          buttonLabel: "연애비급 자세히 보기",
          secondaryLabel: "백도화 비록 읽어보기",
        };
      case "career":
        return {
          ...TEST_RESULT_CTA_MAP.tarot,
          primaryProductKey: "abundance-report",
          secondaryProductKey: "seoncheon-code-bigi",
          campaign: "tarot_career_cta",
          eyebrow: "BAEKDOHWA · 일과 방향성",
          title: "일과 진로의 갈림길에서 나에게 맞는 리듬을 먼저 확인해보세요",
          empathy:
            "열심히 움직이는데도 방향이 흐릿하게 느껴질 때는, 더 많은 노력보다 내 기질이 잘 발휘되는 구조부터 점검하는 편이 빠릅니다.",
          valueDescription:
            "선천코드 풍요 리포트는 타고난 강점과 일의 성향, 에너지가 쌓이는 선택 기준을 입체적으로 정리해 드립니다.",
          buttonLabel: "선천코드 풍요 리포트 보기",
          secondaryLabel: "선천코드 비기 보기",
        };
      case "inner-self":
      case "daily-message":
      default:
        return {
          ...TEST_RESULT_CTA_MAP.tarot,
          primaryProductKey: "birok",
          secondaryProductKey: "seoncheon-code-bigi",
          campaign: `tarot_${options.tarotCategory.replace("-", "_")}_cta`,
          eyebrow: "BAEKDOHWA · 내면의 정리",
          title: "카드가 건넨 메시지를 조금 더 고요한 시선으로 이어 읽어보세요",
          empathy:
            "마음이 복잡할수록 답을 서둘러 내리기보다, 지금 내 내면이 무엇을 말하고 있는지 천천히 들여다보는 시간이 필요합니다.",
          valueDescription:
            "백도화 비록에서는 감정, 무의식, 관계와 자기이해를 깊이 있게 다룬 칼럼을 통해 마음을 차분하게 정돈할 수 있습니다.",
          buttonLabel: "백도화 비록 읽어보기",
          secondaryLabel: "선천코드 비기 보기",
        };
    }
  }

  return TEST_RESULT_CTA_MAP[testKey];
}
