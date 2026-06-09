"use client";

import { forwardRef, useCallback, useEffect, useState } from "react";
import PosterContent from "@/components/PosterContent";
import { type SpreadType } from "@/lib/posterSlots";
import type { SelectedCardPreview } from "@/types/tarot";

export interface HiddenPosterProps {
  drawnCards: SelectedCardPreview[];
  spreadType: SpreadType;
  onBgLoaded?: () => void;
}

const HiddenPoster = forwardRef<HTMLDivElement, HiddenPosterProps>(
  function HiddenPoster({ drawnCards, spreadType, onBgLoaded }, ref) {
    const [bgLoaded, setBgLoaded] = useState(false);

    // 预加载背景图 — 必须等待 Image.onload 完成，确保 html2canvas 能截取到 4K 底图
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
      // 即使加载失败也允许截图（回退到纯黑底）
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
          width: "1600px",
          height: "900px",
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
              height: "100%",
              objectFit: "cover",
              zIndex: -1,
            }}
          />
        )}

        <PosterContent
          ref={ref}
          drawnCards={drawnCards}
          spreadType={spreadType}
        />
      </div>
    );
  }
);

export default HiddenPoster;