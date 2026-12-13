import { AuraCodeDetailPage } from "@/components/aura-code/AuraCodeDetailPage";
import { createPublicPageMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildFreeWebAppJsonLd } from "@/lib/jsonld";
import type { Metadata } from "next";

export const metadata: Metadata = createPublicPageMetadata({
  title: "오라코드 | 감정과 차크라 흐름으로 보는 나의 오라",
  description:
    "감정 상태와 7개 차크라 흐름을 바탕으로 현재의 오라 색과 에너지 결을 해석해보세요. 무료 오라코드 리딩.",
  path: "/aura-code",
});

export default function AuraCodePage() {
  return (
    <>
      <JsonLd
        data={buildFreeWebAppJsonLd({
          name: "오라코드 무료 리딩",
          description:
            "감정 상태와 7개 차크라 흐름을 바탕으로 현재의 오라 색과 에너지 결을 해석해보는 무료 온라인 리딩입니다.",
          path: "/aura-code",
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "홈", path: "/" },
          { name: "오라코드", path: "/aura-code" },
        ])}
      />
      <AuraCodeDetailPage />
    </>
  );
}
