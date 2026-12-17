import { emblems } from "./catalog.js";
import { drawEmblems, validateCatalog } from "./draw.js";

validateCatalog(emblems);
const tray = document.querySelector("#draw");
const summon = document.querySelector("#summon");
const announcement = document.querySelector("#announcement");
const hint = document.querySelector("#mode-hint");
const modeInputs = [...document.querySelectorAll('input[name="draw-mode"]')];
let mode = "flip";
try { if (localStorage.getItem("sigils-draw-mode") === "instant") mode = "instant"; } catch {}
let hand = [];

function paint(canvas, emblem) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.scale(canvas.width/200,canvas.height/200);
  const [primary, accent=primary, highlight=accent] = emblem.colors;
  const circle = (r, color, width) => {
    ctx.beginPath(); ctx.arc(100,100,r,0,Math.PI*2);
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
  };
  const gradient = ctx.createRadialGradient(100,100,7,100,100,95);
  gradient.addColorStop(0,primary+"32"); gradient.addColorStop(.75,primary+"12"); gradient.addColorStop(1,primary+"00");
  ctx.fillStyle=gradient; ctx.fillRect(0,0,200,200);
  circle(91,primary+"91",1.1); circle(84,accent+"95",1.2); circle(74,primary+"3a",.8);
  for (let i=0;i<36;i++) {
    const major=i%3===0, a=i*Math.PI/18;
    ctx.beginPath(); ctx.moveTo(100+Math.cos(a)*(major?79:81),100+Math.sin(a)*(major?79:81));
    ctx.lineTo(100+Math.cos(a)*87,100+Math.sin(a)*87);
    ctx.lineWidth=major?1.5:.65; ctx.strokeStyle=major?accent+"ac":primary+"68"; ctx.stroke();
  }
  for (let i=0;i<4;i++) {
    ctx.save();ctx.translate(100,100);ctx.rotate(i*Math.PI/2);
    ctx.beginPath();ctx.moveTo(0,-95);ctx.lineTo(4,-90);ctx.lineTo(0,-85);ctx.lineTo(-4,-90);ctx.closePath();
    ctx.fillStyle=highlight;ctx.fill();ctx.restore();
  }
  ctx.lineCap="round"; ctx.lineJoin="round";
  for (const m of emblem.motif) {
    ctx.save();
    if (m.r) { ctx.translate(100,100);ctx.rotate(m.r*Math.PI/180);ctx.translate(-100,-100); }
    const path = new Path2D(m.p);
    if (m.f != null) {ctx.fillStyle=emblem.colors[m.f];ctx.fill(path);}
    if (m.s != null) {ctx.strokeStyle=emblem.colors[m.s];ctx.lineWidth=m.w||2;ctx.stroke(path);}
    ctx.restore();
  }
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
summon.addEventListener("click",summonFour);
