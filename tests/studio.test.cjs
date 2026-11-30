const {test} = require('node:test');
const assert = require('node:assert/strict');
const {roles,services,plan,packet,skillNames} = require('../studio.cjs');
const {synchronize} = require('../studio/sync-native.cjs');
const brief = require('../studio/brief.example.json');

test('All service stages resolve to existing role/skill packages; IDs and plans are stable',()=>{
  for (const service of Object.keys(services)) {
    const input={...brief,service}; const before=JSON.stringify(input);
    const first=plan(input); assert.deepEqual(first,plan(input));
    assert.equal(JSON.stringify(input),before);
    assert.equal(first.status,'draft-plan');
    assert.equal(new Set(first.stages.map(s=>s.id)).size,first.stages.length);
    for (const stage of first.stages) { assert.ok(roles.find(r=>r.id===stage.role)); packet(stage.role,input); }
  }
});
test('All visual services route creative ownership to Grok before implementation/publishing',()=>{
  for (const service of ['app','website','instagram-organic','meta-ads']) {
    const stages=plan({...brief,service}).stages;
    const visual=stages.findIndex(s=>s.role==='creative-director');
    assert.ok(visual>=0); assert.match(stages[visual].owner,/Grok/);
    const action=stages.findIndex(s=>s.stage==='build'||s.stage.includes('if-authorized'));
    assert.ok(action>visual);
  }
});
test('Organic planning neither launches ads nor hides unavailable publishing access',()=>{
  const output=plan({...brief,service:'instagram-organic'});
  assert.ok(!output.stages.some(s=>s.role==='paid-media'));
  const publish=output.stages.find(s=>s.stage==='publish-if-authorized');
  assert.equal(publish.capabilityChecks.find(t=>t.tool==='instagram-api').status,'unverified-client-connection');
  assert.ok(publish.gates.some(g=>g.includes('write authorization')));
  assert.ok(!publish.gates.some(g=>g.includes('budget')));
  assert.ok(!output.stages.flatMap(s=>s.capabilityChecks).some(t=>t.tool==='meta-marketing-api'));
  const paid=plan({...brief,service:'meta-ads'});
  assert.ok(!paid.stages.flatMap(s=>s.capabilityChecks).some(t=>t.tool==='instagram-insights'));
  assert.ok(paid.stages.find(s=>s.stage==='launch-if-authorized').gates.some(g=>g.includes('budget')));
});
test('Packets load relevant skills only and explicitly preserve authority boundaries',()=>{
  const text=packet('automation-engineer',brief);
  assert.match(text,/# Reliable automation/); assert.match(text,/# Studio coordination/);
  assert.doesNotMatch(text,/# Instagram organic content/);
  assert.match(text,/creates no agent/);
  assert.deepEqual(skillNames('creative-director'),['faai-studio-orchestration','faai-grok-design-direction']);
});
test('Ambiguous briefs and execution requests fail closed',()=>{
  for (const invalid of [{...brief,mode:'execute'},{...brief,service:'__proto__'},{...brief,acceptance:[]},{...brief,client:''},{...brief,taskId:'../x'}]) {
    assert.throws(()=>plan(invalid));
  }
  assert.throws(()=>packet('invented-bot',brief));
});
test('Native Codex and Claude packages match canonical files without widening metadata',()=>{
  assert.equal(synchronize(true).packages,28);
  const fs=require('node:fs'); const path=require('node:path');
  for (const folder of fs.readdirSync(path.join(__dirname,'../skills'))) {
    const source=fs.readFileSync(path.join(__dirname,'../skills',folder,'SKILL.md'),'utf8');
    const frontmatter=source.split('---')[1];
    assert.doesNotMatch(frontmatter,/allowed-tools|hooks|context:|agent:/);
    assert.match(frontmatter,new RegExp(`name: ${folder}\\n`));
  }
});
