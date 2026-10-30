'use strict';
// Local registration only. No online input can create or modify a command profile.
const fs=require('node:fs'),path=require('node:path');const {hash}=require('./board-core.cjs');
let registrationLock;
try{
  const [name,file]=process.argv.slice(2);if(!/^[a-z][a-z0-9-]{2,70}$/.test(name||''))throw Error('Use a unique lowercase profile name');
  const spec=JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));
  for(const field of ['title','owner','cwd','executable','acceptance'])if(typeof spec[field]!=='string'||!spec[field].trim())throw Error('Missing '+field);
  if(!path.isAbsolute(spec.cwd)||!fs.statSync(spec.cwd).isDirectory())throw Error('cwd must be an existing absolute directory');
  if(!path.isAbsolute(spec.executable)||!fs.statSync(spec.executable).isFile())throw Error('Executable must already exist');
  if(!Array.isArray(spec.args)||spec.args.some(a=>typeof a!=='string'))throw Error('args must be a string array');
  if(spec.args.some(a=>/dangerously-(skip-permissions|bypass-approvals)|--yolo|approval_policy|sandbox_mode|bypassPermissions/.test(a)))throw Error('Permission bypass options are not allowed in workflow profiles');
  if(!Number.isInteger(spec.timeoutSeconds)||spec.timeoutSeconds<1||spec.timeoutSeconds>7200)throw Error('timeoutSeconds must be 1..7200');
  const cwd=path.resolve(spec.cwd).toLowerCase();if(cwd.includes('faai-website-final'))throw Error('Final website is frozen');
  const registry='D:\\FA-ai-Labs\\operations\\execution-profiles.json';const lock=registry+'.lock';const fd=fs.openSync(lock,'wx');registrationLock=lock;fs.writeFileSync(fd,JSON.stringify({pid:process.pid,time:new Date().toISOString()}));fs.closeSync(fd);const profiles=JSON.parse(fs.readFileSync(registry,'utf8'));
  if(Object.hasOwn(profiles,name))throw Error('Profile already exists; use a new versioned name');profiles[name]=spec;
  const tmp=registry+'.'+process.pid+'.tmp';fs.writeFileSync(tmp,JSON.stringify(profiles,null,2));fs.renameSync(tmp,registry);
  console.log(JSON.stringify({profile:name,profileHash:hash(spec),title:spec.title,acceptance:spec.acceptance},null,2));
}catch(e){console.error(e.message);process.exitCode=1;}finally{if(registrationLock)fs.unlinkSync(registrationLock);}
