import fs from 'node:fs/promises';
import path from 'node:path';
import {createClient} from '@sanity/client';
import {createRequire} from 'node:module';
const {getCliClient}=createRequire(import.meta.url)('@sanity/cli');
const env=await fs.readFile('.env.local','utf8').catch(()=>'');
for(const line of env.split(/\r?\n/)){const m=line.match(/^([A-Z_]+)=(.*)$/);if(m&&!process.env[m[1]])process.env[m[1]]=m[2].replace(/^['"]|['"]$/g,'');}
const token=process.env.SANITY_API_WRITE_TOKEN||process.env.SANITY_AUTH_TOKEN;
const options={projectId:process.env.NEXT_PUBLIC_SANITY_PROJECT_ID||'h5qop6xy',dataset:process.env.NEXT_PUBLIC_SANITY_DATASET||'production',apiVersion:'2026-09-01',useCdn:false};
const client=token?createClient({...options,token}):getCliClient({apiVersion:options.apiVersion}).withConfig(options);
const data=JSON.parse(await fs.readFile('data/instagram-import.json','utf8'));
async function importPost([order,p]){
  if(p.reviewRequired)return;const id='ig-'+p.id;
  if(await client.getDocument(id)){return;}
  const images=[];
  for(const [i,im] of p.images.entries()){const asset=await client.assets.upload('image',await fs.readFile(path.join('public',im.src)),{filename:path.basename(im.src)});images.push({_type:'image',_key:String(i),asset:{_type:'reference',_ref:asset._id},alt:im.alt});}
  await client.createIfNotExists({_id:id,_type:'artwork',title:p.title,slug:{_type:'slug',current:p.id},description:p.caption,originalCaption:p.caption,sourceId:p.id,sourceUrl:p.sourceUrl,sourceMediaKind:p.sourceMediaKind||'post',category:p.category,status:'archive',images,sortOrder:1000-order,hidden:false});
  console.log('Imported:',id,images.length,'images');
}
const queue=[...data.posts.entries()];
await Promise.all(Array.from({length:4},async()=>{while(queue.length)await importPost(queue.shift());}));
