﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿"use client";

import dynamic from "next/dynamic";
import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { buildPreview } from "@/lib/tarotData";
import { CARDBACK_URL } from "@/lib/posterImages";
import { useTarotStore } from "@/store/useTarotStore";
import CardDetailModal from "@/components/CardDetailModal";
import PosterPreviewModal from "@/components/PosterPreviewModal";
import ShuffleRitual, { RITUAL_MS } from "@/components/ShuffleRitual";
import SpreadLayout2D from "@/components/SpreadLayout2D";
import SpreadSelector from "@/components/SpreadSelector";
import type { SpreadType } from "@/lib/posterSlots";
import type { SelectedCardPreview } from "@/types/tarot";

const TarotScene = dynamic(
  () =>
    import("@/components/TarotScene").then((mod) => ({
      default: mod.TarotScene,
    })),
  {
    ssr: false,
    loading: () => (
      <p className="text-center text-sm text-mystic/50">加载 3D 场景…</p>
    ),
  }
);

const CARD_COUNT = 78;

// ── 多米诺骨牌波浪式洗牌动效 ──
const shuffleContainerVariants = {
  idle: {},
  shuffle: {
    transition: {
      staggerChildren: 0.018,
      staggerDirection: 1,
      delayChildren: 0.05,
    },
  },
};

const shuffleItemVariants = {
  idle: {
    scale: 1,
    y: 0,
    boxShadow: "0 0 0px rgba(212, 175, 55, 0)",
  },
  shuffle: {
    y: [0, -22, 8, -14, 2, 0],
    scale: [1, 0.92, 1.04, 0.96, 1.01, 1],
    boxShadow: [
      "0 0 0px rgba(212, 175, 55, 0)",
      "0 0 18px rgba(212, 175, 55, 0.5)",
      "0 0 8px rgba(212, 175, 55, 0.3)",
      "0 0 14px rgba(212, 175, 55, 0.35)",
      "0 0 4px rgba(212, 175, 55, 0.15)",
      "0 0 0px rgba(212, 175, 55, 0)",
    ],
    transition: { duration: 1.5, ease: "easeInOut" as const },
  },
};

const DIGIT_ONLY_RE = /[^0-9]/g;

function getPromptText(slotCount: number, filledCount: number): string {
  if (slotCount === 1) return "✧ DRAW ONE CARD ✧";
  if (slotCount === 3) return "✧ SELECT THREE CARDS ✧";
  if (slotCount === 5) return "✧ CROSSROADS DECISION ✧";
  if (slotCount === 7) return "✧ THE HORSESHOE FATE ✧";
  return `✧ SELECT ${slotCount} CARDS ✧`;
}

/** 将 cardCount 安全映射为 SpreadType */
function toSpreadType(cardCount: number): SpreadType {
  if (cardCount === 1 || cardCount === 3 || cardCount === 5 || cardCount === 7 || cardCount === 10 || cardCount === 12) {
    return cardCount as SpreadType;
  }
  return 3; // fallback
}

export default function HomePage() {
  const appStage = useTarotStore((s) => s.appStage);
  const slots = useTarotStore((s) => s.slots);
  const selectedIndices = useTarotStore((s) => s.selectedIndices);
  const selectedSpread = useTarotStore((s) => s.selectedSpread);
  const selectCard = useTarotStore((s) => s.selectCard);
  const removeCardByVisualNumber = useTarotStore(
    (s) => s.removeCardByVisualNumber
  );
  const setSlotByVisualNumber = useTarotStore(
    (s) => s.setSlotByVisualNumber
  );
  const shuffleDeck = useTarotStore((s) => s.shuffleDeck);
  const setSelectedSpread = useTarotStore((s) => s.setSelectedSpread);
  const confirmDraw = useTarotStore((s) => s.confirmDraw);
  const reset = useTarotStore((s) => s.reset);

  const [isShuffling, setIsShuffling] = useState(false);
  const [shakeError, setShakeError] = useState(false);
  const [posterOpen, setPosterOpen] = useState(false);

  const slotCount = selectedSpread?.cardCount ?? 3;

  const isDrawing = appStage === "card-drawing";
  const isReading = appStage === "reading";

  const selectedVisualNumberSet = useMemo(() => {
    const set = new Set<number>();
    for (const slot of slots) {
      if (slot !== null) set.add(slot.visualNumber);
    }
    return set;
  }, [slots]);

  const filledCount = useMemo(
    () => slots.filter((s) => s !== null).length,
    [slots]
  );

  const sceneCards: SelectedCardPreview[] = useMemo(
    () =>
      isReading
        ? slots
            .filter((s): s is NonNullable<typeof s> => s !== null)
            .map((s) => buildPreview(s.index, s.isReversed))
        : [],
    [isReading, slots]
  );

  const previews = useMemo(() => {
    if (filledCount < slotCount) return null;
    return slots.map((slot) =>
      slot !== null ? buildPreview(slot.index, slot.isReversed) : null
    );
  }, [slots, filledCount, slotCount]);

  const triggerShake = useCallback(() => {
    if (shakeError) return;
    setShakeError(true);
    setTimeout(() => setShakeError(false), 350);
  }, [shakeError]);

  const handleCardBackClick = useCallback(
    (deckSlot: number) => {
      const visualNumber = deckSlot + 1;
      if (selectedVisualNumberSet.has(visualNumber)) {
        removeCardByVisualNumber(visualNumber);
      } else {
        if (filledCount >= slotCount) {
          triggerShake();
          return;
        }
        selectCard(deckSlot);
      }
    },
    [selectedVisualNumberSet, removeCardByVisualNumber, selectCard, filledCount, slotCount, triggerShake]
  );

  const handleShuffle = useCallback(() => {
    if (isShuffling) return;
    setIsShuffling(true);
    shuffleDeck();
    setTimeout(() => setIsShuffling(false), RITUAL_MS);
  }, [isShuffling, shuffleDeck]);

  const handleSeekInputChange = useCallback(
    (slotIndex: number, raw: string) => {
      const cleaned = raw.replace(DIGIT_ONLY_RE, "");
      if (cleaned === "") {
        setSlotByVisualNumber(slotIndex, null);
        return;
      }
      const num = Number(cleaned);
      if (num < 1 || num > CARD_COUNT) {
        triggerShake();
        return;
      }
      if (num !== selectedIndices[slotIndex]) {
        setSlotByVisualNumber(slotIndex, num);
      }
    },
    [setSlotByVisualNumber, selectedIndices, triggerShake]
  );

  const handleSeekKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (
        e.key === "e" ||
        e.key === "E" ||
        e.key === "." ||
        e.key === "," ||
        e.key === "-" ||
        e.key === "+"
      ) {
        e.preventDefault();
      }
    },
    []
  );

  const inputValues = useMemo(
    () =>
      Array.from({ length: slotCount }, (_, i) => {
        const vn = selectedIndices[i];
        return vn !== undefined ? String(vn) : "";
      }),
    [selectedIndices, slotCount]
  );

  const promptText = useMemo(
    () => getPromptText(slotCount, filledCount),
    [slotCount, filledCount]
  );

  const canConfirm = useMemo(() => {
    if (filledCount < slotCount) return false;
    for (const slot of slots) {
      if (!slot) return false;
      if (slot.index < 0 || slot.index >= CARD_COUNT) return false;
    }
    return true;
  }, [slots, filledCount, slotCount]);

  const handleConfirmDraw = useCallback(() => {
    if (!canConfirm) return;
    confirmDraw();
  }, [canConfirm, confirmDraw]);

  // ── Stage: Spread Selection ──
  if (appStage === "spread-selection") {
    return (
      <main className="min-h-screen w-screen bg-void-parchment">
        <SpreadSelector onSelect={setSelectedSpread} />
      </main>
    );
  }

  return (
    <main
      className={`relative bg-void-parchment ${
        isReading
          ? "min-h-screen w-screen overflow-x-hidden overflow-y-auto"
          : isDrawing
            ? "min-h-screen w-screen overflow-x-hidden overflow-y-auto pb-32"
            : "flex h-screen w-screen flex-col overflow-hidden"
      }`}
    >
      {/* ── 深渊呼吸叠加层 ── */}
      <div className="animate-void-breath pointer-events-none fixed inset-0 z-0 bg-void-parchment" />

      {/* ── CSS 星尘点阵 ── */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute left-[10%] top-[15%] h-[2px] w-[2px] rounded-full bg-gold/30" style={{ animation: "stardust-float 6s ease-in-out infinite", animationDelay: "0s" }} />
        <div className="absolute left-[25%] top-[8%] h-[1px] w-[1px] rounded-full bg-gold/25" style={{ animation: "stardust-drift 8s ease-in-out infinite", animationDelay: "1.2s", ["--drift-y" as string]: "-40px", ["--drift-x" as string]: "20px" }} />
        <div className="absolute left-[45%] top-[22%] h-[2px] w-[2px] rounded-full bg-gold/20" style={{ animation: "stardust-float 7s ease-in-out infinite", animationDelay: "2.5s" }} />
        <div className="absolute left-[70%] top-[12%] h-[1px] w-[1px] rounded-full bg-gold/30" style={{ animation: "stardust-drift 9s ease-in-out infinite", animationDelay: "0.6s", ["--drift-y" as string]: "-35px", ["--drift-x" as string]: "-18px" }} />
        <div className="absolute left-[85%] top-[30%] h-[2px] w-[2px] rounded-full bg-gold/15" style={{ animation: "stardust-float 6.5s ease-in-out infinite", animationDelay: "4s" }} />
        <div className="absolute left-[15%] top-[55%] h-[1px] w-[1px] rounded-full bg-gold/20" style={{ animation: "stardust-drift 8.5s ease-in-out infinite", animationDelay: "3.2s", ["--drift-y" as string]: "-28px", ["--drift-x" as string]: "25px" }} />
        <div className="absolute left-[55%] top-[48%] h-[2px] w-[2px] rounded-full bg-gold/25" style={{ animation: "stardust-float 7.2s ease-in-out infinite", animationDelay: "1.8s" }} />
        <div className="absolute left-[78%] top-[65%] h-[1px] w-[1px] rounded-full bg-gold/15" style={{ animation: "stardust-drift 8s ease-in-out infinite", animationDelay: "5s", ["--drift-y" as string]: "-32px", ["--drift-x" as string]: "-22px" }} />
      </div>

      {/* ── Header ── */}
      <header className="relative z-10 flex shrink-0 items-center justify-between border-b border-gold/10 px-8 py-5">
        <h1 className="select-none font-serif text-lg font-semibold tracking-[0.3em] text-gold">
          AETHERIC VOID
        </h1>
        <div className="flex items-center gap-4">
          <span className="select-none font-serif text-[10px] tracking-[0.2em] text-gold/40">
            {selectedSpread?.name}
          </span>
          {isReading && (
            <button
              type="button"
              onClick={reset}
              className="select-none font-serif text-xs tracking-[0.2em] text-mystic/60 transition-colors hover:text-gold"
            >
              重 置
            </button>
          )}
        </div>
      </header>

      {/* ── Card Drawing Stage ── */}
      <AnimatePresence>
        {isDrawing && (
          <motion.div
            key="selection"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="relative z-10 flex shrink-0 flex-col gap-6 px-8 py-8"
          >
            {/* Prompt */}
            <div className="text-center">
              <p className="select-none font-serif text-base tracking-[0.25em] text-gold/80">
                {promptText}
              </p>
              <p className="mt-2 select-none text-xs tracking-widest text-mystic/50">
                {filledCount} / {slotCount} · 凭直觉点选
              </p>
            </div>

            {/* Card Slider */}
            <div className="space-y-2">
              <div className="w-full max-w-full px-4">
                <motion.div
                className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 [-webkit-overflow-scrolling:touch]"
                variants={shuffleContainerVariants}
                animate={isShuffling ? "shuffle" : "idle"}
              >
                {Array.from({ length: CARD_COUNT }, (_, index) => {
                  const visualNumber = index + 1;
                  const selected = selectedVisualNumberSet.has(visualNumber);
                  return (
                    <motion.button
                      key={index}
                      type="button"
                      variants={shuffleItemVariants}
                      onClick={() => handleCardBackClick(index)}
                      className={`h-48 w-32 shrink-0 snap-start overflow-hidden rounded-sm border transition-all duration-300 ${
                        selected
                          ? "border-gold shadow-[0_0_16px_rgba(184,155,94,0.25)]"
                          : "border-gold/20 hover:border-gold/40"
                      }`}
                      style={{
                        boxShadow: selected
                          ? "0 0 16px rgba(184, 155, 94, 0.25)"
                          : undefined,
                      }}
                    >
                      <img
                        src={CARDBACK_URL}
                        alt={`牌背 ${visualNumber}`}
                        className="h-full w-full object-cover"
                        draggable={false}
                      />
                    </motion.button>
                  );
                })}
              </motion.div>
              </div>
              <p className="select-none text-center text-[10px] tracking-[0.15em] text-mystic/30">
                共 {CARD_COUNT} 张 · 滑动浏览
              </p>
            </div>

            {/* ── 神圣几何法阵卡槽 (1/3/5/7 自动适配) ── */}
            <SpreadLayout2D slotCount={slotCount} slots={slots} spreadKey={selectedSpread?.spreadKey ?? "timeflow"} />

            {/* ── Seek Input ── */}
            <motion.div
              className="flex items-center justify-center gap-3"
              animate={
                shakeError
                  ? { x: [-5, 5, -5, 5, 0] }
                  : { x: 0 }
              }
              transition={{ duration: 0.3 }}
            >
              {Array.from({ length: slotCount }, (_, i) => (
                <input
                  key={i}
                  type="text"
                  inputMode="numeric"
                  placeholder="—"
                  value={inputValues[i]}
                  onChange={(e) => handleSeekInputChange(i, e.target.value)}
                  onKeyDown={handleSeekKeyDown}
                  className={`h-9 w-16 rounded-sm border bg-transparent text-center font-serif text-sm tracking-[0.15em] text-mystic/60 placeholder:text-mystic/20 focus:outline-none transition-colors ${
                    shakeError
                      ? "border-red-500/60"
                      : "border-gold/20 focus:border-gold/50"
                  }`}
                />
              ))}
              <button
                type="button"
                onClick={handleShuffle}
                disabled={isShuffling}
                className={`h-9 rounded-sm border bg-transparent px-5 font-serif text-xs tracking-[0.2em] transition-colors ${
                  isShuffling
                    ? "cursor-not-allowed border-gold/10 text-gold/30"
                    : "border-gold/30 text-gold/70 hover:border-gold/60 hover:text-gold"
                }`}
              >
                SEEK
              </button>
            </motion.div>

            {/* ── 凝聚星体意识 (CONFIRM DRAW) ── */}
            <div className="flex justify-center">
              <motion.button
                type="button"
                onClick={handleConfirmDraw}
                disabled={!canConfirm}
                className={`select-none rounded-sm border px-8 py-4 font-serif text-sm tracking-[0.25em] transition-all duration-500 ${
                  canConfirm
                    ? "border-gold/60 bg-transparent text-gold shadow-[0_0_24px_rgba(212,175,55,0.15)] hover:border-gold hover:text-[#e5c279] hover:shadow-[0_0_36px_rgba(212,175,55,0.3)]"
                    : "cursor-not-allowed border-gold/10 bg-transparent text-gold/20"
                }`}
                whileHover={canConfirm ? { scale: 1.02 } : {}}
                whileTap={canConfirm ? { scale: 0.98 } : {}}
              >
                {canConfirm ? (
                  <motion.span
                    className="inline-block"
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    ✧ CONFIRM DRAW ✧
                  </motion.span>
                ) : (
                  <span>✧ CONFIRM DRAW ✧</span>
                )}
                <motion.p
                  className="mt-1 select-none text-[10px] tracking-[0.2em] text-gold/30"
                  animate={canConfirm ? { opacity: [0.3, 0.6, 0.3] } : { opacity: 0.2 }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  {canConfirm
                    ? "凝聚星体意识"
                    : `${filledCount} / ${slotCount} · 待选满`}
                </motion.p>
              </motion.button>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-center gap-8">
              <button
                type="button"
                onClick={handleShuffle}
                disabled={isShuffling}
                className="select-none font-serif text-xs tracking-[0.2em] text-mystic/60 transition-colors hover:text-gold disabled:cursor-not-allowed disabled:opacity-40"
              >
                洗 牌
              </button>
              <button
                type="button"
                onClick={reset}
                className="select-none font-serif text-xs tracking-[0.2em] text-mystic/60 transition-colors hover:text-gold"
              >
                返回
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── 3D 霸屏 Canvas — h-screen, 阅读态独占首屏 ── */}
      <section
        className={`relative z-0 shrink-0 ${
          isReading ? "h-screen" : "min-h-0 flex-1"
        }`}
      >
        {isReading && sceneCards.length > 0 && (
          <TarotScene
            cards={sceneCards}
            spreadKey={selectedSpread?.spreadKey ?? "timeflow"}
          />
        )}

        {/* ── 滚动提示箭头（仅阅读态）── */}
        {isReading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="pointer-events-none absolute bottom-8 left-1/2 z-20 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="flex flex-col items-center gap-2"
            >
              <span className="font-serif text-[10px] tracking-[0.25em] text-gold/40">
                SCROLL TO REVEAL
              </span>
              <div className="flex flex-col items-center gap-1">
                <motion.div
                  animate={{ opacity: [0.3, 0.8, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0 }}
                  className="h-4 w-[1px] bg-gold/30"
                />
                <motion.div
                  animate={{ opacity: [0.2, 0.7, 0.2] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                  className="h-4 w-[1px] bg-gold/25"
                />
                <motion.div
                  animate={{ opacity: [0.1, 0.5, 0.1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                  className="h-4 w-[1px] bg-gold/20"
                />
              </div>
              <motion.span
                animate={{ opacity: [0.3, 0.7, 0.3], y: [0, 3, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="font-serif text-lg text-gold/40"
              >
                ↓
              </motion.span>
            </motion.div>
          </motion.div>
        )}
      </section>

      {/* ── Reading Panel — 位于霸屏 Canvas 正下方，需滚动才能看到 ── */}
      <AnimatePresence>
        {isReading && previews !== null && (
          <motion.section
            key="reading"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
            className="pointer-events-auto relative z-10 border-t border-gold/10 bg-black/40 backdrop-blur-md"
          >
            <div className="flex flex-col gap-6 p-6">
              <div className="flex gap-6">
                {previews.map((preview, i) =>
                  preview ? (
                    <div
                      key={i}
                      className="flex min-w-0 flex-1 flex-col gap-3"
                    >
                      <div className="flex items-baseline gap-3">
                        <h2 className="font-serif text-lg font-semibold tracking-wide text-gold">
                          {preview.card}
                        </h2>
                        <span
                          className={`select-none font-serif text-[10px] tracking-[0.15em] ${
                            preview.isReversed
                              ? "text-red-400/70"
                              : "text-gold/50"
                          }`}
                        >
                          {preview.isReversed ? "逆 位" : "正 位"}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-mystic/70">
                        {preview.core_keywords.join(" · ")}
                      </p>
                      <div className="mt-1 space-y-2 text-xs leading-relaxed text-mystic/50">
                        <p>
                          <span className="text-gold/60">过去 · </span>
                          {preview.readings.past.short_title}
                        </p>
                        <p>
                          <span className="text-gold/60">现在 · </span>
                          {preview.readings.present.short_title}
                        </p>
                        <p>
                          <span className="text-gold/60">未来 · </span>
                          {preview.readings.future.short_title}
                        </p>
                        <p>
                          <span className="text-gold/60">建议 · </span>
                          {preview.readings.advice.short_title}
                        </p>
                      </div>
                    </div>
                  ) : null
                )}
              </div>

              {sceneCards.length > 0 && selectedSpread && (
                <div className="flex justify-center gap-6 border-t border-gold/10 pt-5">
                  <button
                    type="button"
                    onClick={() => setPosterOpen(true)}
                    className="select-none rounded-sm border border-gold/30 bg-transparent px-6 py-2.5 font-serif text-xs tracking-[0.2em] text-gold/80 transition-colors hover:border-gold/60 hover:text-gold"
                  >
                    查看宿命海报
                  </button>
                </div>
              )}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ── Shuffle Ritual Overlay ── */}
      <AnimatePresence>
        {isShuffling && <ShuffleRitual key="ritual" />}
      </AnimatePresence>

      {/* ── Detail Modal ── */}
      <CardDetailModal />

      {/* ── Poster Preview Modal ── */}
      {sceneCards.length > 0 && selectedSpread && (
        <PosterPreviewModal
          isOpen={posterOpen}
          onClose={() => setPosterOpen(false)}
          drawnCards={sceneCards}
          spreadType={toSpreadType(selectedSpread.cardCount)}
        />
      )}
    </main>
  );
}