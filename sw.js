// =================================================================
// 26.12.04：讓頁面可以「安裝成 app」用的 service worker
// 刻意不做離線快取：資料一定要即時，而且每次上傳新版 index.html 不用擔心手機卡在舊版
// =================================================================
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => { /* 不攔截，全部照常走網路 */ });
