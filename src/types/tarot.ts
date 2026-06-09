export interface ReadingSlice {
  short_title: string;
  full: string;
}

export interface OrientationData {
  emotional_tone: string;
  core_keywords: string[];
  past: ReadingSlice;
  present: ReadingSlice;
  future: ReadingSlice;
  advice: ReadingSlice;
}

export interface TarotCard {
  card: string;
  upright: OrientationData;
  reversed: OrientationData;
}

export interface SelectedCardPreview {
  cardIndex: number;
  card: string;
  isReversed: boolean;
  orientation: "reversed" | "upright";
  core_keywords: string[];
  emotional_tone: string;
  readings: {
    past: ReadingSlice;
    present: ReadingSlice;
    future: ReadingSlice;
    advice: ReadingSlice;
  };
}
