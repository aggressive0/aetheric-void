"use client";

import type { SlotSelection, SpreadKey } from "@/store/useTarotStore";

const CARDBACK_URL =
  "https://2018928-1413600525.cos.ap-guangzhou.myqcloud.com/images/cardback.png";

export interface SpreadLayout2DProps {
  slotCount: number;
  slots: SlotSelection[];
  spreadKey: SpreadKey;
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

/* ──────────── 凯尔特十字 SVG 流线 ──────────── */

function CelticCrossLines() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-0"
      width="100%"
      height="100%"
      viewBox="0 0 800 700"
      preserveAspectRatio="none"
    >
      {/* 十字竖线: 顶端→底端 */}
      <line x1="30%" y1="15%" x2="30%" y2="85%" stroke="#d4af37" strokeWidth="0.6" strokeDasharray="4 6" opacity="0.25" />
      {/* 十字横线: 左→右 */}
      <line x1="10%" y1="50%" x2="50%" y2="50%" stroke="#d4af37" strokeWidth="0.6" strokeDasharray="4 6" opacity="0.25" />
      {/* 右侧法柱连接线 */}
      <line x1="55%" y1="50%" x2="75%" y2="85%" stroke="#d4af37" strokeWidth="0.4" strokeDasharray="3 5" opacity="0.15" />
      <line x1="55%" y1="50%" x2="75%" y2="61%" stroke="#d4af37" strokeWidth="0.4" strokeDasharray="3 5" opacity="0.15" />
      <line x1="55%" y1="50%" x2="75%" y2="38%" stroke="#d4af37" strokeWidth="0.4" strokeDasharray="3 5" opacity="0.15" />
      <line x1="55%" y1="50%" x2="75%" y2="15%" stroke="#d4af37" strokeWidth="0.4" strokeDasharray="3 5" opacity="0.15" />
      {/* 交叉节点 */}
      <circle cx="30%" cy="50%" r="7" fill="none" stroke="#d4af37" strokeWidth="0.5" opacity="0.3" />
      <circle cx="30%" cy="50%" r="2.5" fill="#d4af37" opacity="0.25" />
    </svg>
  );
}

/* ──────────── 黄道十二宫 SVG 星环 ──────────── */

function ZodiacRing() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-0"
      width="100%"
      height="100%"
      viewBox="0 0 800 700"
      preserveAspectRatio="none"
    >
      {/* 外环 */}
      <circle cx="50%" cy="50%" r="240" stroke="#d4af37" strokeWidth="0.4" fill="none" opacity="0.2" strokeDasharray="6 8" />
      {/* 内环 */}
      <circle cx="50%" cy="50%" r="160" stroke="#d4af37" strokeWidth="0.3" fill="none" opacity="0.12" strokeDasharray="3 6" />
      {/* 中心十字 */}
      <line x1="50%" y1="28%" x2="50%" y2="72%" stroke="#d4af37" strokeWidth="0.3" opacity="0.15" />
      <line x1="35%" y1="50%" x2="65%" y2="50%" stroke="#d4af37" strokeWidth="0.3" opacity="0.15" />
      {/* 中心点 */}
      <circle cx="50%" cy="50%" r="4" fill="none" stroke="#d4af37" strokeWidth="0.5" opacity="0.25" />
    </svg>
  );
}

/* ──────────── 主组件 ──────────── */

export default function SpreadLayout2D({ slotCount, slots, spreadKey }: SpreadLayout2DProps) {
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
  if (slotCount === 7 && spreadKey === "horseshoe") {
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

  // 7 张牌 — 关系牌阵 (左你 · 中缘 · 右彼)
  if (slotCount === 7 && spreadKey === "relationship") {
    const SLOT_POSITIONS_REL = [
      { className: "absolute", style: { top: "20%", left: "20%", transform: "translate(-50%, -50%)" } },
      { className: "absolute", style: { top: "50%", left: "20%", transform: "translate(-50%, -50%)" } },
      { className: "absolute", style: { top: "80%", left: "20%", transform: "translate(-50%, -50%)" } },
      { className: "absolute", style: { top: "20%", left: "80%", transform: "translate(-50%, -50%)" } },
      { className: "absolute", style: { top: "50%", left: "80%", transform: "translate(-50%, -50%)" } },
      { className: "absolute", style: { top: "80%", left: "80%", transform: "translate(-50%, -50%)" } },
      { className: "absolute", style: { top: "50%", left: "50%", transform: "translate(-50%, -50%)" } },
    ];

    return (
      <div className="relative mx-auto h-[700px] w-full max-w-[900px]">
        {/* 关系流线 SVG */}
        <svg
          className="pointer-events-none absolute inset-0 z-0"
          width="100%"
          height="100%"
          viewBox="0 0 800 700"
          preserveAspectRatio="none"
        >
          {/* 左列连线 */}
          <line x1="20%" y1="20%" x2="20%" y2="80%" stroke="#8b5cf6" strokeWidth="0.5" strokeDasharray="4 6" opacity="0.2" />
          {/* 右列连线 */}
          <line x1="80%" y1="20%" x2="80%" y2="80%" stroke="#8b5cf6" strokeWidth="0.5" strokeDasharray="4 6" opacity="0.2" />
          {/* 左→中心 发散线 */}
          {[20, 50, 80].map((pct, i) => (
            <line key={i} x1="20%" y1={`${pct}%`} x2="47%" y2="50%" stroke="#d4af37" strokeWidth="0.3" strokeDasharray="3 5" opacity="0.12" />
          ))}
          {/* 右→中心 发散线 */}
          {[20, 50, 80].map((pct, i) => (
            <line key={i} x1="80%" y1={`${pct}%`} x2="53%" y2="50%" stroke="#d4af37" strokeWidth="0.3" strokeDasharray="3 5" opacity="0.12" />
          ))}
          {/* 中心光环 */}
          <circle cx="50%" cy="50%" r="30" fill="none" stroke="#d4af37" strokeWidth="0.5" opacity="0.2" />
          <circle cx="50%" cy="50%" r="4" fill="#d4af37" opacity="0.2" />
        </svg>
        {SLOT_POSITIONS_REL.map((pos, i) => (
          <div key={i} className={pos.className} style={pos.style}>
            <CardSlot filled={slots[i] !== null} />
          </div>
        ))}
      </div>
    );
  }

  // 10 张牌 — 凯尔特十字
  if (slotCount === 10 && spreadKey === "celtic_cross") {
    const SLOT_POSITIONS_CC: { className: string; style: React.CSSProperties }[] = [
      // 1 核心 [left:30%, top:50%]
      { className: "absolute", style: { top: "50%", left: "30%", transform: "translate(-50%, -50%)" } },
      // 2 横跨 [left:30%, top:50%] — 用标签上的 rotate-90 标记
      { className: "absolute", style: { top: "50%", left: "30%", transform: "translate(-50%, -50%) rotate(90deg)", borderColor: "rgba(212,175,55,0.5)" } },
      // 3 顶端 [left:30%, top:15%]
      { className: "absolute", style: { top: "15%", left: "30%", transform: "translate(-50%, -50%)" } },
      // 4 底部 [left:30%, top:85%]
      { className: "absolute", style: { top: "85%", left: "30%", transform: "translate(-50%, -50%)" } },
      // 5 左侧 [left:10%, top:50%]
      { className: "absolute", style: { top: "50%", left: "10%", transform: "translate(-50%, -50%)" } },
      // 6 右侧 [left:50%, top:50%]
      { className: "absolute", style: { top: "50%", left: "50%", transform: "translate(-50%, -50%)" } },
      // 7 法柱底 [left:80%, top:85%]
      { className: "absolute", style: { top: "85%", left: "80%", transform: "translate(-50%, -50%)" } },
      // 8 法柱中下 [left:80%, top:61%]
      { className: "absolute", style: { top: "61%", left: "80%", transform: "translate(-50%, -50%)" } },
      // 9 法柱中上 [left:80%, top:38%]
      { className: "absolute", style: { top: "38%", left: "80%", transform: "translate(-50%, -50%)" } },
      // 10 法柱顶 [left:80%, top:15%]
      { className: "absolute", style: { top: "15%", left: "80%", transform: "translate(-50%, -50%)" } },
    ];

    return (
      <div className="relative mx-auto h-[750px] w-full max-w-[1000px]">
        <CelticCrossLines />
        {SLOT_POSITIONS_CC.map((pos, i) => (
          <div key={i} className={pos.className} style={pos.style}>
            <CardSlot filled={slots[i] !== null} />
          </div>
        ))}
      </div>
    );
  }

  // 12 张牌 — 黄道十二宫 (时钟圆盘)
  if (slotCount === 12 && spreadKey === "zodiac") {
    // 以 center 为圆心，radius=32%，从 7 点钟方向 (135°) 起始顺时针排列
    const ZODIAC_SLOTS = Array.from({ length: 12 }, (_, i) => {
      const angle = (135 + i * 30) * (Math.PI / 180);
      const left = 50 + Math.cos(angle) * 32;
      const top = 50 - Math.sin(angle) * 32;
      return {
        className: "absolute",
        style: { top: `${top}%`, left: `${left}%`, transform: "translate(-50%, -50%)" },
      };
    });

    return (
      <div className="relative mx-auto h-[750px] w-full max-w-[900px]">
        <ZodiacRing />
        {ZODIAC_SLOTS.map((pos, i) => (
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