import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import sharp from 'sharp';
const index=JSON.parse(await fs.readFile('data/instagram-history-index.json','utf8'));
const file='data/instagram-import.json';const data=JSON.parse(await fs.readFile(file,'utf8'));
const byId=new Map(data.posts.map(p=>[p.id,p]));
let done=0;const failures=[];
async function capture(item){
 const id=item.url.split('/').filter(Boolean).pop();const existing=byId.get(id);
 if(existing&&!existing.reviewRequired){done++;return;}
 const url=new URL(item.image);
 if(!url.hostname.endsWith('.fbcdn.net')&&!url.hostname.endsWith('.cdninstagram.com'))throw new Error('Unexpected media host');
 const src='/instagram/'+id+'-0.jpg';const preview='/instagram/'+id+'-0-preview.jpg';
 try{
  const response=await fetch(url,{signal:AbortSignal.timeout(30000)});if(!response.ok)throw new Error('HTTP '+response.status);
  const bytes=Buffer.from(await response.arrayBuffer());await fs.writeFile('public'+src,bytes);
  const meta=await sharp(bytes).metadata();await sharp(bytes).rotate().resize({width:1200,withoutEnlargement:true}).jpeg({quality:82}).toFile('public'+preview);
  const caption=item.caption||'';
  byId.set(id,{id,sourceUrl:item.url,sourceMediaKind:item.url.includes('/reel/')?'reel':'post',title:caption.split('\n')[0].trim().slice(0,150)||'未附內文的作品',caption,category:item.url.includes('/reel/')?'Film':/訂製/.test(caption)?'Commission':/草圖/.test(caption)?'Study':item.url.includes('/giverwave/')?'Collaboration':'Object',status:'archive',reviewRequired:false,carouselChecked:false,captureMethod:'profile-grid',images:[{src,preview,alt:caption.split('\n')[0]||'NULLCRAFT 作品',width:meta.width,height:meta.height,sha256:crypto.createHash('sha256').update(bytes).digest('hex')}],capturedAt:new Date().toISOString()});
 }catch(error){failures.push({id,error:String(error)});}
 done++;if(done%25===0)console.log('Captured',done,'/',index.posts.length);
}
const queue=[...index.posts];
await Promise.all(Array.from({length:4},async()=>{while(queue.length)await capture(queue.shift());}));
data.posts=index.posts.map(p=>byId.get(p.url.split('/').filter(Boolean).pop())).filter(Boolean);
data.complete=false;data.reportedPosts=418;data.failures.push(...failures);data.pending=['All discovered post covers/captions captured where available; historical carousel photos still being expanded','Reel covers and captions retained; video files not yet imported','Highlights not yet imported'];
await fs.writeFile(file,JSON.stringify(data,null,2));
console.log(JSON.stringify({captured:data.posts.length,failures:failures.length}));
