import { create } from "zustand";
import type { SelectedCardPreview } from "@/types/tarot";

const CARD_COUNT = 78;

export type SpreadKey = "daily" | "timeflow" | "crossroads" | "horseshoe" | "relationship" | "celtic_cross" | "zodiac";

export interface SpreadInfo {
  name: string;
  description: string;
  cardCount: number;
  spreadKey: SpreadKey;
}

export type AppStage = "spread-selection" | "card-drawing" | "reading";

export type SlotSelection = {
  index: number;
  visualNumber: number;
  deckSlot?: number;
  isReversed: boolean;
} | null;

function fisherYatesShuffle(): number[] {
  const deck = Array.from({ length: CARD_COUNT }, (_, i) => i);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

function emptySlots(count: number): SlotSelection[] {
  return Array.from({ length: count }, () => null);
}

function countFilled(slots: SlotSelection[]): number {
  return slots.filter((s) => s !== null).length;
}

function randomReversed(): boolean {
  return Math.random() < 0.5;
}

export interface TarotStoreState {
  slots: SlotSelection[];
  deckMap: number[];
  selectedIndices: number[];
  activeDetailCard: SelectedCardPreview | null;
  selectedSpread: SpreadInfo | null;
  appStage: AppStage;
  shuffleDeck: () => void;
  selectCard: (slotIndex: number) => void;
  removeCard: (deckSlot: number) => void;
  removeCardByVisualNumber: (visualNumber: number) => void;
  setSlotByVisualNumber: (slot: number, visualNumber: number | null) => void;
  setSelectedSpread: (spread: SpreadInfo) => void;
  openDetail: (card: SelectedCardPreview) => void;
  closeDetail: () => void;
  reset: () => void;
}

function syncSelectedIndices(slots: SlotSelection[]): number[] {
  return slots
    .filter((s): s is NonNullable<SlotSelection> => s !== null)
    .map((s) => s.visualNumber);
}

function visualNumberUsedInOtherSlot(
  slots: SlotSelection[],
  visualNumber: number,
  exceptSlot: number
): boolean {
  return slots.some(
    (s, i) => i !== exceptSlot && s !== null && s.visualNumber === visualNumber
  );
}

function firstEmptySlot(slots: SlotSelection[]): number {
  return slots.findIndex((s) => s === null);
}

const initialDeckMap = fisherYatesShuffle();

export const useTarotStore = create<TarotStoreState>((set, get) => ({
  slots: emptySlots(3),
  deckMap: initialDeckMap,
  selectedIndices: [],
  activeDetailCard: null,
  selectedSpread: null,
  appStage: "spread-selection",

  shuffleDeck: () => set({ deckMap: fisherYatesShuffle() }),

  setSelectedSpread: (spread: SpreadInfo) => {
    get().shuffleDeck();
    set({
      selectedSpread: spread,
      slots: emptySlots(spread.cardCount),
      selectedIndices: [],
      activeDetailCard: null,
      appStage: "card-drawing",
    });
  },

  selectCard: (slotIndex: number) => {
    if (slotIndex < 0 || slotIndex >= CARD_COUNT) return;
    const { slots, deckMap, selectedSpread } = get();
    const maxSlots = selectedSpread?.cardCount ?? 3;
    if (countFilled(slots) >= maxSlots) return;
    if (slots.some((s) => s !== null && s.deckSlot === slotIndex)) return;

    const visualNumber = slotIndex + 1;
    const actualIndex = deckMap[slotIndex];
    if (slots.some((s) => s !== null && s.index === actualIndex)) return;
    if (slots.some((s) => s !== null && s.visualNumber === visualNumber)) return;

    const slot = firstEmptySlot(slots);
    if (slot === -1) return;

    const next = [...slots] as SlotSelection[];
    next[slot] = {
      index: actualIndex,
      visualNumber,
      deckSlot: slotIndex,
      isReversed: randomReversed(),
    };
    const nextFilled = countFilled(next);
    set({
      slots: next,
      selectedIndices: syncSelectedIndices(next),
      appStage: nextFilled >= maxSlots ? "reading" : get().appStage,
    });
  },

  removeCard: (deckSlot: number) => {
    const { slots } = get();
    const next = slots.map((s) =>
      s !== null && s.deckSlot === deckSlot ? null : s
    ) as SlotSelection[];
    set({ slots: next, selectedIndices: syncSelectedIndices(next) });
  },

  removeCardByVisualNumber: (visualNumber: number) => {
    const { slots } = get();
    const next = slots.map((s) =>
      s !== null && s.visualNumber === visualNumber ? null : s
    ) as SlotSelection[];
    set({ slots: next, selectedIndices: syncSelectedIndices(next) });
  },

  setSlotByVisualNumber: (slot: number, visualNumber: number | null) => {
    const { slots: currentSlots, selectedSpread } = get();
    const maxSlots = selectedSpread?.cardCount ?? 3;
    if (slot < 0 || slot >= maxSlots) return;

    const { slots, deckMap } = get();
    const next = [...slots] as SlotSelection[];

    if (visualNumber === null) {
      next[slot] = null;
      set({ slots: next, selectedIndices: syncSelectedIndices(next) });
      return;
    }

    if (!Number.isFinite(visualNumber) || visualNumber < 1 || visualNumber > CARD_COUNT) return;

    const vn = Math.floor(visualNumber);
    if (visualNumberUsedInOtherSlot(next, vn, slot)) return;

    const slotIndex = vn - 1;
    const actualIndex = deckMap[slotIndex];

    const existing = next[slot];
    const isReversed =
      existing !== null && existing.visualNumber === vn
        ? existing.isReversed
        : randomReversed();

    next[slot] = { index: actualIndex, visualNumber: vn, isReversed };
    const nextFilled = countFilled(next);
    set({
      slots: next,
      selectedIndices: syncSelectedIndices(next),
      appStage: nextFilled >= maxSlots ? "reading" : get().appStage,
    });
  },

  openDetail: (card: SelectedCardPreview) => set({ activeDetailCard: card }),
  closeDetail: () => set({ activeDetailCard: null }),

  reset: () => {
    get().shuffleDeck();
    set({
      slots: emptySlots(3),
      selectedIndices: [],
      activeDetailCard: null,
      selectedSpread: null,
      appStage: "spread-selection",
    });
  },
}));