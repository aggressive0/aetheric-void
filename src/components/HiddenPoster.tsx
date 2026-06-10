"use client";

import { forwardRef, useEffect, useState } from "react";
import PosterContent from "@/components/PosterContent";
import { type SpreadType, isMassiveSpread, getPosterDimensions } from "@/lib/posterSlots";
import type { SelectedCardPreview } from "@/types/tarot";

export interface HiddenPosterProps {
  drawnCards: SelectedCardPreview[];
  spreadType: SpreadType;
  onBgLoaded?: () => void;
}

const HiddenPoster = forwardRef<HTMLDivElement, HiddenPosterProps>(
  function HiddenPoster({ drawnCards, spreadType, onBgLoaded }, ref) {
    const [bgLoaded, setBgLoaded] = useState(false);
    const massive = isMassiveSpread(spreadType);
    const { width, height } = getPosterDimensions(spreadType);
    const posterW = parseInt(width, 10);
    const posterH = parseInt(height, 10);

    // 预加载背景图
    useEffect(() => {
      let aborted = false;
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = `/images/poster-bg-${spreadType}.jpg`;

      const onDone = () => {
        if (aborted) return;
        setBgLoaded(true);
        onBgLoaded?.();
      };

      img.onload = onDone;
      img.onerror = onDone;

      return () => {
        aborted = true;
        img.onload = null;
        img.onerror = null;
      };
    }, [spreadType, onBgLoaded]);

    return (
      <div
        className="pointer-events-none fixed left-0"
        style={{
          width: `${posterW}px`,
          height: `${posterH}px`,
          top: "-9999px",
          backgroundColor: "#0a0a0f",
        }}
      >
        {/* 底图 — 仅在 onload 完成后渲染，确保 html2canvas 可截取 */}
        {bgLoaded && (
          <img
            src={`/images/poster-bg-${spreadType}.jpg`}
            crossOrigin="anonymous"
            alt=""
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: massive ? "50%" : "100%",
              objectFit: "cover",
              zIndex: -1,
            }}
          />
        )}

        {/* 长图下半区纯黑底融合 */}
        {massive && bgLoaded && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: 0,
              width: "100%",
              height: "50%",
              backgroundColor: "#0a0a0f",
              zIndex: -1,
            }}
          />
        )}

        <PosterContent
          ref={ref}
          drawnCards={drawnCards}
          spreadType={spreadType}
        />

        {/* ── 裂变二维码法阵 ── */}
        <div
          style={{
            position: "absolute",
            bottom: massive ? "80px" : "40px",
            right: "80px",
            zIndex: 100,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
          }}
        >
          {massive && (
            <span
              style={{
                fontFamily: "serif",
                fontSize: "11px",
                letterSpacing: "0.2em",
                color: "rgba(212, 175, 55, 0.5)",
                textAlign: "center",
              }}
            >
              SCAN TO ENTER THE VOID
            </span>
          )}
          <img
            src="https://2018928-1413600525.cos.ap-guangzhou.myqcloud.com/images/qr-code.jpg"
            crossOrigin="anonymous"
            alt="Enter the Void"
            style={{
              width: "120px",
              height: "120px",
              borderRadius: "8px",
              boxShadow: "0 0 15px rgba(212, 175, 55, 0.3)",
              border: "1px solid rgba(212, 175, 55, 0.2)",
            }}
          />
        </div>
      </div>
    );
  }
);

export default HiddenPoster;