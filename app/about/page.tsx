import type { Metadata } from "next";
import { CTAButton } from "@/components/shared/CTAButton";
import { GlassPanel } from "@/components/shared/GlassPanel";
import { createPublicPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPublicPageMetadata({
  title: "LUMORA 소개 | 감정과 관계를 이해하는 마음 코드 플랫폼",
  description:
    "LUMORA는 타로 리딩, 애착유형 분석, 연애패턴 코드, 재회 가능성 테스트 등 심리 기반 도구로 감정과 관계의 흐름을 깊이 이해하도록 돕는 플랫폼입니다.",
  path: "/about",
});

const journeys = [
  {
    label: "EMOTION",
    title: "감정의 코드",
    description: "지금 내 마음이 보내는 작은 신호를 발견합니다.",
  },
  {
    label: "ATTRACTION",
    title: "끌림의 코드",
    description: "나만의 매력과 관계 속 반복되는 패턴을 살펴봅니다.",
  },
  {
    label: "INNER SELF",
    title: "내면의 코드",
    description: "미처 알지 못했던 나의 성향과 마음을 이해합니다.",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-5 pt-32 pb-20 sm:px-8 sm:gap-20 lg:px-12 lg:pt-36 lg:pb-24">
      {/* SECTION 01. 브랜드 메시지 */}
      <section className="mx-auto max-w-4xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--color-label)] sm:text-sm">
          ABOUT LUMORA
        </p>
        <h1 className="mt-5 break-keep font-display text-4xl leading-[1.2] text-[var(--foreground)] [text-shadow:0_0_28px_rgba(255,210,245,0.12)] sm:text-5xl lg:text-6xl">
          나도 몰랐던 나를 발견하는
          <br className="hidden sm:inline" />{" "}
          마음의 코드
        </h1>
        <p className="mx-auto mt-6 max-w-2xl break-keep text-lg font-medium leading-8 text-[var(--color-emphasis)] sm:text-2xl sm:leading-9">
          당신의 마음에는 당신만의 이야기가 숨어 있습니다.
        </p>
      </section>

      {/* SECTION 02. 공감과 브랜드 소개 */}
      <section>
        <GlassPanel className="aurora-hover-surface aurora-hover p-6 sm:p-10 lg:p-14">
          <div className="mx-auto max-w-3xl space-y-10 text-center">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="lumora-inner-card flex flex-col justify-center rounded-[22px] border p-6 text-left sm:p-7">
                <p className="break-keep text-base font-medium leading-8 text-[var(--color-emphasis)] sm:text-lg">
                  왜 나는 늘 비슷한 사랑을 할까?
                </p>
                <p className="mt-1 break-keep text-base font-medium leading-8 text-[var(--color-emphasis)] sm:text-lg">
                  왜 어떤 사람에게 유독 끌리는 걸까?
                </p>
              </div>
              <div className="lumora-inner-card flex flex-col justify-center rounded-[22px] border p-6 text-left sm:p-7">
                <p className="break-keep text-base font-medium leading-8 text-[var(--color-emphasis)] sm:text-lg">
                  나는 어떤 순간에 마음을 열고,{" "}
                  <br className="hidden sm:inline" />
                  어떤 순간에 나를 숨기게 될까?
                </p>
              </div>
            </div>

            <div className="space-y-6 pt-2 text-base leading-8 text-[var(--foreground-soft)] sm:text-lg sm:leading-9">
              <p className="break-keep">
                우리가 느끼는 감정과 반복되는 선택 속에는{" "}
                <br className="hidden sm:inline" />
                미처 알아차리지 못했던 나의 모습이 담겨 있습니다.
              </p>

              <p className="break-keep font-display text-2xl leading-snug text-[var(--foreground)] sm:text-3xl">
                루모라는 그 작은 단서들을 발견하는{" "}
                <br className="hidden sm:inline" />
                <span className="text-[var(--color-label)]">자기이해의 공간</span>입니다.
              </p>

              <p className="mx-auto max-w-2xl break-keep text-base leading-8 text-[var(--foreground-soft)] sm:text-lg">
                타로 리딩, 연애 패턴, 애착유형, 감정 리딩 등 다양한 무료 콘텐츠를 통해
                <br />
                자신의 마음과 관계를 가볍고 즐겁게 탐색할 수 있습니다.
              </p>
            </div>
          </div>
        </GlassPanel>
      </section>

      {/* SECTION 03. 마음을 읽는 세 가지 여정 */}
      <section>
        <GlassPanel className="aurora-hover-surface aurora-hover p-6 sm:p-10 lg:p-12">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--color-label)] sm:text-sm">
              DISCOVER YOURSELF
            </p>
            <h2 className="mt-4 break-keep font-display text-3xl text-[var(--foreground)] sm:text-4xl">
              마음을 읽는 세 가지 여정
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {journeys.map((item) => (
              <div
                key={item.label}
                className="lumora-inner-card flex h-full flex-col rounded-[24px] border p-6 sm:p-8"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-label)]">
                  {item.label}
                </p>
                <h3 className="mt-3 break-keep font-display text-2xl text-[var(--color-emphasis)] sm:text-[1.75rem]">
                  {item.title}
                </h3>
                <p className="mt-4 break-keep text-base leading-8 text-[var(--foreground-soft)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </GlassPanel>
      </section>

      {/* SECTION 04. 마무리 및 CTA */}
      <section>
        <GlassPanel className="aurora-hover-surface aurora-hover p-8 text-center sm:p-12 lg:p-14">
          <div className="mx-auto max-w-2xl">
            <h2 className="break-keep font-display text-3xl leading-snug text-[var(--foreground)] sm:text-4xl">
              나를 알아가는 일은{" "}
              <br className="hidden sm:inline" />
              생각보다 즐거운 일입니다.
            </h2>

            <div className="mt-6 space-y-2 text-base leading-8 sm:text-lg">
              <p className="break-keep font-medium text-[var(--color-emphasis)]">
                정답을 찾기보다 나를 이해하는 시간.
              </p>
              <p className="break-keep text-[var(--foreground-soft)]">
                가볍게 시작하고, 조금 더 깊이 나를 만나보세요.
              </p>
            </div>

            <div className="mt-10 flex justify-center">
              <CTAButton href="/#services" className="min-w-[13rem]">
                나의 코드 열기
              </CTAButton>
            </div>

            <p className="mx-auto mt-10 max-w-xl break-keep text-xs leading-6 text-[var(--foreground-muted)] sm:text-sm">
              루모라의 콘텐츠는 자기성찰과 즐거움을 위한 것으로,
              <br />
              전문적인 심리검사나 진단을 대체하지 않습니다.
            </p>
          </div>
        </GlassPanel>
      </section>
    </main>
  );
}
