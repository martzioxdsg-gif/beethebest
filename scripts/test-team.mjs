import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const seed=JSON.parse(fs.readFileSync(path.join(root,'examples/team-review.json')));
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'beethebest-review-'));
fs.copyFileSync(path.join(root,'examples/team-evidence.md'),path.join(tmp,'team-evidence.md'));
function websiteWithoutSecurity(artifacts,sample,type,scope) {
  sample.type=type;
  if (scope !== undefined) sample.accessScope=scope;
  artifacts.splice(artifacts.findIndex(a=>a.gate==='security'),1);
}
const cases=[
  ['public static website',(a,s)=>websiteWithoutSecurity(a,s,'web','public-only'),0],
  ['protected website without Egida',(a,s)=>websiteWithoutSecurity(a,s,'web','protected'),1],
  ['unclassified website without security',(a,s)=>websiteWithoutSecurity(a,s,'web'),1],
  ['protected website with Egida',(a,s)=>{s.type='web';s.accessScope='protected'},0],
  ['invalid website scope',(a,s)=>{s.type='web';s.accessScope='pubic-only'},1],
  ['public classification cannot waive SaaS security',(a,s)=>websiteWithoutSecurity(a,s,'saas','public-only'),1],
  ['private portfolio without security',(a,s)=>{websiteWithoutSecurity(a,s,'portfolio','protected');a[0].gate='identity'},1],
  ['public portfolio without security',(a,s)=>{websiteWithoutSecurity(a,s,'portfolio','public-only');a[0].gate='identity'},0],
  ['independent review',()=>{},0],
  ['SaaS missing rights review',a=>{a.splice(a.findIndex(x=>x.gate==='rights'),1)},1],
  ['website missing rights review',(a,s)=>{s.type='web';a.splice(a.findIndex(x=>x.gate==='rights'),1)},1],
  ['website with rights review',(a,s)=>{s.type='web'},0],
  ['self review',a=>{a[0].review.by=a[0].owner},1],
  ['stale review',a=>{a[0].version='new'},1],
  ['scope overlap',a=>{a[1].scope=a[0].scope+'/part'},1],
  ['missing security sign-off',a=>{a.splice(1,1)},1],
  ['security reviewer mismatch',a=>{a[1].review.by='prizma'},1],
  ['missing evidence',a=>{a[2].review.evidence='absent'},1],
  ['open blocker',a=>{a[0].findings=[{blocking:true,status:'open'}]},1],
  ['unverified gate',a=>{a[0].review.status='UNVERIFIED'},1],
  ['retested correction',a=>{a[0].findings=[{blocking:true,status:'closed',verifiedBy:a[0].review.by,version:a[0].version}]},0]
];
try {
  for(const [name,mutate,expected] of cases){
    const sample=structuredClone(seed);mutate(sample.artifacts,sample);
    const f=path.join(tmp,'review.json');fs.writeFileSync(f,JSON.stringify(sample));
    const r=spawnSync(process.execPath,[path.join(root,'scripts/team-gate.mjs'),f],{encoding:'utf8'});
    assert.equal(r.status,expected,name+' '+r.stdout+r.stderr);
  }
  console.log('PASS '+cases.length+' review scenarios');
} finally {fs.rmSync(tmp,{force:true,recursive:true})}

