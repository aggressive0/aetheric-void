import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// 字体在构建时随站点自托管，客户端零外部请求（替代原 Google Fonts @import，
// 避免 fonts.googleapis.com 在国内被墙导致渲染阻塞白屏）
const cinzel = localFont({
  src: [
    {
      path: "./fonts/cinzel-latin-wght-normal.woff2",
      weight: "400 900",
      style: "normal",
    },
  ],
  variable: "--font-cinzel",
  display: "swap",
  fallback: ["Playfair Display", "Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});

const inter = localFont({
  src: [
    {
      path: "./fonts/inter-latin-wght-normal.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
  fallback: ["Inter", "system-ui", "sans-serif"],
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  title: "AETHERIC VOID · 塔罗",
  description: "暗黑神秘学风格 · 高性能 3D 塔罗牌 Web 应用",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className={`${cinzel.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-void text-mystic antialiased font-body">
        {children}
      </body>
    </html>
  );
}