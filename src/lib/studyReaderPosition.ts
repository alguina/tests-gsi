/**
 * Dónde está el lector dentro del PDF.
 *
 * La página visible es la primera que se ve, no la última que avisa: con dos
 * páginas a la vez en pantalla, el orden en que responden los observadores no
 * es estable y la página guardada acababa bailando.
 */
export function clampPage(page: number, numPages: number): number {
  if (!Number.isFinite(numPages) || numPages < 1) return 1;
  if (!Number.isFinite(page)) return 1;
  return Math.min(Math.max(1, Math.trunc(page)), numPages);
}

/** La página que se está leyendo: la más alta de las que se ven. */
export function resolveVisiblePage(visiblePages: Iterable<number>): number | null {
  let topmost: number | null = null;

  for (const page of visiblePages) {
    if (!Number.isFinite(page) || page < 1) continue;
    if (topmost === null || page < topmost) topmost = page;
  }

  return topmost;
}

/**
 * Página a la que hay que volver al abrir el tema. Si el PDF se ha acortado y
 * la página guardada ya no existe, se abre la última.
 */
export function resolveRestorePage(savedPage: number, numPages: number): number {
  return clampPage(savedPage, numPages);
}
