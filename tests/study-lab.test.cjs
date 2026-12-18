const test=require("node:test");
const assert=require("node:assert/strict");
const {TOPICS,total,createSession}=require("../docs/study-lab.js");

test("six topics supply 24 complete original scenarios",()=>{
  assert.equal(TOPICS.length,6);
  assert.equal(total,24);
  assert.equal(new Set(TOPICS.map(t=>t.id)).size,6);
  for(const topic of TOPICS){
    assert.equal(topic.questions.length,4);
    for(const scenario of topic.questions)assert.ok(scenario.length===3&&scenario.every(s=>typeof s==="string"&&s.trim()));
  }
});
test("topic and scenario navigation switches across boundaries",()=>{
  const s=createSession();
  assert.equal(s.move(-1),false);
  s.select("rag",3);
  assert.ok(s.move(1));
  assert.equal(s.current().topic.id,"mcp");
  assert.equal(s.current().index,0);
  assert.ok(s.move(-1));
  assert.equal(s.current().topic.id,"rag");
  assert.equal(s.current().index,3);
  s.select("fde",3);
  assert.equal(s.move(1),false);
});
test("practiced progress persists and can be undone/reset",()=>{
  const s=createSession();
  s.togglePracticed();
  s.select("web",2);s.togglePracticed();
  assert.equal(s.count(),2);
  const restored=createSession(JSON.parse(JSON.stringify(s.snapshot())));
  assert.equal(restored.current().topic.id,"web");
  assert.equal(restored.current().index,2);
  assert.equal(restored.count(),2);
  assert.ok(restored.isPracticed("rag",0));
  restored.togglePracticed();assert.equal(restored.count(),1);
  restored.reset();assert.equal(restored.count(),0);
  assert.equal(restored.current().topic.id,"rag");
});
test("invalid saved state cannot select nonexistent scenarios",()=>{
  const s=createSession({active:"missing",indices:{rag:999,web:-1},practiced:["rag:0","missing:0","rag:5"]});
  assert.equal(s.current().topic.id,"rag");
  assert.equal(s.current().index,0);
  assert.equal(s.count(),1);
  assert.equal(s.select("web",9),false);
  assert.equal(s.select("missing"),false);
});
