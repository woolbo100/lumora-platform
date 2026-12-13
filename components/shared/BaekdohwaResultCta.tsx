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
  const primaryProduct = config ? BAEKDOHWA_PRODUCTS[config.primaryProductKey] : null;

  useEffect(() => {
    if (!config || !primaryProduct) return;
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
  }, [config, placement, primaryProduct, tarotCategory, testKey]);

  if (!config || !primaryProduct) {
    return null;
  }

  const primaryHref = buildBaekdohwaUrl({
    productKey: primaryProduct.key,
    medium: "test_result",
    campaign: config.campaign,
    content: testKey,
  });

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

  if (compact) {
    return (
      <div ref={containerRef} className={className}>
        <div className="result-card-glow rounded-[22px] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03)_58%,rgba(12,14,28,0.22))] p-6">
          <span className="inline-flex rounded-full border border-[var(--color-secondary)]/30 bg-[var(--color-secondary)]/10 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[var(--color-secondary)]">
            BAEKDOHWA · {primaryProduct.name}
          </span>
          <h3 className="mt-3 break-keep font-display text-xl leading-snug text-[var(--foreground)]">
            {config.title}
          </h3>
          <p className="mt-2 break-keep text-sm leading-6 text-[var(--foreground-soft)]">
            {config.subtitle}
          </p>

          <div className="mt-5">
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
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={className}>
      <GlassPanel className="p-6 sm:p-8 lg:p-9">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          {primaryProduct.imageUrl ? (
            <div className="mx-auto w-full max-w-[200px] shrink-0 overflow-hidden rounded-2xl border border-white/12 bg-white/5 shadow-lg md:mx-0 md:w-40">
              <img
                src={primaryProduct.imageUrl}
                alt={primaryProduct.name}
                loading="lazy"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
          ) : null}

          <div className="flex-1 space-y-2.5">
            <span className="inline-flex rounded-full border border-[var(--color-secondary)]/30 bg-[var(--color-secondary)]/10 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[var(--color-secondary)]">
              BAEKDOHWA · {primaryProduct.name}
            </span>

            <h3 className="break-keep font-display text-2xl leading-snug text-[var(--foreground)] sm:text-[1.75rem]">
              {config.title}
            </h3>

            <p className="break-keep text-sm leading-7 text-[var(--foreground-soft)] sm:text-base">
              {config.subtitle}
            </p>

            <div className="pt-2">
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
            </div>
          </div>
        </div>
      </GlassPanel>
    </div>
  );
}
