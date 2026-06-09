"use client";

import { Html, Sparkles, useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { memo, useCallback, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { Group } from "three";
import { SHARED_CARD_GEOMETRY } from "@/components/cardShared";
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
}

function CardMeshComponent({
  position,
  data,
  onDetailOpen,
}: CardMeshProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const flipGroupRef = useRef<Group>(null);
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

    const targetRotation = isFlipped ? 0 : Math.PI;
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

  return (
    <group position={position} scale={1.3}>
      <Sparkles count={30} scale={[3, 4, 1]} size={2} speed={0.4} opacity={0.5} color="#d4af37">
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
    </Sparkles>
    </group>
  );
}

export const CardMesh = memo(CardMeshComponent);