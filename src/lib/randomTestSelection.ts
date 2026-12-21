/**
 * Reparto de las preguntas de un test aleatorio entre los bloques del programa.
 *
 * Que fija la convocatoria vigente (BOE-A-2026-24839, anexo IX, Cuerpo de
 * Gestion de Sistemas e Informatica, ingreso libre):
 *
 * - Punto 2.1.1: el primer ejercicio es un cuestionario de un maximo de 100
 *   preguntas sobre las materias del programa. No fija porcentajes por bloque.
 * - Punto 4 (programa): 58 temas en cuatro bloques, I: 10 temas, II: 17,
 *   III: 15 y IV: 16.
 *
 * Todos los temas del programa pesan lo mismo, asi que el test se reparte
 * proporcional a los temas de cada bloque (10/17/15/16 de 58) y no a partes
 * iguales. El reparto se hace por el metodo del resto mayor: las cuotas son
 * enteras y suman exactamente el numero de preguntas pedido.
 */

export type RepartoBloques = Record<string, number>;

/** Cuotas enteras proporcionales a los pesos, sumando exactamente `count`. */
export function proportionalQuotas(
  count: number,
  weights: RepartoBloques,
): RepartoBloques {
  const blocks = Object.keys(weights);
  const quotas: RepartoBloques = {};

  for (const block of blocks) {
    quotas[block] = 0;
  }

  const totalWeight = blocks.reduce(
    (sum, block) => sum + Math.max(0, weights[block]),
    0,
  );

  if (count <= 0 || totalWeight <= 0) {
    return quotas;
  }

  const exact = blocks.map((block) => {
    const value = (count * Math.max(0, weights[block])) / totalWeight;
    return { block, value, floor: Math.floor(value), remainder: value - Math.floor(value) };
  });

  let assigned = 0;

  for (const entry of exact) {
    quotas[entry.block] = entry.floor;
    assigned += entry.floor;
  }

  // Resto mayor: primero los que tienen mas decimal, y a igualdad el orden
  // alfabetico del bloque para que el resultado sea siempre el mismo.
  const byRemainder = [...exact].sort(
    (a, b) => b.remainder - a.remainder || a.block.localeCompare(b.block),
  );

  let index = 0;

  while (assigned < count && byRemainder.length) {
    quotas[byRemainder[index % byRemainder.length].block] += 1;
    assigned += 1;
    index += 1;
  }

  return quotas;
}

/**
 * Cuotas proporcionales recortadas a lo que hay en el banco.
 *
 * Si un bloque no tiene preguntas suficientes para su cuota, se queda con lo
 * que hay y el hueco se reparte entre los bloques que aun tienen margen,
 * empezando por los de mas peso. Si entre todos no llegan al numero pedido, el
 * resultado suma menos y quien llama decide (el test avisa en vez de servir
 * menos preguntas de las pedidas).
 */
export function allocateQuotas(
  count: number,
  weights: RepartoBloques,
  available: RepartoBloques,
): RepartoBloques {
  const quotas = proportionalQuotas(count, weights);
  const blocks = Object.keys(quotas);

  for (const block of blocks) {
    quotas[block] = Math.min(quotas[block], Math.max(0, available[block] ?? 0));
  }

  const assigned = blocks.reduce((sum, block) => sum + quotas[block], 0);
  let pending = count - assigned;

  while (pending > 0) {
    const withRoom = blocks
      .filter((block) => quotas[block] < Math.max(0, available[block] ?? 0))
      .sort(
        (a, b) =>
          Math.max(0, weights[b]) - Math.max(0, weights[a]) || a.localeCompare(b),
      );

    if (!withRoom.length) {
      break;
    }

    for (const block of withRoom) {
      if (pending <= 0) {
        break;
      }

      quotas[block] += 1;
      pending -= 1;
    }
  }

  return quotas;
}
