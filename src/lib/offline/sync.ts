"use client";

import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { countQueue, listQueue, removeQueueItem } from "@/lib/offline/idb";
import { flushReportQueue } from "@/lib/questionReports";

/**
 * Subida de las sesiones hechas sin red.
 *
 * El id de cada sesion lo genero el navegador, asi que subir dos veces la
 * misma sesion no duplica nada: todo va con upsert sobre ese id y sobre
 * (sesion, pregunta). Si la conexion se corta a medias, la sesion se queda en
 * la cola y el siguiente intento la termina.
 *
 * Los reportes de preguntas viajan en la misma pasada, en su propia cola.
 */

export type SyncResult = {
  uploaded: number;
  failed: number;
  pending: number;
  skipped: boolean;
  reportsUploaded: number;
  reportsPending: number;
};

export async function flushOfflineQueue(): Promise<SyncResult> {
  const pending = await countQueue().catch(() => 0);

  if (typeof navigator !== "undefined" && !navigator.onLine) {
    const reports = await flushReportQueue();
    return {
      uploaded: 0,
      failed: 0,
      pending,
      skipped: true,
      reportsUploaded: 0,
      reportsPending: reports.pending,
    };
  }

  const reports = await flushReportQueue();

  if (pending === 0) {
    return {
      uploaded: 0,
      failed: 0,
      pending: 0,
      skipped: reports.skipped,
      reportsUploaded: reports.uploaded,
      reportsPending: reports.pending,
    };
  }

  let supabase;

  try {
    supabase = createBrowserSupabaseClient();
  } catch {
    return {
      uploaded: 0,
      failed: 0,
      pending,
      skipped: true,
      reportsUploaded: reports.uploaded,
      reportsPending: reports.pending,
    };
  }

  const queue = await listQueue();
  let uploaded = 0;
  let failed = 0;

  for (const item of queue) {
    try {
      const sessionWrite = await supabase
        .from("test_sessions")
        .upsert(item.session, { onConflict: "id" });

      if (sessionWrite.error) {
        throw new Error(sessionWrite.error.message);
      }

      if (item.sessionQuestions.length) {
        const questionsWrite = await supabase
          .from("session_questions")
          .upsert(item.sessionQuestions, {
            onConflict: "session_id,question_id",
          });

        if (questionsWrite.error) {
          throw new Error(questionsWrite.error.message);
        }
      }

      if (item.attempts.length) {
        const attemptsWrite = await supabase
          .from("attempts")
          .upsert(item.attempts, { onConflict: "session_id,question_id" });

        if (attemptsWrite.error) {
          throw new Error(attemptsWrite.error.message);
        }
      }

      await removeQueueItem(item.id);
      uploaded += 1;
    } catch {
      failed += 1;
    }
  }

  return {
    uploaded,
    failed,
    pending: await countQueue().catch(() => pending - uploaded),
    skipped: false,
    reportsUploaded: reports.uploaded,
    reportsPending: reports.pending,
  };
}

let syncInFlight: Promise<SyncResult> | null = null;

/** Una sola subida a la vez: la llama el aviso de "vuelve la red" y la app al abrirse. */
export function syncOfflineQueueOnce(): Promise<SyncResult> {
  if (!syncInFlight) {
    syncInFlight = flushOfflineQueue().finally(() => {
      syncInFlight = null;
    });
  }

  return syncInFlight;
}
