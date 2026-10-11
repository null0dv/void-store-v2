"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import type { Artwork } from "@/lib/artworks";
export function ArtArchive({ works }: { works: Artwork[] }) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [photos, setPhotos] = useState(false);
  const [limit, setLimit] = useState(24);
  const categories = useMemo(
    () => ["All", ...new Set(works.map((w) => w.category))],
    [works],
  );
  const entries = useMemo(
    () =>
      works
        .filter(
          (w) =>
            (category === "All" || w.category === category) &&
            [w.title, w.titleEn, w.description, w.category]
              .join(" ")
              .toLowerCase()
              .includes(search.toLowerCase()),
        )
        .flatMap((w) =>
          (photos ? w.images : w.images.slice(0, 1)).map((image, i) => ({
            work: w,
            image,
            key: w.id + "-" + i,
          })),
        ),
    [works, category, search, photos],
  );
  return (
    <>
      <div className="archive-tools">
        <div className="archive-filters">
          {categories.map((c) => (
            <button
              key={c}
              aria-pressed={category === c}
              onClick={() => {
                setCategory(c);
                setLimit(24);
              }}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="archive-search">
          SEARCH
          <input
            type="search"
            value={search}
            placeholder="作品／材質／內文"
            onChange={(e) => {
              setSearch(e.target.value);
              setLimit(24);
            }}
          />
        </label>
        <label>
          <input
            type="checkbox"
            checked={photos}
            onChange={(e) => {
              setPhotos(e.target.checked);
              setLimit(24);
            }}
          />{" "}
          每張照片 / All photographs
        </label>
      </div>
      <p className="archive-count" role="status">
        {entries.length} {photos ? "PHOTOGRAPHS" : "WORKS"}
      </p>
      <div className="art-masonry">
        {entries.slice(0, limit).map(({ work, image, key }) => (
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
                {work.category} / {work.images.length} PHOTOS
              </small>
              <h2>
                {work.titleEn || work.title} <span>↗</span>
              </h2>
            </div>
          </Link>
        ))}
      </div>
      {!entries.length && <p>沒有符合的作品，請試試其他關鍵字。</p>}
      {limit < entries.length && (
        <button
          className="art-button more-pins"
          onClick={() => setLimit((n) => n + 24)}
        >
          LOAD MORE / 載入更多
        </button>
      )}
    </>
  );
}
