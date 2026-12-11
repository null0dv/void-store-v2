"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import type { Artwork } from "@/lib/artworks";

export const categoryZh: Record<string, string> = {
  Object: "物件",
  Commission: "訂製",
  Film: "影像",
  Collaboration: "協作",
  Study: "習作",
  Journal: "手記",
};

/** Deterministic bar widths, so each record number has its own code. */
export function barcode(seed: string, count = 46) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const bars: number[] = [];
  for (let i = 0; i < count; i++) {
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    bars.push(1 + ((h >>> 0) % 3));
  }
  return bars;
}

export function Barcode({ seed, className }: { seed: string; className?: string }) {
  const bars = barcode(seed);
  let x = 0;
  const rects = bars.map((w, i) => {
    const r = i % 2 ? null : <rect key={i} x={x} y={0} width={w} height={20} />;
    x += w + 1;
    return r;
  });
  return (
    <svg
      className={className}
      viewBox={`0 0 ${x} 20`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {rects}
    </svg>
  );
}

/** Pointer tilt + foil sheen. Skipped for touch and reduced motion. */
export function useTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    const fine = matchMedia("(pointer: fine)").matches;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return () => io.disconnect();
    let frame = 0;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--ry", `${(px - 0.5) * 14}deg`);
        el.style.setProperty("--rx", `${(0.5 - py) * 12}deg`);
        el.style.setProperty("--mx", `${px * 100}%`);
        el.style.setProperty("--my", `${py * 100}%`);
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      el.style.removeProperty("--ry");
      el.style.removeProperty("--rx");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      io.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);
  return ref;
}

/** The front of a card: number, photo, category, title, code. */
export function CardFront({
  work,
  eager = false,
  large = false,
}: {
  work: Artwork;
  eager?: boolean;
  large?: boolean;
}) {
  const image = work.images[0];
  const Title = large ? "h2" : "h3";
  return (
    <>
      <span className="nc-card__frame" aria-hidden="true" />
      <div className="nc-card__head">
        <b>{work.no.replace("NC-", "")}</b>
        <span>
          NC
          <br />
          ARCHIVE
        </span>
      </div>
      <div className="nc-card__photo">
        {image && (
          <img
            src={large ? image.src : image.preview || image.src}
            alt={large ? image.alt || work.title : ""}
            loading={eager ? "eager" : "lazy"}
          />
        )}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <line x1="66" y1="0" x2="100" y2="36" />
        </svg>
        <span className="nc-card__rec" aria-hidden="true">
          ● REC {work.no.replace("NC-", "")}
        </span>
      </div>
      <small className="nc-card__cat">
        {work.category.toUpperCase()} · {categoryZh[work.category] || work.category}
      </small>
      <Title className="nc-card__title">{work.title}</Title>
      <div className="nc-card__foot">
        <Barcode seed={work.no} className="nc-barcode" />
        <span>{String(work.images.length).padStart(2, "0")} PH</span>
      </div>
      <span className="nc-card__sheen" aria-hidden="true" />
    </>
  );
}

export function ArchiveCard({
  work,
  index = 0,
  eager = false,
}: {
  work: Artwork;
  index?: number;
  eager?: boolean;
}) {
  const ref = useTilt<HTMLAnchorElement>();
  return (
    <Link
      ref={ref}
      className="nc-card"
      href={"/works/" + work.slug}
      style={{ "--i": index % 4 } as React.CSSProperties}
      aria-label={`${work.no} ${work.title}`}
    >
      <div className="nc-card__body">
        <CardFront work={work} eager={eager} />
      </div>
    </Link>
  );
}
