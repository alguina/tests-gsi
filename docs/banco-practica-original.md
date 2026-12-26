# Banco de práctica independiente

Estas preguntas son de elaboración propia a partir de fuentes primarias. No son preguntas de exámenes oficiales ni material copiado de academias. Se identifican con `source_type = original-practice` y con el texto de procedencia «Banco propio · práctica original».

## Lote piloto I.7 (24/12/2026)

- 40 preguntas: 19 RGPD, 9 LOPDGDD y 12 Reglamento de IA.
- Enunciados y distractores originales, cuatro respuestas distintas, una solución, explicación y referencia de artículo.
- Fuentes: [RGPD](https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807), [LOPDGDD consolidada](https://www.boe.es/eli/es/lo/2018/12/05/3/con), [Reglamento de IA consolidado a 27/07/2026](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX%3A02024R1689-20260727).
- La reforma del artículo 10 del Reglamento de IA se ha contrastado con el [Reglamento (UE) 2026/1744](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX%3A32026R1744).
- Se han comprobado normativa y estructura; las explicaciones siguen en estado `draft` porque todavía no hay revisión humana. No se afirma que el contenido nunca deba actualizarse.

## Activación

Después de desplegar esta versión, entrar a Importar con acceso de administrador y pulsar «Importar banco». La acción inserta únicamente preguntas, opciones y explicaciones del pack; identifica cada elemento con claves estables, verifica respuestas y no sobrescribe filas existentes. Si falla, puede reintentarse.

El catálogo estático incorpora los IDs del pack desde el despliegue. Los resultados de la disponibilidad incluyen estos IDs incluso antes de la activación en Supabase; las sesiones verifican que las preguntas existan, estén activas y tengan respuesta correcta. Por eso se debe activar el pack inmediatamente después de desplegarlo y actualizar el banco offline si se usa.

Desde Estudiar, el botón «Test de preguntas nuevas» inicia una tanda de 25 exclusivamente de los lotes propios de ese tema. Los tests normales siguen combinando preguntas elegibles de todas las fuentes. El filtro también se respeta sin conexión si se ha descargado el pack actualizado.

No se necesita una suscripción a un LLM para utilizarlo. Las futuras ampliaciones deben seguir el mismo patrón, incluyendo fuentes actuales y comprobación de duplicados. No se ha ejecutado una búsqueda semántica de duplicados contra la base de producción.

## Siguiente fase

Ampliar progresivamente la cobertura de 58 temas, con prioridad para ENS/ENI, IA y desarrollo. Verificar cada lote antes de incorporarlo; distinguir siempre simulaciones oficiales del banco original.
