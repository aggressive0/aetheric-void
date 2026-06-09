import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="zh-CN">
      <body className="min-h-screen bg-void text-mystic antialiased font-body">
        {children}
      </body>
    </html>
  );
}