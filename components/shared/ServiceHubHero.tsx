import Link from "next/link";

type ServiceHubHeroProps = {
  title: string;
  titleClassName?: string;
  subtitle: string;
  subtitleClassName?: string;
  description: string;
  primaryHref: string;
  primaryLabel: string;
  primaryClassName?: string;
  footerText?: string;
};

export function ServiceHubHero({
  title,
  titleClassName = "",
  subtitle,
  subtitleClassName = "",
  description,
  primaryHref,
  primaryLabel,
  primaryClassName = "",
  footerText,
}: ServiceHubHeroProps) {
  return (
    <main className="relative left-1/2 right-1/2 min-h-[calc(100vh-9rem)] w-screen -translate-x-1/2">
      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-9rem)] w-full max-w-7xl flex-col items-center justify-start px-5 pt-32 pb-24 text-center sm:px-8 lg:px-12">
        <div className="mb-8 flex h-22 w-22 items-center justify-center rounded-full border border-[var(--color-label)]/24 bg-[radial-gradient(circle,rgba(216,193,154,0.18),rgba(255,255,255,0.03))] text-5xl text-[var(--color-label)] shadow-[0_0_60px_rgba(122,104,217,0.16)]">
          ✦
        </div>

        <h1
          className={`break-keep font-display text-4xl leading-tight text-[var(--foreground)] [text-shadow:0_0_30px_rgba(213,195,165,0.08)] sm:text-7xl md:text-8xl ${titleClassName}`}
        >
          {title}
        </h1>
        <p className={`mt-5 max-w-3xl break-keep text-xl font-medium text-[var(--color-emphasis)] sm:text-3xl ${subtitleClassName}`}>
          {subtitle}
        </p>
        <p className="mt-8 max-w-2xl break-keep whitespace-pre-line text-base leading-9 text-[var(--foreground-soft)] sm:text-xl">
          {description}
        </p>

        <div className="relative z-20 mt-12 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href={primaryHref}
            className={`aurora-hover-surface aurora-hover-strong lumora-cta-primary relative z-20 inline-flex min-h-14 items-center justify-center rounded-full px-10 py-4 text-lg font-semibold transition duration-300 hover:-translate-y-1 ${primaryClassName}`}
          >
            {primaryLabel}
            <span className="ml-3 text-xl" aria-hidden="true">
              →
            </span>
          </Link>
          <Link
            href="/"
            className="relative z-20 inline-flex min-h-14 items-center justify-center rounded-full border border-white/14 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03)_58%,rgba(12,14,28,0.22))] px-8 py-4 text-sm font-semibold tracking-[0.18em] text-[var(--foreground-soft)] transition duration-300 hover:-translate-y-1 hover:border-[var(--color-emphasis)]/40 hover:text-[var(--foreground)]"
          >
            LUMORA로 돌아가기
          </Link>
        </div>

        {footerText && (
          <p className="mt-12 text-xs text-[var(--foreground-muted)]">
            {footerText}
          </p>
        )}
      </section>
    </main>
  );
}
