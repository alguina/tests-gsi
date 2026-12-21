"use client";

import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import {
  enqueueReport,
  listReports,
  removeReport,
} from "@/lib/offline/idb";

/**
 * Reportes de preguntas ("esto está mal").
 *
 * Se guardan en `question_quality_flags`, la tabla de avisos de calidad que ya
 * existe: una fila por pregunta y motivo, con todo lo necesario para revisar
 * la pregunta después contra el temario (enunciado, tema oficial, motivo,
 * nota y las opciones tal y como se ven).
 *
 * El reporte se apunta primero en el dispositivo y se sube enseguida si hay
 * red; si no, se queda en la cola y sube con el resto (el id del navegador
 * hace que subirlo dos veces no duplique nada).
 */

export type QuestionReportReason =
  | "respuesta_incorrecta"
  | "opcion_rota"
  | "tema_equivocado"
  | "enunciado"
  | "otra";

export type QuestionReportReasonOption = {
  id: QuestionReportReason;
  /** Etiqueta que se guarda en la base, para leerla sin depender del idioma. */
  label: string;
  /** Clave de traducción para el botón de la app. */
  labelKey: string;
};

export const QUESTION_REPORT_REASONS: QuestionReportReasonOption[] = [
  {
    id: "respuesta_incorrecta",
    label: "Respuesta incorrecta",
    labelKey: "report.reasonWrongAnswer",
  },
  {
    id: "opcion_rota",
    label: "Opción vacía o rota",
    labelKey: "report.reasonBrokenOption",
  },
  {
    id: "tema_equivocado",
    label: "Tema equivocado",
    labelKey: "report.reasonWrongTopic",
  },
  {
    id: "enunciado",
    label: "Enunciado mal",
    labelKey: "report.reasonBadWording",
  },
  {
    id: "otra",
    label: "Otra",
    labelKey: "report.reasonOther",
  },
];

export function findReportReason(
  id: QuestionReportReason,
): QuestionReportReasonOption {
  return (
    QUESTION_REPORT_REASONS.find((reason) => reason.id === id) ??
    QUESTION_REPORT_REASONS[QUESTION_REPORT_REASONS.length - 1]
  );
}

export type QuestionReportInput = {
  questionId: string;
  questionText: string;
  tema: string | null;
  temaTitulo: string | null;
  motivo: QuestionReportReason;
  nota?: string | null;
  opciones: string[];
  respuestaMarcada?: string | null;
  respuestaMarcadaTexto?: string | null;
  perfil?: string | null;
};

export type QuestionReportRow = {
  question_id: string;
  flag_type: string;
  severity: "warning";
  details: Record<string, unknown>;
  reviewed: boolean;
};

export type QuestionReportQueueItem = {
  id: string;
  createdAt: string;
  row: QuestionReportRow;
};

export const REPORT_FLAG_PREFIX = "reporte_";

function cleanText(value: string | null | undefined, max: number): string | null {
  const clean = (value ?? "").replace(/\s+/g, " ").trim();
  if (!clean) {
    return null;
  }

  return clean.length > max ? `${clean.slice(0, max - 1)}…` : clean;
}

export function buildReportRow(
  input: QuestionReportInput,
  now: Date = new Date(),
): QuestionReportRow {
  const reason = findReportReason(input.motivo);
  const pregunta = cleanText(input.questionText, 1200);
  const nota = cleanText(input.nota, 800);
  const tema = cleanText(input.tema, 20);
  const temaTitulo = cleanText(input.temaTitulo, 200);
  const opciones = input.opciones
    .map((option) => cleanText(option, 400))
    .filter((option): option is string => Boolean(option));

  const resumen = [
    reason.label,
    tema ? `tema ${tema}` : null,
    pregunta ? pregunta.slice(0, 160) : null,
    nota ? `nota: ${nota}` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return {
    question_id: input.questionId,
    flag_type: `${REPORT_FLAG_PREFIX}${reason.id}`,
    severity: "warning",
    details: {
      resumen,
      motivo: reason.id,
      motivoEtiqueta: reason.label,
      nota,
      pregunta,
      tema,
      temaTitulo,
      opciones,
      respuestaMarcada: input.respuestaMarcada ?? null,
      respuestaMarcadaTexto: cleanText(input.respuestaMarcadaTexto, 400),
      perfil: cleanText(input.perfil, 80),
      reportadoEn: now.toISOString(),
      origen: "app",
    },
    reviewed: false,
  };
}

function newReportId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (char) => {
    const random = (Math.random() * 16) | 0;
    const value = char === "x" ? random : (random & 0x3) | 0x8;
    return value.toString(16);
  });
}

export type QuestionReportResult = {
  queued: boolean;
  pending: number;
};

/** Sube los reportes que estén en la cola. Devuelve cuántos subieron. */
export async function flushReportQueue(): Promise<{
  uploaded: number;
  pending: number;
  skipped: boolean;
}> {
  const items = await listReports().catch(() => [] as QuestionReportQueueItem[]);

  if (!items.length) {
    return { uploaded: 0, pending: 0, skipped: false };
  }

  if (typeof navigator !== "undefined" && !navigator.onLine) {
    return { uploaded: 0, pending: items.length, skipped: true };
  }

  let supabase;

  try {
    supabase = createBrowserSupabaseClient();
  } catch {
    return { uploaded: 0, pending: items.length, skipped: true };
  }

  let uploaded = 0;

  for (const item of items) {
    try {
      const { error } = await supabase
        .from("question_quality_flags")
        .upsert(item.row, { onConflict: "question_id,flag_type" });

      if (error) {
        throw new Error(error.message);
      }

      await removeReport(item.id);
      uploaded += 1;
    } catch {
      // Se queda en la cola para el siguiente intento.
    }
  }

  return {
    uploaded,
    pending: items.length - uploaded,
    skipped: false,
  };
}

/** Apunta un reporte y lo sube si hay red. Nunca lanza: la app no se bloquea. */
export async function submitQuestionReport(
  input: QuestionReportInput,
): Promise<QuestionReportResult> {
  const now = new Date();
  const item: QuestionReportQueueItem = {
    id: newReportId(),
    createdAt: now.toISOString(),
    row: buildReportRow(input, now),
  };

  await enqueueReport(item);

  const flush = await flushReportQueue();

  return { queued: flush.pending > 0, pending: flush.pending };
}
