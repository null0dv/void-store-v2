import Link from "next/link";
import { ArtHeader, ArtFooter } from "@/components/art-header";
import { getArtworks } from "@/lib/artworks";
import { ArchiveCard } from "@/components/archive-card";
export const dynamic = "force-dynamic";
export default async function Home() {
  const works = await getArtworks();
  const hero = works[0];
  return (
    <main className="art-site">
      <ArtHeader />
      <section className="art-hero">
        <div>
          <p className="art-eyebrow">NULLCRAFT / 虛作製作所</p>
          <h1>
            MATTER,
            <br />
            MADE
            <br />
            PERSONAL.
          </h1>
          <p>
            Objects shaped by hand.
            <br />
            銀、石與自然紋理，成為獨一件的作品。
          </p>
          <Link className="art-button" href="/works">
            EXPLORE THE ARCHIVE ↗
          </Link>
          <Link className="art-button nc-hero-draw" href="/works?draw=1">
            ⟳ 抽一張典藏 / DRAW A RECORD
          </Link>
        </div>
        {hero && (
          <Link className="art-hero-image" href={"/works/" + hero.slug}>
            <img src={hero.images[0]?.src} alt={hero.title} />
            <span>
              {hero.title} <b>VIEW WORK ↗</b>
            </span>
          </Link>
        )}
      </section>
      <section className="art-selected nc-selected">
        <div className="art-section-heading">
          <div>
            <p className="art-eyebrow">OBJECTS / STUDIES / COMMISSIONS</p>
            <h2>SELECTED RECORDS.</h2>
          </div>
          <Link href="/works">COMPLETE ARCHIVE ↗</Link>
        </div>
        <div className="nc-grid">
          {works
            .filter((w) => w.category !== "Journal")
            .slice(0, 4)
            .map((w, i) => (
              <ArchiveCard key={w.id} work={w} index={i} />
            ))}
        </div>
      </section>
      <section className="art-commission" id="commission">
        <p className="art-eyebrow">A CONVERSATION, THEN AN OBJECT.</p>
        <h2>
          LET’S MAKE
          <br />
          SOMETHING
          <br />
          PERSONAL.
        </h2>
        <div>
          <p>
            訂製 / Bespoke commissions
            <br />
            從材質、尺寸與你的想法開始，討論作品的可能。
          </p>
          <p>
            協力製作 / Creative collaboration
            <br />
            品牌、設計師與創作者，歡迎洽談製作需求與合作。
          </p>
          <a
            className="art-button"
            href="https://www.instagram.com/nullcraft/"
            target="_blank"
            rel="noopener noreferrer"
          >
            START AN INQUIRY ↗
          </a>
        </div>
      </section>
      <ArtFooter />
    </main>
  );
}
