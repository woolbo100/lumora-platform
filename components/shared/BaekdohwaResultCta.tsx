"use client";

import { useEffect, useRef } from "react";

import { GlassPanel } from "@/components/shared/GlassPanel";
import type { TarotCategoryKey } from "@/data/tarotCards";
import { trackLumoraEvent } from "@/lib/analytics";
import {
  BAEKDOHWA_PRODUCTS,
  buildBaekdohwaUrl,
  resolveTestResultCta,
  type LumoraTestKey,
} from "@/lib/baekdohwa-funnel";

type BaekdohwaResultCtaProps = {
  testKey: LumoraTestKey;
  tarotCategory?: TarotCategoryKey;
  placement?: string;
  compact?: boolean;
  className?: string;
};

export function BaekdohwaResultCta({
  testKey,
  tarotCategory,
  placement = "test_result_bottom",
  compact = false,
  className = "",
}: BaekdohwaResultCtaProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const impressionTrackedRef = useRef(false);

  const config = resolveTestResultCta(testKey, { tarotCategory });
  const primaryProduct = BAEKDOHWA_PRODUCTS[config.primaryProductKey];
  const secondaryProduct = BAEKDOHWA_PRODUCTS[config.secondaryProductKey];

  const primaryHref = buildBaekdohwaUrl({
    productKey: primaryProduct.key,
    medium: "test_result",
    campaign: config.campaign,
    content: testKey,
  });

  const secondaryHref =
    secondaryProduct && secondaryProduct.key !== primaryProduct.key
      ? buildBaekdohwaUrl({
          productKey: secondaryProduct.key,
          medium: "test_result",
          campaign: `${config.campaign}_sub`,
          content: testKey,
        })
      : null;

  useEffect(() => {
    const node = containerRef.current;
    if (!node || impressionTrackedRef.current) return;

    const fireImpression = () => {
      if (impressionTrackedRef.current) return;
      impressionTrackedRef.current = true;
      trackLumoraEvent(
        "baekdohwa_cta_impression",
        {
          test_key: testKey,
          product_key: primaryProduct.key,
          campaign: config.campaign,
          placement,
          utm_medium: "test_result",
          utm_campaign: config.campaign,
          utm_content: testKey,
          ...(tarotCategory ? { tarot_category: tarotCategory } : {}),
        },
        { dedupeKey: `cta_imp:test:${testKey}:${config.campaign}:${placement}` },
      );
    };

    if (typeof IntersectionObserver === "undefined") {
      fireImpression();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          fireImpression();
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [config.campaign, placement, primaryProduct.key, tarotCategory, testKey]);

  const handlePrimaryClick = () => {
    trackLumoraEvent("baekdohwa_cta_click", {
      test_key: testKey,
      product_key: primaryProduct.key,
      campaign: config.campaign,
      placement,
      utm_medium: "test_result",
      utm_campaign: config.campaign,
      utm_content: testKey,
      ...(tarotCategory ? { tarot_category: tarotCategory } : {}),
    });
  };

  const handleSecondaryClick = () => {
    if (!secondaryProduct) return;
    trackLumoraEvent("baekdohwa_cta_click", {
      test_key: testKey,
      product_key: secondaryProduct.key,
      campaign: `${config.campaign}_sub`,
      placement: `${placement}_secondary`,
      utm_medium: "test_result",
      utm_campaign: `${config.campaign}_sub`,
      utm_content: testKey,
      ...(tarotCategory ? { tarot_category: tarotCategory } : {}),
    });
  };

  if (compact) {
    return (
      <div ref={containerRef} className={className}>
        <div className="rounded-[24px] border border-[#e7d4ff]/20 bg-[linear-gradient(155deg,rgba(45,27,78,0.72),rgba(20,16,38,0.88))] p-6 shadow-[0_14px_40px_rgba(18,12,38,0.35)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[var(--color-secondary)]/85">
            {config.eyebrow}
          </p>
          <h3 className="mt-2.5 font-display text-xl leading-snug text-[var(--foreground)]">
            {config.title}
          </h3>
          <p className="mt-3 text-sm leading-7 text-[var(--foreground-soft)]">
            {config.empathy}
          </p>
          <p className="mt-2.5 text-sm leading-7 text-[var(--foreground-muted)]">
            {config.valueDescription}
          </p>

          <div className="mt-5 flex flex-col gap-2.5">
            <a
              href={primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              onClick={handlePrimaryClick}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-[rgba(235,214,255,0.45)] bg-[linear-gradient(135deg,rgba(247,232,255,0.96),rgba(205,176,255,0.92)_52%,rgba(147,114,242,0.94))] px-5 py-2.5 text-sm font-semibold text-[#1d1733] shadow-[0_10px_24px_rgba(104,76,204,0.28)] transition duration-200 hover:-translate-y-0.5 hover:brightness-105"
            >
              {config.buttonLabel} →
            </a>
            {secondaryHref && config.secondaryLabel ? (
              <a
                href={secondaryHref}
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                onClick={handleSecondaryClick}
                className="inline-flex items-center justify-center py-1.5 text-xs font-medium text-[var(--color-secondary)]/80 transition hover:text-[var(--color-secondary)]"
              >
                {config.secondaryLabel} →
              </a>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={className}>
      <GlassPanel className="relative overflow-hidden border-[#e7d4ff]/22 bg-[linear-gradient(145deg,rgba(43,27,74,0.74),rgba(18,15,35,0.9))] p-6 sm:p-8 lg:p-9">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(232,201,155,0.16),transparent_36%),radial-gradient(circle_at_bottom_left,rgba(168,121,255,0.18),transparent_38%)]" />

        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          {primaryProduct.imageUrl ? (
            <div className="mx-auto w-full max-w-[220px] shrink-0 overflow-hidden rounded-2xl border border-white/12 bg-white/5 shadow-lg md:mx-0 md:w-44">
              <img
                src={primaryProduct.imageUrl}
                alt={primaryProduct.name}
                loading="lazy"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
          ) : null}

          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex rounded-full border border-[var(--color-secondary)]/30 bg-[var(--color-secondary)]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                {config.eyebrow}
              </span>
              <span className="text-xs text-[var(--foreground-muted)]">
                {primaryProduct.name}
              </span>
            </div>

            <h3 className="font-display text-2xl leading-snug text-[var(--foreground)] sm:text-[1.75rem]">
              {config.title}
            </h3>

            <p className="text-sm leading-7 text-[var(--foreground-soft)] sm:text-base">
              {config.empathy}
            </p>
            <p className="text-sm leading-7 text-[var(--foreground-muted)]">
              {config.valueDescription}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={primaryHref}
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                onClick={handlePrimaryClick}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[rgba(235,214,255,0.48)] bg-[linear-gradient(135deg,rgba(255,239,246,0.97),rgba(214,191,255,0.95)_48%,rgba(147,114,242,0.95))] px-6 py-3 text-sm font-semibold tracking-wide text-[#1c1732] shadow-[0_12px_28px_rgba(104,76,204,0.28)] transition duration-200 hover:-translate-y-0.5 hover:brightness-105"
              >
                {config.buttonLabel} →
              </a>

              {secondaryHref && config.secondaryLabel ? (
                <a
                  href={secondaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  onClick={handleSecondaryClick}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-medium text-[var(--foreground-soft)] transition hover:border-white/25 hover:bg-white/10 hover:text-white"
                >
                  {config.secondaryLabel} →
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </GlassPanel>
    </div>
  );
}
