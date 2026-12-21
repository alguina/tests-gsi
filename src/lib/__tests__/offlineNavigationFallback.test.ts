import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { runInNewContext } from "node:vm";
import { fileURLToPath } from "node:url";
import { describe, expect, it, vi } from "vitest";
import {
  handleOfflineNavigationFallback,
  OFFLINE_NAVIGATION_FALLBACK_TYPE,
} from "@/lib/offline/navigationFallback";

const APP_ORIGIN = "https://tests-gsi.vercel.app";
const serviceWorkerSource = readFileSync(
  resolve(dirname(fileURLToPath(import.meta.url)), "../../../public/sw.js"),
  "utf8",
);

type FetchRequest = {
  url: string;
  method: string;
  headers: { get(name: string): string | null };
};

type FetchEvent = {
  request: FetchRequest;
  clientId: string;
  respondWith(response: Promise<Response>): void;
};

function createWorker(fetchImpl: (request: FetchRequest) => Promise<Response>) {
  const listeners = new Map<string, (event: FetchEvent) => void>();
  const client = { postMessage: vi.fn() };
  const cache = {
    addAll: vi.fn(async () => undefined),
    match: vi.fn(async () => undefined),
    put: vi.fn(async () => undefined),
  };
  const self = {
    location: { origin: APP_ORIGIN },
    addEventListener: vi.fn((type: string, listener: (event: FetchEvent) => void) => {
      listeners.set(type, listener);
    }),
    clients: {
      get: vi.fn(async (id: string) => (id === "source-client" ? client : undefined)),
      claim: vi.fn(async () => undefined),
    },
    skipWaiting: vi.fn(async () => undefined),
  };
  const caches = {
    delete: vi.fn(async () => false),
    keys: vi.fn(async () => []),
    open: vi.fn(async () => cache),
  };

  runInNewContext(serviceWorkerSource, {
    URL,
    Response,
    caches,
    fetch: fetchImpl,
    self,
  });

  const fetchListener = listeners.get("fetch");
  if (!fetchListener) throw new Error("Service worker fetch handler not registered");

  return { cache, client, fetchListener };
}

function request(headers: Record<string, string> = {}): FetchRequest {
  return {
    url: `${APP_ORIGIN}/study/plan?week=2&_rsc=cache-key`,
    method: "GET",
    headers: {
      get(name) {
        return headers[name] ?? headers[name.toLowerCase()] ?? null;
      },
    },
  };
}

async function dispatchFetch(
  handler: (event: FetchEvent) => void,
  fetchRequest: FetchRequest,
): Promise<Response> {
  let response: Promise<Response> | undefined;
  handler({
    request: fetchRequest,
    clientId: "source-client",
    respondWith(value) {
      response = value;
    },
  });
  if (!response) throw new Error("Fetch event was not intercepted");
  return response;
}

describe("offline internal navigation fallback", () => {
  it("turns a failed Next RSC navigation into a same-origin full-page target", async () => {
    const worker = createWorker(async () => {
      throw new TypeError("network unavailable");
    });
    const response = await dispatchFetch(
      worker.fetchListener,
      request({ RSC: "1" }),
    );

    expect(response.type).toBe("error");
    const message = worker.client.postMessage.mock.calls[0][0] as {
      type: string;
      href: string;
    };
    expect(message.type).toBe(OFFLINE_NAVIGATION_FALLBACK_TYPE);
    expect(message.href).toBe("/study/plan?week=2");

    const navigate = vi.fn();
    expect(
      handleOfflineNavigationFallback(message, APP_ORIGIN, navigate),
    ).toBe(true);
    expect(navigate).toHaveBeenCalledWith("/study/plan?week=2");
  });

  it("does not force a navigation for a failed prefetch", async () => {
    const worker = createWorker(async () => {
      throw new TypeError("network unavailable");
    });
    await dispatchFetch(
      worker.fetchListener,
      request({ RSC: "1", "Next-Router-Prefetch": "1" }),
    );

    expect(worker.client.postMessage).not.toHaveBeenCalled();
  });

  it("does not intercept a successful internal navigation", async () => {
    const worker = createWorker(async () => new Response("flight-data"));
    const response = await dispatchFetch(
      worker.fetchListener,
      request({ RSC: "1" }),
    );

    expect(await response.text()).toBe("flight-data");
    expect(worker.client.postMessage).not.toHaveBeenCalled();
  });

  it("rejects unrelated and cross-origin worker messages", () => {
    const navigate = vi.fn();

    expect(
      handleOfflineNavigationFallback(
        { type: "other", href: "/study/plan" },
        APP_ORIGIN,
        navigate,
      ),
    ).toBe(false);
    expect(
      handleOfflineNavigationFallback(
        {
          type: OFFLINE_NAVIGATION_FALLBACK_TYPE,
          href: "https://attacker.example/collect",
        },
        APP_ORIGIN,
        navigate,
      ),
    ).toBe(false);
    expect(
      handleOfflineNavigationFallback(
        {
          type: OFFLINE_NAVIGATION_FALLBACK_TYPE,
          href: "//attacker.example/collect",
        },
        APP_ORIGIN,
        navigate,
      ),
    ).toBe(false);
    expect(navigate).not.toHaveBeenCalled();
  });
});
