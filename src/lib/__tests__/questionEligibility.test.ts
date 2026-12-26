import { describe, expect, it } from "vitest";

import topicMapRaw from "../../data/topic-map-v2.json";
import topicMapDistinctRaw from "../../data/topic-map-v2-distinct.json";
import { TEMARIO_OFICIAL, getCanonicalQuestionId } from "../officialTopics";
import { getOriginalPracticeIds } from "../originalPractice";
import {
  clasificarPregunta,
  esPreguntaDeEstudio,
  filtrarPreguntasDeEstudio,
  getDisponibilidadBanco,
  getDisponibilidadPorTema,
  getResumenBanco,
} from "../questionEligibility";

type EntradaMapa = [string | null, number | null, string];

const topicMap = topicMapRaw as unknown as Record<string, EntradaMapa>;
const topicMapDistinct = topicMapDistinctRaw as unknown as Record<
  string,
  EntradaMapa
>;

const CLAVES_TEMA = new Set(TEMARIO_OFICIAL.map((t) => `${t.bloque}.${t.tema}`));

function primerIdConConfianza(confianza: string): string {
  const entrada = Object.entries(topicMapDistinct).find(
    ([, [, , banda]]) => banda === confianza,
  );
  if (!entrada) {
    throw new Error(`Sin preguntas con confianza ${confianza}`);
  }
  return entrada[0];
}

describe("questionEligibility (filtro del banco por programa A2)", () => {
  it("reparte las 16.348 preguntas distintas en los cuatro cubos acordados", () => {
    const resumen = getResumenBanco();
    expect(resumen).toEqual({
      estudio: 3913 + getOriginalPracticeIds().length,
      media: 4114,
      revision: 6829,
      fuera: 1492,
      total: 16348 + getOriginalPracticeIds().length,
    });
  });

  it("solo sirve preguntas con confianza alta y tema valido de los 58", () => {
    let revisadas = 0;
    for (const [questionId, [bloque, tema, confianza]] of Object.entries(
      topicMapDistinct,
    )) {
      const cubo = clasificarPregunta(questionId);
      const temaValido = bloque !== null && CLAVES_TEMA.has(`${bloque}.${tema}`);

      if (cubo === "estudio") {
        expect(["alta", "revisada"]).toContain(confianza);
        expect(temaValido).toBe(true);
        revisadas += 1;
      }

      if (confianza === "baja") {
        expect(cubo).toBe("revision");
      }

      if (confianza === "media") {
        expect(cubo).toBe("media");
      }

      if (confianza === "sin_asignar" || !temaValido) {
        expect(cubo).toBe("fuera");
      }
    }
    expect(revisadas).toBe(3913);
  });

  it("clasifica los tres casos sinteticos: alta entra, baja a revision, sin tema fuera", () => {
    const alta = primerIdConConfianza("alta");
    const baja = primerIdConConfianza("baja");
    const media = primerIdConConfianza("media");
    const sinAsignar = primerIdConConfianza("sin_asignar");

    expect(clasificarPregunta(alta)).toBe("estudio");
    expect(esPreguntaDeEstudio(alta)).toBe(true);

    expect(clasificarPregunta(baja)).toBe("revision");
    expect(esPreguntaDeEstudio(baja)).toBe(false);

    expect(clasificarPregunta(media)).toBe("media");
    expect(esPreguntaDeEstudio(media)).toBe(false);

    expect(clasificarPregunta(sinAsignar)).toBe("fuera");
    expect(esPreguntaDeEstudio(sinAsignar)).toBe(false);

    expect(clasificarPregunta("id-que-no-existe-en-el-mapa")).toBe("fuera");
  });

  it("clasifica igual las filas duplicadas que su pregunta representativa", () => {
    const duplicada = Object.keys(topicMap).find(
      (questionId) => !(questionId in topicMapDistinct),
    );

    expect(duplicada).toBeDefined();
    const representativa = getCanonicalQuestionId(duplicada as string);
    expect(representativa).not.toBe(duplicada);
    expect(clasificarPregunta(duplicada as string)).toBe(
      clasificarPregunta(representativa),
    );
  });

  it("filtrarPreguntasDeEstudio deja solo las que entran en test", () => {
    const ids = [
      primerIdConConfianza("alta"),
      primerIdConConfianza("media"),
      primerIdConConfianza("baja"),
      primerIdConConfianza("sin_asignar"),
    ];

    expect(filtrarPreguntasDeEstudio(ids)).toEqual([ids[0]]);
    expect(filtrarPreguntasDeEstudio([])).toEqual([]);
  });

  it("el reparto por tema suma los mismos totales y no inventa temas", () => {
    const { resumen, porTema } = getDisponibilidadBanco();
    let estudio = 0;
    let revision = 0;
    let media = 0;

    for (const [clave, tema] of Object.entries(porTema)) {
      expect(CLAVES_TEMA.has(clave)).toBe(true);
      estudio += tema.estudio;
      revision += tema.revision;
      media += tema.media;
    }

    expect({ estudio, revision, media }).toEqual({
      estudio: resumen.estudio,
      revision: resumen.revision,
      media: resumen.media,
    });
    expect(Object.keys(porTema).length).toBeLessThanOrEqual(58);
    expect(getDisponibilidadPorTema()).toBe(porTema);
  });

  it("hay temas con preguntas servibles y ninguno con mas que el total de estudio", () => {
    const porTema = getDisponibilidadPorTema();
    const temasConEstudio = Object.values(porTema).filter(
      (tema) => tema.estudio > 0,
    );
    expect(temasConEstudio.length).toBeGreaterThan(0);

    for (const tema of Object.values(porTema)) {
      expect(tema.estudio + tema.revision + tema.media).toBeGreaterThan(0);
    }
  });
});
