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
        <div className="result-card-glow rounded-[22px] border p-6">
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
              className="lumora-cta-primary inline-flex min-h-11 w-full items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition duration-200 hover:-translate-y-0.5"
            >
              {config.buttonLabel} →
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`w-full ${className}`}>
      <GlassPanel
        variant="plum"
        className="result-panel-glow p-6 transition duration-300 hover:border-[rgba(216,193,154,0.4)] sm:p-8 lg:p-10"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between lg:gap-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center md:flex-1">
            {primaryProduct.imageUrl ? (
              <div className="mx-auto w-full max-w-[200px] shrink-0 overflow-hidden rounded-2xl border border-[rgba(216,193,154,0.24)] bg-black/20 shadow-lg sm:mx-0 sm:w-36 md:w-40">
                <img
                  src={primaryProduct.imageUrl}
                  alt={primaryProduct.name}
                  loading="lazy"
                  className="aspect-[4/3] h-full w-full object-cover"
                />
              </div>
            ) : null}

            <div className="flex-1 space-y-2.5 text-left">
              <span className="inline-flex rounded-full border border-[rgba(216,193,154,0.34)] bg-[rgba(216,193,154,0.1)] px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[var(--color-label)]">
                BAEKDOHWA · {primaryProduct.name}
              </span>

              <h3 className="break-keep font-display text-2xl leading-snug text-[#FCF8F3] sm:text-[1.75rem]">
                {config.title}
              </h3>

              <p className="max-w-2xl break-keep text-sm leading-7 text-[#EFE7DC] sm:text-base">
                {config.subtitle}
              </p>
            </div>
          </div>

          <div className="shrink-0 md:pl-2">
            <a
              href={primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              onClick={handlePrimaryClick}
              className="aurora-hover-surface aurora-hover-strong lumora-cta-primary inline-flex min-h-13 w-full items-center justify-center whitespace-nowrap rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition duration-200 hover:-translate-y-0.5 md:w-auto sm:text-base"
            >
              {config.buttonLabel}
              <span className="ml-2" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </div>
      </GlassPanel>
    </div>
  );
}
