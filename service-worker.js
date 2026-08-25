// =====================================
// YARPUAL
// SERVICE WORKER
// =====================================

const CACHE_NAME = "yarpual-v1";

const ARQUIVOS = [
    "./",
    "./index.html",
    "./manifest.json",

    // CSS
    "./CSS/style.css",

    // JavaScript
    "./js/app.js",
    "./js/memoria.js",
    "./js/yarpual.js"
];


// =====================================
// INSTALAÇÃO
// =====================================

self.addEventListener("install", event => {

    console.log(
        "Yarpual: Service Worker instalado."
    );

    event.waitUntil(

        caches.open(CACHE_NAME)
            .then(cache => {

                return cache.addAll(ARQUIVOS);

            })

    );

    self.skipWaiting();

});


// =====================================
// ATIVAÇÃO
// =====================================

self.addEventListener("activate", event => {

    console.log(
        "Yarpual: Service Worker ativado."
    );

    event.waitUntil(

        caches.keys()
            .then(chaves => {

                return Promise.all(

                    chaves
                        .filter(chave => {
                            return chave !== CACHE_NAME;
                        })

                        .map(chave => {
                            return caches.delete(chave);
                        })

                );

            })

    );

    self.clients.claim();

});


// =====================================
// FUNCIONAMENTO OFFLINE
// =====================================

self.addEventListener("fetch", event => {

    event.respondWith(

        caches.match(event.request)
            .then(resposta => {

                if (resposta) {
                    return resposta;
                }

                return fetch(event.request);

            })

            .catch(() => {

                return caches.match(
                    "./index.html"
                );

            })

    );

});


// =====================================
// MENSAGEM
// =====================================

console.log(
    "Yarpual Service Worker carregado! 🚀"
);