'use strict';
// Only explicitly requested, locally registered profiles reach the existing queue.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const online=require('./board.cjs');
const {hash}=require('./board-core.cjs');
const ROOT='D:\\FA-ai-Labs\\operations';
function eligible(tasks,profiles){return tasks.filter(t=>t.state==='ready'&&t.executionRequest&&Object.hasOwn(profiles,t.executionRequest.profile)&&hash(profiles[t.executionRequest.profile])===t.executionRequest.profileHash);}
function run(args){const r=cp.spawnSync(process.execPath,[path.join(__dirname,'acer.cjs'),...args],{encoding:'utf8',windowsHide:true,shell:false,timeout:120000,maxBuffer:1024*1024});if(r.error||r.status!==0)throw Error(r.error?.message||r.stderr);return r.stdout.trim();}
function tick(){
  const snapshot=online.read().board;
  const profiles=JSON.parse(fs.readFileSync(path.join(ROOT,'execution-profiles.json'),'utf8'));
  let reconciled=[];
  const pulse=JSON.parse(fs.readFileSync(path.join(ROOT,'heartbeat.json'),'utf8'));
  if(Date.now()-Date.parse(pulse.time)>15000||!['idle','running'].includes(pulse.state))throw Error('Queue worker heartbeat stale; inspect existing worker before resuming bridge');
  process.kill(pulse.pid,0);
  for(const t of snapshot.tasks.filter(t=>t.executionRequest&&t.attempt?.executor==='acer'&&['claimed','running'].includes(t.state))){
    const jobs=fs.readdirSync(path.join(ROOT,'jobs')).filter(n=>n.endsWith('.json')).map(n=>JSON.parse(fs.readFileSync(path.join(ROOT,'jobs',n),'utf8')));
    if(jobs.some(j=>j.boardAttemptToken===t.attempt.token))reconciled.push(run(['reconcile',t.id]));
    else throw Error(`Task ${t.id} has a claim without a local receipt; inspect before resuming (no automatic replay)`);
  }
  const jobs=fs.readdirSync(path.join(ROOT,'jobs')).filter(n=>n.endsWith('.json')).map(n=>JSON.parse(fs.readFileSync(path.join(ROOT,'jobs',n),'utf8')));
  if(jobs.some(j=>['queued','running'].includes(j.status)))return {state:'busy',reconciled};
  const task=eligible(snapshot.tasks,profiles)[0];if(!task)return {state:'idle',reconciled,unregistered:snapshot.tasks.filter(t=>t.state==='ready'&&t.executionRequest&&!Object.hasOwn(profiles,t.executionRequest.profile)).map(t=>t.id)};
  const profile=profiles[task.executionRequest.profile];
  const file=path.join(ROOT,'profile-submission-'+require('node:crypto').randomUUID()+'.json');fs.writeFileSync(file,JSON.stringify(profile,null,2));
  return {state:'submitted',receipt:run(['dispatch',task.id,file,'bridge:'+task.executionRequest.requestId,'Acer bridge']),reconciled};
}
async function main(){
  if(process.argv[2]==='once'){console.log(JSON.stringify(tick(),null,2));return;}
  if(process.argv[2]!=='serve')throw Error('Usage: node bridge.cjs once | serve');
  const lock=path.join(ROOT,'board-bridge.lock'),pulseFile=path.join(ROOT,'board-bridge-heartbeat.json');
  const fd=fs.openSync(lock,'wx');fs.writeFileSync(fd,JSON.stringify({pid:process.pid,started:new Date().toISOString()}));fs.closeSync(fd);
  let failures=0,stopping=false;process.on('SIGINT',()=>stopping=true);process.on('SIGTERM',()=>stopping=true);
  try{while(!stopping){try{const r=tick();failures=0;fs.writeFileSync(pulseFile,JSON.stringify({pid:process.pid,time:new Date().toISOString(),...r},null,2));if(r.state==='submitted')console.log(JSON.stringify(r));}catch(e){failures++;fs.writeFileSync(pulseFile,JSON.stringify({pid:process.pid,time:new Date().toISOString(),state:failures>=3?'blocked':'error',failures,error:e.message},null,2));console.error(e.message);if(failures>=3)break;}if(!stopping)await new Promise(r=>setTimeout(r,30000));}}
  finally{fs.unlinkSync(lock);}
}
if(require.main===module)main().catch(e=>{console.error(e.message);process.exitCode=1;});
module.exports={eligible};
