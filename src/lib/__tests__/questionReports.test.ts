import { describe, expect, it } from "vitest";
import { buildReportRow, findReportReason } from "@/lib/questionReports";

const baseInput = {
  questionId: "3f0f3d1a-0000-4000-8000-000000000001",
  questionText: "¿Qué artículo de la Ley 19/2013 regula la publicidad activa?",
  tema: "I.4",
  temaTitulo: "Transparencia y acceso a la información pública",
  motivo: "opcion_rota" as const,
  nota: "La opción D llega vacía",
  opciones: ["A) Artículo 5", "B) Artículo 8", "C) Artículo 10"],
  respuestaMarcada: "B",
  respuestaMarcadaTexto: "Artículo 8",
  perfil: "Alex",
};

describe("buildReportRow", () => {
  it("guarda el reporte con pregunta, tema y motivo", () => {
    const row = buildReportRow(baseInput, new Date("2026-12-21T09:30:00.000Z"));

    expect(row.question_id).toBe(baseInput.questionId);
    expect(row.flag_type).toBe("reporte_opcion_rota");
    expect(row.reviewed).toBe(false);

    const details = row.details as Record<string, unknown>;

    expect(details.motivo).toBe("opcion_rota");
    expect(details.motivoEtiqueta).toBe("Opción vacía o rota");
    expect(details.tema).toBe("I.4");
    expect(details.temaTitulo).toBe("Transparencia y acceso a la información pública");
    expect(details.pregunta).toBe(baseInput.questionText);
    expect(details.nota).toBe("La opción D llega vacía");
    expect(details.opciones).toEqual(baseInput.opciones);
    expect(details.respuestaMarcada).toBe("B");
    expect(details.perfil).toBe("Alex");
    expect(details.reportadoEn).toBe("2026-12-21T09:30:00.000Z");
  });

  it("deja un resumen legible para revisar de un vistazo", () => {
    const row = buildReportRow(baseInput);
    const resumen = String((row.details as Record<string, unknown>).resumen);

    expect(resumen).toContain("Opción vacía o rota");
    expect(resumen).toContain("tema I.4");
    expect(resumen).toContain("Ley 19/2013");
    expect(resumen).toContain("nota: La opción D llega vacía");
  });

  it("admite reportes sin nota ni respuesta marcada", () => {
    const row = buildReportRow({
      ...baseInput,
      motivo: "tema_equivocado",
      nota: "   ",
      respuestaMarcada: null,
      respuestaMarcadaTexto: null,
    });

    const details = row.details as Record<string, unknown>;

    expect(row.flag_type).toBe("reporte_tema_equivocado");
    expect(details.nota).toBeNull();
    expect(details.respuestaMarcada).toBeNull();
    expect(details.resumen).not.toContain("nota:");
  });

  it("recorta textos larguísimos sin romper la fila", () => {
    const row = buildReportRow({
      ...baseInput,
      nota: "x".repeat(2000),
      questionText: "y".repeat(3000),
    });

    const details = row.details as Record<string, unknown>;

    expect(String(details.nota).length).toBeLessThanOrEqual(800);
    expect(String(details.pregunta).length).toBeLessThanOrEqual(1200);
  });

  it("usa un motivo distinto de flag_type por cada motivo", () => {
    const reasons = [
      "respuesta_incorrecta",
      "opcion_rota",
      "tema_equivocado",
      "enunciado",
      "otra",
    ] as const;

    const flagTypes = reasons.map(
      (motivo) => buildReportRow({ ...baseInput, motivo }).flag_type,
    );

    expect(new Set(flagTypes).size).toBe(reasons.length);
    expect(flagTypes.every((value) => value.startsWith("reporte_"))).toBe(true);
  });
});

describe("findReportReason", () => {
  it("devuelve la etiqueta en español de cada motivo", () => {
    expect(findReportReason("respuesta_incorrecta").label).toBe(
      "Respuesta incorrecta",
    );
    expect(findReportReason("enunciado").label).toBe("Enunciado mal");
    expect(findReportReason("otra").label).toBe("Otra");
  });
});
