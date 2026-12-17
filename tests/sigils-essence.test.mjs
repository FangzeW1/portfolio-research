import test from "node:test";
import assert from "node:assert/strict";
import { drawDiscoveryEmblems } from "../docs/sigils/draw.js";
import { createCollection, COLLECTION_KEY, PROGRESS_KEY, DISCOVERY_COST, ESSENCE_REWARDS } from "../docs/sigils/collection-store.js";

const catalog=[
  {id:"a",rarity:"Common",weight:100},
  {id:"b",rarity:"Uncommon",weight:50},
  {id:"c",rarity:"Rare",weight:20},
  {id:"d",rarity:"Mythic",weight:8},
  {id:"e",rarity:"Uncommon",weight:50},
  {id:"f",rarity:"Common",weight:100}
];
function memoryStorage(seed={},legacy=[]){
  const map=new Map([[COLLECTION_KEY,JSON.stringify(legacy)],[PROGRESS_KEY,JSON.stringify(seed)]]);
  return {getItem:key=>map.get(key)??null,setItem:(key,value)=>map.set(key,value)};
}

test("old discoveries migrate and duplicate rewards reflect rarity",()=>{
  const storage=memoryStorage({},["a","b","c","d"]);
  const collection=createCollection(catalog,storage);
  assert.deepEqual([...collection.ids()],["a","b","c","d"]);
  for(const e of catalog.slice(0,4)) assert.deepEqual(collection.reveal(e.id),{isNew:false,earned:ESSENCE_REWARDS[e.rarity]});
  assert.equal(collection.balance,23);
  assert.deepEqual(collection.reveal("e"),{isNew:true,earned:0});
  assert.equal(createCollection(catalog,storage).balance,23);
  assert.equal(createCollection(catalog,storage).ids().size,5);
});
test("discovery draw always includes an unseen, weighted and shuffled among distinct emblems",()=>{
  const seen=new Set(["a","b","c","d","e"]);
  for(const random of [()=>0,()=>.99999999,Math.random]) for(let i=0;i<50;i++){
    const drawn=drawDiscoveryEmblems(catalog,seen,4,random);
    assert.equal(new Set(drawn.map(e=>e.id)).size,4);
    assert.ok(drawn.some(e=>e.id==="f"));
  }
  assert.equal(drawDiscoveryEmblems(catalog,new Set(catalog.map(e=>e.id))),null);
  // With one unseen pick, the same weighted boundaries as normal draws apply.
  const partial=new Set(["b","c","e","f"]);
  assert.equal(drawDiscoveryEmblems(catalog,partial,1,()=>.92)[0].id,"a");
  assert.equal(drawDiscoveryEmblems(catalog,partial,1,()=>.95)[0].id,"d");
});
test("insufficient essence or complete collection cannot spend",()=>{
  const low=createCollection(catalog,memoryStorage({essence:DISCOVERY_COST-1}));
  assert.equal(low.startDiscovery(),null);
  assert.equal(low.balance,DISCOVERY_COST-1);
  const complete=createCollection(catalog,memoryStorage({essence:100,ids:catalog.map(e=>e.id)}));
  assert.equal(complete.startDiscovery(),null);
  assert.equal(complete.balance,100);
});
test("a paid draw is persisted, paid once, and claims each slot once even across instances",()=>{
  const storage=memoryStorage({essence:DISCOVERY_COST,ids:["a","b","c","d","e"]});
  const first=createCollection(catalog,storage);
  const draw=first.startDiscovery(()=>0);
  assert.equal(first.balance,0);
  assert.ok(draw.ids.includes("f"));
  assert.equal(first.startDiscovery(),null);
  const second=createCollection(catalog,storage);
  assert.deepEqual(second.pendingDiscovery,draw);
  const i=draw.ids.findIndex(id=>id!=="f");
  const original=second.revealDiscovery(draw.id,i);
  assert.equal(original.isNew,false);
  assert.equal(second.balance,original.earned);
  assert.deepEqual(first.revealDiscovery(draw.id,i),original);
  assert.equal(first.balance,original.earned);
  const unseenIndex=draw.ids.indexOf("f");
  assert.deepEqual(first.revealDiscovery(draw.id,unseenIndex),{isNew:true,earned:0});
  for(let j=0;j<4;j++) if(j!==i&&j!==unseenIndex) second.revealDiscovery(draw.id,j);
  assert.equal(first.pendingDiscovery,null);
  assert.equal(first.ids().size,6);
  const before=first.balance;
  assert.equal(first.revealDiscovery(draw.id,i),null);
  assert.equal(first.balance,before);
});

test("reset erases legacy discoveries, balance and pending draw across open store instances",()=>{
  const storage=memoryStorage({essence:20,ids:["a","b"]},["c"]);
  const first=createCollection(catalog,storage), second=createCollection(catalog,storage);
  const paid=first.startDiscovery(()=>0);
  assert.ok(paid);assert.ok(second.pendingDiscovery);
  assert.equal(second.ids().size,3);
  first.reset();
  assert.equal(first.balance,0);
  assert.equal(second.balance,0);
  assert.equal(second.ids().size,0);
  assert.equal(second.pendingDiscovery,null);
  assert.deepEqual(JSON.parse(storage.getItem(COLLECTION_KEY)),[]);
  assert.equal(createCollection(catalog,storage).ids().size,0);
  assert.equal(second.revealDiscovery(paid.id,0),null);
  assert.deepEqual(second.reveal("a"),{isNew:true,earned:0});
  assert.deepEqual([...first.ids()],["a"]);
});
