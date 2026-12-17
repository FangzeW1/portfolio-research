import test from "node:test";
import assert from "node:assert/strict";
import {emblems} from "../docs/sigils/catalog.js";
import {drawEmblems, validateCatalog} from "../docs/sigils/draw.js";

test("all thirty sigils are valid and have unique IDs and motifs",()=>{
  validateCatalog(emblems);
  assert.deepEqual(emblems.map(e=>e.id),["fire","water","earth","air","electric","ice","nature","metal","life","death","joy","anger","sorrow","magic","science","alchemy","love","duality","crystal","blood","time","space","dream","order","chaos","sound","shadow","light","memory","gravity"]);
  assert.equal(new Set(emblems.map(e=>JSON.stringify(e.motif))).size,30);
});
test("draw produces four distinct sigils, even at random boundaries",()=>{
  for (const random of [()=>0,()=>.99999999,Math.random]) {
    for(let i=0;i<100;i++) assert.equal(new Set(drawEmblems(emblems,4,random).map(e=>e.id)).size,4);
  }
});
test("weights favor common sigils over mythic ones",()=>{
  const pool=[{id:"common",weight:100},{id:"mythic",weight:8}];
  assert.equal(drawEmblems(pool,1,()=>.92)[0].id,"common");
  assert.equal(drawEmblems(pool,1,()=>.95)[0].id,"mythic");
});
test("scales to a catalog of ten thousand entries",()=>{
  const pool=Array.from({length:10000},(_,i)=>({...emblems[i%emblems.length],id:"sigil-"+i}));
  validateCatalog(pool);
  const drawn=drawEmblems(pool,4);
  assert.equal(new Set(drawn.map(e=>e.id)).size,4);
});
test("rejects duplicate IDs, invalid colors and excessive draw counts",()=>{
  assert.throws(()=>validateCatalog([emblems[0],emblems[0]]));
  assert.throws(()=>validateCatalog([{...emblems[0],colors:[]}]));
  assert.throws(()=>drawEmblems(emblems,emblems.length+1));
});
