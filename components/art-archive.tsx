"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { Artwork } from "@/lib/artworks";
import { ArchiveCard, categoryZh } from "./archive-card";
import { CardDraw } from "./card-draw";

/** Counts up/down to the new total, like an odometer. */
function useRolling(target: number) {
  const [value, setValue] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      from.current = target;
      setValue(target);
      return;
    }
    const start = performance.now();
    const a = from.current;
    let frame = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - start) / 650);
      const v = Math.round(a + (target - a) * (1 - Math.pow(1 - k, 3)));
      from.current = v;
      setValue(v);
      if (k < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target]);
  return value;
}
const PAGE = 24;
export function ArtArchive({ works }: { works: Artwork[] }) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [photos, setPhotos] = useState(false);
  const [limit, setLimit] = useState(PAGE);
  const [drawing, setDrawing] = useState(false);
  const closeDraw = useCallback(() => setDrawing(false), []);
  useEffect(() => {
    if (new URLSearchParams(location.search).has("draw")) setDrawing(true);
  }, []);
  const categories = useMemo(
    () => ["All", ...new Set(works.map((w) => w.category))],
    [works],
  );
  const matched = useMemo(() => {
    const q = search.trim().toLowerCase();
    return works.filter(
      (w) =>
        (category === "All" || w.category === category) &&
        [w.no, w.title, w.titleEn, w.description, w.category]
          .join(" ")
          .toLowerCase()
          .includes(q),
    );
  }, [works, category, search]);
  const pictures = useMemo(
    () =>
      photos
        ? matched.flatMap((w) =>
            w.images.map((image, i) => ({ work: w, image, key: w.id + "-" + i })),
          )
        : [],
    [matched, photos],
  );
  const total = photos ? pictures.length : matched.length;
  const reset = () => setLimit(PAGE);
  const shown = useRolling(total);
  const q = search.trim();
  const query =
    "SELECT * FROM archive" +
    (category !== "All" ? " WHERE type='" + category + "'" : "") +
    (q ? (category !== "All" ? " AND" : " WHERE") + " text~'" + q + "'" : "") +
    ";";
  const scope = [category !== "All" ? category : "", q].filter(Boolean).join(" / ");
  return (
    <>
      <div className="nc-query" aria-hidden="true">
        <span>&gt; {query}</span>
        <b>→ {String(matched.length).padStart(4, "0")} ROWS</b>
        <i className="nc-caret" />
      </div>
      <div className="nc-archive-head">
        <div className="archive-tools">
          <div className="archive-filters">
            {categories.map((c) => (
              <button
                key={c}
                aria-pressed={category === c}
                onClick={() => {
                  setCategory(c);
                  reset();
                }}
              >
                {c === "All" ? "ALL 全部" : `${c} ${categoryZh[c] || ""}`}
              </button>
            ))}
          </div>
          <label className="archive-search">
            SEARCH
            <input
              type="search"
              value={search}
              placeholder="編號／作品／內文"
              onChange={(e) => {
                setSearch(e.target.value);
                reset();
              }}
            />
          </label>
          <button
            type="button"
            className="nc-draw-button"
            disabled={!matched.length}
            onClick={() => setDrawing(true)}
          >
            ⟳ 抽一張 / DRAW
          </button>
          <div className="nc-view" role="group" aria-label="瀏覽方式">
            <button
              aria-pressed={!photos}
              onClick={() => {
                setPhotos(false);
                reset();
              }}
            >
              典藏卡 / CARDS
            </button>
            <button
              aria-pressed={photos}
              onClick={() => {
                setPhotos(true);
                reset();
              }}
            >
              全部照片 / PHOTOS
            </button>
          </div>
        </div>
        <p className="nc-counter" role="status">
          {String(shown).padStart(4, "0")}
          <small>{photos ? "PHOTOGRAPHS" : "RECORDS"}</small>
        </p>
      </div>
      {photos ? (
        <div className="art-masonry">
          {pictures.slice(0, limit).map(({ work, image, key }) => (
            <Link className="art-pin" key={key} href={"/works/" + work.slug}>
              <img
                src={image.preview || image.src}
                alt={image.alt || work.title}
                width={image.width}
                height={image.height}
                loading="lazy"
              />
              <div>
                <small>
                  {work.no} / {work.category}
                </small>
                <h2>
                  {work.titleEn || work.title} <span>↗</span>
                </h2>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="nc-grid" key={category + "|" + search}>
          {matched.slice(0, limit).map((w, i) => (
            <ArchiveCard key={w.id} work={w} index={i} eager={i < 4} />
          ))}
        </div>
      )}
      {!total && <p>沒有符合的作品，請試試其他關鍵字。</p>}
      {limit < total && (
        <button
          className="art-button more-pins"
          onClick={() => setLimit((n) => n + PAGE)}
        >
          LOAD MORE / 載入更多
        </button>
      )}
      {drawing && (
        <CardDraw pool={matched} scope={scope} onClose={closeDraw} />
      )}
    </>
  );
}
