import * as THREE from "three";

/** 全局复用：所有 CardMesh 共享同一几何体，禁止在渲染循环内 new */
export const SHARED_CARD_GEOMETRY = new THREE.PlaneGeometry(1.5, 2.5);

export type Vec3 = readonly [number, number, number];

export function getCardPositions(cardCount: number): Vec3[] {
  switch (cardCount) {
    case 1:
      return [[0, 0, 0]];

    case 3:
      return [
        [-5.5, 0, 0],
        [0, 0, 0],
        [5.5, 0, 0],
      ];

    // 二选一十字阵 (2D 对齐)
    case 5:
      return [
        [-6, 0, 0],       // 左 / 本质
        [-2, 0, 0],       // 中 / 分叉点
        [2, 3.5, 0],      // 右上 / 选项 A
        [2, -3.5, 0],     // 右下 / 选项 B
        [6, 0, 0],        // 极右 / 建议
      ];

    // 马蹄铁阵 (倒 U 型)
    case 7:
      return [
        [-7, -3, 0],      // 左下
        [-5, 0.5, 0],     // 左中
        [-2.5, 3.5, 0],   // 左上
        [0, 4.5, 0],      // 顶中
        [2.5, 3.5, 0],    // 右上
        [5, 0.5, 0],      // 右中
        [7, -3, 0],       // 右下
      ];

    default:
      return Array.from({ length: cardCount }, (_, i) => {
        const offset = (i - (cardCount - 1) / 2) * 4;
        return [offset, 0, 0] as Vec3;
      });
  }
}