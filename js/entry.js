(() => {
"use strict";

const doorBtn = document.getElementById("doorBtn");
if (!doorBtn) return;

// Desktop：hover 只做視覺，click 直接進入
// Touch：第一下點擊先開門（data-open=1），第二下才進入
let armed = false;
const isTouch = window.matchMedia && window.matchMedia("(hover: none)").matches;

function enter(){
  window.location.href = "../index.html";
}

doorBtn.addEventListener("click", () => {
  if (!isTouch){
    enter();
    return;
  }
  if (!armed){
    doorBtn.dataset.open = "1";
    armed = true;
    window.setTimeout(() => {
      doorBtn.dataset.open = "0";
      armed = false;
    }, 1400);
    return;
  }
  enter();
});
})();