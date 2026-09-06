import type { Metadata } from "next";
import { ArrowUpRight, Search } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { getProducts, SERIES_LABEL, type Series } from "@/lib/products";

export const metadata: Metadata = {
  title: "All objects",
  alternates: { canonical: "/products" },
};
const tabs = [
  { value: "all", label: "ALL OBJECTS" },
  { value: "nullcraft", label: "NULLCRAFT" },
  { value: "preloved", label: "PRE-LOVED" },
  { value: "minerals", label: "MINERALS" },
];
const pageSize = 12;

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    series?: string;
    page?: string;
    sort?: string;
    available?: string;
  }>;
}) {
  const filters = await searchParams;
  const all = await getProducts();
  const query = filters.q?.trim().toLocaleLowerCase("zh-Hant") || "";
  const series = tabs.some(
    (t) => t.value === filters.series && t.value !== "all",
  )
    ? (filters.series as Series)
    : undefined;
  const sort = ["price-asc", "price-desc", "newest"].includes(
    filters.sort || "",
  )
    ? filters.sort!
    : "featured";
  const filtered = all.filter(
    (p) =>
      (!series || p.series === series) &&
      (filters.available !== "1" || !p.sold) &&
      (!query ||
        `${p.name} ${p.category} ${SERIES_LABEL[p.series]}`
          .toLocaleLowerCase("zh-Hant")
          .includes(query)),
  );
  if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
  if (sort === "newest")
    filtered.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const page = Math.min(
    totalPages,
    Math.max(1, parseInt(filters.page || "1", 10) || 1),
  );
  const products = filtered.slice((page - 1) * pageSize, page * pageSize);
  function href(changes: Record<string, string | undefined>) {
    const params = new URLSearchParams();
    const values = {
      q: filters.q,
      series,
      sort: sort === "featured" ? undefined : sort,
      available: filters.available === "1" ? "1" : undefined,
      ...changes,
    };
    Object.entries(values).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    return `/products${params.size ? `?${params}` : ""}`;
  }
  return (
    <main className="storefront">
      <SiteHeader />
      <div id="content">
        <section className="catalog-heading">
          <p className="eyebrow">
            <Link href="/">HOME</Link> / COLLECTION
          </p>
          <div>
            <h1>
              {series ? SERIES_LABEL[series] : "All objects"}
              <sup>{String(filtered.length).padStart(2, "0")}</sup>
            </h1>
            <p>
              從形體與質地出發。
              <br />
              找到與你共鳴的物件。
            </p>
          </div>
        </section>
        <section className="catalog-section">
          <nav className="series-tabs" aria-label="商品系列">
            {tabs.map((tab) => (
              <Link
                key={tab.value}
                href={href({
                  series: tab.value === "all" ? undefined : tab.value,
                })}
                aria-current={
                  (series || "all") === tab.value ? "page" : undefined
                }
              >
                {tab.label}
                <span>
                  {
                    all.filter(
                      (p) => tab.value === "all" || p.series === tab.value,
                    ).length
                  }
                </span>
              </Link>
            ))}
          </nav>
          <form id="search" action="/products" className="catalog-tools">
            {series && <input type="hidden" name="series" value={series} />}
            <div className="catalog-search">
              <Search size={17} />
              <input
                name="q"
                defaultValue={filters.q}
                placeholder="搜尋名稱、材質、系列"
                aria-label="搜尋商品"
              />
            </div>
            <label className="stock-filter">
              <input
                type="checkbox"
                name="available"
                value="1"
                defaultChecked={filters.available === "1"}
              />
              僅顯示未售出
            </label>
            <label className="sort-label">
              <span>排序</span>
              <select aria-label="商品排序" name="sort" defaultValue={sort}>
                <option value="featured">精選排序</option>
                <option value="newest">最新上架</option>
                <option value="price-asc">價格：低至高</option>
                <option value="price-desc">價格：高至低</option>
              </select>
            </label>
            <button type="submit" className="filter-submit">
              套用 / 搜尋 <ArrowUpRight size={15} />
            </button>
          </form>
          <div className="catalog-results">
            <p>
              {filtered.length} OBJECTS{" "}
              <span>
                / PAGE {page} OF {totalPages}
              </span>
            </p>
            {(query ||
              series ||
              filters.available === "1" ||
              sort !== "featured") && <Link href="/products">清除篩選 ×</Link>}
          </div>
          {products.length ? (
            <div className="product-grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p className="eyebrow">NO OBJECTS FOUND</p>
              <h2>沒有找到符合條件的物件</h2>
              <p>試試其他關鍵字，或移除篩選條件。</p>
              <Link className="secondary-button" href="/products">
                瀏覽所有物件 <ArrowUpRight size={16} />
              </Link>
            </div>
          )}
          {totalPages > 1 && (
            <nav className="pagination" aria-label="商品分頁">
              {page > 1 && (
                <Link href={href({ page: String(page - 1) })}>← PREV</Link>
              )}
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(
                  (n) => n === 1 || n === totalPages || Math.abs(n - page) <= 2,
                )
                .map((n, i, pages) => (
                  <span key={n}>
                    {i > 0 && n - pages[i - 1] > 1 && (
                      <span className="pagination-gap">…</span>
                    )}
                    <Link
                      href={href({ page: String(n) })}
                      aria-current={n === page ? "page" : undefined}
                    >
                      {n}
                    </Link>
                  </span>
                ))}
              {page < totalPages && (
                <Link href={href({ page: String(page + 1) })}>NEXT →</Link>
              )}
            </nav>
          )}
        </section>
      </div>
      <SiteFooter />
    </main>
  );
}
