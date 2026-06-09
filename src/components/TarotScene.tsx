"use client";

import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { Suspense, memo, useCallback, useMemo } from "react";
import { CardMesh } from "@/components/CardMesh";
import { getCardPositions } from "@/components/cardShared";
import { useTarotStore } from "@/store/useTarotStore";
import type { SelectedCardPreview } from "@/types/tarot";

export interface TarotSceneProps {
  cards: SelectedCardPreview[];
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={2.0} />
      <Stars radius={100} depth={50} count={10000} factor={0.5} saturation={0} fade speed={1} />
      <directionalLight position={[0, 5, 5]} intensity={3} />
      <pointLight position={[-3, 2, 2]} color="#8b5cf6" intensity={10} />
      <pointLight position={[3, 2, 2]} color="#fbbf24" intensity={10} />
      <pointLight
        position={[5, 5, 5]}
        intensity={50}
        color="#fbbf24"
        distance={20}
      />
    </>
  );
}

const SceneLightsMemo = memo(SceneLights);

function SceneCards({
  cards,
}: {
  cards: SelectedCardPreview[];
}) {
  const openDetail = useTarotStore((s) => s.openDetail);

  const handleDetailOpen = useCallback(
    (cardData: SelectedCardPreview) => openDetail(cardData),
    [openDetail]
  );

  const positions = useMemo(() => getCardPositions(cards.length), [cards.length]);

  const meshes = useMemo(
    () =>
      cards.map((cardData, i) => (
        <CardMesh
          key={`${cardData.cardIndex}-${cardData.orientation}-${i}`}
          position={positions[i]}
          data={cardData}
          onDetailOpen={handleDetailOpen}
        />
      )),
    [cards, positions, handleDetailOpen]
  );

  return <>{meshes}</>;
}

const SceneCardsMemo = memo(SceneCards);

function PostFX() {
  return (
    <EffectComposer enableNormalPass={false}>
      <Bloom luminanceThreshold={0.1} mipmapBlur intensity={1.5} />
    </EffectComposer>
  );
}

const PostFXMemo = memo(PostFX);

/** 根据卡牌数量动态拉远摄像机，确保法阵不溢出 */
function getCameraZ(cardCount: number): number {
  if (cardCount >= 7) return 16;
  if (cardCount >= 5) return 13;
  return 10;
}

function TarotSceneComponent({ cards }: TarotSceneProps) {
  const z = getCameraZ(cards.length);

  return (
    <div className="relative z-0 h-full w-full">
      <Canvas
        className="h-full w-full"
        camera={{ position: [0, 0, z], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <SceneLightsMemo />
          <SceneCardsMemo cards={cards} />
          <PostFXMemo />
        </Suspense>
      </Canvas>
    </div>
  );
}

export const TarotScene = memo(TarotSceneComponent);