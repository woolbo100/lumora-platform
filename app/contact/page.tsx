import type { Metadata } from "next";
import Link from "next/link";

import { PolicyPage } from "@/components/shared/PolicyPage";
import { createPublicPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPublicPageMetadata({
  title: "문의하기 | LUMORA",
  description: "LUMORA 서비스 이용 문의 및 제휴 안내 페이지입니다.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <PolicyPage
      title="문의하기"
      intro={[
        "서비스 이용 중 궁금한 점이 있으시거나 제휴 문의를 하시고 싶으실 때는",
        "아래 이메일로 연락해 주세요.",
        "가능한 빠르게 답변드리겠습니다.",
      ]}
    >
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-[var(--foreground)]">이메일</h2>
        <Link
          href="mailto:buzasun@naver.com"
          className="text-lg text-[var(--color-secondary)] transition hover:text-[var(--foreground)]"
        >
          buzasun@naver.com
        </Link>
      </section>
    </PolicyPage>
  );
}
