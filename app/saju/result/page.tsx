import type { Metadata } from "next";
import { NOINDEX_METADATA } from "@/lib/seo";

export const metadata: Metadata = NOINDEX_METADATA;

import { SajuResultClient } from "@/components/saju/SajuResultClient";

type SajuResultPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function getSingleValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function SajuResultPage({ searchParams }: SajuResultPageProps) {
  const params = await searchParams;
  const analysisId = getSingleValue(params.id) ?? "";

  return (
    <main className="mx-auto flex min-h-screen w-full flex-col py-8 sm:py-12">
      <SajuResultClient analysisId={analysisId} />
    </main>
  );
}
