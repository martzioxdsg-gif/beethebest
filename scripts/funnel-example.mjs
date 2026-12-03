#!/usr/bin/env node
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';

// This teaching fixture uses one first-entry journey per entity and a closed,
// indirect sequence. Its clock is hours from the start of the observation.
export function evaluate({stages, windowHours, asOfHour, events}) {
  if (!Array.isArray(stages) || stages.length < 2 || !stages.every(x => typeof x === 'string' && x.length) ||
      new Set(stages).size !== stages.length || !Number.isFinite(windowHours) || windowHours <= 0 ||
      !Number.isFinite(asOfHour) || !Array.isArray(events)) throw Error('Invalid teaching fixture');
  const ids = new Map();
  const groups = new Map();
  let duplicateEvents = 0;
  let notYetReceived = 0;
  for (const [id, entity, name, hour, sequence, receivedHour = hour] of events) {
    if (![id,entity,name].every(v => typeof v === 'string' && v.length) ||
        !Number.isFinite(hour) || !Number.isSafeInteger(sequence) ||
        !Number.isFinite(receivedHour) || receivedHour < hour) throw Error('Invalid event');
    if (hour > asOfHour) continue;
    if (receivedHour > asOfHour) {notYetReceived++; continue;}
    const signature = JSON.stringify([entity,name,hour,sequence]);
    if (ids.has(id)) {
      if (ids.get(id) !== signature) throw Error('Conflicting event ID: '+id);
      duplicateEvents++;
      continue;
    }
    ids.set(id,signature);
    if (!groups.has(entity)) groups.set(entity,[]);
    groups.get(entity).push({name,hour,sequence});
  }
  const counts = stages.map(() => 0);
  const durations = stages.map(() => []);
  let immature = 0;
  let noEntry = 0;
  for (const timeline of groups.values()) {
    timeline.sort((a,b) => a.hour-b.hour || a.sequence-b.sequence);
    if (timeline.some((e,i) => i>0 && e.hour===timeline[i-1].hour && e.sequence===timeline[i-1].sequence)) throw Error('Ambiguous event ordering');
    const start = timeline.findIndex(e => e.name === stages[0]);
    if (start < 0) {noEntry++; continue;}
    const deadline = timeline[start].hour + windowHours;
    if (deadline > asOfHour) {immature++; continue;}
    let stage = 0;
    let previousHour = timeline[start].hour;
    for (const event of timeline.slice(start)) {
      if (event.hour > deadline || stage === stages.length) break;
      if (event.name === stages[stage]) {
        if (stage > 0) durations[stage].push(event.hour - previousHour);
        counts[stage]++;
        stage++;
        previousHour = event.hour;
      }
    }
  }
  const ratio = (value,base) => base ? value/base : null;
  const median = values => {
    if (!values.length) return null;
    const sorted = [...values].sort((a,b) => a-b);
    const mid = Math.floor(sorted.length/2);
    return sorted.length % 2 ? sorted[mid] : (sorted[mid-1]+sorted[mid])/2;
  };
  return {duplicateEvents, notYetReceived, immature, noEntry, steps:stages.map((name,i) => ({
    name,count:counts[i],lostSincePrevious:i ? counts[i-1]-counts[i] : null,
    stalledAfter:i+1 < counts.length ? counts[i]-counts[i+1] : null,
    medianHoursSincePrevious:median(durations[i]),
    transitionRate:i ? ratio(counts[i],counts[i-1]) : null,cumulativeRate:ratio(counts[i],counts[0])
  }))};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const fixture = JSON.parse(await readFile(new URL('../examples/funnel-cohort.json',import.meta.url),'utf8'));
  const report = evaluate(fixture);
  assert.deepEqual(report.steps.map(s => s.count),[5,4,2]);
  assert.equal(report.steps[2].transitionRate,0.5);
  assert.equal(report.steps[2].cumulativeRate,0.4);
  assert.deepEqual(report.steps.map(s => s.medianHoursSincePrevious),[null,1,13]);
  assert.equal(report.steps[1].stalledAfter,2);
  assert.equal(report.notYetReceived,1);
  assert.deepEqual([report.duplicateEvents,report.immature,report.noEntry],[1,1,1]);
  assert.equal(evaluate({...fixture,events:[]}).steps[1].transitionRate,null);
  assert.throws(() => evaluate({...fixture,events:[...fixture.events,['a1','other','view',0,1]]}),/Conflicting/);
  assert.throws(() => evaluate({...fixture,events:[...fixture.events,['new','A','extra',0,1]]}),/Ambiguous/);
  console.log(JSON.stringify(report,null,2));
}
