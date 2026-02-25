// Define um nome para o cache atual. Mude este nome se você atualizar os arquivos cacheados.
const CACHE_NAME = 'kongware-cia-pwa-v1';

// Lista de URLs que o Service Worker deve cachear na instalação.
// Inclua todos os arquivos estáticos importantes para a experiência offline.
const urlsToCache = [
    './', // Cacheia a raiz (geralmente o index.html)
    './index.html',
    './manifest.json',
    './images/logo.png', // Adicione suas logos principais
    './images/logo_word.png',
    './images/logo_letter.png',
    './icons/icon-147x147.png', // Adicione os ícones principais que você criou
    './icons/icon-520x520.png',
    // Adicione outros assets estáticos importantes (CSS, JS específicos, outras imagens)
    // Exemplo: './css/style.css', './js/main.js'
    // URLs de CDNs também podem ser cacheadas, mas esteja ciente de atualizações externas.
    'https://cdn.tailwindcss.com',
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css'
    // Adicione aqui as URLs exatas das fontes do FontAwesome se elas forem carregadas separadamente
];

// Evento de instalação: é disparado quando o Service Worker é registrado pela primeira vez.
self.addEventListener('install', event => {
    console.log('[ServiceWorker] Instalando...');
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('[ServiceWorker] Cache aberto. Cacheando arquivos iniciais:', urlsToCache);
                return cache.addAll(urlsToCache.map(url => new Request(url, { cache: 'reload' })));
            })
            .then(() => {
                console.log('[ServiceWorker] Todos os arquivos foram cacheados com sucesso.');
                return self.skipWaiting(); // Força o Service Worker a se ativar imediatamente
            })
            .catch(error => {
                console.error('[ServiceWorker] Falha ao cachear arquivos durante a instalação:', error);
            })
    );
});

// Evento de ativação: é disparado após a instalação e quando uma nova versão do SW substitui uma antiga.
// Usado para limpar caches antigos.
self.addEventListener('activate', event => {
    console.log('[ServiceWorker] Ativando...');
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('[ServiceWorker] Deletando cache antigo:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => {
            console.log('[ServiceWorker] Cache antigo deletado. Pronto para controlar clientes.');
            return self.clients.claim(); // Permite que o SW controle clientes abertos imediatamente
        })
    );
});

// Evento fetch: intercepta todas as requisições HTTP da página.
// Implementa uma estratégia "cache-first": tenta servir do cache, se não encontrar, busca na rede.
self.addEventListener('fetch', event => {
    // Ignora requisições que não são GET
    if (event.request.method !== 'GET') {
        return;
    }

    event.respondWith(
        caches.match(event.request)
            .then(cachedResponse => {
                // Se a resposta estiver no cache, retorna ela
                if (cachedResponse) {
                    // console.log('[ServiceWorker] Servindo do cache:', event.request.url);
                    return cachedResponse;
                }

                // Se não estiver no cache, busca na rede
                // console.log('[ServiceWorker] Buscando na rede:', event.request.url);
                return fetch(event.request).then(
                    networkResponse => {
                        // Verifica se recebemos uma resposta válida
                        if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic' && networkResponse.type !== 'cors') {
                            return networkResponse;
                        }

                        // Clona a resposta. Uma stream só pode ser consumida uma vez.
                        // Precisamos de uma para o navegador e uma para o cache.
                        const responseToCache = networkResponse.clone();

                        caches.open(CACHE_NAME)
                            .then(cache => {
                                // console.log('[ServiceWorker] Cacheando nova resposta de:', event.request.url);
                                cache.put(event.request, responseToCache);
                            });

                        return networkResponse;
                    }
                ).catch(error => {
                    console.error('[ServiceWorker] Erro ao buscar na rede e cachear:', error, event.request.url);
                    // Você pode retornar uma página offline padrão aqui, se desejar
                    // return caches.match('./offline.html'); 
                });
            })
    );
});
