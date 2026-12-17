import { emblems } from "./catalog.js?v=collection-1";
import { paint } from "./emblem-art.js";
import { createCollection } from "./collection-store.js";
import { drawEmblems, validateCatalog } from "./draw.js";

validateCatalog(emblems);
const tray = document.querySelector("#draw");
const summon = document.querySelector("#summon");
const announcement = document.querySelector("#announcement");
const collectionCount = document.querySelector("#collection-count");
const collectionWarning = document.querySelector("#collection-warning");
const collection = createCollection(emblems);
const hint = document.querySelector("#mode-hint");
const modeInputs = [...document.querySelectorAll('input[name="draw-mode"]')];
let mode = "flip";
try { if (localStorage.getItem("sigils-draw-mode") === "instant") mode = "instant"; } catch {}
let hand = [];

function refreshCollectionCount() {
  collectionCount.textContent=collection.ids().size+"/"+emblems.length;
  collectionWarning.hidden=collection.persistent;
}

function makeCard(emblem, i, animate = true) {
  const card = document.createElement("button");
  card.type="button"; card.className="slot emblem" + (animate ? " revealed" : "");
  card.style.setProperty("--emblem",emblem.colors[0]);
  card.style.setProperty("--delay",(i*65)+"ms");
  card.setAttribute("aria-expanded","false");

  const rotor = document.createElement("span"); rotor.className="card-rotor";
  const back = document.createElement("span"); back.className="card-face card-back"; back.setAttribute("aria-hidden","true");
  const frame = document.createElement("span"); frame.className="back-frame";
  const ring = document.createElement("span"); ring.className="back-ring";
  const star = document.createElement("span"); star.className="back-star"; star.textContent="✦";
  ring.append(star);
  for(let j=0;j<4;j++){ const axis=document.createElement("span"); axis.className="back-axis"; ring.append(axis); }
  back.append(frame,ring);

  const front = document.createElement("span"); front.className="card-face card-front";
  const medallion = document.createElement("span"); medallion.className="medallion";
  const canvas = document.createElement("canvas"); canvas.width=440;canvas.height=440;canvas.setAttribute("aria-hidden","true");
  medallion.append(canvas);
  const name = document.createElement("span");name.className="emblem-name";name.textContent=emblem.name;
  const rarity=document.createElement("span");rarity.className="rarity";rarity.dataset.tier=emblem.rarity;rarity.textContent=emblem.rarity;
  const meaning = document.createElement("span");meaning.className="meaning";meaning.id="meaning-"+i;meaning.textContent=emblem.description;
  front.append(medallion,name,rarity,meaning);
  rotor.append(back,front);
  card.append(rotor);

  function showFace() {
    card.classList.add("is-flipped");
    front.removeAttribute("aria-hidden");
    card.setAttribute("aria-label",emblem.name+", "+emblem.rarity);
    card.setAttribute("aria-describedby",meaning.id);
    if(mode==="flip"){
      card.setAttribute("aria-expanded","true");
      card.setAttribute("aria-disabled","true");
    }
  }
  if(mode==="flip"){
    front.setAttribute("aria-hidden","true");
    card.setAttribute("aria-label","Reveal card "+(i+1));
  } else {
    showFace();
  }
  card.addEventListener("click",()=>{
    if(mode==="flip"){
      if(card.classList.contains("is-flipped")) return;
      showFace();
      collection.discover([emblem.id]);
      refreshCollectionCount();
      const count=tray.querySelectorAll(".is-flipped").length;
      announcement.textContent="Revealed "+count+" of "+hand.length+": "+emblem.name+" ("+emblem.rarity+").";
      if(count===hand.length) hint.textContent="All four revealed. Draw again whenever you're ready.";
      return;
    }
    const open=card.classList.contains("is-open");
    tray.querySelectorAll(".is-open").forEach(c=>{c.classList.remove("is-open");c.setAttribute("aria-expanded","false");});
    if(!open){card.classList.add("is-open");card.setAttribute("aria-expanded","true");}
  });
  card.addEventListener("keydown",e=>{
    if(e.key==="Escape"){
      if(mode==="instant"){card.classList.remove("is-open");card.setAttribute("aria-expanded","false");}
      summon.focus();
    }
  });
  paint(canvas,emblem);
  return card;
}

function updateModeUI() {
  tray.dataset.mode=mode;
  modeInputs.forEach(input=>{input.checked=input.value===mode;});
  hint.textContent=mode==="flip"
    ? (hand.length ? "Click each card to reveal its emblem." : "Draw four cards, then click each to reveal its emblem.")
    : "Hover, focus, or tap an emblem to reveal its meaning.";
}
function renderHand(animate) {
  updateModeUI();
  tray.replaceChildren(...hand.map((emblem,i)=>makeCard(emblem,i,animate)));
  if(mode==="instant") collection.discover(hand.map(e=>e.id));
  refreshCollectionCount();
  announcement.textContent=mode==="flip"
    ? "Four face-down emblems ready to reveal."
    : "Drawn: "+hand.map(e=>e.name+" ("+e.rarity+")").join(", ")+".";
}
function summonFour() {
  hand=drawEmblems(emblems,4);
  renderHand(true);
}
modeInputs.forEach(input=>input.addEventListener("change",()=>{
  if(!input.checked || input.value===mode) return;
  mode=input.value;
  try { localStorage.setItem("sigils-draw-mode",mode); } catch {}
  if(hand.length) renderHand(false); else updateModeUI();
}));
updateModeUI();
refreshCollectionCount();
summon.addEventListener("click",summonFour);
