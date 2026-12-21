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
    <div ref={containerRef} className="w-full">
      <GlassPanel
        variant="plum"
        className="result-panel-glow p-6 transition duration-300 hover:border-[rgba(216,193,154,0.4)] sm:p-8 lg:p-10"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between lg:gap-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center md:flex-1">
            {cta.productImageUrl ? (
              <div className="mx-auto w-full max-w-[200px] shrink-0 overflow-hidden rounded-2xl border border-[rgba(216,193,154,0.24)] bg-black/20 shadow-lg sm:mx-0 sm:w-36 md:w-40">
                <img
                  src={cta.productImageUrl}
                  alt={cta.productName}
                  loading="lazy"
                  className="aspect-[4/3] h-full w-full object-cover"
                />
              </div>
            ) : null}

            <div className="flex-1 space-y-2.5 text-left">
              <span className="inline-flex rounded-full border border-[rgba(216,193,154,0.34)] bg-[rgba(216,193,154,0.1)] px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[var(--color-label)]">
                BAEKDOHWA · {cta.productName}
              </span>

              <h2 className="break-keep font-display text-2xl leading-snug text-[#FCF8F3] sm:text-[1.75rem]">
                {cta.title}
              </h2>

              <p className="max-w-2xl break-keep text-sm leading-7 text-[#EFE7DC] sm:text-base">
                {cta.subtitle}
              </p>
            </div>
          </div>

          <div className="shrink-0 md:pl-2">
            <a
              href={cta.href}
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              onClick={handleClick}
              className="aurora-hover-surface aurora-hover-strong lumora-cta-primary inline-flex min-h-13 w-full items-center justify-center whitespace-nowrap rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition duration-200 hover:-translate-y-0.5 md:w-auto sm:text-base"
            >
              {cta.buttonLabel}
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
