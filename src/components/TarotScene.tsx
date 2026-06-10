"use client";

import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { Suspense, memo, useCallback, useMemo } from "react";
import { CardMesh } from "@/components/CardMesh";
import { getCardPositions, getCardRotation } from "@/components/cardShared";
import { useTarotStore } from "@/store/useTarotStore";
import type { SpreadKey } from "@/store/useTarotStore";
import type { SelectedCardPreview } from "@/types/tarot";

export interface TarotSceneProps {
  cards: SelectedCardPreview[];
  spreadKey: SpreadKey;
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
  spreadKey,
}: {
  cards: SelectedCardPreview[];
  spreadKey: SpreadKey;
}) {
  const openDetail = useTarotStore((s) => s.openDetail);

  const handleDetailOpen = useCallback(
    (cardData: SelectedCardPreview) => openDetail(cardData),
    [openDetail]
  );

  const positions = useMemo(
    () => getCardPositions(cards.length, spreadKey),
    [cards.length, spreadKey]
  );

  const meshes = useMemo(
    () =>
      cards.map((cardData, i) => {
        const extraRotation = getCardRotation(i, cards.length, spreadKey);
        return (
          <CardMesh
            key={`${cardData.cardIndex}-${cardData.orientation}-${i}`}
            position={positions[i]}
            data={cardData}
            onDetailOpen={handleDetailOpen}
            extraRotation={extraRotation}
          />
        );
      }),
    [cards, positions, spreadKey, handleDetailOpen]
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

/** 根据卡牌数量动态拉远摄像机，确保宏阵法阵不溢出 */
function getCameraZ(cardCount: number): number {
  if (cardCount >= 12) return 28;
  if (cardCount >= 10) return 24;
  if (cardCount >= 7) return 20;
  if (cardCount >= 5) return 13;
  return 10;
}

function TarotSceneComponent({ cards, spreadKey }: TarotSceneProps) {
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
          <SceneCardsMemo cards={cards} spreadKey={spreadKey} />
          <PostFXMemo />
        </Suspense>
      </Canvas>
    </div>
  );
}

export const TarotScene = memo(TarotSceneComponent);