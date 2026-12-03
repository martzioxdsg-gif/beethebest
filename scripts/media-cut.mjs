#!/usr/bin/env node
import {spawnSync} from 'node:child_process';
const [mode,jobFile]=process.argv.slice(2);
import {readFileSync,existsSync} from 'node:fs';
import {resolve,extname} from 'node:path';
try {
  if(!['plan','render'].includes(mode)||!jobFile)throw Error('Use node media-cut.mjs <plan|render> <job.json>.');
  const j=JSON.parse(readFileSync(jobFile,'utf8'));
  if(!j.input||!j.output||resolve(j.input)===resolve(j.output))throw Error('Separate input and output files are required.');
  const still=['.png','.jpg','.jpeg','.webp'].includes(extname(j.output).toLowerCase());
  if(!still&&extname(j.output).toLowerCase()!=='.mp4')throw Error('Use PNG, JPEG, WebP or MP4 output.');
  const args=['-nostdin','-hide_banner','-n','-i',j.input];
  if(j.start!==undefined || j.end!==undefined){
    if(!Number.isFinite(j.start)||!Number.isFinite(j.end)||j.start<0||j.end<=j.start)throw Error('Require 0 <= start < end, in seconds.');
    args.push('-ss',String(j.start),'-t',String(j.end-j.start));
  }
  if(j.crop){
    const {w,h,x,y}=j.crop;
    if(![w,h,x,y].every(Number.isInteger)||w<=0||h<=0||x<0||y<0)throw Error('Invalid crop rectangle.');
    if(!still&&(w%2||h%2))throw Error('Use even output dimensions for yuv420p.');
    args.push('-vf','crop='+[w,h,x,y].join(':'));
  }
  if(still)args.push('-frames:v','1');
  else args.push('-map','0:v:0','-map','0:a:0?','-c:v','libx264','-pix_fmt','yuv420p','-c:a','aac','-movflags','+faststart');
  args.push(j.output);
  if(mode==='plan')console.log(JSON.stringify({command:'ffmpeg',args},null,2));
  else {
    if(!existsSync(j.input))throw Error('Input file is missing.');
    const result=spawnSync('ffmpeg',args,{stdio:'inherit',shell:false});
    if(result.error)throw result.error;
    process.exitCode=result.status??1;
  }
} catch(e){console.error(e.message);process.exitCode=2;}
