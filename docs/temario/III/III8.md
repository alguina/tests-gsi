# III.8 · Implantación, cambio y mantenimiento

## El día en que cambia el sistema
Veinte oficinas van a sustituir su agenda. La nueva aplicación está aprobada para instalar. Todavía quedan citas en la anterior, personas que conocen un único procedimiento y recordatorios programados para mañana. Si se apagan los equipos antiguos hoy, ¿quién podrá atender a la primera persona de mañana?
Una **implantación** organiza el paso del sistema construido al uso real. Incluye personas, procedimientos, datos, infraestructura y responsabilidades. La **instalación** prepara una versión en un destino. El **cambio** comprende tanto la transición técnica como la adopción de la nueva manera de trabajar.
### Mapa del tema
| Pregunta | Recorrido |
| ¿Qué llega y qué falta? | Recepción, inventario, requisitos previos, conformidad y plan. |
| ¿Cómo sustituir lo existente? | Cambio directo, paralelo, piloto y por fases. Migración de aplicaciones y datos. |
| ¿Cuándo abrir? | Instalación, validación, aceptación, corte y retorno. |
| ¿Ha merecido la pena? | Estabilización, indicadores, evaluación posterior y mejora. |
| ¿Cómo sigue vivo el servicio? | Mantenimiento, cambios, regresión, acuerdos de servicio y retirada. |
> Usaremos decisiones y umbrales de una oficina ficticia. En cada fase conviene identificar el responsable, la evidencia y la alternativa si el resultado no es el previsto.

## Recibir, aceptar, instalar y activar
| Concepto | Qué se puede demostrar |
| Entrega | El proveedor o equipo pone a disposición un conjunto de productos identificados. |
| Recepción material | El destinatario registra lo recibido y comprueba su correspondencia con el inventario previsto. |
| Instalación | La versión queda preparada en el entorno de destino con sus dependencias y parámetros. |
| Aceptación | La autoridad designada comprueba los criterios acordados y deja constancia de su decisión. |
| Activación | El servicio empieza a atender operaciones reales dentro del alcance autorizado. |
### El orden depende del acuerdo
Puede ser necesario instalar en una sede de prueba para poder aceptar, aunque ya se haya registrado la entrega física. En otras adquisiciones se admite el producto en fábrica y después se comprueba la instalación concreta en destino. Por eso hay que identificar de qué hito habla el enunciado.
En la contratación pública española, la **recepción o conformidad contractual** tiene efectos jurídicos propios. El artículo 210 de la Ley 9/2017 prevé un acto formal y positivo de recepción o conformidad de la Administración. El albarán de llegada de una caja no prueba por sí solo esa conformidad.
> Distingue la decisión contractual, la aceptación funcional y la autorización para abrir el servicio. Pueden coincidir en una fecha, pero cada una necesita su evidencia.

## Qué comprobar en la recepción
La referencia es el pedido, pliego, contrato o descripción de entrega aprobada. Antes de abrir el servicio se revisan procedencia, integridad, compatibilidad y posibilidad de mantener la solución.
| Elemento | Comprobación |
| Equipos | Modelo, número de serie, componentes, accesorios, estado, ubicación asignada, garantía y soporte. |
| Software | Producto, edición, revisión, plataforma, paquetes requeridos, procedencia, huella de referencia y derechos de uso. |
| Información | Instalación, operación, manuales, incidencias conocidas, condiciones de mantenimiento y vías de asistencia. |
| Datos y accesos | Formatos, volumen, responsable de custodia, inventario de permisos y entrega por canales autorizados. |
| Evidencia | Fecha, responsable, identificación de lo recibido, resultados, reservas y acciones pendientes. |
### Caso resuelto
Llegan 20 terminales y faltan dos lectores necesarios para identificar citas. El recuento de terminales coincide, pero dos puestos no pueden realizar el trámite. Se registra la diferencia, se determina qué parte puede probarse y se reclama el componente pendiente por el procedimiento previsto.
> Una comprobación de inventario no demuestra interoperabilidad. Ensaya un puesto representativo con la versión real del controlador, la red y el perfil usado en la oficina.

## Plan de implantación
El **plan de implantación** concreta el alcance del cambio, su calendario, los recursos, la estrategia de sustitución, las pruebas y la decisión de entrada en servicio. El **guion de corte** detalla la ejecución en la ventana elegida.
### Inventario de dependencias
Identifica canales que crean citas, servicios de identidad, calendarios, impresoras, mensajes pendientes, sistemas consumidores, tareas programadas y soporte. Pregunta por lo que funciona de noche o solo al cierre de mes. Una semana de observación puede ocultar esos procesos.
| Responsabilidad | Acuerdo previo |
| Negocio | Define resultados críticos, valida datos y decide la aceptación funcional. |
| Operación | Prepara infraestructura y copias, instala, supervisa y ejecuta la recuperación autorizada. |
| Equipo de datos | Extrae, transforma, carga y presenta la conciliación. |
| Coordinación | Ordena hitos, recoge evidencias y eleva la decisión de continuar o volver según la autoridad asignada. |
| Soporte y formación | Preparan materiales por perfil, atención de incidencias y canales de comunicación. |
> Fija una hora límite para decidir el retorno. Si se espera hasta agotar la ventana para plantearlo, puede faltar tiempo para recuperar el servicio anterior.

## Cuatro estrategias de sustitución
| Estrategia | Qué cambia y qué se arriesga |
| Directa | En el momento acordado se deja la anterior y entra la nueva. Acorta la coexistencia. Concentra el riesgo del corte. |
| En paralelo | Se procesan operaciones comparables con ambos sistemas durante un periodo. Permite cotejar, pero duplica esfuerzo y obliga a gobernar discrepancias. |
| Piloto | Una parte representativa de la organización usa primero el nuevo sistema. Limita la exposición y permite aprender antes de extender. |
| Por fases | Las funciones, sedes o grupos se trasladan por etapas planificadas. Reduce el tamaño de cada cambio y exige mantener las interfaces transitorias. |
### Aplicación a veinte oficinas
Cambiar todas en la misma noche es una sustitución directa global. Elegir dos oficinas para decidir si el sistema está preparado es un piloto. Desplegar después en grupos de seis es un avance por fases. Comparar durante dos días los cálculos de disponibilidad de las dos aplicaciones es funcionamiento paralelo para esa operación.
> Una sede piloto puede cambiar directamente o funcionar en paralelo. Piloto pregunta dónde se aprende primero. Paralelo pregunta qué sistemas procesan simultáneamente el mismo trabajo.

## Elegir según el coste de equivocarse
La sustitución directa puede encajar si el nuevo sistema es acotado, se ha ensayado bien y la convivencia sería incompatible. El paralelo resulta valioso si se pueden comparar resultados y el coste de un error justifica el trabajo adicional. Hay que asegurar que la comparación no duplique efectos externos.
### El recordatorio que saldría dos veces
Durante el paralelo, los dos sistemas calculan los recordatorios del día. Solo uno queda autorizado para enviarlos. El otro registra el resultado que habría producido. Se comparan destinatarios de prueba, recuentos, referencias y horarios antes de decidir.
| Riesgo | Medida |
| Dos verdades diferentes | Acordar qué sistema manda por dato y operación, cómo se sincronizan y quién resuelve discrepancias. |
| Piloto demasiado favorable | Incluir una oficina de alta demanda y otra con conectividad o equipamiento representativos. |
| Transición indefinida | Definir criterios de salida del paralelo, coste máximo y fecha para revisar la decisión. |
| Funciones separadas que comparten una regla | Mantener compatibilidad temporal y probar también los recorridos que cruzan ambas versiones. |
> Que dos sistemas produzcan el mismo resultado tampoco demuestra corrección. Si ambos parten de la misma regla errónea, hará falta un oráculo independiente.

## Migrar una aplicación
Una **migración** cambia la aplicación, la plataforma, los datos o una combinación de ellos. La **estrategia de sustitución** explica cómo se pasa de un servicio a otro. La **técnica de migración** describe qué se transforma.
| Opción | Qué se conserva o modifica |
| Rehosting | Trasladar la aplicación a otra infraestructura con pocos cambios internos. Es el traslado conocido como lift and shift. |
| Replatforming | Ajustarla para aprovechar componentes de la nueva plataforma, como una base gestionada, sin rediseñar por completo la solución. |
| Refronting | Cambiar la capa de presentación o anteponer una nueva interfaz conservando buena parte de la lógica existente. |
| Refactorizar o rediseñar | Modificar la estructura interna o replantear la arquitectura cuando se necesita un cambio más profundo. |
| Reemplazar o retirar | Adoptar otro producto que cubra la necesidad o eliminar una aplicación que ya no aporta servicio. |
### Pregunta 54 de ingreso libre de 2022
El enunciado combina un destino, la nube, con términos que describen cambios técnicos. Pasar a la nube puede hacerse mediante traslado o adaptación. Renovar la interfaz también es una estrategia reconocible. La opción Reprompting no identifica una técnica de migración en ese contexto.
> Un traslado con pocos cambios internos puede hacerse en veinte sedes por fases. La cantidad de cambios técnicos y la forma de introducirlos son decisiones distintas.

## Migración de datos
El traslado empieza por conocer la fuente y el significado de cada dato. Un identificador puede ser único solo dentro de una oficina. En destino se necesita conservar esa distinción o definir una clave nueva con correspondencia verificable.
| Paso | Ejemplo de decisión |
| Perfilar | Contar registros por sede, detectar campos vacíos, duplicados, codificaciones y valores inesperados. |
| Mapear | Relacionar origen y destino, tipos, unidades, códigos de estado, zona horaria y transformaciones admitidas. |
| Extraer | Fijar instante de corte y obtener un conjunto coherente, incluidas las relaciones entre expedientes. |
| Transformar | Convertir con reglas aprobadas, evitar inventar valores y registrar las excepciones. |
| Cargar | Respetar dependencias, por ejemplo oficinas antes que huecos y citas. Registrar lotes y puntos de reinicio. |
| Conciliar | Contrastar identificadores, cantidades, estados, totales y ejemplos contra la fuente de referencia. |
**ETL** resume en inglés extracción, transformación y carga. En el patrón ELT la transformación principal se realiza después de cargar en el destino preparado.
> Si falla el lote 8, reejecutarlo no debería insertar por segunda vez los registros que ya se confirmaron. Diseña claves estables y un mecanismo de reanudación que se haya ensayado.

## Ejercicio de conciliación
Antes del corte hay 12.000 citas. Se decide archivar aparte 200 canceladas antiguas. Durante la extracción, el sistema anterior sigue abierto y se crean 35 citas más. Se supone que no hay otras modificaciones. El lote final debe recoger ese incremento.
### Calcular el universo correcto
La carga inicial esperada es 12.000 − 200 = 11.800. Tras aplicar las altas posteriores se esperan **11.835** en destino. En el informe aparecen 11.835 filas, pero solo 11.834 identificadores distintos.
| Indicio | Qué hacer antes de aceptar |
| Hay una repetición neta | Agrupar por clave del origen y comprobar que la transformación no ha fusionado identificadores de sedes distintas. |
| Puede faltar otro registro | Comparar conjuntos en ambos sentidos. El recuento total correcto no descarta falta de una cita y duplicación de otra. |
| Hay que validar el contenido | Contrastar hora, sede, estado y relación con el usuario, además del identificador. |
Una **carga diferencial** incorpora las altas, bajas y modificaciones posteriores a la referencia inicial. Si se permite seguir escribiendo, hay que capturar todas hasta un límite final conocido y decidir cómo resolver conflictos.
> En el ejemplo solo hay altas porque así lo fija el enunciado. En una migración real, una cancelación posterior también debe llegar a destino aunque reduzca el total.

## Preparar e instalar
Antes de tocar el destino verifica capacidad, alimentación, conectividad, compatibilidad de versiones y espacio para datos, registros, copias y vuelta atrás. Documenta la situación inicial. Un listado de equipos no sustituye la prueba de que pueden trabajar juntos.
### Una secuencia de instalación
| Paso | Evidencia que se conserva |
| Preparar | Entorno identificado, permisos concedidos, dependencias disponibles, copia verificada y restauración ensayada. |
| Instalar | Versión exacta del paquete, procedencia, opciones seleccionadas y registro de la ejecución. |
| Configurar | Parámetros de la sede, conexión con servicios, perfiles, calendarios y tareas programadas. |
| Verificar | Arranque, acceso con perfiles de prueba, integración y recorrido básico con resultado conocido. |
| Registrar | Inventario actualizado, diferencias respecto al diseño, responsable, fecha y canal de soporte. |
### Avería localizada
La aplicación abre en todos los puestos, pero solo dos no imprimen. Compara red, cola, permisos, modelo y controlador del equipo afectado con otro que funciona. Envía un documento de prueba sin datos reales. Si la prueba del equipo falla, reinstalar el servidor de la agenda no es una primera medida razonable.
> Ensaya el procedimiento desde un entorno limpio. Puede faltar una dependencia que ya existía en la máquina de quien redactó el manual.

## El guion de corte y su reloj
La **ventana de cambio** es el intervalo autorizado para afectar al servicio. El **corte** coordina el último trabajo del sistema anterior, la sincronización final y el paso de usuarios e interfaces al nuevo.
### Ventana de 20.00 a 23.00
| Hora | Paso previsto |
| 20.00 | Avisar, cerrar las entradas de escritura previstas, controlar trabajos pendientes y fijar la última operación aceptada. |
| 20.15 | Aplicar la carga diferencial y cotejar identificadores, saldos y mensajes. |
| 21.00 | Probar la consulta, reserva y anulación controladas en los dos canales. Verificar que solo existe un emisor de avisos. |
| 21.45 | Reunir evidencias. La autoridad designada decide continuar, subsanar dentro del margen o volver. |
| Tras la decisión | Abrir de forma controlada, observar las primeras operaciones y comunicar estado. Si procede el retorno, ejecutar su guion. |
### Hora límite calculada
La recuperación anterior necesita 35 minutos. Verificarla, 15. El margen de seguridad es de 10. Se reservan 60 minutos en total. Por tanto, a las **22.00** como máximo debe poder empezar el retorno. La reunión de las 21.45 deja quince minutos para decidir.
> Si a las 21.50 falta cuadrar un saldo y se estiman veinte minutos para investigarlo, resolverlo antes de las 22.00 ya no cabe. Aplica el criterio de parada autorizado.

## Continuidad y vuelta atrás
Una **copia** protege un estado. La **restauración** recupera datos o componentes desde ella. Una **reversión** devuelve el servicio a la solución elegida como alternativa. Puede exigir restaurar datos, cambiar rutas, reactivar colas y conciliar operaciones recientes.
| Objetivo | Pregunta y ejemplo |
| RTO, Recovery Time Objective | Objetivo de tiempo de recuperación. Si el servicio cae a las 10.00 y se fija una hora, se pretende restablecerlo como tarde a las 11.00. |
| RPO, Recovery Point Objective | Objetivo de punto de recuperación. Si se admite perder como máximo 15 minutos de datos, el estado recuperable debe llegar al menos a las 9.45 para ese fallo. |
### Prueba resuelta
La última copia recuperable es de las 9.30. No hay registros posteriores que permitan reconstruir el trabajo. Se recupera a las 10.40. Se cumple el objetivo temporal de una hora, pero se pierden 30 minutos de datos y se incumple el objetivo de 15.
Si ya se admitieron citas nuevas, define cómo preservar sus identificadores y trasladarlas al anterior. Si la nueva estructura ha destruido información necesaria, quizá se necesite recuperación alternativa o una corrección sobre la versión actual.
> Completar una copia no demuestra que se pueda restaurar ni cuánto tardará. Ensaya la restauración con datos, dependencias y volumen representativos.

## Implantación y aceptación en Métrica 3
La **Implantación y Aceptación del Sistema**, IAS, organiza la incorporación al servicio, la aceptación y la preparación para operar y mantener. Se apoya en lo que ya produjo la construcción.
| Actividades | Resultado esperado |
| IAS 1 y 2 | Establecer el plan y preparar la formación que requiere la implantación. |
| IAS 3 y 4 | Incorporar el sistema al entorno de operación y cargar los datos. |
| IAS 5 | Ejecutar y evaluar las pruebas de implantación en las condiciones previstas. |
| IAS 6 | Ejecutar y evaluar las pruebas de aceptación del sistema con los usuarios correspondientes. |
| IAS 7 y 8 | Preparar el mantenimiento y establecer el acuerdo de nivel de servicio. |
| IAS 9 y 10 | Presentar y aprobar el sistema. Preparar producción y activarlo. |
### Qué se traslada desde construcción
En construcción se desarrollan y ensayan los procedimientos de migración. En IAS 4 se realiza la carga en el entorno de operación. En construcción se define la formación de los usuarios. Dentro de IAS se prepara, imparte al equipo de implantación y se sigue la destinada a usuarios finales.
> El número de actividad ayuda a situar el resultado. Un entorno técnicamente adecuado puede fallar en aceptación si la oficina no puede efectuar el trámite acordado.

## Decidir si se acepta
Una **prueba de implantación** puede comprobar configuración, comunicaciones, rendimiento, procedimientos de operación y recuperación en el entorno preparado. Una **prueba de aceptación** contrasta el sistema con las necesidades y condiciones acordadas para que el destinatario pueda decidir.
### Acta de ejemplo
| Evidencia | Decisión |
| Los terminales se comunican, se completa una reserva y la copia se restaura dentro del objetivo. | Hay evidencia técnica favorable. |
| Una oficina no puede anular una cita creada desde internet, aunque el requisito lo exige. | La aceptación funcional del recorrido crítico tiene un incumplimiento. |
| Hay una errata en un texto de ayuda sin consecuencia operativa. | Registrar su impacto, responsable y fecha. Aplicar las condiciones de aceptación pactadas. |
El acta identifica versión, alcance, entorno, participantes, criterios, resultados y decisión. Si el acuerdo permite aceptar con reservas, se especifican defectos admitidos, medidas, plazos y forma de verificación. Un resultado crítico incumplido no se convierte en correcto por anotarlo.
### Pregunta clave
¿Se ha probado con el perfil de la oficina o con una cuenta técnica con más permisos? Si solo se usó la cuenta técnica, falta evidencia del uso real.
> La aceptación debe distinguir qué se ha comprobado, quién podía aprobarlo y qué queda fuera. La firma no sustituye los resultados de prueba.

## Gestionar la adopción y el soporte
El cambio afecta al trabajo de las personas. La **gestión del cambio organizativo** prepara la adopción. El **control técnico de cambios** gobierna modificaciones de productos y configuraciones. Se necesitan ambos cuando una nueva función altera un procedimiento.
### Antes, durante y después
| Momento | Acción |
| Antes | Identificar perfiles afectados, explicar qué cambia y cuándo, formar por tareas, preparar ayudas y recoger dudas. |
| Apertura | Reforzar la asistencia, ofrecer un canal conocido, clasificar incidencias y comunicar el estado con periodicidad acordada. |
| Estabilización | Analizar fallos repetidos, ajustar instrucciones, comprobar el rendimiento real y transferir la atención a operación ordinaria. |
Para pedir ayuda, la oficina registra hora, sede, referencia técnica, acción, resultado esperado y observado, evitando difundir datos personales innecesarios. El primer nivel comprueba problemas conocidos. El siguiente investiga causas técnicas. Desarrollo interviene si hay que modificar el producto.
### Salir del refuerzo
Se acuerda que no haya bloqueos críticos pendientes, que los indicadores estén dentro de límites durante un periodo representativo y que soporte ordinario disponga de información, medios y permisos.
> Si una oficina sigue manteniendo otra agenda de papel por falta de confianza, una instalación correcta puede coexistir con una adopción incompleta.

## Acordar el nivel de servicio
Un **acuerdo de nivel de servicio** o ANS, en inglés Service Level Agreement o SLA, describe el servicio, sus responsables y compromisos medibles. Hay que acordar horario, fórmula, fuente de medida, exclusiones, escalado, comunicación y revisión.
### Cálculo de disponibilidad
En un periodo de 30 días de servicio continuo hay 43.200 minutos. Si el objetivo es 99,9 % de disponibilidad sin exclusiones, se admiten 43.200 × 0,001 = **43,2 minutos** de indisponibilidad.
Con 50 minutos de caída, el resultado es (43.200 − 50) / 43.200 × 100 = 99,8843 % aproximadamente. Se incumple aunque el redondeo a un decimal parezca suficiente.
| Indicador de servicio | Qué mide |
| Primera respuesta | Tiempo hasta que se atiende la comunicación según el acuerdo. |
| Restablecimiento | Tiempo hasta volver a prestar el servicio, incluso mediante alternativa admitida. |
| Resolución | Tiempo hasta solucionar el problema en los términos acordados. |
> Un aviso respondido en cinco minutos puede dejar el servicio interrumpido dos horas. Aclara también si los tiempos son naturales o de servicio y qué ocurre con las paradas programadas.

## Evaluación posterior a la implantación
La **evaluación post-implementación** compara objetivos, costes, efectos y problemas reales con la situación previa y las previsiones. Se prepara antes del cambio, fijando la línea de partida, las fuentes, responsables y fechas de medición.
### Caso de las citas duplicadas
Antes se registraron 120 duplicados en 6.000 operaciones. Después se detectaron 90 en 9.000. En términos absolutos bajaron en 30, un 25 %. La tasa pasó del 2 % al 1 %. La reducción relativa de la tasa fue del 50 % y la diferencia es un punto porcentual.
| Dimensión | Comprobación complementaria |
| Uso | Cuántas oficinas y personas completan el recorrido sin acudir al procedimiento anterior. |
| Calidad | Errores, abandonos, tiempos de espera y accesibilidad por canal y perfil. |
| Economía | Coste real de operación, coexistencia, licencias, soporte y correcciones. |
| Personas | Dificultades observadas, trabajo manual desplazado a otras unidades y necesidades de formación. |
Revisa estacionalidad, mezcla de trámites y cambios de reglas antes de atribuir la mejora al sistema. Si baja la duplicidad porque se han dejado de registrar errores, el indicador engaña.
> Aceptar confirma el cumplimiento de criterios en una fecha. La evaluación posterior pregunta si el servicio utilizado está produciendo el beneficio esperado.

## De la evaluación a la mejora
Un informe útil enlaza cada hallazgo con una decisión. Registra periodo observado, comparación con la referencia, desviación, causa confirmada o hipótesis, acción, prioridad, responsable y fecha de revisión.
### Interpretar señales distintas
| Observación | Siguiente comprobación |
| Las reservas funcionan pero aumenta el abandono en móvil | Observar a usuarios de ese canal y ensayar el formulario en dispositivos representativos. |
| Se repiten llamadas por la ubicación del justificante | Comprobar lenguaje, visibilidad y guía. Una mejora de interfaz puede ser más eficaz que repetir el curso. |
| La aplicación se ralentiza a primera hora | Reproducir la carga de apertura y contrastarla con tareas nocturnas aún activas. |
| Un módulo no se utiliza | Averiguar si se desconoce, si falta autorización o si la necesidad ha desaparecido antes de retirarlo. |
### Cerrar el ciclo
Para reducir abandonos, el equipo propone simplificar un paso. Define la medida inicial, introduce el cambio en una parte representativa, observa el resultado y decide extenderlo o revisarlo. Las lecciones sobre implantación se conservan para otras sedes.
> La incidencia de hoy puede resolverse restaurando el servicio. Si la causa se repite, hace falta investigarla y posiblemente abrir un cambio de mantenimiento.

## Mantenimiento y mantenibilidad
El **mantenimiento de software** incluye las modificaciones necesarias para corregir problemas, responder a cambios o mejorar el producto durante su vida útil. Se prepara antes de la entrega. La **mantenibilidad** expresa la facilidad y eficacia con que se puede analizar, modificar y comprobar.
### Qué motivo domina
| Tipo en Métrica 3 | Ejemplo |
| Correctivo | La agenda permite dos reservas del mismo hueco pese a la regla aprobada. Se corrige el defecto. |
| Evolutivo | La oficina necesita por primera vez una lista de espera con avisos. Cambia la necesidad de usuario. |
| Adaptativo | Cambia la versión del gestor de datos y hay que ajustar el conector para continuar prestando la misma función. |
| Perfectivo | Se reorganiza el módulo o se optimiza la consulta para mejorar calidad interna y eficiencia. |
Si el sistema tenía que generar el aviso desde el principio y no lo hacía, añadirlo puede ser correctivo. Si hoy se incorpora esa necesidad por primera vez, es evolutivo. La clasificación depende de la referencia acordada.
> El documento de mantenimiento de Métrica 3 identifica los cuatro tipos y deja adaptativo y perfectivo fuera del alcance de su proceso. Distingue enumerar categorías de desarrollar su tratamiento.

## Clasificaciones y casos fronterizos
La norma internacional de mantenimiento de software **14764 de 2022**, publicada conjuntamente por ISO, IEC e IEEE, distingue el mantenimiento aditivo del perfectivo. Las entidades editoras son la Organización Internacional de Normalización, la Comisión Electrotécnica Internacional y el Instituto de Ingenieros Eléctricos y Electrónicos.
| Indicio en el enunciado | Clasificación razonada |
| Nueva capacidad pedida por el usuario | Aditivo en la clasificación que distingue adiciones. En Métrica 3, incorporar una necesidad nueva encaja en evolutivo. |
| Defecto latente identificado antes de que cause un fallo en operación | Preventivo cuando el objetivo es eliminar ese defecto potencial antes de su manifestación. |
| Mejorar el rendimiento o la facilidad de modificación | Perfectivo si el producto cumplía lo acordado y se desea mejorar. |
| Corregir un incumplimiento descubierto | Correctivo. Si el tiempo de respuesta vulneraba un límite pactado, el hecho de optimizar no convierte automáticamente el trabajo en perfectivo. |
Una intervención urgente puede restaurar temporalmente una función y dejar pendiente una reparación duradera. Describe qué se hace de inmediato, cuándo se reemplazará la solución temporal y qué controles quedan pendientes.
> El término evolutivo no se usa igual en todos los marcos. Localiza la referencia de la pregunta antes de trasladar nombres entre clasificaciones.

## Del aviso al cambio aceptado
En Métrica 3, el **Mantenimiento de Sistemas de Información**, MSI, se organiza en cuatro actividades. El catálogo de peticiones guarda la historia de la decisión y permite saber qué se ha cambiado y por qué.
| Actividad | Resultado |
| MSI 1 | Registrar la petición, clasificarla e identificar origen y responsabilidad. Se puede remitir o denegar con constancia del resultado. |
| MSI 2 | Analizar la petición, el problema o necesidad y las propuestas de solución. |
| MSI 3 | Preparar la modificación. Evaluar impacto, determinar actividades y especificar el plan de pruebas de regresión. |
| MSI 4 | Seguir y evaluar los cambios hasta su aceptación. Comprobar los resultados y realizar las pruebas de regresión. |
### Pregunta 53 de ingreso libre de 2022
El cuestionario ofrece pruebas de regresión, catalogación, análisis de impacto y presentación y aprobación del sistema. Las tres primeras se localizan en mantenimiento. La presentación y aprobación del sistema es una actividad con nombre propio en implantación y aceptación. Es la opción ajena a las técnicas de mantenimiento planteadas.
> Una petición puede quedar denegada después de estudiar su coste y consecuencias. Registrar y clasificar una necesidad no implica autorizar su implementación.

## Analizar el impacto y asegurar la regresión
La oficina quiere que se pueda reservar con un segundo teléfono de contacto. La pantalla es solo una parte. El **análisis de impacto** sigue las dependencias del cambio en los dos sentidos, desde su causa hasta los productos afectados y desde esos productos hasta sus usuarios.
| Producto | Pregunta de control |
| Requisitos y datos | ¿Es opcional? ¿Se pueden registrar dos números iguales? ¿Qué se hace con los expedientes existentes? |
| Interfaces | ¿Qué recibe el servicio de avisos? ¿Qué hace una versión anterior si aparece el campo? |
| Funciones compartidas | ¿La anulación debe avisar a una o dos personas? ¿En qué orden se intenta el envío? |
| Operación y formación | ¿Cambian permisos, procedimientos, ayuda y diagnóstico? |
El equipo estima impacto, prioriza y somete la propuesta al órgano que puede decidir. Se identifica la **línea base**, la versión acordada de partida. Se realiza el cambio bajo control de configuración y se conserva el historial de sus productos.
### Qué probar
Comprueba que el segundo teléfono cumple lo pedido. Después verifica las operaciones existentes con un único número, el historial previo, las cancelaciones y la ausencia de avisos duplicados. Estas últimas comprobaciones buscan regresiones.
> La modificación se cierra al reunir evidencia, actualizar documentación y configuración, comunicar la versión y registrar la aceptación correspondiente.

## Reparar, transformar o retirar
Mantener no obliga a conservar indefinidamente la misma estructura. Se valoran costes futuros, soporte de la plataforma, riesgo de cambio, continuidad, facilidad de prueba y posibilidad de recuperar el conocimiento del sistema.
| Actuación | Finalidad |
| Ingeniería inversa | Recuperar conocimiento a partir de código, esquemas, interfaces y comportamiento existente. Por sí sola no exige transformar la solución. |
| Refactorización | Mejorar la estructura interna preservando el comportamiento observable. |
| Reingeniería | Analizar y transformar el sistema para obtener una solución mejorada, combinando recuperación del conocimiento y nueva construcción cuando haga falta. |
| Sustitución | Pasar a otra solución que cubra la necesidad con un plan de transición. |
### Retirada ordenada
Antes de apagar la agenda antigua, confirma que nadie sigue creando citas en ella, que se han trasladado los datos necesarios y que el archivo es recuperable durante el periodo previsto. Comprueba tareas programadas, consumidores externos, cuentas de servicio, licencias y vías de acceso históricas.
Comunica la alternativa, cancela accesos innecesarios y aplica las reglas de conservación y disposición correspondientes. Actualiza inventario y responsabilidades. Registra la evidencia de cierre.
> Si un informe anual todavía consulta el sistema antiguo, la última persona que dejó de usar su pantalla no era su última dependencia.

## Ponte a prueba
### 1 · Dos sedes antes que las demás
Se eligen dos oficinas para aprender y decidir si se extiende la nueva agenda. ¿Qué criterio describe? A. Paralelo necesariamente. B. Piloto. C. Retirada. D. Aceptación contractual.
### 2 · Última hora para volver
La ventana acaba a las 23.00. Recuperar exige 35 minutos, comprobar 15 y reservar un margen de 10. ¿Cuándo empezar el retorno como tarde? A. 22.25. B. 22.10. C. 22.00. D. 23.00.
### 3 · Ajuste del conector
La misma aplicación debe funcionar con un gestor de datos distinto. Según la finalidad en Métrica 3, ¿qué tipo encaja? A. Adaptativo. B. Evolutivo. C. Perfectivo. D. Correctivo.
### 4 · Resultados después del cambio
Los duplicados pasan de 120 en 6.000 citas a 90 en 9.000. ¿Cuánto se reduce relativamente la tasa? A. 1 %. B. 25 %. C. 30 %. D. 50 %.
### Corrección razonada
**1 B.** Se limita la población para aprender. El paralelo requeriría procesar trabajo comparable con ambos sistemas.
**2 C.** Se necesitan 60 minutos completos antes de la hora de cierre.
**3 A.** Cambia el entorno sin añadir una necesidad de usuario ni corregir un incumplimiento anterior.
**4 D.** Las tasas son 2 % y 1 %. El descenso de un punto es la mitad de la tasa inicial. El 25 % corresponde al descenso del recuento bruto.

## Repaso
### Qué decisión se está tomando
La entrega pone productos a disposición. La recepción material contrasta inventario. La instalación prepara el destino. La aceptación valora criterios y deja una decisión. Activar abre el servicio. La evaluación posterior contrasta beneficios con la situación previa.
| Estrategia | Indicio |
| Directa | Un momento de sustitución. Concentra riesgo y acorta coexistencia. |
| Paralelo | Ambos procesan trabajo comparable. Define una fuente autorizada y evita duplicar efectos. |
| Piloto | Primer grupo limitado para decidir y aprender. |
| Por fases | Traslado sucesivo de sedes o funciones. Cuida compatibilidad. |
### Qué se transforma
Rehosting traslada con pocos cambios. Replatforming adapta la plataforma. Refronting renueva la interfaz. Refactorizar reorganiza el interior sin cambiar el comportamiento observado. Migrar a la nube describe el destino.
### Datos
Contar, mapear, extraer, transformar, cargar y conciliar. La carga diferencial cubre modificaciones desde el corte. Comprueba claves, ausencias, duplicados, relaciones y estados además de totales.
> Si más de un sistema envía recordatorios, asigna un único emisor real antes de comparar resultados.

## Controlar el corte y evaluar
### Antes de abrir
Identifica versión, permisos, dependencias, datos, copia, restauración ensayada y criterio de parada. Reserva tiempo para recuperar, verificar y absorber imprevistos. Si la ventana acaba a las 23.00 y hacen falta 35 + 15 + 10 minutos, la hora límite es 22.00.
| Indicador | Cómo leerlo |
| RTO | Tiempo objetivo para recuperar. |
| RPO | Punto objetivo al que se recuperan los datos. Indica pérdida temporal admisible. |
| Disponibilidad | Tiempo de servicio disponible dividido por tiempo acordado. Con 43.200 minutos y 99,9 % se admiten 43,2 minutos de caída sin exclusiones. |
### Implantación y aceptación en Métrica 3
IAS 1 y 2 plan y formación. 3 y 4 entorno y carga. 5 prueba de implantación, 6 aceptación. 7 mantenimiento, 8 acuerdo de servicio, 9 aprobación y 10 producción.
### Medir el resultado
Distingue actividad y efecto. De 120 duplicados entre 6.000 a 90 entre 9.000 baja un 25 % el número, pero la tasa pasa de 2 % a 1 %. Son un punto porcentual y un 50 % de caída relativa.

## Clasificar el mantenimiento
| Motivo | Tipo |
| Se corrige un defecto observado | Correctivo. |
| Se incorpora una necesidad funcional | Evolutivo en Métrica 3. Una adición funcional se diferencia del perfectivo en la norma 14764 de 2022. |
| Cambia el entorno | Adaptativo. |
| Se mejora la estructura o la eficiencia | Perfectivo si ya se cumplía lo pactado. |
| Se elimina un defecto latente antes del fallo | Preventivo en clasificaciones que lo distinguen. |
### Dos preguntas sobre Métrica 3
Enumera correctivo, evolutivo, adaptativo y perfectivo. Su proceso de mantenimiento desarrolla los dos primeros.
MSI 1 registra y clasifica. MSI 2 analiza. MSI 3 prepara impacto, modificación y plan de regresión. MSI 4 sigue y evalúa hasta aceptar. Catalogar, analizar impacto y comprobar regresión son actividades reconocibles en mantenimiento.
### Qué dejar al cerrar
Petición, motivo, decisión, productos afectados, versión de partida y final, comprobación de lo solicitado, regresión, documentación, soporte y aceptación. Para retirar, comprueba dependencias silenciosas, archivo recuperable, accesos y alternativa comunicada.
> Cumplir una función antes ausente puede ser corrección o ampliación. Busca si estaba exigida en la referencia aprobada.

## Fuentes
[BOE IX.4](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24839)
[INAP 2022](https://www.inap.es/documents/59312/2194953/Cuestionario_GSI-L_INAP.pdf/c7f32350-c713-c77a-e5c0-4e5cdda130e5)
[CSI](https://administracionelectronica.gob.es/content/dam/pae/pae-home/documentos/documentacion/metodologias-y-guias/metricav3/METRICA_V3_Construccion_del_Sistema_de_Informacion.pdf)
[IAS](https://administracionelectronica.gob.es/content/dam/pae/pae-home/documentos/documentacion/metodologias-y-guias/metricav3/METRICA_V3_Implantacion_y_Aceptacion_del_Sistema.pdf)
[MSI](https://administracionelectronica.gob.es/content/dam/pae/pae-home/documentos/documentacion/metodologias-y-guias/metricav3/METRICA_V3_Mantenimiento_de_Sistemas_de_Informacion.pdf)
[Ley 9/2017](https://www.boe.es/buscar/act.php?id=BOE-A-2017-12902#a210)
[Sustitución](https://www.ccri.edu/faculty_staff/comp/kelly/courses/SystemsAnalysisAndDesign%20Text.pdf)
[Migración](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html)
[Interfaz](https://ptgmedia.pearsoncmg.com/images/0131502638/samplechapter/0131502638_ch13.pdf)
[Preparación](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist)
[Corte](https://docs.aws.amazon.com/pdfs/prescriptive-guidance/latest/best-practices-migration-cutover/best-practices-migration-cutover.pdf)
[Continuidad](https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-34r1.pdf)
[14764](https://www.iso.org/standard/80710.html)
[Conceptos](https://cdn.standards.iteh.ai/samples/80710/9a26fc3a1a464fa286fb85d6c1eeed31/ISO-IEC-IEEE-14764-2022.pdf)
[Evaluación](https://www.finance-ni.gov.uk/articles/post-programme-or-project-review)
[Beneficios](https://www.gov.uk/service-manual/measuring-success/measuring-service-benefits)
[Retirada](https://www.gov.uk/service-manual/agile-delivery/retiring-your-service)
