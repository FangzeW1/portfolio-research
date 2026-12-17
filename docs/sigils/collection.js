import { emblems } from "./catalog.js?v=collection-1";
import { paint } from "./emblem-art.js";
import { createCollection } from "./collection-store.js";

const collection=createCollection(emblems);
const grid=document.querySelector("#collection-grid");
const summary=document.querySelector("#collection-summary");
const progress=document.querySelector("#collection-progress");
const toolbar=document.querySelector("#collection-toolbar");
const empty=document.querySelector("#collection-empty");
const notice=document.querySelector("#collection-storage-notice");
const search=document.querySelector("#collection-search");
const rarity=document.querySelector("#collection-rarity");
const noResults=document.querySelector("#collection-no-results");
const pagination=document.querySelector("#collection-pagination");
const previous=document.querySelector("#collection-prev");
const next=document.querySelector("#collection-next");
const pageNumber=document.querySelector("#collection-page-number");
const pageSize=36;
let page=0;

function makeCollectionCard(emblem) {
  const card=document.createElement("article");
  card.className="slot collection-card";
  card.style.setProperty("--emblem",emblem.colors[0]);
  const medallion=document.createElement("span");medallion.className="medallion";
  const canvas=document.createElement("canvas");canvas.width=360;canvas.height=360;canvas.setAttribute("aria-hidden","true");
  medallion.append(canvas);
  const name=document.createElement("h2");name.className="emblem-name";name.textContent=emblem.name;
  const tier=document.createElement("span");tier.className="rarity";tier.dataset.tier=emblem.rarity;tier.textContent=emblem.rarity;
  const meaning=document.createElement("p");meaning.className="meaning";meaning.textContent=emblem.description;
  card.append(medallion,name,tier,meaning);
  paint(canvas,emblem);
  return card;
}
function render() {
  const seen=collection.ids();
  const discovered=emblems.filter(e=>seen.has(e.id));
  const query=search.value.trim().toLocaleLowerCase();
  const filtered=discovered.filter(e=>e.name.toLocaleLowerCase().includes(query)&&(!rarity.value||e.rarity===rarity.value));
  const pages=Math.max(1,Math.ceil(filtered.length/pageSize));
  page=Math.min(Math.max(0,page),pages-1);
  summary.textContent=discovered.length+" of "+emblems.length+" emblems discovered";
  progress.max=emblems.length;progress.value=discovered.length;
  notice.hidden=collection.persistent;
  toolbar.hidden=discovered.length===0;
  empty.hidden=discovered.length!==0;
  noResults.hidden=discovered.length===0||filtered.length!==0;
  grid.replaceChildren(...filtered.slice(page*pageSize,(page+1)*pageSize).map(makeCollectionCard));
  pagination.hidden=pages<=1;
  previous.disabled=page===0;next.disabled=page>=pages-1;
  pageNumber.textContent="Page "+(page+1)+" of "+pages;
}
search.addEventListener("input",()=>{page=0;render();});
rarity.addEventListener("change",()=>{page=0;render();});
previous.addEventListener("click",()=>{page--;render();});
next.addEventListener("click",()=>{page++;render();});
window.addEventListener("storage",render);
window.addEventListener("pageshow",render);
render();
