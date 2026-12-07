import type { Metadata } from "next";
import WelcomeGreeting from "./components/WelcomeGreeting";
import "./globals.css";

export const metadata: Metadata = {
  title: "艾酵康普茶 | 慢慢發酵，才喝得到的清爽",
  description:
    "艾酵康普茶以茶葉現泡、活菌發酵釀造，氣泡清爽、低糖負擔。探索康普茶的起源、健康功效與精選口味。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-TW" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- rule predates the App Router; this is the root layout, applied to every page */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700;900&family=Noto+Serif+TC:wght@500;700;900&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <WelcomeGreeting />
        {children}
      </body>
    </html>
  );
}
