export function paint(canvas, emblem) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.scale(canvas.width/200,canvas.height/200);
  const [primary, accent=primary, highlight=accent] = emblem.colors;
  const circle = (r, color, width) => {
    ctx.beginPath(); ctx.arc(100,100,r,0,Math.PI*2);
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
  };
  if (emblem.id === "nothing") {
    for(let i=0;i<12;i++){
      ctx.save();ctx.globalAlpha=.12+.65*(1-i/12);
      const a=i*Math.PI/6;
      ctx.beginPath();ctx.arc(100,100,92,a-.21,a+.21);
      ctx.strokeStyle=accent;ctx.lineWidth=1.5;ctx.stroke();
      ctx.beginPath();ctx.moveTo(100+Math.cos(a)*78,100+Math.sin(a)*78);
      ctx.lineTo(100+Math.cos(a)*84,100+Math.sin(a)*84);
      ctx.strokeStyle=highlight;ctx.stroke();ctx.restore();
    }
    ctx.setLineDash([15,8,3,12]);circle(72,primary+"50",1);ctx.setLineDash([]);
    for(const m of emblem.motif){ctx.strokeStyle=emblem.colors[m.s]+"80";ctx.lineWidth=m.w;ctx.stroke(new Path2D(m.p));}
    return;
  }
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
  if (["Epic","Mythic","Transcendent"].includes(emblem.rarity)) {
    const ornate = emblem.rarity !== "Epic";
    for (let i=0;i<4;i++) {
      ctx.save(); ctx.translate(100,100); ctx.rotate(Math.PI/4+i*Math.PI/2);
      ctx.beginPath(); ctx.moveTo(0,-96); ctx.lineTo(3,-92); ctx.lineTo(0,-88); ctx.lineTo(-3,-92); ctx.closePath();
      ctx.strokeStyle=highlight+"bd"; ctx.lineWidth=1; ctx.stroke();
      if (ornate) { ctx.fillStyle=highlight+"80"; ctx.fill(); }
      ctx.restore();
    }
    if (ornate) {
      ctx.save(); ctx.shadowColor=accent; ctx.shadowBlur=5;
      circle(97,accent+"65",.9); ctx.restore();
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4;
        ctx.beginPath();ctx.arc(100,100,95,a-.12,a+.12);
        ctx.strokeStyle=highlight+"a0";ctx.lineWidth=1.2;ctx.stroke();
      }
    }
    if(emblem.rarity==="Transcendent") {
      circle(99,highlight+"a0",1);
      if(emblem.id==="everything"){
        for(let i=0;i<12;i++){
          ctx.save();ctx.translate(100,100);ctx.rotate(i*Math.PI/6);
          ctx.beginPath();ctx.moveTo(0,-98);ctx.lineTo(3,-94);ctx.lineTo(0,-90);ctx.lineTo(-3,-94);ctx.closePath();
          ctx.fillStyle=emblem.colors[i%3];ctx.fill();ctx.restore();
        }
      }
    }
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
