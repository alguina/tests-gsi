import { beforeEach, describe, expect, it, vi } from "vitest";

/**
 * Prueba de ida y vuelta de la sincronizacion del avance, sin red y sin
 * IndexedDB de verdad: se sustituyen la base y las colas por dobles en memoria.
 *
 * Lo que se comprueba es el recorrido completo: lo que hay en el navegador se
 * junta con lo de la base, se sube lo que va por delante y se vacia la cola.
 */

type RemoteRow = {
  topic_key: string;
  status: string;
  page: number;
  updated_at: string;
};

const state = vi.hoisted(() => ({
  remote: [] as RemoteRow[],
  pushed: [] as Record<string, unknown>[],
  selectError: null as { message: string } | null,
  upsertError: null as { message: string } | null,
  queue: [] as {
    id: string;
    profileId: string;
    topicKey: string;
    status: string;
    page: number;
    updatedAt: string;
  }[],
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
  enqueueProgressRows: async (items: typeof state.queue) => {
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

describe("sincronizacion del avance de punta a punta", () => {
  it("el primer arranque sube el avance que ya tenia el navegador", async () => {
    const store = installBrowser({
      [progressKey()]: JSON.stringify({
        "I.4": { status: "in-progress", page: 12, updatedAt: "2026-12-21T20:00:00.000Z" },
      }),
    });

    const { syncStudyProgressOnce } = await loadSync();
    const result = await syncStudyProgressOnce(PROFILE);

    expect(result.status).toBe("synced");
    expect(result.pushed).toBe(1);
    expect(state.remote).toEqual([
      {
        topic_key: "I.4",
        status: "in-progress",
        page: 12,
        updated_at: "2026-12-21T20:00:00.000Z",
      },
    ]);
    // El avance del navegador no se toca y queda la copia previa a sincronizar.
    expect(JSON.parse(store[progressKey()])["I.4"].page).toBe(12);
    expect(store[`gsi-a2:study-progress:v1-backup:${PROFILE}`]).toBeTruthy();
  });

  it("el segundo aparato adopta la pagina mas avanzada del primero", async () => {
    const store = installBrowser({
      [progressKey()]: JSON.stringify({
        "I.4": { status: "in-progress", page: 5, updatedAt: "2026-12-21T19:00:00.000Z" },
      }),
    });
    state.remote = [
      {
        topic_key: "I.4",
        status: "in-progress",
        page: 12,
        updated_at: "2026-12-21T20:00:00.000Z",
      },
    ];

    const { syncStudyProgressOnce } = await loadSync();
    const result = await syncStudyProgressOnce(PROFILE);

    expect(result.pulled).toBe(1);
    expect(result.pushed).toBe(0);
    expect(JSON.parse(store[progressKey()])["I.4"].page).toBe(12);
    expect(state.pushed).toEqual([]);
  });

  it("lo que quedo en la cola sin conexion no pisa una pagina mas avanzada", async () => {
    const store = installBrowser({
      [progressKey()]: JSON.stringify({
        "I.4": { status: "in-progress", page: 5, updatedAt: "2026-12-21T23:30:00.000Z" },
      }),
    });
    state.remote = [
      {
        topic_key: "I.4",
        status: "in-progress",
        page: 40,
        updated_at: "2026-12-21T22:00:00.000Z",
      },
    ];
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
    expect(state.pushed).toEqual([]);
    expect(state.remote[0].page).toBe(40);
    expect(JSON.parse(store[progressKey()])["I.4"].page).toBe(40);
    expect(state.queue).toEqual([]);
  });

  it("un tema reiniciado viaja como lapida y borra el avance en el otro aparato", async () => {
    const store = installBrowser({});
    state.remote = [
      {
        topic_key: "I.5",
        status: "completed",
        page: 31,
        updated_at: "2026-12-20T10:00:00.000Z",
      },
    ];
    state.queue = [
      {
        id: `${PROFILE}:I.5`,
        profileId: PROFILE,
        topicKey: "I.5",
        status: "not-started",
        page: 1,
        updatedAt: "2026-12-21T23:40:00.000Z",
      },
    ];

    const { syncStudyProgressOnce } = await loadSync();
    const result = await syncStudyProgressOnce(PROFILE);

    expect(result.pushed).toBe(1);
    expect(state.remote).toEqual([
      {
        topic_key: "I.5",
        status: "not-started",
        page: 1,
        updated_at: "2026-12-21T23:40:00.000Z",
      },
    ]);
    expect(JSON.parse(store[progressKey()] ?? "{}")).toEqual({});
    expect(state.queue).toEqual([]);
  });

  it("si la tabla no existe no se pierde nada y la cola espera", async () => {
    const store = installBrowser({
      [progressKey()]: JSON.stringify({
        "I.4": { status: "in-progress", page: 12, updatedAt: "2026-12-21T20:00:00.000Z" },
      }),
    });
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
    expect(JSON.parse(store[progressKey()])["I.4"].page).toBe(12);
    expect(state.queue).toHaveLength(1);
  });
});
