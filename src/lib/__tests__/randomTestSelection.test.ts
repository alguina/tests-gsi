import { describe, expect, it } from "vitest";
import { allocateQuotas, proportionalQuotas } from "../randomTestSelection";

/** Temas por bloque del anexo IX (BOE-A-2026-24839): 58 en total. */
const TEMAS = { I: 10, II: 17, III: 15, IV: 16 };

describe("proportionalQuotas", () => {
  it("reparte 10 preguntas por temas, no a partes iguales", () => {
    expect(proportionalQuotas(10, TEMAS)).toEqual({ I: 2, II: 3, III: 2, IV: 3 });
  });

  it.each([
    [25, { I: 4, II: 7, III: 7, IV: 7 }],
    [50, { I: 8, II: 15, III: 13, IV: 14 }],
    [100, { I: 17, II: 29, III: 26, IV: 28 }],
  ])("reparte %i preguntas y siempre suma el total", (count, expected) => {
    const quotas = proportionalQuotas(count, TEMAS);
    expect(quotas).toEqual(expected);
    expect(Object.values(quotas).reduce((sum, value) => sum + value, 0)).toBe(count);
  });

  it("da cero preguntas cuando no se piden o no hay pesos", () => {
    expect(proportionalQuotas(0, TEMAS)).toEqual({ I: 0, II: 0, III: 0, IV: 0 });
    expect(proportionalQuotas(10, {})).toEqual({});
  });

  it("es determinista en los empates", () => {
    const quotas = proportionalQuotas(2, { A: 1, B: 1, C: 1 });
    expect(quotas).toEqual({ A: 1, B: 1, C: 0 });
  });
});

describe("allocateQuotas", () => {
  const disponible = { I: 1241, II: 1032, III: 993, IV: 647 };

  it("deja el reparto proporcional cuando el banco tiene de todo", () => {
    expect(allocateQuotas(100, TEMAS, disponible)).toEqual({
      I: 17,
      II: 29,
      III: 26,
      IV: 28,
    });
  });

  it("recorta al banco disponible y reparte el hueco entre los demas bloques", () => {
    const quotas = allocateQuotas(100, TEMAS, { I: 1241, II: 1032, III: 5, IV: 647 });
    expect(quotas.III).toBe(5);
    expect(Object.values(quotas).reduce((sum, value) => sum + value, 0)).toBe(100);
    expect(quotas.I).toBeGreaterThan(17);
  });

  it("no inventa preguntas cuando el banco entero se queda corto", () => {
    const quotas = allocateQuotas(100, TEMAS, { I: 10, II: 20, III: 15, IV: 5 });
    expect(Object.values(quotas).reduce((sum, value) => sum + value, 0)).toBe(50);
  });
});
