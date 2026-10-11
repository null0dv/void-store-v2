import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import sharp from 'sharp';
const file='data/instagram-import.json';
const data=JSON.parse(await fs.readFile(file,'utf8'));
for(const post of data.posts){
  const start=post.originalPageText.match(/追蹤\nnullcraft\n[\s\S]*?\d+週\n/);
  post.caption=start?post.originalPageText.slice(start.index+start[0].length).split(/\n尚無留言。|\nhohohohoohooo|\nbian_wirewrap/)[0].trim():'';
  post.title=post.caption.split('\n')[0]||'合作貼文（待確認）';
  post.category=/訂製/.test(post.caption)?'Commission':/草圖/.test(post.caption)?'Study':/官方網站/.test(post.caption)?'Journal':'Object';
  post.reviewRequired=!post.caption;
  post.status='archive';
  const unique=new Set();const images=[];
  for(const image of post.images){
    const buf=await fs.readFile('public'+image.src);const hash=crypto.createHash('sha256').update(buf).digest('hex');
    if(unique.has(hash))continue;unique.add(hash);
    const meta=await sharp(buf).metadata();
    const preview=image.src.replace(/\.jpg$/, '-preview.jpg');
    await sharp(buf).rotate().resize({width:1200,withoutEnlargement:true}).jpeg({quality:82}).toFile('public'+preview);
    images.push({...image,preview,width:meta.width,height:meta.height,sha256:hash});
  }
  post.images=images;
}
data.pending=['Instagram login/export needed for older posts and highlights','Two discovered Reels not imported as photos','Collaboration post requires caption/ownership review'];
await fs.writeFile(file,JSON.stringify(data,null,2));
console.log(JSON.stringify({posts:data.posts.length,images:data.posts.reduce((n,p)=>n+p.images.length,0),publishable:data.posts.filter(p=>!p.reviewRequired).length}));
