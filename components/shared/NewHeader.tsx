"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { HomeRedirectButton } from "@/components/shared/HomeRedirectButton";

const navItems = [
  { href: "/about", label: "ABOUT" },
  { href: "/tarot", label: "TAROT" },
  { href: "/blog", label: "BLOG" },
] as const;

export default function NewHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const currentScrollY = window.scrollY || document.documentElement.scrollTop;
      setScrolled(currentScrollY > 24);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className="site-header-shell fixed left-0 top-0 z-50 w-full font-[family-name:var(--font-sans-stack)] not-italic leading-normal tracking-normal group">
      {/* 분리된 배경 레이어: 3D Canvas(Spline) 위에서 블러/배경이 죽는 렌더링 버그 방지를 위해 독립적 stacking context 부여 */}
      <div
        className={`absolute inset-0 -z-10 border-b transition-all duration-500 ease-out ${
          scrolled
            ? "border-[#a488ff]/20 bg-[rgba(10,7,24,0.88)] backdrop-blur-xl"
            : "border-transparent bg-transparent backdrop-blur-none"
        }`}
      />

      {/* 컨텐츠 레이어: 전체 공통 콘텐츠 컨테이너(1280px)와 좌우 정렬 일치 */}
      <div className="relative z-20 mx-auto flex h-[4.5rem] w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <HomeRedirectButton
          ariaLabel="Go to home"
          className="font-[family-name:var(--font-sans-stack)] text-base font-semibold leading-none tracking-[0.22em] bg-clip-text text-transparent bg-gradient-to-br from-white via-[#e5d4ff] to-[#bfa3ff] opacity-95 drop-shadow-[0_0_12px_rgba(180,140,255,0.25)] transition-all duration-700 hover:opacity-100 hover:drop-shadow-[0_0_16px_rgba(190,160,255,0.4)]"
        >
          LUMORA
        </HomeRedirectButton>

        <nav
          aria-label="주요 메뉴"
          className="flex items-center gap-5 font-[family-name:var(--font-sans-stack)] text-[13px] font-medium leading-none tracking-wide sm:gap-7"
        >
          {navItems.map((item) => {
            const isActive =
              pathname === item.href || Boolean(pathname?.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`whitespace-nowrap transition-colors hover:text-white ${
                  isActive ? "text-white" : "text-[var(--foreground-soft)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* 헤더 하단 오로라 빛 번짐 레이어 (확실히 보이게 농도 증가) */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-full z-10 h-20 bg-[radial-gradient(ellipse_at_top,rgba(164,124,255,0.4),transparent_70%)] blur-2xl transition-opacity duration-700 ease-out ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
      />
      {/* 화면 위쪽부터 넓게 퍼져 내려오는 더 넓은 공간감 글로우 */}
      <div
        className={`pointer-events-none absolute inset-x-0 -bottom-40 -z-10 h-[16rem] bg-[radial-gradient(ellipse_at_top,rgba(132,88,234,0.25),transparent_65%)] blur-3xl transition-opacity duration-700 ease-out ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
      />
    </header>
  );
}
