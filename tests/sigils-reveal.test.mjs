import test from "node:test";
import assert from "node:assert/strict";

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
  focus(){}
}
function fixture(savedMode){
  const tray=new Element(), summon=new Element(), announcement=new Element(), hint=new Element();
  const flip=new Element(), instant=new Element();
  flip.value="flip";instant.value="instant";
  const fields={"#draw":tray,"#summon":summon,"#announcement":announcement,"#mode-hint":hint};
  const storage=new Map(savedMode?[["sigils-draw-mode",savedMode]]:[]);
  globalThis.localStorage={getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value)};
  globalThis.document={querySelector:s=>fields[s],querySelectorAll:()=>[flip,instant],createElement:()=>new Element()};
  return {tray,summon,announcement,hint,flip,instant,storage};
}
const names=tray=>tray.children.map(card=>card.querySelectorAll(".emblem-name")[0].textContent);

test("flip mode draws four hidden cards, reveals only the clicked card, and resets on redraw",async()=>{
  const f=fixture();
  await import("../docs/sigils/game.js?flip-test");
  assert.equal(f.tray.dataset.mode,"flip");
  assert.equal(f.tray.children.length,0);
  f.summon.emit("click");
  assert.equal(f.tray.children.length,4);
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
  first.emit("click");
  assert.equal(f.tray.querySelectorAll(".is-flipped").length,1);
  assert.match(f.announcement.textContent,/^Revealed 1 of 4:/);
  f.tray.children.slice(1).forEach(card=>card.emit("click"));
  assert.equal(f.tray.querySelectorAll(".is-flipped").length,4);
  assert.match(f.hint.textContent,/All four revealed/);
  f.summon.emit("click");
  assert.equal(f.tray.querySelectorAll(".is-flipped").length,0);
  assert.match(f.hint.textContent,/Click each card/);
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
});

test("saved instant mode starts with instant draws",async()=>{
  const f=fixture("instant");
  await import("../docs/sigils/game.js?saved-mode-test");
  assert.equal(f.tray.dataset.mode,"instant");
  f.summon.emit("click");
  assert.equal(f.tray.querySelectorAll(".is-flipped").length,4);
});
