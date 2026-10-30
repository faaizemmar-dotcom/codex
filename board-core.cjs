'use strict';
const crypto=require('node:crypto');
const hash=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
function required(x,name){if(typeof x!=='string'||!x.trim())throw Error(`${name} required`);return x;}
function apply(board,op,now=new Date()){
  required(op.opId,'opId');required(op.actor,'actor');
  const digest=hash(op),previous=board.operations[op.opId];
  if(previous){if(previous.digest!==digest)throw Error('Operation ID reused with different payload');return previous.result;}
  const draft=structuredClone(board),time=now.toISOString();
  let task=draft.tasks.find(t=>t.id===op.taskId),result={taskId:op.taskId};
  if(op.type==='intake'){
    if(!/^[A-Z][A-Z0-9]*-[A-Za-z0-9-]+$/.test(op.taskId))throw Error('Invalid stable task ID');
    if(task)throw Error('Task ID exists; link the revision instead of duplicating it');
    task={id:op.taskId,title:required(op.title,'title'),source:required(op.source,'source'),owner:op.owner||'ChatGPT',workKind:op.workKind||'technical',state:'captured',nextAction:'Triage',acceptance:'',checkpoint:op.checkpoint||'Next coordinator review',revision:0,history:[]};draft.tasks.push(task);
  }else{
    if(!task)throw Error('Unknown task');
    const state=(...allowed)=>{if(!allowed.includes(task.state))throw Error(`Invalid state ${task.state}; expected ${allowed.join('/')}`);};
    const token=(active=false)=>{if(!task.attempt||task.attempt.token!==op.token)throw Error('Invalid attempt token');if(active&&Date.parse(task.attempt.expiresAt)<=now.getTime())throw Error('Attempt expired; reconcile previous execution before recovery');};
    switch(op.type){
      case 'ready':
        state('captured','blocked','failed','interrupted','paused');
        if(task.attempt&&!task.attempt.reconciled)throw Error('Previous attempt must be reconciled');
        if(op.workKind)task.workKind=op.workKind;
        if(!['technical','visual','approved-design'].includes(task.workKind))throw Error('Classify workKind before making imported work ready');
        if(task.workKind==='approved-design')task.designApproval=required(op.designApproval||task.designApproval,'Grok designApproval');
        if(task.executionRequest){(task.previousRequests??=[]).push(task.executionRequest);delete task.executionRequest;}
        task.acceptance=required(op.acceptance,'acceptance');task.nextAction=required(op.nextAction,'nextAction');task.authorization=required(op.authorization,'authorization');task.owner=op.owner||task.owner;task.state='ready';break;
      case 'request_execution':
        state('ready');if(task.executionRequest)throw Error('Execution request already exists');
        if(!/^[a-f0-9]{64}$/.test(op.profileHash||''))throw Error('Exact registered profileHash required');
        task.executionRequest={profile:required(op.profile,'profile'),profileHash:op.profileHash,requestId:op.opId,requestedBy:op.actor,authorization:required(op.authorization,'authorization'),time};break;
      case 'claim':
        state('ready');if(!['acer','cloud','grok'].includes(op.executor))throw Error('Unknown executor');
        if(task.workKind==='visual'&&op.executor!=='grok')throw Error('Visual decisions belong to Grok');
        if(task.attempt)(task.previousAttempts??=[]).push(structuredClone(task.attempt));
        task.attempt={token:crypto.randomUUID(),executor:op.executor,owner:op.actor,commandHash:op.commandHash||null,claimedAt:time,heartbeatAt:time,expiresAt:new Date(now.getTime()+30*60000).toISOString(),receipt:null};task.state='claimed';result.token=task.attempt.token;break;
      case 'start':
        state('claimed','running');token(true);required(op.receipt,'receipt');if(task.attempt.receipt&&task.attempt.receipt!==op.receipt)throw Error('Attempt already has a different execution receipt');task.attempt.receipt=op.receipt;task.state='running';break;
      case 'heartbeat':
        state('claimed','running');token(true);task.attempt.heartbeatAt=time;task.attempt.expiresAt=new Date(now.getTime()+30*60000).toISOString();break;
      case 'receipt':
        token();required(op.receipt,'receipt');required(op.evidence,'evidence');if(task.attempt.receipt&&task.attempt.receipt!==op.receipt)throw Error('Attempt already has a different execution receipt');task.attempt.receipt=op.receipt;break;
      case 'finish':
        state('claimed','running');token();if(!['needs_review','failed','interrupted'].includes(op.outcome))throw Error('Invalid outcome');task.evidence=required(op.evidence,'evidence');task.state=op.outcome;task.attempt.finishedAt=time;break;
      case 'submit_evidence':
        state('captured','ready','blocked');task.evidence=required(op.evidence,'evidence');task.state='needs_review';break;
      case 'review':
        state('needs_review');task.evidence=required(op.evidence,'evidence');if(typeof op.passed!=='boolean')throw Error('passed must be boolean');task.review={by:op.actor,passed:op.passed,evidence:op.evidence,time};task.state=op.passed?'done':'failed';break;
      case 'recover':
        state('claimed','running','failed','interrupted');if(op.previousStopped!==true)throw Error('Previous execution must be confirmed stopped');required(op.evidence,'evidence');if(task.attempt)task.attempt.reconciled={by:op.actor,evidence:op.evidence,time};task.state='interrupted';task.evidence=op.evidence;break;
      case 'block':state('captured','ready','blocked');task.state='blocked';task.nextAction=required(op.nextAction,'nextAction');task.evidence=required(op.evidence,'evidence');break;
      case 'note':task.nextAction=op.nextAction||task.nextAction;task.checkpoint=op.checkpoint||task.checkpoint;required(op.evidence,'evidence');break;
      default:throw Error('Unknown operation');
    }
  }
  task.revision++;task.updatedAt=time;task.history.push({opId:op.opId,type:op.type,actor:op.actor,time,state:task.state,evidence:op.evidence||null});
  result.state=task.state;result.revision=task.revision;draft.updatedAt=time;draft.operations[op.opId]={digest,result};draft.events.push({opId:op.opId,taskId:task.id,type:op.type,time,actor:op.actor});
  Object.assign(board,draft);return result;
}
const START='<!-- FAAI-STATE-BEGIN -->',END='<!-- FAAI-STATE-END -->';
function render(board){
  const clean=s=>String(s??'').replace(/\|/g,'&#124;').replace(/</g,'&lt;').replace(/[\r\n]/g,' ');
  let out='# FAAI Labs — Shared Task Board\n\nChatGPT heads coordination · Alfred coordinates operations · Grok owns design · Codex / Claude Code execute technical work.\n\nThis file is the authoritative online record. Use board.cjs for updates; local copies are snapshots. Imported statuses remain reports until independently verified.\n\n';
  out+=`Updated: ${board.updatedAt||'initial import'} · ${board.tasks.length} tracked commitments\n\n`;
  for(const group of [['Needs attention',['blocked','failed','interrupted']],['Ready and in progress',['ready','claimed','running','needs_review']],['Captured for triage',['captured']],['Paused or closed',['paused','cancelled','superseded','done']]]){
    const rows=board.tasks.filter(t=>group[1].includes(t.state));if(!rows.length)continue;
    out+=`## ${group[0]}\n\n| ID | Work | State | Owner | Next action | Checkpoint |\n|---|---|---|---|---|---|\n`;
    for(const t of rows)out+=`| ${clean(t.id)} | ${clean(t.title)} | ${clean(t.state)} | ${clean(t.owner)} | ${clean(t.nextAction)} | ${clean(t.checkpoint)} |\n`;
    out+='\n';
  }
  out+='## Source coverage\n\n100 imported commitments plus AUD-01–06. Older transcripts, team rooms and current routine states are still incomplete. See evidence/PLAN-INVENTORY-REVIEW.md. Never reactivate a stopped campaign because it appears here.\n\n<details><summary>Structured record and complete transition history</summary>\n\n'+START+'\n```json\n'+JSON.stringify(board,null,2)+'\n```\n'+END+'\n\n</details>\n';return out;
}
function parse(text){const a=text.indexOf(START),b=text.indexOf(END);if(a<0||b<a)throw Error('Canonical board record missing');return JSON.parse(text.slice(a+START.length,b).replace(/^\s*```json\s*/,'').replace(/\s*```\s*$/,''));}
module.exports={apply,render,parse,hash};
