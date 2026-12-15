# Bloque I · Ingreso libre GSI A2

[Programa, anexo IX, apartado 4](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24839). Edición revisada el 15 de diciembre de 2026.

Los diez capítulos se editan aquí. Cada sección de segundo nivel ocupa una página. «Ponte a prueba» cierra el estudio. «Repaso» inicia una ficha escrita aparte, que puede tener varias páginas. «Fuentes» incluye los enlaces oficiales de la última página de estudio. Las preguntas son ejercicios propios.

## Regenerar las dos ediciones

Desde la raíz, con Python 3, ReportLab 4.4.10 y las fuentes Lato Regular y Bold en formato TTF. La variable LATO_DIR apunta a la carpeta con los dos archivos. Para comparar sin modificar los PDF publicados, indica un directorio temporal como último argumento.

```sh
python3 docs/temario/I/build.py public/study
npm test
npm run build
npm start
```

Con el servidor local en marcha, ejecuta en otra terminal lo siguiente. El comprobador usa PDF.js y el módulo de lienzo que instala como dependencia opcional en Node.

```sh
node scripts/check-study-pdfs.mjs http://127.0.0.1:3000 I
```

La prueba recorre las rutas de los temas y compara los bytes HTTP con los ficheros, el texto de cada página individual con el tomo, los marcadores y los enlaces de ida y vuelta. Renderiza las páginas a 390 y 960 píxeles. La comprobación de contenido se hace aparte.

## Referencias de revisión

- I.4 a I.7 cubren transparencia, igualdad, servicios de confianza y protección de datos. En I.7 se distingue el reglamento europeo modificado del proyecto de ley español. Los fundamentos técnicos de inteligencia artificial pertenecen a II.17.
- I.8 se contrastó con los resúmenes 008, 009 y 024 de [Preparatic](https://www.preparatic.org/material-preparatic-31/). Para las condiciones de empleo se separa el Estatuto básico de la reserva estatal y se explica el régimen transitorio del Real Decreto-ley 42/2026.
- I.9 se contrastó con los resúmenes 031, 045, 046 y 048. El repaso diferencia plazo de notificación, plazo de rechazo, categoría de sistema y conformidad.
- I.10 se contrastó con 030, 049 y 120. Para las denominaciones y competencias estatales se usaron los reales decretos 1118 y 1125 de 2024. Las fichas históricas de servicios permiten reconocer nombres, no atribuir competencias actuales.
- En el [cuestionario GSI-L 2022 del INAP](https://www.inap.es/documents/59312/2194953/Cuestionario_GSI-L_INAP.pdf/c7f32350-c713-c77a-e5c0-4e5cdda130e5) se contrastaron, entre otras, las preguntas 8, 9 y 10 sobre firma, personas obligadas y red administrativa y las 29 y 30 sobre adecuación y auditorías del ENS. En los apuntes del proyecto se revisaron también los supuestos de silencio, discriminación, autoconsulta de certificados y fases de gestión de incidentes. Las explicaciones provisionales del banco no sustituyen a las normas enlazadas.

