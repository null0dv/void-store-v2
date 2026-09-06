import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SERIES_LABEL, type Product } from "@/lib/products";
import { formatPrice } from "@/lib/utils";
import { ProductImage } from "./product-image";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link href={`/products/${product.slug}`} className="product-card-link">
        <div className="product-image-frame">
          <ProductImage src={product.image} alt={product.name} />
          {(product.sold || product.tags?.[0]) && (
            <span className="product-tag">
              {product.sold ? "SOLD / 已售出" : product.tags?.[0]}
            </span>
          )}
          <span className="product-view" aria-hidden="true">
            <ArrowUpRight size={20} />
          </span>
        </div>
        <div className="product-meta">
          <span>{SERIES_LABEL[product.series]}</span>
          <span>{product.category}</span>
        </div>
        <h2>{product.name}</h2>
        <p className="product-price">{formatPrice(product.price)}</p>
      </Link>
    </article>
  );
}
