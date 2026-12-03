#!/usr/bin/env node
import { readFile, open } from 'node:fs/promises';
const help = 'node video-job.mjs <plan|submit> <shot.json> [receipt.jsonl]\nnode video-job.mjs status <kling-task-id>';
const klingBase = 'https://api-singapore.klingai.com';
async function kling(path, options = {}) {
  const token = process.env.KLING_API_KEY;
  if (!token) throw Error('KLING_API_KEY is required on the server.');
  const response = await fetch(klingBase + path, { ...options, redirect:'error', signal:AbortSignal.timeout(60000),
    headers:{ Authorization:'Bearer ' + token, 'Content-Type':'application/json' } });
  if (!response.ok) throw Error('Kling HTTP ' + response.status);
  const body = await response.json();
  if (body.code !== 0) throw Error('Kling returned code ' + body.code);
  return body.data;
}
async function run() {
  const [action, file, receipt] = process.argv.slice(2);
  if (action === 'status' && file) {
    const data = await kling('/tasks?task_ids=' + encodeURIComponent(file));
    console.log(JSON.stringify(data,null,2)); return;
  }
  if (!['plan','submit'].includes(action) || !file) throw Error(help);
  const shot = JSON.parse(await readFile(file,'utf8'));
  const {provider, image_url, prompt, duration, sound} = shot;
  if (!['kling','higgsfield'].includes(provider)) throw Error('Choose kling or higgsfield.');
  if (new URL(image_url).protocol !== 'https:') throw Error('Expected an HTTPS first-frame URL.');
  if (!Number.isInteger(duration) || duration < 3 || duration > 15) throw Error('Duration must be 3–15 whole seconds.');
  if (typeof prompt !== 'string' || !prompt.trim()) throw Error('A shot direction is required.');
  if (!['on','off'].includes(sound)) throw Error('Sound must be on or off.');
  const payload = provider === 'kling'
    ? {contents:[{type:'prompt',text:prompt},{type:'first_frame',url:image_url}],settings:{duration,audio:sound,multi_shot:false}}
    : {image_url,prompt,duration,sound,multi_shots:false};
  if (action === 'plan') { console.log(JSON.stringify({provider,payload},null,2)); return; }
  if (!receipt) throw Error('Supply a new receipt path for this shot. Check existing jobs before retrying.');
  let sdk;
  if (provider === 'higgsfield') {
    if (!process.env.HF_CREDENTIALS) throw Error('HF_CREDENTIALS is required on the server.');
    sdk = await import('@higgsfield/client/v2');
    sdk.config({credentials:process.env.HF_CREDENTIALS});
  } else if (!process.env.KLING_API_KEY) throw Error('KLING_API_KEY is required on the server.');
  const lock=await open(receipt,'wx');
  try {
    await lock.writeFile(JSON.stringify({provider,state:'submitting',created:new Date().toISOString()})+'\n');
    const data = provider === 'kling'
      ? await kling('/image-to-video/kling-3.0',{method:'POST',body:JSON.stringify(payload)})
      : await sdk.higgsfield.subscribe('kling-video/v3.0/std/image-to-video',{input:payload,withPolling:true});
    await lock.writeFile(JSON.stringify({provider,state:'provider-response',data})+'\n');
    console.log('Saved provider response to ' + receipt);
  } finally { await lock.close(); }
}
run().catch(error=>{console.error(error.message);process.exitCode=2;});
