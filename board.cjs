'use strict';
const fs=require('node:fs'),cp=require('node:child_process');
const {apply,render,parse}=require('./board-core.cjs');
const REPO='faaizemmar-dotcom/codex',ENDPOINT=`repos/${REPO}/contents/BOARD.md`;
function gh(args,input){const exe=process.env.FAAI_GH||(process.platform==='win32'?'C:\\Program Files\\GitHub CLI\\gh.exe':'gh');const r=cp.spawnSync(exe,['api',...args],{input,encoding:'utf8',windowsHide:true,timeout:60000,maxBuffer:4*1024*1024,shell:false});if(r.error||r.status!==0){const e=Error(r.error?.message||r.stderr||'GitHub request failed');e.conflict=/409|422/.test(r.stderr||'');throw e;}return JSON.parse(r.stdout);}
function read(){const r=gh([ENDPOINT+'?ref=main']);if(r.encoding!=='base64'||!r.content)throw Error('Board too large or unsupported response; archive history before proceeding');return {sha:r.sha,board:parse(Buffer.from(r.content,'base64').toString('utf8'))};}
function transact(op,transport={read,write:(sha,body)=>gh(['--method','PUT',ENDPOINT,'--input','-'],JSON.stringify({message:`board: ${op.type} ${op.taskId}`,branch:'main',sha,content:Buffer.from(body).toString('base64')}))}){
  for(let n=0;n<4;n++){
    const {sha,board}=transport.read();const existed=!!board.operations[op.opId];const result=apply(board,op);if(existed)return result;
    const body=render(board);if(Buffer.byteLength(body)>900000)throw Error('Board nearing API size limit; archive history without losing operation receipts');
    try{transport.write(sha,body);return result;}catch(error){
      // An ambiguous write is read back by operation ID. Only a proven conflict retries.
      const latest=transport.read();if(latest.board.operations[op.opId])return apply(latest.board,op);
      if(!error.conflict)throw Error('Write outcome not acknowledged; keep the same opId and reconcile. '+error.message);
    }
  }throw Error('Board changed repeatedly; retry later with the same operation ID');
}
if(require.main===module){try{const [cmd,arg]=process.argv.slice(2);if(cmd==='show'){const {sha,board}=read();console.log(JSON.stringify(arg?{sha,task:board.tasks.find(t=>t.id===arg)}:{sha,updatedAt:board.updatedAt,tasks:board.tasks.map(({id,title,state,owner,attempt})=>({id,title,state,owner,attempt}))},null,2));}else if(cmd==='op'){console.log(JSON.stringify(transact(JSON.parse(fs.readFileSync(arg,'utf8').replace(/^\uFEFF/,''))),null,2));}else throw Error('Usage: node board.cjs show [ID] | op OPERATION.json');}catch(e){console.error(e.message);process.exitCode=1;}}
module.exports={read,transact};
