import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const hash = data => crypto.createHash('sha256').update(data).digest('hex');
const read = file => JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
const emit = value => process.stdout.write(value + '\n');

function inside(root, relative) {
  if (typeof relative !== 'string' || !relative || /[:\\]/.test(relative) || path.isAbsolute(relative) ||
      relative.split('/').some(part => !part || part === '.' || part === '..')) throw Error('Invalid relative path');
  let current = root;
  for (const part of relative.split('/')) {
    current = path.join(current, part);
    if (fs.lstatSync(current, {throwIfNoEntry:false})?.isSymbolicLink()) throw Error('Linked path refused: ' + relative);
  }
  return current;
}
function validate(state) {
  if (!state || typeof state.goal !== 'string' || !state.goal.trim() || !Array.isArray(state.tasks) || !Array.isArray(state.files)) throw Error('Invalid studio ledger');
  const ids = new Set();
  for (const t of state.tasks) {
    if (!t || !['id','owner','status','revision','next','missing','blocker'].every(k => typeof t[k] === 'string') ||
        !t.id || !t.owner || !t.revision || ids.has(t.id) || !['active','blocked','done'].includes(t.status) ||
        (t.status !== 'done' && !t.next) || (t.status === 'blocked' && !t.blocker)) throw Error('Invalid task entry');
    ids.add(t.id);
  }
  if (Buffer.byteLength(JSON.stringify(state)) > 64000 || state.files.length > 64) throw Error('Ledger exceeds limits');
  for (const p of state.files) {
    if (typeof p !== 'string' || p.split('/').some(v => v.startsWith('.')) || /(?:^|\/)(?:node_modules|credentials|secrets)(?:\/|\.|$)|\.(?:pem|pfx|key)$/i.test(p)) throw Error('Ineligible backup file');
  }
  return state;
}
function snapshot(root, dir) {
  const ledger = path.join(dir,'state.json');
  if (!fs.existsSync(ledger)) return '';
  const state = validate(read(ledger));
  const content = JSON.stringify(state, null, 2);
  const items = [];
  let bytes = 0;
  for (const rel of new Set(state.files)) {
    const source = inside(root, rel);
    const st = fs.statSync(source);
    if (!st.isFile() || (bytes += st.size) > 16 * 1024 * 1024) throw Error('Backup exceeds file budget');
    const data = fs.readFileSync(source);
    items.push({rel, data, digest:hash(data)});
  }
  const digest = hash(JSON.stringify([content,items.map(x=>[x.rel,x.digest])]));
  const target = inside(dir, 'snap-' + digest);
  if (!fs.existsSync(target)) {
    const stage = fs.mkdtempSync(path.join(dir,'pending-'));
    try {
      fs.writeFileSync(path.join(stage,'state.json'),content);
      for (const item of items) {
        const dest = inside(stage,'files/' + item.rel);
        fs.mkdirSync(path.dirname(dest),{recursive:true});
        fs.writeFileSync(dest,item.data);
      }
      try { fs.renameSync(stage,target); } catch (e) { if (!fs.existsSync(target)) throw e; }
    } finally { fs.rmSync(stage,{recursive:true,force:true}); }
  }
  atomicWrite(dir,'latest',path.basename(target));
  return target;
}
function atomicWrite(dir,file,data) {
  const tmp = path.join(dir,crypto.randomUUID()+'.tmp');
  fs.writeFileSync(tmp,data,{flag:'wx'});
  try { fs.renameSync(tmp,inside(dir,file)); } finally { fs.rmSync(tmp,{force:true}); }
}
const actionEvents = new Set(['UserPromptSubmit','PreToolUse','PostToolUse','PostToolUseFailure','SubagentStart','SubagentStop','Stop']);
function logEvent(dir,ev) {
  const entry = {at:new Date().toISOString(),event:ev.hook_event_name};
  if (['PreToolUse','PostToolUse','PostToolUseFailure'].includes(entry.event)) {
    entry.tool = /^[A-Za-z0-9_-]{1,160}$/.test(ev.tool_name ?? '') ? ev.tool_name : 'unknown';
    if (typeof ev.tool_use_id === 'string') entry.call = hash(ev.tool_use_id).slice(0,24);
  }
  if (typeof ev.agent_id === 'string') entry.agent = hash(ev.agent_id).slice(0,24);
  fs.mkdirSync(dir,{recursive:true});
  fs.appendFileSync(inside(dir,'actions.jsonl'),JSON.stringify(entry)+'\n',{mode:0o600});
}
function main() {
  const [mode,manualId,input] = process.argv.slice(2);
  if (!['record','meter','snapshot','resume','session','action'].includes(mode)) throw Error('Unknown checkpoint command');
  const ev = mode === 'record' ? {} : read(0);
  const id = mode === 'record' ? manualId : ev.session_id;
  if (typeof id !== 'string' || !id.trim()) throw Error('Missing session ID');
  const root = fs.realpathSync(process.env.CLAUDE_PROJECT_DIR || ev.workspace?.project_dir || ev.cwd || process.cwd());
  const dir = inside(root,'.beethebest/sessions/' + hash(id));
  if (mode === 'action') {
    if (!actionEvents.has(ev.hook_event_name)) throw Error('Unknown action event');
    logEvent(dir,ev);
    return;
  }
  if (mode === 'session') {
    if (!['SessionStart','SessionEnd'].includes(ev.hook_event_name)) throw Error('Unknown session event');
    logEvent(dir,ev);
    const pointer = inside(dir,'latest');
    const ledger = inside(dir,'state.json');
    if (!fs.existsSync(ledger) && !fs.existsSync(pointer)) {
      try {
        fs.writeFileSync(ledger,JSON.stringify({goal:'Studio session awaiting its first assignment',tasks:[],files:[]}),{flag:'wx',mode:0o600});
      } catch(e) { if (e.code !== 'EEXIST') throw e; }
    }
    snapshot(root,dir);
    if (ev.hook_event_name === 'SessionEnd') return;
  }
  if (mode === 'record') {
    const state = validate(read(input));
    for (const file of state.files) inside(root,file);
    fs.mkdirSync(dir,{recursive:true});
    atomicWrite(dir,'state.json',JSON.stringify(state));
    emit('Recorded ' + state.tasks.length + ' tasks');
  } else if (mode === 'meter') {
    const used = ev.context_window?.used_percentage;
    const valid = Number.isFinite(used) && used >= 0 && used <= 100;
    const result = valid && used >= 90 ? snapshot(root, dir) : '';
    emit('Bee ' + id + ' | context ' + (valid ? used+'%' : 'unknown') + (valid && used >= 90 ? (result ? ' | saved' : ' | no ledger') : ''));
  } else if (mode === 'snapshot') {
    if (!snapshot(root,dir)) process.stderr.write('Bee: no session ledger to snapshot\n');
  } else {
    const pointer = inside(dir,'latest');
    const ref = fs.existsSync(pointer) ? fs.readFileSync(pointer,'utf8') : '';
    if (ref && !/^snap-[0-9a-f]{64}$/.test(ref)) throw Error('Invalid snapshot pointer');
    const current = inside(dir,'state.json');
    if (!ref && !fs.existsSync(current)) return;
    const state = validate(read(fs.existsSync(current) ? current : inside(dir,ref+'/state.json')));
    const open = state.tasks.filter(t => t.status !== 'done');
    const summary = 'Resume studio work for '+state.goal+'. Recheck current files. Dispatch active owners at next; reconsider blocked tasks only after dependencies clear. Snapshot: '+(ref ? path.join(dir,ref) : 'ledger only')+'\n'+JSON.stringify(open);
    emit(JSON.stringify({hookSpecificOutput:{hookEventName:'SessionStart',additionalContext:summary}}));
  }
}
try { main(); } catch(e) { process.stderr.write('Bee checkpoint: '+e.message+'\n'); process.exitCode=1; }
