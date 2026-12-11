import imported from "@/data/artworks-fallback.json";
import { cache } from "react";
import { sanityClient, sanityImageUrl } from "./sanity";
export type Artwork = {
  id: string;
  /** Archive number, oldest work = NC-0001. Display only. */
  no: string;
  slug: string;
  title: string;
  titleEn?: string;
  description: string;
  descriptionEn?: string;
  category: string;
  status: string;
  sourceUrl?: string;
  images: {
    src: string;
    preview?: string;
    original?: string;
    alt: string;
    width?: number;
    height?: number;
  }[];
  productSlug?: string;
};
type Doc = {
  _id: string;
  slug: string;
  title: string;
  titleEn?: string;
  description?: string;
  descriptionEn?: string;
  category?: string;
  status?: string;
  sourceId?: string;
  sourceUrl?: string;
  hidden?: boolean;
  images?: { alt?: string; asset: unknown }[];
  productSlug?: string;
};
export const getArtworks = cache(async function getArtworks(): Promise<
  Artwork[]
> {
  const local: Omit<Artwork, "no">[] = imported.posts.map((p) => ({
    id: p.id,
    slug: p.id,
    title: p.title,
    description: p.caption,
    category: p.category,
    status: p.status,
    sourceUrl: p.sourceUrl,
    images: p.images,
  }));
  let docs: Doc[];
  try {
    docs = await sanityClient
      .withConfig({ useCdn: false })
      .fetch<Doc[]>(
        '*[_type=="artwork" && !(_id in path("drafts.**"))] | order(sortOrder desc,_createdAt desc){_id,title,titleEn,"slug":slug.current,description,descriptionEn,category,status,sourceId,sourceUrl,hidden,images,"productSlug":product->slug.current}',
        {},
        { cache: "no-store" },
      );
  } catch (error) {
    console.error("Artwork CMS unavailable; serving captured archive", error);
    return numbered(local);
  }
  const migrated = new Set(docs.map((d) => d.sourceId).filter(Boolean));
  return numbered([
    ...docs
      .filter((d) => !d.hidden && d.slug)
      .map((d) => ({
        id: d._id,
        slug: d.slug,
        title: d.title,
        titleEn: d.titleEn,
        description: d.description || "",
        descriptionEn: d.descriptionEn,
        category: d.category || "Object",
        status: d.status || "archive",
        sourceUrl: d.sourceUrl,
        productSlug: d.productSlug,
        images: (d.images || [])
          .map((im) => ({
            src: sanityImageUrl(im, 2000) || "",
            preview: sanityImageUrl(im, 800) || "",
            original: (sanityImageUrl(im, 2000) || "").split("?")[0],
            alt: im.alt || d.title,
          }))
          .filter((im) => im.src),
      })),
    ...local.filter((p) => !migrated.has(p.id)),
  ]);
});
function numbered(list: Omit<Artwork, "no">[]): Artwork[] {
  return list.map((w, i) => ({
    ...w,
    no: "NC-" + String(list.length - i).padStart(4, "0"),
  }));
}
