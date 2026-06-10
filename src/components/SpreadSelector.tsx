"use client";

import { motion } from "framer-motion";
import type { SpreadInfo } from "@/store/useTarotStore";

type IconType = "star" | "triangle" | "cross" | "horseshoe" | "pentagon" | "knot" | "circle";

const SPREADS: (SpreadInfo & { en: string; icon: IconType })[] = [
  {
    name: "每日一牌",
    en: "DAILY RESONANCE",
    description: "静心抽取一张牌，映照今日的内在指引与能量流向。",
    cardCount: 1,
    spreadKey: "daily",
    icon: "star",
  },
  {
    name: "时间之流",
    en: "TIME FLOW",
    description: "过去、现在、未来 — 三张牌揭示命运之流的因果脉络。",
    cardCount: 3,
    spreadKey: "timeflow",
    icon: "triangle",
  },
  {
    name: "十字路口",
    en: "CROSSROADS",
    description: "面对两难抉择时，五张牌照亮两条路径各自的阴影与曙光。",
    cardCount: 5,
    spreadKey: "crossroads",
    icon: "cross",
  },
  {
    name: "马蹄铁阵",
    en: "HORSESHOE",
    description: "七张牌拱卫命运之弧 — 从过去根基到最终结果的全景推演。",
    cardCount: 7,
    spreadKey: "horseshoe",
    icon: "horseshoe",
  },
  {
    name: "关系牌阵",
    en: "RELATIONSHIP",
    description: "左你右彼，中央交汇 — 七张牌揭示双人心灵的真实共振与裂隙。",
    cardCount: 7,
    spreadKey: "relationship",
    icon: "pentagon",
  },
  {
    name: "凯尔特十字",
    en: "CELTIC CROSS",
    description: "塔罗界的 CT 扫描 — 十张牌全景解剖人生重大转折的核心张力。",
    cardCount: 10,
    spreadKey: "celtic_cross",
    icon: "knot",
  },
  {
    name: "黄道十二宫",
    en: "ZODIAC",
    description: "十二宫位环形星盘 — 年度运势全领域检视，从自我到业力无所遁形。",
    cardCount: 12,
    spreadKey: "zodiac",
    icon: "circle",
  },
];

function SpreadIcon({ type }: { type: IconType }) {
  const size = 24;
  switch (type) {
    case "star":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <polygon
            points="12,1 14.5,8.5 22,8.5 16,13.5 18,21 12,16.5 6,21 8,13.5 2,8.5 9.5,8.5"
            stroke="#d4af37"
            strokeWidth="1"
            fill="none"
            opacity="0.7"
          />
        </svg>
      );
    case "triangle":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <polygon
            points="12,2 22,21 2,21"
            stroke="#d4af37"
            strokeWidth="1"
            fill="none"
            opacity="0.7"
          />
        </svg>
      );
    case "cross":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <line x1="12" y1="1" x2="12" y2="23" stroke="#d4af37" strokeWidth="1" opacity="0.7" />
          <line x1="1" y1="12" x2="23" y2="12" stroke="#d4af37" strokeWidth="1" opacity="0.7" />
        </svg>
      );
    case "horseshoe":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M4 20 C4 12 8 4 12 4 C16 4 20 12 20 20"
            stroke="#d4af37"
            strokeWidth="1.2"
            fill="none"
            opacity="0.7"
          />
          <line x1="12" y1="10" x2="12" y2="18" stroke="#d4af37" strokeWidth="0.6" opacity="0.4" />
        </svg>
      );
    case "pentagon":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <polygon
            points="12,1 21,7 18,19 6,19 3,7"
            stroke="#d4af37"
            strokeWidth="1"
            fill="none"
            opacity="0.7"
          />
          <line x1="12" y1="1" x2="12" y2="19" stroke="#d4af37" strokeWidth="0.4" opacity="0.3" />
        </svg>
      );
    case "knot":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="#d4af37" strokeWidth="1" fill="none" opacity="0.7" />
          <line x1="12" y1="2" x2="12" y2="22" stroke="#d4af37" strokeWidth="0.6" opacity="0.4" />
          <line x1="2" y1="12" x2="22" y2="12" stroke="#d4af37" strokeWidth="0.6" opacity="0.4" />
        </svg>
      );
    case "circle":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="#d4af37" strokeWidth="1" fill="none" opacity="0.7" />
          <circle cx="12" cy="12" r="3" stroke="#d4af37" strokeWidth="0.6" fill="none" opacity="0.4" />
        </svg>
      );
  }
}

export interface SpreadSelectorProps {
  onSelect: (spread: SpreadInfo) => void;
}

export default function SpreadSelector({ onSelect }: SpreadSelectorProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-14 px-8 py-16">
      {/* ── Header ── */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center"
      >
        <h1 className="select-none font-serif text-3xl font-semibold tracking-[0.35em] text-[#d4af37]">
          ✧ CHOOSE YOUR PATH ✧
        </h1>
        <p className="mt-4 select-none font-serif text-sm tracking-[0.15em] text-mystic/40">
          Select the structure of your inquiry...
        </p>
      </motion.div>

      {/* ── Spread Cards Grid ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="grid grid-cols-12 gap-6 w-full max-w-7xl mx-auto"
      >
        {SPREADS.map((spread, i) => {
          const gridClass = i < 4 ? "col-span-12 md:col-span-3" : "col-span-12 md:col-span-4";
          return (
          <motion.button
            key={spread.name}
            type="button"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 + i * 0.15, ease: "easeOut" }}
            whileHover={{ y: -6, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(spread)}
            className={`group flex flex-col gap-6 rounded-sm border border-[#d4af37]/30 bg-[#12081a]/60 px-8 py-10 transition-all duration-300 hover:border-[#d4af37]/60 hover:shadow-[0_0_40px_rgba(212,175,55,0.12)] ${gridClass}`}
          >
            {/* ── Icon Box ── */}
            <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-[#d4af37]/20 bg-[#0a0a0f]/50">
              <SpreadIcon type={spread.icon} />
            </div>

            {/* ── Name + Count Row ── */}
            <div className="flex items-baseline justify-between">
              <div className="text-left">
                <p className="font-serif text-sm font-semibold tracking-[0.2em] text-[#d4af37]">
                  {spread.en}
                </p>
                <p className="mt-1.5 font-serif text-[11px] tracking-[0.15em] text-mystic/50">
                  {spread.name}
                </p>
              </div>
              <span className="shrink-0 font-serif text-xs tracking-[0.2em] text-[#d4af37]/40">
                {spread.cardCount} CARD{spread.cardCount > 1 ? "S" : ""}
              </span>
            </div>

            {/* ── Description ── */}
            <p className="text-left text-xs leading-relaxed tracking-wide text-mystic/40">
              {spread.description}
            </p>

            {/* ── Bottom accent line ── */}
            <div className="mt-auto h-px w-full bg-gradient-to-r from-transparent via-[#d4af37]/15 to-transparent transition-all duration-300 group-hover:via-[#d4af37]/30" />
          </motion.button>
        );
        })}
      </motion.div>
    </div>
  );
}