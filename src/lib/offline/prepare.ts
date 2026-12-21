"use client";

import {
  cachePdfs,
  clearOfflineCaches,
  isCacheStorageAvailable,
  measureCaches,
  warmRoutes,
  type CacheMeasurement,
} from "@/lib/offline/cache";
import {
  countQuestions,
  deleteQuestions,
  getBankMeta,
  listQuestionKeys,
  putQuestions,
  resetOfflineDb,
  setMeta,
  META_BANK,
} from "@/lib/offline/idb";
import {
  OFFLINE_BANK_VERSION,
  type OfflineBankMeta,
  type OfflineBankPage,
  type OfflineManifest,
  type OfflineQuestion,
} from "@/lib/offline/types";

/**
 * Descarga completa para usar la app sin red.
 *
 * Tres pasos, en este orden: el HTML de las pantallas (para poder abrir la
 * app), los PDFs del temario (para leer) y el banco de preguntas jugables con
 * sus explicaciones (para hacer test). Al final se guarda lo que hay y se mide
 * lo que ocupa de verdad.
 */

export type OfflinePhase = "manifest" | "pages" | "pdfs" | "bank" | "done";

export type OfflineProgress = {
  phase: OfflinePhase;
  done: number;
  total: number;
};

export type OfflinePackResult = {
  questions: number;
  answers: number;
  explanations: number;
  bankBytes: number;
  pdfs: { count: number; bytes: number; failed: string[] };
  pages: { count: number; failed: string[]; assets: number };
  cache: CacheMeasurement;
  storage: { usageBytes: number; quotaBytes: number } | null;
};

export type OfflineStatus = {
  supported: boolean;
  serviceWorker: boolean;
  ready: boolean;
  meta: OfflineBankMeta | null;
  questions: number;
  cache: CacheMeasurement;
  storage: { usageBytes: number; quotaBytes: number } | null;
  online: boolean;
};

const BANK_PAGE_SIZE = 120;

export async function readStorageEstimate(): Promise<
  { usageBytes: number; quotaBytes: number } | null
> {
  if (typeof navigator === "undefined" || !navigator.storage?.estimate) {
    return null;
  }

  try {
    const estimate = await navigator.storage.estimate();
    return {
      usageBytes: estimate.usage ?? 0,
      quotaBytes: estimate.quota ?? 0,
    };
  } catch {
    return null;
  }
}

export async function isOfflinePackReady(): Promise<boolean> {
  try {
    const meta = await getBankMeta();
    if (!meta || meta.version !== OFFLINE_BANK_VERSION || meta.questions <= 0) {
      return false;
    }

    return (await countQuestions()) > 0;
  } catch {
    return false;
  }
}

export async function getOfflineStatus(): Promise<OfflineStatus> {
  const supported =
    typeof window !== "undefined" &&
    isCacheStorageAvailable() &&
    typeof window.indexedDB !== "undefined";

  const serviceWorker =
    typeof navigator !== "undefined" && "serviceWorker" in navigator;

  if (!supported) {
    return {
      supported,
      serviceWorker,
      ready: false,
      meta: null,
      questions: 0,
      cache: { pages: { count: 0, bytes: 0 }, pdfs: { count: 0, bytes: 0 }, assets: { count: 0, bytes: 0 }, totalBytes: 0 },
      storage: null,
      online: typeof navigator !== "undefined" ? navigator.onLine : true,
    };
  }

  const [meta, questions, cache, storage] = await Promise.all([
    getBankMeta().catch(() => null),
    countQuestions().catch(() => 0),
    measureCaches().catch(() => ({
      pages: { count: 0, bytes: 0 },
      pdfs: { count: 0, bytes: 0 },
      assets: { count: 0, bytes: 0 },
      totalBytes: 0,
    })),
    readStorageEstimate(),
  ]);

  return {
    supported,
    serviceWorker,
    ready: Boolean(meta && meta.questions > 0 && questions > 0),
    meta,
    questions,
    cache,
    storage,
    online: navigator.onLine,
  };
}

async function downloadBank(
  onProgress: (progress: OfflineProgress) => void,
): Promise<{ questions: number; answers: number; explanations: number; bytes: number }> {
  let cursor = 0;
  let total = 0;
  let bytes = 0;
  let answers = 0;
  let explanations = 0;
  const storedIds = new Set<string>();

  onProgress({ phase: "bank", done: 0, total: 0 });

  for (;;) {
    const response = await fetch(
      `/api/offline/bank?cursor=${cursor}&limit=${BANK_PAGE_SIZE}`,
      { cache: "no-store", credentials: "same-origin" },
    );

    if (!response.ok) {
      throw new Error(`BANK_DOWNLOAD_FAILED:${response.status}`);
    }

    const raw = await response.text();
    bytes += new Blob([raw]).size;
    const page = JSON.parse(raw) as OfflineBankPage;
    total = page.total;

    const items: OfflineQuestion[] = page.items ?? [];

    if (items.length) {
      await putQuestions(items);

      for (const item of items) {
        storedIds.add(item.id);
        answers += item.answers.length;
        if (item.explanation) explanations += 1;
      }
    }

    onProgress({ phase: "bank", done: storedIds.size, total });

    if (page.nextCursor === null) {
      break;
    }

    cursor = page.nextCursor;
  }

  // Fuera las preguntas que ya no esten en el banco servible.
  const existing = await listQuestionKeys();
  const stale = existing.filter((id) => !storedIds.has(id));
  if (stale.length) {
    await deleteQuestions(stale);
  }

  return { questions: storedIds.size, answers, explanations, bytes };
}

export async function downloadOfflinePack(
  onProgress: (progress: OfflineProgress) => void,
): Promise<OfflinePackResult> {
  onProgress({ phase: "manifest", done: 0, total: 1 });

  const manifestResponse = await fetch("/api/offline/manifest", {
    cache: "no-store",
    credentials: "same-origin",
  });

  if (!manifestResponse.ok) {
    throw new Error(`MANIFEST_FAILED:${manifestResponse.status}`);
  }

  const manifest = (await manifestResponse.json()) as OfflineManifest;

  onProgress({ phase: "manifest", done: 1, total: 1 });

  const pages = await warmRoutes(manifest.routes, (done, total) =>
    onProgress({ phase: "pages", done, total }),
  );

  const pdfs = await cachePdfs(manifest.pdfs, (done, total) =>
    onProgress({ phase: "pdfs", done, total }),
  );

  const bank = await downloadBank(onProgress);

  const meta: OfflineBankMeta = {
    version: OFFLINE_BANK_VERSION,
    questions: bank.questions,
    answers: bank.answers,
    explanations: bank.explanations,
    payloadBytes: bank.bytes,
    downloadedAt: new Date().toISOString(),
  };

  await setMeta(META_BANK, meta);

  onProgress({ phase: "done", done: 1, total: 1 });

  const cache = await measureCaches();

  return {
    questions: bank.questions,
    answers: bank.answers,
    explanations: bank.explanations,
    bankBytes: bank.bytes,
    pdfs: { count: pdfs.done, bytes: pdfs.bytes, failed: pdfs.failed },
    pages: { count: pages.done, failed: pages.failed, assets: pages.assets },
    cache,
    storage: await readStorageEstimate(),
  };
}

export async function removeOfflinePack(): Promise<void> {
  await clearOfflineCaches();
  await resetOfflineDb();
}
