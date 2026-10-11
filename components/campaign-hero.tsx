"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { ProductImage } from "./product-image";
import type { Product } from "@/lib/products";
export function CampaignHero({ product }: { product: Product }) {
  const [paused, setPaused] = useState(false);
  return (
    <section className={`campaign-hero ${paused ? "motion-paused" : ""}`}>
      <div className="campaign-image">
        <ProductImage src={product.image} alt={product.name} priority />
      </div>
      <div className="campaign-copy">
        <p className="eyebrow">NULLCRAFT / SELECTED WORKS</p>
        <h1>
          Between
          <br />
          stone & silver.
        </h1>
        <p>讓原始的質地，成為貼近身體的形狀。</p>
        <Link className="primary-button" href={`/products/${product.slug}`}>
          探索這件作品 <ArrowUpRight size={18} />
        </Link>
      </div>
      <div className="campaign-bottom">
        <span>
          {product.name} /{" "}
          {product.stockType === "ai-made"
            ? "AI MADE · 概念與訂製"
            : "SELECTED OBJECT"}
        </span>
        <button
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? "播放圖片動態" : "暫停圖片動態"}
        >
          {paused ? <Play size={14} /> : <Pause size={14} />}
          <span>{paused ? "PLAY" : "PAUSE"}</span>
        </button>
      </div>
    </section>
  );
}
