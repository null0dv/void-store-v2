import {readFile,writeFile,copyFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const source=path.resolve(root,'../../../app/fonts');
const definitions=[['oswald-400.ttf','NC Display',400],['inter-400.ttf','NC Sans',400],['inter-600.ttf','NC Sans',600]];
let css='/* Local licensed font files, embedded for the standalone proposal. */\n';
for(const [filename,family,weight] of definitions){const data=await readFile(path.join(source,filename));css+=`@font-face{font-family:'${family}';font-style:normal;font-weight:${weight};font-display:swap;src:url(data:font/ttf;base64,${data.toString('base64')}) format('truetype')}\n`;}
await writeFile(path.join(root,'fonts.css'),css);
await copyFile(path.join(source,'oswald-OFL.txt'),path.join(root,'Oswald-OFL.txt'));
await copyFile(path.join(source,'inter-OFL.txt'),path.join(root,'Inter-OFL.txt'));
console.log('Embedded Oswald 400 and Inter 400/600.');
