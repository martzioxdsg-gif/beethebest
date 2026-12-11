import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';

const cli = fileURLToPath(new URL('./historical-handoff.mjs', import.meta.url));
const map = JSON.parse(readFileSync(new URL('../references/legacy-owners.json', import.meta.url)));
const invoke = args => spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8' });
for (const [name, number, owner, path] of [
  ['Sota', '3901', 'delta', 'specialists/nektar/rules.md'],
  ['NEKTAR', '4000', 'delta', 'specialists/nektar/rules.md'],
  ['Delta', '5001', 'delta', 'specialists/delta/rules.md'],
  ['Flippa', '2201', 'flippa', 'agents/23-motion-layout-morphing.md']
]) {
  const result = invoke([name, number]);
  assert.equal(result.status, 0, result.stderr);
  assert(result.stdout.includes('rule ' + number + '.'));
  assert(result.stdout.includes(map.sourceRevision + '/' + path));
  assert(result.stdout.includes('follow-up: ' + owner + '.'));
}
for (const args of [
  ['Sota', '4001'], ['Delta', '3901'], ['Fake', '3901'],
  ['Sota', '3e3'], ['Sota'], ['Sota', '3901', 'x']
]) {
  const result = invoke(args);
  assert.equal(result.status, 2);
  assert.equal(result.stdout, '');
}
console.log('PASS: four historical handoffs and six rejected inputs.');
