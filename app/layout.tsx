import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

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
    process.env.NEXT_PUBLIC_SITE_URL || "https://void.store",
  ),
  title: {
    default: "VOID.STORE｜Curated objects from the void",
    template: "%s｜VOID.STORE",
  },
  description:
    "VOID.STORE — 由 _null 精選的手作、選品與礦石。每一件都經過挑選,不留贅語。",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "zh_TW",
    siteName: "VOID.STORE",
    title: "VOID.STORE｜Curated objects from the void",
    description: "Handmade · Pre-loved · Minerals. Nothing filler.",
  },
  twitter: {
    card: "summary_large_image",
    title: "VOID.STORE",
    description: "Curated objects from the void.",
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
