const base = process.argv[2] || 'http://localhost:3100';
const response = await fetch(`${base}/api/products`);
if (!response.ok) throw new Error(`Catalog HTTP ${response.status}`);
const { products } = await response.json();
if (!products.length) throw new Error('Empty catalog');
const results = [];
for (const product of products) {
  const image = await fetch(product.image);
  const bytes = await image.arrayBuffer();
  const detail = await fetch(`${base}/products/${encodeURIComponent(product.slug)}`);
  const html = await detail.text();
  const result = {
    name: product.name, slug: product.slug,
    image: image.ok && image.headers.get('content-type')?.startsWith('image/') && bytes.byteLength > 100,
    detail: detail.ok && html.includes('<h1') && html.includes('點圖查看大圖') && html.includes('line.me/R/ti/p/@null.void'),
    data: Boolean(product.name.trim() && product.slug && Number.isFinite(product.price) && product.category),
    description: product.description.trim() ? 'provided' : 'explicit enquiry fallback',
  };
  results.push(result);
}
console.log(JSON.stringify({base, count:results.length, results}, null, 2));
if (results.some(r => !r.image || !r.detail || !r.data)) process.exitCode = 1;
