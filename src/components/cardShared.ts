import * as THREE from "three";
import type { SpreadKey } from "@/store/useTarotStore";

/** 全局复用：所有 CardMesh 共享同一几何体，禁止在渲染循环内 new */
export const SHARED_CARD_GEOMETRY = new THREE.PlaneGeometry(1.5, 2.5);

export type Vec3 = readonly [number, number, number];

export function getCardPositions(
  cardCount: number,
  spreadKey: SpreadKey
): Vec3[] {
  switch (true) {
    // ── 1 张 ──
    case cardCount === 1:
      return [[0, 0, 0]];

    // ── 3 张 ──
    case cardCount === 3:
      return [
        [-5.5, 0, 0],
        [0, 0, 0],
        [5.5, 0, 0],
      ];

    // ── 5 张 十字路口 ──
    case cardCount === 5:
      return [
        [-6, 0, 0],       // 左 / 本质
        [-2, 0, 0],       // 中 / 分叉点
        [2, 3.5, 0],      // 右上 / 选项 A
        [2, -3.5, 0],     // 右下 / 选项 B
        [6, 0, 0],        // 极右 / 建议
      ];

    // ── 7 张 马蹄铁 ──
    case cardCount === 7 && spreadKey === "horseshoe":
      return [
        [-7, -3, 0],      // 左下
        [-5, 0.5, 0],     // 左中
        [-2.5, 3.5, 0],   // 左上
        [0, 4.5, 0],      // 顶中
        [2.5, 3.5, 0],    // 右上
        [5, 0.5, 0],      // 右中
        [7, -3, 0],       // 右下
      ];

    // ── 7 张 关系牌阵 ──
    case cardCount === 7 && spreadKey === "relationship":
      return [
        [-5, 4.5, 0],     // 你·上
        [-5, 0, 0],       // 你·中
        [-5, -4.5, 0],    // 你·下
        [5, 4.5, 0],      // 对方·上
        [5, 0, 0],        // 对方·中
        [5, -4.5, 0],     // 对方·下
        [0, 0, 0],        // 关系·中
      ];

    // ── 10 张 凯尔特十字 ──
    case cardCount === 10 && spreadKey === "celtic_cross":
      return [
        [-4, 0, 0],       // 1 核心
        [-4, 0, 0.1],     // 2 横跨 (Z 微偏移防 Z-fight + 90° 旋转)
        [-4, 4.2, 0],     // 3 顶端 / 远因
        [-4, -4.2, 0],    // 4 底部 / 过去
        [-8.5, 0, 0],     // 5 左侧 / 理想
        [0.5, 0, 0],      // 6 右侧 / 近未来
        [6, -6, 0],       // 7 法柱底
        [6, -2, 0],       // 8 法柱中下
        [6, 2, 0],        // 9 法柱中上
        [6, 6, 0],        // 10 法柱顶
      ];

    // ── 12 张 黄道十二宫 ──
    case cardCount === 12 && spreadKey === "zodiac":
      return Array.from({ length: 12 }, (_, i) => {
        // 与 2D 一致：从 135° (7点钟) 起始，顺时针每 30°
        const angle = (135 + i * 30) * (Math.PI / 180);
        const x = Math.cos(angle) * 8.5;
        const y = Math.sin(angle) * 8.5;
        return [x, y, 0] as Vec3;
      });

    default:
      return Array.from({ length: cardCount }, (_, i) => {
        const offset = (i - (cardCount - 1) / 2) * 4;
        return [offset, 0, 0] as Vec3;
      });
  }
}

/**
 * 凯尔特十字第 2 张牌（横跨）需要 Z 轴 90° 旋转形成垂直交叉。
 * 其余牌均为 [0, 0, 0]。
 */
export function getCardRotation(
  index: number,
  cardCount: number,
  spreadKey: SpreadKey
): Vec3 {
  if (cardCount === 10 && spreadKey === "celtic_cross" && index === 1) {
    return [0, 0, Math.PI / 2];
  }
  return [0, 0, 0];
}