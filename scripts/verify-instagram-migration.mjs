import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
const {getCliClient}=createRequire(import.meta.url)('@sanity/cli');
const client=getCliClient({apiVersion:'2026-09-01'}).withConfig({projectId:'h5qop6xy',dataset:'production',useCdn:false});
const data=JSON.parse(await fs.readFile('data/instagram-import.json','utf8'));
const docs=await client.fetch('*[_type=="artwork" && !(_id in path("drafts.**"))]{_id,sourceId,originalCaption,titleEn,images}');
const byId=new Map(docs.map(d=>[d.sourceId,d]));const missing=[];const captionDifferences=[];
for(const post of data.posts){
 const doc=byId.get(post.id);if(!doc){missing.push({id:post.id,document:true});continue;}
 if(doc.originalCaption!==post.caption)captionDifferences.push(post.id);
 for(const im of post.images){const bytes=await fs.readFile(path.join('public',im.src));const hash=crypto.createHash('sha1').update(bytes).digest('hex');if(!doc.images?.some(image=>image.asset?._ref?.startsWith('image-'+hash+'-')))missing.push({id:post.id,image:im.src});}
}
const refs=[...new Set(docs.flatMap(d=>(d.images||[]).map(im=>im.asset?._ref).filter(Boolean)))];
const assets=await client.fetch('*[_type=="sanity.imageAsset" && _id in $ids]{_id,url}',{ids:refs});
const failedUrls=[];const queue=[...assets];
await Promise.all(Array.from({length:8},async()=>{while(queue.length){const asset=queue.shift();try{const response=await fetch(asset.url,{method:'HEAD',signal:AbortSignal.timeout(30000)});if(!response.ok)failedUrls.push({id:asset._id,status:response.status});}catch(error){failedUrls.push({id:asset._id,error:String(error)});}}}));
const report={checkedAt:new Date().toISOString(),posts:data.posts.length,photoPosts:data.posts.filter(p=>p.sourceMediaKind!=='reel').length,reelCovers:data.posts.filter(p=>p.sourceMediaKind==='reel').length,localImages:data.posts.reduce((n,p)=>n+p.images.length,0),publishedDocuments:docs.length,cloudImageReferences:refs.length,missing,captionDifferences,failedUrls,backendPublishVerified:byId.get('DdZdg-Fkk-G')?.titleEn==='Island'};
await fs.writeFile('docs/instagram-migration-verification.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
if(missing.length||captionDifferences.length||failedUrls.length)process.exitCode=1;
