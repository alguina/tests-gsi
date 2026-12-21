"use client";

import type {
  OfflineBankMeta,
  OfflineQuestion,
  OfflineSessionUpload,
  OfflineStudyProgressRow,
} from "@/lib/offline/types";
import type { QuestionReportQueueItem } from "@/lib/questionReports";

/**
 * Acceso a IndexedDB sin dependencias.
 *
 * Cinco almacenes: `questions` (banco jugable con sus opciones y explicacion),
 * `queue` (sesiones hechas sin red pendientes de subir), `reports` (avisos de
 * preguntas mal, tambien pendientes de subir), `progress` (cambios de avance de
 * lectura pendientes de subir) y `meta` (version y recuentos de la copia
 * descargada).
 */

const DB_NAME = "gsi-a2-offline";
const DB_VERSION = 3;

export const STORE_QUESTIONS = "questions";
export const STORE_QUEUE = "queue";
export const STORE_REPORTS = "reports";
export const STORE_PROGRESS = "progress";
export const STORE_META = "meta";

export const META_BANK = "bank";

let dbPromise: Promise<IDBDatabase> | null = null;

export function isIndexedDbAvailable(): boolean {
  return typeof window !== "undefined" && typeof window.indexedDB !== "undefined";
}

export function openOfflineDb(): Promise<IDBDatabase> {
  if (dbPromise) {
    return dbPromise;
  }

  dbPromise = new Promise<IDBDatabase>((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(STORE_QUESTIONS)) {
        const store = db.createObjectStore(STORE_QUESTIONS, { keyPath: "id" });
        store.createIndex("topic", "topic", { unique: false });
      }

      if (!db.objectStoreNames.contains(STORE_QUEUE)) {
        db.createObjectStore(STORE_QUEUE, { keyPath: "id" });
      }

      if (!db.objectStoreNames.contains(STORE_REPORTS)) {
        db.createObjectStore(STORE_REPORTS, { keyPath: "id" });
      }

      if (!db.objectStoreNames.contains(STORE_PROGRESS)) {
        db.createObjectStore(STORE_PROGRESS, { keyPath: "id" });
      }

      if (!db.objectStoreNames.contains(STORE_META)) {
        db.createObjectStore(STORE_META, { keyPath: "key" });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("IDB_OPEN_FAILED"));
  });

  return dbPromise;
}

function requestToPromise<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("IDB_REQUEST_FAILED"));
  });
}

function transactionDone(transaction: IDBTransaction): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () =>
      reject(transaction.error ?? new Error("IDB_TRANSACTION_FAILED"));
    transaction.onabort = () =>
      reject(transaction.error ?? new Error("IDB_TRANSACTION_ABORTED"));
  });
}

export async function putQuestions(items: OfflineQuestion[]): Promise<void> {
  if (!items.length) return;

  const db = await openOfflineDb();
  const transaction = db.transaction(STORE_QUESTIONS, "readwrite");
  const store = transaction.objectStore(STORE_QUESTIONS);

  for (const item of items) {
    store.put(item);
  }

  await transactionDone(transaction);
}

export async function countQuestions(): Promise<number> {
  const db = await openOfflineDb();
  const transaction = db.transaction(STORE_QUESTIONS, "readonly");
  const store = transaction.objectStore(STORE_QUESTIONS);
  return requestToPromise(store.count());
}

export async function getQuestion(id: string): Promise<OfflineQuestion | null> {
  const db = await openOfflineDb();
  const transaction = db.transaction(STORE_QUESTIONS, "readonly");
  const store = transaction.objectStore(STORE_QUESTIONS);
  const value = await requestToPromise<OfflineQuestion | undefined>(store.get(id));
  return value ?? null;
}

export async function getQuestionsByIds(
  ids: string[],
): Promise<OfflineQuestion[]> {
  if (!ids.length) return [];

  const db = await openOfflineDb();
  const transaction = db.transaction(STORE_QUESTIONS, "readonly");
  const store = transaction.objectStore(STORE_QUESTIONS);
  const values = await Promise.all(
    ids.map((id) => requestToPromise<OfflineQuestion | undefined>(store.get(id))),
  );

  return values.filter((value): value is OfflineQuestion => Boolean(value));
}

export async function listQuestionKeys(): Promise<string[]> {
  const db = await openOfflineDb();
  const transaction = db.transaction(STORE_QUESTIONS, "readonly");
  const store = transaction.objectStore(STORE_QUESTIONS);
  const keys = await requestToPromise<IDBValidKey[]>(store.getAllKeys());
  return keys.map((key) => String(key));
}

export async function listQuestionKeysByTopic(
  topic: string,
): Promise<string[]> {
  const db = await openOfflineDb();
  const transaction = db.transaction(STORE_QUESTIONS, "readonly");
  const store = transaction.objectStore(STORE_QUESTIONS);
  const keys = await requestToPromise<IDBValidKey[]>(
    store.index("topic").getAllKeys(topic),
  );
  return keys.map((key) => String(key));
}

export async function clearQuestions(): Promise<void> {
  const db = await openOfflineDb();
  const transaction = db.transaction(STORE_QUESTIONS, "readwrite");
  transaction.objectStore(STORE_QUESTIONS).clear();
  await transactionDone(transaction);
}

export async function deleteQuestions(ids: string[]): Promise<void> {
  if (!ids.length) return;

  const db = await openOfflineDb();
  const transaction = db.transaction(STORE_QUESTIONS, "readwrite");
  const store = transaction.objectStore(STORE_QUESTIONS);

  for (const id of ids) {
    store.delete(id);
  }

  await transactionDone(transaction);
}

export async function getMeta<T>(key: string): Promise<T | null> {
  const db = await openOfflineDb();
  const transaction = db.transaction(STORE_META, "readonly");
  const store = transaction.objectStore(STORE_META);
  const row = await requestToPromise<{ key: string; value: T } | undefined>(
    store.get(key),
  );
  return row?.value ?? null;
}

export async function setMeta<T>(key: string, value: T): Promise<void> {
  const db = await openOfflineDb();
  const transaction = db.transaction(STORE_META, "readwrite");
  transaction.objectStore(STORE_META).put({ key, value });
  await transactionDone(transaction);
}

export async function deleteMeta(key: string): Promise<void> {
  const db = await openOfflineDb();
  const transaction = db.transaction(STORE_META, "readwrite");
  transaction.objectStore(STORE_META).delete(key);
  await transactionDone(transaction);
}

export async function getBankMeta(): Promise<OfflineBankMeta | null> {
  return getMeta<OfflineBankMeta>(META_BANK);
}

export async function enqueueSession(upload: OfflineSessionUpload): Promise<void> {
  const db = await openOfflineDb();
  const transaction = db.transaction(STORE_QUEUE, "readwrite");
  transaction.objectStore(STORE_QUEUE).put(upload);
  await transactionDone(transaction);
}

export async function listQueue(): Promise<OfflineSessionUpload[]> {
  const db = await openOfflineDb();
  const transaction = db.transaction(STORE_QUEUE, "readonly");
  const store = transaction.objectStore(STORE_QUEUE);
  const rows = await requestToPromise<OfflineSessionUpload[]>(store.getAll());
  return rows.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

export async function countQueue(): Promise<number> {
  const db = await openOfflineDb();
  const transaction = db.transaction(STORE_QUEUE, "readonly");
  return requestToPromise(transaction.objectStore(STORE_QUEUE).count());
}

export async function removeQueueItem(id: string): Promise<void> {
  const db = await openOfflineDb();
  const transaction = db.transaction(STORE_QUEUE, "readwrite");
  transaction.objectStore(STORE_QUEUE).delete(id);
  await transactionDone(transaction);
}

export async function enqueueReport(
  report: QuestionReportQueueItem,
): Promise<void> {
  const db = await openOfflineDb();
  const transaction = db.transaction(STORE_REPORTS, "readwrite");
  transaction.objectStore(STORE_REPORTS).put(report);
  await transactionDone(transaction);
}

export async function listReports(): Promise<QuestionReportQueueItem[]> {
  const db = await openOfflineDb();
  const transaction = db.transaction(STORE_REPORTS, "readonly");
  const store = transaction.objectStore(STORE_REPORTS);
  const rows = await requestToPromise<QuestionReportQueueItem[]>(store.getAll());
  return rows.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

export async function countReports(): Promise<number> {
  const db = await openOfflineDb();
  const transaction = db.transaction(STORE_REPORTS, "readonly");
  return requestToPromise(transaction.objectStore(STORE_REPORTS).count());
}

export async function removeReport(id: string): Promise<void> {
  const db = await openOfflineDb();
  const transaction = db.transaction(STORE_REPORTS, "readwrite");
  transaction.objectStore(STORE_REPORTS).delete(id);
  await transactionDone(transaction);
}

export async function enqueueProgressRows(
  items: OfflineStudyProgressRow[],
): Promise<void> {
  if (!items.length) return;

  const db = await openOfflineDb();
  const transaction = db.transaction(STORE_PROGRESS, "readwrite");
  const store = transaction.objectStore(STORE_PROGRESS);

  for (const item of items) {
    store.put(item);
  }

  await transactionDone(transaction);
}

export async function listProgressQueue(): Promise<OfflineStudyProgressRow[]> {
  const db = await openOfflineDb();
  const transaction = db.transaction(STORE_PROGRESS, "readonly");
  const store = transaction.objectStore(STORE_PROGRESS);
  const rows = await requestToPromise<OfflineStudyProgressRow[]>(store.getAll());
  return rows.sort((a, b) => a.id.localeCompare(b.id));
}

export async function countProgressQueue(): Promise<number> {
  const db = await openOfflineDb();
  const transaction = db.transaction(STORE_PROGRESS, "readonly");
  return requestToPromise(transaction.objectStore(STORE_PROGRESS).count());
}

export async function removeProgressRows(ids: string[]): Promise<void> {
  if (!ids.length) return;

  const db = await openOfflineDb();
  const transaction = db.transaction(STORE_PROGRESS, "readwrite");
  const store = transaction.objectStore(STORE_PROGRESS);

  for (const id of ids) {
    store.delete(id);
  }

  await transactionDone(transaction);
}

export async function resetOfflineDb(): Promise<void> {
  if (dbPromise) {
    const db = await dbPromise;
    db.close();
    dbPromise = null;
  }

  await new Promise<void>((resolve, reject) => {
    const request = window.indexedDB.deleteDatabase(DB_NAME);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error ?? new Error("IDB_DELETE_FAILED"));
    request.onblocked = () => resolve();
  });
}
