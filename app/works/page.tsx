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
        <p className="art-eyebrow">NULLCRAFT DIGITAL ARCHIVE / 數位典藏</p>
        <h1>
          THE ARCHIVE<br />
          OF OBJECTS.
        </h1>
        <p>每件作品一張典藏卡。點開卡片翻到背面，看作品履歷與全部照片。</p>
        <ArtArchive works={works} />
      </section>
      <ArtFooter />
    </main>
  );
}
