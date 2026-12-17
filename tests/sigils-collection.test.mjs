import test from "node:test";
import assert from "node:assert/strict";
import { createCollection, COLLECTION_KEY } from "../docs/sigils/collection-store.js";
const catalog=[{id:"fire"},{id:"space"},{id:"chaos"}];
function memoryStorage(initial=null){
  const map=new Map(initial===null?[]:[[COLLECTION_KEY,initial]]);
  return { getItem:key=>map.get(key)??null, setItem:(key,value)=>map.set(key,value) };
}

test("discoveries are unique, retained across reloads, and valid catalog IDs only",()=>{
  const storage=memoryStorage();
  const collection=createCollection(catalog,storage);
  assert.equal(collection.ids().size,0);
  collection.discover(["fire","fire","space","not-in-catalog"]);
  assert.deepEqual([...collection.ids()],["fire","space"]);
  assert.deepEqual([...createCollection(catalog,storage).ids()],["fire","space"]);
  assert.equal(collection.persistent,true);
});
test("multiple open collections merge discoveries",()=>{
  const storage=memoryStorage();
  const first=createCollection(catalog,storage),second=createCollection(catalog,storage);
  first.discover(["fire"]);second.discover(["space"]);
  assert.deepEqual([...first.ids()],["fire","space"]);
  first.discover(["chaos"]);
  assert.deepEqual([...second.ids()],["fire","space","chaos"]);
});
test("unknown saved IDs are not displayed and corrupt storage recovers",()=>{
  const collection=createCollection(catalog,memoryStorage('["gone","fire","fire",3]'));
  assert.deepEqual([...collection.ids()],["fire"]);
  const recovered=createCollection(catalog,memoryStorage("broken!"));
  assert.equal(recovered.ids().size,0);
  recovered.discover(["chaos"]);
  assert.equal(recovered.ids().size,1);
});
test("storage errors do not break the game",()=>{
  const collection=createCollection(catalog,{getItem(){throw Error("blocked");},setItem(){throw Error("blocked");}});
  collection.discover(["fire"]);
  assert.equal(collection.ids().size,1);
  assert.equal(collection.persistent,false);
});
