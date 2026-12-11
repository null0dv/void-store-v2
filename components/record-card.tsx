"use client";
import { useState } from "react";
import type { Artwork } from "@/lib/artworks";
import { Barcode, categoryZh, useTilt } from "./archive-card";

const statusZh: Record<string, string> = {
  archive: "典藏",
  available: "可洽詢",
  sold: "已收藏",
};

export function RecordCard({ work }: { work: Artwork }) {
  const [back, setBack] = useState(false);
  const ref = useTilt<HTMLDivElement>();
  const image = work.images[0];
  const rows: [string, React.ReactNode][] = [
    ["編號", work.no],
    ["名稱", work.title],
    ...(work.titleEn ? [["英文", work.titleEn] as [string, string]] : []),
    ["類別", `${categoryZh[work.category] || work.category} · ${work.category}`],
    ["狀態", statusZh[work.status] || work.status],
    ["影像", `${work.images.length} 張`],
  ];
  return (
    <div className="nc-record">
      <div ref={ref} className="nc-card nc-card--big is-in">
        <div className={"nc-flip" + (back ? " is-back" : "")}>
          <div className="nc-card__body nc-face" aria-hidden={back}>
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
              {image && <img src={image.src} alt={image.alt || work.title} />}
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <line x1="66" y1="0" x2="100" y2="36" />
              </svg>
            </div>
            <small className="nc-card__cat">
              {work.category.toUpperCase()} · {categoryZh[work.category] || work.category}
            </small>
            <h2 className="nc-card__title">{work.title}</h2>
            <div className="nc-card__foot">
              <Barcode seed={work.no} className="nc-barcode" />
              <span>NULLCRAFT</span>
            </div>
            <span className="nc-card__sheen" aria-hidden="true" />
          </div>
          <div className="nc-card__body nc-face nc-face--back" aria-hidden={!back}>
            <span className="nc-card__frame" aria-hidden="true" />
            <div className="nc-back__head">
              <b>ARCHIVE RECORD</b>
              <span>{work.no}</span>
            </div>
            <dl className="nc-back__rows">
              {rows.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="nc-back__note">
              此卡為 NULLCRAFT 作品之數位典藏憑證。
              <br />
              切口為可見之證據，工藝隱於其後。
            </p>
            <div className="nc-card__foot">
              <Barcode seed={work.no + "-back"} className="nc-barcode" />
              <span className="nc-qr" aria-hidden="true" />
            </div>
            <span className="nc-card__sheen" aria-hidden="true" />
          </div>
        </div>
      </div>
      <button
        type="button"
        className="nc-flip-button"
        aria-pressed={back}
        onClick={() => setBack((b) => !b)}
      >
        {back ? "↺ 看正面 / FRONT" : "↻ 翻面看履歷 / RECORD"}
      </button>
    </div>
  );
}
