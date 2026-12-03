import { readFile } from 'node:fs/promises';
const root=new URL('../',import.meta.url);
async function run(){
  const [action,key,...requested]=process.argv.slice(2);
  const registry=JSON.parse(await readFile(new URL('references/team.json',root),'utf8'));
  if(!['list','read'].includes(action)||!registry.some(r=>r.key===key))throw Error('Use list <role> or read <role> <section numbers>.');
  const raw=await readFile(new URL(registry.find(r=>r.key===key).rulebook || 'specialists/'+key+'/rules.md',root),'utf8');
  const sections=raw.split(/^## /m).slice(1).map(s=>'## '+s.trimEnd()+'\n');
  if(action==='list'){
    if(requested.length)throw Error('list accepts only a role');
    console.log(sections.map((s,i)=>(i+1)+' '+s.slice(3).split('\n')[0]).join('\n'));return;
  }
  if(!requested.length||requested.some(n=>!/^\d+$/.test(n)||Number(n)<1||Number(n)>sections.length))throw Error('Invalid section; run list first.');
  process.stdout.write([...new Set(requested.map(Number))].map(n=>sections[n-1]).join('\n'));
}
run().catch(e=>{console.error(e.message);process.exitCode=2;});

