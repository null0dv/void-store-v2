import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./art.css";
import "./archive-card.css";

const inter = localFont({
  src: [
    { path: "./fonts/inter-400.ttf", weight: "400", style: "normal" },
    { path: "./fonts/inter-600.ttf", weight: "600", style: "normal" },
    { path: "./fonts/inter-700.ttf", weight: "700", style: "normal" },
    { path: "./fonts/inter-800.ttf", weight: "800", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});
const oswald = localFont({
  src: [
    { path: "./fonts/oswald-300.ttf", weight: "300", style: "normal" },
    { path: "./fonts/oswald-400.ttf", weight: "400", style: "normal" },
    { path: "./fonts/oswald-500.ttf", weight: "500", style: "normal" },
  ],
  variable: "--font-oswald",
  display: "swap",
});
const dmMono = localFont({
  src: [
    { path: "./fonts/dm-mono-300.ttf", weight: "300", style: "normal" },
    { path: "./fonts/dm-mono-400.ttf", weight: "400", style: "normal" },
    { path: "./fonts/dm-mono-500.ttf", weight: "500", style: "normal" },
  ],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://void-store-v2.vercel.app",
  ),
  title: {
    default: "NULLCRAFT｜Objects, commissions & collaborations",
    template: "%s｜NULLCRAFT",
  },
  description:
    "NULLCRAFT 虛作製作所 — 作品、訂製與協力生產。Objects, bespoke commissions and creative collaborations.",
  openGraph: {
    type: "website",
    locale: "zh_TW",
    siteName: "NULLCRAFT",
    title: "NULLCRAFT｜Objects, commissions & collaborations",
    description: "Objects, bespoke commissions and creative collaborations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "NULLCRAFT",
    description: "Objects, bespoke commissions and creative collaborations.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="zh-Hant"
      className={`${inter.variable} ${oswald.variable} ${dmMono.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
