import fs from 'node:fs/promises';
import {createClient} from '@sanity/client';
const client=createClient({projectId:'h5qop6xy',dataset:'production',apiVersion:'2026-09-01',useCdn:false});
const documents=await client.fetch('*[!(_id in path("drafts.**"))]');
await fs.mkdir('backups',{recursive:true});
await fs.writeFile('backups/sanity-before-nullcraft-20261011.ndjson',documents.map(d=>JSON.stringify(d)).join('\n'));
console.log('Backed up',documents.length,'published documents (asset references retained; media not deleted).');
