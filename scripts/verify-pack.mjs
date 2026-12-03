#!/usr/bin/env node
import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve,dirname} from 'node:path';
import {access} from 'node:fs/promises';
const root=fileURLToPath(new URL('../',import.meta.url));
const read=(p)=>readFile(resolve(root,p),'utf8');
const registry=JSON.parse(await read('references/team.json'));
assert(registry.length >= 50);
assert.equal(new Set(registry.map(a=>a.name)).size,registry.length);
assert.equal(new Set(registry.map(a=>a.key)).size,registry.length);
assert.equal((await readdir(resolve(root,'specialists'))).length,registry.length);
let expected=1;
for(const a of registry){
  assert.equal(a.id, Math.floor((expected-1)/100)+1);
  assert.equal(a.rules[0],expected);
  await access(resolve(root,'claude-code/agents/bee-'+a.key+'.md'));
  await access(resolve(root,'assets/skins/'+a.key+'.png'));
  const p='specialists/'+a.key+'/';
  const profile=await read(p+'SKILL.md');
  assert(profile.includes('name: bee-'+a.key));
  const rules=[...(await read(a.rulebook || p+'rules.md')).matchAll(/^(\d+)\. (.+)$/gm)];
  assert.equal(rules.length,100);
  assert.equal(new Set(rules.map(m=>m[2].trim())).size,100);
  for(const m of rules)assert.equal(Number(m[1]),expected++);
  assert.equal(a.rules[1],expected-1);
  assert(a.handoff.every(id=>registry.some(other=>other.id===id)));
}
async function links(dir){
  for(const e of await readdir(dir,{withFileTypes:true})){
    if(e.isDirectory() && ['.git','.beethebest','node_modules'].includes(e.name)) continue;
    const abs=resolve(dir,e.name);
    if(e.isDirectory())await links(abs);
    else if(e.name.endsWith('.md')){
      for(const [,target] of (await readFile(abs,'utf8')).matchAll(/\]\(([^ )]+)\)/g)){
        if(!/^(?:https?:|#)/.test(target))await access(resolve(dirname(abs),target.split('#')[0]));
      }
    }
  }
}
await links(root);
const main=await read('SKILL.md');
for(const term of ['Motion & 60fps Audit','Phase 3','rights.md','saas.md','advisors/save','advisors/mint','acceptance.md','What is missing','What is blocking']) assert(main.includes(term),term);
console.log('PASS: '+registry.length+' production specialists, '+(expected-1)+' sequential checks, adapters, sprites and internal Markdown links.');

await import('./audit-rules.mjs');
