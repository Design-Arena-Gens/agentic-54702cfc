import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "智能助手介绍",
  description: "了解这个智能助手是什么、能做什么，以及如何帮到你。"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hans">
      <body>{children}</body>
    </html>
  );
}
