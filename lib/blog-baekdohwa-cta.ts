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
  title: string;
  subtitle: string;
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
  title: string;
  subtitle: string;
  buttonLabel: string;
  keywords: string[];
  categories?: BlogCategory[];
  minScore: number;
};

/**
 * 블로그 주제별 맞춤 백도화 후킹 CTA 프로필 (판매 상품 8종 기준, 비록 제외)
 * - 제목 15~30자, 보조 문구 1문장 20~45자, 버튼 7~15자
 * - 관련성이 낮은 글에는 강제로 상품 CTA를 넣지 않고 생략(null) 처리
 */
const BLOG_TOPIC_PROFILES: BlogTopicProfile[] = [
  {
    id: "reunion_contact",
    productKey: "reunion-secret",
    campaign: "blog_reunion_cta",
    title: "지금 연락하면 후회할까, 기다리면 더 멀어질까?",
    subtitle: "감정에 휩쓸리기 전에 지금 피해야 할 행동과 재회를 위한 현실적인 기준을 확인해 보세요.",
    buttonLabel: "재회비방 가이드 보기",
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
    title: "이별의 원인과 다음 연애, 한 번에 정리하고 싶다면?",
    subtitle: "같은 이별을 되풀이하지 않도록 재회 판단 기준부터 흔들리지 않는 연애 방식까지 함께 확인해 보세요.",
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
    title: "마음은 분명한데, 왜 두 사람은 자꾸 어긋날까?",
    subtitle: "연애 온도차와 반복되는 갈등의 원인을 짚고, 두 사람이 오래 편안하게 만나는 현실적인 기준을 확인해 보세요.",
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
    title: "내 애착유형은 알겠는데, 왜 연애만 하면 또 흔들릴까?",
    subtitle: "칼럼의 일반 이론을 넘어, 내 애착 반응과 타고난 연애 성향이 부딪히는 지점을 리포트로 깊이 확인해 보세요.",
    buttonLabel: "내 애착·연애 리포트 보기",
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
    title: "그 사람의 애매한 침묵, 지금 어떻게 받아들여야 할까?",
    subtitle: "혼자 추측하며 지치기 전에, 관계의 신호를 읽고 주도권을 지키는 현실적인 기준을 확인해 보세요.",
    buttonLabel: "연애비급 핵심 가이드 보기",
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
    title: "사람은 바뀌는데, 왜 같은 이별이 반복될까?",
    subtitle: "내가 반복해서 끌리는 상대와 관계가 흔들리는 이유, 나에게 맞는 사랑의 기준을 확인해 보세요.",
    buttonLabel: "내 연애 패턴 심층 리포트 보기",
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
    title: "억지로 맞추지 않아도 오래 기억되는 사람은 무엇이 다를까?",
    subtitle: "잘해주고도 쉽게 식어버리는 관계에서 벗어나, 나만의 매력과 여유를 지키는 연애 기준을 확인해 보세요.",
    buttonLabel: "연애비급 매력 가이드 보기",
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
    title: "열심히 사는데도 일과 돈이 자꾸 막히는 느낌이 든다면?",
    subtitle: "내 성향에 맞는 강점과 지치지 않고 성과를 만드는 현실적인 풍요 기준을 리포트로 확인해 보세요.",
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
    productKey: "baekdohwa-report",
    campaign: "blog_seoncheon_cta",
    title: "내 사주에 담긴 연애 성향, 맞춤형 리포트로 더 깊이 본다면?",
    subtitle: "단편적인 풀이를 넘어 내 생년월일에 맞춘 연애 기질과 관계의 기준을 1:1 맞춤형 리포트로 확인해 보세요.",
    buttonLabel: "내 맞춤형 연애 리포트 보기",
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
 * 블로그 게시글별 백도화 후킹 CTA 자동 매칭 + 프론트매터 개별 지정 지원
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
    const subtitle = post.baekdohwaCtaDescription?.trim() || fallbackProfile.subtitle;
    const buttonLabel = post.baekdohwaCtaButton?.trim() || fallbackProfile.buttonLabel;

    return {
      productKey: product.key,
      productName: product.name,
      productImageUrl: product.imageUrl,
      title,
      subtitle,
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
    title: bestProfile.title,
    subtitle: bestProfile.subtitle,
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
