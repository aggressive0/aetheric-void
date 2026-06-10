export type SpreadType = 1 | 3 | 5 | 7 | 10 | 12;

/** 百分比绝对定位卡槽（严禁 Flexbox） */
export interface PosterCardSlotPct {
  left: string;
  top: string;
  width: string;
}

/** 全局横版宽银幕 1600×900 — 标准牌阵 */
export const POSTER_W = 1600;
export const POSTER_H = 900;

/** 重刑牌阵长图高度 */
export const POSTER_H_MASSIVE = 2800;
export const MASSIVE_UPPER_H = 1400;
export const MASSIVE_LOWER_H = 1400;

export function isMassiveSpread(spreadType: SpreadType): boolean {
  return spreadType === 10 || spreadType === 12;
}

export function getPosterDimensions(spreadType: SpreadType): {
  width: string;
  height: string;
} {
  const h = isMassiveSpread(spreadType) ? POSTER_H_MASSIVE : POSTER_H;
  return { width: `${POSTER_W}px`, height: `${h}px` };
}

/* ──────────── 标准牌阵槽位 ──────────── */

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

/* ──────────── 重刑牌阵 · 上半区 (1400px 内绝对定位) ──────────── */

/**
 * 凯尔特十字 10 张牌 — 上半区 1400px 内百分比绝对定位
 * 十字竖线 center=30%, 横线 Y=50%; 法柱在 right≈75%
 */
const SLOTS_CELTIC_CROSS: PosterCardSlotPct[] = [
  // 1 核心 [十字中心]
  { left: "21%", top: "40%", width: "12%" },
  // 2 横跨 [叠加在核心上，渲染时旋转]
  { left: "21%", top: "40%", width: "12%" },
  // 3 顶端
  { left: "21%", top: "11%", width: "12%" },
  // 4 底部
  { left: "21%", top: "69%", width: "12%" },
  // 5 左侧
  { left: "4%", top: "40%", width: "12%" },
  // 6 右侧
  { left: "38%", top: "40%", width: "12%" },
  // 7 法柱底
  { left: "68%", top: "69%", width: "10%" },
  // 8 法柱中下
  { left: "68%", top: "50%", width: "10%" },
  // 9 法柱中上
  { left: "68%", top: "31%", width: "10%" },
  // 10 法柱顶
  { left: "68%", top: "11%", width: "10%" },
];

/** 凯尔特十字牌位名称 */
export const CELTIC_CROSS_POSITION_NAMES = [
  "核心 · The Heart",
  "横跨 · The Crossing",
  "顶端 · The Crown",
  "底部 · The Root",
  "左侧 · The Past",
  "右侧 · Near Future",
  "法柱 · Staff I",
  "法柱 · Staff II",
  "法柱 · Staff III",
  "法柱 · Staff IV",
];

/**
 * 黄道十二宫 12 张 — 圆形排布，圆心 50%/50%，半径 35%（基于 1400px 上半区）
 * 从 7 点钟方向 (135°) 起始顺时针 30°
 */
const ZODIAC_SLOTS = Array.from({ length: 12 }, (_, i) => {
  const angle = (135 + i * 30) * (Math.PI / 180);
  const radiusPct = 35;
  const left = 50 + Math.cos(angle) * radiusPct;
  const top = 50 - Math.sin(angle) * radiusPct;
  return {
    left: `${left}%`,
    top: `${top}%`,
    width: "10%",
  } as PosterCardSlotPct;
});

/** 黄道十二宫宫位名称 */
export const ZODIAC_POSITION_NAMES = [
  "第一宫 · 自我 Ascendant",
  "第二宫 · 价值与资源",
  "第三宫 · 沟通与思维",
  "第四宫 · 家庭与根源",
  "第五宫 · 创造与欢愉",
  "第六宫 · 健康与服务",
  "第七宫 · 伴侣与关系",
  "第八宫 · 蜕变与共享",
  "第九宫 · 哲学与远征",
  "第十宫 · 事业与天命",
  "第十一宫 · 群体与愿景",
  "第十二宫 · 潜意识与业力",
];

/* ──────────── 槽位映射 ──────────── */

const SLOT_MAP: Record<SpreadType, PosterCardSlotPct[]> = {
  1: SLOTS_1,
  3: SLOTS_3,
  5: SLOTS_5,
  7: SLOTS_7,
  10: SLOTS_CELTIC_CROSS,
  12: ZODIAC_SLOTS,
};

export function getPosterSlots(spreadType: SpreadType): PosterCardSlotPct[] {
  return SLOT_MAP[spreadType];
}

/** 获取牌阵位置名称（仅重刑牌阵有名称） */
export function getPositionNames(spreadType: SpreadType): string[] | null {
  if (spreadType === 10) return CELTIC_CROSS_POSITION_NAMES;
  if (spreadType === 12) return ZODIAC_POSITION_NAMES;
  return null;
}