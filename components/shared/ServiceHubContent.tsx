import { CTAButton } from "@/components/shared/CTAButton";
import { GlassPanel } from "@/components/shared/GlassPanel";

type FAQItem = {
  question: string;
  answer: string;
};

type ServiceHubContentProps = {
  introTitle?: string;
  introText: string[];
  steps: string[];
  example: string[];
  faqs: FAQItem[];
  ctaLabel: string;
  ctaHref: string;
  ctaClassName?: string;
  stepsClassName?: string;
  faqClassName?: string;
};

export function ServiceHubContent({
  introTitle = "서비스 소개",
  introText,
  steps,
  example,
  faqs,
  ctaLabel,
  ctaHref,
  ctaClassName,
  stepsClassName,
  faqClassName,
}: ServiceHubContentProps) {
  return (
    <section className="mx-auto mt-20 w-full max-w-7xl pb-20">
      <div className="space-y-12 sm:space-y-16">
        <GlassPanel className="aurora-hover-surface aurora-hover p-6 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-label)] sm:text-sm">
            Overview
          </p>
          <h2 className="mt-4 font-display text-3xl text-[var(--foreground)] sm:text-4xl">
            {introTitle}
          </h2>
          <div className="mt-6 max-w-4xl space-y-4 text-base leading-8 text-[var(--foreground-soft)] sm:text-lg">
            {introText.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </GlassPanel>

        <GlassPanel className="aurora-hover-surface aurora-hover p-6 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-label)] sm:text-sm">
            How It Works
          </p>
          <h2 className="mt-4 font-display text-3xl text-[var(--foreground)] sm:text-4xl">이용 방법</h2>
          <ol className={`mt-8 grid gap-4 md:grid-cols-2 ${stepsClassName ?? ""}`}>
            {steps.map((step, index) => (
              <li
                key={step}
                className="lumora-inner-card rounded-[22px] border p-5 text-base leading-8 text-[var(--foreground-soft)]"
              >
                <span className="mr-2 font-semibold text-[var(--color-emphasis)]">{index + 1}.</span>
                {step}
              </li>
            ))}
          </ol>
        </GlassPanel>

        <GlassPanel className="aurora-hover-surface aurora-hover p-6 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-label)] sm:text-sm">
            Sample Result
          </p>
          <h2 className="mt-4 font-display text-3xl text-[var(--foreground)] sm:text-4xl">예시 결과</h2>
          <div className="lumora-inner-card mt-8 rounded-[24px] border p-6 sm:p-7">
            <div className="max-w-4xl space-y-4 text-base leading-8 text-[var(--foreground-soft)] sm:text-lg">
              {example.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </GlassPanel>

        <GlassPanel className="aurora-hover-surface aurora-hover p-6 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-label)] sm:text-sm">
            FAQ
          </p>
          <h2 className="mt-4 font-display text-3xl text-[var(--foreground)] sm:text-4xl">
            자주 묻는 질문
          </h2>
          <div className={`mt-8 grid gap-4 sm:gap-5 ${faqClassName ?? ""}`}>
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="lumora-inner-card flex h-full flex-col rounded-[22px] border p-5 text-base leading-8 text-[var(--foreground-soft)] sm:p-6"
              >
                <p className="font-semibold text-[var(--color-emphasis)]">Q. {faq.question}</p>
                <p className="mt-2.5 max-w-4xl text-[var(--foreground-soft)]">A. {faq.answer}</p>
              </div>
            ))}
          </div>
        </GlassPanel>

        <GlassPanel className="aurora-hover-surface aurora-hover p-8 text-center sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-label)] sm:text-sm">
            Start Now
          </p>
          <h2 className="mt-4 font-display text-3xl text-[var(--foreground)] sm:text-4xl">
            지금 바로 확인해보세요
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-8 text-[var(--foreground-soft)] sm:text-base lg:text-lg">
            지금의 흐름을 가볍게 읽어보고, 나에게 닿는 감각을 천천히 확인할 수 있도록 준비했습니다.
          </p>
          <div className="mt-8 flex justify-center">
            <CTAButton href={ctaHref} className={ctaClassName}>
              {ctaLabel}
            </CTAButton>
          </div>
        </GlassPanel>
      </div>
    </section>
  );
}
