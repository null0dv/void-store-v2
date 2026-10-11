import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
const {getCliClient}=createRequire(import.meta.url)('@sanity/cli');
const client=getCliClient({apiVersion:'2026-09-01'}).withConfig({projectId:'h5qop6xy',dataset:'production',useCdn:false});
const data=JSON.parse(await fs.readFile('data/instagram-import.json','utf8'));
const docs=await client.fetch('*[_type=="artwork" && !(_id in path("drafts.**"))]');
await fs.writeFile('backups/sanity-before-image-order-finalization.ndjson',docs.map(d=>JSON.stringify(d)).join('\n'));
const byId=new Map(docs.map(d=>[d.sourceId,d]));
const localFiles=await fs.readdir('public/instagram');let changed=0;
const hashFile=async file=>crypto.createHash('sha1').update(await fs.readFile(file)).digest('hex');
async function finalize(post){
 const doc=byId.get(post.id);if(!doc)throw new Error('Missing '+post.id);
 const images=[];const oldHashes=new Set();
 for(const filename of localFiles.filter(name=>name.startsWith(post.id+'-')&&!name.includes('-preview.')))oldHashes.add(await hashFile('public/instagram/'+filename));
 for(const im of post.images){
  const hash=await hashFile('public'+im.src);
  const existing=doc.images?.find(image=>image.asset?._ref?.startsWith('image-'+hash+'-'));
  if(!existing)throw new Error('Not synchronized: '+im.src);
  images.push(existing);
 }
 // Keep any manually uploaded photo that did not come from this migration.
 images.push(...(doc.images||[]).filter(im=>!oldHashes.has(im.asset?._ref?.split('-')[1])));
 if(JSON.stringify(images.map(im=>im.asset._ref))!==JSON.stringify((doc.images||[]).map(im=>im.asset._ref))){await client.patch(doc._id).set({images,sourceMediaKind:post.sourceMediaKind||'post'}).commit();changed++;}
}
const queue=[...data.posts];await Promise.all(Array.from({length:4},async()=>{while(queue.length)await finalize(queue.shift());}));
console.log(JSON.stringify({changed,works:data.posts.length}));
