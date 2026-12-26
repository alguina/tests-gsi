"use client";

import { Card } from "@/components/ui/Card";
import { useI18n } from "@/lib/i18n/useI18n";
import { getStudyUpdates } from "@/lib/studyUpdates";

export function StudyUpdates({ topicCode }: { topicCode: string }) {
  const { t, locale } = useI18n();
  const updates = getStudyUpdates(topicCode);
  if (!updates.length) return null;

  const count = updates.reduce((sum, edition) => sum + edition.entries.length, 0);
  const corrections = updates.reduce((sum, edition) => sum + edition.entries.filter((entry) => entry.kind === "correction").length, 0);

  return (
    <Card tone={corrections ? "warning" : "default"} padding="sm">
      <details>
        <summary className="cursor-pointer text-base font-semibold text-text-primary">
          {t("study.updatesTitle", { count })}
          {corrections ? <span className="ml-2 text-sm font-medium text-text-secondary">· {t("study.updatesCountCorrections", { count: corrections })}</span> : null}
        </summary>
        <p className="mt-2 text-sm text-text-secondary">
          {corrections ? t("study.updatesWarning", { count: corrections }) : t("study.updatesReview")}
        </p>
        {updates.map(({ verifiedAt, entries }) => (
          <section key={verifiedAt} className="mt-4">
            <h2 className="text-sm font-semibold text-text-primary">
              {t("study.updatesVerified", {
                date: new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(verifiedAt)),
              })}
            </h2>
            <ul className="mt-3 space-y-4">
              {entries.map((entry) => (
                <li key={entry.id} className="border-t border-border-subtle pt-3">
                  <div className="flex flex-wrap gap-2 text-xs font-medium text-text-muted">
                    <span>{t(entry.kind === "correction" ? "study.updateCorrection" : "study.updateReview")}</span>
                    {entry.page ? <span>· {t("study.updatePage", { page: entry.page })}</span> : null}
                  </div>
                  <h3 className="mt-1 text-sm font-semibold text-text-primary">{entry.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-text-secondary">{entry.text}</p>
                  <a className="mt-1 inline-block break-words text-sm text-accent underline underline-offset-4" href={entry.url} target="_blank" rel="noreferrer">{entry.source}</a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </details>
      <p className="mt-1 text-xs text-text-muted">{t("study.updatesNoPdfChange")}</p>
    </Card>
  );
}
