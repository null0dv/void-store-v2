import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import sharp from 'sharp';
const file='data/instagram-import.json';
const data=JSON.parse(await fs.readFile(file,'utf8'));
const sources=JSON.parse(await fs.readFile('data/instagram-carousel-sources.json','utf8'));
const byId=new Map(data.posts.map(p=>[p.id,p]));
const failures=[];let done=0;
for(const source of sources){
 const post=byId.get(source.id);if(!post||!source.checked||post.carouselChecked)continue;
 try{
  const images=[];const hashes=new Set();
  for(const [index,item] of source.images.entries()){
   const url=new URL(item.src);
   if(!url.hostname.endsWith('.fbcdn.net')&&!url.hostname.endsWith('.cdninstagram.com'))throw new Error('Unexpected media host');
   const response=await fetch(url,{signal:AbortSignal.timeout(30000)});if(!response.ok)throw new Error('HTTP '+response.status);
   const bytes=Buffer.from(await response.arrayBuffer());const sha256=crypto.createHash('sha256').update(bytes).digest('hex');
   if(hashes.has(sha256))continue;hashes.add(sha256);
   const src='/instagram/'+post.id+'-carousel-'+index+'.jpg';const preview=src.replace('.jpg','-preview.jpg');
   const meta=await sharp(bytes).metadata();await fs.writeFile('public'+src,bytes);
   await sharp(bytes).rotate().resize({width:1200,withoutEnlargement:true}).jpeg({quality:82}).toFile('public'+preview);
   images.push({src,preview,alt:post.title,width:meta.width,height:meta.height,sha256});
  }
  if(!images.length)throw new Error('No photos');
  post.images=images;post.carouselChecked=true;post.captureMethod='post-carousel';
  await fs.writeFile(file,JSON.stringify(data,null,2));done++;
 }catch(error){failures.push({id:post.id,error:String(error)});}
}
console.log(JSON.stringify({expanded:done,images:data.posts.reduce((n,p)=>n+p.images.length,0),failures}));
