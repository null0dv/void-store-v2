"use client";
import { useState } from "react";

export function ProductImage({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  // Demo image paths in this repository have no corresponding assets.
  if (!src || src.startsWith("/demo/") || failedSrc === src)
    return (
      <div
        className={`image-placeholder ${className}`}
        role="img"
        aria-label={`${alt}：圖片待補`}
      >
        <span aria-hidden="true">V.</span>
        <small>IMAGE FORTHCOMING / 圖片待補</small>
      </div>
    );
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      onError={() => setFailedSrc(src)}
    />
  );
}
