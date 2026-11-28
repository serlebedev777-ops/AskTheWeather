// Служебный файл для установки приложения. Ничего не кэширует: сайт всегда загружается свежим.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
