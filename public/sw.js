/*
 * Service worker del modo sin conexion de GSI A2.
 *
 * Tres caches, con los mismos nombres que usa la app (src/lib/offline/types.ts):
 *  - gsi-offline-pages-v1   HTML de las pantallas que se pueden abrir sin red
 *  - gsi-offline-pdfs-v1    los 174 PDFs del temario
 *  - gsi-offline-assets-v1  JS, CSS, fuentes e imagenes del build actual
 *
 * Reglas:
 *  - Las pantallas se piden a la red primero (asi siempre ves la version
 *    nueva) y, si no hay red, se sirven de la copia guardada.
 *  - Los PDFs y los ficheros del build se sirven del cache primero.
 *  - Los datos que no estan guardados (acciones del servidor, Supabase) no se
 *    tocan: si no hay red, fallan como fallaria cualquier web sin conexion.
 */

const VERSION = "v1";
const PAGES_CACHE = `gsi-offline-pages-${VERSION}`;
const PDFS_CACHE = `gsi-offline-pdfs-${VERSION}`;
const ASSETS_CACHE = `gsi-offline-assets-${VERSION}`;
const KEEP = new Set([PAGES_CACHE, PDFS_CACHE, ASSETS_CACHE]);
const OFFLINE_FALLBACK = "/offline";
const OFFLINE_NAVIGATION_FALLBACK_TYPE = "gsi-a2:offline-navigation-fallback";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(PAGES_CACHE)
      .then((cache) => cache.addAll([OFFLINE_FALLBACK]))
      .catch(() => undefined)
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(
          names
            .filter((name) => name.startsWith("gsi-offline-") && !KEEP.has(name))
            .map((name) => caches.delete(name)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "skip-waiting") {
    void self.skipWaiting();
  }
});

function isPdf(url) {
  return url.pathname.startsWith("/study/") && url.pathname.endsWith(".pdf");
}

function isBuildAsset(url) {
  return url.pathname.startsWith("/_next/static/");
}

function isApiRoute(url) {
  return url.pathname.startsWith("/api/");
}

async function networkFirst(request, cacheName) {
  const cache = await caches.open(cacheName);

  try {
    const response = await fetch(request);

    if (response && response.ok) {
      void cache.put(request, response.clone()).catch(() => undefined);
    }

    return response;
  } catch (error) {
    const cached = await cache.match(request, { ignoreSearch: true });

    if (cached) {
      return cached;
    }

    throw error;
  }
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request, { ignoreSearch: true });

  if (cached) {
    return cached;
  }

  const response = await fetch(request);

  if (response && response.ok) {
    void cache.put(request, response.clone()).catch(() => undefined);
  }

  return response;
}

async function notifyClientToNavigate(event, request) {
  if (!event.clientId) return;

  const client = await self.clients.get(event.clientId);
  if (!client) return;

  const target = new URL(request.url);
  target.searchParams.delete("_rsc");
  client.postMessage({
    type: OFFLINE_NAVIGATION_FALLBACK_TYPE,
    href: `${target.pathname}${target.search}${target.hash}`,
  });
}

self.addEventListener("fetch", (event) => {
  const { request } = event;

  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);

  // La descarga del modo sin conexion guarda las cosas ella misma: aqui solo
  // se deja pasar, para no guardar dos veces lo mismo.
  if (request.headers.get("x-offline-warm") === "1") {
    return;
  }

  // Supabase y cualquier otro dominio: no se tocan.
  if (url.origin !== self.location.origin) {
    return;
  }

  // Datos en vivo de la app: sin cache, para no servir nada viejo.
  if (isApiRoute(url)) {
    return;
  }

  // Navegacion entre pantallas.
  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          return await networkFirst(request, PAGES_CACHE);
        } catch (error) {
          const cache = await caches.open(PAGES_CACHE);
          const cached = await cache.match(request, { ignoreSearch: true });

          if (cached) {
            return cached;
          }

          const fallback = await cache.match(OFFLINE_FALLBACK);
          if (fallback) {
            return fallback;
          }

          throw error;
        }
      })(),
    );
    return;
  }

  // Navegacion interna del router de Next: la respuesta RSC no se cachea.
  // Si falla una navegacion (no una precarga), avisamos a la pagina para que
  // la repita como navegacion completa, que si puede salir de la cache HTML.
  const isRouterData =
    request.headers.get("RSC") === "1" ||
    request.headers.get("Next-Router-Prefetch") === "1" ||
    url.searchParams.has("_rsc");

  if (isRouterData) {
    event.respondWith(
      (async () => {
        try {
          return await fetch(request);
        } catch {
          const isPrefetch = request.headers.get("Next-Router-Prefetch") === "1";
          const isNavigation =
            request.headers.get("RSC") === "1" ||
            url.searchParams.has("_rsc");

          if (!isPrefetch && isNavigation) {
            try {
              await notifyClientToNavigate(event, request);
            } catch {
              // If notifying the page fails, still let Next handle the request error.
            }
          }

          return Response.error();
        }
      })(),
    );
    return;
  }

  if (isPdf(url)) {
    event.respondWith(cacheFirst(request, PDFS_CACHE));
    return;
  }

  if (isBuildAsset(url)) {
    event.respondWith(cacheFirst(request, ASSETS_CACHE));
    return;
  }

  event.respondWith(networkFirst(request, ASSETS_CACHE));
});
