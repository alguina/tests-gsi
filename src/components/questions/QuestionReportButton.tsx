"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useProfile } from "@/components/profile/ProfileProvider";
import { useI18n } from "@/lib/i18n/useI18n";
import { getReliableOfficialTopic } from "@/lib/officialTopics";
import { visibleOptions } from "@/lib/answerOptions";
import {
  QUESTION_REPORT_REASONS,
  submitQuestionReport,
  type QuestionReportReason,
} from "@/lib/questionReports";
import { cn } from "@/lib/ui/cn";
import { controlStyles, spacing } from "@/lib/ui/tokens";

/**
 * Botón "Reportar" de una pregunta.
 *
 * Funciona igual con red y sin ella: el reporte se apunta en el dispositivo y
 * se sube al momento si hay conexión; si no, sube solo con la cola de
 * sincronización. Se guarda con el enunciado, el tema oficial, el motivo y la
 * nota, para poder revisarlo después contra el temario.
 */

export type QuestionReportButtonProps = {
  questionId: string;
  questionText: string;
  options: { letter: string; text: string }[];
  selectedLetter?: string | null;
  className?: string;
};

type ReportStatus = "idle" | "saving" | "sent" | "pending" | "error";

export function QuestionReportButton({
  questionId,
  questionText,
  options,
  selectedLetter = null,
  className,
}: QuestionReportButtonProps) {
  const { t } = useI18n();
  const { profile } = useProfile();
  const [isOpen, setIsOpen] = useState(false);
  const [motivo, setMotivo] = useState<QuestionReportReason | null>(null);
  const [nota, setNota] = useState("");
  const [status, setStatus] = useState<ReportStatus>("idle");

  const shownOptions = useMemo(() => visibleOptions(options), [options]);

  const tema = useMemo(() => {
    const asignacion = getReliableOfficialTopic(questionId);

    if (!asignacion) {
      return { codigo: null as string | null, titulo: null as string | null };
    }

    return {
      codigo: `${asignacion.bloque}.${asignacion.tema}`,
      titulo: asignacion.titulo,
    };
  }, [questionId]);

  async function handleSubmit() {
    if (!motivo) {
      return;
    }

    setStatus("saving");

    try {
      const result = await submitQuestionReport({
        questionId,
        questionText,
        tema: tema.codigo,
        temaTitulo: tema.titulo,
        motivo,
        nota,
        opciones: shownOptions.map((option) => `${option.letter}) ${option.text}`),
        respuestaMarcada: selectedLetter,
        respuestaMarcadaTexto:
          shownOptions.find((option) => option.letter === selectedLetter)?.text ?? null,
        perfil: profile?.name ?? null,
      });

      setStatus(result.queued ? "pending" : "sent");
      setNota("");
      setMotivo(null);
      setIsOpen(false);
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          aria-expanded={isOpen}
          onClick={() => {
            setIsOpen((current) => !current);
            if (status === "error") {
              setStatus("idle");
            }
          }}
        >
          {t("report.button")}
        </Button>
        {status === "sent" ? (
          <span className="text-xs text-text-muted" role="status">
            {t("report.sent")}
          </span>
        ) : null}
        {status === "pending" ? (
          <span className="text-xs text-text-muted" role="status">
            {t("report.sentPending")}
          </span>
        ) : null}
        {status === "error" ? (
          <span className="text-xs text-danger" role="alert">
            {t("report.error")}
          </span>
        ) : null}
      </div>

      {isOpen ? (
        <Card tone="muted" padding="sm" className="shadow-none">
          <p className="text-sm font-medium text-text-primary">
            {t("report.title")}
          </p>
          <p className="mt-1 text-xs text-text-secondary">{t("report.help")}</p>

          <fieldset className="mt-3 space-y-1.5">
            <legend className="text-xs font-medium uppercase tracking-wide text-text-muted">
              {t("report.reasonLabel")}
            </legend>
            {QUESTION_REPORT_REASONS.map((reason) => (
              <label
                key={reason.id}
                className="flex cursor-pointer items-center gap-2 text-sm text-text-primary"
              >
                <input
                  type="radio"
                  name={`report-reason-${questionId}`}
                  value={reason.id}
                  checked={motivo === reason.id}
                  onChange={() => setMotivo(reason.id)}
                  className="h-4 w-4 accent-current"
                />
                {t(reason.labelKey)}
              </label>
            ))}
          </fieldset>

          <label
            htmlFor={`report-note-${questionId}`}
            className="mt-3 block text-xs font-medium uppercase tracking-wide text-text-muted"
          >
            {t("report.noteLabel")}
          </label>
          <textarea
            id={`report-note-${questionId}`}
            value={nota}
            onChange={(event) => setNota(event.target.value)}
            placeholder={t("report.notePlaceholder")}
            rows={2}
            maxLength={800}
            className={cn(
              spacing.controlRadius,
              controlStyles.field,
              controlStyles.fieldText,
              "mt-1 min-h-16 w-full p-2",
            )}
          />

          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              size="sm"
              onClick={() => void handleSubmit()}
              disabled={!motivo || status === "saving"}
            >
              {status === "saving" ? t("report.sending") : t("report.submit")}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              disabled={status === "saving"}
            >
              {t("report.cancel")}
            </Button>
          </div>
        </Card>
      ) : null}
    </div>
  );
}
