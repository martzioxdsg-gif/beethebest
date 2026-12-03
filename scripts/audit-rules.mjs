#!/usr/bin/env node
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const registry = JSON.parse(await readFile(path.join(root, 'references/team.json'), 'utf8'));
const actions = new Map();
const errors = [];
let expected = 1;

function normalize(action) {
  return action.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

for (const role of registry) {
  const relative = role.rulebook || 'specialists/' + role.key + '/rules.md';
  const lines = (await readFile(path.join(root, relative), 'utf8')).split(/\r?\n/);
  let count = 0;
  let section = '';
  for (const line of lines) {
    if (line.startsWith('## ')) section = line.slice(3).trim();
    const entry = /^(\d+)\. (.+)$/.exec(line);
    if (!entry) continue;
    const id = Number(entry[1]);
    // Older editions put the scenario in bold on each line. It is not part of the assertion.
    const action = entry[2].replace(/^\*\*[^*]+\*\*\s*(?:[—–:]\s*)?/u, '').trim();
    const key = normalize(action);
    if (!section || !key) errors.push('Missing scope or assertion at ID ' + id);
    if (id !== expected) errors.push('Expected ID ' + expected + ', found ' + id);
    if (actions.has(key)) errors.push('Repeated assertion at IDs ' + actions.get(key) + ' and ' + id);
    else actions.set(key,id);
    count++;
    expected++;
  }
  if (count !== 100) errors.push(role.key + ' has ' + count + ' assertions');
}
if (errors.length) {
  console.error(errors.slice(0,20).join('\n'));
  console.error(errors.length + ' corpus errors');
  process.exitCode = 1;
} else {
  console.log('PASS: ' + actions.size + ' distinct normalized assertions across ' + registry.length + ' rulebooks. IDs, scenario headings and bold labels are excluded from uniqueness.');
}
