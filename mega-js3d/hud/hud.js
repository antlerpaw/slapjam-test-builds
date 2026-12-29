/* Mega JS3D HUD — Die Again Saint. Vanilla, no deps.
   MegaHUD.init(rootEl) · .set({hp,saint,time,stars,combo}) 0..1 bars, time seconds
   .toast(title,sub) · .boss(name,frac|null) · .map({x,y,ghost:{x,y},goal:{x,y}}) 0..1
   .hurt() · .flash() · events: hud:slash {angle,power} hud:pause hud:sound */
(function(){
"use strict";
const $=(s,r)=>r.querySelector(s);
const starSVG='<svg viewBox="0 0 24 24" width="24" height="24"><path fill="#ffc94d" stroke="#e89b1c" stroke-width="1.6" stroke-linejoin="round" d="M12 2.6l2.8 5.9 6.5.8-4.8 4.5 1.3 6.4L12 17l-5.8 3.2 1.3-6.4L2.7 9.3l6.5-.8z"/></svg>';
const slashSVG='<svg viewBox="0 0 24 24" fill="none" stroke="#fff7ea" stroke-width="2.6" stroke-linecap="round"><path d="M4 20C9 15 15 9 20 4"/><path d="M14 4h6v6" opacity=".65"/></svg>';
const pauseSVG='<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1.6"/><rect x="14" y="5" width="4" height="14" rx="1.6"/></svg>';
const soundSVG='<svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4.5v-13L8 10H4z"/><path d="M16 9.5a4 4 0 010 5M18.5 7a7.5 7.5 0 010 10" fill="none" stroke="#3a2440" stroke-width="2" stroke-linecap="round"/></svg>';

const HTML=`
<canvas class="hud-trail"></canvas>
<div class="hud-vignette"></div><div class="hud-flash"></div>
<div class="hud-top">
  <div class="hud-bars">
    <div class="bar hp glass"><div class="fill" style="width:100%"></div><div class="tag">♥ LIFE</div></div>
    <div class="bar saint glass"><div class="fill" style="width:0%"></div><div class="tag">✦ SAINT</div></div>
  </div>
  <div class="hud-timer glass">
    <svg viewBox="0 0 92 92"><circle class="ring-bg" cx="46" cy="46" r="40"/><circle class="ring" cx="46" cy="46" r="40"/></svg>
    <div><div class="num">10</div><div class="sub">SECONDS</div></div>
  </div>
  <div class="hud-right">
    <div class="hud-map glass"><canvas width="208" height="208"></canvas><div class="north">⛩</div></div>
    <div class="hud-stars glass"><span class="star">${starSVG}</span><span class="count">0</span></div>
    <div class="hud-combo"></div>
  </div>
</div>
<div class="hud-toast glass"><div class="t-stamp">✦</div><div class="t-title"></div><div class="t-sub"></div></div>
<div class="hud-boss"><div class="name"></div><div class="bar glass"><div class="fill" style="width:100%"></div></div></div>
<div class="hud-btns"><button class="hud-btn" data-act="pause" aria-label="Pause">${pauseSVG}</button></div>
<div class="hud-btns right"><button class="hud-btn" data-act="sound" aria-label="Sound">${soundSVG}</button></div>
<div class="hud-drag glass ready"><span class="grip">${slashSVG}</span>
  <span class="hint">drag to slash<small>SWIPE · THEN LET GO</small></span></div>`;

let R,els,state={hp:1,saint:0,time:10,stars:0,combo:0},
    mapState={x:.5,y:.85,ghost:{x:.72,y:.4},goal:{x:.5,y:.1}},
    toastTimer=0,lastStars=0;
const clamp01=v=>Math.max(0,Math.min(1,v));

function drawMap(){
  const c=els.map.getContext("2d"),W=208,H=208;c.clearRect(0,0,W,H);
  c.fillStyle="#dff3e4";c.beginPath();c.arc(104,104,104,0,7);c.fill();
  c.strokeStyle="rgba(108,74,176,.35)";c.lineWidth=10;c.lineCap="round";
  c.beginPath();c.moveTo(104,196);c.bezierCurveTo(60,150,150,120,104,24);c.stroke();
  const dot=(p,col,r,ring)=>{c.beginPath();c.arc(p.x*W,p.y*H,r,0,7);c.fillStyle=col;c.fill();
    if(ring){c.lineWidth=4;c.strokeStyle="#fff7ea";c.stroke();}};
  dot(mapState.goal,"#d63d6e",11,true);            // torii goal
  dot(mapState.ghost,"rgba(47,191,174,.85)",9,true); // ghost guardian
  dot(mapState,"#3a2440",10,true);                  // hero
  c.beginPath();c.arc(mapState.x*W,mapState.y*H,17,0,7);
  c.strokeStyle="rgba(255,93,143,.7)";c.lineWidth=4;c.stroke();
}
function render(){
  els.hp.style.width=(clamp01(state.hp)*100)+"%";
  els.hpBar.classList.toggle("low",state.hp<=.28);
  els.saint.style.width=(clamp01(state.saint)*100)+"%";
  const t=Math.max(0,state.time),C=2*Math.PI*40;
  els.ring.style.strokeDasharray=C;
  els.ring.style.strokeDashoffset=C*(1-clamp01(t/10));
  els.num.textContent=Math.ceil(t);
  els.timer.classList.toggle("danger",t<=3.05&&t>0);
  if(state.stars!==lastStars){lastStars=state.stars;
    els.starsBox.classList.remove("bump");void els.starsBox.offsetWidth;
    els.starsBox.classList.add("bump");}
  els.count.textContent=state.stars;
  els.combo.textContent=state.combo>=2?("COMBO ×"+state.combo):"";
  drawMap();
}
function toast(title,sub){
  els.tTitle.textContent=title;els.tSub.textContent=sub||"";
  els.toast.classList.add("show");clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>els.toast.classList.remove("show"),2200);
}
function boss(name,frac){
  if(frac==null){els.boss.classList.remove("show");return;}
  els.bossName.textContent=name||"GUARDIAN";
  els.bossFill.style.width=(clamp01(frac)*100)+"%";
  els.boss.classList.add("show");
}
function hurt(){els.vig.classList.add("on");setTimeout(()=>els.vig.classList.remove("on"),260);}
function flash(){els.flashEl.style.transition="none";els.flashEl.style.opacity=.75;
  requestAnimationFrame(()=>{els.flashEl.style.transition="opacity .45s";els.flashEl.style.opacity=0;});}

function initDrag(){
  const pill=els.drag,trail=els.trail,ctx=trail.getContext("2d");
  let down=null,pts=[];
  const size=()=>{trail.width=R.clientWidth*devicePixelRatio;trail.height=R.clientHeight*devicePixelRatio;};
  size();addEventListener("resize",size);
  pill.addEventListener("pointerdown",e=>{down={x:e.clientX,y:e.clientY,t:performance.now()};
    pts=[down];pill.setPointerCapture(e.pointerId);pill.classList.remove("ready");});
  pill.addEventListener("pointermove",e=>{if(!down)return;
    pts.push({x:e.clientX,y:e.clientY});
    const r=R.getBoundingClientRect(),d=devicePixelRatio;
    ctx.clearRect(0,0,trail.width,trail.height);
    ctx.strokeStyle="rgba(255,201,77,.9)";ctx.lineWidth=7*d;ctx.lineCap="round";ctx.lineJoin="round";
    ctx.beginPath();pts.forEach((p,i)=>{const x=(p.x-r.left)*d,y=(p.y-r.top)*d;
      i?ctx.lineTo(x,y):ctx.moveTo(x,y);});ctx.stroke();});
  const end=e=>{if(!down)return;
    const dx=e.clientX-down.x,dy=e.clientY-down.y,dist=Math.hypot(dx,dy);
    ctx.clearRect(0,0,trail.width,trail.height);down=null;pts=[];
    if(dist>28)R.dispatchEvent(new CustomEvent("hud:slash",
      {detail:{angle:Math.atan2(dy,dx),power:clamp01(dist/260)}}));
    pill.classList.add("ready");};
  pill.addEventListener("pointerup",end);pill.addEventListener("pointercancel",end);
}
function init(root){
  R=root;R.id="mega-hud";R.innerHTML=HTML;
  els={hp:$(".bar.hp .fill",R),hpBar:$(".bar.hp",R),saint:$(".bar.saint .fill",R),
    timer:$(".hud-timer",R),ring:$(".ring",R),num:$(".num",R),map:$(".hud-map canvas",R),
    starsBox:$(".hud-stars",R),count:$(".hud-stars .count",R),combo:$(".hud-combo",R),
    toast:$(".hud-toast",R),tTitle:$(".t-title",R),tSub:$(".t-sub",R),
    boss:$(".hud-boss",R),bossName:$(".hud-boss .name",R),bossFill:$(".hud-boss .fill",R),
    drag:$(".hud-drag",R),trail:$(".hud-trail",R),vig:$(".hud-vignette",R),flashEl:$(".hud-flash",R)};
  R.querySelectorAll(".hud-btn").forEach(b=>b.addEventListener("click",()=>
    R.dispatchEvent(new CustomEvent("hud:"+b.dataset.act))));
  initDrag();render();
  return api;
}
const api={init,toast,boss,hurt,flash,
  set(patch){Object.assign(state,patch);render();},
  map(patch){Object.assign(mapState,patch);drawMap();},
  get state(){return{...state};}};
window.MegaHUD=api;
})();
