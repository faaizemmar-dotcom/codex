const fs=require('node:fs'),path=require('node:path');
const {render,parse}=require('./board-core.cjs');
const root=__dirname,file=path.join(root,'BOARD.md');
if(fs.existsSync(file)&&(!process.argv.includes('--refresh-import')||parse(fs.readFileSync(file,'utf8')).events.length))throw Error('Refusing to overwrite an existing board with activity');
const raw=fs.readFileSync(path.join(root,'evidence','plans-inventory-grok-v2.md'),'utf8');
let headers=[],tasks=[];
for(const line of raw.split(/\r?\n/)){
  if(/^\| ID \|/.test(line)){headers=line.split('|').slice(1,-1).map(s=>s.trim());continue;}
  const match=line.match(/^\| ([A-Z]+-\d+)/);if(!match)continue;
  const cells=line.split('|').slice(1,-1).map(s=>s.trim()),record=Object.fromEntries(headers.map((k,i)=>[k,cells[i]||'']));
  const status=record.Status||record['Status (enabled now)']||'unknown',s=status.toLowerCase();
  const state=s.includes('superseded')?'superseded':s.includes('cancelled')?'cancelled':s.startsWith('paused')?'paused':s.startsWith('done')?'done':s.startsWith('blocked')?'blocked':'captured';
  tasks.push({id:match[1],title:record.Title||record.Decision||cells[1],source:record.Source||'Grok inventory v2',owner:record.Owner||'ChatGPT (triage)',workKind:'unclassified',state,reportedStatus:status,verification:'Imported report; see source and corrections',nextAction:record['Next action']||'Reconcile source before execution',checkpoint:record.Checkpoint||record['Checkpoint (IST)']||'Next coordinator review',acceptance:'',revision:0,history:[],sourceRecord:record});
}
if(tasks.length!==100||new Set(tasks.map(t=>t.id)).size!==100)throw Error(`Inventory mismatch: ${tasks.length} rows`);
const gaps=[['Backfill older transcript history','Alfred gathers ranges and discovered commitments'],['Review Ops Support and Build Desk rooms','Alfred obtains room identities and coverage'],['Verify enabled-now routines','Alfred reports supported state evidence'],['Reconcile ChatGPT decisions','Apply founder decisions and inventory corrections'],['Resolve owners and evidence conflicts','Assign Remember owner; reconcile CRM counts and WO-4 evidence'],['Complete shared-board/cloud/recovery setup','Verify board, execution handoffs, recovery and cloud coordinator']];
gaps.forEach(([title,nextAction],i)=>tasks.push({id:`AUD-0${i+1}`,title,source:'PLAN-INVENTORY-REVIEW.md',owner:'ChatGPT',workKind:'technical',state:'captured',nextAction,checkpoint:'Next coordinator review; do not silently close',acceptance:'Evidence specified in PLAN-INVENTORY-REVIEW.md',revision:0,history:[]}));
fs.writeFileSync(file,render({schema:1,updatedAt:new Date().toISOString(),tasks,operations:{},events:[]}));console.log(JSON.stringify({tasks:tasks.length,unique:new Set(tasks.map(t=>t.id)).size}));
