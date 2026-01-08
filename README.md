# Emotion Court - Option A
- 固定 100vw/100vh（頁面永遠不往下滑）
- 滾輪/觸控滑動只控制 progress（非 scroll）
- 視差推進 -> 開門（關/半/全）-> 進門後中央淡入「情緒法院」+ 兩個按鈕（上下）

## 常改參數
`js/parallax.js`
- WHEEL_SENS：滾動速度
- A_END / B_END：推進與開門分段節奏
- MAX_P：進門後停留距離


### 新增入口關門頁
- 結束後會導向 `pages/entry.html`（滑鼠靠近門會微開，點擊才進入主視差 `index.html`）。
