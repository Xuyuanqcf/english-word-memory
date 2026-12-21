self.importScripts("./data/audio-manifest.js");

const CACHE_NAME = "english-word-memory-v32";
const APP_SHELL = [
  "./",
  "./index.html",
  "./assets/app.css",
  "./assets/app.js",
  "./data/lexicon.js",
  "./data/unit4-innovation.js",
  "./data/word-knowledge.js",
  "./data/unit4-knowledge.js",
  "./data/audio-manifest.js",
  "./assets/icon.svg",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./manifest.webmanifest",
  "./assets/geist-400.ttf",
  "./assets/geist-500.ttf",
  "./assets/geist-700.ttf",
];
const AUDIO_ASSETS = [
  ...Object.values(globalThis.WORD_AUDIO?.words || {}),
  ...Object.values(globalThis.WORD_AUDIO?.examples || {}),
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      // 版本升级时必须绕过浏览器 HTTP 缓存，否则可能出现新词库搭配旧辨析文件的混合版本。
      for (const url of APP_SHELL) {
        const response = await fetch(new Request(url, { cache: "reload" }));
        if (!response.ok) throw new Error(`预缓存失败：${url} (${response.status})`);
        await cache.put(url, response);
      }
      await self.skipWaiting();
    }),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then(
      (cached) =>
        cached ||
        fetch(event.request).then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        }),
    ),
  );
});

self.addEventListener("message", (event) => {
  if (event.data?.type !== "CACHE_AUDIO") return;
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (let index = 0; index < AUDIO_ASSETS.length; index += 20) {
        await cache.addAll(AUDIO_ASSETS.slice(index, index + 20));
      }
    }).catch(() => {
      // 按需播放时普通 fetch 仍会继续缓存已经访问过的音频。
    }),
  );
});
