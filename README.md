# 今日珈琲

用瀏覽器玩的 3D 咖啡廳遊戲：萃取、蒸奶、加料、甩杯、拉花，找回 56 道失傳的飲品，或開店接單賺錢。

**線上玩：https://oah0629.github.io/today-coffee/**

## 在自己電腦上執行

不需要安裝或建置，在這個資料夾開一個靜態伺服器就能玩：

```bash
python3 -m http.server 8000
```

然後打開 http://localhost:8000 。需要網路，Three.js 和字型從 CDN 載入。

## 檔案

| 檔案 | 內容 |
|---|---|
| `index.html` | 畫面結構 |
| `style.css` | 版面與動畫 |
| `data.js` | 食材、配方、歪樓飲品、豆子、升級、客人 |
| `icons.js` | 47 種食材的 SVG 圖示 |
| `scene.js` | 3D 場景、杯子、液體與食材模型 |
| `game.js` | 玩法、評分、音效與音樂、存檔 |

進度存在瀏覽器的 localStorage。
