import topicMapDistinctRaw from "@/data/topic-map-v2-distinct.json";
import {
  esConfianzaDeEstudio,
  getCanonicalQuestionId,
  getOfficialTopic,
} from "@/lib/officialTopics";

/**
 * Regla unica del banco de preguntas para el dia a dia de la app.
 *
 * El banco importado mezcla examenes de programas distintos (Preparatic A1 e
 * INAP GSI), asi que no todo lo que hay en `questions` pertenece al programa
 * GSI A2. Esta capa decide, pregunta a pregunta, en que cubo cae:
 *
 * - "estudio": confianza alta y tema valido de los 58 del anexo IX. Es lo
 *   unico que se sirve en entrenamiento, tests mixtos, simulacros, repaso de
 *   fallos y tests por tema.
 * - "revision": confianza baja. Va a la lista de revision manual; no se sirve.
 * - "media": confianza media. Queda aparte, tampoco se sirve, hasta que se
 *   revise o se decida lo contrario.
 * - "fuera": sin tema asignado (o sin entrada en el mapa). Nunca se sirve.
 *
 * El mapeo es la propuesta v2 (docs/mapeo-temas-oficiales-v2.md), todavia sin
 * revision humana pregunta a pregunta.
 */
export type CuboBanco = "estudio" | "revision" | "media" | "fuera";

export function clasificarPregunta(questionId: string): CuboBanco {
  const asignacion = getOfficialTopic(getCanonicalQuestionId(questionId));

  if (!asignacion) {
    return "fuera";
  }

  if (esConfianzaDeEstudio(asignacion.confianza)) {
    return "estudio";
  }

  if (asignacion.confianza === "baja") {
    return "revision";
  }

  if (asignacion.confianza === "media") {
    return "media";
  }

  return "fuera";
}

/** Atajo para las consultas que solo sirven preguntas de test. */
export function esPreguntaDeEstudio(questionId: string): boolean {
  return clasificarPregunta(questionId) === "estudio";
}

export function filtrarPreguntasDeEstudio(questionIds: string[]): string[] {
  return questionIds.filter(esPreguntaDeEstudio);
}

export type ResumenBanco = {
  estudio: number;
  revision: number;
  media: number;
  fuera: number;
  total: number;
};

export type DisponibilidadTema = {
  estudio: number;
  revision: number;
  media: number;
};

export type DisponibilidadBanco = {
  resumen: ResumenBanco;
  porTema: Record<string, DisponibilidadTema>;
};

const DISTINCT_QUESTION_IDS = Object.keys(
  topicMapDistinctRaw as Record<string, unknown>,
);

let cacheDisponibilidad: DisponibilidadBanco | null = null;

/**
 * Reparto de las preguntas DISTINTAS del banco (16.348) entre los cuatro
 * cubos, y por tema oficial. Se calcula una vez por proceso.
 */
export function getDisponibilidadBanco(): DisponibilidadBanco {
  if (cacheDisponibilidad) {
    return cacheDisponibilidad;
  }

  const resumen: ResumenBanco = {
    estudio: 0,
    revision: 0,
    media: 0,
    fuera: 0,
    total: 0,
  };
  const porTema: Record<string, DisponibilidadTema> = {};

  for (const questionId of DISTINCT_QUESTION_IDS) {
    const cubo = clasificarPregunta(questionId);
    resumen[cubo] += 1;
    resumen.total += 1;

    if (cubo === "fuera") {
      continue;
    }

    const asignacion = getOfficialTopic(questionId);
    if (!asignacion) {
      continue;
    }

    const clave = `${asignacion.bloque}.${asignacion.tema}`;
    const tema = porTema[clave] ?? { estudio: 0, revision: 0, media: 0 };
    tema[cubo] += 1;
    porTema[clave] = tema;
  }

  cacheDisponibilidad = { resumen, porTema };
  return cacheDisponibilidad;
}

export function getResumenBanco(): ResumenBanco {
  return getDisponibilidadBanco().resumen;
}

export function getDisponibilidadPorTema(): Record<string, DisponibilidadTema> {
  return getDisponibilidadBanco().porTema;
}

let cacheIdsServidas: string[] | null = null;

/**
 * Ids representativos de las preguntas distintas que la app sirve de verdad.
 *
 * Es exactamente el mismo conjunto que reparten los tests por tema
 * (`getOfficialTopicQuestionIds`) y el que suma el cubo "estudio" de
 * `getDisponibilidadBanco`: un id por pregunta, sin las copias que deja el
 * importar el mismo examen varios anos. Cualquier modo que tenga que elegir
 * preguntas al azar debe salir de aqui, no de una consulta a la base.
 */
export function getServedQuestionIds(): string[] {
  if (!cacheIdsServidas) {
    cacheIdsServidas = DISTINCT_QUESTION_IDS.filter((questionId) =>
      esPreguntaDeEstudio(questionId),
    );
  }

  return cacheIdsServidas;
}
