import type { BlogCategory, BlogPost } from "@/types/blog";

type ServiceRecommendationItem = {
  title: string;
  href: string;
};

type ServiceRecommendationResult = {
  heading: string[];
  body?: string[];
  ctaLabel: string;
  items: ServiceRecommendationItem[];
};

type RecommendationConfig = {
  heading: string[];
  body?: string[];
  ctaLabel: string;
  items: ServiceRecommendationItem[];
};

/**
 * 루모라 무료 테스트 12종 전체 후보 매핑
 */
const TEST_BY_SLUG: Record<string, ServiceRecommendationItem> = {
  saju: { title: "선천코드 사주", href: "/saju" },
  naming: { title: "이름코드 분석", href: "/naming" },
  "love-code": { title: "러브코드 궁합 리딩", href: "/love-code" },
  "egen-vs-teto": { title: "에겐 vs 테토녀 테스트", href: "/egen-vs-teto" },
  "aura-code": { title: "오라코드 분석", href: "/aura-code" },
  tarot: { title: "타로 리딩", href: "/tarot" },
  "attachment-code": { title: "애착유형 코드", href: "/attachment-code" },
  "relationship-pattern": { title: "연애패턴 코드", href: "/relationship-pattern" },
  "reunion-test": { title: "재회 가능성 테스트", href: "/reunion-test" },
  "attraction-code": { title: "매력 코드 테스트", href: "/attraction-code" },
  dream: { title: "꿈해몽 리딩", href: "/dream" },
  emotion: { title: "감정코드 리딩", href: "/emotion" },
};

const SERVICE_MAP = {
  reunionPossibility: {
    title: "재회 가능성 리딩",
    href: "/reunion-test",
  },
  relationshipFlow: {
    title: "관계 흐름 리딩",
    href: "/love-code",
  },
  trueFeelings: {
    title: "상대의 진짜 마음 읽기",
    href: "/emotion",
  },
  innerMind: {
    title: "상대 속마음 분석",
    href: "/emotion",
  },
  contactFlow: {
    title: "연락 흐름 리딩",
    href: "/love-code",
  },
  emotionCode: {
    title: "애착유형 코드 분석",
    href: "/attachment-code",
  },
  lovePattern: {
    title: "연애패턴 코드 분석",
    href: "/relationship-pattern",
  },
  birthCodeReport: {
    title: "선천코드 사주 리딩",
    href: "/saju",
  },
  relationPossibility: {
    title: "러브코드 궁합 분석",
    href: "/love-code",
  },
  flowReading: {
    title: "타로 흐름 리딩",
    href: "/tarot",
  },
  partnerMind: {
    title: "감정코드 리딩",
    href: "/emotion",
  },
  emotionClearing: {
    title: "감정 정화 타로 리딩",
    href: "/tarot",
  },
  unconsciousPattern: {
    title: "무의식 애착유형 분석",
    href: "/attachment-code",
  },
  attractionCode: {
    title: "매력 코드 분석",
    href: "/attraction-code",
  },
  auraCode: {
    title: "오라코드 에너지 리딩",
    href: "/aura-code",
  },
  egenVsTeto: {
    title: "에겐 vs 테토녀 연애 성향",
    href: "/egen-vs-teto",
  },
  dreamReading: {
    title: "무의식 꿈해몽 리딩",
    href: "/dream",
  },
  namingCode: {
    title: "이름코드 기운 분석",
    href: "/naming",
  },
} as const;

const CATEGORY_CONFIG: Record<BlogCategory, RecommendationConfig> = {
  "romance-reunion": {
    heading: ["이 글을 읽은 분들이 많이 찾는 무료 테스트"],
    ctaLabel: "자세히 보기",
    items: [
      SERVICE_MAP.reunionPossibility,
      SERVICE_MAP.relationshipFlow,
      SERVICE_MAP.trueFeelings,
    ],
  },
  "psychology-code": {
    heading: ["혹시 지금의 관계가", "우연이 아니라 반복이라면"],
    body: ["당신의 연애와 마음의 패턴을", "조금 더 깊이 들여다볼 수 있습니다."],
    ctaLabel: "분석하러 가기",
    items: [
      SERVICE_MAP.emotionCode,
      SERVICE_MAP.lovePattern,
      SERVICE_MAP.innerMind,
    ],
  },
  "attraction-self-esteem": {
    heading: ["내 매력의 결을 알면", "관계의 여유가 달라집니다"],
    body: ["당신의 분위기와 자존감 흐름을", "차분하게 확인해보세요."],
    ctaLabel: "매력 코드 보기",
    items: [
      SERVICE_MAP.attractionCode,
      SERVICE_MAP.auraCode,
      SERVICE_MAP.egenVsTeto,
    ],
  },
  "level-up-self-development": {
    heading: ["이 글을 읽은 뒤", "나만의 기질과 흐름을 알고 싶다면"],
    body: ["타고난 성향과 지금의 에너지 리듬을", "부담 없이 점검해볼 수 있습니다."],
    ctaLabel: "리딩 보러 가기",
    items: [
      SERVICE_MAP.birthCodeReport,
      SERVICE_MAP.auraCode,
      SERVICE_MAP.namingCode,
    ],
  },
  "mind-study": {
    heading: ["반복되는 감정에는", "늘 이유가 있습니다"],
    body: ["당신의 감정과 무의식 흐름을", "조금 더 깊이 이해해보세요."],
    ctaLabel: "해석 보러 가기",
    items: [
      SERVICE_MAP.partnerMind,
      SERVICE_MAP.dreamReading,
      SERVICE_MAP.emotionClearing,
    ],
  },
};

const SIGNAL_ITEM_OVERRIDES: Array<{
  match: string[];
  items: ServiceRecommendationItem[];
}> = [
  {
    match: ["재회", "이별", "다시 만남", "전남친", "전여친", "차단", "헤어진"],
    items: [
      SERVICE_MAP.reunionPossibility,
      SERVICE_MAP.trueFeelings,
      SERVICE_MAP.relationshipFlow,
    ],
  },
  {
    match: ["에겐", "테토", "테토녀", "에겐녀", "연애성향", "연애 본능"],
    items: [
      SERVICE_MAP.egenVsTeto,
      SERVICE_MAP.attractionCode,
      SERVICE_MAP.lovePattern,
    ],
  },
  {
    match: ["매력", "매력자본", "끌림", "분위기", "아우라", "존재감", "오라"],
    items: [
      SERVICE_MAP.attractionCode,
      SERVICE_MAP.auraCode,
      SERVICE_MAP.egenVsTeto,
    ],
  },
  {
    match: ["꿈", "꿈해몽", "악몽", "무의식 신호", "수면"],
    items: [
      SERVICE_MAP.dreamReading,
      SERVICE_MAP.partnerMind,
      SERVICE_MAP.flowReading,
    ],
  },
  {
    match: ["이름", "네이밍", "이름코드", "호칭", "첫인상"],
    items: [
      SERVICE_MAP.namingCode,
      SERVICE_MAP.birthCodeReport,
      SERVICE_MAP.auraCode,
    ],
  },
  {
    match: ["연애패턴", "반복", "애착", "무의식", "심리패턴", "불안형", "회피형"],
    items: [
      SERVICE_MAP.emotionCode,
      SERVICE_MAP.lovePattern,
      SERVICE_MAP.birthCodeReport,
    ],
  },
  {
    match: ["남자심리", "속마음", "연락", "읽씹", "밀당"],
    items: [
      SERVICE_MAP.innerMind,
      SERVICE_MAP.contactFlow,
      SERVICE_MAP.emotionCode,
    ],
  },
  {
    match: ["썸", "호감", "가능성", "궁합"],
    items: [
      SERVICE_MAP.relationPossibility,
      SERVICE_MAP.flowReading,
      SERVICE_MAP.attractionCode,
    ],
  },
  {
    match: ["자존감", "감정", "불안", "회복", "애착불안", "사랑불안", "번아웃"],
    items: [
      SERVICE_MAP.partnerMind,
      SERVICE_MAP.unconsciousPattern,
      SERVICE_MAP.auraCode,
    ],
  },
];

const SIGNAL_COPY_OVERRIDES: Array<{
  match: string[];
  heading: string[];
  body?: string[];
  ctaLabel: string;
}> = [
  {
    match: ["재회", "이별", "전남친", "전여친", "차단"],
    heading: ["지금 이 관계의 흐름을", "차분하게 점검해보고 싶다면"],
    body: ["감정에 휩쓸리기 전에 현재 위치를 가볍게 확인해보세요."],
    ctaLabel: "재회 가능성 보기",
  },
  {
    match: ["매력", "매력자본", "끌림", "분위기", "아우라"],
    heading: ["내가 가진 고유한 매력의 결이", "궁금해졌다면"],
    body: ["지금의 분위기와 끌림 구조를 무료로 확인해볼 수 있습니다."],
    ctaLabel: "매력 코드 보기",
  },
  {
    match: ["연애패턴", "반복", "애착", "무의식", "심리패턴"],
    heading: ["이 글을 읽은 분들이 많이 찾는 무료 테스트"],
    ctaLabel: "패턴 분석하기",
  },
  {
    match: ["썸", "호감", "가능성", "궁합"],
    heading: ["지금 이 관계의 흐름이", "어디로 향하고 있는지 궁금하다면"],
    body: ["조금 더 깊은 해석이 도움이 될 수 있습니다."],
    ctaLabel: "분석하러 가기",
  },
  {
    match: ["자존감", "감정", "불안", "회복", "애착불안", "사랑불안"],
    heading: ["반복되는 감정에는", "늘 이유가 있습니다"],
    body: ["당신의 감정 흐름을", "조금 더 깊이 이해해보세요."],
    ctaLabel: "해석 보러 가기",
  },
];

function normalizeSignal(value: string) {
  return value.trim().toLowerCase();
}

function matchesAnyKeyword(targets: string[], keywords: string[]) {
  const normalizedTargets = targets.map(normalizeSignal);

  return keywords.some((keyword) =>
    normalizedTargets.some((target) => target.includes(normalizeSignal(keyword))),
  );
}

function collectWeightedSignals(post: BlogPost) {
  const title = post.title.trim();
  const summary = post.summary?.trim() ?? "";
  const primaryText = [title, summary, ...(post.tags ?? [])].join(" ");
  const fullText = [primaryText, post.content.trim()].join("\n");

  const splitChunks = (text: string) =>
    text
      .split(/[\s,.!?()[\]{}:;"'`~|/\\\n\r]+/)
      .map((chunk) => chunk.trim())
      .filter(Boolean);

  return {
    primary: [...(post.tags ?? []), ...splitChunks(primaryText)],
    full: [...(post.tags ?? []), ...splitChunks(fullText)],
  };
}

function resolveExplicitTests(recommendedTests?: string[]): ServiceRecommendationItem[] {
  if (!recommendedTests || recommendedTests.length === 0) {
    return [];
  }

  const seen = new Set<string>();
  const resolved: ServiceRecommendationItem[] = [];

  for (const raw of recommendedTests) {
    const slug = raw.trim().replace(/^\/+/, "").toLowerCase();
    const matched = TEST_BY_SLUG[slug];
    if (matched && !seen.has(matched.href)) {
      seen.add(matched.href);
      resolved.push(matched);
      if (resolved.length >= 3) break;
    }
  }

  return resolved;
}

export function getBlogServiceRecommendations(post: BlogPost): ServiceRecommendationResult {
  const baseConfig = CATEGORY_CONFIG[post.category];
  const explicitItems = resolveExplicitTests(post.recommendedTests);
  const signals = collectWeightedSignals(post);

  const itemOverride =
    SIGNAL_ITEM_OVERRIDES.find((entry) => matchesAnyKeyword(signals.primary, entry.match)) ??
    SIGNAL_ITEM_OVERRIDES.find((entry) => matchesAnyKeyword(signals.full, entry.match));

  const copyOverride =
    SIGNAL_COPY_OVERRIDES.find((entry) => matchesAnyKeyword(signals.primary, entry.match)) ??
    SIGNAL_COPY_OVERRIDES.find((entry) => matchesAnyKeyword(signals.full, entry.match));

  return {
    heading: copyOverride?.heading ?? baseConfig.heading,
    body: copyOverride?.body ?? baseConfig.body,
    ctaLabel: copyOverride?.ctaLabel ?? baseConfig.ctaLabel,
    items: explicitItems.length > 0 ? explicitItems : (itemOverride?.items ?? baseConfig.items),
  };
}

export const ALL_RECOMMENDABLE_TEST_SLUGS = Object.keys(TEST_BY_SLUG);
