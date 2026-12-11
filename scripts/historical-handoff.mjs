#!/usr/bin/env node
import { readFile } from 'node:fs/promises';

const [name, number, ...extra] = process.argv.slice(2);
try {
  if (!name || !/^[1-9]\d*$/.test(number ?? '') || extra.length) {
    throw new Error('Usage: node scripts/historical-handoff.mjs <legacy name or key> <legacy rule number>');
  }
  const map = JSON.parse(await readFile(new URL('../references/legacy-owners.json', import.meta.url), 'utf8'));
  const query = name.trim().toLowerCase();
  const entry = map.entries.find(row =>
    row.legacyKey === query || row.displayName.toLowerCase() === query
  );
  if (!entry) throw new Error('Unknown historical specialist.');
  const id = Number(number);
  if (id < entry.legacyRules[0] || id > entry.legacyRules[1]) {
    throw new Error('Rule number belongs outside this specialist’s historical range.');
  }
  const url = 'https://github.com/martzioxdsg-gif/beethebest/blob/' + map.sourceRevision + '/' + entry.rulebook;
  process.stdout.write([
    '# Historical handoff', '',
    'Original citation: ' + entry.displayName + ' (' + entry.legacyKey + '), rule ' + id + '.',
    'Source: [' + entry.rulebook + '](' + url + ')',
    'Approved successor for follow-up: ' + entry.successorKey + '.',
    'Use the installed team registry for live dispatch. Keep the original citation when exporting.', ''
  ].join('\n'));
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
}
