"use client";

import type { ReactNode } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { useI18n } from "@/lib/i18n/useI18n";
import { resolveRestorePage, resolveVisiblePage } from "@/lib/studyReaderPosition";
import {
  applyThemePreference,
  getCurrentTheme,
  THEME_CHANGE_EVENT,
  type Theme,
} from "@/lib/theme";

type PdfDocument = Awaited<ReturnType<(typeof import("pdfjs-dist"))["getDocument"]>["promise"]>;

type Props = {
  pdfUrl: string;
  title: string;
  initialPage: number;
  /** Devuelve false si no se pudo guardar la página. */
  onPageChange: (page: number) => boolean | void;
  children?: ReactNode;
  fullscreenActions?: ReactNode;
  settingsActions?: ReactNode;
};

type PdfPageProps = {
  document: PdfDocument;
  pageNumber: number;
  title: string;
  zoom: number;
  darkMode: boolean;
  trackingEnabled: boolean;
  onVisibilityChange: (page: number, visible: boolean) => void;
};

function PdfPage({ document, pageNumber, title, zoom, darkMode, trackingEnabled, onVisibilityChange }: PdfPageProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    const element = wrapperRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setShouldRender(true);
      },
      { rootMargin: "1200px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!trackingEnabled) return;
    const element = wrapperRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        onVisibilityChange(pageNumber, entry.isIntersecting && entry.intersectionRatio >= 0.15);
      },
      { threshold: [0.15, 0.5, 0.75] },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      onVisibilityChange(pageNumber, false);
    };
  }, [onVisibilityChange, pageNumber, trackingEnabled]);

  useEffect(() => {
    if (!shouldRender) return;
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    let cancelled = false;
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    let renderTask: ReturnType<Awaited<ReturnType<PdfDocument["getPage"]>>["render"]> | null = null;

    async function render() {
      const pdfPage = await document.getPage(pageNumber);
      if (cancelled || !wrapper || !canvas) return;
      const baseViewport = pdfPage.getViewport({ scale: 1 });
      const availableWidth = Math.min(960, Math.max(280, wrapper.clientWidth));
      const cssScale = availableWidth / baseViewport.width;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      const qualityScale = Math.max(1, zoom / 100);
      const viewport = pdfPage.getViewport({ scale: cssScale * pixelRatio * qualityScale });
      const sourceCanvas = window.document.createElement("canvas");
      sourceCanvas.width = Math.floor(viewport.width);
      sourceCanvas.height = Math.floor(viewport.height);
      const sourceContext = sourceCanvas.getContext("2d", { willReadFrequently: true });
      const context = canvas.getContext("2d");
      if (!sourceContext || !context) return;

      renderTask?.cancel();
      renderTask = pdfPage.render({ canvas: sourceCanvas, canvasContext: sourceContext, viewport });
      try {
        await renderTask.promise;
        if (cancelled) return;

        let contentLeft = 0;
        let contentRight = sourceCanvas.width;
        if (zoom > 100) {
          const pixels = sourceContext.getImageData(0, 0, sourceCanvas.width, sourceCanvas.height).data;
          const stride = 4;
          let firstInk = sourceCanvas.width;
          let lastInk = 0;
          for (let y = 0; y < sourceCanvas.height; y += stride) {
            for (let x = 0; x < sourceCanvas.width; x += stride) {
              const index = (y * sourceCanvas.width + x) * 4;
              const alpha = pixels[index + 3];
              const hasInk = alpha > 20 && (pixels[index] < 245 || pixels[index + 1] < 245 || pixels[index + 2] < 245);
              if (hasInk) {
                firstInk = Math.min(firstInk, x);
                lastInk = Math.max(lastInk, x);
              }
            }
          }
          if (firstInk < lastInk) {
            const padding = sourceCanvas.width * 0.025;
            const targetLeft = Math.max(0, firstInk - padding);
            const targetRight = Math.min(sourceCanvas.width, lastInk + padding);
            const cropProgress = Math.min(1, (zoom - 100) / 80);
            contentLeft = Math.floor(targetLeft * cropProgress);
            contentRight = Math.ceil(sourceCanvas.width - (sourceCanvas.width - targetRight) * cropProgress);
          }
        }

        const cropWidth = Math.max(1, contentRight - contentLeft);
        canvas.width = cropWidth;
        canvas.height = sourceCanvas.height;
        canvas.style.width = `${Math.min(100, zoom)}%`;
        canvas.style.height = "auto";
        context.drawImage(sourceCanvas, contentLeft, 0, cropWidth, sourceCanvas.height, 0, 0, cropWidth, sourceCanvas.height);
      } catch (error) {
        if (!cancelled && !(error instanceof Error && error.name === "RenderingCancelledException")) throw error;
      }
    }

    void render();
    const resizeObserver = new ResizeObserver(() => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => void render(), 120);
    });
    resizeObserver.observe(wrapper);

    return () => {
      cancelled = true;
      resizeObserver.disconnect();
      if (resizeTimer) clearTimeout(resizeTimer);
      renderTask?.cancel();
    };
  }, [document, pageNumber, shouldRender, zoom]);

  return (
    <div
      ref={wrapperRef}
      id={`pdf-page-${pageNumber}`}
      data-pdf-page={pageNumber}
      className={`mx-auto flex w-full max-w-[960px] scroll-mt-32 items-start justify-center ${shouldRender ? "" : "aspect-[210/297]"}`}
    >
      {shouldRender ? (
        <canvas
          ref={canvasRef}
          aria-label={`${title}, página ${pageNumber}`}
          className={`pdf-page-canvas h-auto max-w-full bg-white shadow-sm ${darkMode ? "pdf-page-canvas-dark" : ""}`}
        />
      ) : null}
    </div>
  );
}

export function PdfStudyReader({ pdfUrl, title, initialPage, onPageChange, children, fullscreenActions, settingsActions }: Props) {
  const { t } = useI18n();
  const containerRef = useRef<HTMLElement>(null);
  const initialPageRef = useRef(initialPage);
  const visiblePageRef = useRef(Math.max(1, initialPage));
  const visiblePagesRef = useRef<Set<number>>(new Set());
  const [document, setDocument] = useState<PdfDocument | null>(null);
  const [page, setPage] = useState(Math.max(1, initialPage));
  const [saveFailed, setSaveFailed] = useState(false);
  const [zoom, setZoom] = useState(100);
  const [trackingEnabled, setTrackingEnabled] = useState(false);
  const [error, setError] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isImmersive, setIsImmersive] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    initialPageRef.current = initialPage;
  }, [initialPage]);

  useEffect(() => {
    const savedZoom = Number(localStorage.getItem("gsi-a2-reader-zoom"));
    const initialZoom = savedZoom >= 60 && savedZoom <= 180
      ? savedZoom
      : window.matchMedia("(max-width: 639px)").matches ? 110 : 100;
    const frame = requestAnimationFrame(() => {
      setZoom(initialZoom);
      setTheme(getCurrentTheme());
    });

    function handleThemeChange(event: Event) {
      setTheme((event as CustomEvent<Theme>).detail);
    }
    window.addEventListener(THEME_CHANGE_EVENT, handleThemeChange);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener(THEME_CHANGE_EVENT, handleThemeChange);
    };
  }, []);

  useEffect(() => {
    function handleFullscreenChange() {
      setIsFullscreen(window.document.fullscreenElement === containerRef.current);
    }
    window.document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => window.document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  useEffect(() => {
    if (!settingsOpen && !isImmersive) return;
    const previousOverflow = window.document.body.style.overflow;
    window.document.body.style.overflow = "hidden";
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setSettingsOpen(false);
    }
    window.addEventListener("keydown", handleEscape);
    return () => {
      window.document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isImmersive, settingsOpen]);

  useEffect(() => {
    let cancelled = false;
    let loadingTask: ReturnType<(typeof import("pdfjs-dist"))["getDocument"]> | null = null;

    /**
     * Lleva la vista a la página guardada y solo entonces empieza a seguir el
     * scroll. Si la página todavía no está en el DOM se reintenta: antes se
     * lanzaba una sola vez y, si el lienzo aún no existía, el lector se quedaba
     * en la primera página y la guardaba encima de la buena.
     */
    function restorePage(pageNumber: number, attempt = 0) {
      if (cancelled) return;
      const element = window.document.getElementById(`pdf-page-${pageNumber}`);
      if (element) {
        element.scrollIntoView({ block: "start" });
        window.setTimeout(() => {
          if (!cancelled) setTrackingEnabled(true);
        }, 300);
        return;
      }
      if (attempt >= 60) {
        setTrackingEnabled(true);
        return;
      }
      requestAnimationFrame(() => restorePage(pageNumber, attempt + 1));
    }

    async function loadDocument() {
      try {
        setError(false);
        setTrackingEnabled(false);
        visiblePagesRef.current.clear();
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
        loadingTask = pdfjs.getDocument(pdfUrl);
        const loadedDocument = await loadingTask.promise;
        if (cancelled) return;
        const savedPage = resolveRestorePage(initialPageRef.current, loadedDocument.numPages);
        setDocument(loadedDocument);
        setPage(savedPage);
        visiblePageRef.current = savedPage;

        requestAnimationFrame(() => restorePage(savedPage));
      } catch {
        if (!cancelled) setError(true);
      }
    }

    void loadDocument();
    return () => {
      cancelled = true;
      void loadingTask?.destroy();
    };
  }, [pdfUrl]);

  const handleVisibilityChange = useCallback((pageNumber: number, visible: boolean) => {
    if (visible) visiblePagesRef.current.add(pageNumber);
    else visiblePagesRef.current.delete(pageNumber);

    const currentPage = resolveVisiblePage(visiblePagesRef.current);
    if (currentPage === null || currentPage === visiblePageRef.current) return;

    visiblePageRef.current = currentPage;
    setPage(currentPage);
    if (onPageChange(currentPage) === false) setSaveFailed(true);
  }, [onPageChange]);

  async function toggleFullscreen() {
    const element = containerRef.current;
    if (!element) return;
    const useImmersiveMode = window.matchMedia("(max-width: 639px)").matches || !element.requestFullscreen;
    if (useImmersiveMode) {
      const nextImmersive = !isImmersive;
      setIsImmersive(nextImmersive);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        window.document.getElementById(`pdf-page-${page}`)?.scrollIntoView({ block: "start" });
      }));
      return;
    }
    if (window.document.fullscreenElement === element) {
      await window.document.exitFullscreen();
      return;
    }
    await element.requestFullscreen();
  }

  function changeZoom(nextZoom: number) {
    const boundedZoom = Math.min(180, Math.max(60, nextZoom));
    setZoom(boundedZoom);
    localStorage.setItem("gsi-a2-reader-zoom", String(boundedZoom));
  }

  function toggleTheme() {
    applyThemePreference(theme === "dark" ? "light" : "dark");
  }

  const isDark = theme === "dark";
  const fullscreenActive = isFullscreen || isImmersive;

  return (
    <section ref={containerRef} data-reader-theme={theme} data-immersive={isImmersive ? "true" : "false"} className="pdf-study-reader -mx-4 scroll-mt-4 overflow-x-auto rounded-xl border border-border bg-surface sm:mx-0" aria-label={t("study.reader")}>
      <div className="pdf-reader-toolbar sticky top-[72px] z-10 flex min-h-12 items-center justify-between gap-3 border-b border-border bg-surface/95 px-3 py-2 backdrop-blur sm:p-3">
        <span className="text-sm tabular-nums text-text-secondary">{document ? t("study.pageCount", { page, count: document.numPages }) : t("study.loading")}</span>
        <div className="hidden items-center gap-2 sm:flex">
          <div className="flex items-center rounded-md border border-border bg-surface" aria-label={t("study.zoom")}>
            <button type="button" className="min-h-8 px-3 text-sm text-text-primary disabled:opacity-40" disabled={zoom <= 60} aria-label={t("study.zoomOut")} onClick={() => changeZoom(zoom - 10)}>−</button>
            <span className="min-w-12 text-center text-xs tabular-nums text-text-secondary">{zoom}%</span>
            <button type="button" className="min-h-8 px-3 text-sm text-text-primary disabled:opacity-40" disabled={zoom >= 180} aria-label={t("study.zoomIn")} onClick={() => changeZoom(zoom + 10)}>+</button>
          </div>
          <Button variant="subtle" size="sm" onClick={() => void toggleFullscreen()}>{fullscreenActive ? t("study.exitFullscreen") : t("study.fullscreen")}</Button>
          <Button variant="subtle" size="sm" onClick={() => setSettingsOpen(true)}>{t("study.readerSettings")}</Button>
        </div>
        <div className="flex items-center gap-1 sm:hidden">
          <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-full text-text-secondary hover:bg-surface-muted" aria-label={fullscreenActive ? t("study.exitFullscreen") : t("study.fullscreen")} onClick={() => void toggleFullscreen()}>
            <FullscreenIcon active={fullscreenActive} />
          </button>
          <button type="button" className="inline-flex h-10 min-w-10 items-center justify-center rounded-full px-2 text-sm font-semibold text-text-primary hover:bg-surface-muted" aria-label={t("study.readerSettings")} onClick={() => setSettingsOpen(true)}>Aa</button>
        </div>
      </div>

      {saveFailed ? (
        <p role="alert" className="border-b border-danger/30 bg-danger-muted px-3 py-2 text-xs leading-5 text-danger">
          {t("study.pageSaveFailed")}
        </p>
      ) : null}

      {error ? (
        <div className="flex min-h-[60vh] items-center justify-center p-6 text-center">
          <div className="max-w-md">
            <p className="text-sm text-text-secondary">{t("study.readerError")}</p>
            <Button href={pdfUrl} variant="secondary" className="mt-4">{t("study.openPdf")}</Button>
          </div>
        </div>
      ) : document ? (
        <div className="pdf-reader-pages space-y-4 bg-surface-muted p-3 sm:p-4">
          {Array.from({ length: document.numPages }, (_, index) => (
            <PdfPage key={index + 1} document={document} pageNumber={index + 1} title={title} zoom={zoom} darkMode={isDark} trackingEnabled={trackingEnabled} onVisibilityChange={handleVisibilityChange} />
          ))}
        </div>
      ) : (
        <div className="flex min-h-[60vh] items-center justify-center text-sm text-text-muted">{t("study.loading")}</div>
      )}
      {children}
      {fullscreenActive && document && page === document.numPages && fullscreenActions ? (
        <div className="fixed inset-x-0 bottom-0 z-20 flex flex-col gap-3 border-t border-border bg-surface/95 p-3 shadow-lg backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <p className="text-sm font-semibold text-text-primary">{t("study.finishTitle")}</p>
          {fullscreenActions}
        </div>
      ) : null}
      {settingsOpen ? (
        <div className="fixed inset-0 z-40 flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="reader-settings-title">
          <button type="button" className="absolute inset-0 bg-overlay" aria-label={t("study.closeSettings")} onClick={() => setSettingsOpen(false)} />
          <div className="relative z-10 w-full rounded-t-2xl border border-border bg-surface p-5 shadow-lg sm:max-w-md sm:rounded-xl">
            <div className="flex items-center justify-between gap-4">
              <h2 id="reader-settings-title" className="text-lg font-semibold text-text-primary">{t("study.readerSettings")}</h2>
              <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-full text-xl text-text-secondary hover:bg-surface-muted" aria-label={t("study.closeSettings")} onClick={() => setSettingsOpen(false)}>×</button>
            </div>

            <div className="mt-5 border-t border-border-subtle pt-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-text-primary">{t("study.textSize")}</p>
                  <p className="mt-1 text-xs text-text-muted">{t("study.textSizeHelp")}</p>
                </div>
                <div className="flex shrink-0 items-center rounded-lg border border-border bg-background">
                  <button type="button" className="h-11 w-11 text-lg text-text-primary disabled:opacity-40" disabled={zoom <= 60} aria-label={t("study.zoomOut")} onClick={() => changeZoom(zoom - 10)}>−</button>
                  <span className="min-w-14 text-center text-sm tabular-nums text-text-primary">{zoom}%</span>
                  <button type="button" className="h-11 w-11 text-lg text-text-primary disabled:opacity-40" disabled={zoom >= 180} aria-label={t("study.zoomIn")} onClick={() => changeZoom(zoom + 10)}>+</button>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-4 border-t border-border-subtle pt-5">
              <div>
                <p className="text-sm font-medium text-text-primary">{t("study.darkReading")}</p>
                <p className="mt-1 text-xs text-text-muted">{t("study.darkReadingHelp")}</p>
              </div>
              <button type="button" role="switch" aria-checked={isDark} className={`relative h-7 w-12 shrink-0 rounded-full transition ${isDark ? "bg-accent" : "bg-surface-muted"}`} onClick={toggleTheme}>
                <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm transition ${isDark ? "left-6" : "left-1"}`} />
              </button>
            </div>

            {settingsActions ? <div className="mt-5 border-t border-border-subtle pt-5">{settingsActions}</div> : null}
            <a className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-border bg-background px-4 text-sm font-medium text-text-primary" href={pdfUrl} target="_blank" rel="noreferrer">{t("study.openOriginalPdf")}</a>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function FullscreenIcon({ active }: { active: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      {active ? (
        <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
      ) : (
        <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
      )}
    </svg>
  );
}
