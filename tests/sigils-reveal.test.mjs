import test from "node:test";
import assert from "node:assert/strict";
import { COLLECTION_KEY, PROGRESS_KEY, DISCOVERY_COST, ESSENCE_REWARDS } from "../docs/sigils/collection-store.js";
import { emblems } from "../docs/sigils/catalog.js";

// A small DOM harness exercises the actual game event handlers without needing
// a browser for the catalog/interaction regression suite.
class Element {
  constructor(){
    this.className=""; this.children=[]; this.attributes={}; this.dataset={}; this.listeners={};
    this.style={setProperty(){}};
    this.classList={
      contains:(name)=>this.className.split(" ").includes(name),
      add:(name)=>{if(!this.classList.contains(name)) this.className=(this.className+" "+name).trim();},
      remove:(name)=>{this.className=this.className.split(" ").filter(n=>n!==name).join(" ");}
    };
  }
  append(...nodes){this.children.push(...nodes);}
  replaceChildren(...nodes){this.children=nodes;}
  setAttribute(name,value){this.attributes[name]=String(value);}
  removeAttribute(name){delete this.attributes[name];}
  getAttribute(name){return this.attributes[name]??null;}
  addEventListener(name,fn){(this.listeners[name]??=[]).push(fn);}
  emit(name,event={}){for(const fn of this.listeners[name]??[]) fn(event);}
  querySelectorAll(selector){
    const name=selector.slice(1);
    return this.children.flatMap(c=>[...(c.classList.contains(name)?[c]:[]),...c.querySelectorAll(selector)]);
  }
  getContext(){return null;}
  getBoundingClientRect(){return {top:200};}
  focus(){}
  showModal(){this.open=true;}
  close(){this.open=false;this.emit('close');}
}
function fixture(savedMode, progress=null, legacy=null){
  const tray=new Element(), summon=new Element(), announcement=new Element(), hint=new Element();
  const flip=new Element(), instant=new Element(), collectionCount=new Element(), collectionWarning=new Element();
  const discovery=new Element(), essenceCount=new Element(), discoveryCost=new Element(), discoveryHint=new Element();
  const reset=new Element(), resetDialog=new Element(), resetCancel=new Element(), resetConfirm=new Element();
  flip.value="flip";instant.value="instant";
  const fields={"#draw":tray,"#summon":summon,"#announcement":announcement,"#mode-hint":hint,"#collection-count":collectionCount,"#collection-warning":collectionWarning,"#discovery-summon":discovery,"#essence-count":essenceCount,"#discovery-cost":discoveryCost,"#discovery-hint":discoveryHint,"#reset-progress":reset,"#reset-dialog":resetDialog,"#reset-cancel":resetCancel,"#reset-confirm":resetConfirm};
  const storage=new Map(savedMode?[["sigils-draw-mode",savedMode]]:[]);
  if(progress) storage.set(PROGRESS_KEY,JSON.stringify(progress));
  if(legacy) storage.set(COLLECTION_KEY,JSON.stringify(legacy));
  globalThis.localStorage={getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value)};
  globalThis.document={querySelector:s=>fields[s],querySelectorAll:()=>[flip,instant],createElement:()=>new Element()};
  return {tray,summon,announcement,hint,flip,instant,storage,collectionCount,collectionWarning,discovery,essenceCount,discoveryCost,discoveryHint,reset,resetDialog,resetCancel,resetConfirm};
}
const names=tray=>tray.children.map(card=>card.querySelectorAll(".emblem-name")[0].textContent);

test("flip mode draws four hidden cards, reveals only the clicked card, and resets on redraw",async()=>{
  const f=fixture();
  await import("../docs/sigils/game.js?flip-test");
  assert.equal(f.tray.dataset.mode,"flip");
  assert.equal(f.tray.children.length,0);
  assert.equal(f.collectionCount.textContent,"0/30");
  f.summon.emit("click");
  assert.equal(f.tray.children.length,4);
  assert.equal(f.storage.has(PROGRESS_KEY),false);
  for(const card of f.tray.children){
    assert.equal(card.classList.contains("is-flipped"),false);
    assert.match(card.getAttribute("aria-label"),/^Reveal card [1-4]$/);
    assert.equal(card.querySelectorAll(".card-front")[0].getAttribute("aria-hidden"),"true");
    assert.equal(card.getAttribute("aria-describedby"),null);
  }
  assert.equal(f.announcement.textContent,"Four face-down emblems ready to reveal.");
  const first=f.tray.children[0];
  first.emit("click");
  assert.equal(first.classList.contains("is-flipped"),true);
  assert.equal(first.getAttribute("aria-expanded"),"true");
  assert.equal(first.querySelectorAll(".card-front")[0].getAttribute("aria-hidden"),null);
  assert.equal(f.tray.querySelectorAll(".is-flipped").length,1);
  assert.equal(JSON.parse(f.storage.get(PROGRESS_KEY)).ids.length,1);
  assert.equal(f.collectionCount.textContent,"1/30");
  first.emit("click");
  assert.equal(f.tray.querySelectorAll(".is-flipped").length,1);
  assert.match(f.announcement.textContent,/^Revealed 1 of 4:/);
  f.tray.children.slice(1).forEach(card=>card.emit("click"));
  assert.equal(f.tray.querySelectorAll(".is-flipped").length,4);
  assert.match(f.hint.textContent,/All four revealed/);
  assert.equal(JSON.parse(f.storage.get(PROGRESS_KEY)).ids.length,4);
  assert.equal(f.collectionCount.textContent,"4/30");
  f.summon.emit("click");
  assert.equal(f.tray.querySelectorAll(".is-flipped").length,0);
  assert.match(f.hint.textContent,/Click each card/);
  assert.equal(JSON.parse(f.storage.get(PROGRESS_KEY)).ids.length,4);
});

test("mode changes retain the same hand, restore original behavior, and save the preference",async()=>{
  const f=fixture();
  await import("../docs/sigils/game.js?mode-test");
  f.summon.emit("click");
  const before=names(f.tray);
  f.instant.checked=true;
  f.instant.emit("change");
  assert.equal(f.tray.dataset.mode,"instant");
  assert.deepEqual(names(f.tray),before);
  assert.equal(JSON.parse(f.storage.get(PROGRESS_KEY)).ids.length,4);
  assert.equal(f.storage.get("sigils-draw-mode"),"instant");
  assert.equal(f.tray.querySelectorAll(".is-flipped").length,4);
  f.tray.children[0].emit("click");
  assert.equal(f.tray.children[0].getAttribute("aria-expanded"),"true");
  f.tray.children[1].emit("click");
  assert.equal(f.tray.children[0].getAttribute("aria-expanded"),"false");
  assert.equal(f.tray.children[1].getAttribute("aria-expanded"),"true");
  f.flip.checked=true;
  f.flip.emit("change");
  assert.equal(f.tray.dataset.mode,"flip");
  assert.deepEqual(names(f.tray),before);
  assert.equal(f.tray.querySelectorAll(".is-flipped").length,0);
  assert.equal(f.storage.get("sigils-draw-mode"),"flip");
  assert.equal(JSON.parse(f.storage.get(PROGRESS_KEY)).ids.length,4);
});

test("saved instant mode starts with instant draws",async()=>{
  const f=fixture("instant");
  await import("../docs/sigils/game.js?saved-mode-test");
  assert.equal(f.tray.dataset.mode,"instant");
  f.summon.emit("click");
  assert.equal(f.tray.querySelectorAll(".is-flipped").length,4);
  assert.equal(JSON.parse(f.storage.get(PROGRESS_KEY)).ids.length,4);
});

test("collection page displays only discovered sigils and supports filters",async()=>{
  const selectors=["grid","summary","progress","toolbar","empty","storage-notice","search","rarity","no-results","pagination","prev","next","page-number"];
  const fields=Object.fromEntries(selectors.map(s=>["#collection-"+s,new Element()]));
  fields["#collection-search"].value=""; fields["#collection-rarity"].value="";
  const storage=new Map([[COLLECTION_KEY,JSON.stringify(["fire","fire","unknown"])],[PROGRESS_KEY,JSON.stringify({ids:["space"],essence:4,sequence:0,pending:null})]]);
  globalThis.localStorage={getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value)};
  globalThis.document={querySelector:s=>fields[s],createElement:()=>new Element(),addEventListener(){}};
  globalThis.window={addEventListener(){}};
  await import("../docs/sigils/collection.js?collection-test");
  assert.equal(fields["#collection-summary"].textContent,"2 of 30 emblems discovered");
  assert.deepEqual(names(fields["#collection-grid"]),["Fire","Space"]);
  const [first,second]=fields["#collection-grid"].children;
  assert.equal(first.className,"collection-emblem");
  assert.equal(first.getAttribute("aria-expanded"),"false");
  first.emit("click");
  assert.equal(first.getAttribute("aria-expanded"),"true");
  second.emit("click");
  assert.equal(first.getAttribute("aria-expanded"),"false");
  assert.equal(second.getAttribute("aria-expanded"),"true");
  second.emit("keydown",{key:"Escape"});
  assert.equal(second.getAttribute("aria-expanded"),"false");
  assert.equal(fields["#collection-empty"].hidden,true);
  fields["#collection-rarity"].value="Mythic";
  fields["#collection-rarity"].emit("change");
  assert.deepEqual(names(fields["#collection-grid"]),["Space"]);
  fields["#collection-search"].value="no match";
  fields["#collection-search"].emit("input");
  assert.equal(fields["#collection-grid"].children.length,0);
  assert.equal(fields["#collection-no-results"].hidden,false);
});
test("collection page shows an empty state before any discoveries",async()=>{
  const selectors=["grid","summary","progress","toolbar","empty","storage-notice","search","rarity","no-results","pagination","prev","next","page-number"];
  const fields=Object.fromEntries(selectors.map(s=>["#collection-"+s,new Element()]));
  fields["#collection-search"].value=""; fields["#collection-rarity"].value="";
  globalThis.localStorage={getItem:()=>null,setItem(){}};
  globalThis.document={querySelector:s=>fields[s],createElement:()=>new Element(),addEventListener(){}};
  globalThis.window={addEventListener(){}};
  await import("../docs/sigils/collection.js?empty-test");
  assert.equal(fields["#collection-summary"].textContent,"0 of 30 emblems discovered");
  assert.equal(fields["#collection-empty"].hidden,false);
  assert.equal(fields["#collection-grid"].children.length,0);
  assert.equal(fields["#collection-toolbar"].hidden,true);
});

test("duplicate reveals earn essence once, even after switching modes",async()=>{
  const f=fixture("flip",null,emblems.map(e=>e.id));
  await import("../docs/sigils/game.js?duplicate-reward-test");
  assert.equal(f.collectionCount.textContent,"30/30");
  assert.equal(f.essenceCount.textContent,"0");
  assert.equal(f.discovery.disabled,true);
  f.summon.emit("click");
  const reward=card=>ESSENCE_REWARDS[card.querySelectorAll(".rarity")[0].textContent];
  const amount=f.tray.children.map(reward).reduce((sum,n)=>sum+n,0);
  const first=f.tray.children[0];
  first.emit("click"); first.emit("click");
  assert.equal(Number(f.essenceCount.textContent),reward(first));
  assert.match(first.querySelectorAll(".draw-reward")[0].textContent,/^\+\d+ essence$/);
  f.instant.checked=true;f.instant.emit("change");
  assert.equal(Number(f.essenceCount.textContent),amount);
  f.flip.checked=true;f.flip.emit("change");
  for(const card of f.tray.children) card.emit("click");
  assert.equal(Number(f.essenceCount.textContent),amount);
  assert.equal(JSON.parse(f.storage.get(PROGRESS_KEY)).essence,amount);
});

test("a paid draw survives reload without a second charge, and locks redraws until revealed",async()=>{
  const f=fixture("flip",{ids:["fire","water"],essence:DISCOVERY_COST,sequence:0,pending:null});
  await import("../docs/sigils/game.js?paid-test");
  assert.equal(f.discovery.disabled,false);
  f.discovery.emit("click");
  const initial=JSON.parse(f.storage.get(PROGRESS_KEY));
  assert.equal(initial.essence,0);
  assert.equal(initial.pending.ids.length,4);
  assert.ok(initial.pending.ids.some(id=>!["fire","water"].includes(id)));
  assert.equal(f.summon.disabled,true);
  assert.equal(f.discovery.disabled,true);
  assert.equal(f.tray.querySelectorAll(".is-flipped").length,0);
  const firstNames=names(f.tray);
  f.summon.emit("click");
  assert.deepEqual(names(f.tray),firstNames);
  f.tray.children[0].emit("click");
  const saved=JSON.parse(f.storage.get(PROGRESS_KEY));
  assert.ok(saved.pending.results[0]);
  const resumed=fixture("flip",saved);
  await import("../docs/sigils/game.js?paid-resume-test");
  assert.deepEqual(names(resumed.tray),firstNames);
  assert.equal(resumed.tray.children[0].classList.contains("is-flipped"),true);
  assert.equal(Number(resumed.essenceCount.textContent),saved.essence);
  resumed.tray.children[0].emit("click");
  assert.equal(Number(resumed.essenceCount.textContent),saved.essence);
  for(const card of resumed.tray.children.slice(1)) card.emit("click");
  assert.equal(JSON.parse(resumed.storage.get(PROGRESS_KEY)).pending,null);
  assert.equal(resumed.summon.disabled,false);
  assert.equal(resumed.tray.querySelectorAll(".is-flipped").length,4);
});

test("instant Discovery draws spend essence, reveal and collect all four immediately",async()=>{
  const f=fixture("instant",{ids:[],essence:DISCOVERY_COST,sequence:0,pending:null});
  await import("../docs/sigils/game.js?paid-instant-test");
  f.discovery.emit("click");
  const saved=JSON.parse(f.storage.get(PROGRESS_KEY));
  assert.equal(saved.essence,0);
  assert.equal(saved.ids.length,4);
  assert.equal(saved.pending,null);
  assert.equal(f.collectionCount.textContent,"4/30");
  assert.equal(f.tray.querySelectorAll(".is-flipped").length,4);
  assert.equal(f.summon.disabled,false);
  assert.equal(f.discovery.disabled,true);
});

test("reset confirmation can be cancelled and confirmed reset clears progress, pending hand, and UI",async()=>{
  const f=fixture("instant",{ids:["fire","water"],essence:15,sequence:1,pending:null},["earth"]);
  await import("../docs/sigils/game.js?reset-confirm-test");
  assert.equal(f.collectionCount.textContent,"3/30");
  assert.equal(f.essenceCount.textContent,"15");
  f.reset.emit("click");
  assert.equal(f.resetDialog.open,true);
  assert.equal(f.essenceCount.textContent,"15");
  f.resetCancel.emit("click");
  assert.equal(f.resetDialog.open,false);
  assert.equal(f.collectionCount.textContent,"3/30");
  assert.equal(f.essenceCount.textContent,"15");
  f.reset.emit("click");
  f.resetConfirm.emit("click");
  assert.equal(f.resetDialog.open,false);
  assert.equal(f.collectionCount.textContent,"0/30");
  assert.equal(f.essenceCount.textContent,"0");
  assert.equal(f.tray.querySelectorAll(".placeholder").length,4);
  assert.equal(f.tray.dataset.mode,"instant");
  assert.equal(f.storage.get("sigils-draw-mode"),"instant");
  assert.equal(f.discovery.disabled,true);
  assert.equal(f.summon.disabled,false);
  assert.deepEqual(JSON.parse(f.storage.get(COLLECTION_KEY)),[]);
  const progress=JSON.parse(f.storage.get(PROGRESS_KEY));
  assert.deepEqual(progress.ids,[]);
  assert.equal(progress.essence,0);
  assert.equal(progress.pending,null);
});
