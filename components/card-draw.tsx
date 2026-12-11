"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Artwork } from "@/lib/artworks";
import { CardFront, categoryZh, useTilt } from "./archive-card";

type Phase = "scan" | "flip" | "done";
const SCAN_MS = 1700;
const FLIP_MS = 900;

function hex(n: number) {
  return "0x" + (n >>> 0).toString(16).toUpperCase().padStart(8, "0");
}

/** Full-screen "pull one record from the database" reveal. */
export function CardDraw({
  pool,
  scope,
  onClose,
}: {
  pool: Artwork[];
  scope: string;
  onClose: () => void;
}) {
  const [pick, setPick] = useState<Artwork | null>(null);
  const [phase, setPhase] = useState<Phase>("scan");
  const [roll, setRoll] = useState("0000");
  const [seed, setSeed] = useState(0);
  const [round, setRound] = useState(0);
  const last = useRef<string | null>(null);
  const again = useRef<HTMLButtonElement>(null);
  const tilt = useTilt<HTMLDivElement>();

  const draw = useCallback(() => {
    if (!pool.length) return;
    let next = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1)
      while (next.id === last.current)
        next = pool[Math.floor(Math.random() * pool.length)];
    last.current = next.id;
    // start loading the photo now, so it is ready when the card turns
    const photo = next.images[0];
    if (photo) new Image().src = photo.preview || photo.src;
    setSeed(Math.floor(Math.random() * 2 ** 32));
    setPick(next);
    setRound((r) => r + 1);
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPhase(calm ? "done" : "scan");
  }, [pool]);

  useEffect(draw, [draw]);

  // number roll while scanning, then the flip, then done
  useEffect(() => {
    if (!pick || phase === "done") return;
    if (phase === "scan") {
      const id = setInterval(
        () => setRoll(String(1 + Math.floor(Math.random() * 9999)).padStart(4, "0")),
        45,
      );
      const t = setTimeout(() => setPhase("flip"), SCAN_MS);
      return () => {
        clearInterval(id);
        clearTimeout(t);
      };
    }
    const t = setTimeout(() => setPhase("done"), FLIP_MS);
    return () => clearTimeout(t);
  }, [phase, pick, round]);

  useEffect(() => {
    if (phase === "done") again.current?.focus();
  }, [phase]);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", key);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", key);
      document.body.style.overflow = overflow;
      opener?.focus?.();
    };
  }, [onClose]);

  if (!pick) return null;
  const shown = phase === "scan" ? roll : pick.no.replace("NC-", "");
  const revealed = phase !== "scan";
  return (
    <div className="nc-draw" role="dialog" aria-modal="true" aria-label="從典藏資料庫抽一張">
      <div className="nc-draw__crt" aria-hidden="true" />
      <div className="nc-draw__term" aria-live="polite">
        <p>&gt; CONNECT nullcraft.archive <b>OK</b></p>
        <p>
          &gt; SCAN {String(pool.length).padStart(4, "0")} RECORDS
          {scope && <> · {scope}</>}
        </p>
        <p>&gt; SEED {hex(seed)}</p>
        <p className="nc-draw__roll">
          &gt; PICK NC-<b>{shown}</b>
          {!revealed && <span className="nc-caret" />}
        </p>
        {revealed && (
          <p className="nc-draw__match">
            &gt; MATCH {pick.no} · {pick.category.toUpperCase()}{" "}
            {categoryZh[pick.category] || ""}
            {phase === "done" && <span className="nc-caret" />}
          </p>
        )}
      </div>
      <div className="nc-draw__stage">
        <div
          ref={tilt}
          className={"nc-card nc-card--big nc-draw__card is-in phase-" + phase}
        >
          <div key={round} className={"nc-flip" + (revealed ? " is-back" : "")}>
            <div className="nc-card__body nc-face nc-cover" aria-hidden="true">
              <span className="nc-card__frame" />
              <svg className="nc-cover__ring" viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="78" />
                <circle cx="100" cy="100" r="62" />
              </svg>
              <div className="nc-cover__mark">
                <b>NC</b>
                <span>NULLCRAFT · DIGITAL ARCHIVE</span>
              </div>
              <span className="nc-cover__scan" />
            </div>
            <div className="nc-card__body nc-face nc-face--back">
              {revealed && <CardFront work={pick} eager large />}
            </div>
          </div>
        </div>
      </div>
      <div className="nc-draw__actions">
        <Link href={"/works/" + pick.slug} className="nc-draw__go">
          查看這件 / OPEN RECORD ↗
        </Link>
        <button ref={again} type="button" onClick={draw} disabled={phase !== "done"}>
          ⟳ 再抽一張 / DRAW AGAIN
        </button>
        <button type="button" onClick={onClose}>
          關閉 / CLOSE
        </button>
      </div>
    </div>
  );
}
