import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "青溪村 · 数字乡村治理中心",
  description: "数字乡村治理中心 - 村庄数据可视化平台",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="icon" type="image/svg+xml" href="/village/dist/favicon.svg" />
        <meta name="theme-color" content="#eaf4f5" />
      </head>
      <body>{children}</body>
    </html>
  );
}
