(() => {
"use strict";
const clamp01 = (v)=>Math.min(1,Math.max(0,v));
const clamp = (v,a,b)=>Math.min(b,Math.max(a,v));
const root=document.getElementById("corridor");
const midImg=document.getElementById("midDoor");
if(!root||!midImg) return;

const IMG={closed:"assets/door_closed.png",half:"assets/door_half.png",open:"assets/door_open.png"};
const A_END=0.62, B_END=0.82, MAX_P=1.12;
let targetP=0, p=0;
const WHEEL_SENS=0.00135;
let lastDoor="";

function setDoor(doorP){
  let key="closed";
  if(doorP>=0.66) key="open";
  else if(doorP>=0.33) key="half";
  if(key!==lastDoor){ lastDoor=key; midImg.src=IMG[key]; }
}

function render(progress){
  const cp=clamp(progress,0,MAX_P);
  const approach=clamp01(cp/A_END);
  const doorP = cp<=A_END ? 0 : cp>=B_END ? 1 : (cp-A_END)/(B_END-A_END);
  const enter = cp<=B_END ? 0 : clamp01((cp-B_END)/(MAX_P-B_END));
  root.style.setProperty("--p",cp.toFixed(4));
  root.style.setProperty("--approach",approach.toFixed(4));
  root.style.setProperty("--door",doorP.toFixed(4));
  root.style.setProperty("--enter",enter.toFixed(4));
  setDoor(doorP);
}

function tick(){
  p += (targetP - p) * 0.12;
  if(Math.abs(targetP-p)<0.0002) p=targetP;
  render(p);
  requestAnimationFrame(tick);
}

function onWheel(e){
  e.preventDefault();
  targetP = clamp(targetP + e.deltaY * WHEEL_SENS, 0, MAX_P);
}

let touchY=null;
function onTouchStart(e){ if(e.touches?.length) touchY=e.touches[0].clientY; }
function onTouchMove(e){
  if(touchY==null||!e.touches?.length) return;
  e.preventDefault();
  const y=e.touches[0].clientY;
  const dy=touchY - y;
  touchY=y;
  targetP = clamp(targetP + dy*0.0022, 0, MAX_P);
}
function onTouchEnd(){ touchY=null; }

window.addEventListener("wheel",onWheel,{passive:false});
window.addEventListener("touchstart",onTouchStart,{passive:true});
window.addEventListener("touchmove",onTouchMove,{passive:false});
window.addEventListener("touchend",onTouchEnd,{passive:true});



window.addEventListener("keydown",(e)=>{
  if(e.key==="ArrowDown"||e.key==="PageDown") targetP=clamp(targetP+0.035,0,MAX_P);
  if(e.key==="ArrowUp"||e.key==="PageUp") targetP=clamp(targetP-0.035,0,MAX_P);
  if(e.key==="Home") targetP=0;
  if(e.key==="End") targetP=MAX_P;
});

render(0);
requestAnimationFrame(tick);
})();