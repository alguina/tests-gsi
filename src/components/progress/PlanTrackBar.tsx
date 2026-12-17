"use client";

import { cn } from "@/lib/ui/cn";

type PlanTrackBarProps = {
  /** Parte hecha del plan, entre 0 y 1. */
  actualFraction: number;
  /** Parte que el plan pide a día de hoy, entre 0 y 1. */
  expectedFraction: number;
  /** Texto para lectores de pantalla. */
  label: string;
  size?: "compact" | "full";
  className?: string;
};

/**
 * Barra del indicador: relleno = donde vas, línea discontinua = donde debería ir
 * el plan hoy, punto = tu posición exacta.
 */
export function PlanTrackBar({
  actualFraction,
  expectedFraction,
  label,
  size = "full",
  className,
}: PlanTrackBarProps) {
  const compact = size === "compact";

  return (
    <div
      className={cn(
        "relative w-full rounded-full bg-surface-muted",
        compact ? "h-2" : "h-3",
        className,
      )}
      role="img"
      aria-label={label}
    >
      <div
        className="absolute inset-y-0 left-0 rounded-full bg-accent"
        style={{ width: `${actualFraction * 100}%` }}
      />
      <div
        className="absolute inset-y-0 w-0 -translate-x-1/2 border-l-2 border-dashed border-text-primary/60"
        style={{ left: `${expectedFraction * 100}%` }}
      />
      <div
        className={cn(
          "absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface bg-accent",
          compact ? "h-3 w-3" : "h-4 w-4",
        )}
        style={{ left: `${actualFraction * 100}%` }}
      />
    </div>
  );
}
