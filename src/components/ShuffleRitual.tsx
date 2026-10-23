"use client";

import { motion, type Variants } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { CARDBACK_URL } from "@/lib/posterImages";

/** 整段仪式总时长（ms）— 父组件据此控制 isShuffling 生命周期 */
export const RITUAL_MS = 2600;

const CARD_COUNT = 78;
const CARD_W = 60;
const CARD_H = 90;

/** 仪式三阶段：汇聚 → 绽放 → 坍缩 */
type Phase = "gather" | "burst" | "implode";

interface CardSlot {
  idx: number;
  startX: number;
  startY: number;
  startRotate: number;
  burstX: number;
  burstY: number;
  burstRotate: number;
  gatherDelay: number;
  burstDelay: number;
  implodeDelay: number;
}

/** 黄金角 (137.508°) 向日葵螺旋布点 — 神圣几何式均匀绽放 */
function computeSlots(): CardSlot[] {
  const GOLDEN = 137.508;
  return Array.from({ length: CARD_COUNT }, (_, i) => {
    const angle = i * GOLDEN;
    const radius = 34 + 148 * Math.sqrt((i + 0.5) / CARD_COUNT);
    const rad = (angle * Math.PI) / 180;
    return {
      idx: i,
      startX: (i - CARD_COUNT / 2) * 16,
      startY: 460 + (i % 7) * 34,
      startRotate: ((i * 53) % 60) - 30,
      burstX: Math.cos(rad) * radius,
      burstY: Math.sin(rad) * radius * 0.72,
      burstRotate: (angle % 360) - 180,
      gatherDelay: i * 0.0028,
      burstDelay: (i % 13) * 0.006,
      implodeDelay: ((CARD_COUNT - i) % 20) * 0.004,
    };
  });
}

const cardVariants: Variants = {
  gather: (slot: CardSlot) => ({
    x: 0,
    y: 0,
    rotate: 0,
    scale: 0.5,
    opacity: 1,
    transition: { duration: 0.4, ease: "easeOut", delay: slot.gatherDelay },
  }),
  burst: (slot: CardSlot) => ({
    x: slot.burstX,
    y: slot.burstY,
    rotate: slot.burstRotate,
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 130,
      damping: 15,
      delay: slot.burstDelay,
    },
  }),
  implode: (slot: CardSlot) => ({
    x: 0,
    y: 0,
    rotate: 0,
    scale: 0.15,
    opacity: 0,
    transition: {
      duration: 0.45,
      ease: [0.7, 0, 0.3, 1],
      delay: slot.implodeDelay,
    },
  }),
};

const ringVariants: Variants = {
  gather: { rotate: 0 },
  burst: {
    rotate: 150,
    transition: { duration: 1.15, ease: "easeInOut" },
  },
  implode: {
    rotate: 210,
    transition: { duration: 0.4, ease: "easeIn" },
  },
};

const flashVariants: Variants = {
  gather: { scale: 0.2, opacity: 0 },
  burst: {
    scale: 1.15,
    opacity: 0.45,
    transition: { duration: 0.8, ease: "easeOut" },
  },
  implode: {
    scale: 2.6,
    opacity: 0,
    transition: { duration: 0.5, ease: "easeIn" },
  },
};

const circleVariants: Variants = {
  gather: { opacity: 0, scale: 0.6 },
  burst: {
    opacity: 0.55,
    scale: 1,
    transition: { duration: 0.7, ease: "easeOut" },
  },
  implode: {
    opacity: 0,
    scale: 0.7,
    transition: { duration: 0.35, ease: "easeIn" },
  },
};

const titleVariants: Variants = {
  gather: { opacity: 0, y: 10, letterSpacing: "0.4em" },
  burst: {
    opacity: 1,
    y: 0,
    letterSpacing: "0.5em",
    transition: { duration: 0.6, delay: 0.15, ease: "easeOut" },
  },
  implode: {
    opacity: 0,
    letterSpacing: "0.65em",
    transition: { duration: 0.4, ease: "easeIn" },
  },
};

/** 全屏洗牌仪式：汇聚 → 黄金角绽放 → 坍缩闪光。
 *  纯 DOM/framer-motion 层，不触碰 3D Canvas；transform/opacity 合成器动画，
 *  78 张牌全部复用同一张已缓存的牌背图。 */
export default function ShuffleRitual() {
  const [phase, setPhase] = useState<Phase>("gather");
  const slots = useMemo(() => computeSlots(), []);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("burst"), 650);
    const t2 = setTimeout(() => setPhase("implode"), 1800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <motion.div
      role="status"
      aria-label="洗牌中"
      className="fixed inset-0 z-[70] overflow-hidden bg-[#050308]/85 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.25 } }}
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
    >
      {/* ── 旋转魔法阵（外环顺转 / 六芒星逆转）── */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        variants={circleVariants}
        initial="gather"
        animate={phase}
      >
        <svg
          width="480"
          height="480"
          viewBox="0 0 480 480"
          fill="none"
          className="absolute"
        >
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            style={{ originX: "240px", originY: "240px" }}
          >
            <circle
              cx="240"
              cy="240"
              r="218"
              stroke="#d4af37"
              strokeWidth="1"
              strokeDasharray="4 10"
              opacity="0.7"
            />
            <circle
              cx="240"
              cy="240"
              r="196"
              stroke="#d4af37"
              strokeWidth="0.6"
              opacity="0.35"
            />
          </motion.g>
          <motion.g
            animate={{ rotate: -360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{ originX: "240px", originY: "240px" }}
          >
            <circle
              cx="240"
              cy="240"
              r="150"
              stroke="#d4af37"
              strokeWidth="0.8"
              opacity="0.5"
            />
            <polygon
              points="240,90 369.9,315 110.1,315"
              stroke="#d4af37"
              strokeWidth="0.8"
              opacity="0.45"
            />
            <polygon
              points="240,390 369.9,165 110.1,165"
              stroke="#d4af37"
              strokeWidth="0.8"
              opacity="0.45"
            />
          </motion.g>
        </svg>
      </motion.div>

      {/* ── 中心金色辉光 ── */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(212,175,55,0.5) 0%, rgba(139,92,246,0.22) 42%, transparent 70%)",
        }}
        variants={flashVariants}
        initial="gather"
        animate={phase}
      />

      {/* ── 78 张牌：汇聚成堆 → 螺旋绽放 → 坍缩 ── */}
      <motion.div
        className="absolute inset-0"
        variants={ringVariants}
        initial="gather"
        animate={phase}
      >
        {slots.map((slot) => (
          <motion.div
            key={slot.idx}
            className="absolute left-1/2 top-1/2 rounded-[3px] border border-[#d4af37]/25 bg-[#0a0a0f]"
            style={{
              width: CARD_W,
              height: CARD_H,
              marginLeft: -CARD_W / 2,
              marginTop: -CARD_H / 2,
              backgroundImage: `url(${CARDBACK_URL})`,
              backgroundSize: "cover",
              boxShadow: "0 0 10px rgba(212, 175, 55, 0.12)",
            }}
            custom={slot}
            variants={cardVariants}
            initial={{
              x: slot.startX,
              y: slot.startY,
              rotate: slot.startRotate,
              scale: 0.9,
              opacity: 0,
            }}
            animate={phase}
          />
        ))}
      </motion.div>

      {/* ── 仪式题铭 ── */}
      <div className="absolute inset-x-0 bottom-[16%] flex flex-col items-center gap-3">
        <motion.p
          className="select-none font-serif text-lg text-[#d4af37]"
          variants={titleVariants}
          initial="gather"
          animate={phase}
        >
          SHUFFLING THE VOID
        </motion.p>
        <motion.p
          className="select-none text-xs tracking-[0.4em] text-mystic/50"
          initial={{ opacity: 0 }}
          animate={{
            opacity: phase === "burst" ? 1 : 0,
            transition: { duration: 0.4 },
          }}
        >
          命运 · 重构中
        </motion.p>
      </div>
    </motion.div>
  );
}
