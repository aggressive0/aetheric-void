"use client";

import type { SlotSelection } from "@/store/useTarotStore";

const CARDBACK_URL =
  "https://2018928-1413600525.cos.ap-guangzhou.myqcloud.com/images/cardback.png";

export interface SpreadLayout2DProps {
  slotCount: number;
  slots: SlotSelection[];
}

/* ──────────── 通用卡槽渲染 ──────────── */

function CardSlot({
  filled,
  className,
}: {
  filled: boolean;
  className?: string;
}) {
  return (
    <div
      className={`flex h-40 w-[110px] items-center justify-center overflow-hidden rounded-sm border border-[#d4af37]/40 bg-[#0a0a0f]/50 outline outline-1 outline-offset-4 outline-[#d4af37]/10 ${
        filled
          ? "shadow-[inset_0_0_20px_rgba(212,175,55,0.08)]"
          : "shadow-[inset_0_0_20px_rgba(212,175,55,0.03)]"
      } ${className ?? ""}`}
    >
      {filled ? (
        <img
          src={CARDBACK_URL}
          alt="已选卡牌"
          className="h-full w-full rounded-sm object-cover"
          draggable={false}
        />
      ) : (
        <span className="select-none font-serif text-3xl text-[#d4af37]/20">✦</span>
      )}
    </div>
  );
}

/* ──────────── 十字路口 连接线 SVG ──────────── */

function CrossroadsLines() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-0"
      width="100%"
      height="100%"
      viewBox="0 0 800 700"
      preserveAspectRatio="none"
    >
      {/* 1 → 2: 左到中 */}
      <line
        x1="15%" y1="50%" x2="30%" y2="50%"
        stroke="#d4af37"
        strokeWidth="0.6"
        strokeDasharray="4 6"
        opacity="0.25"
      />
      {/* 2 → 3: 中到右上 */}
      <line
        x1="40%" y1="50%" x2="58%" y2="18%"
        stroke="#d4af37"
        strokeWidth="0.6"
        strokeDasharray="4 6"
        opacity="0.25"
      />
      {/* 2 → 4: 中到右下 */}
      <line
        x1="40%" y1="50%" x2="58%" y2="82%"
        stroke="#d4af37"
        strokeWidth="0.6"
        strokeDasharray="4 6"
        opacity="0.25"
      />
      {/* 2 → 5: 中到极右 */}
      <line
        x1="40%" y1="50%" x2="83%" y2="50%"
        stroke="#d4af37"
        strokeWidth="0.6"
        strokeDasharray="4 6"
        opacity="0.25"
      />
      {/* 分叉点圆 */}
      <circle cx="35%" cy="50%" r="6" fill="none" stroke="#d4af37" strokeWidth="0.5" opacity="0.3" />
      <circle cx="35%" cy="50%" r="2" fill="#d4af37" opacity="0.25" />
    </svg>
  );
}

/* ──────────── 马蹄铁 连接线 SVG ──────────── */

function HorseshoeLines() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-0"
      width="100%"
      height="100%"
      viewBox="0 0 900 700"
      preserveAspectRatio="none"
    >
      {/* 1 → 2 → 3 → 4 → 5 → 6 → 7 */}
      <path
        d="M 135,595 L 225,364 L 342,168 L 450,98 L 558,168 L 675,364 L 765,595"
        stroke="#d4af37"
        strokeWidth="0.6"
        strokeDasharray="4 6"
        fill="none"
        opacity="0.25"
      />
      {/* 各节点微圆 */}
      {[
        [135, 595],
        [225, 364],
        [342, 168],
        [450, 98],
        [558, 168],
        [675, 364],
        [765, 595],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="3" fill="none" stroke="#d4af37" strokeWidth="0.5" opacity="0.25" />
      ))}
    </svg>
  );
}

/* ──────────── 主组件 ──────────── */

export default function SpreadLayout2D({ slotCount, slots }: SpreadLayout2DProps) {
  // 1 张牌 — 居中
  if (slotCount === 1) {
    return (
      <div className="flex items-center justify-center py-8">
        <CardSlot filled={slots[0] !== null} />
      </div>
    );
  }

  // 3 张牌 — 水平居中散开
  if (slotCount === 3) {
    return (
      <div className="flex items-center justify-center gap-10 py-8">
        {Array.from({ length: 3 }, (_, i) => (
          <CardSlot key={i} filled={slots[i] !== null} />
        ))}
      </div>
    );
  }

  // 5 张牌 — 十字分叉阵 (绝对定位)
  if (slotCount === 5) {
    const SLOT_POSITIONS_5 = [
      { className: "absolute", style: { top: "50%", left: "10%", transform: "translateY(-50%)" } },
      { className: "absolute", style: { top: "50%", left: "35%", transform: "translateY(-50%)" } },
      { className: "absolute", style: { top: "15%", left: "60%" } },
      { className: "absolute", style: { top: "85%", left: "60%", transform: "translateY(-100%)" } },
      { className: "absolute", style: { top: "50%", left: "85%", transform: "translateY(-50%)" } },
    ];

    return (
      <div className="relative mx-auto h-[700px] w-full max-w-[900px]">
        <CrossroadsLines />
        {SLOT_POSITIONS_5.map((pos, i) => (
          <div key={i} className={pos.className} style={pos.style}>
            <CardSlot filled={slots[i] !== null} />
          </div>
        ))}
      </div>
    );
  }

  // 7 张牌 — 马蹄铁阵 (倒 U 型拱门)
  if (slotCount === 7) {
    const SLOT_POSITIONS_7 = [
      { className: "absolute", style: { bottom: "10%", left: "10%" } },
      { className: "absolute", style: { top: "45%", left: "20%" } },
      { className: "absolute", style: { top: "20%", left: "35%" } },
      { className: "absolute", style: { top: "10%", left: "50%", transform: "translateX(-50%)" } },
      { className: "absolute", style: { top: "20%", right: "35%" } },
      { className: "absolute", style: { top: "45%", right: "20%" } },
      { className: "absolute", style: { bottom: "10%", right: "10%" } },
    ];

    return (
      <div className="relative mx-auto h-[700px] w-full max-w-[1000px]">
        <HorseshoeLines />
        {SLOT_POSITIONS_7.map((pos, i) => (
          <div key={i} className={pos.className} style={pos.style}>
            <CardSlot filled={slots[i] !== null} />
          </div>
        ))}
      </div>
    );
  }

  // 未知牌阵 — fallback 水平平铺
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 py-8">
      {Array.from({ length: slotCount }, (_, i) => (
        <CardSlot key={i} filled={slots[i] !== null} />
      ))}
    </div>
  );
}