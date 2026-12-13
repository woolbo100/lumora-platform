#!/usr/bin/env python3
"""Validate a LUMORA Markdown post against the current site contract."""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path
from urllib.parse import parse_qs, urlparse

REQUIRED = {
    "title",
    "slug",
    "category",
    "tags",
    "summary",
    "metaDescription",
    "publishedAt",
    "imageUrl",
    "imageAltText",
    "status",
}
CATEGORIES = {
    "romance-reunion",
    "psychology-code",
    "attraction-self-esteem",
    "level-up-self-development",
    "mind-study",
}
VALID_TESTS = {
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
}
VALID_LEAD_MAGNETS = {
    "reunion-sns-kakao-strategy",
    "love-pattern-attachment-self-check",
    "magnetic-woman-attraction-capital",
}
VALID_BAEKDOHWA_PRODUCTS = {
    "baekdohwa-report",
    "abundance-report",
    "premium-compatibility-report",
    "seoncheon-code-bigi",
    "love-secret",
    "reunion-secret",
    "abundance-secret",
    "love-reunion-bundle",
    "none",
}
VALID_BAEKDOHWA_PATHS = {
    "/reports/baekdohwa-report",
    "/reports/abundance-report",
    "/reports/premium-compatibility-report",
    "/reports/seoncheon-code-bigi",
    "/reports/love-secret",
    "/reports/reunion-secret",
    "/reports/abundance-secret",
    "/reports/love-reunion-bundle",
}
SENSITIVE_QUERY_KEYS = {
    "name",
    "mybirthdate",
    "partnerbirthdate",
    "birthdate",
    "birth",
    "dream_text",
    "emotion_text",
    "email",
    "phone",
    "id",
}
FORBIDDEN_BRAND_RE = re.compile(r"(자명스쿨|jamyung)", re.IGNORECASE)
HYPE_COPY_RE = re.compile(r"(100%\s*재회|무조건\s*재회|재물운\s*보장|반드시\s*재회)")
EXTERNAL_URL_RE = re.compile(r"https?://[^\s)\"'>]+")
IMAGE_RE = re.compile(r"!\[([^\]]+)\]\((/images/[^)]+)\)")
LINK_RE = re.compile(r"\[([^\]]+)\]\(/blog/([a-z0-9-]+)\)")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--root", type=Path, default=Path.cwd())
    parser.add_argument("--post", type=Path, required=True)
    parser.add_argument("--require-body-images", type=int, default=2)
    parser.add_argument("--require-links", type=int, default=2)
    return parser.parse_args()


def parse_post(path: Path) -> tuple[dict[str, str], str]:
    text = path.read_text(encoding="utf-8-sig").replace("\r\n", "\n")
    if not text.startswith("---\n") or "\n---\n" not in text[4:]:
        raise ValueError("Post must start with closed frontmatter delimiters.")
    end = text.index("\n---\n", 4)
    data: dict[str, str] = {}
    for line in text[4:end].splitlines():
        key, separator, value = line.partition(":")
        if separator:
            data[key.strip()] = value.strip().strip("\"'")
    return data, text[end + 5 :].strip()


def all_slugs(content_root: Path) -> dict[str, Path]:
    result: dict[str, Path] = {}
    for path in content_root.glob("*/*.md"):
        try:
            data, _ = parse_post(path)
        except (OSError, ValueError):
            continue
        result[data.get("slug", path.stem)] = path
    return result


def main() -> int:
    args = parse_args()
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    root = args.root.resolve()
    post = args.post if args.post.is_absolute() else root / args.post
    errors: list[str] = []
    warnings: list[str] = []

    if not post.is_file():
        raise SystemExit(f"Post not found: {post}")
    try:
        data, body = parse_post(post)
    except ValueError as exc:
        raise SystemExit(str(exc)) from exc

    missing = sorted(REQUIRED - data.keys())
    if missing:
        errors.append(f"Missing frontmatter fields: {', '.join(missing)}")
    slug = data.get("slug", "")
    category = data.get("category", "")
    if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", slug):
        errors.append("slug must be lowercase kebab-case.")
    if category not in CATEGORIES:
        errors.append(f"Unsupported category: {category}")
    expected_parent = root / "content" / "blog" / category
    if category and post.parent.resolve() != expected_parent.resolve():
        errors.append(f"Post must be stored under {expected_parent}")
    if slug and post.stem != slug:
        errors.append("Post filename must match slug.")
    if data.get("status") != "published":
        errors.append("status must be published for production deployment.")
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", data.get("publishedAt", "")):
        errors.append("publishedAt must be YYYY-MM-DD.")
    if body.startswith("# ") or "\n# " in body:
        errors.append("Body must not contain H1; the page renders the title as H1.")
    if re.search(r"(?m)^> ", body):
        errors.append("Blockquotes are unsupported by the current renderer.")
    if "|---" in body or "```" in body:
        errors.append("Tables and code fences are unsupported by the current renderer.")

    image_paths = [match.group(2) for match in IMAGE_RE.finditer(body)]
    if len(image_paths) < args.require_body_images:
        errors.append(f"Expected at least {args.require_body_images} body images.")
    cover = data.get("imageUrl", "")
    for image_path in [cover, *image_paths]:
        if not image_path.startswith(f"/images/{category}/") or not image_path.endswith(".webp"):
            errors.append(f"Invalid image path: {image_path}")
            continue
        disk_path = root / "public" / image_path.lstrip("/")
        if not disk_path.is_file():
            errors.append(f"Image file does not exist: {disk_path}")
    if cover in image_paths:
        errors.append("Cover image must not be duplicated in the body.")

    slugs = all_slugs(root / "content" / "blog")
    links = list(LINK_RE.finditer(body))
    if len(links) < args.require_links:
        errors.append(f"Expected at least {args.require_links} internal links.")
    for match in links:
        target = match.group(2)
        if target == slug:
            errors.append("Post must not link to itself.")
        elif target not in slugs:
            errors.append(f"Internal link target does not exist: {target}")
    related_heading = body.rfind("## 함께 읽으면 좋은 글")
    if related_heading == -1:
        errors.append("Missing final '함께 읽으면 좋은 글' section.")
    elif any(match.start() < related_heading for match in links):
        errors.append("All internal links must be placed in the final related-links section.")
    if related_heading != -1 and body[related_heading:].count("\n## "):
        errors.append("The related-links section must be the final H2.")

    char_count = len(re.sub(r"\s+", "", body))
    if char_count < 1800:
        warnings.append(f"Body is short for a deep article: {char_count} non-space characters.")
    if len(data.get("metaDescription", "")) > 160:
        warnings.append("metaDescription exceeds 160 characters.")

    # STEP 18: 퍼널·CTA·브랜드 분리·UTM·개인정보 보호 검증
    full_text = "\n".join(data.values()) + "\n" + body
    if FORBIDDEN_BRAND_RE.search(full_text):
        errors.append("Forbidden brand reference detected (자명스쿨 / jamyung is strictly separated).")

    raw_tests = data.get("recommendedTests", "")
    if raw_tests:
        parsed_tests = [
            item.strip().strip("\"'").lstrip("/")
            for item in raw_tests.strip("[]").split(",")
            if item.strip()
        ]
        invalid_tests = [t for t in parsed_tests if t not in VALID_TESTS]
        if invalid_tests:
            errors.append(f"Unsupported recommendedTests: {', '.join(invalid_tests)}")

    lead_slug = data.get("leadMagnetSlug", "")
    if lead_slug and lead_slug not in VALID_LEAD_MAGNETS:
        errors.append(f"Unsupported leadMagnetSlug: {lead_slug}")

    bdh_product = data.get("baekdohwaProduct", "")
    if bdh_product == "birok":
        errors.append("baekdohwaProduct 'birok' is disallowed; use a purchasable product or 'none'.")
    elif bdh_product and bdh_product not in VALID_BAEKDOHWA_PRODUCTS:
        errors.append(f"Unsupported baekdohwaProduct: {bdh_product}")

    bdh_campaign = data.get("baekdohwaCampaign", "")
    if bdh_campaign:
        if not re.fullmatch(r"[a-z0-9_-]+", bdh_campaign):
            errors.append("baekdohwaCampaign must use lowercase alphanumeric, underscore, or hyphen.")
        elif not bdh_campaign.startswith("blog_"):
            warnings.append("baekdohwaCampaign should start with 'blog_' to separate blog from test_result.")

    cta_title = data.get("baekdohwaCtaTitle", "")
    cta_desc = data.get("baekdohwaCtaDescription", "")
    cta_btn = data.get("baekdohwaCtaButton", "")
    cta_copy = " ".join([cta_title, cta_desc, cta_btn])
    if HYPE_COPY_RE.search(cta_copy):
        errors.append("CTA copy must not contain fear-mongering or guaranteed outcome claims.")
    if cta_title and len(cta_title) > 38:
        warnings.append(f"baekdohwaCtaTitle is long ({len(cta_title)} chars); aim for 15-30 chars.")
    if cta_desc and len(cta_desc) > 60:
        warnings.append(f"baekdohwaCtaDescription is long ({len(cta_desc)} chars); keep to 1 concise sentence (20-45 chars).")
    if cta_btn and len(cta_btn) > 20:
        warnings.append(f"baekdohwaCtaButton is long ({len(cta_btn)} chars); aim for 7-15 chars.")

    for raw_url in EXTERNAL_URL_RE.findall(full_text):
        parsed = urlparse(raw_url)
        host = (parsed.hostname or "").lower()
        qs = {k.lower(): v for k, v in parse_qs(parsed.query).items()}
        leaked_keys = [k for k in qs if k in SENSITIVE_QUERY_KEYS]
        if leaked_keys:
            errors.append(f"Sensitive query parameter in external URL ({raw_url}): {', '.join(leaked_keys)}")
        if host in {"baekdohwa.com", "www.baekdohwa.com"}:
            if host != "www.baekdohwa.com":
                errors.append(f"Baekdohwa URL must use canonical host https://www.baekdohwa.com: {raw_url}")
            norm_path = parsed.path.rstrip("/") or "/"
            if norm_path not in VALID_BAEKDOHWA_PATHS:
                errors.append(f"Unverified Baekdohwa product path: {norm_path}")
            if qs.get("utm_source") != ["lumora"] or qs.get("utm_medium") != ["blog"]:
                errors.append(f"Baekdohwa blog link must include utm_source=lumora&utm_medium=blog: {raw_url}")
            if not qs.get("utm_campaign") or qs.get("utm_content") != [slug]:
                errors.append(f"Baekdohwa blog link must include utm_campaign and utm_content={slug}: {raw_url}")

    for warning in warnings:
        print(f"WARNING: {warning}")
    if errors:
        for error in errors:
            print(f"ERROR: {error}")
        return 1
    print(
        f"OK: {post.relative_to(root)} | {char_count} chars | "
        f"{len(image_paths)} body images | {len(links)} internal links"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
