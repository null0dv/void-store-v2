import { ArtHeader, ArtFooter } from "@/components/art-header";
import { ArtArchive } from "@/components/art-archive";
import { getArtworks } from "@/lib/artworks";
export const dynamic = "force-dynamic";
export const metadata = { title: "Works", alternates: { canonical: "/works" } };
export default async function Works() {
  const works = await getArtworks();
  return (
    <main className="art-site">
      <ArtHeader />
      <section className="art-archive-page">
        <p className="art-eyebrow">THE CONTINUING ARCHIVE</p>
        <h1>
          WORKS &<br />
          EXPLORATIONS.
        </h1>
        <p>作品、草圖與材料的持續紀錄。點開每件作品，看更多照片與原始內文。</p>
        <ArtArchive works={works} />
      </section>
      <ArtFooter />
    </main>
  );
}
