"use client";

import { useEffect } from "react";
import { useProfile } from "@/components/profile/ProfileProvider";
import { flushStudyProgressQueue, syncStudyProgressOnce } from "@/lib/studyProgressSync";

/**
 * Deja el avance de lectura de este aparato igual al de los demas.
 *
 * Se sincroniza al abrir la app, al cambiar de perfil, al volver la red y al
 * volver a la pestana; ademas se sube lo pendiente al cerrar. No pinta nada: lo
 * que cambia lo escribe en localStorage, que es de donde leen las pantallas.
 */
export function StudyProgressSync() {
  const { profile } = useProfile();
  const profileId = profile?.id;

  useEffect(() => {
    if (!profileId) return;

    const id: string = profileId;
    let cancelled = false;

    function syncNow() {
      if (cancelled) return;
      void syncStudyProgressOnce(id).catch(() => undefined);
    }

    function flushNow() {
      if (cancelled) return;
      void flushStudyProgressQueue().catch(() => undefined);
    }

    function handleVisibility() {
      if (document.visibilityState === "visible") syncNow();
    }

    syncNow();
    window.addEventListener("online", syncNow);
    window.addEventListener("focus", syncNow);
    window.addEventListener("pagehide", flushNow);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      cancelled = true;
      window.removeEventListener("online", syncNow);
      window.removeEventListener("focus", syncNow);
      window.removeEventListener("pagehide", flushNow);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [profileId]);

  return null;
}
