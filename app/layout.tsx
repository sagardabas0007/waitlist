import type { Metadata } from "next";
import { Martian_Mono } from "next/font/google";
import "./globals.css";

const martianMono = Martian_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-martian-mono",
  preload: true,
});

export const metadata: Metadata = {
  title: "XYZ - Instant Onchain Creation Engine",
  description: "Turn simple prompts into fully deployed onchain products",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={martianMono.variable}>
      <head>
        {/* Preconnect to Spline for faster 3D model loading */}
        <link rel="preconnect" href="https://prod.spline.design" />
        <link rel="dns-prefetch" href="https://prod.spline.design" />
      </head>
      <body>{children}</body>
    </html>
  );
}