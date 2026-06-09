import tarotDeck from "@/data/tarot_output.json";
import type { SelectedCardPreview, TarotCard } from "@/types/tarot";

export const TAROT_DECK: TarotCard[] = tarotDeck as TarotCard[];

export function buildPreview(
  index: number,
  isReversed: boolean
): SelectedCardPreview {
  const card = TAROT_DECK[index];
  const data = isReversed ? card.reversed : card.upright;

  return {
    cardIndex: index,
    card: card.card,
    isReversed,
    orientation: isReversed ? "reversed" : "upright",
    core_keywords: data.core_keywords,
    emotional_tone: data.emotional_tone,
    readings: {
      past: data.past,
      present: data.present,
      future: data.future,
      advice: data.advice,
    },
  };
}
