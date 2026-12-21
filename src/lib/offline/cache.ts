"use client";

import {
  OFFLINE_CACHE_ASSETS,
  OFFLINE_CACHE_NAMES,
  OFFLINE_CACHE_PAGES,
  OFFLINE_CACHE_PDFS,
} from "@/lib/offline/types";

/**
 * Lo que se guarda en Cache Storage: el HTML de las pantallas y los PDFs del
 * temario. Los nombres de cache son los mismos que usa el service worker
 * (`public/sw.js`), y ese es el unico contrato entre los dos.
 */

export type CacheMeasurement = {
  pages: { count: number; bytes: number };
  pdfs: { count: number; bytes: number };
  assets: { count: number; bytes: number };
  totalBytes: number;
};

export function isCacheStorageAvailable(): boolean {
  return typeof window !== "undefined" && "caches" in window;
}

function responseBytes(response: Response): number {
  const header = response.headers.get("content-length");
  const parsed = header ? Number(header) : NaN;

  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

async function putInCache(cacheName: string, url: string): Promise<number> {
  const cache = await caches.open(cacheName);
  const response = await fetch(url, {
    cache: "no-store",
    credentials: "same-origin",
    headers: { "x-offline-warm": "1" },
  });

  if (!response.ok) {
    throw new Error(`DOWNLOAD_FAILED:${url}:${response.status}`);
  }

  const bytes = responseBytes(response) || (await response.clone().blob()).size;
  await cache.put(new Request(url), response);

  return bytes;
}

export async function measureCaches(): Promise<CacheMeasurement> {
  const empty = { count: 0, bytes: 0 };
  const result: CacheMeasurement = {
    pages: { ...empty },
    pdfs: { ...empty },
    assets: { ...empty },
    totalBytes: 0,
  };

  if (!isCacheStorageAvailable()) {
    return result;
  }

  const targets: { name: string; key: "pages" | "pdfs" | "assets" }[] = [
    { name: OFFLINE_CACHE_PAGES, key: "pages" },
    { name: OFFLINE_CACHE_PDFS, key: "pdfs" },
    { name: OFFLINE_CACHE_ASSETS, key: "assets" },
  ];

  for (const target of targets) {
    if (!(await caches.has(target.name))) continue;

    const cache = await caches.open(target.name);
    const requests = await cache.keys();
    let bytes = 0;

    for (const request of requests) {
      const response = await cache.match(request);
      if (!response) continue;
      bytes += responseBytes(response) || (await response.clone().blob()).size;
    }

    result[target.key] = { count: requests.length, bytes };
    result.totalBytes += bytes;
  }

  return result;
}

export async function warmRoutes(
  routes: string[],
  onEach: (done: number, total: number) => void,
  concurrency = 3,
): Promise<{ done: number; failed: string[] }> {
  let done = 0;
  const failed: string[] = [];
  const queue = [...routes];

  async function worker() {
    for (;;) {
      const route = queue.shift();
      if (!route) return;

      try {
        await putInCache(OFFLINE_CACHE_PAGES, route);
      } catch {
        failed.push(route);
      } finally {
        done += 1;
        onEach(done, routes.length);
      }
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(concurrency, routes.length || 1) }, worker),
  );

  return { done, failed };
}

export async function cachePdfs(
  pdfs: string[],
  onEach: (done: number, total: number) => void,
  concurrency = 4,
): Promise<{ done: number; bytes: number; failed: string[] }> {
  let done = 0;
  let bytes = 0;
  const failed: string[] = [];
  const queue = [...pdfs];

  async function worker() {
    for (;;) {
      const pdf = queue.shift();
      if (!pdf) return;

      try {
        bytes += await putInCache(OFFLINE_CACHE_PDFS, pdf);
      } catch {
        failed.push(pdf);
      } finally {
        done += 1;
        onEach(done, pdfs.length);
      }
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(concurrency, pdfs.length || 1) }, worker),
  );

  return { done, bytes, failed };
}

export async function clearOfflineCaches(): Promise<void> {
  if (!isCacheStorageAvailable()) return;

  for (const name of OFFLINE_CACHE_NAMES) {
    await caches.delete(name);
  }
}

export async function isCached(url: string): Promise<boolean> {
  if (!isCacheStorageAvailable()) return false;

  for (const name of OFFLINE_CACHE_NAMES) {
    if (!(await caches.has(name))) continue;
    const cache = await caches.open(name);
    const match = await cache.match(new Request(url), { ignoreSearch: true });
    if (match) return true;
  }

  return false;
}
