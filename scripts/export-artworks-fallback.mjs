import fs from 'node:fs/promises';
import {createRequire} from 'node:module';
const {getCliClient}=createRequire(import.meta.url)('@sanity/cli');
const client=getCliClient({apiVersion:'2026-09-01'}).withConfig({projectId:'h5qop6xy',dataset:'production',useCdn:false});
const docs=await client.fetch('*[_type=="artwork" && !(_id in path("drafts.**")) && hidden!=true] | order(sortOrder desc){sourceId,title,description,category,status,sourceUrl,images[]{alt,"url":asset->url}}');
const posts=docs.map(d=>({id:d.sourceId,title:d.title,caption:d.description||'',category:d.category||'Object',status:d.status||'archive',sourceUrl:d.sourceUrl||'',images:(d.images||[]).filter(im=>im.url).map(im=>({src:im.url+'?w=2000&auto=format',preview:im.url+'?w=800&auto=format',original:im.url,alt:im.alt||d.title}))}));
await fs.writeFile('data/artworks-fallback.json',JSON.stringify({posts},null,2));
console.log(JSON.stringify({works:posts.length,images:posts.reduce((n,p)=>n+p.images.length,0)}));
