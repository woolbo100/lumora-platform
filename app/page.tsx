import type { Metadata } from "next";
import Image from "next/image";
import { HeroSplineScene } from "@/components/home/HeroSplineScene";
import { AdBanner } from "@/components/AdBanner";
import { CTAButton } from "@/components/shared/CTAButton";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { services } from "@/data/services";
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
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-center px-6 text-center sm:px-8 lg:px-12">
          {/* <div className="pointer-events-none absolute inset-x-0 top-[46%] -z-0 h-[28rem] -translate-y-1/2 opacity-46">
            <HeroSplineScene scene="https://prod.spline.design/0btuJlO8ODRyNQ1h/scene.splinecode" />
          </div> */}

          <div className="relative z-10 w-full max-w-4xl space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-[var(--foreground-muted)] opacity-80">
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
              <p className="break-keep text-lg font-medium whitespace-pre-line text-[var(--color-secondary)] sm:text-3xl">
                {"루모라, 아우라와 빛이 만나는 지점\n당신의 마음을 읽고 흐름을 비추는 공간"}
              </p>
            </div>
            <p className="mx-auto max-w-3xl text-base leading-8 text-[var(--foreground-soft)] sm:text-lg">
              루모라는 감정의 결, 분위기의 흐름, 그리고 당신만의 매력을
              더 깊고 섬세하게 비춰주는 공간입니다.
            </p>
          </div>

          <div className="relative z-10 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <CTAButton
              href="/saju"
              className="bg-[linear-gradient(135deg,rgba(255,236,236,0.98)_0%,rgba(214,194,255,0.96)_44%,rgba(142,116,255,0.95)_100%)] text-[#1c1830] shadow-[0_12px_28px_rgba(115,88,232,0.28),0_0_22px_rgba(214,194,255,0.12)] hover:brightness-102 hover:shadow-[0_14px_36px_rgba(115,88,232,0.32),0_0_28px_rgba(186,155,255,0.16)]"
            >
              나의 코드 열기
            </CTAButton>
            <CTAButton href="/blog" variant="secondary">
              연애 칼럼 보러가기
            </CTAButton>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12">
        <AdBanner className="pb-8 lg:pb-10" />
      </div>

      <section id="services" className="relative z-10 mx-auto w-full max-w-7xl bg-transparent px-6 pb-20 pt-10 sm:px-8 lg:px-12 lg:pt-14">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--foreground-muted)]">
              SIGNATURE SERVICES
            </p>
            <h2 className="font-display text-4xl text-white [text-shadow:0_0_18px_rgba(255,210,245,0.12)]">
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
      </section>
    </main >
  );
}
