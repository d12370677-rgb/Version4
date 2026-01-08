(() => {
"use strict";
const $ = (s) => document.querySelector(s);

const containerBox = $("#containerBox");
const actionBlock = $("#actionBlock");
const resultBlock = $("#resultBlock");
const resultText = $("#resultText");
const afterBtns = $("#afterBtns");

const backBtn = $("#backBtn");
const againBtn = $("#againBtn");
const doneBtn = $("#doneBtn");

function goHome(){ window.location.href = "../index.html"; }
function goEnd(){ window.location.href = "../pages/end.html"; }

let clicks = 0;
const CLICKS_TO_DISAPPEAR = 10;

function reset(){
  clicks = 0;
  containerBox.style.opacity = "1";
  containerBox.style.transform = "scale(1)";
  containerBox.style.pointerEvents = "auto";

  resultBlock.classList.add("hidden");
  afterBtns.classList.add("hidden");
  resultText.classList.remove("show");

  actionBlock.classList.remove("hidden");
}

function showEnd(){
  resultBlock.classList.remove("hidden");
  requestAnimationFrame(() => resultText.classList.add("show"));
  setTimeout(() => afterBtns.classList.remove("hidden"), 1000);
}

containerBox.addEventListener("click", () => {
  clicks += 1;
  const t = Math.min(1, clicks / CLICKS_TO_DISAPPEAR);

  // 越點越淡、越小
  const opacity = 1 - t;
  const scale = 1 - t * 0.08;

  containerBox.style.opacity = String(opacity);
  containerBox.style.transform = `scale(${scale})`;

  if (t >= 1){
    containerBox.style.pointerEvents = "none";
    // 區塊慢慢消失
    actionBlock.classList.add("fadeOut");
    setTimeout(() => {
      actionBlock.classList.add("hidden");
      showEnd();
    }, 520);
  }
});

backBtn.addEventListener("click", goHome);
againBtn.addEventListener("click", () => {
  actionBlock.classList.remove("fadeOut");
  reset();
});
doneBtn.addEventListener("click", goEnd);

})();