"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import HiddenPoster from "@/components/HiddenPoster";
import PosterContent from "@/components/PosterContent";
import { usePoster } from "@/hooks/usePoster";
import { getPosterDimensions, isMassiveSpread, type SpreadType } from "@/lib/posterSlots";
import type { SelectedCardPreview } from "@/types/tarot";

export interface PosterPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  drawnCards: SelectedCardPreview[];
  spreadType: SpreadType;
}

interface Particle {
  id: number;
  size: number;
  left: number;
  top: number;
  color: string;
  driftX: number;
  driftY: number;
  duration: number;
  delay: number;
}

function buildParticles(): Particle[] {
  return Array.from({ length: 36 }, (_, id) => ({
    id,
    size: 1.5 + Math.random() * 3,
    left: Math.random() * 100,
    top: Math.random() * 100,
    color: Math.random() < 0.4 ? "#d4af37" : "#8b5cf6",
    driftX: (Math.random() - 0.5) * 120,
    driftY: -(30 + Math.random() * 80),
    duration: 6 + Math.random() * 8,
    delay: Math.random() * 4,
  }));
}

export default function PosterPreviewModal({
  isOpen,
  onClose,
  drawnCards,
  spreadType,
}: PosterPreviewModalProps) {
  const captureRef = useRef<HTMLDivElement>(null);
  const { capturing, saved, captureAndDownload } = usePoster(captureRef);
  const particles = useMemo(() => buildParticles(), []);

  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [bgLoaded, setBgLoaded] = useState(false);

  const handleBgLoaded = () => setBgLoaded(true);

  const handleMouseMove = (e: React.MouseEvent) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 24;
    const y = (e.clientY / window.innerHeight - 0.5) * 16;
    setParallax({ x, y });
  };

  const massive = isMassiveSpread(spreadType);
  const dims = getPosterDimensions(spreadType);
  const posterW = parseInt(dims.width, 10);
  const posterH = parseInt(dims.height, 10);

  // 长图模式下缩小预览比例以适应屏幕
  const previewScale = massive ? 0.28 : 0.55;

  const saveReady = bgLoaded && !capturing;

  const saveLabel = capturing
    ? "凝结中…"
    : saved
      ? "✓ 已保存至终端"
      : !bgLoaded
        ? "底图加载中…"
        : "✧ 凝结宿命印记 (SAVE POSTER) ✧";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="poster-preview"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          onMouseMove={handleMouseMove}
          className="fixed inset-0 z-[60] overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 50% 40%, rgba(38,27,46,0.55) 0%, transparent 55%), radial-gradient(circle at 20% 80%, rgba(93,69,6,0.12) 0%, transparent 40%), radial-gradient(circle at 80% 20%, rgba(93,69,6,0.12) 0%, transparent 40%), linear-gradient(180deg, #0a0a0f 0%, #12081a 50%, #0a0a0f 100%)",
          }}
        >
          {/* 神圣几何纹理 */}
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, rgba(229,194,121,0.04) 0, rgba(229,194,121,0.04) 1px, transparent 1px, transparent 48px), repeating-linear-gradient(-45deg, rgba(229,194,121,0.04) 0, rgba(229,194,121,0.04) 1px, transparent 1px, transparent 48px)",
              transform: `translate(${parallax.x * 0.3}px, ${parallax.y * 0.3}px)`,
            }}
          />

          {/* 粒子漂浮 */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {particles.map((p) => (
              <motion.div
                key={p.id}
                className="absolute rounded-full"
                style={{
                  width: p.size,
                  height: p.size,
                  left: `${p.left}%`,
                  top: `${p.top}%`,
                  backgroundColor: p.color,
                  boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
                }}
                animate={{
                  x: [0, p.driftX, 0],
                  y: [0, p.driftY, 0],
                  opacity: [0, 0.65, 0],
                  scale: [0.6, 1.2, 0.6],
                }}
                transition={{
                  duration: p.duration,
                  repeat: Infinity,
                  delay: p.delay,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          {/* 中心光晕 */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: 480,
              height: 480,
              background:
                "radial-gradient(circle, rgba(229,194,121,0.12) 0%, rgba(93,69,6,0.04) 45%, transparent 70%)",
              transform: `translate(calc(-50% + ${parallax.x * 0.5}px), calc(-50% + ${parallax.y * 0.5}px))`,
            }}
          />

          {/* 海报预览区 */}
          <div className={`relative z-10 flex h-full flex-col items-center justify-center px-6 ${massive ? "py-4" : "py-10"}`}>
            <div className="mb-6 text-center">
              <p className="font-serif text-[10px] tracking-[0.35em] text-gold/50">
                {massive ? "✧ THE CODEX · SCROLL OF FATE ✧" : "✧ THE CHRONICLE · WIDESCREEN ✧"}
              </p>
              <h2 className="mt-2 font-serif text-xl tracking-[0.2em] text-gold">
                宿命海报
              </h2>
            </div>

            <div
              style={{
                transform: `translate(${parallax.x}px, ${parallax.y}px) scale(${previewScale})`,
                transformOrigin: "center center",
                width: posterW,
                height: posterH,
              }}
            >
              <PosterContent drawnCards={drawnCards} spreadType={spreadType} />
            </div>
          </div>

          {/* ── UI 逃生舱蒙层 ── */}
          <div className="pointer-events-none fixed inset-0 z-[100]">
            {/* 关闭按钮 · 右上角 */}
            <button
              type="button"
              aria-label="关闭海报预览"
              onClick={onClose}
              className="pointer-events-auto absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-black/50 font-serif text-base text-gold/80 backdrop-blur-md transition-all hover:border-gold/70 hover:bg-black/70 hover:text-gold hover:shadow-[0_0_20px_rgba(212,175,55,0.2)]"
            >
              ✕
            </button>

            {/* 保存按钮 · 底部中央 */}
            <div className="pointer-events-auto absolute bottom-8 left-1/2 -translate-x-1/2">
              <button
                type="button"
                onClick={captureAndDownload}
                disabled={!saveReady}
                className={`select-none whitespace-nowrap rounded-sm border px-8 py-3.5 font-serif text-xs tracking-[0.2em] backdrop-blur-md transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${
                  saved
                    ? "border-emerald-500/50 bg-emerald-950/40 text-emerald-300/90 shadow-[0_0_20px_rgba(16,185,129,0.15)]"
                    : !bgLoaded
                      ? "border-gold/20 bg-black/30 text-gold/40"
                      : capturing
                        ? "border-gold/30 bg-black/40 text-gold/60"
                        : "border-gold/50 bg-black/40 text-gold shadow-[0_0_24px_rgba(212,175,55,0.15)] hover:border-gold hover:bg-black/60 hover:text-[#e5c279] hover:shadow-[0_0_36px_rgba(212,175,55,0.25)]"
                }`}
              >
                {capturing && (
                  <span className="mr-2 inline-block h-3 w-3 animate-spin rounded-full border border-gold/60 border-t-transparent align-middle" />
                )}
                {saveLabel}
              </button>
            </div>
          </div>

          {/* 幽灵截图层 (屏幕外，供 html2canvas 抓取) */}
          <HiddenPoster
            ref={captureRef}
            drawnCards={drawnCards}
            spreadType={spreadType}
            onBgLoaded={handleBgLoaded}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}