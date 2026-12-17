import { describe, expect, it } from "vitest";
import {
  clampPage,
  resolveRestorePage,
  resolveVisiblePage,
} from "@/lib/studyReaderPosition";
import {
  parseStudyProgress,
  saveStudyProgress,
  studyProgressStorageKey,
  updateStudyTopicProgress,
} from "@/lib/studyProgress";

describe("posición del lector", () => {
  it("la página visible es la primera que se ve, no la última que avisa", () => {
    expect(resolveVisiblePage([5, 6])).toBe(5);
    expect(resolveVisiblePage([6, 5])).toBe(5);
    expect(resolveVisiblePage([4, 5, 6])).toBe(4);
    expect(resolveVisiblePage([7])).toBe(7);
  });

  it("sin páginas a la vista no hay página que guardar", () => {
    expect(resolveVisiblePage([])).toBeNull();
    expect(resolveVisiblePage([0, -3, Number.NaN])).toBeNull();
  });

  it("restaura la página guardada mientras exista", () => {
    expect(resolveRestorePage(7, 18)).toBe(7);
    expect(resolveRestorePage(1, 18)).toBe(1);
  });

  it("si el PDF se ha acortado, abre la última página", () => {
    expect(resolveRestorePage(20, 12)).toBe(12);
    expect(resolveRestorePage(99, 1)).toBe(1);
  });

  it("una página guardada imposible cae en la primera", () => {
    expect(clampPage(0, 18)).toBe(1);
    expect(clampPage(-4, 18)).toBe(1);
    expect(clampPage(Number.NaN, 18)).toBe(1);
    expect(clampPage(18.7, 18)).toBe(18);
    expect(clampPage(5, 0)).toBe(1);
  });
});

describe("guardar y restaurar la página del tema", () => {
  it("guarda la página por perfil y tema y la devuelve al volver", () => {
    const key = studyProgressStorageKey("alex");
    expect(key).toBe("gsi-a2:study-progress:v1:alex");

    const saved = updateStudyTopicProgress({}, "II.5", { page: 12 }, new Date("2026-12-17T09:00:00.000Z"));
    const restored = parseStudyProgress(JSON.stringify(saved));

    expect(restored["II.5"]).toEqual({
      status: "in-progress",
      page: 12,
      updatedAt: "2026-12-17T09:00:00.000Z",
    });
  });

  it("no pisa la página de un tema al abrir otro", () => {
    const withFirst = updateStudyTopicProgress({}, "II.5", { page: 12 });
    const withSecond = updateStudyTopicProgress(withFirst, "II.6", { page: 3 });
    const restored = parseStudyProgress(JSON.stringify(withSecond));

    expect(restored["II.5"].page).toBe(12);
    expect(restored["II.6"].page).toBe(3);
  });

  it("avisa cuando el navegador no deja guardar", () => {
    const original = globalThis.window;
    const broken = {
      localStorage: {
        setItem() {
          throw new Error("QuotaExceededError");
        },
      },
      dispatchEvent() {
        return true;
      },
    } as unknown as Window & typeof globalThis;

    Object.defineProperty(globalThis, "window", { value: broken, configurable: true, writable: true });
    try {
      expect(saveStudyProgress("alex", {})).toBe(false);
    } finally {
      Object.defineProperty(globalThis, "window", { value: original, configurable: true, writable: true });
    }
  });
});
