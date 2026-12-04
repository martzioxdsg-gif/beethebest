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
  const lifecycle={...ev,session_id:'new-session'};
  const start=run(['session'],{...lifecycle,hook_event_name:'SessionStart'});
  assert.equal(JSON.parse(start).hookSpecificOutput.hookEventName,'SessionStart');
  const fresh=fs.readdirSync(base).map(k=>path.join(base,k)).find(p=>p!==session);
  assert.ok(fs.existsSync(path.join(fresh,'latest')));
  const settings=JSON.parse(fs.readFileSync(new URL('../claude-code/checkpoint-settings.json',import.meta.url)));
  const events=['UserPromptSubmit','PreToolUse','PostToolUse','PostToolUseFailure','SubagentStart','SubagentStop','Stop'];
  for (const name of events) {
    assert.ok(settings.hooks[name][0].hooks[0].command.endsWith(' action'));
    run(['action'],{...lifecycle,hook_event_name:name,tool_name:'Edit',tool_use_id:'example-call',prompt:'private-example',tool_input:{content:'private-example'},tool_response:'private-example'});
  }
  state.files=['asset.txt'];fs.writeFileSync(path.join(dir,'in.json'),JSON.stringify(state));
  run(['record','new-session','in.json']);
  run(['session'],{...lifecycle,hook_event_name:'SessionEnd'});
  const journal=fs.readFileSync(path.join(fresh,'actions.jsonl'),'utf8');
  assert.doesNotMatch(journal,/private-example|example-call/);
  assert.deepEqual(journal.trim().split('\n').map(l=>JSON.parse(l).event),['SessionStart',...events,'SessionEnd']);
  const latest=fs.readFileSync(path.join(fresh,'latest'),'utf8');
  assert.equal(fs.readFileSync(path.join(fresh,latest,'files','asset.txt'),'utf8'),'revision two');
  assert.match(run(['session'],{...lifecycle,hook_event_name:'SessionStart',source:'resume'}),/Compare table and tooltip/);
  console.log('PASS checkpoint threshold, deduplication, early compaction, file copies, resume, isolation and path checks');
} finally {fs.rmSync(dir,{recursive:true,force:true});}
