type PolicyPageProps = {
  title: string;
  intro?: string[];
  children: React.ReactNode;
};

export function PolicyPage({ title, intro = [], children }: PolicyPageProps) {
  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-28 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-4xl rounded-[28px] border border-[var(--color-border)] bg-[linear-gradient(150deg,rgba(255,255,255,0.11),rgba(255,210,245,0.05)_42%,rgba(132,196,255,0.04)_68%,rgba(34,26,58,0.26)_100%)] px-6 py-8 shadow-[var(--shadow-glow-soft)] backdrop-blur-2xl sm:px-10 sm:py-12">
        <div className="space-y-5">
          <h1 className="font-display text-4xl text-[var(--foreground)] sm:text-5xl">{title}</h1>
          {intro.length > 0 ? (
            <div className="space-y-3 text-base leading-8 text-[var(--foreground-soft)]">
              {intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ) : null}
        </div>
        <div className="mt-10 space-y-8 text-base leading-8 text-[var(--foreground-soft)]">{children}</div>
      </div>
    </main>
  );
}
