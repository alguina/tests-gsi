import { beforeEach, describe, expect, it, vi } from "vitest";

/**
 * Prueba de ida y vuelta de la sincronizacion del avance, sin red y sin
 * IndexedDB de verdad: se sustituyen la base y las colas por dobles en memoria.
 *
 * Lo que se comprueba es el recorrido completo con dos aparatos que discrepan:
 * el primero que abre la app siembra la base y el otro solo rellena huecos, y a
 * partir de ahi manda la fecha del ultimo cambio.
 */

type RemoteRow = {
  topic_key: string;
  status: string;
  page: number;
  updated_at: string;
};

type QueueItem = {
  id: string;
  profileId: string;
  topicKey: string;
  status: string;
  page: number;
  updatedAt: string;
};

const state = vi.hoisted(() => ({
  remote: [] as RemoteRow[],
  pushed: [] as Record<string, unknown>[],
  selectError: null as { message: string } | null,
  upsertError: null as { message: string } | null,
  queue: [] as QueueItem[],
}));

vi.mock("@/lib/supabase/client", () => ({
  createBrowserSupabaseClient: () => ({
    from: () => ({
      select: () => ({
        eq: async () => ({ data: state.remote, error: state.selectError }),
      }),
      upsert: async (rows: Record<string, unknown>[]) => {
        if (state.upsertError) return { error: state.upsertError };

        state.pushed.push(...rows);

        for (const row of rows) {
          const key = String(row.topic_key);
          const stored: RemoteRow = {
            topic_key: key,
            status: String(row.status),
            page: Number(row.page),
            updated_at: String(row.updated_at),
          };
          const index = state.remote.findIndex((item) => item.topic_key === key);
          if (index >= 0) state.remote[index] = stored;
          else state.remote.push(stored);
        }

        return { error: null };
      },
    }),
  }),
}));

vi.mock("@/lib/offline/idb", () => ({
  enqueueProgressRows: async (items: QueueItem[]) => {
    state.queue.push(...items);
  },
  listProgressQueue: async () => [...state.queue],
  countProgressQueue: async () => state.queue.length,
  removeProgressRows: async (ids: string[]) => {
    state.queue = state.queue.filter((item) => !ids.includes(item.id));
  },
}));

const PROFILE = "11111111-2222-4333-8444-555555555555";

function installBrowser(initial: Record<string, string> = {}): Record<string, string> {
  const store = { ...initial };

  const fakeWindow = {
    localStorage: {
      getItem: (key: string) => (key in store ? store[key] : null),
      setItem: (key: string, value: string) => {
        store[key] = value;
      },
      removeItem: (key: string) => {
        delete store[key];
      },
    },
    dispatchEvent: () => true,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
  };

  Object.defineProperty(globalThis, "window", {
    value: fakeWindow,
    configurable: true,
    writable: true,
  });
  Object.defineProperty(globalThis, "navigator", {
    value: { onLine: true },
    configurable: true,
    writable: true,
  });

  return store;
}

function progressKey(): string {
  return `gsi-a2:study-progress:v1:${PROFILE}`;
}

function storeWith(map: Record<string, { status: string; page: number; updatedAt: string }>) {
  return { [progressKey()]: JSON.stringify(map) };
}

function readCache(store: Record<string, string>) {
  return JSON.parse(store[progressKey()] ?? "{}");
}

async function loadSync() {
  return import("@/lib/studyProgressSync");
}

beforeEach(() => {
  state.remote = [];
  state.pushed = [];
  state.selectError = null;
  state.upsertError = null;
  state.queue = [];
  vi.resetModules();
});

describe("primera migracion: siembra el primero y el otro solo rellena", () => {
  it("el primer aparato siembra la base con su avance", async () => {
    const store = installBrowser(
      storeWith({ "I.4": { status: "in-progress", page: 10, updatedAt: "2026-12-21T20:00:00.000Z" } }),
    );

    const { syncStudyProgressOnce } = await loadSync();
    const result = await syncStudyProgressOnce(PROFILE);

    expect(result.status).toBe("synced");
    expect(result.pushed).toBe(1);
    expect(state.remote).toEqual([
      { topic_key: "I.4", status: "in-progress", page: 10, updated_at: "2026-12-21T20:00:00.000Z" },
    ]);
    expect(readCache(store)["I.4"].page).toBe(10);
    expect(store[`gsi-a2:study-progress:v1-backup:${PROFILE}`]).toBeTruthy();
  });

  it("el segundo aparato no pisa lo del primero aunque su pagina sea mas alta y mas nueva", async () => {
    // El Mac ya sembro I.4 en la pagina 10; el iPhone lo tiene en la 40.
    state.remote = [
      { topic_key: "I.4", status: "in-progress", page: 10, updated_at: "2026-12-21T20:00:00.000Z" },
    ];
    const store = installBrowser(
      storeWith({ "I.4": { status: "in-progress", page: 40, updatedAt: "2026-12-21T23:00:00.000Z" } }),
    );

    const { syncStudyProgressOnce } = await loadSync();
    const result = await syncStudyProgressOnce(PROFILE);

    expect(result.pushed).toBe(0);
    expect(state.pushed).toEqual([]);
    expect(state.remote[0].page).toBe(10);
    expect(readCache(store)["I.4"]).toEqual({
      status: "in-progress",
      page: 10,
      updatedAt: "2026-12-21T20:00:00.000Z",
    });
  });

  it("un tema reiniciado en el Mac borra el avance completado del iPhone", async () => {
    state.remote = [
      { topic_key: "I.5", status: "not-started", page: 1, updated_at: "2026-12-21T22:00:00.000Z" },
    ];
    const store = installBrowser(
      storeWith({ "I.5": { status: "completed", page: 31, updatedAt: "2026-12-21T23:00:00.000Z" } }),
    );

    const { syncStudyProgressOnce } = await loadSync();
    const result = await syncStudyProgressOnce(PROFILE);

    expect(result.pushed).toBe(0);
    expect(readCache(store)).toEqual({});
    expect(state.remote[0].status).toBe("not-started");
  });

  it("el segundo aparato solo sube los temas que la base no tiene", async () => {
    state.remote = [
      { topic_key: "I.4", status: "in-progress", page: 10, updated_at: "2026-12-21T20:00:00.000Z" },
    ];
    const store = installBrowser(
      storeWith({
        "I.4": { status: "in-progress", page: 12, updatedAt: "2026-12-21T21:00:00.000Z" },
        "I.5": { status: "completed", page: 31, updatedAt: "2026-12-21T21:30:00.000Z" },
      }),
    );

    const { syncStudyProgressOnce } = await loadSync();
    const result = await syncStudyProgressOnce(PROFILE);

    expect(result.pushed).toBe(1);
    expect(state.remote.map((row) => row.topic_key).sort()).toEqual(["I.4", "I.5"]);
    expect(state.remote.find((row) => row.topic_key === "I.4")?.page).toBe(10);
    expect(readCache(store)["I.4"].page).toBe(10);
    expect(readCache(store)["I.5"].page).toBe(31);
  });

  it("lo que quedo en la cola sin conexion tampoco pisa lo que ya hay en la base", async () => {
    state.remote = [
      { topic_key: "I.4", status: "in-progress", page: 40, updated_at: "2026-12-21T22:00:00.000Z" },
    ];
    const store = installBrowser(
      storeWith({ "I.4": { status: "in-progress", page: 5, updatedAt: "2026-12-21T23:30:00.000Z" } }),
    );
    state.queue = [
      {
        id: `${PROFILE}:I.4`,
        profileId: PROFILE,
        topicKey: "I.4",
        status: "in-progress",
        page: 5,
        updatedAt: "2026-12-21T23:30:00.000Z",
      },
    ];

    const { syncStudyProgressOnce } = await loadSync();
    const result = await syncStudyProgressOnce(PROFILE);

    expect(result.pushed).toBe(0);
    expect(state.remote[0].page).toBe(40);
    expect(readCache(store)["I.4"].page).toBe(40);
    expect(state.queue).toEqual([]);
  });
});

describe("despues de migrar manda la fecha", () => {
  it("un cambio posterior del aparato se sube", async () => {
    state.remote = [
      { topic_key: "I.4", status: "in-progress", page: 10, updated_at: "2026-12-21T20:00:00.000Z" },
    ];
    const store = installBrowser(
      storeWith({ "I.4": { status: "in-progress", page: 10, updatedAt: "2026-12-21T20:00:00.000Z" } }),
    );

    const { syncStudyProgressOnce } = await loadSync();
    await syncStudyProgressOnce(PROFILE);

    // El usuario sigue leyendo en este aparato.
    store[progressKey()] = JSON.stringify({
      "I.4": { status: "in-progress", page: 40, updatedAt: "2026-12-22T08:00:00.000Z" },
    });

    const result = await syncStudyProgressOnce(PROFILE);

    expect(result.pushed).toBe(1);
    expect(state.remote[0].page).toBe(40);
    expect(readCache(store)["I.4"].page).toBe(40);
  });
});

describe("si la base no esta", () => {
  it("no se pierde nada y la cola espera", async () => {
    const store = installBrowser(
      storeWith({ "I.4": { status: "in-progress", page: 12, updatedAt: "2026-12-21T20:00:00.000Z" } }),
    );
    state.selectError = { message: "Could not find the table 'public.study_progress'" };
    state.queue = [
      {
        id: `${PROFILE}:I.4`,
        profileId: PROFILE,
        topicKey: "I.4",
        status: "in-progress",
        page: 12,
        updatedAt: "2026-12-21T20:00:00.000Z",
      },
    ];

    const { syncStudyProgressOnce } = await loadSync();
    const result = await syncStudyProgressOnce(PROFILE);

    expect(result.status).toBe("unavailable");
    expect(state.pushed).toEqual([]);
    expect(readCache(store)["I.4"].page).toBe(12);
    expect(state.queue).toHaveLength(1);
  });
});
