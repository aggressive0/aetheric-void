"use client";

import { useCallback, useState, type RefObject } from "react";
import html2canvas from "html2canvas";

const CAPTURE_DELAY_MS = 2000;
const SUCCESS_TOAST_MS = 2800;

export function usePoster(posterRef: RefObject<HTMLDivElement | null>) {
  const [capturing, setCapturing] = useState(false);
  const [saved, setSaved] = useState(false);

  const captureAndDownload = useCallback(async () => {
    if (!posterRef.current || capturing) return;

    setCapturing(true);
    setSaved(false);
    try {
      await new Promise<void>((resolve) => setTimeout(resolve, CAPTURE_DELAY_MS));

      const canvas = await html2canvas(posterRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#0a0a0f",
      });

      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = "Aetheric_Void_Reading.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      if (typeof navigator !== "undefined" && navigator.vibrate) {
        navigator.vibrate([30, 20, 30]);
      }

      setSaved(true);
      window.setTimeout(() => setSaved(false), SUCCESS_TOAST_MS);
    } finally {
      setCapturing(false);
    }
  }, [capturing, posterRef]);

  return { capturing, saved, captureAndDownload };
}
