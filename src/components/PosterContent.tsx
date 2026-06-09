"use client";

import { forwardRef } from "react";
import { getCardImagePath } from "@/lib/posterImages";
import {
  getPosterDimensions,
  getPosterSlots,
  type SpreadType,
} from "@/lib/posterSlots";
import type { SelectedCardPreview } from "@/types/tarot";

export interface PosterContentProps {
  drawnCards: SelectedCardPreview[];
  spreadType: SpreadType;
}

function QrSigilPlaceholder() {
  return (
    <div
      style={{
        position: "absolute",
        bottom: "40px",
        right: "40px",
        width: "100px",
        height: "100px",
        display: "block",
        zIndex: 5,
      }}
    >
      <svg
        viewBox="0 0 100 100"
        width="100"
        height="100"
        style={{ position: "absolute", top: 0, left: 0 }}
        aria-hidden
      >
        <polygon
          points="50,8 61,38 94,38 67,58 78,88 50,70 22,88 33,58 6,38 39,38"
          fill="none"
          stroke="#d4af37"
          strokeWidth="1.2"
          opacity="0.85"
        />
        <circle
          cx="50"
          cy="50"
          r="28"
          fill="none"
          stroke="#b89b5e"
          strokeWidth="0.8"
          opacity="0.5"
        />
        <circle
          cx="50"
          cy="50"
          r="6"
          fill="#d4af37"
          opacity="0.7"
        />
      </svg>
      <span
        style={{
          position: "absolute",
          bottom: "-18px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "120px",
          textAlign: "center",
          fontSize: "7px",
          letterSpacing: "0.25em",
          color: "#b89b5e",
          fontFamily: "Georgia, serif",
          whiteSpace: "nowrap",
        }}
      >
        ENTER THE VOID
      </span>
    </div>
  );
}

const PosterContent = forwardRef<HTMLDivElement, PosterContentProps>(
  function PosterContent({ drawnCards, spreadType }, ref) {
    const { width, height } = getPosterDimensions(spreadType);
    const slots = getPosterSlots(spreadType);

    return (
      <div
        ref={ref}
        style={{
          position: "relative",
          width,
          height,
          overflow: "hidden",
          backgroundColor: "#0a0a0f",
        }}
      >
        {/* 神圣几何纹理叠加 */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.2,
            backgroundImage:
              "repeating-linear-gradient(45deg, rgba(212,175,55,0.06) 0, rgba(212,175,55,0.06) 1px, transparent 1px, transparent 48px), repeating-linear-gradient(-45deg, rgba(212,175,55,0.06) 0, rgba(212,175,55,0.06) 1px, transparent 1px, transparent 48px)",
          }}
        />

        {/* 中心光晕 */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "35%",
            transform: "translate(-50%, -50%)",
            width: "60%",
            height: "60%",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(212,175,55,0.08) 0%, rgba(139,92,246,0.04) 40%, transparent 70%)",
          }}
        />

        {/* 卡牌 */}
        {drawnCards.map((card, i) => {
          const slot = slots[i];
          if (!slot) return null;

          return (
            <img
              key={`${card.cardIndex}-${i}`}
              src={getCardImagePath(card.cardIndex)}
              alt={card.card}
              crossOrigin="anonymous"
              style={{
                position: "absolute",
                left: slot.left,
                top: slot.top,
                width: slot.width,
                aspectRatio: "2/3",
                objectFit: "cover",
                transform: card.isReversed ? "rotate(180deg)" : undefined,
                borderRadius: "2px",
                boxShadow:
                  "0 0 20px rgba(139, 92, 246, 0.15), 0 0 4px rgba(212, 175, 55, 0.2)",
              }}
            />
          );
        })}

        <QrSigilPlaceholder />
      </div>
    );
  }
);

export default PosterContent;