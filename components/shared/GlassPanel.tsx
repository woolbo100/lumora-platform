import { type ReactNode } from "react";

type GlassPanelProps = {
  children: ReactNode;
  className?: string;
  variant?: "default" | "plum";
};

export function GlassPanel({
  children,
  className = "",
  variant = "default",
}: GlassPanelProps) {
  const surfaceClassName =
    variant === "plum"
      ? "border-[rgba(216,193,154,0.24)] bg-[linear-gradient(145deg,rgba(86,34,56,0.72)_0%,rgba(56,22,42,0.78)_48%,rgba(34,16,32,0.84)_100%)]"
      : "border-[var(--color-border)] bg-[linear-gradient(150deg,rgba(255,255,255,0.11),rgba(255,210,245,0.05)_42%,rgba(132,196,255,0.04)_68%,rgba(34,26,58,0.26)_100%)]";

  const glowOverlayClassName =
    variant === "plum"
      ? "bg-[radial-gradient(circle_at_14%_12%,rgba(216,193,154,0.14),transparent_36%),radial-gradient(circle_at_88%_90%,rgba(168,72,110,0.16),transparent_32%)] opacity-85"
      : "bg-[radial-gradient(circle_at_14%_12%,rgba(255,210,245,0.16),transparent_34%),radial-gradient(circle_at_88%_90%,rgba(132,196,255,0.12),transparent_28%)] opacity-78";

  const topHighlightClassName =
    variant === "plum"
      ? "via-[rgba(216,193,154,0.38)]"
      : "via-[rgba(255,255,255,0.42)]";

  return (
    <div
      className={`relative overflow-hidden rounded-[28px] border shadow-[var(--shadow-glow-soft)] backdrop-blur-2xl ${surfaceClassName} ${className}`}
    >
      <div className={`pointer-events-none absolute inset-0 ${glowOverlayClassName}`} />
      <div className={`pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent ${topHighlightClassName} to-transparent`} />
      <div className="relative flex h-full flex-col">{children}</div>
    </div>
  );
}
