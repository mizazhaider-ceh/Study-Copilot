const CACHE_NAME = 'study-copilot-v2.4';
const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './manifest.json',
    './images/logo.png',
    './images/profile.png',
    './css/animations.css',
    './css/base.css',
    './css/components.css',
    './css/layout.css',
    './css/markdown.css',
    './css/variables.css',
    './js/main.js',
    './js/config.js',
    './js/state.js',
    './js/features/chatbot.js',
    './js/features/tools.js',
    './js/features/history.js',
    './js/features/progress.js',
    './js/services/api.js',
    './js/services/file-processor.js',
    './js/services/storage.js',
    './js/ui/dom.js',
    './js/ui/modal.js',
    './js/ui/theme.js',
    './js/ui/toast.js'
];

// Install Event: Cache Core Assets
self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS_TO_CACHE);
        })
    );
});

// Activate Event: Clean Old Caches
self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then((keyList) => {
            return Promise.all(
                keyList.map((key) => {
                    if (key !== CACHE_NAME) {
                        return caches.delete(key);
                    }
                })
            );
        })
    );
});

// Fetch Event: Network First, then Cache (for API calls), Cache First for assets
self.addEventListener('fetch', (e) => {
    // API calls should bypass cache or handle specifically
    if (e.request.url.includes('api.cerebras.ai') || e.request.url.includes('generativelanguage.googleapis.com')) {
        return; // Let browser handle API calls directly
    }

    e.respondWith(
        caches.match(e.request).then((response) => {
            return response || fetch(e.request);
        })
    );
});
