import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtHeader, ArtFooter } from "@/components/art-header";
import { getArtworks } from "@/lib/artworks";
import { RecordCard } from "@/components/record-card";
export const dynamic = "force-dynamic";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = (await getArtworks()).find((w) => w.slug === slug);
  return {
    title: work?.titleEn || work?.title || "Work",
    description: work?.descriptionEn || work?.description,
    alternates: { canonical: "/works/" + encodeURIComponent(slug) },
    openGraph: { images: work?.images[0] ? [work.images[0].src] : [] },
  };
}
export default async function Work({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = (await getArtworks()).find((w) => w.slug === slug);
  if (!work) notFound();
  return (
    <main className="art-site">
      <ArtHeader />
      <section className="art-detail">
        <div className="art-detail-copy">
          <Link href="/works">← ALL RECORDS</Link>
          <RecordCard work={work} />
          <p className="art-eyebrow">
            {work.no} / {work.category} / {work.status.toUpperCase()}
          </p>
          <h1>{work.titleEn || work.title}</h1>
          {work.descriptionEn && (
            <p className="art-description">{work.descriptionEn}</p>
          )}
          <p className="art-description">{work.description}</p>
          <a
            className="art-button"
            href="https://www.instagram.com/nullcraft/"
            target="_blank"
            rel="noopener noreferrer"
          >
            INQUIRE ABOUT THIS WORK ↗
          </a>
          <p>詢問時請附作品名稱：{work.title}</p>
          {work.productSlug && (
            <Link href={"/products/" + work.productSlug}>
              VIEW PRODUCT / 查看商品 ↗
            </Link>
          )}
          {work.sourceUrl && (
            <a href={work.sourceUrl} target="_blank" rel="noopener noreferrer">
              ORIGINAL INSTAGRAM POST ↗
            </a>
          )}
        </div>
        <div className="art-detail-images">
          {work.images.map((im, i) => (
            <a
              key={im.src}
              href={im.original || im.src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${work.title} 照片 ${i + 1}，開啟大圖`}
            >
              <img
                src={im.src}
                alt={im.alt || work.title}
                loading={i ? "lazy" : "eager"}
              />
              <span>{String(i + 1).padStart(2, "0")} / OPEN FULL IMAGE ↗</span>
            </a>
          ))}
        </div>
      </section>
      <ArtFooter />
    </main>
  );
}
