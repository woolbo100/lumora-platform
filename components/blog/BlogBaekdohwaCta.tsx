"use client";

import { useEffect, useRef } from "react";

import { GlassPanel } from "@/components/shared/GlassPanel";
import { trackLumoraEvent } from "@/lib/analytics";
import type { BlogBaekdohwaCtaResult } from "@/lib/blog-baekdohwa-cta";

type BlogBaekdohwaCtaProps = {
  postSlug: string;
  cta: BlogBaekdohwaCtaResult;
};

export function BlogBaekdohwaCta({ postSlug, cta }: BlogBaekdohwaCtaProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const impressionTrackedRef = useRef(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || impressionTrackedRef.current) return;

    const fireImpression = () => {
      if (impressionTrackedRef.current) return;
      impressionTrackedRef.current = true;
      trackLumoraEvent(
        "baekdohwa_cta_impression",
        {
          post_slug: postSlug,
          product_key: cta.productKey,
          campaign: cta.campaign,
          placement: "blog_post_bottom",
          utm_medium: "blog",
          utm_campaign: cta.campaign,
          utm_content: postSlug,
        },
        { dedupeKey: `cta_imp:blog:${postSlug}:${cta.campaign}` },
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
  }, [cta.campaign, cta.productKey, postSlug]);

  const handleClick = () => {
    trackLumoraEvent("baekdohwa_cta_click", {
      post_slug: postSlug,
      product_key: cta.productKey,
      campaign: cta.campaign,
      placement: "blog_post_bottom",
      utm_medium: "blog",
      utm_campaign: cta.campaign,
      utm_content: postSlug,
    });
  };

  return (
    <div ref={containerRef}>
      <GlassPanel className="relative overflow-hidden border-[#e7d4ff]/20 bg-[linear-gradient(145deg,rgba(43,27,74,0.72),rgba(18,15,35,0.88))] p-6 sm:p-8 lg:p-10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(232,201,155,0.16),transparent_36%),radial-gradient(circle_at_bottom_left,rgba(168,121,255,0.18),transparent_36%)]" />

        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          {cta.productImageUrl ? (
            <div className="mx-auto w-full max-w-[220px] shrink-0 overflow-hidden rounded-2xl border border-white/12 bg-white/5 shadow-lg md:mx-0 md:w-44">
              <img
                src={cta.productImageUrl}
                alt={cta.productName}
                loading="lazy"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
          ) : null}

          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex rounded-full border border-[var(--color-secondary)]/30 bg-[var(--color-secondary)]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                {cta.eyebrow}
              </span>
              <span className="text-xs text-[var(--foreground-muted)]">
                {cta.productName}
              </span>
            </div>

            <h2 className="font-display text-2xl leading-snug text-[var(--foreground)] sm:text-[1.85rem]">
              {cta.title}
            </h2>

            <p className="text-sm leading-7 text-[var(--foreground-soft)] sm:text-base">
              {cta.empathy}
            </p>

            {cta.valueDescription ? (
              <p className="text-sm leading-7 text-[var(--foreground-muted)]">
                {cta.valueDescription}
              </p>
            ) : null}

            <div className="pt-2">
              <a
                href={cta.href}
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                onClick={handleClick}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[rgba(235,214,255,0.48)] bg-[linear-gradient(135deg,rgba(255,239,246,0.97),rgba(214,191,255,0.95)_48%,rgba(147,114,242,0.95))] px-6 py-3 text-sm font-semibold tracking-wide text-[#1c1732] shadow-[0_12px_28px_rgba(104,76,204,0.28)] transition duration-200 hover:-translate-y-0.5 hover:brightness-105"
              >
                {cta.buttonLabel} →
              </a>
            </div>
          </div>
        </div>
      </GlassPanel>
    </div>
  );
}
