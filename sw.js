const scope = self.registration.scope;
const prefix = `markdown-viewer:${scope}:`;
const cacheName = `${prefix}v10`;
const sharesName = `markdown-viewer-shares:${scope}`;
const url = path => new URL(path, scope).href;
const viewer = url('index.html');
const assets = [viewer, url('manifest.webmanifest'), url('icon-192.png'), url('icon-512.png')];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(assets.map(asset => new Request(asset, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function importSharedFile(request) {
  const redirect = id => Response.redirect(`${viewer}?shared=${id}`, 303);
  const maxSize = 8 * 1024 * 1024;
  if (Number(request.headers.get('Content-Length')) > maxSize + 65536) return redirect('invalid');
  try {
    const files = (await request.formData()).getAll('markdown');
    const file = files[0];
    if (files.length !== 1 || !(file instanceof File) || !/\.(md|markdown)$/i.test(file.name) || file.size > maxSize) {
      return redirect('invalid');
    }
    const cache = await caches.open(sharesName);
    const now = Date.now();
    for (const key of await cache.keys()) {
      const entry = await cache.match(key);
      if (now - Number(entry?.headers.get('X-Markdown-Shared-At')) > 10 * 60_000) await cache.delete(key);
    }
    const id = crypto.randomUUID();
    await cache.put(url(`shared-files/${id}`), new Response(file, { headers: {
      'X-Markdown-Filename': encodeURIComponent(file.name),
      'X-Markdown-Shared-At': String(now)
    } }));
    return redirect(id);
  } catch {
    return redirect('invalid');
  }
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method === 'POST' && request.url === url('share-markdown')) {
    event.respondWith(importSharedFile(request));
    return;
  }
  if (request.method !== 'GET') return;
  const page = new URL(request.url);
  page.search = '';
  if (request.mode === 'navigate' && [scope, viewer].includes(page.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(cacheName);
      try {
        const response = await fetch(request, { cache: 'no-cache' });
        if (response.ok && !response.redirected) await cache.put(viewer, response.clone());
        return response;
      } catch {
        return await cache.match(viewer) || Response.error();
      }
    })());
  } else if (assets.includes(request.url)) {
    event.respondWith(caches.open(cacheName).then(async cache => await cache.match(request) || fetch(request)));
  }
});
