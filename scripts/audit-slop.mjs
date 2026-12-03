#!/usr/bin/env node
import { readdir, readFile, stat } from 'node:fs/promises';
import { extname, relative, resolve } from 'node:path';

const extensions = new Set(['.css', '.scss', '.sass', '.less', '.html', '.htm', '.js', '.jsx', '.mjs', '.ts', '.tsx', '.vue', '.svelte', '.astro']);
const skipped = new Set(['node_modules', 'dist', 'build', 'coverage', 'vendor']);
const forbidden = '(?:width|height|top|left|right|bottom|margin(?:-[\\w-]+)?|padding(?:-[\\w-]+)?|border-radius|box-shadow)';
const property = new RegExp('(?:^|[^\\w-])' + forbidden + '(?![\\w-])', 'i');
const declarations = new RegExp('(?:^|[;{}\\s])' + forbidden + '\\s*:', 'gi');
const motionUtility = /(?:^|[\s"'=:\x60])(?:[!]?(?:transition(?:-all|-transform|-opacity|-colors|-shadow|-filter|-\[[^\]\s]+\])?|animate-[\w-]+|animate-\[[^\]\s]+\]))!?(?=$|[\s"'\x60])/gm;
const reducedCss = /@media[^{;]*\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)[^{]*\{[^}]*\S/i;
const reducedJS = /\b(?:matchMedia\s*\(\s*['"]\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)['"]|useReducedMotion\s*\()/i;
const args = process.argv.slice(2);
const json = args.includes('--json');
const targets = args.filter(arg => arg !== '--json');

async function collect(path, files) {
  const info = await stat(path);
  if (!info.isDirectory()) {
    if (extensions.has(extname(path).toLowerCase())) files.add(path);
    return;
  }
  for (const entry of await readdir(path, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || skipped.has(entry.name) || entry.isSymbolicLink()) continue;
    await collect(resolve(path, entry.name), files);
  }
}

function blank(match) {
  return match.replace(/[^\n]/g, ' ');
}

function inspect(file, raw) {
  const source = raw.replace(/^\s*(?:const|let|var)\s+\w+\s*=\s*["']transition-all["']\s*;?\s*$/gm, blank).replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g, blank)
    .replace(/^[ \t]*\/\/[^\n]*/gm, blank);
  const findings = [];
  let firstMotion = null;
  let reduced = reducedCss.test(source) || reducedJS.test(source);
  if(/^\s*@media\s*\(\s*prefers-reduced-motion\s*:\s*no-preference\s*\)\s*\{\s*[^{}]+\{[^{}]*\}\s*\}\s*$/.test(source)) reduced=true;
  const cssTargets=[], reducedTargets=[];
  const mediaRanges=[];
  for(const m of source.matchAll(/@media\s*\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)\s*\{/gi)){
    let depth=1,end=m.index+m[0].length;
    while(depth && end<source.length){const c=source[end++];if(c==='{')depth++;if(c==='}')depth--;}
    mediaRanges.push([m.index,end]);
  }
  for(const block of source.matchAll(/([^{}<>]+)\{([^{}]*)\}/g)){
    const selector=block[1].trim(),value=block[2];
    if(!/^[.#][\w-]+(?:\s*,\s*[.#][\w-]+)*$/.test(selector))continue;
    const selectors=selector.split(',').map(s=>s.trim());
    if(mediaRanges.some(([a,b])=>block.index>=a&&block.index<b)){
      if(/(?:transition|animation)\s*:\s*none\b|(?:transition|animation)-duration\s*:\s*0(?:ms|s)\b/i.test(value))reducedTargets.push(...selectors);
    }else if(/(?:transition|animation)\s*:\s*(?!\s*none\b)[^;]+/i.test(value))cssTargets.push(...selectors);
  }
  const report = (index, rule, detail) => {
    findings.push({ file, line: source.slice(0, index).split('\n').length, rule, detail });
  };

  const declarationPattern = /(?:^|[;{}\s])(?:(?:-webkit-)?transition(?:-property)?|animation(?:-name)?)\s*:\s*([^;{}]+)/gi;
  for (const match of source.matchAll(declarationPattern)) {
    const value = match[1].trim();
    if (/^(?:none|initial|unset|revert(?:-layer)?)(?:\s*!important)?$/i.test(value)) continue;
    firstMotion ??= match.index;
    if (!/transition/i.test(match[0].slice(0, match[0].indexOf(':')))) continue;
    if (/\ball\b/i.test(value) || property.test(value)) {
      report(match.index, 'MOTION001', 'Transition targets all properties or a prohibited property.');
    } else if (/(?:^|,)\s*-?(?:\d*\.)?\d+m?s\b/i.test(value)) {
      report(match.index, 'MOTION001', 'Transition shorthand omits a property and defaults to all.');
    }
  }

  for (const match of source.matchAll(motionUtility)) {
    const utility = match[0].trim().replace(/!$/, '').replace(/^["'=:\x60!]+/, '');
    if (utility === 'animate-none') continue;
    firstMotion ??= match.index;
    if (/^(?:transition-all|transition-shadow)$/.test(utility) ||
        (utility.startsWith('transition-[') && property.test(utility.replace(/_/g, ' ')))) {
      report(match.index, 'MOTION002', 'Tailwind transition includes a prohibited property.');
    }
  }
  reduced ||= /\bmotion-reduce:(?:transition-none|animate-none|duration-0)\b/.test(source);
  reduced ||= firstMotion !== null && [...source.matchAll(motionUtility)].every(match =>
    source.slice(Math.max(0, match.index - 16), match.index + 1).endsWith('motion-safe:')
  ) && !declarationPattern.test(source) && [...source.matchAll(motionUtility)].length > 0;

  const keyframes = /@(?:-webkit-)?keyframes\s+[\w-]+\s*\{/gi;
  for (const match of source.matchAll(keyframes)) {
    firstMotion ??= match.index;
    const start = match.index + match[0].length;
    let depth = 1;
    let end = start;
    for (; end < source.length && depth > 0; end++) {
      if (source[end] === '{') depth++;
      if (source[end] === '}') depth--;
    }
    const block = source.slice(start, end);
    for (const declaration of block.matchAll(declarations)) {
      report(start + declaration.index, 'MOTION003', 'Keyframe animates a prohibited property.');
    }
  }

  const jsMotion = /\.\s*animate\s*\(|\b(?:whileHover|whileTap|whileDrag|exit)\s*=\s*\{/g;
  for (const m of source.matchAll(/\.animate\s*\(\s*(\[[^\]]*\]|\{[^}]*\})/g)) {
    if(new RegExp('(?:[,{]\\s*)[\\x22\\x27]?' + forbidden + '[\\x22\\x27]?\\s*:', 'i').test(m[1])) report(m.index,'MOTION003','WAAPI interpolates a prohibited property.');
  }
  for(const block of source.matchAll(/\{([^{}]*)\}/g)){
    if(/(?:^|;)\s*transition-duration\s*:\s*(?!0(?:ms|s)\s*[;}])[\d.]+m?s/i.test(block[1]) &&
      !/(?:^|;)\s*transition(?:-property)?\s*:/i.test(block[1]) && /(?:width|height|top|left)\s*:/.test(source)){
      report(block.index,'MOTION001','Duration with implicit property all: verify computed transition-property.');
    }
  }
  const jsMatch = jsMotion.exec(source);
  if (jsMatch) firstMotion ??= jsMatch.index;
  return { findings, file, firstMotion, reduced, cssTargets, reducedTargets, mediaRanges, line: firstMotion === null ? 0 : source.slice(0, firstMotion).split('\n').length };
}

async function main() {
  const paths = new Set();
  for (const target of targets.length ? targets : ['.']) await collect(resolve(target), paths);
  const scans = [];
  for (const path of [...paths].sort()) {
    scans.push(inspect(relative(process.cwd(), path), await readFile(path, 'utf8')));
  }
  const findings = scans.flatMap(scan => scan.findings);
  // A shared stylesheet or hook can supply the preference handling for the target.
  // Presence is only a static signal. Verify effective coverage in the browser.
  if (scans.some(scan=>scan.mediaRanges.length)) {
    const covered=new Set(scans.flatMap(scan=>scan.reducedTargets));
    for(const scan of scans) for(const selector of new Set(scan.cssTargets)){
      if(!covered.has(selector))findings.push({file:scan.file,line:scan.line,rule:'MOTION004',detail:'Verify effective reduced-motion coverage for '+selector+' (simple selector heuristic).'});
    }
  }
  if (!scans.some(scan => scan.reduced)) {
    for (const scan of scans.filter(scan => scan.firstMotion !== null)) {
      findings.push({ file: scan.file, line: scan.line, rule: 'MOTION004', detail: 'No reduced-motion handling detected in the scanned target.' });
    }
  }
  if (json) console.log(JSON.stringify({ files: paths.size, findings }, null, 2));
  else {
    for (const item of findings) console.log(item.file + ':' + item.line + ' ' + item.rule + ' ' + item.detail);
    console.log('Motion audit: ' + paths.size + ' file(s), ' + findings.length + ' finding(s).');
  }
  process.exitCode = findings.length ? 1 : 0;
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 2;
});
