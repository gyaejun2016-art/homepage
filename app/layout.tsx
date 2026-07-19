import type { Metadata } from "next";
import { Press_Start_2P, Black_Han_Sans, Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const pixelFont = Press_Start_2P({
  variable: "--font-pixel",
  subsets: ["latin"],
  weight: "400",
});

const gameKr = Black_Han_Sans({
  variable: "--font-game-kr",
  subsets: ["latin"],
  weight: "400",
});

const bodyKr = Noto_Sans_KR({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

export const metadata: Metadata = {
  title: "예준의 비밀기지 🎮",
  description: "예준이 좋아하는 것들을 모아놓은 나만의 비밀기지!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${pixelFont.variable} ${gameKr.variable} ${bodyKr.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
