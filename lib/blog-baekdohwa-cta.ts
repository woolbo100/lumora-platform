import {
  BAEKDOHWA_PRODUCTS,
  buildBaekdohwaUrl,
  isBaekdohwaProductKey,
  type BaekdohwaProductKey,
} from "@/lib/baekdohwa-funnel";
import type { BlogCategory, BlogPost } from "@/types/blog";

export type BlogBaekdohwaCtaResult = {
  productKey: BaekdohwaProductKey;
  productName: string;
  productImageUrl?: string;
  eyebrow: string;
  title: string;
  empathy: string;
  valueDescription: string;
  buttonLabel: string;
  campaign: string;
  href: string;
  topicId: string;
  source: "frontmatter" | "auto";
};

type BlogTopicProfile = {
  id: string;
  productKey: BaekdohwaProductKey;
  campaign: string;
  eyebrow: string;
  title: string;
  empathy: string;
  valueDescription: string;
  buttonLabel: string;
  keywords: string[];
  categories?: BlogCategory[];
  minScore: number;
};

/**
 * 블로그 주제별 맞춤 백도화 CTA 카피 프로필 (11종)
 * - 카테고리 고정이 아닌 제목·요약·태그·본문 주제를 종합 점수화하여 선정
 * - 관련성이 낮은 글에는 강제로 상품 CTA를 넣지 않고 생략(null) 처리
 */
const BLOG_TOPIC_PROFILES: BlogTopicProfile[] = [
  {
    id: "reunion_contact",
    productKey: "reunion-secret",
    campaign: "blog_reunion_cta",
    eyebrow: "BAEKDOHWA · 재회와 관계 회복",
    title: "지금 연락해도 될지 망설여진다면, 감정보다 흐름부터 정리해보세요",
    empathy:
      "이별 뒤에는 상대의 SNS나 짧은 답장 하나에도 마음이 크게 흔들려, 오히려 관계를 멀어지게 만드는 선택을 하기 쉽습니다.",
    valueDescription:
      "재회비방은 조급함을 내려놓고 상대와의 거리감·연락 타이밍·나를 지키는 태도를 차분하게 정리할 수 있도록 돕는 실전 가이드입니다.",
    buttonLabel: "재회비방 자세히 보기",
    keywords: [
      "재회",
      "전남친",
      "전여친",
      "헤어진",
      "이별 후",
      "이별후",
      "차단",
      "읽씹",
      "연락 타이밍",
      "다시 만나",
      "미련",
      "냉각기",
      "카톡 프사",
    ],
    categories: ["romance-reunion"],
    minScore: 6,
  },
  {
    id: "love_reunion_bundle",
    productKey: "love-reunion-bundle",
    campaign: "blog_love_reunion_bundle_cta",
    eyebrow: "BAEKDOHWA · 연애와 재회의 구조",
    title: "이별의 이유와 다음 연애의 기준을 한 번에 정리하고 싶다면",
    empathy:
      "단순히 다시 연락이 닿는 것만으로는 같은 이유로 다시 지치기 쉽고, 관계의 구조 자체를 이해해야 다음 장면이 달라집니다.",
    valueDescription:
      "연애·재회 비급 세트는 이별 이후의 대응 기준과 관계의 주도권을 회복하는 연애 태도를 함께 정리해 볼 수 있는 구성입니다.",
    buttonLabel: "연애·재회 비급 세트 보기",
    keywords: [
      "권태기",
      "재회 후",
      "다시 시작",
      "이별 반복",
      "헤어졌다 만나",
      "관계 회복",
      "연애와 재회",
    ],
    categories: ["romance-reunion"],
    minScore: 7,
  },
  {
    id: "compatibility_partner",
    productKey: "premium-compatibility-report",
    campaign: "blog_compatibility_cta",
    eyebrow: "BAEKDOHWA · 두 사람의 호흡",
    title: "좋아하는데도 자꾸 어긋난다면, 두 사람의 리듬 차이부터 읽어보세요",
    empathy:
      "마음이 식어서가 아니라 애정을 표현하고 받아들이는 속도가 달라서 오해가 쌓이는 관계가 생각보다 많습니다.",
    valueDescription:
      "프리미엄 궁합 리포트는 두 사람의 타고난 기질과 감정 호흡이 만나는 지점, 갈등을 줄이는 대화 기준을 차분히 짚어드립니다.",
    buttonLabel: "프리미엄 궁합 리포트 보기",
    keywords: [
      "궁합",
      "결혼",
      "배우자",
      "오래 가는 커플",
      "오래가는 커플",
      "연애 온도차",
      "온도차",
      "잘 맞는 사람",
      "이상형",
    ],
    categories: ["romance-reunion", "psychology-code"],
    minScore: 6,
  },
  {
    id: "attachment_anxiety",
    productKey: "baekdohwa-report",
    campaign: "blog_attachment_cta",
    eyebrow: "BAEKDOHWA · 애착과 연애 기질",
    title: "사랑할수록 불안해지거나 멀어지는 패턴, 내 기질의 뿌리부터 확인해보세요",
    empathy:
      "머리로는 괜찮다고 다독여도 답장이 조금만 늦어지면 불안해지거나, 반대로 가까워질수록 도망치고 싶어지는 반응은 의지만으로 바꾸기 어렵습니다.",
    valueDescription:
      "선천코드 연애 리포트는 나의 애착 반응과 타고난 연애 기질이 만나는 지점을 정리해, 관계 안에서 덜 흔들리는 기준을 세우도록 돕습니다.",
    buttonLabel: "선천코드 연애 리포트 보기",
    keywords: [
      "애착",
      "불안형",
      "회피형",
      "혼란형",
      "안정형",
      "애착불안",
      "집착",
      "버림받",
      "거절 두려움",
      "감정 기복",
    ],
    categories: ["psychology-code", "romance-reunion"],
    minScore: 6,
  },
  {
    id: "male_psychology_signals",
    productKey: "love-secret",
    campaign: "blog_male_psych_cta",
    eyebrow: "BAEKDOHWA · 관계 신호와 대화",
    title: "상대의 말과 행동 뒤에 숨은 심리, 추측 대신 구조로 읽어보세요",
    empathy:
      "답장 속도나 사소한 말투 하나에 밤새 의미를 부여하다 보면, 정작 내 매력과 여유는 점점 흐려지게 됩니다.",
    valueDescription:
      "연애비급은 상대의 심리 신호를 과잉 해석하지 않고, 자연스럽게 주도권과 편안한 거리감을 유지하는 실전 관점을 담았습니다.",
    buttonLabel: "연애비급 자세히 보기",
    keywords: [
      "남자심리",
      "남자 심리",
      "속마음",
      "썸",
      "호감 신호",
      "호감",
      "밀당",
      "연락",
      "카톡",
      "어장",
      "고백",
    ],
    categories: ["romance-reunion", "psychology-code"],
    minScore: 6,
  },
  {
    id: "repeating_love_pattern",
    productKey: "baekdohwa-report",
    campaign: "blog_love_pattern_cta",
    eyebrow: "BAEKDOHWA · 반복되는 연애 해독",
    title: "상대가 바뀌어도 비슷한 장면에서 지친다면, 나의 연애 구조를 볼 때입니다",
    empathy:
      "늘 비슷한 유형에게 끌리고 비슷한 이유로 상처받는다면, 운이 나빠서가 아니라 내가 관계를 시작하고 유지하는 패턴의 신호일 수 있습니다.",
    valueDescription:
      "선천코드 연애 리포트는 내가 반복해서 소모되는 지점과 나에게 실제로 편안한 관계의 조건을 입체적으로 정리해 드립니다.",
    buttonLabel: "선천코드 연애 리포트 보기",
    keywords: [
      "연애패턴",
      "연애 패턴",
      "반복되는 연애",
      "반복되는 관계",
      "나쁜 남자",
      "연애 실패",
      "관계 패턴",
      "사랑받는",
      "연애 습관",
    ],
    categories: ["psychology-code", "romance-reunion"],
    minScore: 6,
  },
  {
    id: "attraction_magnetic",
    productKey: "love-secret",
    campaign: "blog_attraction_cta",
    eyebrow: "BAEKDOHWA · 매력과 끌림의 기준",
    title: "애써 맞추지 않아도 오래 기억되는 사람의 분위기와 태도",
    empathy:
      "좋아하는 사람 앞에서 잘 보이고 싶어 과하게 애쓰다 보면, 오히려 내가 원래 가진 편안한 매력과 중심이 흐려지곤 합니다.",
    valueDescription:
      "연애비급은 겉모습이나 기술보다 관계 안에서 매력의 밀도를 지키는 태도, 대화의 여백, 자기중심의 기준을 정리한 가이드입니다.",
    buttonLabel: "연애비급 살펴보기",
    keywords: [
      "매력",
      "매력자본",
      "끌림",
      "분위기",
      "아우라",
      "여유",
      "여성성",
      "호감 가는",
      "자기중심",
      "존재감",
    ],
    categories: ["attraction-self-esteem", "romance-reunion"],
    minScore: 6,
  },
  {
    id: "abundance_money_career",
    productKey: "abundance-report",
    campaign: "blog_abundance_cta",
    eyebrow: "BAEKDOHWA · 풍요와 일의 리듬",
    title: "노력에 비해 흐름이 막히는 느낌이라면, 나만의 풍요 구조부터 점검해보세요",
    empathy:
      "열심히 살고 있는데도 일과 돈의 흐름이 자주 끊기거나 불안이 크다면, 무작정 더 몰아붙이기보다 내 기질이 잘 작동하는 방식을 아는 것이 먼저입니다.",
    valueDescription:
      "선천코드 풍요 리포트는 타고난 강점과 현실 감각을 바탕으로, 에너지를 소모하지 않고 성과와 풍요를 쌓는 방향을 정리합니다.",
    buttonLabel: "선천코드 풍요 리포트 보기",
    keywords: [
      "풍요",
      "돈",
      "재물",
      "수입",
      "경제",
      "부자",
      "커리어",
      "일과",
      "성공",
      "재정",
      "머니",
    ],
    categories: ["level-up-self-development"],
    minScore: 7,
  },
  {
    id: "saju_innate_code",
    productKey: "seoncheon-code-bigi",
    campaign: "blog_seoncheon_cta",
    eyebrow: "BAEKDOHWA · 선천코드 자기이해",
    title: "타고난 기질과 지금의 흐름을 하나의 지도로 정리해보고 싶다면",
    empathy:
      "남들의 기준에 맞추려 할수록 내가 어떤 사람인지 더 흐려질 때가 있습니다. 나에게 맞는 속도와 선택의 결을 아는 것이 회복의 시작입니다.",
    valueDescription:
      "선천코드 비기는 타고난 성향과 에너지의 균형, 삶과 관계에서 나를 자연스럽게 쓰는 기준을 깊이 있게 풀어낸 가이드입니다.",
    buttonLabel: "선천코드 비기 자세히 보기",
    keywords: [
      "사주",
      "선천코드",
      "타고난 기질",
      "기질",
      "운세",
      "타로",
      "이름코드",
      "오라",
    ],
    categories: ["psychology-code", "mind-study", "level-up-self-development"],
    minScore: 6,
  },
  {
    id: "self_esteem_boundaries",
    productKey: "birok",
    campaign: "blog_self_esteem_birok_cta",
    eyebrow: "BAEKDOHWA · 비록 칼럼",
    title: "괜찮은 척하며 버티는 습관, 조금 더 고요한 시선으로 풀어보고 싶다면",
    empathy:
      "눈치를 보거나 거절하지 못해 관계에서 먼저 지치는 날이 반복된다면, 나를 다그치기보다 내 마음이 보내는 신호를 차분히 읽어볼 필요가 있습니다.",
    valueDescription:
      "백도화 비록에서는 자존감, 경계선, 감정 회복과 자기이해를 깊이 있게 다룬 칼럼들을 부담 없이 이어서 읽어보실 수 있습니다.",
    buttonLabel: "백도화 비록 읽어보기",
    keywords: [
      "자존감",
      "괜찮은 척",
      "경계선",
      "거절",
      "눈치",
      "자기존중",
      "감정소모",
      "가짜 쿨함",
      "쿨한 척",
      "비교",
      "열등감",
    ],
    categories: ["attraction-self-esteem", "mind-study", "psychology-code"],
    minScore: 6,
  },
  {
    id: "mind_emotion_healing",
    productKey: "birok",
    campaign: "blog_mind_birok_cta",
    eyebrow: "BAEKDOHWA · 마음의 기록",
    title: "흔들리는 마음을 억지로 밀어내지 않고 정리하는 법이 필요하다면",
    empathy:
      "감정이 복잡한 날에는 빠른 정답보다 지금 내 마음이 왜 지쳤는지 조용히 비춰주는 문장이 더 큰 힘이 됩니다.",
    valueDescription:
      "백도화 비록은 무의식, 감정 정리, 관계와 내면의 흐름을 차분하게 탐구하는 백도화의 공식 아카이브입니다.",
    buttonLabel: "백도화 비록 보러가기",
    keywords: [
      "마음공부",
      "감정 회복",
      "감정정리",
      "감정 정리",
      "명상",
      "호흡",
      "무의식",
      "내면",
      "번아웃",
      "불안",
      "위로",
      "루틴",
    ],
    categories: ["mind-study"],
    minScore: 6,
  },
];

function countOccurrences(text: string, keyword: string): number {
  const normalizedText = text.toLowerCase();
  const normalizedKeyword = keyword.toLowerCase();
  let count = 0;
  let index = normalizedText.indexOf(normalizedKeyword);
  while (index !== -1) {
    count += 1;
    index = normalizedText.indexOf(normalizedKeyword, index + normalizedKeyword.length);
  }
  return count;
}

function scoreProfile(post: BlogPost, profile: BlogTopicProfile): number {
  const titleText = post.title || "";
  const summaryText = post.summary || "";
  const tagsText = (post.tags ?? []).join(" ");
  const contentText = post.content || "";

  let score = 0;

  for (const keyword of profile.keywords) {
    if (countOccurrences(titleText, keyword) > 0) {
      score += 5;
    }
    if (countOccurrences(tagsText, keyword) > 0) {
      score += 4;
    }
    if (countOccurrences(summaryText, keyword) > 0) {
      score += 3;
    }
    const bodyCount = countOccurrences(contentText, keyword);
    if (bodyCount > 0) {
      score += Math.min(bodyCount, 3);
    }
  }

  if (profile.categories?.includes(post.category) && score > 0) {
    score += 2;
  }

  return score;
}

/**
 * 블로그 게시글별 백도화 CTA 자동 매칭 + 프론트매터 개별 지정 지원
 * - 프론트매터 `baekdohwaProduct: "none"` 지정 시 명시적 생략
 * - 프론트매터에 유효한 상품 키 지정 시 커스텀 카피 사용
 * - 미지정 시(기존 74편 포함) 제목·태그·요약·본문 주제 점수 기반 자동 매칭
 * - 관련성 점수가 기준 미만이면 억지 노출 대신 null 반환(CTA 생략)
 */
export function resolveBlogBaekdohwaCta(post: BlogPost): BlogBaekdohwaCtaResult | null {
  const explicitProduct = post.baekdohwaProduct?.trim().toLowerCase();

  if (explicitProduct === "none" || explicitProduct === "off" || explicitProduct === "false") {
    return null;
  }

  if (explicitProduct && isBaekdohwaProductKey(explicitProduct)) {
    const product = BAEKDOHWA_PRODUCTS[explicitProduct];
    if (!product.isActive) return null;

    const fallbackProfile =
      BLOG_TOPIC_PROFILES.find((profile) => profile.productKey === explicitProduct) ??
      BLOG_TOPIC_PROFILES[BLOG_TOPIC_PROFILES.length - 1];

    const campaign = post.baekdohwaCampaign?.trim() || fallbackProfile.campaign;
    const title = post.baekdohwaCtaTitle?.trim() || fallbackProfile.title;
    const description = post.baekdohwaCtaDescription?.trim();
    const buttonLabel = post.baekdohwaCtaButton?.trim() || fallbackProfile.buttonLabel;

    return {
      productKey: product.key,
      productName: product.name,
      productImageUrl: product.imageUrl,
      eyebrow: fallbackProfile.eyebrow,
      title,
      empathy: description || fallbackProfile.empathy,
      valueDescription: description ? "" : fallbackProfile.valueDescription,
      buttonLabel,
      campaign,
      href: buildBaekdohwaUrl({
        productKey: product.key,
        medium: "blog",
        campaign,
        content: post.slug,
      }),
      topicId: `custom:${product.key}`,
      source: "frontmatter",
    };
  }

  let bestProfile: BlogTopicProfile | null = null;
  let bestScore = 0;

  for (const profile of BLOG_TOPIC_PROFILES) {
    const score = scoreProfile(post, profile);
    if (score >= profile.minScore && score > bestScore) {
      bestScore = score;
      bestProfile = profile;
    }
  }

  if (!bestProfile) {
    return null;
  }

  const product = BAEKDOHWA_PRODUCTS[bestProfile.productKey];
  if (!product.isActive) {
    return null;
  }

  return {
    productKey: product.key,
    productName: product.name,
    productImageUrl: product.imageUrl,
    eyebrow: bestProfile.eyebrow,
    title: bestProfile.title,
    empathy: bestProfile.empathy,
    valueDescription: bestProfile.valueDescription,
    buttonLabel: bestProfile.buttonLabel,
    campaign: bestProfile.campaign,
    href: buildBaekdohwaUrl({
      productKey: product.key,
      medium: "blog",
      campaign: bestProfile.campaign,
      content: post.slug,
    }),
    topicId: bestProfile.id,
    source: "auto",
  };
}
