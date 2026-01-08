(() => {
"use strict";
const go=(p)=>{ window.location.href=p; };
document.getElementById("btnWrite")?.addEventListener("click",()=>go("pages/write.html"));
document.getElementById("btnAction")?.addEventListener("click",()=>go("pages/action.html"));
})();