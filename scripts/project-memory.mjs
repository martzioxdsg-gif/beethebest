#!/usr/bin/env node
import { createHash, randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';

const slugPattern = /^[a-z0-9][a-z0-9-]{0,62}$/;
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-8[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const fields = ['lesson', 'when', 'evidence', 'verifiedOn', 'roles', 'tags', 'shareApproved'];
const commands = {
  add: ['project', 'store', 'shared', 'file'],
  find: ['project', 'store', 'shared', 'role', 'tag', 'limit'],
  retire: ['project', 'store', 'shared', 'id']
};

function slug(value, key) {
  if (typeof value !== 'string' || !slugPattern.test(value)) throw Error('Invalid ' + key + ' slug');
  return value;
}

function labels(values, key) {
  if (!Array.isArray(values) || !values.length || values.length > 16) throw Error('Supply 1 to 16 ' + key);
  return [...new Set(values.map(value => slug(value, key)))].sort();
}

function statement(value, key, max) {
  if (typeof value !== 'string' || !value.trim() || value.length > max || /[\u0000-\u001f\u007f]/u.test(value)) {
    throw Error('Supply one short line for ' + key);
  }
  return value.trim();
}

function normalized(input, shared) {
  if (!input || Array.isArray(input) || typeof input !== 'object' ||
      Object.keys(input).some(key => !fields.includes(key))) throw Error('Unknown lesson fields or invalid record');
  if (shared && input.shareApproved !== true) throw Error('Shared lessons require explicit shareApproved: true');
  if (!shared && input.shareApproved !== undefined && input.shareApproved !== false) throw Error('Private lessons cannot carry sharing approval');
  const date = input.verifiedOn;
  const millis = Date.parse(date + 'T00:00:00.000Z');
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(millis) ||
      new Date(millis).toISOString().slice(0, 10) !== date || millis > Date.now()) throw Error('Invalid verification date');
  return {
    lesson: statement(input.lesson, 'lesson', 600),
    when: statement(input.when, 'when', 360),
    evidence: statement(input.evidence, 'evidence', 500),
    verifiedOn: date,
    roles: labels(input.roles, 'roles'),
    tags: labels(input.tags, 'tags'),
    shareApproved: shared
  };
}

function identity(record) {
  const bytes = createHash('sha256').update(JSON.stringify(record)).digest();
  bytes[6] = (bytes[6] & 15) | 128;
  bytes[8] = (bytes[8] & 63) | 128;
  const hex = bytes.toString('hex');
  return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20, 32)].join('-');
}

function readJSON(file) {
  const stat = fs.lstatSync(file);
  if (!stat.isFile() || stat.size > 16384) throw Error('Expected a regular lesson JSON file under 16 KiB');
  return JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
}

function loadRecord(directory, id, scope, project) {
  const row = readJSON(path.join(directory, id + '.json'));
  const raw = Object.fromEntries(fields.filter(key => Object.hasOwn(row, key)).map(key => [key, row[key]]));
  const origin = slug(row.project, 'stored project');
  const record = { project: origin, scope, ...normalized(raw, scope === 'shared') };
  if (row.id !== id || identity(record) !== id || row.scope !== scope || (scope === 'project' && origin !== project)) {
    throw Error('Stored lesson failed identity or scope verification: ' + id);
  }
  return { id, ...record };
}

function add(directory, file, project, scope) {
  if (!file) throw Error('Supply --file with a curated lesson JSON');
  const record = { project, scope, ...normalized(readJSON(file), scope === 'shared') };
  const id = identity(record);
  const row = { id, ...record };
  fs.mkdirSync(directory, { recursive: true, mode: 0o700 });
  const destination = path.join(directory, id + '.json');
  const temporary = path.join(directory, '.' + randomUUID() + '.tmp');
  fs.writeFileSync(temporary, JSON.stringify(row) + '\n', { flag: 'wx', mode: 0o600 });
  try {
    // Publish a complete, immutable record without replacing a concurrent writer's entry.
    try { fs.linkSync(temporary, destination); }
    catch (error) {
      if (error.code !== 'EEXIST') throw error;
      loadRecord(directory, id, scope, project);
    }
  } finally { fs.unlinkSync(temporary); }
  if (fs.existsSync(path.join(directory, id + '.retired'))) throw Error('Lesson retired; supply revised evidence before adding a replacement');
  return row;
}

function find(directory, options, scope) {
  const { role, tag, project } = options;
  if (role !== undefined) slug(role, 'role');
  if (tag !== undefined) slug(tag, 'tag');
  const limit = options.limit ?? '3';
  if (!/^(?:[1-9]|10)$/.test(limit)) throw Error('--limit must be 1 through 10');
  let names;
  try { names = fs.readdirSync(directory); }
  catch (error) { if (error.code === 'ENOENT') return []; throw error; }
  const matches = [];
  for (const name of names) {
    const id = name.slice(0, -5);
    if (!name.endsWith('.json') || !uuidPattern.test(id) || fs.existsSync(path.join(directory, id + '.retired'))) continue;
    const row = loadRecord(directory, id, scope, project);
    if ((!role || row.roles.includes(role)) && (!tag || row.tags.includes(tag))) matches.push(row);
  }
  return matches.sort((a, b) => b.verifiedOn.localeCompare(a.verifiedOn) || a.id.localeCompare(b.id)).slice(0, Number(limit));
}

function retire(directory, id, scope, project) {
  if (!uuidPattern.test(id)) throw Error('Invalid --id');
  const row = loadRecord(directory, id, scope, project);
  if (row.project !== project) throw Error('Retire from the originating project');
  const marker = path.join(directory, id + '.retired');
  try { fs.closeSync(fs.openSync(marker, 'wx', 0o600)); }
  catch (error) { if (error.code !== 'EEXIST') throw error; }
  return { id, project, scope, retired: true };
}

try {
  const [command, ...args] = process.argv.slice(2);
  if (!Object.hasOwn(commands, command)) throw Error('Use add, find or retire');
  const options = Object.fromEntries(commands[command].map(key => [key, { type: key === 'shared' ? 'boolean' : 'string' }]));
  const { values } = parseArgs({ args, options });
  const project = slug(values.project, 'project');
  if (values.shared && !values.store?.trim()) throw Error('--shared requires an explicit --store directory');
  if (values.store !== undefined && !values.store.trim()) throw Error('Invalid --store');
  const directory = path.resolve(values.store ?? '.beethebest/memory', values.shared ? 'shared' : 'project-' + project);
  const scope = values.shared ? 'shared' : 'project';
  const operations = {
    add: () => add(directory, values.file, project, scope),
    find: () => find(directory, values, scope),
    retire: () => retire(directory, values.id, scope, project)
  };
  console.log(JSON.stringify(operations[command](), null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
