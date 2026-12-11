"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import type { Artwork } from "@/lib/artworks";
import { ArchiveCard, categoryZh } from "./archive-card";
const PAGE = 24;
export function ArtArchive({ works }: { works: Artwork[] }) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [photos, setPhotos] = useState(false);
  const [limit, setLimit] = useState(PAGE);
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
  return (
    <>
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
          {String(total).padStart(4, "0")}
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
    </>
  );
}
