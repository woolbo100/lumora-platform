import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { registerHooks } from "node:module";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      const target = path.join(ROOT, specifier.slice(2));
      for (const candidate of [target, `${target}.ts`, `${target}.tsx`, path.join(target, "index.ts")]) {
        if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
          return { url: pathToFileURL(candidate).href, shortCircuit: true };
        }
      }
    }
    return nextResolve(specifier, context);
  },
});

const funnel = await import("@/lib/baekdohwa-funnel");
const analytics = await import("@/lib/analytics");
const blogCta = await import("@/lib/blog-baekdohwa-cta");
const blogRecs = await import("@/lib/blog-service-recommendations");

// 1. 12종 무료 테스트 매칭 및 UTM 검증
const allTests = [
  "saju",
  "naming",
  "love-code",
  "egen-vs-teto",
  "aura-code",
  "tarot",
  "attachment-code",
  "relationship-pattern",
  "reunion-test",
  "attraction-code",
  "dream",
  "emotion",
];

assert.equal(allTests.length, 12, "Must cover all 12 tests");
assert.equal("birok" in funnel.BAEKDOHWA_PRODUCTS, false, "birok must be excluded from BAEKDOHWA_PRODUCTS");
assert.equal(funnel.VALID_BAEKDOHWA_PATHS.has("/birok"), false, "/birok must be excluded from VALID_BAEKDOHWA_PATHS");
assert.equal(funnel.BAEKDOHWA_PRODUCTS["reunion-secret"].name, "재회비방");
assert.equal(funnel.BAEKDOHWA_PRODUCTS["abundance-secret"].name, "풍요비책");
assert.equal(funnel.BAEKDOHWA_PRODUCTS["love-reunion-bundle"].name, "연애·재회 비급 세트");
for (const checkFile of [
  "lib/baekdohwa-funnel.ts",
  "lib/blog-baekdohwa-cta.ts",
  "scratch/lumora-blog-writer/SKILL.md",
  "scratch/lumora-blog-writer/references/project-contract.md",
]) {
  const txt = fs.readFileSync(path.join(ROOT, checkFile), "utf8");
  assert.equal(txt.includes("재회비첩"), false, `Old product name 재회비첩 found in ${checkFile}`);
  assert.equal(txt.includes("풍요비첩"), false, `Old product name 풍요비첩 found in ${checkFile}`);
}
const omittedTests = new Set(["dream", "emotion"]);
for (const testKey of allTests) {
  const cfg = funnel.resolveTestResultCta(testKey);
  if (omittedTests.has(testKey)) {
    assert.equal(cfg, null, `Expected CTA omitted for ${testKey}`);
    continue;
  }
  assert.ok(cfg, `Expected CTA config for ${testKey}`);
  assert.ok(cfg.title.length >= 10 && cfg.title.length <= 36, `Test CTA title length out of range (${testKey}): ${cfg.title}`);
  assert.ok(cfg.subtitle.length >= 15 && cfg.subtitle.length <= 52, `Test CTA subtitle length out of range (${testKey}): ${cfg.subtitle}`);
  assert.ok(cfg.buttonLabel.length >= 6 && cfg.buttonLabel.length <= 18, `Test CTA button length out of range (${testKey}): ${cfg.buttonLabel}`);
  const url = new URL(
    funnel.buildBaekdohwaUrl({
      productKey: cfg.primaryProductKey,
      medium: "test_result",
      campaign: cfg.campaign,
      content: testKey,
    }),
  );
  assert.equal(url.origin, "https://www.baekdohwa.com");
  assert.ok(funnel.VALID_BAEKDOHWA_PATHS.has(url.pathname), `Invalid path: ${url.pathname}`);
  assert.notEqual(url.pathname, "/birok");
  assert.equal(url.searchParams.get("utm_source"), "lumora");
  assert.equal(url.searchParams.get("utm_medium"), "test_result");
  assert.equal(url.searchParams.get("utm_campaign"), cfg.campaign);
  assert.equal(url.searchParams.get("utm_content"), testKey);
  assert.deepEqual([...url.searchParams.keys()].sort(), [
    "utm_campaign",
    "utm_content",
    "utm_medium",
    "utm_source",
  ]);
}

// 1-b. 타로 6개 카테고리별 맞춤 매칭 검증 (inner-self, daily-message는 생략)
const tarotCats = ["love", "money", "relationship", "career", "inner-self", "daily-message"];
for (const cat of tarotCats) {
  const cfg = funnel.resolveTestResultCta("tarot", { tarotCategory: cat });
  if (cat === "inner-self" || cat === "daily-message") {
    assert.equal(cfg, null, `Expected tarot ${cat} CTA omitted`);
  } else {
    assert.ok(cfg && funnel.BAEKDOHWA_PRODUCTS[cfg.primaryProductKey].isActive);
  }
}

// 2. 블로그 12종 무료 테스트 추천 후보 전체 지원 검증
assert.equal(blogRecs.ALL_RECOMMENDABLE_TEST_SLUGS.length, 12);
for (const testKey of allTests) {
  assert.ok(
    blogRecs.ALL_RECOMMENDABLE_TEST_SLUGS.includes(testKey),
    `Missing test in blog recommendations: ${testKey}`,
  );
}

// 3. 개인정보 및 민감 파라미터 보호 검증
const sensitiveSamples = [
  "https://www.lumoracode.kr/naming/result?name=%ED%99%8D%EA%B8%B8%EB%8F%99",
  "https://www.lumoracode.kr/love-code/result?myBirthDate=1995-03-01",
  "https://www.lumoracode.kr/dream/result?dream_text=%EB%B1%80%EA%BF%88",
  "https://www.lumoracode.kr/emotion/result?emotion_text=%EB%B6%88%EC%95%88%ED%95%B4%EC%9A%94",
  "https://www.lumoracode.kr/saju/result?id=abc123",
];
for (const sample of sensitiveSamples) {
  assert.equal(analytics.isSensitiveUrl(sample), true, `Expected sensitive: ${sample}`);
  const cleaned = analytics.sanitizeUrlForExternal(sample);
  assert.equal(cleaned.includes("?"), false, `Query not stripped: ${cleaned}`);
}

// 4. 비공식/미판매 URL 차단 및 공식 URL UTM 정규화 검증
assert.equal(
  funnel.normalizeBaekdohwaExternalUrl("https://www.baekdohwa.com/birok", {
    medium: "blog",
    campaign: "lead_magnet_test",
    content: "post-1",
  }),
  null,
);
assert.equal(
  funnel.normalizeBaekdohwaExternalUrl("https://www.baekdohwa.com/reports/non-existent", {
    medium: "blog",
    campaign: "lead_magnet_test",
    content: "post-1",
  }),
  null,
);
assert.equal(
  funnel.normalizeBaekdohwaExternalUrl("https://evil.example.com/reports/love-secret", {
    medium: "blog",
    campaign: "lead_magnet_test",
    content: "post-1",
  }),
  null,
);
const normalized = funnel.normalizeBaekdohwaExternalUrl(
  "https://baekdohwa.com/reports/reunion-secret?name=secret&foo=bar",
  { medium: "blog", campaign: "lead_magnet_reunion", content: "sample-post" },
);
assert.ok(normalized);
assert.equal(
  normalized.url,
  "https://www.baekdohwa.com/reports/reunion-secret?utm_source=lumora&utm_medium=blog&utm_campaign=lead_magnet_reunion&utm_content=sample-post",
);

// 5. 기존 블로그 74편 전체 자동 매칭 전수 검증
function parseSimplePost(filePath, category) {
  const raw = fs.readFileSync(filePath, "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const end = raw.indexOf("\n---\n", 4);
  const fm = {};
  const body = end !== -1 ? raw.slice(end + 5).trim() : raw;
  if (end !== -1) {
    for (const line of raw.slice(4, end).split("\n")) {
      const idx = line.indexOf(":");
      if (idx !== -1) {
        const k = line.slice(0, idx).trim();
        const v = line.slice(idx + 1).trim().replace(/^["']|["']$/g, "");
        fm[k] = v;
      }
    }
  }
  const tags = (fm.tags || "")
    .replace(/^\[|\]$/g, "")
    .split(",")
    .map((s) => s.trim().replace(/^["']|["']$/g, ""))
    .filter(Boolean);
  return {
    slug: fm.slug || path.basename(filePath, ".md"),
    title: fm.title || path.basename(filePath, ".md"),
    category,
    tags,
    status: fm.status || "published",
    summary: fm.summary || fm.excerpt || null,
    content: body,
    publishedAt: fm.publishedAt || fm.date || "1970-01-01",
  };
}

const blogRoot = path.join(ROOT, "content", "blog");
const categories = [
  "romance-reunion",
  "psychology-code",
  "attraction-self-esteem",
  "level-up-self-development",
  "mind-study",
];

const posts = [];
for (const cat of categories) {
  const dir = path.join(blogRoot, cat);
  if (!fs.existsSync(dir)) continue;
  for (const file of fs.readdirSync(dir)) {
    if (file.endsWith(".md")) {
      posts.push(parseSimplePost(path.join(dir, file), cat));
    }
  }
}

assert.equal(posts.length, 74, `Expected 74 posts, got ${posts.length}`);

const counts = {};
const omitted = [];
const matchedByTopic = {};
const allBlogMatches = [];

for (const post of posts) {
  const cta = blogCta.resolveBlogBaekdohwaCta(post);
  const recs = blogRecs.getBlogServiceRecommendations(post);
  assert.ok(recs.items.length >= 1, `No free test recommendation for ${post.slug}`);

  if (!cta) {
    counts["(생략)"] = (counts["(생략)"] || 0) + 1;
    omitted.push({ category: post.category, slug: post.slug, title: post.title });
    allBlogMatches.push({ category: post.category, slug: post.slug, title: post.title, product: "(생략)", topicId: "-" });
    continue;
  }

  const parsedUrl = new URL(cta.href);
  assert.equal(parsedUrl.searchParams.get("utm_source"), "lumora");
  assert.equal(parsedUrl.searchParams.get("utm_medium"), "blog");
  assert.equal(parsedUrl.searchParams.get("utm_content"), post.slug);
  assert.ok(!allTests.includes(parsedUrl.searchParams.get("utm_content")), `Blog utm_content collides with test slug: ${post.slug}`);

  counts[cta.productName] = (counts[cta.productName] || 0) + 1;
  if (!matchedByTopic[cta.topicId]) {
    matchedByTopic[cta.topicId] = {
      productName: cta.productName,
      campaign: cta.campaign,
      title: cta.title,
      subtitle: cta.subtitle,
      buttonLabel: cta.buttonLabel,
      samplePost: `${post.slug} (${post.title})`,
    };
  }
  allBlogMatches.push({
    category: post.category,
    slug: post.slug,
    title: post.title,
    product: cta.productName,
    topicId: cta.topicId,
  });
}

console.log("=== ALL STEP 18 AUTOMATED ASSERTIONS PASSED ===");
console.log("Total posts verified:", posts.length);
console.log("Product counts:", JSON.stringify(counts, null, 2));
console.log("Distinct topic profiles matched:", Object.keys(matchedByTopic).length);
console.log("Omitted posts:", JSON.stringify(omitted, null, 2));
console.log("Topic samples:", JSON.stringify(matchedByTopic, null, 2));
