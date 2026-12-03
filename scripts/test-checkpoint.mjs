import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
const script=fileURLToPath(new URL('checkpoint.mjs',import.meta.url));
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'bee-save-'));
const state=JSON.parse(fs.readFileSync(new URL('../examples/checkpoint.json',import.meta.url),'utf8'));
const run=(args,ev={},expected=0)=>{
  const result=spawnSync(process.execPath,[script,...args],{cwd:dir,input:JSON.stringify(ev),encoding:'utf8',env:{...process.env,CLAUDE_PROJECT_DIR:dir}});
  assert.equal(result.status,expected,result.stderr); return result.stdout.trim();
};
const ev={cwd:dir,session_id:'one'};
const meter=n=>run(['meter'],{...ev,context_window:{used_percentage:n}});
try {
  assert.match(meter(90),/no ledger/);
  fs.writeFileSync(path.join(dir,'asset.txt'),'revision one');
  state.files=['asset.txt'];
  const record=()=>{fs.writeFileSync(path.join(dir,'in.json'),JSON.stringify(state));run(['record','one','in.json']);};
  record();
  const base=path.join(dir,'.beethebest','sessions');
  const session=path.join(base,fs.readdirSync(base)[0]);
  const snaps=()=>fs.readdirSync(session).filter(x=>x.startsWith('snap-'));
  meter(89.9); assert.equal(snaps().length,0);
  meter(90); assert.equal(snaps().length,1);
  meter(95); assert.equal(snaps().length,1);
  const first=snaps()[0];
  fs.writeFileSync(path.join(dir,'asset.txt'),'revision two');
  run(['snapshot'],ev); assert.equal(snaps().length,2);
  assert.equal(fs.readFileSync(path.join(session,first,'files','asset.txt'),'utf8'),'revision one');
  const resumed=JSON.parse(run(['resume'],ev)).hookSpecificOutput.additionalContext;
  assert.match(resumed,/Compare table and tooltip/);assert.doesNotMatch(resumed,/"owner":"sigma"/);
  assert.equal(run(['resume'],{...ev,session_id:'other'}),'');
  state.files=['../outside'];fs.writeFileSync(path.join(dir,'in.json'),JSON.stringify(state));run(['record','one','in.json'],{},1);
  console.log('PASS checkpoint threshold, deduplication, early compaction, file copies, resume, isolation and path checks');
} finally {fs.rmSync(dir,{recursive:true,force:true});}
