// stránka funguje i bez signálu: data s číslem verze z paměti, úvod ze sítě a teprve když nejde, z paměti
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.endsWith('.bin') && u.search) e.respondWith((async () => { const c = await caches.open('ar'), m = await c.match(e.request); if (m) return m; const r = await fetch(e.request); if (r.ok) { for (const k of await c.keys()) if (new URL(k.url).pathname === u.pathname) await c.delete(k); await c.put(e.request, r.clone()); } return r; })());
  else if (e.request.mode === 'navigate') e.respondWith((async () => { const c = await caches.open('ar'); try { const r = await fetch(e.request, { signal: AbortSignal.timeout(8000) }); if (r.ok) await c.put(u.pathname, r.clone()); return r; } catch (x) { return await c.match(u.pathname) || Response.error(); } })());
});
