import { ExhibitionEntrance } from "@/components/exhibition-entrance";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { ProductImage } from "@/components/product-image";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { getProducts, SERIES_LABEL } from "@/lib/products";

const collections = [
  {
    key: "nullcraft",
    name: "NULLCRAFT",
    note: "從想法到形體，獨立創作。",
    number: "01",
  },
  {
    key: "preloved",
    name: "PRE-LOVED",
    note: "留下時間痕跡，繼續被穿著。",
    number: "02",
  },
  {
    key: "minerals",
    name: "MINERALS",
    note: "自然形成，每一件都不同。",
    number: "03",
  },
];

export default async function Home() {
  const all = await getProducts();
  const featured =
    all.find(
      (p) =>
        !p.sold &&
        /銀飾|jewelry/i.test(p.category) &&
        !!p.image &&
        !p.image.startsWith("/demo/"),
    ) ||
    all.find(
      (p) =>
        !p.sold && p.series === "nullcraft" && !p.image.startsWith("/demo/"),
    ) ||
    all.find((p) => !p.sold) ||
    all[0];
  const latest = all.filter((p) => !p.sold).slice(0, 4);
  return (
    <ExhibitionEntrance
      products={all
        .filter((p) => !p.sold && p.image && !p.image.startsWith("/demo/"))
        .sort(
          (a, b) =>
            Number(/銀飾|墜飾|jewelry/i.test(b.category)) -
            Number(/銀飾|墜飾|jewelry/i.test(a.category)),
        )
        .slice(0, 6)}
    >
      <main className="storefront">
        <SiteHeader />
        <div id="content">
          <section className="editorial-hero">
            <div className="hero-copy">
              <p className="eyebrow">INDEPENDENT OBJECTS & SELECTED FINDS</p>
              <h1>
                Objects
                <br />
                from the
                <br />
                <span>void.</span>
              </h1>
              <p className="hero-description">
                形體、質地、時間。
                <br />
                為日常留下不尋常的物件。
              </p>
              <Link className="primary-button" href="/products">
                探索所有物件 <ArrowUpRight size={18} />
              </Link>
              <a className="hero-scroll" href="#selected">
                SCROLL TO EXPLORE <ArrowDown size={14} />
              </a>
            </div>
            {featured && (
              <Link className="hero-object" href={`/products/${featured.slug}`}>
                <div className="hero-image">
                  <ProductImage
                    src={featured.image}
                    alt={featured.name}
                    priority
                  />
                </div>
                <span className="hero-image-label">
                  THE SELECTED OBJECT / 001
                </span>
                <div className="hero-caption">
                  <div>
                    <span>{SERIES_LABEL[featured.series]}</span>
                    <h2>{featured.name}</h2>
                  </div>
                  <span className="hero-arrow">
                    <ArrowUpRight size={24} />
                  </span>
                </div>
              </Link>
            )}
          </section>
          <div className="collection-strip">
            <span>A STUDY IN FORM & MATERIAL</span>
            <span>HANDMADE / PRE-LOVED / MINERALS</span>
            <span>CURATED BY _NULL</span>
          </div>
          <section id="selected" className="store-section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">THE SELECTION / 精選物件</p>
                <h2>
                  Selected objects
                  <span> ({String(latest.length).padStart(2, "0")})</span>
                </h2>
              </div>
              <Link className="text-link" href="/products">
                VIEW ALL <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="product-grid">
              {latest.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
          <section className="collections-section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">THREE WORLDS / 三個系列</p>
                <h2>Follow your curiosity.</h2>
              </div>
            </div>
            <div className="collection-list">
              {collections.map((collection) => (
                <Link
                  key={collection.key}
                  href={`/products?series=${collection.key}`}
                >
                  <span className="collection-number">{collection.number}</span>
                  <h3>{collection.name}</h3>
                  <p>{collection.note}</p>
                  <ArrowUpRight size={25} />
                </Link>
              ))}
            </div>
          </section>
          <section className="about-section" id="about">
            <p className="eyebrow">THE VOID PERSPECTIVE</p>
            <div>
              <h2>
                Nothing filler.
                <br />
                <span>Everything considered.</span>
              </h2>
              <p>
                手作的紋理、舊物的痕跡、礦石的原始形態。
                <br />
                VOID.STORE 收集有個性的物件，讓它們找到下一段日常。
              </p>
              <a
                className="text-link"
                href="https://line.me/R/ti/p/@null.void"
                target="_blank"
                rel="noopener noreferrer"
              >
                找到喜歡的物件？透過 LINE 詢問 <ArrowRight size={16} />
              </a>
            </div>
          </section>
        </div>
        <SiteFooter />
      </main>
    </ExhibitionEntrance>
  );
}
