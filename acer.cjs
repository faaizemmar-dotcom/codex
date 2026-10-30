'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const {hash}=require('./board-core.cjs'),online=require('./board.cjs');
function dispatchCore(taskId,spec,d){
  const digest=hash(spec),claim=d.claim(digest),task=d.getTask();
  if(!task?.attempt||task.attempt.token!==claim.token)throw Error('Claim superseded; never execute an old attempt');
  if(task.attempt.commandHash!==digest)throw Error('Command digest changed');
  const existing=d.jobs().filter(j=>j.boardTaskId===taskId&&j.boardAttemptToken===claim.token);
  if(existing.length>1)throw Error('Duplicate queue receipts found; reconcile manually');
  if(existing.length){
    if(['claimed','running'].includes(task.state)&&Date.parse(task.attempt.expiresAt)>Date.now())d.start(existing[0].id,claim.token);
    return {taskId,jobId:existing[0].id,token:claim.token,reused:true,status:existing[0].status};
  }
  if(!['claimed','running'].includes(task.state))throw Error('Attempt not executable');
  if(Date.parse(task.attempt.expiresAt)<=Date.now())throw Error('Expired attempt; inspect execution before recovery');
  if(task.attempt.receipt)throw Error('Recorded job receipt missing locally; do not repeat uncertain execution');
  const id=d.add({...spec,boardTaskId:taskId,boardAttemptToken:claim.token,boardCommandHash:digest});
  d.start(id,claim.token);return {taskId,jobId:id,token:claim.token,reused:false};
}
function main(){
  const [cmd,taskId,arg,opId,actor='ChatGPT']=process.argv.slice(2);
  const root='D:\\FA-ai-Labs\\operations',queue=path.join(root,'queue.cjs'),tools=JSON.parse(fs.readFileSync(path.join(root,'tools.json'),'utf8'));
  const jobs=()=>fs.readdirSync(path.join(root,'jobs')).filter(n=>n.endsWith('.json')).map(n=>JSON.parse(fs.readFileSync(path.join(root,'jobs',n),'utf8')));
  const run=(args)=>{const r=cp.spawnSync(tools.node,[queue,...args],{encoding:'utf8',windowsHide:true,shell:false,timeout:30000});if(r.error||r.status!==0)throw Error(r.error?.message||r.stderr);return r.stdout.trim();};
  const getTask=()=>online.read().board.tasks.find(t=>t.id===taskId);
  if(cmd==='dispatch'){
    if(!opId)throw Error('A stable dispatch operation ID is required');
    const pulse=JSON.parse(fs.readFileSync(path.join(root,'heartbeat.json'),'utf8'));
    if(Date.now()-Date.parse(pulse.time)>15000||!['idle','running'].includes(pulse.state))throw Error('Local worker is not fresh; inspect it before dispatch');
    process.kill(pulse.pid,0);
    const spec=JSON.parse(fs.readFileSync(arg,'utf8').replace(/^\uFEFF/,''));
    const lock=path.join(root,'board-dispatch.lock');let fd;
    try{fd=fs.openSync(lock,'wx');}catch{throw Error('Another dispatcher or stale dispatch lock exists; inspect before recovery');}
    fs.writeFileSync(fd,JSON.stringify({pid:process.pid,time:new Date().toISOString(),taskId,opId}));fs.closeSync(fd);
    try{
      const result=dispatchCore(taskId,spec,{getTask,jobs,claim:commandHash=>online.transact({opId:opId+':claim',actor,type:'claim',taskId,executor:'acer',commandHash}),
        add:job=>{const file=path.join(root,'board-job-'+job.boardAttemptToken+'.json');fs.writeFileSync(file,JSON.stringify(job,null,2));return run(['add',file]);},
        start:(receipt,token)=>online.transact({opId:opId+':start',actor,type:'start',taskId,token,receipt})});console.log(JSON.stringify(result,null,2));
    }finally{fs.unlinkSync(lock);}
  }else if(cmd==='reconcile'){
    const task=getTask();if(!task?.attempt)throw Error('No attempt');const matches=jobs().filter(j=>j.boardTaskId===taskId&&j.boardAttemptToken===task.attempt.token);if(matches.length!==1)throw Error('Missing or duplicate receipt: inspect before recovery');const j=matches[0];
    if(j.boardCommandHash!==task.attempt.commandHash)throw Error('Queue receipt command digest mismatch');
    if(!task.attempt.receipt)online.transact({opId:`receipt:${task.attempt.token}:${j.id}`,actor:'Acer reconciler',type:'receipt',taskId,token:task.attempt.token,receipt:j.id,evidence:'Matched queue attempt token and exact command digest'});
    if(['queued','running'].includes(j.status)){
      if(j.status==='running')online.transact({opId:`pulse:${task.attempt.token}:${j.id}:${Math.floor(Date.now()/60000)}`,actor:'Acer reconciler',type:'heartbeat',taskId,token:task.attempt.token});
      console.log(JSON.stringify({taskId,jobId:j.id,queueState:j.status}));return;
    }
    if(['claimed','running'].includes(task.state))online.transact({opId:`finish:${task.attempt.token}:${j.id}`,actor:'Acer reconciler',type:'finish',taskId,token:task.attempt.token,outcome:['needs_review','done'].includes(j.status)?'needs_review':j.status==='interrupted'?'interrupted':'failed',evidence:`Queue job ${j.id}; state ${j.status}; exit ${j.exitCode}; log ${path.join(root,'jobs',j.id+'.log')}`});
    console.log(JSON.stringify({taskId,jobId:j.id,queueState:j.status,boardState:getTask().state}));
  }else if(cmd==='review'){
    const task=getTask();const evidence=arg;if(!evidence?.trim())throw Error('Review evidence required');if(!task?.attempt)throw Error('No attempt');const matches=jobs().filter(j=>j.boardTaskId===taskId&&j.boardAttemptToken===task.attempt.token);if(matches.length!==1)throw Error('Missing or duplicate receipt');const j=matches[0];if(!['needs_review','done'].includes(j.status))throw Error('Queue result does not qualify for passed review');
    if(j.status==='needs_review')run(['review',j.id,'passed',evidence]);
    console.log(JSON.stringify(online.transact({opId:`review:${j.id}`,actor:actor||'ChatGPT',type:'review',taskId,passed:true,evidence}),null,2));
  }else throw Error('Usage: node acer.cjs dispatch TASK SPEC.json OP-ID [ACTOR] | reconcile TASK | review TASK "EVIDENCE"');
}
if(require.main===module){try{main();}catch(e){console.error(e.message);process.exitCode=1;}}
module.exports={dispatchCore};
