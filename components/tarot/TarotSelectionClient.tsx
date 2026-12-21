"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import TarotCardItem from "@/components/tarot/TarotCard";
import {
  tarotCategories,
  tarotCategoryMap,
  tarotCards,
  type TarotCategoryKey,
} from "@/data/tarotCards";

type TarotSelectionClientProps = {
  initialCategoryKey?: TarotCategoryKey;
};

function shuffleCards<T>(items: T[]) {
  const cloned = [...items];

  for (let index = cloned.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [cloned[index], cloned[swapIndex]] = [cloned[swapIndex], cloned[index]];
  }

  return cloned;
}

export function TarotSelectionClient({
  initialCategoryKey,
}: TarotSelectionClientProps) {
  const router = useRouter();
  const [selectedCategoryKey, setSelectedCategoryKey] = useState<
    TarotCategoryKey | undefined
  >(initialCategoryKey);
  const [showTopicPicker, setShowTopicPicker] = useState(!initialCategoryKey);
  const [selectedCardIds, setSelectedCardIds] = useState<number[]>([]);
  const shuffledCards = useMemo(() => shuffleCards(tarotCards), []);
  const selectedCategory = selectedCategoryKey
    ? tarotCategoryMap[selectedCategoryKey]
    : undefined;

  const handleCategorySelect = (categoryKey: TarotCategoryKey) => {
    setSelectedCategoryKey(categoryKey);
    setSelectedCardIds([]);
    setShowTopicPicker(false);
    router.replace(`/tarot/select?category=${categoryKey}`);
  };

  const handleToggle = (cardId: number) => {
    if (!selectedCategoryKey) {
      return;
    }

    setSelectedCardIds((current) => {
      if (current.includes(cardId)) {
        return current.filter((id) => id !== cardId);
      }

      if (current.length >= 3) {
        return current;
      }

      return [...current, cardId];
    });
  };

  const handleNext = () => {
    if (!selectedCategoryKey || selectedCardIds.length !== 3) {
      return;
    }

    router.push(
      `/tarot/result?category=${selectedCategoryKey}&cards=${selectedCardIds.join(",")}`,
    );
  };

  return (
    <section className="flex flex-1 flex-col">
      <div className="mx-auto w-full max-w-4xl text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-secondary)]/72">
          {selectedCategory?.eyebrow ?? "Mystic Spread"}
        </p>
        <h2 className="mt-4 font-display text-4xl text-[var(--foreground)] sm:text-5xl">
          {selectedCategory
            ? `${selectedCategory.label} 리딩을 위한 카드 선택`
            : "어떤 흐름을 읽고 싶은지 먼저 골라 주세요"}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[var(--foreground-soft)] sm:text-lg">
          {selectedCategory
            ? "이제 카드 세 장을 뽑아 주세요. 선택 화면에서는 카드의 뒷면만 보이고, 결과 페이지에서만 실제 카드가 드러납니다."
            : "주제를 먼저 정하면 그 감정선에 맞는 리딩 흐름으로 카드 뽑기를 시작할 수 있습니다."}
        </p>
        <p className="mt-6 text-sm uppercase tracking-[0.24em] text-[var(--color-secondary)]">
          {selectedCategory
            ? `${selectedCardIds.length} / 3 selected`
            : "Choose a reading topic"}
        </p>
      </div>

      {selectedCategory && !showTopicPicker ? (
        <div className="mx-auto mt-6 flex w-full flex-wrap items-center justify-between gap-3 rounded-[22px] border border-[rgba(220,197,255,0.2)] bg-[rgba(48,38,63,0.78)] px-5 py-3.5">
          <div className="flex flex-wrap items-center gap-2.5 text-sm">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-label)]">
              TOPIC
            </span>
            <span className="font-semibold text-[var(--foreground)]">
              {selectedCategory.label}
            </span>
            <span className="hidden text-[var(--foreground-muted)] sm:inline">
              · {selectedCategory.description}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowTopicPicker(true)}
            className="inline-flex items-center rounded-full border border-[rgba(220,197,255,0.28)] px-4 py-1.5 text-xs font-semibold text-[var(--color-emphasis)] transition hover:border-[rgba(220,197,255,0.5)] hover:text-[var(--foreground)]"
          >
            주제 변경
          </button>
        </div>
      ) : (
        <div className="mx-auto mt-8 grid w-full gap-4 md:grid-cols-2 xl:grid-cols-3">
          {tarotCategories.map((category) => {
            const active = category.key === selectedCategoryKey;

            return (
              <button
                key={category.key}
                type="button"
                onClick={() => handleCategorySelect(category.key)}
                className={`lumora-inner-card rounded-[24px] border p-6 text-left transition duration-300 ${
                  active
                    ? "border-[var(--color-emphasis)]/65 shadow-[0_18px_50px_rgba(60,50,124,0.28)]"
                    : "hover:-translate-y-0.5"
                }`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[var(--color-label)]">
                  {category.eyebrow}
                </p>
                <h3 className="mt-2.5 font-display text-2xl text-[var(--foreground)] sm:text-3xl">
                  {category.label}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[var(--foreground-soft)]">
                  {category.description}
                </p>
              </button>
            );
          })}
        </div>
      )}

      {selectedCategory ? (
        <div className="mt-6 flex flex-col md:mt-8">
          <div className="z-20 -mx-5 mb-4 flex flex-col items-center justify-center border-b border-white/5 bg-[var(--background)]/75 py-3 backdrop-blur-md md:hidden">
            <span className="text-sm font-bold tracking-[0.2em] text-[var(--color-label)]">
              선택한 카드 {selectedCardIds.length} / 3
            </span>
            <p className="mt-1 text-xs text-[var(--foreground-muted)]">
              스크롤을 움직여서 카드를 선택하실 수 있습니다.
            </p>
          </div>

          <div className="scrollbar-hide grid max-h-[460px] grid-cols-4 gap-2 overflow-y-auto pb-32 sm:grid-cols-2 md:max-h-none md:overflow-visible md:pb-0 lg:grid-cols-4 xl:grid-cols-5">
            {shuffledCards.map((card, index) => (
              <TarotCardItem
                key={card.id}
                card={card}
                isSelected={selectedCardIds.includes(card.id)}
                isRevealed={false}
                onSelect={() => handleToggle(card.id)}
                priority={index < 5}
              />
            ))}
          </div>
        </div>
      ) : null}

      {selectedCategory ? (
        <div className="fixed bottom-0 left-0 right-0 z-30 flex w-full flex-col items-center justify-center gap-3 bg-[var(--background)]/88 p-5 backdrop-blur-xl md:sticky md:bottom-6 md:mx-auto md:mt-10 md:flex-row md:gap-4 md:rounded-[28px] md:border md:border-white/10 md:bg-[linear-gradient(135deg,rgba(25,18,48,0.92),rgba(18,12,38,0.88)_58%,rgba(12,10,32,0.94))] md:px-5 md:py-5 md:shadow-[0_24px_70px_rgba(8,6,20,0.42)]">
          <button
            type="button"
            onClick={() => router.push("/tarot")}
            className="hidden min-h-12 items-center justify-center rounded-full border border-white/14 px-6 py-3 text-sm font-semibold tracking-[0.14em] text-[var(--foreground-soft)] transition duration-300 hover:border-white/28 hover:bg-white/6 md:inline-flex"
          >
            허브로 돌아가기
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={!selectedCategoryKey || selectedCardIds.length !== 3}
            className="lumora-cta-primary inline-flex min-h-14 w-full items-center justify-center rounded-full px-10 py-3 text-sm font-bold tracking-[0.14em] transition duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 disabled:grayscale md:min-h-12 md:w-auto"
          >
            {selectedCardIds.length === 3 ? "타로 해석하기" : `${3 - selectedCardIds.length}장 더 선택해 주세요`}
          </button>
        </div>
      ) : null}
    </section>
  );
}
