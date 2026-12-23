/**
 * Piezas del modo sin conexion.
 *
 * La app es un Next.js con acciones de servidor: todo pregunta a Supabase en
 * cada paso. Para poder abrirla, leer el temario y hacer test sin cobertura,
 * una copia de lo necesario vive en el propio navegador:
 *
 * - los PDFs del temario y el HTML de las pantallas, en Cache Storage;
 * - el banco de preguntas jugables (confianza alta) con sus explicaciones, en
 *   IndexedDB;
 * - las sesiones hechas sin red, en una cola, hasta que vuelve la conexion.
 *
 * El estado de lectura de cada tema vive en localStorage (la copia que pinta la
 * pantalla y que funciona sin conexion) y ademas viaja a la base por perfil,
 * para que el Mac y el iPhone vean el mismo avance. Los cambios pendientes de
 * subir se guardan aqui, en su propia cola.
 */

export type OfflineAnswer = {
  id: string;
  letter: string;
  text: string;
  isCorrect: boolean;
};

export type OfflineExplanationSource = {
  title: string;
  url?: string;
};

export type OfflineExplanation = {
  explanation: string;
  whyCorrect: string | null;
  whyOthers: string | null;
  sources: OfflineExplanationSource[];
  status: "draft" | "reviewed" | "needs_update";
};

export type OfflineQuestion = {
  id: string;
  text: string;
  block: string | null;
  topic: string | null;
  year: string | null;
  exam: string | null;
  answers: OfflineAnswer[];
  explanation?: OfflineExplanation;
};

export type OfflineBankPage = {
  version: string;
  total: number;
  nextCursor: number | null;
  items: OfflineQuestion[];
};

export type OfflineManifest = {
  version: string;
  total: number;
  pdfs: string[];
  routes: string[];
};

export type OfflineBankMeta = {
  version: string;
  questions: number;
  answers: number;
  explanations: number;
  payloadBytes: number;
  downloadedAt: string;
};

/** Una sesion hecha sin red, pendiente de subir. */
export type OfflineSessionUpload = {
  id: string;
  createdAt: string;
  userId: string;
  session: {
    id: string;
    user_id: string;
    mode: string;
    title: string | null;
    total_questions: number;
    correct_count: number;
    wrong_count: number;
    blank_count: number;
    net_score: number;
    duration_seconds: number | null;
    started_at: string;
    completed_at: string;
    metadata: Record<string, unknown> | null;
  };
  sessionQuestions: {
    session_id: string;
    question_id: string;
    position: number;
    selection_reason: string | null;
  }[];
  attempts: {
    session_id: string;
    user_id: string;
    question_id: string;
    selected_answer_id: string | null;
    selected_letter: string | null;
    correct_answer_id: string | null;
    correct_letter: string | null;
    is_correct: boolean;
    is_blank: boolean;
    answered_at: string;
  }[];
};

/** Un cambio de avance de lectura pendiente de subir. */
export type OfflineStudyProgressRow = {
  id: string;
  profileId: string;
  topicKey: string;
  status: "not-started" | "in-progress" | "completed";
  page: number;
  updatedAt: string;
};

export const OFFLINE_BANK_VERSION = "2026-12-23.2";
export const OFFLINE_CACHE_PAGES = "gsi-offline-pages-v1";
export const OFFLINE_CACHE_ASSETS = "gsi-offline-assets-v1";
export const OFFLINE_CACHE_PDFS = "gsi-offline-pdfs-v1";
export const OFFLINE_CACHE_NAMES = [
  OFFLINE_CACHE_PAGES,
  OFFLINE_CACHE_ASSETS,
  OFFLINE_CACHE_PDFS,
] as const;
