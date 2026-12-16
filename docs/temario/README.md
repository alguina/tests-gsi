# GSI A2 de ingreso libre

El [anexo IX, apartado 4 del BOE-A-2026-24839](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24839) distribuye los 58 temas en 10, 17, 15 y 16. El catálogo conserva el código de cada uno de los 57 temas anteriores. II.17 se intercala entre II.16 y III.1. Los códigos de los bloques III y IV permanecen intactos.

## Material revisado a 16 de diciembre de 2026

| Código | Estudio y repaso | Referencias de revisión |
| --- | --- | --- |
| [I.1 a I.10](I/README.md) | Tomos de 116 y 22 páginas con índice enlazado | La ficha del bloque recoge las fuentes de revisión. I.7 trata el reglamento europeo de IA y la adaptación española. |
| [II.1](II/II1.md) | 22 y 3 páginas | Equipos, arquitecturas paralelas y nube. Preparatic 052–057. GSI-L 2022, preguntas 11, 12 y 81 sobre taxonomía, equipos e hipervisores. |
| [II.2](II/II2.md) | 31 y 3 páginas | Sistemas operativos. Preparatic 059–062. GSI-L 2022, preguntas 13, 14 y 69. Cuestionario del proyecto, preguntas 23, 74 y 75 sobre micronúcleo, modificación de página y fallo crítico. |
| [II.3](II/II3.md) | 27 y 3 páginas | Paradigmas y lenguajes. Preparatic 066–068 y 077. GSI-L 2022, preguntas 15, 59 y 60. La 15 se comenta por la ambigüedad entre Jenkins y Odoo 13. Cuestionario del proyecto, preguntas 24, 25, 36, 61, 62 y 64. |
| [II.4](II/II4.md) | 27 y 3 páginas | Inteligencia de negocios. Preparatic 028, 029, 033 y 075. GSI-L 2022, preguntas 16 y 17. Copia de 13/GSI-L, pregunta 50 sobre el área de preparación. Cuestionario del proyecto, pregunta 26 sobre el almacén de datos. |
| [II.5](II/II5.md) | 34 y 4 páginas | ANSI/SPARC, gestores relacionales, SQL e interoperabilidad. Preparatic 063 y 064. GSI-L 2022, preguntas 18, 19, 46, 47 y 71. Copia de 13/GSI-L, preguntas 23 y 24 sobre transacciones. Cuestionario del proyecto, preguntas 27 y 28. [Práctica de diez ejercicios con SQLite](II/II5.sql). |
| [II.6](II/II6.md) | 27 y 3 páginas | Cliente y servidor, capas, acceso multidispositivo, interoperabilidad y servicios web. Preparatic 058, 065, 092, 119 y 124. GSI-L 2022, preguntas 20, 61 y 62. Cuestionario del proyecto, preguntas 29, 30 y 66 sobre middleware, capas y WSDL. |
| [II.7](II/II7.md) | 27 y 4 páginas | Contenedores, microservicios, despliegue, monitorización y escalado. Preparatic 055, 065, 097 y 132. GSI-L 2022, preguntas 21–23 sobre registros de imágenes e integración y entrega continuas. Cuestionario del proyecto, preguntas 31 y 32 sobre aislamiento y GitOps. |
| [II.8](II/II8.md) | 28 y 4 páginas | Modelos OSI y TCP/IP, interfaces, protocolos, direccionamiento y encaminamiento. Preparatic 111 y 115. GSI-L 2022, preguntas 24 y 25. Cuestionario del proyecto, preguntas 33 y 34. Se distingue la función conceptual de sesión de la clasificación de protocolos reales y se resuelve la máscara /17. |
| [II.9](II/II9.md) | 29 y 4 páginas | SGML, HTML, XML y lenguajes de script. Preparatic 065 y 077. GSI-L 2022, preguntas 26 y 27 sobre buena formación y XLink. Cuestionario del proyecto, preguntas 35 y 36 sobre la raíz de un XML y la importación dinámica en Python. [Laboratorio XML](II/II9.py). |
| [II.10](II/II10.md) | 27 y 4 páginas | Análisis y gestión del riesgo, herramientas, ENS y RGPD. El [anuncio oficial del 9 de diciembre](https://administracionelectronica.gob.es/actualidad/noticias/2026/diciembre/MAGERIT-v4) y el [método MAGERIT 4](https://administracionelectronica.gob.es/content/dam/pae/pae-home/documentos/documentacion/metodologias-y-guias/mageritv4/20260706_MAGERIT_v4_ES_03r_acc_corregido.pdf) actualizan el material de Preparatic 047. Se contrasta el libro I de la versión 3 para resolver la pregunta 28 de GSI-L 2022 y se trabaja la pregunta 37 del cuestionario del proyecto sobre mapas de calor. |
| [II.17](II/II17.md) | 28 y 3 páginas | Fundamentos de IA. Contraste con los resúmenes 070 y 071 de [Preparatic](https://www.preparatic.org/material-preparatic-31/). El [cuestionario GSI-L de 2022](https://www.inap.es/documents/59312/2194953/Cuestionario_GSI-L_INAP.pdf/c7f32350-c713-c77a-e5c0-4e5cdda130e5) planteó cooperación distribuida en la pregunta 48 y minimax en la cuarta de reserva. |
| [III.5](III/III5.md) | 24 y 3 páginas | Tipos abstractos, ficheros, diseño, búsqueda y ordenación. Se contrastaron la abstracción del resumen 093 de Preparatic, los apuntes previos y la pregunta 28 del bloque III de la [copia del cuestionario 13/GSI-L](https://es.scribd.com/document/840121325/B-ejer-1-libre-AGE-2013) sobre el peor caso de quicksort. |

Los capítulos incluyen casos propios resueltos, cuatro preguntas con explicación y enlaces a las fuentes técnicas. La versión de repaso está escrita aparte. El resto de los PDF anteriores sigue accesible. Quedan por revisar II.11–II.16, III.1–III.4, III.6–III.15 y IV.1–IV.16. Se compila cada tomo cuando se dispone de todos los capítulos del bloque.

## Regeneración y pruebas

El bloque I conserva su [generador original](I/build.py). Para los bloques siguientes, el generador común lee los capítulos editables de la carpeta del bloque y contrasta sus identificadores con el catálogo de la aplicación. Cada apartado de segundo nivel ocupa una página. «Ponte a prueba» termina el estudio, «Repaso» inicia la otra edición y «Fuentes» reúne los enlaces.

Usa Python 3 con ReportLab 4.4.10. LATO_DIR indica dónde se encuentran Lato Regular y Bold en formato TTF. DEJAVU_DIR indica la ruta de DejaVu Sans y DejaVu Sans Bold para los símbolos matemáticos. Para probar en otro directorio, cambia el último argumento de los comandos de generación.

```sh
python3 docs/temario/build.py II public/study
python3 docs/temario/build.py III public/study
npm test
npm run build
npm start
```

Con el servidor en marcha, ejecuta en otra terminal las comprobaciones de PDF.js. Para un bloque todavía en curso, indica los números de tema por separado. Sin números se validan también los dos tomos, los marcadores y los enlaces del índice y de vuelta.

```sh
node scripts/check-study-pdfs.mjs http://127.0.0.1:3000 I
node scripts/check-study-pdfs.mjs http://127.0.0.1:3000 II 1 2 3 4 5 6 7 8 9 10 17
node scripts/check-study-pdfs.mjs http://127.0.0.1:3000 III 5
```

La práctica de II.5 usa exclusivamente datos de ejemplo. Desde la raíz del repositorio se puede ejecutar con SQLite 3.39 o posterior en una base temporal en memoria.

```sh
sqlite3 -header -column :memory: < docs/temario/II/II5.sql
```

La práctica de II.9 usa Python 3 con lxml (probada con 6.1.1). Parte de una agenda de dos talleres y no lee archivos externos. Contrasta ocho documentos con DTD y XSD, ejecuta seis consultas XPath y comprueba la lista HTML generada con XSLT. Los validadores analizan copias independientes para evitar que las anotaciones de identificadores de uno influyan en el siguiente.

```sh
python3 docs/temario/II/II9.py
```

## Preguntas y progreso

Cada marcador sigue bajo la clave de su perfil y de su tema. Al añadir II.17 no se marca como leído aunque III.5 figure completado. Una página guardada conserva su número, aunque el texto situado en esa página puede haber cambiado.

La clasificación provisional v2 precede a la separación. Los mapas guardan identificadores y confianza, sin los enunciados. Para repartir las preguntas mixtas hay que contrastar cada enunciado y sus opciones con el programa, manteniendo las correspondencias entre copias importadas. Se conservan por ahora los identificadores, las asignaciones y los intentos previos. II.17 no ofrece un test automático mientras carezca de preguntas elegibles. Los ejercicios razonados del PDF sirven para autoevaluación y no generan sesiones ni resultados en la aplicación.
