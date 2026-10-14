import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ExhibitionEntrance } from "@/components/exhibition-entrance";
import { CampaignHero } from "@/components/campaign-hero";
import { ProductCard } from "@/components/product-card";
import { ProductImage } from "@/components/product-image";
import { SiteHeader, SiteFooter } from "@/components/site-header";
import { getProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function Home() {
  const all = await getProducts();
  const available = all.filter((p) => !p.sold);
  const jewelry = available.filter((p) =>
    /銀飾|墜飾|jewelry/i.test(p.category),
  );
  const minerals = available.filter((p) => p.series === "minerals");
  const home = available.filter((p) => /居家|ceramic|家居/i.test(p.category));
  const featured =
    jewelry.find((p) => p.image && !p.image.startsWith("/demo/")) ||
    available[0];
  const categories = [
    {
      title: "Silver objects",
      label: "銀飾",
      q: "銀飾",
      items: jewelry.filter((p) => /銀飾/i.test(p.category)),
    },
    {
      title: "Pendants",
      label: "墜飾",
      q: "墜飾",
      items: jewelry.filter((p) => /墜飾/i.test(p.category)),
    },
    { title: "Minerals", label: "天然礦石", q: "", items: minerals },
    { title: "Living objects", label: "家居物件", q: "居家", items: home },
  ];
  const other = available
    .filter((p) => !jewelry.some((j) => j.id === p.id))
    .slice(0, 4);
  const exhibition = [
    ...jewelry,
    ...available.filter((p) => !jewelry.some((j) => j.id === p.id)),
  ]
    .filter((p) => p.image && !p.image.startsWith("/demo/"))
    .slice(0, 6);
  const material = minerals[0] || jewelry[1];
  return (
    <ExhibitionEntrance products={exhibition}>
      <main className="storefront curated-home">
        <SiteHeader />
        <div id="content">
          {featured && <CampaignHero product={featured} />}
          <section className="discovery-section">
            <div className="discovery-heading">
              <p className="eyebrow">FIND YOUR CONNECTION</p>
              <h2>Objects to live with.</h2>
              <p>從佩戴的飾物，到日常中的一角。</p>
            </div>
            <div className="discovery-grid">
              {categories
                .filter((c) => c.items.length)
                .map((c, i) => (
                  <Link
                    key={c.title}
                    className="discovery-card"
                    href={
                      c.q
                        ? `/products?q=${encodeURIComponent(c.q)}`
                        : "/products?series=minerals"
                    }
                  >
                    <div>
                      <ProductImage src={c.items[0].image} alt={c.label} />
                      <span>0{i + 1}</span>
                    </div>
                    <h3>
                      {c.title}
                      <ArrowUpRight size={17} />
                    </h3>
                    <p>
                      {c.label} <span>{c.items.length} OBJECTS</span>
                    </p>
                  </Link>
                ))}
            </div>
          </section>
          {jewelry.length > 0 && (
            <section className="store-section curated-products">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">01 / WEARABLE OBJECTS</p>
                  <h2>Silver & stone</h2>
                </div>
                <Link className="text-link" href="/products?series=nullcraft">
                  探索 NULLCRAFT <ArrowUpRight size={16} />
                </Link>
              </div>
              <div className="product-grid">
                {jewelry.slice(0, 4).map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          )}
          {material && (
            <section className="material-story">
              <Link
                className="material-image"
                href={`/products/${material.slug}`}
              >
                <ProductImage src={material.image} alt={material.name} />
                <span>
                  VIEW OBJECT <ArrowUpRight size={17} />
                </span>
              </Link>
              <div className="material-copy">
                <p className="eyebrow">A STUDY IN MATERIAL</p>
                <h2>
                  Raw matter.
                  <br />
                  <span>Quiet presence.</span>
                </h2>
                <p>
                  保留紋理，留住不規則。
                  <br />
                  從礦石的自然形態，看見物件本來的樣子。
                </p>
                <Link className="text-link" href={`/products/${material.slug}`}>
                  {material.name} <ArrowUpRight size={17} />
                </Link>
              </div>
            </section>
          )}
          {other.length > 0 && (
            <section className="store-section curated-products">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">02 / BEYOND JEWELRY</p>
                  <h2>For your space</h2>
                </div>
                <Link className="text-link" href="/products">
                  所有物件 <ArrowUpRight size={16} />
                </Link>
              </div>
              <div className="product-grid">
                {other.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          )}
          <section className="commission-section">
            <div>
              <p className="eyebrow">A CONVERSATION, THEN AN OBJECT.</p>
              <h2>Something personal.</h2>
            </div>
            <div>
              <p>
                喜歡一件作品，或想聊聊訂製？
                <br />
                將商品名稱傳給我們，一起確認材質、尺寸與製作時間。
              </p>
              <a
                className="secondary-button"
                href="https://www.instagram.com/nullcraft/"
                target="_blank"
                rel="noopener noreferrer"
              >
                透過 Instagram 聊聊 <ArrowUpRight size={17} />
              </a>
            </div>
          </section>
        </div>
        <SiteFooter />
      </main>
    </ExhibitionEntrance>
  );
}
