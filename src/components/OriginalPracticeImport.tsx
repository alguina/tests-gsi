"use client";

import { useState } from "react";
import { importOriginalPracticePack } from "@/app/actions/importOriginalPractice";
import { ORIGINAL_PRACTICE_PACKS } from "@/lib/originalPractice";
import { useI18n } from "@/lib/i18n/useI18n";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function OriginalPracticeImport() {
  const { t } = useI18n();
  const [busy, setBusy] = useState<string | null>(null);
  const [result, setResult] = useState<Record<string, { available: number; total: number }>>({});
  const [error, setError] = useState<string | null>(null);

  async function install(id: string) {
    setBusy(id);
    setError(null);
    try {
      const installed = await importOriginalPracticePack(id);
      setResult((previous) => ({ ...previous, [id]: installed }));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : String(reason));
    } finally {
      setBusy(null);
    }
  }

  return (
    <Card as="section" className="mb-6">
      <h2 className="text-lg font-semibold text-text-primary">{t("originalPractice.title")}</h2>
      <p className="mt-1 text-sm text-text-secondary">{t("originalPractice.description")}</p>
      <div className="mt-4 space-y-3">
        {ORIGINAL_PRACTICE_PACKS.map((pack) => (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3" key={pack.id}>
            <div>
              <p className="text-sm font-medium text-text-primary">{pack.title}</p>
              <p className="mt-1 text-xs text-text-muted">{t("originalPractice.count", { count: pack.questions.length })}</p>
              {result[pack.id] && <p role="status" className="mt-1 text-sm text-success">{t("originalPractice.saved", { available: result[pack.id].available, total: result[pack.id].total })}</p>}
            </div>
            <div className="flex flex-wrap gap-2">
              <Button disabled={busy !== null} onClick={() => void install(pack.id)} variant="secondary">
                {busy === pack.id ? t("originalPractice.importing") : t("originalPractice.install")}
              </Button>
              {(result[pack.id]?.available ?? 0) > 0 && <Button href={`/test?mode=official-topic&topic=${pack.topic}&count=25&source=original`}>{t("originalPractice.openTest")}</Button>}
            </div>
          </div>
        ))}
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-danger">{t("originalPractice.error", { error })}</p>}
    </Card>
  );
}
