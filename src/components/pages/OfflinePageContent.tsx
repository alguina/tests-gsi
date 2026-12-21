"use client";

import { useCallback, useEffect, useState } from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { useI18n } from "@/lib/i18n/useI18n";
import {
  downloadOfflinePack,
  getOfflineStatus,
  removeOfflinePack,
  type OfflinePackResult,
  type OfflineProgress,
  type OfflineStatus,
} from "@/lib/offline/prepare";
import { syncOfflineQueueOnce } from "@/lib/offline/sync";
import { countQueue, countReports } from "@/lib/offline/idb";

function formatBytes(bytes: number, locale: string): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 MB";

  const megabytes = bytes / (1024 * 1024);

  if (megabytes < 0.1) {
    return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(
      bytes / 1024,
    )} KB`;
  }

  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(
    megabytes,
  )} MB`;
}

function formatDate(iso: string, locale: string): string {
  try {
    return new Intl.DateTimeFormat(locale, {
      dateStyle: "short",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function OfflinePageContent() {
  const { t, locale } = useI18n();
  const [status, setStatus] = useState<OfflineStatus | null>(null);
  const [progress, setProgress] = useState<OfflineProgress | null>(null);
  const [result, setResult] = useState<OfflinePackResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(0);
  const [isWorking, setIsWorking] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    const [next, queued, reports] = await Promise.all([
      getOfflineStatus(),
      countQueue().catch(() => 0),
      countReports().catch(() => 0),
    ]);
    setStatus(next);
    setPending(queued + reports);
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const handleDownload = useCallback(async () => {
    setIsWorking(true);
    setError(null);
    setResult(null);

    try {
      const pack = await downloadOfflinePack(setProgress);
      setResult(pack);
      await refresh();
    } catch (downloadError) {
      setError(
        downloadError instanceof Error ? downloadError.message : String(downloadError),
      );
    } finally {
      setProgress(null);
      setIsWorking(false);
    }
  }, [refresh]);

  const handleRemove = useCallback(async () => {
    setIsWorking(true);
    setError(null);
    setResult(null);

    try {
      await removeOfflinePack();
      await refresh();
    } catch (removeError) {
      setError(
        removeError instanceof Error ? removeError.message : String(removeError),
      );
    } finally {
      setIsWorking(false);
    }
  }, [refresh]);

  const handleSync = useCallback(async () => {
    setIsWorking(true);
    setSyncMessage(null);

    try {
      const sync = await syncOfflineQueueOnce();
      setSyncMessage(
        sync.uploaded > 0
          ? t("offline.syncDone", { count: sync.uploaded })
          : sync.reportsUploaded > 0
            ? t("offline.syncReportsDone", { count: sync.reportsUploaded })
            : t("offline.syncNothing"),
      );
      await refresh();
    } finally {
      setIsWorking(false);
    }
  }, [refresh, t]);

  const ready = status?.ready ?? false;
  const measuredBytes =
    (result?.cache.totalBytes ?? status?.cache.totalBytes ?? 0) +
    (result?.bankBytes ?? status?.meta?.payloadBytes ?? 0);

  const progressPercent =
    progress && progress.total > 0
      ? Math.min(100, Math.round((progress.done / progress.total) * 100))
      : 0;

  const phaseLabel = progress
    ? progress.phase === "pages"
      ? t("offline.phasePages", { done: progress.done, total: progress.total })
      : progress.phase === "pdfs"
        ? t("offline.phasePdfs", { done: progress.done, total: progress.total })
        : progress.phase === "bank"
          ? t("offline.phaseBank", { done: progress.done, total: progress.total })
          : t("offline.phaseManifest")
    : null;

  return (
    <PageContainer>
      <PageHeader
        eyebrow={t("offline.eyebrow")}
        title={t("offline.title")}
        description={t("offline.description")}
      />

      <Card as="section">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-medium tracking-tight text-text-primary">
              {ready ? t("offline.readyTitle") : t("offline.notReadyTitle")}
            </h2>
            <p className="mt-2 text-sm leading-6 text-text-secondary">
              {ready ? t("offline.readyBody") : t("offline.notReadyBody")}
            </p>
          </div>
          <span
            className={
              ready
                ? "rounded-full border border-success/30 bg-success-muted/40 px-3 py-1 text-xs text-success"
                : "rounded-full border border-border bg-surface-muted px-3 py-1 text-xs text-text-secondary"
            }
          >
            {ready ? t("offline.badgeReady") : t("offline.badgeEmpty")}
          </span>
        </div>

        {ready && status?.meta ? (
          <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-text-muted">{t("offline.statQuestions")}</dt>
              <dd className="text-text-primary">
                {new Intl.NumberFormat(locale).format(status.meta.questions)}
              </dd>
            </div>
            <div>
              <dt className="text-text-muted">{t("offline.statExplanations")}</dt>
              <dd className="text-text-primary">
                {new Intl.NumberFormat(locale).format(status.meta.explanations)}
              </dd>
            </div>
            <div>
              <dt className="text-text-muted">{t("offline.statPdfs")}</dt>
              <dd className="text-text-primary">
                {status.cache.pdfs.count} · {formatBytes(status.cache.pdfs.bytes, locale)}
              </dd>
            </div>
            <div>
              <dt className="text-text-muted">{t("offline.statPages")}</dt>
              <dd className="text-text-primary">{status.cache.pages.count}</dd>
            </div>
            <div>
              <dt className="text-text-muted">{t("offline.statBank")}</dt>
              <dd className="text-text-primary">
                {formatBytes(status.meta.payloadBytes, locale)}
              </dd>
            </div>
            <div>
              <dt className="text-text-muted">{t("offline.statDownloadedAt")}</dt>
              <dd className="text-text-primary">
                {formatDate(status.meta.downloadedAt, locale)}
              </dd>
            </div>
          </dl>
        ) : null}

        {status?.storage ? (
          <p className="mt-4 text-sm text-text-secondary">
            {t("offline.measured", {
              size: formatBytes(measuredBytes, locale),
              usage: formatBytes(status.storage.usageBytes, locale),
            })}
          </p>
        ) : null}

        {progress ? (
          <div className="mt-4">
            <div className="h-2 w-full overflow-hidden rounded-full bg-surface-muted">
              <div
                className="h-full bg-accent transition-all"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-text-secondary">{phaseLabel}</p>
          </div>
        ) : null}

        {error ? (
          <p className="mt-4 text-sm text-danger" role="alert">
            {t("offline.error", { detail: error })}
          </p>
        ) : null}

        <div className="mt-5 flex flex-wrap gap-3">
          <Button onClick={handleDownload} disabled={isWorking || !status?.supported}>
            {isWorking
              ? t("offline.downloading")
              : ready
                ? t("offline.update")
                : t("offline.download")}
          </Button>
          {ready ? (
            <Button variant="secondary" onClick={handleRemove} disabled={isWorking}>
              {t("offline.remove")}
            </Button>
          ) : null}
        </div>

        {!status?.supported ? (
          <p className="mt-3 text-sm text-warning">{t("offline.unsupported")}</p>
        ) : null}
      </Card>

      <Card as="section" className="mt-6">
        <h2 className="text-base font-medium tracking-tight text-text-primary">
          {t("offline.capabilitiesTitle")}
        </h2>
        <ul className="mt-3 space-y-2 text-sm leading-6 text-text-secondary">
          <li>{t("offline.capabilityRandom")}</li>
          <li>{t("offline.capabilityTopic")}</li>
          <li>{t("offline.capabilitySimulation")}</li>
          <li>{t("offline.capabilityMistakes")}</li>
          <li>{t("offline.capabilityHistory")}</li>
        </ul>
      </Card>

      <Card as="section" className="mt-6">
        <h2 className="text-base font-medium tracking-tight text-text-primary">
          {t("offline.queueTitle")}
        </h2>
        <p className="mt-2 text-sm text-text-secondary">
          {pending > 0
            ? t("offline.queuePending", { count: pending })
            : t("offline.queueEmpty")}
        </p>
        {pending > 0 ? (
          <div className="mt-4">
            <Button variant="secondary" onClick={handleSync} disabled={isWorking}>
              {t("offline.syncNow")}
            </Button>
          </div>
        ) : null}
        {syncMessage ? (
          <p className="mt-3 text-sm text-text-secondary" role="status">
            {syncMessage}
          </p>
        ) : null}
      </Card>

      <Card as="section" className="mt-6" tone="muted">
        <h2 className="text-base font-medium tracking-tight text-text-primary">
          {t("offline.howTitle")}
        </h2>
        <ul className="mt-3 space-y-2 text-sm leading-6 text-text-secondary">
          <li>{t("offline.howMac")}</li>
          <li>{t("offline.howIphone")}</li>
          <li>{t("offline.howLimits")}</li>
        </ul>
      </Card>
    </PageContainer>
  );
}
