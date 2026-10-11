import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
const {getCliClient}=createRequire(import.meta.url)('@sanity/cli');
const client=getCliClient({apiVersion:'2026-09-01'}).withConfig({projectId:'h5qop6xy',dataset:'production',useCdn:false});
const data=JSON.parse(await fs.readFile('data/instagram-import.json','utf8'));
let updated=0;
async function syncPost([order,post]){
 const doc=await client.getDocument('ig-'+post.id);if(!doc)throw new Error('Missing document '+post.id);
 const images=[...(doc.images||[])];
 if(post.carouselChecked){
  for(const im of post.images){
   const bytes=await fs.readFile(path.join('public',im.src));const hash=crypto.createHash('sha1').update(bytes).digest('hex');
   if(images.some(image=>image.asset?._ref?.startsWith('image-'+hash+'-')))continue;
   const asset=await client.assets.upload('image',bytes,{filename:path.basename(im.src)});
   images.push({_type:'image',_key:hash,asset:{_type:'reference',_ref:asset._id},alt:im.alt});
  }
 }
 if(images.length!==(doc.images||[]).length||doc.sortOrder!==1000-order){
  await client.patch(doc._id).set({images,sortOrder:1000-order}).commit();updated++;
 }
}
const queue=[...data.posts.entries()];
await Promise.all(Array.from({length:4},async()=>{while(queue.length)await syncPost(queue.shift());}));
console.log(JSON.stringify({updated,documents:data.posts.length}));
