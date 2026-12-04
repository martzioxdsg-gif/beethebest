import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('./project-memory.mjs', import.meta.url));
const root = mkdtempSync(join(tmpdir(), 'beethebest-memory-test-'));
const alpha = join(root, 'alpha');
const beta = join(root, 'beta');
const shared = ['--store', join(root, 'studio'), '--shared'];

function run(cwd, args, expectFailure = false) {
  const result = spawnSync(process.execPath, [cli, ...args], {cwd, encoding: 'utf8'});
  assert.ifError(result.error);
  if (expectFailure) {
    assert.ok(Number.isInteger(result.status) && result.status !== 0, 'Expected rejection: ' + args.join(' '));
    return;
  }
  assert.equal(result.status, 0, result.stderr);
  return JSON.parse(result.stdout);
}

const example = {
  lesson: 'Compare the last included seat and the first excess seat in a renewal quote.',
  when: 'The proposed package charges per additional seat.',
  evidence: 'Synthetic fixture Q-2: ten seats cost 20 and eleven cost 22.',
  verifiedOn: '2025-08-03',
  roles: ['taler', 'sigma'],
  tags: ['billing', 'quote']
};
function add(project, lesson, store = [], expectFailure = false) {
  const file = join(alpha, 'input.json');
  writeFileSync(file, JSON.stringify(lesson));
  return run(alpha, ['add', '--project', project, '--file', file, ...store], expectFailure);
}
const find = (cwd, project, options = []) => run(cwd, ['find', '--project', project, ...options]);

try {
  mkdirSync(alpha);
  mkdirSync(beta);
  const privateLesson = add('alpha', example);
  assert.ok(privateLesson.id);
  assert.equal(add('alpha', example).id, privateLesson.id);
  assert.equal(find(alpha, 'alpha').length, 1);
  assert.deepEqual(find(beta, 'alpha'), []);
  assert.deepEqual(find(alpha, 'beta'), []);

  add('alpha', example, shared, true);
  add('alpha', {...example, shareApproved: true}, ['--shared'], true);
  const approved = add('alpha', {...example, shareApproved: true}, shared);
  const match = find(beta, 'beta', [...shared, '--role', 'sigma', '--tag', 'billing']);
  assert.equal(match.length, 1);
  assert.equal(match[0].id, approved.id);
  assert.equal(match[0].evidence, example.evidence);
  assert.equal(match[0].verifiedOn, example.verifiedOn);
  assert.ok(Object.values(match[0]).includes('alpha'), 'Result must identify its source project.');
  assert.deepEqual(find(beta, 'beta', [...shared, '--role', 'sigma', '--tag', 'typography']), []);
  assert.deepEqual(find(beta, 'beta', [...shared, '--role', 'atlas', '--tag', 'billing']), []);
  assert.deepEqual(find(alpha, 'beta', ['--store', shared[1]]), []);
  const privateInStudio = add('alpha', {...example, lesson: 'This client-specific exception belongs only to Alpha.'}, ['--store', shared[1]]);
  assert.ok(find(beta, 'beta', shared).every(item => item.id !== privateInStudio.id));
  for (let i = 0; i < 4; i++) {
    add('alpha', {...example, lesson: 'Check the seat count for fixture ' + i + '.', shareApproved: true}, shared);
  }
  assert.equal(find(beta, 'beta', shared).length, 3);
  assert.equal(find(beta, 'beta', [...shared, '--limit', '1']).length, 1);
  run(beta, ['find', '--project', 'beta', ...shared, '--limit', '11'], true);

  const retire = ['retire', '--id', approved.id, ...shared];
  run(beta, [...retire, '--project', 'beta'], true);
  run(alpha, [...retire, '--project', 'alpha']);
  assert.ok(find(beta, 'beta', [...shared, '--limit', '10']).every(item => item.id !== approved.id));
  assert.equal(find(alpha, 'alpha')[0].id, privateLesson.id);
  run(alpha, ['retire', '--project', 'alpha', '--id', '../alpha'], true);
  add('../beta', example, [], true);
  add('alpha', {...example, evidence: ''}, [], true);
  console.log('PASS project memory: isolation, sharing approval, provenance, role/tag matching, bounded results, deduplication, retirement and invalid input.');
} finally {
  rmSync(root, {recursive: true, force: true});
}
