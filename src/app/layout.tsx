import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "饭为大",
  description: "民以食为天，上学饭为大。面向大学城学生的吃饭决策社区，用真实声音帮助你更快决定今天吃什么。",
  icons: {
    icon: "/logo_tittle.png"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-cream text-soy antialiased">{children}</body>
    </html>
  );
}
