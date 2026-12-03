#!/usr/bin/env node
import { readdir, readFile, stat } from 'node:fs/promises';
import { extname, relative, resolve } from 'node:path';
const [rootArg, ledgerArg] = process.argv.slice(2);
const assets = new Set('woff woff2 otf ttf ttc eot png jpg jpeg svg webp avif gif mp3 wav ogg flac aac mp4 mov webm glb gltf fbx obj psd psb ai eps tiff tif'.split(' '));
async function walk(dir, base, paths) {
  for (const entry of await readdir(dir,{withFileTypes:true})) {
    const actual=resolve(dir,entry.name);
    if(entry.isSymbolicLink()) { throw Error('Resolve linked assets in the final delivery before scanning: '+entry.name); }
    if(entry.isDirectory()) await walk(actual,base,paths);
    else if (['.css','.html','.vue','.svelte'].includes(extname(entry.name).toLowerCase())) {
      const source=(await readFile(actual,'utf8')).replace(/\/\*[\s\S]*?\*\//g,'');
      for(const match of source.matchAll(/(?:https?:)?\/\/[^'"\s)<>]+/g)){
        const url=match[0];
        if(/\.(?:woff2?|ttf|otf)(?:[?#]|$)|fonts\.googleapis\.com\/css/i.test(url)){
          const id='external:'+url;if(!paths.includes(id))paths.push(id);
        }
      }
    }
    else if(assets.has(extname(entry.name).slice(1).toLowerCase())) paths.push(relative(base,actual).split('\\').join('/'));
  }
}
async function main(){
  if(!rootArg || !ledgerArg) throw Error('Use node audit-rights.mjs <delivery-directory> <rights-ledger.json>.');
  const root=resolve(rootArg);
  const rows=JSON.parse(await readFile(ledgerArg,'utf8'));
  if(!Array.isArray(rows)) throw Error('Expected a JSON array.');
  const issues=[], paths=[], known=new Map();
  for(const row of rows){
    if(!row || typeof row.asset!=='string') throw Error('Each row needs an asset ID.');
    if(known.has(row.asset)) issues.push([row.asset,'Duplicate rights entry']);
    known.set(row.asset,row);
  }
  await walk(root,root,paths);
  for(const p of paths) if(!known.has(p)) issues.push([p,'Missing evidence: warn the user and choose a cleared replacement.']);
  for(const row of rows) {
    if(row.status!=='cleared' || ['source','terms','use','owner','evidence'].some(k=>typeof row[k]!=='string'||!row[k].trim()))
      issues.push([row.asset,'Use is unconfirmed or the record is incomplete. Warn the user before delivery.']);
    if(!row.asset.startsWith('external:') && !paths.includes(row.asset)) issues.push([row.asset,'Entry does not match a scanned deliverable.']);
    if(row.evidence && !/^https?:\/\//i.test(row.evidence)) {
      try { if(!(await stat(resolve(root,row.evidence))).isFile()) throw Error(); }
      catch { issues.push([row.asset,'Local evidence file is missing.']); }
    }
  }
  console.log(JSON.stringify({checkedFiles:paths.length,ledgerEntries:rows.length,issues},null,2));
  process.exitCode=issues.length?1:0;
}
main().catch(e=>{console.error(e.message);process.exitCode=2;});
