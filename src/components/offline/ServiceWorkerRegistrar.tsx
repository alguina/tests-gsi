"use client";

import { useEffect } from "react";
import { syncOfflineQueueOnce } from "@/lib/offline/sync";

export const OFFLINE_SYNCED_EVENT = "gsi-a2:offline-synced";

/**
 * Deja el service worker registrado y sube lo que quede pendiente.
 *
 * Se sube al abrir la app y cada vez que el navegador avisa de que vuelve la
 * red. No pinta nada: las pantallas que quieran enterarse escuchan el evento.
 */
export function ServiceWorkerRegistrar() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) {
      return;
    }

    let cancelled = false;

    void navigator.serviceWorker
      .register("/sw.js", { scope: "/" })
      .then((registration) => registration.update().catch(() => undefined))
      .catch(() => undefined);

    function syncNow() {
      void syncOfflineQueueOnce().then((result) => {
        if (cancelled || result.uploaded === 0) return;
        window.dispatchEvent(
          new CustomEvent(OFFLINE_SYNCED_EVENT, { detail: result }),
        );
      });
    }

    syncNow();
    window.addEventListener("online", syncNow);

    return () => {
      cancelled = true;
      window.removeEventListener("online", syncNow);
    };
  }, []);

  return null;
}
