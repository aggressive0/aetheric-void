"use client";

import { Html, useTexture } from "@react-three/drei";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { memo, useCallback, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { Group } from "three";
import { SHARED_CARD_GEOMETRY } from "@/components/cardShared";
import type { Vec3 } from "@/components/cardShared";
import type { SelectedCardPreview } from "@/types/tarot";

const COS_BASE = "https://2018928-1413600525.cos.ap-guangzhou.myqcloud.com/images";
const BACK_TEXTURE_PATH = `${COS_BASE}/cardback.png`;

function resolveFrontTexturePath(cardIndex: number): string {
  if (cardIndex >= 0 && cardIndex <= 77) {
    return `${COS_BASE}/${cardIndex}.png`;
  }
  return BACK_TEXTURE_PATH;
}

export interface CardMeshProps {
  position: readonly [number, number, number];
  data: SelectedCardPreview;
  onDetailOpen: (data: SelectedCardPreview) => void;
  /** 凯尔特十字等阵法额外旋转 (e.g. [0, 0, PI/2] 垂直交叉) */
  extraRotation?: Vec3;
}

function CardMeshComponent({
  position,
  data,
  onDetailOpen,
  extraRotation = [0, 0, 0],
}: CardMeshProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const flipGroupRef = useRef<Group>(null);
  const mouseTarget = useRef({ x: 0, y: 0 });
  const orientationLabel = data.isReversed ? "逆位" : "正位";

  const frontPath = resolveFrontTexturePath(data.cardIndex);
  const [frontMap, backMap] = useTexture([frontPath, BACK_TEXTURE_PATH]);

  useMemo(() => {
    frontMap.colorSpace = THREE.SRGBColorSpace;
    backMap.colorSpace = THREE.SRGBColorSpace;
  }, [frontMap, backMap]);

  useFrame((state, delta) => {
    if (!flipGroupRef.current) return;

    flipGroupRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.1;

    const baseTarget = isFlipped ? 0 : Math.PI;
    const tiltOffset = isFlipped ? mouseTarget.current.x * 0.06 : 0;
    const targetRotation = baseTarget + tiltOffset;
    flipGroupRef.current.rotation.y = THREE.MathUtils.damp(
      flipGroupRef.current.rotation.y,
      targetRotation,
      4,
      delta
    );
  });

  const handleClick = useCallback(
    (e: { stopPropagation: () => void }) => {
      e.stopPropagation();
      if (!isFlipped) {
        setIsFlipped(true);
      } else {
        onDetailOpen(data);
      }
    },
    [isFlipped, data, onDetailOpen]
  );

  const handlePointerMove = useCallback(
    (e: ThreeEvent<PointerEvent>) => {
      mouseTarget.current.x = e.pointer.x;
      mouseTarget.current.y = e.pointer.y;
    },
    []
  );

  return (
    <group position={position} scale={1.3} onPointerMove={handlePointerMove}>
      {/* ── 暖金灵光：卡牌正面内透神性之光 ── */}
      <pointLight
        position={[0, 0, 0.5]}
        color="#b89b5e"
        intensity={0.3}
        distance={3}
      />

      {/* ── 暗紫虚空：卡牌背面冷光能量汲取 ── */}
      <pointLight
        position={[0, 0, -0.5]}
        color="#3b0764"
        intensity={0.25}
        distance={3}
      />

      {/* ── Html 悬浮文字挂载在外层 group，确保逆位时文字依然正向可读 ── */}
      <Html transform center position={[0, 1.8, 0.1]}>
        <div
          className={`pointer-events-none w-72 overflow-hidden whitespace-normal text-center text-white transition-all duration-1000 font-serif tracking-[0.2em] ${
            isFlipped
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          }`}
        >
          <p className="text-[10px] font-bold leading-snug">
            {data.card}
          </p>
          <p className="mt-0.5 text-[8px] text-neutral-300">
            {orientationLabel}
          </p>
        </div>
      </Html>

      <group rotation={[...extraRotation] as [number, number, number]}>
        <group ref={flipGroupRef} onClick={handleClick}>
          {/* ── 正面 mesh：逆位时 Z 轴旋转 180° ── */}
          <mesh
            geometry={SHARED_CARD_GEOMETRY}
            position={[0, 0, 0.005]}
            rotation={[0, 0, data.isReversed ? Math.PI : 0]}
          >
            <meshStandardMaterial
              map={frontMap}
              color="#ffffff"
              roughness={0.4}
              metalness={0.6}
              toneMapped={false}
            />
          </mesh>

          {/* ── 背面 mesh ── */}
          <mesh
            geometry={SHARED_CARD_GEOMETRY}
            position={[0, 0, -0.005]}
            rotation={[0, Math.PI, 0]}
          >
            <meshStandardMaterial
              map={backMap}
              color="#ffffff"
              roughness={0.4}
              metalness={0.6}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export const CardMesh = memo(CardMeshComponent);