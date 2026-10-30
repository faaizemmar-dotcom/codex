const {test}=require('node:test');
const assert=require('node:assert/strict');
const {apply,render,parse}=require('../board-core.cjs');
function fresh(){return {schema:1,tasks:[],operations:{},events:[]};}
let serial=0;
function op(b,type,extra={}){return apply(b,{opId:`test-${++serial}`,actor:'ChatGPT',type,taskId:'TEST-1',...extra},new Date('2026-10-30T04:00:00Z'));}
function ready(){const b=fresh();op(b,'intake',{title:'test',source:'user request',owner:'QA',workKind:'technical'});op(b,'ready',{acceptance:'prints OK',nextAction:'run check',authorization:'explicit test request'});return b;}
test('same operation repeats once; changed payload rejected',()=>{const b=fresh();const x={opId:'same',actor:'ChatGPT',type:'intake',taskId:'TEST-1',title:'test',source:'user'};const first=apply(b,x);assert.deepEqual(apply(b,x),first);assert.equal(b.tasks.length,1);assert.throws(()=>apply(b,{...x,title:'different'}),/reused/);});
test('only one competing claim wins and token is required',()=>{const b=ready();const r=op(b,'claim',{executor:'acer',commandHash:'abc'});assert.ok(r.token);assert.throws(()=>op(b,'claim',{executor:'cloud'}),/ready/);assert.throws(()=>op(b,'start',{token:'wrong'}),/token/);});
test('expired claim cannot start, renew or be stolen',()=>{const b=ready();const r=op(b,'claim',{executor:'acer'});for(const type of ['start','heartbeat'])assert.throws(()=>apply(b,{opId:type,actor:'QA',taskId:'TEST-1',type,token:r.token},new Date('2026-10-30T08:00:00Z')),/expired/);assert.throws(()=>op(b,'recover',{evidence:'not checked'}),/stopped/);});
test('completion needs result, evidence and review',()=>{const b=ready();const r=op(b,'claim',{executor:'acer'});op(b,'start',{token:r.token,receipt:'job-1'});op(b,'finish',{token:r.token,outcome:'needs_review',evidence:'exit0'});assert.throws(()=>op(b,'review',{passed:true}),/evidence/);op(b,'review',{passed:true,evidence:'independently saw OK'});assert.equal(b.tasks[0].state,'done');});
test('cancelled tasks cannot resume; visual work goes to Grok',()=>{const b=ready();b.tasks[0].state='cancelled';assert.throws(()=>op(b,'ready',{acceptance:'yes',nextAction:'run',authorization:'resume'}),/state/);const v=ready();v.tasks[0].workKind='visual';assert.throws(()=>op(v,'claim',{executor:'acer'}),/Grok/);});
test('markdown preserves canonical state and readable values',()=>{const b=ready();b.tasks[0].title='a | b <c>';assert.deepEqual(parse(render(b)),b);});
