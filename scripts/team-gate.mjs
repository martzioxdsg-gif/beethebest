import fs from 'node:fs';
import path from 'node:path';
const members = JSON.parse(fs.readFileSync(new URL('../references/team.json', import.meta.url))).map(r=>r.key);
const mandatory = {saas:['data','security','accessibility','product','rights','release'],web:['product','accessibility','rights','release'],branding:['identity','rights'],portfolio:['product','identity','accessibility','rights']};
try {
  const file=path.resolve(process.argv[2]);
  const review=JSON.parse(fs.readFileSync(file,'utf8'));
  const errors=[], scopes=new Set(), ids=new Set(), covered=new Set();
  if (!Object.hasOwn(mandatory,review.type)) errors.push('Unknown project type.');
  const website = ['web','portfolio'].includes(review.type);
  if (website && review.accessScope !== undefined && !['public-only','protected'].includes(review.accessScope)) {
    errors.push('Unknown accessScope: use public-only or protected.');
  }
  for(const a of review.artifacts){
    if (!a.id || ids.has(a.id)) errors.push('Missing or duplicate artifact ID: '+a.id);
    ids.add(a.id);
    const raw=typeof a.scope==='string'?a.scope.trim():'';
    const scope=path.posix.normalize(raw.replaceAll('\\','/')).replace(/\/$/,'').toLowerCase();
    if(!raw||scope==='.'||scope.startsWith('/')||scope.startsWith('..')||scope.includes(':')||[...scopes].some(s=>s===scope||s.startsWith(scope+'/')||scope.startsWith(s+'/'))) errors.push('Missing, invalid or overlapping edit scope: '+a.scope);
    scopes.add(scope);
    const r=a.review;
    if(!members.includes(a.owner)||!r||!members.includes(r.by)||r.by===a.owner) errors.push('Independent reviewer required: '+a.id);
    if(!a.version || r?.version!==a.version || r?.status!=='PASS')errors.push('Current-version PASS required: '+a.id);
    if(!Array.isArray(a.findings)||a.findings.some(f=>f.blocking && !(f.status==='closed'&&f.verifiedBy===r?.by&&f.version===a.version)))errors.push('Unverified blocker: '+a.id);
    const evidence=r?.evidence;
    if(typeof evidence!=='string'||!evidence.trim()||!fs.statSync(path.resolve(path.dirname(file),evidence),{throwIfNoEntry:false})?.isFile())errors.push('Missing evidence file: '+a.id);
    if(a.gate==='security'&&r?.by!=='egida')errors.push('Security sign-off requires Egida.');
    covered.add(a.gate);
  }
  for(const g of mandatory[review.type]||[])if(!covered.has(g))errors.push('Missing gate: '+g);
  if (website && review.accessScope !== 'public-only' && !covered.has('security')) {
    errors.push('Security sign-off required for protected or unclassified websites.');
  }
  console.log(JSON.stringify({ready:!errors.length,errors},null,2));process.exitCode=errors.length?1:0;
} catch(e){console.error(e.message);process.exitCode=2;}

