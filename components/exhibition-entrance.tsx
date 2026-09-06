"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/products";
import { ProductImage } from "./product-image";

const sessionKey = "void-exhibition-entered-v1";
export function ExhibitionEntrance({
  products,
  children,
}: {
  products: Product[];
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(products.length > 0);
  const [index, setIndex] = useState(0);
  const store = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  function remember() {
    try {
      sessionStorage.setItem(sessionKey, "1");
    } catch {}
  }
  function enter() {
    remember();
    setOpen(false);
    requestAnimationFrame(() => store.current?.focus());
  }
  function move(step: number) {
    setIndex((i) => (i + step + products.length) % products.length);
  }
  useEffect(() => {
    try {
      if (sessionStorage.getItem(sessionKey)) setOpen(false);
    } catch {}
  }, []);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        enter();
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        move(1);
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        move(-1);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, products.length]);
  const product = products[index];
  return (
    <>
      {open && product && (
        <section className="exhibition" aria-label="VOID 作品展覽">
          <div
            className="exhibition-photo"
            key={product.id}
            onTouchStart={(e) => {
              touch.current = {
                x: e.touches[0].clientX,
                y: e.touches[0].clientY,
              };
            }}
            onTouchEnd={(e) => {
              if (!touch.current) return;
              const dx = e.changedTouches[0].clientX - touch.current.x;
              const dy = e.changedTouches[0].clientY - touch.current.y;
              if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy))
                move(dx < 0 ? 1 : -1);
              touch.current = null;
            }}
          >
            <ProductImage src={product.image} alt={product.name} priority />
          </div>
          <header className="exhibition-header">
            <span className="wordmark">
              VOID<span>.STORE</span>
            </span>
            <span className="exhibition-edition">A PRIVATE VIEW / VOL. 01</span>
            <button onClick={enter}>
              進入商店 <ArrowUpRight size={17} />
            </button>
          </header>
          <div className="exhibition-side" aria-hidden="true">
            FORM. MATTER. EXISTENCE.
          </div>
          <div
            className="exhibition-caption"
            aria-live="polite"
            aria-atomic="true"
          >
            <p>SELECTED OBJECT / {String(index + 1).padStart(2, "0")}</p>
            <h1>{product.name}</h1>
            <p className="exhibition-material">
              {product.category}{" "}
              {product.stockType === "ai-made" ? " / AI MADE · 概念與訂製" : ""}
            </p>
            <Link href={`/products/${product.slug}`} onClick={remember}>
              查看作品 <ArrowUpRight size={16} />
            </Link>
          </div>
          <footer className="exhibition-footer">
            <span>OBJECTS FROM THE VOID.</span>
            <nav aria-label="切換展覽作品">
              <button
                onClick={() => move(-1)}
                aria-label="上一件作品"
                disabled={products.length < 2}
              >
                <ArrowLeft size={20} />
              </button>
              <span>
                {String(index + 1).padStart(2, "0")}{" "}
                <i>/ {String(products.length).padStart(2, "0")}</i>
              </span>
              <button
                onClick={() => move(1)}
                aria-label="下一件作品"
                disabled={products.length < 2}
              >
                <ArrowRight size={20} />
              </button>
            </nav>
            <span className="exhibition-hint">
              左右滑動探索 / SWIPE TO EXPLORE
            </span>
          </footer>
        </section>
      )}
      <div hidden={open} ref={store} tabIndex={-1} className="exhibition-store">
        {children}
        {products.length > 0 && (
          <button
            className="exhibition-replay"
            onClick={() => {
              setIndex(0);
              setOpen(true);
            }}
          >
            重新觀看展覽 ↗
          </button>
        )}
      </div>
    </>
  );
}
