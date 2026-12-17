import { TemarioOficialPageContent } from "@/components/pages/TemarioOficialPageContent";
import { getOfficialCoverage } from "@/lib/officialTopics";
import {
  getDisponibilidadPorTema,
  getResumenBanco,
} from "@/lib/questionEligibility";

export default function TemarioOficialPage() {
  const cobertura = getOfficialCoverage();
  const resumen = getResumenBanco();
  const disponibilidad = getDisponibilidadPorTema();
  return (
    <TemarioOficialPageContent
      cobertura={cobertura}
      resumen={resumen}
      disponibilidad={disponibilidad}
    />
  );
}
