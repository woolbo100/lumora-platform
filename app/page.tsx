import type { Metadata } from "next";
import Image from "next/image";
import { HeroSplineScene } from "@/components/home/HeroSplineScene";
import { AdBanner } from "@/components/AdBanner";
import { CTAButton } from "@/components/shared/CTAButton";
import { GlassPanel } from "@/components/shared/GlassPanel";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { services } from "@/data/services";
import { buildBaekdohwaBrandUrl } from "@/lib/baekdohwa-funnel";
import { createPublicPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPublicPageMetadata({
  title: "LUMORA | 마음 코드 해석 플랫폼",
  description:
    "타로리딩, 애착유형 분석, 관계 흐름 해석과 감정 해석을 통해 내 마음의 패턴을 읽어주는 루모라 플랫폼입니다.",
  path: "/",
});

export default function Home() {
  const serviceItems = services.filter((service) => service.type === "service");
  const blogItem = services.find((service) => service.type === "blog");

  return (
    <main className="relative z-0 flex min-h-screen w-full flex-col overflow-hidden">
      {/* 전역 PageBackground가 layout.tsx에서 렌더링되므로 여기서는 제거함 */}
      <section className="relative z-0 flex w-full flex-1 items-center justify-center overflow-visible pb-28 pt-32 lg:pb-36 lg:pt-48">
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-center px-5 text-center sm:px-8 lg:px-12">
          {/* <div className="pointer-events-none absolute inset-x-0 top-[46%] -z-0 h-[28rem] -translate-y-1/2 opacity-46">
            <HeroSplineScene scene="https://prod.spline.design/0btuJlO8ODRyNQ1h/scene.splinecode" />
          </div> */}

          <div className="relative z-10 w-full max-w-4xl space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-label)]">
              AURA · LIGHT · ENERGY
            </p>
            <div className="space-y-4">
              <h1 className="font-display text-[var(--foreground)] [text-shadow:0_0_30px_rgba(255,210,245,0.12)]">
                <span className="inline-block text-6xl bg-[linear-gradient(to_right,#6d28d9_0%,#c4b5fd_25%,#fff_50%,#c4b5fd_75%,#6d28d9_100%)] bg-clip-text font-bold tracking-[0.1em] text-transparent bg-[length:200%_auto] [animation:lumoraShimmer_10s_linear_infinite] leading-tight sm:text-7xl lg:text-8xl">
                  LUMORA
                </span>
                <br />
                <span className="inline-block mt-2 break-keep text-[1.75rem] font-medium tracking-tighter opacity-95 leading-[1.2] sm:text-6xl lg:text-6xl">
                  보이지 않는 끌림의 구조
                </span>
              </h1>
              <p className="break-keep text-lg font-medium whitespace-pre-line text-[var(--color-emphasis)] sm:text-3xl">
                {"루모라, 아우라와 빛이 만나는 지점\n당신의 마음을 읽고 흐름을 비추는 공간"}
              </p>
            </div>
            <p className="mx-auto max-w-3xl break-keep text-base leading-8 text-[var(--foreground-soft)] sm:text-lg">
              루모라는 감정의 결, 분위기의 흐름, 그리고 당신만의 매력을
              더 깊고 섬세하게 비춰줍니다.
            </p>
          </div>

          <div className="relative z-10 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <CTAButton href="/#services">
              나의 코드 열기
            </CTAButton>
            <CTAButton href="/blog" variant="secondary">
              연애 칼럼 보러가기
            </CTAButton>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <AdBanner className="pb-8 lg:pb-10" />
      </div>

      <section id="services" className="relative z-10 mx-auto w-full max-w-7xl bg-transparent px-5 pb-20 pt-10 sm:px-8 lg:px-12 lg:pt-14">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-label)]">
              SIGNATURE SERVICES
            </p>
            <h2 className="font-display text-4xl text-[var(--foreground)] [text-shadow:0_0_18px_rgba(255,210,245,0.12)]">
              당신의 에너지와 매력 흐름을 해석하는 시그니처 리추얼
            </h2>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {serviceItems.map((service) => (
            <ServiceCard key={service.href} {...service} />
          ))}
        </div>

        {blogItem ? (
          <div className="mt-8">
            <ServiceCard {...blogItem} />
          </div>
        ) : null}

        <div className="mt-6">
          <a
            href={buildBaekdohwaBrandUrl({
              medium: "home",
              campaign: "home_brand_card",
              content: "home",
            })}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="백도화 공식 홈페이지 새 탭으로 열기"
            className="group block h-full w-full"
          >
            <GlassPanel
              variant="plum"
              className="result-panel-glow aurora-hover-surface aurora-hover-soft flex min-h-[124px] flex-col p-5 transition duration-300 hover:-translate-y-1.5 hover:border-[rgba(216,193,154,0.42)] sm:min-h-[132px] sm:p-6"
            >
              <div className="mb-4 flex flex-nowrap items-start justify-between gap-3">
                <span className="truncate text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-label)]">
                  BAEKDOHWA · 백도화
                </span>
              </div>

              <div className="max-w-3xl space-y-2.5 text-left">
                <h3 className="break-keep font-display text-2xl text-[#FCF8F3] sm:text-3xl">
                  나를 이해하고, 사랑의 방향을 다시 쓰다.
                </h3>
                <p className="break-keep text-sm leading-6 text-[#EFE7DC]">
                  왜 나는 늘 비슷한 사랑과 고민을 반복할까? 무료 테스트를 넘어, 내 기질과 관계의 원인을 심층 리포트와 가이드로 확인해 보세요.
                </p>
              </div>

              <div className="mt-auto pt-5">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-label)] transition duration-300 group-hover:translate-x-1 group-hover:text-[#F2DEC0]">
                  백도화 심층 리포트 보기
                  <span aria-hidden="true">→</span>
                </span>
              </div>
            </GlassPanel>
          </a>
        </div>
      </section>
    </main >
  );
}
