"use client";

import { forwardRef } from "react";
import { getCardImagePath } from "@/lib/posterImages";
import {
  getPosterDimensions,
  getPosterSlots,
  getPositionNames,
  isMassiveSpread,
  MASSIVE_UPPER_H,
  type SpreadType,
} from "@/lib/posterSlots";
import type { SelectedCardPreview } from "@/types/tarot";

export interface PosterContentProps {
  drawnCards: SelectedCardPreview[];
  spreadType: SpreadType;
}

/* ──────────── 卡牌渲染 ──────────── */

function CardImage({
  slot,
  card,
}: {
  slot: { left: string; top: string; width: string };
  card: SelectedCardPreview;
}) {
  return (
    <img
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
}

/* ──────────── 重刑牌阵：上半区纯视觉 ──────────── */

function MassiveVisualZone({
  drawnCards,
  spreadType,
}: {
  drawnCards: SelectedCardPreview[];
  spreadType: SpreadType;
}) {
  const slots = getPosterSlots(spreadType);
  const isCelticCross = spreadType === 10;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: `${MASSIVE_UPPER_H}px`,
        overflow: "hidden",
      }}
    >
      {/* 神圣几何纹理 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.15,
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(212,175,55,0.06) 0, rgba(212,175,55,0.06) 1px, transparent 1px, transparent 48px), repeating-linear-gradient(-45deg, rgba(212,175,55,0.06) 0, rgba(212,175,55,0.06) 1px, transparent 1px, transparent 48px)",
        }}
      />

      {/* 中心光晕 */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          width: "70%",
          height: "70%",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(212,175,55,0.06) 0%, rgba(139,92,246,0.03) 40%, transparent 70%)",
        }}
      />

      {/* 凯尔特十字 SVG 连线 */}
      {isCelticCross && (
        <svg
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
            opacity: 0.25,
          }}
          viewBox="0 0 1600 1400"
          preserveAspectRatio="none"
        >
          {/* 十字竖线: x≈360 (≈22.5%) */}
          <line x1="360" y1="120" x2="360" y2="1000" stroke="#d4af37" strokeWidth="1" strokeDasharray="8 12" />
          {/* 十字横线 */}
          <line x1="80" y1="560" x2="640" y2="560" stroke="#d4af37" strokeWidth="1" strokeDasharray="8 12" />
          {/* 法柱连接线 x≈1120 (≈70%) */}
          {[160, 460, 720, 980].map((y, i) => (
            <line key={i} x1="640" y1="560" x2="1120" y2={y} stroke="#d4af37" strokeWidth="0.6" strokeDasharray="5 8" />
          ))}
          {/* 交叉节点 */}
          <circle cx="360" cy="560" r="12" fill="none" stroke="#d4af37" strokeWidth="0.8" />
          <circle cx="360" cy="560" r="4" fill="#d4af37" />
        </svg>
      )}

      {/* 黄道十二宫 SVG 星环 */}
      {!isCelticCross && (
        <svg
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
            opacity: 0.2,
          }}
          viewBox="0 0 1600 1400"
          preserveAspectRatio="none"
        >
          {/* 外环 r=490px (35% of 1400) */}
          <circle cx="800" cy="700" r="490" stroke="#d4af37" strokeWidth="0.8" fill="none" strokeDasharray="8 10" />
          {/* 内环 */}
          <circle cx="800" cy="700" r="320" stroke="#d4af37" strokeWidth="0.5" fill="none" strokeDasharray="4 8" />
          {/* 中心十字 */}
          <line x1="310" y1="700" x2="1290" y2="700" stroke="#d4af37" strokeWidth="0.4" opacity="0.3" />
          <line x1="800" y1="210" x2="800" y2="1190" stroke="#d4af37" strokeWidth="0.4" opacity="0.3" />
          {/* 中心点 */}
          <circle cx="800" cy="700" r="6" fill="none" stroke="#d4af37" strokeWidth="0.6" />
          <circle cx="800" cy="700" r="2.5" fill="#d4af37" />
        </svg>
      )}

      {/* 卡牌 */}
      {drawnCards.map((card, i) => {
        const slot = slots[i];
        if (!slot) return null;
        return (
          <CardImage
            key={`${card.cardIndex}-${i}`}
            slot={slot}
            card={card}
          />
        );
      })}
    </div>
  );
}

/* ──────────── 重刑牌阵：下半区文字矩阵 ──────────── */

function MassiveTextGrid({
  drawnCards,
  spreadType,
}: {
  drawnCards: SelectedCardPreview[];
  spreadType: SpreadType;
}) {
  const positionNames = getPositionNames(spreadType);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: `${MASSIVE_UPPER_H}px`,
        backgroundColor: "#0a0a0f",
        overflow: "hidden",
      }}
    >
      {/* 微弱渐变融合线 */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "60px",
          background: "linear-gradient(180deg, rgba(212,175,55,0.06) 0%, transparent 100%)",
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "40px",
          padding: "80px",
          height: "100%",
          overflow: "hidden",
        }}
      >
        {drawnCards.map((card, i) => {
          const posName = positionNames?.[i] ?? `Position ${i + 1}`;
          const reversed = card.isReversed;

          return (
            <div
              key={i}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                padding: "16px",
                borderLeft: "1px solid rgba(212, 175, 55, 0.15)",
                backgroundColor: "rgba(18, 8, 26, 0.3)",
              }}
            >
              {/* 牌位名称 */}
              <span
                style={{
                  fontFamily: "serif",
                  fontSize: "10px",
                  letterSpacing: "0.15em",
                  color: "rgba(212, 175, 55, 0.4)",
                  textTransform: "uppercase",
                }}
              >
                {posName}
              </span>

              {/* 牌名 */}
              <h3
                style={{
                  fontFamily: "serif",
                  fontSize: "15px",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  color: "#d4af37",
                  margin: 0,
                }}
              >
                {card.card}
              </h3>

              {/* 正逆位 */}
              <span
                style={{
                  fontFamily: "serif",
                  fontSize: "10px",
                  letterSpacing: "0.15em",
                  color: reversed ? "rgba(248, 113, 113, 0.7)" : "rgba(212, 175, 55, 0.45)",
                }}
              >
                {reversed ? "▾ 逆 位 REVERSED" : "▴ 正 位 UPRIGHT"}
              </span>

              {/* 核心关键词 */}
              <p
                style={{
                  fontSize: "11px",
                  lineHeight: 1.7,
                  color: "rgba(180, 155, 210, 0.65)",
                  margin: 0,
                }}
              >
                {card.core_keywords.join(" · ")}
              </p>

              {/* 核心解析 */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                  marginTop: "4px",
                  fontSize: "10px",
                  lineHeight: 1.7,
                  color: "rgba(150, 130, 180, 0.45)",
                }}
              >
                <p style={{ margin: 0 }}>
                  <span style={{ color: "rgba(212, 175, 55, 0.5)" }}>过去 </span>
                  {card.readings.past.short_title}
                </p>
                <p style={{ margin: 0 }}>
                  <span style={{ color: "rgba(212, 175, 55, 0.5)" }}>现在 </span>
                  {card.readings.present.short_title}
                </p>
                <p style={{ margin: 0 }}>
                  <span style={{ color: "rgba(212, 175, 55, 0.5)" }}>未来 </span>
                  {card.readings.future.short_title}
                </p>
                <p style={{ margin: 0 }}>
                  <span style={{ color: "rgba(212, 175, 55, 0.5)" }}>建议 </span>
                  {card.readings.advice.short_title}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ──────────── 标准牌阵（1/3/5/7）横版布局 ──────────── */

function StandardLayout({
  drawnCards,
  spreadType,
}: {
  drawnCards: SelectedCardPreview[];
  spreadType: SpreadType;
}) {
  const { width, height } = getPosterDimensions(spreadType);
  const slots = getPosterSlots(spreadType);

  return (
    <div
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
          <CardImage
            key={`${card.cardIndex}-${i}`}
            slot={slot}
            card={card}
          />
        );
      })}
    </div>
  );
}

/* ──────────── 主组件 ──────────── */

const PosterContent = forwardRef<HTMLDivElement, PosterContentProps>(
  function PosterContent({ drawnCards, spreadType }, ref) {
    const massive = isMassiveSpread(spreadType);

    if (massive) {
      return (
        <div
          ref={ref}
          style={{
            position: "relative",
            width: "1600px",
            height: "2800px",
            overflow: "hidden",
            backgroundColor: "#0a0a0f",
          }}
        >
          <MassiveVisualZone drawnCards={drawnCards} spreadType={spreadType} />
          <MassiveTextGrid drawnCards={drawnCards} spreadType={spreadType} />
        </div>
      );
    }

    return (
      <div ref={ref}>
        <StandardLayout drawnCards={drawnCards} spreadType={spreadType} />
      </div>
    );
  }
);

export default PosterContent;