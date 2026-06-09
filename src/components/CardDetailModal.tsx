"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo } from "react";
import { useTarotStore } from "@/store/useTarotStore";

const COS_BASE =
  "https://2018928-1413600525.cos.ap-guangzhou.myqcloud.com/images";

function resolveImagePath(cardIndex: number): string {
  if (cardIndex >= 0 && cardIndex <= 77) {
    return `${COS_BASE}/${cardIndex}.png`;
  }
  return `${COS_BASE}/cardback.png`;
}

const STARDUST_PARTICLES = Array.from({ length: 30 }, (_, i) => {
  const size = 2 + Math.random() * 4;
  const duration = 4 + Math.random() * 6;
  const delay = Math.random() * 5;
  const left = Math.random() * 100;
  const top = Math.random() * 100;
  const driftX = (Math.random() - 0.5) * 80;
  const driftY = -(20 + Math.random() * 60);
  const isGold = Math.random() < 0.35;
  return { id: i, size, duration, delay, left, top, driftX, driftY, isGold };
});

export default function CardDetailModal() {
  const activeCard = useTarotStore((s) => s.activeDetailCard);
  const closeDetail = useTarotStore((s) => s.closeDetail);

  const particles = useMemo(() => STARDUST_PARTICLES, []);

  return (
    <AnimatePresence>
      {activeCard !== null && (
        <motion.div
          key="detail-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/90 backdrop-blur-xl"
          onClick={closeDetail}
        >
          {/* ── 星尘虚空特效层 ── */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {particles.map((p) => (
              <div
                key={p.id}
                className="absolute rounded-full"
                style={{
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  left: `${p.left}%`,
                  top: `${p.top}%`,
                  opacity: 0,
                  backgroundColor: p.isGold ? "#d4af37" : "#8b5cf6",
                  boxShadow: p.isGold
                    ? `0 0 ${p.size * 3}px rgba(212, 175, 55, 0.6), 0 0 ${p.size * 6}px rgba(212, 175, 55, 0.2)`
                    : `0 0 ${p.size * 3}px rgba(139, 92, 246, 0.5), 0 0 ${p.size * 6}px rgba(139, 92, 246, 0.15)`,
                  animation: `stardust-drift ${p.duration}s ease-in-out ${p.delay}s infinite`,
                  animationName: "stardust-drift",
                  "--drift-x": `${p.driftX}px`,
                  "--drift-y": `${p.driftY}px`,
                } as React.CSSProperties}
              />
            ))}
          </div>

          {/* ── Content ── */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 mx-auto my-12 w-full max-w-xl px-6 pb-16"
          >
            <div className="mb-8 flex justify-end">
              <button
                type="button"
                onClick={closeDetail}
                className="select-none font-serif text-xs tracking-[0.25em] text-gold/60 transition-colors hover:text-gold"
              >
                ✕ CLOSE
              </button>
            </div>

            <div className="mx-auto mb-10 w-64">
              <div className="overflow-hidden rounded-sm border border-gold/40 shadow-[0_0_40px_rgba(184,155,94,0.15)]">
                <img
                  src={resolveImagePath(activeCard.cardIndex)}
                  alt={activeCard.card}
                  className="block w-full"
                />
              </div>
            </div>

            <h2 className="mb-1 text-center font-serif text-2xl font-semibold tracking-wide text-gold">
              {activeCard.card}
            </h2>

            <p
              className={`mb-6 text-center font-serif text-xs tracking-[0.2em] ${
                activeCard.isReversed ? "text-red-400/70" : "text-gold/50"
              }`}
            >
              {activeCard.isReversed ? "逆 位" : "正 位"}
            </p>

            <div className="mb-8 flex flex-wrap justify-center gap-2">
              {activeCard.core_keywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-sm border border-gold/20 px-3 py-1 font-serif text-xs tracking-wider text-gold/70"
                >
                  {kw}
                </span>
              ))}
            </div>

            <div className="mb-8 border-t border-gold/10" />

            <div className="space-y-8">
              <ReadingBlock label="过去" data={activeCard.readings.past} />
              <ReadingBlock label="现在" data={activeCard.readings.present} />
              <ReadingBlock label="未来" data={activeCard.readings.future} />
              <ReadingBlock label="建议" data={activeCard.readings.advice} />
            </div>

            <div className="h-16" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ReadingBlock({
  label,
  data,
}: {
  label: string;
  data: { short_title: string; full: string };
}) {
  return (
    <div>
      <h3 className="mb-2 font-serif text-sm tracking-[0.2em] text-gold/60">
        {label}
      </h3>
      <p className="mb-3 font-serif text-base font-medium leading-loose tracking-wide text-gold/80">
        {data.short_title}
      </p>
      <p className="text-sm leading-loose tracking-wide text-mystic/60">
        {data.full}
      </p>
    </div>
  );
}