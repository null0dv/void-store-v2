# NULLCRAFT migration — 2026-10-11

## Restore points
Both GitHub tags were successfully pushed: backup/void-before-nullcraft-migration-20261011 and backup/local-before-nullcraft-migration-20261011.
Original production commit: 4e2bab88de64b31feb78092171dd434d472e8da5.
Original deployment: dpl_53Ww7eDFDH5pFSFRmR7mATZyDKmj, https://void-store-v2-46p9k6ebe-null-fb63.vercel.app.
Original source ZIP: docs/void-production-before-nullcraft-20261011.zip.
Original 20 published Sanity documents: backups/sanity-before-nullcraft-20261011.ndjson. Asset references preserved; binary files remain in Sanity. This is not a full media export.
Artwork backup before finalizing image order: backups/sanity-before-image-order-finalization.ndjson.
Restoring the old website does not require deleting the added artwork documents.

## Captured sources
418 observed Instagram posts: 400 photo posts and 18 Reels. All 400 photo-post carousels were opened and checked. Downloaded media: 1,493 photos and covers; per-carousel identical files deduplicated by SHA256. The raw source files record URLs, captions, dimensions and hashes. Source captions are preserved, and blank captions stay blank. No current prices or availability are inferred from historical posts. The giverwave collaboration retains its original source link.
Reels have cover images, captions and original links. Video files and Story Highlights are not copied. The raw manifest keeps complete=false for the broader Instagram account export. This is a checked photo-post migration, not a complete account export.
Local files remain in public/instagram; copies are stored in Sanity. Large local media and the independent Studio build are excluded from Git and Vercel uploads. data/artworks-fallback.json is the cloud-image fallback snapshot. Live CMS content respects hidden records and published state.

## Editing pictures and text
Open https://void-store.sanity.studio/ or the website /studio and sign in.
1. Choose 作品／Instagram 圖庫 to edit titles, optional English text, descriptions, photo order, categories, materials, visibility, inquiry status and related product.
2. Open a photo item to replace its asset or edit alternative text/crop. Add item adds another photograph. Drag to reorder; the first photo is the cover.
3. Choose 商品 to edit actual product names, images, descriptions, prices and availability.
4. Click Publish, then refresh the website. Draft changes are not public. Artwork reads published CMS content without a cross-request cache.
Actual publish verification: 嶼 received English title Island and the website rendered Island with original text and eight photos.
Official origin https://void-store-v2.vercel.app was added to credential-enabled Sanity CORS with explicit user approval. No new localhost credential origin was added.

## Routes
/ — artistic studio homepage and commission/collaboration inquiry.
/works — masonry archive, search, categories, all-photo mode, load more.
/works/[slug] — complete work photos/text, original-size cloud links, LINE inquiry.
/store — preserved editorial storefront.
/products and /products/[slug] — existing product catalog and details.
/studio — authenticated Sanity editing.

## Operations and verification
Use the authenticated official Sanity CLI with --with-user-token; do not commit credentials. Import skips existing IDs, image sync preserves text, and finalization removes migration-created alternate cover encodings while retaining manually uploaded images. Do not rerun migration scripts after routine editorial photo changes unless deliberately restoring source data.
Final evidence: docs/instagram-migration-verification.json compares all source IDs/captions, matches each local photo SHA1 to its Sanity image reference, checks cloud image URLs, and verifies the backend-published English title. TypeScript, Vercel build, mobile/desktop UI and retained product routes are checked before release.
