const CACHE_NAME = 'tokushima-typing-v1';
const ASSETS = [
    './',
    './index.html',
    './manifest.json',
    './css/variables.css',
    './css/main.css',
    './css/map.css',
    './css/game.css',
    './js/romaji-dict.js',
    './js/save-manager.js',
    './js/typing-system.js',
    './js/game-engine.js',
    './js/ui-manager.js',
    './js/app.js',
    './assets/images/map-bg.png',
    './assets/images/main-character.png',
    './assets/images/game-bg.png',
    './assets/images/dancers.png'
];

self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    );
});

self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((res) => res || fetch(e.request))
    );
});
