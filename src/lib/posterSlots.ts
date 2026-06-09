export type SpreadType = 1 | 3 | 5 | 7;

/** 百分比绝对定位卡槽（严禁 Flexbox） */
export interface PosterCardSlotPct {
  left: string;
  top: string;
  width: string;
}

/** 全局横版宽银幕 1600×900 — 所有牌阵统一 */
export const POSTER_W = 1600;
export const POSTER_H = 900;

export function getPosterDimensions(_spreadType: SpreadType): {
  width: string;
  height: string;
} {
  return { width: `${POSTER_W}px`, height: `${POSTER_H}px` };
}

/** 单牌阵 · 居中霸气 */
const SLOTS_1: PosterCardSlotPct[] = [
  { left: "40%", top: "20%", width: "20%" },
];

/** 三牌阵 · 均衡散开 */
const SLOTS_3: PosterCardSlotPct[] = [
  { left: "20%", top: "25%", width: "15%" },
  { left: "42.5%", top: "25%", width: "15%" },
  { left: "65%", top: "25%", width: "15%" },
];

/** 五牌阵 · 横向均匀散开，微弧纵深 */
const SLOTS_5: PosterCardSlotPct[] = [
  { left: "5%", top: "28%", width: "12%" },
  { left: "22%", top: "34%", width: "12%" },
  { left: "39%", top: "22%", width: "14%" },
  { left: "56%", top: "34%", width: "12%" },
  { left: "73%", top: "28%", width: "12%" },
];

/** 七牌阵 · 马蹄铁拱门 */
const SLOTS_7: PosterCardSlotPct[] = [
  { left: "4%", top: "55%", width: "10%" },
  { left: "16%", top: "32%", width: "10%" },
  { left: "29%", top: "16%", width: "10%" },
  { left: "42.5%", top: "8%", width: "11%" },
  { left: "56%", top: "16%", width: "10%" },
  { left: "69%", top: "32%", width: "10%" },
  { left: "81%", top: "55%", width: "10%" },
];

const SLOT_MAP: Record<SpreadType, PosterCardSlotPct[]> = {
  1: SLOTS_1,
  3: SLOTS_3,
  5: SLOTS_5,
  7: SLOTS_7,
};

export function getPosterSlots(spreadType: SpreadType): PosterCardSlotPct[] {
  return SLOT_MAP[spreadType];
}