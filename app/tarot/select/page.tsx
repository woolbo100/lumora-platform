import type { Metadata } from "next";
import { NOINDEX_METADATA } from "@/lib/seo";

export const metadata: Metadata = NOINDEX_METADATA;

import { TarotSelectionClient } from "@/components/tarot/TarotSelectionClient";
import { GlassPanel } from "@/components/shared/GlassPanel";
import {
  isTarotCategoryKey,
  parseTarotCategoryKey,
} from "@/lib/tarotInterpreter";

export default async function TarotSelectPage(
  props: PageProps<"/tarot/select">,
) {
  const searchParams = await props.searchParams;
  const category =
    typeof searchParams.category === "string" &&
    isTarotCategoryKey(searchParams.category)
      ? parseTarotCategoryKey(searchParams.category)
      : undefined;

  return (
    <main className="flex flex-1 flex-col pt-16 pb-8">
      <GlassPanel className="aurora-hover-surface aurora-hover p-8 sm:p-10">
        <TarotSelectionClient initialCategoryKey={category} />
      </GlassPanel>
    </main>
  );
}
