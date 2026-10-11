import {readFile,writeFile,stat} from 'node:fs/promises';
import {createServer} from 'node:http';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function inline(s){return escape(s).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1 ↗</a>')}
const source=await readFile(path.join(root,'PLAN.zh-TW.md'),'utf8');
const lines=source.split(/\r?\n/),html=[],headings=[];
let para=[],list='',table=false,section=0;
function flush(){if(para.length){html.push('<p>'+inline(para.join(' '))+'</p>');para=[]}}
function closeList(){if(list){html.push('</'+list+'>');list=''}}
function closeTable(){if(table){html.push('</tbody></table></div>');table=false}}
for(const line of lines){
 if(!line.trim()){flush();closeList();closeTable();continue}
 if(/^#{1,2} /.test(line)){flush();closeList();closeTable();const level=line.startsWith('##')?2:1;const title=line.replace(/^#+ /,'');const id=level===2?'section-'+(++section):'title';html.push(`<h${level} id="${id}">${inline(title)}</h${level}>`);if(level===2)headings.push({id,title});continue}
 if(line.startsWith('|')){flush();closeList();if(/^\|[\s:|\-]+\|$/.test(line))continue;const cells=line.split('|').slice(1,-1).map(x=>inline(x.trim()));if(!table){html.push('<div class="table-scroll"><table><thead><tr>'+cells.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>');table=true}else html.push('<tr>'+cells.map(x=>'<td>'+x+'</td>').join('')+'</tr>');continue}
 closeTable();const item=line.match(/^(?:- |\d+\. )(.*)/);if(item){flush();const tag=line.startsWith('-')?'ul':'ol';if(list!==tag){closeList();list=tag;html.push('<'+tag+'>')}html.push('<li>'+inline(item[1])+'</li>');continue}
 closeList();para.push(line);
}
flush();closeList();closeTable();
const toc='<nav class="doc-toc" aria-label="規劃章節">'+headings.map(x=>`<a href="#${x.id}">${escape(x.title)}</a>`).join('')+'</nav>';
const page=`<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>NULLCRAFT 國際網站完整規劃 / 2026.10.11</title><link rel="stylesheet" href="proposal.css"></head><body><aside class="proposal-bar"><span>NULLCRAFT / VOID.STORE · 完整規劃</span><a href="index.html">回到互動 UI 提案 ↗</a></aside><main class="plan-document"><span class="eyebrow muted">Direction / Structure / Art direction / International inquiries</span>${html[0]}${toc}<a class="text-link" href="PLAN.zh-TW.md" download>下載規劃原稿 ↓</a>${html.slice(1).join('\n')}</main></body></html>`;
await writeFile(path.join(root,'plan.html'),page,'utf8');
console.log(`Rendered plan: ${headings.length} sections.`);
if(process.argv.includes('--serve')){
 const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.md':'text/markdown; charset=utf-8'};
 createServer(async(req,res)=>{try{if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return}const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);const target=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));const ext=path.extname(target);if(!target.startsWith(root+path.sep)||!mime[ext]){res.writeHead(404);res.end();return}const info=await stat(target);if(!info.isFile())throw new Error('not a file');const buffer=await readFile(target);res.writeHead(200,{'content-type':mime[ext],'cache-control':'no-store','content-length':buffer.length});res.end(req.method==='HEAD'?undefined:buffer)}catch{res.writeHead(404);res.end('Not found')}}).listen(3111,'127.0.0.1',()=>console.log('UI proposal: http://localhost:3111/'));
}
