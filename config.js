// 這個檔案放「設定」：想調整連線或封面行為，只改這裡，不用動 index.html
const CAPSULE_CONFIG = {

  // ===== 1. 即時同步：網頁直接讀你的 Google 試算表 =====
  // 試算表網址 /d/ 和 /edit 中間那一串就是 sheetId
  sheetId: "1D73XnCDXdtd9nYQUO30Pbz0UBegPSxer8KjfzzzcibM",
  // 表單回覆那個分頁的名稱（在試算表左下角看得到）
  sheetName: "表單回覆 1",
  // 試算表的共用權限必須是「知道連結的任何人都可以檢視」，網頁才讀得到
  // 備用方案：如果上面連不上，可改成「檔案 > 共用 > 發布到網路 > CSV」產生的網址貼在這裡
  csvUrl: "",
  // 每隔幾秒自動檢查一次有沒有新資料（頁面右上角也有「立即更新」按鈕）
  refreshSeconds: 60,

  // ===== 2. 自動抓封面 =====
  // true = 書籍用 Google Books、音樂與電影用 Apple iTunes 自動搜尋；false = 全部關閉
  autoCovers: true,
  // 想有更準的電影／影集海報：到 themoviedb.org 免費註冊後申請 API key，貼在這裡（可留空）
  tmdbApiKey: "",
  // 手動指定封面（優先於自動搜尋）。格式："名稱": "圖片網址或 images/檔名"
  // 填 "" 代表「這個項目不要封面」。名稱要和表單裡填的完全一樣
  coverOverrides: {
    // "落日飛車": "images/sunset-rollercoaster.jpg",
    // "YT: 2026大港開唱現場｜Gummy B x 陳嫺靜：完整演出": "https://img.youtube.com/vi/影片ID/hqdefault.jpg",
  }
};
