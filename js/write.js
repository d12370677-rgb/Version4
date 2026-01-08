(() => {
  "use strict";

  const $ = (s) => document.querySelector(s);

  const writePanel = $("#writePanel");
  const writeEndPanel = $("#writeEndPanel");

  const formBlock = $("#formBlock");
  const textarea = $("#textInput");

  const submitBtn = $("#submitBtn");
  const backBtn = $("#backBtn");
  const againBtn = $("#againBtn");
  const doneBtn = $("#doneBtn");

  const FADE_MS = 1250; // 與 CSS transition 對齊

  function goHome() {
    window.location.href = "../index.html";
  }

  function goEnd() {
    window.location.href = "../pages/end.html";
  }

  function showEndPanel() {
    writeEndPanel.classList.remove("hidden");
    writeEndPanel.classList.add("fadeIn");
  }

  function reset() {
    // 回到書寫
    textarea.value = "";
    writeEndPanel.classList.add("hidden");
    writeEndPanel.classList.remove("fadeIn");

    writePanel.classList.remove("hidden");
    writePanel.classList.remove("fadeOut");

    // 重新 focus
    setTimeout(() => textarea.focus(), 0);
  }

  submitBtn.addEventListener("click", () => {
    // 整個書寫區淡出（含標題/說明/輸入框）
    writePanel.classList.add("fadeOut");

    setTimeout(() => {
      writePanel.classList.add("hidden");
      showEndPanel();
    }, FADE_MS);
  });

  backBtn.addEventListener("click", goHome);
  againBtn.addEventListener("click", reset);
  doneBtn.addEventListener("click", goEnd);

  // 進入頁面就 focus
  setTimeout(() => textarea && textarea.focus(), 0);
})();
