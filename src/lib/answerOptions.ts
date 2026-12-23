/**
 * Opciones de una pregunta tal y como se pintan y se corrigen.
 *
 * El importador añadió en su día una cuarta opción de relleno (un guion
 * suelto) a preguntas que en origen tenían tres: 2.236 filas del banco, 437
 * preguntas distintas. La fila sigue en la base de datos y la letra de cada
 * respuesta no se toca; lo que se decide aquí es qué opciones se muestran.
 *
 * Regla: se quita una opción cuando su texto no dice nada (vacío o solo
 * guiones, puntos, rayas). Nunca se quita la respuesta correcta, y si al
 * limpiar la pregunta se queda con menos de dos opciones se deja entera:
 * mejor una opción fea que una pregunta imposible de contestar o corregir.
 */

const PLACEHOLDER_PATTERN = /^[-–—−_=•·.…\s]+$/;

export function isPlaceholderOptionText(text: string | null | undefined): boolean {
  if (typeof text !== "string") {
    return true;
  }

  const clean = text.trim();

  if (!clean) {
    return true;
  }

  return PLACEHOLDER_PATTERN.test(clean);
}

type OptionLike = { text: string; isCorrect?: boolean };

export function visibleOptions<T extends OptionLike>(options: T[]): T[] {
  if (options.length <= 2) {
    return options;
  }

  const real = options.filter((option) => !isPlaceholderOptionText(option.text));

  if (real.length < 2) {
    return options;
  }

  const correct = options.find((option) => option.isCorrect === true);

  if (correct && !real.includes(correct)) {
    return options;
  }

  return real;
}

/** ¿La pregunta tiene alguna opción de relleno? Para diagnóstico y reportes. */
export function hasPlaceholderOptions(options: OptionLike[]): boolean {
  return options.some((option) => isPlaceholderOptionText(option.text));
}
