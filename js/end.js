(() => {
"use strict";
const stage = document.getElementById("endStage");
if(!stage) return;

setTimeout(() => stage.classList.add("closing"), 250);
setTimeout(() => {
  try{ localStorage.setItem("emotionCourt_showReentry","1"); }catch(e){}
  window.location.href = "../pages/entry.html";
}, 1700);
})();