# II.4 · Inteligencia de negocios y apoyo a las decisiones

## De reservar una cita a decidir dónde reforzar
Una red de oficinas atiende con cita previa. A las nueve, una persona reserva la última plaza del martes. A final de mes la dirección quiere averiguar por qué han aumentado las esperas y dónde conviene ampliar turnos. Las dos tareas se apoyan en datos, pero requieren respuestas diferentes.
Al reservar, lo esencial es saber si la plaza **sigue libre** y asignarla una sola vez. Para decidir, interesa comparar meses, distinguir oficinas y tipos de trámite, y estimar qué ocurriría con más personal. Una foto del estado actual no permite reconstruir por sí sola el pasado.
### Mapa del tema
| Pregunta | Herramienta o concepto |
| ¿Qué acaba de ocurrir? | Procesamiento transaccional. Confirma la reserva y conserva la coherencia del servicio. |
| ¿Cómo comparo oficinas? | Integración, historial, almacén de datos y modelo de hechos y dimensiones. |
| ¿Dónde se concentra la espera? | Procesamiento analítico. Agrega, filtra y permite bajar al detalle. |
| ¿Qué debe vigilar la dirección? | Sistemas de información ejecutiva y cuadros de mando. El cuadro de mando integral vincula medición y estrategia. |
| ¿Qué haríamos con otro turno? | Un sistema de soporte a las decisiones permite comparar alternativas mediante datos y modelos. |
> Mantén separadas tres preguntas durante el estudio. Qué datos se guardan, qué operación se realiza sobre ellos y para qué se utiliza el resultado. Una única plataforma puede cumplir varias funciones.

## Qué aporta la inteligencia de negocios
La **inteligencia de negocios**, conocida por las siglas inglesas **BI** de Business Intelligence, reúne procedimientos, personas y tecnologías que convierten datos en información útil para decidir. En una administración puede servir para asignar capacidad, detectar desigualdades o evaluar el resultado de una medida.
### El dato necesita contexto
| Nivel | Ejemplo de la red de oficinas |
| Dato | Un registro contiene el número 12. Por sí solo podría indicar una oficina, un día o un tiempo. |
| Información | La espera hasta la primera cita ofrecida ha sido de 12 días en el trámite de licencias de la oficina Sur. |
| Interpretación | Al comparar trámites equivalentes, las licencias explican gran parte del empeoramiento. Conviene estudiar su demanda y capacidad. |
| Decisión y seguimiento | Se abre un turno adicional de licencias durante un mes. Se vuelve a medir y se comprueba qué ocurrió en el resto de trámites. |
### Distintas preguntas para los mismos datos
Un análisis **descriptivo** muestra cuánto se esperó. El **diagnóstico** investiga dónde y con qué factores coincide el aumento. El **predictivo** estima la demanda futura. El **prescriptivo** compara acciones u optimiza una decisión sujeta a restricciones.
Conocer una coincidencia no demuestra una causa. Si cambió a la vez la forma de calcular la espera, hay que reconstruir una serie comparable antes de atribuir el cambio al personal.
> Un servidor de aplicaciones ofrece servicios a otros programas. Su función técnica, por sí sola, no describe BI. Lo decisivo en una pregunta de definición es el uso de información organizada para apoyar decisiones.

## Qué resuelve cada sistema de información
En una organización aparecen decisiones repetitivas con reglas claras, otras que combinan cálculos y juicio, y otras con objetivos abiertos. Llamamos a estas situaciones estructuradas, semiestructuradas y poco estructuradas, respectivamente.
| Sistema | Pregunta típica |
| Procesamiento de transacciones, TPS por Transaction Processing System | ¿Puedo confirmar esta reserva? Ejecuta y registra operaciones concretas, normalmente con reglas muy definidas. |
| Información de gestión, MIS por Management Information System | ¿Cuántas reservas y anulaciones hubo por oficina esta semana? Produce, en su sentido clásico, informes periódicos para gestionar. |
| Soporte a la decisión, DSS por Decision Support System | ¿Qué combinación de turnos reduciría la cola sin superar el presupuesto? Permite explorar datos y comparar alternativas. |
| Información ejecutiva, EIS por Executive Information System | ¿Estamos cumpliendo los objetivos y dónde hay desviaciones importantes? Resume información seleccionada para la dirección y permite investigar. |
### Cómo resolver una duda de clasificación
Un jefe de oficina puede utilizar un DSS para calcular turnos. Un director puede consultar una reserva concreta al investigar una queja. Clasifica por la función descrita, porque la categoría profesional del usuario no basta.
Un EIS se puede estudiar como una especialización del apoyo a decisiones dirigida a la alta dirección. En ocasiones se usa la expresión sistema de soporte ejecutivo, ESS por Executive Support System, para destacar capacidades de análisis adicionales.
> Una decisión semiestructurada tiene una parte modelizable y otra que requiere criterio. El sistema puede calcular cuántos turnos caben y dejar a la dirección la valoración de su impacto en otros servicios.

## Un sistema de soporte a la decisión por dentro
Un **DSS** interactivo permite formular una pregunta, variar supuestos, examinar resultados y volver a plantear el problema. El usuario sigue siendo responsable de interpretar las alternativas. En un sistema basado en modelos se distinguen tres piezas.
| Componente | Aplicación a las citas |
| Gestión de datos | Obtiene entradas, plazas, duración de trámites y ausencias. Distingue lo observado de las estimaciones. |
| Gestión de modelos | Contiene relaciones de cálculo, simulaciones o procedimientos de optimización. Explicita qué variables se pueden elegir y cuáles actúan como límites. |
| Diálogo e interfaz | Permite cambiar la demanda prevista, comparar alternativas y mostrar supuestos, resultados y restricciones. |
Una base de conocimientos puede incorporar reglas adicionales, por ejemplo exigir al menos una persona formada en cada tipo de trámite abierto.
### Clasificación según el recurso que predomina
Daniel Power distingue sistemas guiados por **datos** para explorar volúmenes de información, por **modelos** para simular u optimizar, por **documentos** para recuperar material relevante, por **conocimiento** para aplicar reglas y por **comunicación** para facilitar decisiones entre personas.
Si se busca una instrucción entre documentos, domina la recuperación documental. Si el sistema evalúa condiciones de esa instrucción y recomienda un turno compatible, domina el conocimiento codificado. Si varias sedes deliberan y votan, domina la comunicación.
> Son criterios de predominio. Un sistema guiado por modelos también necesita datos. Que disponga de una base de datos no determina su clasificación.

## Cuatro maneras de preguntar a un modelo
Al empezar el lunes esperan 80 solicitudes. Se prevén 120 nuevas durante el día. Hay 5 personas, cada una capaz de atender 25. Para simplificar suponemos trámites iguales, demanda disponible a tiempo y ausencia de abandonos.
La cola final es el máximo entre cero y la diferencia entre demanda total y capacidad. En el caso inicial hay 80 + 120 = 200 solicitudes y 5 × 25 = 125 atenciones posibles. Quedan 75.
| Técnica | Pregunta y solución |
| Escenario, análisis «qué pasaría si» | ¿Y con una persona más? La capacidad sería 6 × 25 = 150. Quedarían 50. Se han elegido los datos de entrada y calculado el resultado. |
| Sensibilidad | ¿Cuánto cambia la cola por la productividad? Con cinco personas a 24, 25 y 26 atenciones quedan 80, 75 y 70. En este intervalo una atención más por persona reduce en cinco la cola. |
| Búsqueda de objetivo | ¿Qué plantilla deja como máximo 30 pendientes? Se necesitan 170 atenciones. Dividir por 25 da 6,8. Si solo se admiten personas completas, hacen falta 7. Quedan 25. |
| Optimización | Minimiza el coste cumpliendo el umbral. Hay dos refuerzos posibles de 25 plazas por 100 euros cada uno o un turno de 50 por 170. Ambas opciones cubren las 45 plazas adicionales. Gana el turno de 170. |
> La predicción de 120 entradas puede equivocarse. Si llegan 140, la solución de 175 plazas deja 45 solicitudes pendientes. Un resultado óptimo para unos supuestos puede incumplir el objetivo al variar la demanda.

## Información ejecutiva y gestión por excepción
Una persona que dirige veinte oficinas necesita localizar problemas sin leer todos los partes diarios. Un **EIS** selecciona indicadores de los factores críticos para cumplir la misión. Combina información interna, como reservas y personal, con fuentes externas relevantes, como población atendida o calendarios.
### Una vista que permite investigar
| Nivel de consulta | Qué aporta |
| Resumen | El 88 % de las solicitudes ha recibido una oferta de cita en cinco días o menos. La meta es el 90 %. Se muestra el periodo y hasta cuándo han llegado datos. |
| Tendencia | Se ven los últimos doce meses y el mismo mes del año anterior. Así se puede detectar una caída persistente o un patrón estacional. |
| Excepción | Se resaltan dos oficinas por debajo del umbral de alarma. Una oficina sin datos se presenta como pendiente de carga. |
| Desglose | Se abre una oficina, se separan los trámites y se observa que el problema se concentra en licencias. |
### Comparar con el DSS
La vista ejecutiva detecta de un vistazo la desviación. Al probar turnos y recalcular la cola se está usando una función de soporte a decisiones basada en modelos. Ambas capacidades pueden aparecer en el mismo producto.
Un informe fijo presenta un conjunto predefinido de cifras. Una consulta ad hoc responde a una necesidad puntual. Un panel, o dashboard, organiza visualmente datos y permite en muchos casos explorar o filtrar.
> Disponer de filtros, semáforos y gráficos no demuestra que exista un cuadro de mando integral. Hay que buscar la relación entre misión, objetivos, indicadores y acciones.

## El cuadro de mando integral
El **cuadro de mando integral**, CMI o Balanced Scorecard (BSC), propuesto por Robert Kaplan y David Norton, sirve para traducir una estrategia en objetivos conectados, indicadores, metas e iniciativas. Equilibra resultados financieros con otras dimensiones que contribuyen a sostenerlos.
### Las cuatro perspectivas clásicas
| Perspectiva | Pregunta y ejemplo |
| Financiera | ¿Qué resultados económicos se obtienen? En una empresa puede interesar la rentabilidad. En un servicio público se puede vigilar el coste por atención y el uso de los recursos. |
| Clientes | ¿Qué valor reciben los destinatarios? En las oficinas se puede medir el acceso de la ciudadanía a una cita dentro de plazo. |
| Procesos internos | ¿En qué procesos debemos destacar? Por ejemplo, reutilizar con rapidez plazas canceladas o reducir trámites que deben repetirse. |
| Aprendizaje y crecimiento | ¿Qué capacidades permiten mejorar? Formación, información, organización y herramientas. Un ejemplo es la proporción de equipos capaces de gestionar dos tipos de trámite. |
### Adaptar el modelo a la Administración
La misión puede consistir en asegurar acceso oportuno y equitativo a un servicio. Las personas destinatarias y el valor público ocupan un lugar central. El presupuesto aporta recursos y límites. Gastar menos a costa de dejar sin servicio a una zona puede incumplir la misión.
> Las cuatro perspectivas son el esquema clásico. Se pueden adaptar al contexto. El equilibrio se refiere a combinar facetas y horizontes, sin exigir el mismo número de indicadores ni idéntico peso en cada perspectiva.

## Del objetivo a la acción
Un **mapa estratégico** muestra relaciones previstas entre objetivos. El mapa de las oficinas propone formar al personal, poder reasignar plazas, reducir esperas y mejorar el acceso sin elevar en exceso el coste por atención. Cada relación es una hipótesis que se debe contrastar.
| Pieza | Ejemplo concreto |
| Objetivo | Reducir la espera de la ciudadanía. Expresa el resultado que se persigue. |
| Factor crítico de éxito | Poder reasignar rápidamente plazas libres. Es una condición relevante para alcanzar el objetivo. |
| Indicador clave de rendimiento, KPI por Key Performance Indicator | Porcentaje de solicitudes elegibles con primera oferta dentro de cinco días. Permite observar el grado de cumplimiento. |
| Línea de base y meta | Se parte del 82 % en enero. Se desea alcanzar al menos el 90 % en junio. La meta establece valor y fecha. |
| Iniciativa y responsable | La dirección de operaciones implanta una lista de sustitución y revisa semanalmente las vacantes que quedan sin cubrir. |
### Inductores y resultados
El porcentaje de personal formado puede anticipar capacidad futura. Es un indicador adelantado o inductor respecto al acceso. El porcentaje de solicitudes atendidas en plazo refleja un resultado ya alcanzado. A su vez, terminar la formación es un resultado del plan formativo.
> Si aumenta la formación pero siguen vacías las plazas canceladas, hay que revisar el vínculo intermedio. Contar cursos informa de actividad. Comprobar si se reasignaron plazas informa del mecanismo con el que se esperaba mejorar.

## Construir un indicador que pueda reproducirse
Dos oficinas informan de que el 90 % recibe cita a tiempo. Una mide desde la solicitud hasta la primera oferta. La otra mide desde la confirmación hasta la visita. Antes de agregarlas hay que acordar qué se mide.
### Ficha del indicador de acceso
| Campo | Definición para el ejemplo |
| Población | Solicitudes válidas registradas durante el mes. Una observación por solicitud. Se excluyen duplicados identificados y registros de prueba. |
| Numerador | Solicitudes de esa población cuya primera oferta válida se produjo en un máximo de cinco días naturales desde el registro. |
| Denominador | Todas las solicitudes elegibles del mes. Las que no recibieron oferta al agotarse el plazo también cuentan en el denominador. |
| Cierre y origen | Se espera a que venza el plazo de las últimas altas. Se usa el registro de solicitudes y el historial de ofertas, con fecha de extracción. |
| Seguimiento | La unidad de planificación valida mensualmente. Verde desde el 90 %, ámbar desde el 85 % hasta menos del 90 % y rojo por debajo del 85 %. Son umbrales del ejemplo. |
### Cálculo y límites
Hay 105 registros, tres de prueba y dos duplicados, sin solapamiento. Quedan 100 solicitudes. De ellas 88 tuvieron oferta en plazo, siete tardía y cinco ninguna. El resultado es 88 / 100 × 100 = 88 %. Corresponde a ámbar.
> Si solo se contasen las 95 que recibieron oferta, saldría un engañoso 92,63 %. Y si no hay solicitudes elegibles, el porcentaje no está definido. Debe mostrarse «sin base» y distinguirse de un fallo de carga.

## Agregar sin cambiar la pregunta
La oficina Norte recibió 20 solicitudes elegibles y ofreció cita a tiempo a 19. La Sur recibió 80 y cumplió con 68. Queremos saber qué proporción de solicitudes de la red tuvo una oferta a tiempo.
| Cálculo | Qué mide |
| Norte, 19 / 20 = 95 % | Proporción en una oficina pequeña. |
| Sur, 68 / 80 = 85 % | Proporción en una oficina cuatro veces mayor. |
| (95 % + 85 %) / 2 = 90 % | Media de las dos oficinas, dando a cada oficina el mismo peso. |
| (19 + 68) / (20 + 80) = 87 % | Proporción de solicitudes de la red. Cada solicitud tiene el mismo peso. |
Con la media simple se declararía alcanzada la meta del 90 %. El indicador elegido en la ficha vale 87 %. Faltan 3 puntos porcentuales. Si el denominador se mantiene en 100, se necesitan tres éxitos adicionales.
### Elegir el contrapeso
La **eficacia** pregunta si se alcanza la meta. La **eficiencia** relaciona el resultado o producto con los recursos empleados. Si atender 100 solicitudes cuesta 2.000 euros, cada atención cuesta en promedio 20 euros. Para interpretar una reducción de coste hay que comprobar también calidad y acceso.
> Una media de espera puede bajar mientras aumenta el grupo que espera más de un mes. Acompaña el valor medio con la distribución, el tamaño de la población y el desglose por trámites y zonas. Una cifra global favorable puede ocultar un problema de equidad.

## OLTP, el trabajo de cada día
El **procesamiento de transacciones en línea**, OLTP por Online Transaction Processing, atiende operaciones cortas de muchos usuarios, como consultar una plaza, reservarla, cambiar una cita o cancelarla. Una transacción agrupa operaciones que deben tratarse como una unidad lógica.
### Reservar la última plaza
Dos personas ven la misma vacante. La lectura inicial puede ser cierta para las dos. Al confirmar, el sistema debe aceptar una sola reserva. Puede condicionar el cambio a que la plaza continúe libre, comprobar el resultado y registrar la reserva dentro de la misma transacción.
| Propiedad ACID | Qué exige en el ejemplo |
| Atomicidad | O se completan el cambio de disponibilidad y el alta de la reserva o se deshacen ambos. |
| Consistencia | Las restricciones definidas, como la unicidad de la reserva activa por plaza, deben respetarse al confirmar. Una regla que nadie ha programado no aparece por sí sola. |
| Aislamiento | Se controla qué efectos de otras operaciones simultáneas son visibles. Las garantías concretas dependen del nivel de aislamiento y del mecanismo de coordinación. |
| Durabilidad | Una reserva confirmada debe sobrevivir a los fallos cubiertos por las garantías de persistencia del sistema. |
### Pistas de diseño
Suelen importar el tiempo de respuesta individual y las transacciones por segundo. Es habitual normalizar, es decir, separar datos según sus dependencias para evitar repeticiones que compliquen las actualizaciones.
> OLTP incluye lecturas. Una consulta que verifica el estado actual de una sola reserva es trabajo operativo aunque no escriba nada. El verbo usado en la sentencia no clasifica por sí solo la carga.

## OLAP, explorar muchas operaciones a la vez
El **procesamiento analítico en línea**, OLAP por Online Analytical Processing, permite explorar datos desde varias perspectivas y combinar medidas. Por ejemplo, se comparan tres años de esperas por zona, trimestre y canal, y después se examinan solo las oficinas con peor resultado.
| Rasgo habitual | OLTP | OLAP |
| Unidad de interés | Una reserva o un conjunto pequeño de registros. | Un grupo, una tendencia o una comparación entre grupos. |
| Actividad | Muchas operaciones breves y concurrentes, con lecturas y cambios frecuentes. | Consultas que pueden recorrer muchas filas, relacionar tablas y calcular agregados. |
| Tiempo | Estado necesario para operar ahora. | Historia comparable y datos actualizados hasta un corte conocido. |
| Diseño | Es frecuente separar entidades normalizadas y buscar por clave. | Son frecuentes modelos dimensionales, lectura por columnas y agregados preparados. |
| Rendimiento | Latencia de una operación y número de transacciones por segundo. | Tiempo para responder una consulta y capacidad de explorar conjuntos grandes. |
### Por qué separar las cargas
Si un informe de tres años ocupa los recursos que necesitan las reservas, duplicar los datos para analizarlos aparte puede mejorar el servicio. A cambio se introducen costes de integración y un desfase hasta la siguiente actualización.
> Son perfiles de uso. Un mismo gestor puede servir a ambos. Un almacén de datos puede ser relacional y alimentar análisis OLAP. Una plataforma capaz de mezclar ambas cargas necesita seguir garantizando que el análisis no perjudica la operación.

## Las cuatro propiedades del almacén de datos
Un **almacén de datos**, Data Warehouse o DW, integra información procedente de sistemas diversos y la organiza para consultar y analizar. La caracterización clásica de William Inmon permite distinguirlo de una copia de la aplicación de citas.
| Propiedad | Cómo se reconoce |
| Orientado a temas | Se organiza alrededor de materias útiles para decidir, como demanda, capacidad y tiempos de atención. Puede reunir datos de varios programas sobre una misma materia. |
| Integrado | Los códigos de oficina, unidades, fechas y significados se concilian. Que dos tablas se encuentren en el mismo servidor no garantiza que «atendida» signifique lo mismo. |
| Variante en el tiempo | Se dispone de referencias temporales e historia suficiente para comparar. Se distingue qué ocurrió en marzo de lo que se conoce hoy sobre marzo. |
| No volátil | El usuario de análisis consulta información estable. La tramitación diaria de altas, cambios y bajas se produce en los sistemas operativos de origen. |
### ¿Cómo puede cambiar algo no volátil?
Se incorporan periodos nuevos, se corrigen cargas defectuosas y se pueden mantener versiones o actualizar etapas de un proceso. Son operaciones gobernadas por el diseño del almacén. Una oficina no entra en el informe histórico para mover una cita del martes al jueves.
> Ante la pregunta sobre la característica ajena a un DW clásico, desconfía de la actualización, modificación y borrado continuo por las operaciones ordinarias. Tampoco se exige que todo resida físicamente en una única máquina.

## Almacén corporativo y depósitos especializados
La red de citas necesita unificar datos actuales, conservar años de historia y ofrecer un conjunto reducido a quienes gestionan turnos. Una arquitectura puede resolverlo con varios depósitos, cada uno con un propósito.
| Pieza | Función y ejemplo |
| Área de preparación, staging | Recibe extracciones y permite adaptar formatos, conciliar códigos o repetir una transformación. Su destinatario inmediato es el proceso de integración. |
| Almacén operacional, ODS por Operational Data Store | Ofrece una visión integrada y reciente para la actividad diaria. Puede combinar las citas de hoy de varios canales con poca profundidad histórica. |
| Almacén corporativo | Reúne datos históricos integrados de distintas áreas. Permite contrastar demanda, personal, presupuesto y atención. |
| Mercado de datos o data mart | Se limita a un asunto o comunidad de usuarios. Planificación puede disponer de un conjunto específico para calcular turnos sin consultar toda la organización. |
### De dónde procede un data mart
Un mart **dependiente** se alimenta del almacén existente. Reutiliza sus reglas y definiciones. Uno **independiente** se nutre directamente de las fuentes. Puede implantarse con rapidez, pero la definición de espera puede divergir de la de otro departamento.
Crear primero un repositorio integrado y derivar vistas departamentales es una opción. Otra es entregar modelos de procesos de forma incremental y conectarlos mediante dimensiones compartidas. En ambos casos hacen falta acuerdos sobre claves y medidas.
> La zona de staging que aparece en preguntas de examen es un espacio de preparación con sus procesos asociados. No equivale al entorno para ensayar el diseño ni a una memoria de consultas frecuentes.

## Lagos, almacenes y significado de los datos
Un **lago de datos**, data lake, permite conservar a escala archivos en formatos diversos, incluidos datos poco transformados. En las oficinas podría guardar registros de actividad, extractos tabulares y documentos. Un proyecto debe decidir qué estructura y controles aplica en cada fase.
| Decisión | Consecuencia |
| Imponer esquema al escribir | Antes de admitir una fila en una tabla de citas se comprueban tipos y campos. Es habitual en un almacén preparado para informes recurrentes. |
| Aplicar esquema al leer | Se puede conservar un archivo y decidir después qué campos extraer para cada análisis. Es frecuente en zonas de datos brutos de un lago. |
| Aplicar controles de tabla sobre almacenamiento de lago | Una arquitectura lakehouse combina almacenamiento flexible con funciones de gestión, transacciones y consulta analítica sobre tablas. |
### Metadatos que hacen posible reutilizar
Los **metadatos** describen los datos. El catálogo debe permitir localizar el conjunto, conocer su responsable, frecuencia, estructura y significado. El **linaje** explica el recorrido desde los registros de origen y las transformaciones hasta la cifra publicada.
Una capa semántica puede presentar una medida llamada «espera hasta la primera oferta» con una sola fórmula para todos los paneles. Así se reduce el riesgo de que cada pantalla elija fechas distintas.
> Guardar todos los ficheros en un mismo lugar no resuelve por sí solo la integración. Si un canal mide minutos y otro segundos, ambos pueden estar técnicamente accesibles y seguir produciendo sumas sin sentido.

## Extraer, transformar y cargar
Los canales web, telefónico y presencial generan registros diferentes. **ETL** significa extraer, transformar y cargar, por Extract, Transform, Load. Su finalidad es convertir registros de origen en datos utilizables en destino.
| Paso | Operación concreta |
| Extracción | Se recogen solicitudes, ofertas y cancelaciones con sus claves de origen y fechas. Se identifica qué periodo y versión cubre cada lote. |
| Transformación | Se traducen códigos, normalizan unidades, validan fechas y resuelven duplicados. Se determina a qué oficina y periodo corresponde cada registro. |
| Carga | Se incorporan los datos preparados y se comprueba que las filas de actividad se pueden relacionar con sus dimensiones. Se registran cantidades y rechazos. |
### Unificar sin unir por error
En web figura oficina 07 y en teléfono figura Centro. El catálogo de equivalencias demuestra que ambas representan la misma sede. Se asigna una clave común. En cambio, que ambos canales tengan una solicitud número 45 no significa que sea la misma. Puede hacer falta la pareja canal y número de origen.
### Cuándo se invierte el orden
**ELT** significa extraer, cargar y transformar. Los datos se depositan primero en el entorno de destino y las transformaciones principales se ejecutan allí, aprovechando su capacidad de cálculo. La transformación sigue siendo necesaria.
> Si la arquitectura almacena primero los registros brutos y después genera tablas depuradas dentro del destino, la pista apunta a ELT. Si se preparan antes de entrar en las tablas de destino, responde al patrón ETL clásico.

## Actualizar sin duplicar ni perder hechos
Una **carga completa** reconstruye el conjunto objetivo a partir de una extracción total. Una **incremental** procesa solo lo nuevo o modificado desde una referencia. La incremental reduce trabajo si los cambios son pocos y se pueden identificar de forma fiable.
### Un lote paso a paso
La última versión confirmada es 120. Al comenzar la extracción se fija el límite superior 150. Se eligen versiones mayores que 120 y hasta 150 inclusive. Al validar y guardar el lote con éxito se avanza la marca de agua a 150.
| Riesgo | Medida |
| El proceso falla después de insertar algunas filas | Una carga idempotente permite repetir la ejecución sin duplicar sus efectos. Se pueden usar identificadores de evento únicos y confirmar los cambios como unidad. |
| Se modifica una solicitud antigua | Un número de alta creciente detecta nuevas altas, pero no esa actualización. Se necesita una versión de cambio u otra señal adecuada. |
| Se borra una fila del origen | Consultar las filas que aún existen puede ocultar la baja. La captura de cambios, CDC por Change Data Capture, puede comunicar inserciones, cambios y borrados si la fuente los proporciona. |
### Conciliar el lote
Se reciben 1.000 filas. Hay 12 repeticiones exactas y 8 filas distintas con fecha imposible. Quedan 980 aptas, 12 descartadas por duplicidad y 8 pendientes de corregir. La igualdad 980 + 12 + 8 = 1.000 comprueba el recuento. Falta aún verificar importes, claves y significado.
> Un indicador sin fecha de última carga puede confundir falta de datos con caída de demanda. Actualizar con más frecuencia reduce la latencia, pero no arregla una regla de transformación errónea.

## Diseñar primero lo que representa una fila
Una **tabla de hechos** registra sucesos u observaciones medibles. Una **dimensión** describe el contexto por el que se desea filtrar o agrupar. El **grano** o granularidad declara con precisión qué representa cada fila. Es la primera decisión al modelar una medida.
### ¿Contamos solicitudes u ofertas?
La solicitud 41 recibe dos ofertas y la 42 recibe una. Si hay una fila por oferta habrá tres filas. Si hay una por solicitud habrá dos. Ambos modelos son correctos para preguntas distintas.
| Modelo | Datos y uso |
| Una fila por solicitud | Guarda la fecha de entrada y la de primera oferta si existe. Permite calcular cuántas solicitudes recibieron oferta sin contar dos veces la misma solicitud. |
| Una fila por oferta | Conserva los tres intentos. Permite estudiar cuántas ofertas se necesitan hasta lograr una aceptación. |
| Una fila por oficina y día | Puede guardar plazas ofertadas y solicitudes recibidas. Permite estudiar tendencias diarias, pero ya no reconstruir cada espera individual. |
### La multiplicación accidental
Si se unen las solicitudes a sus ofertas, la fila 41 aparece dos veces. Si se suman los 10 minutos de gestión de la 41 y los 5 de la 42 sobre esa unión, se obtienen 10 + 10 + 5 = 25 minutos. La suma correcta a grano de solicitud es 15.
> Agrupa primero las ofertas para obtener una sola fila por solicitud, por ejemplo con la fecha mínima, y conserva también las solicitudes sin oferta. Eliminar importes repetidos por su valor perdería dos gestiones distintas que hubiesen durado lo mismo.

## Estrella, copo de nieve y constelación
Diseñamos la tabla de hechos Solicitud. Cada fila representa una solicitud. Guarda claves que remiten a Fecha, Oficina, Trámite y Canal, junto con medidas como días de espera y un indicador numérico de cumplimiento. Las tablas de dimensión contienen descripciones.
### Reconstruir un registro
En una fila figuran la oficina 17, el trámite 4 y una espera de dos días. La clave de oficina enlaza con una fila que indica Centro, Madrid y zona A. El trámite 4 enlaza con Licencias. Podemos agrupar por zona aunque esta no se repita en la tabla de hechos.
| Esquema | Organización y consecuencia |
| Estrella | La tabla de hechos se relaciona directamente con sus dimensiones. Oficina contiene sede, ciudad y zona. Facilita muchas consultas, a cambio de repetir atributos. |
| Copo de nieve | Algunas dimensiones se normalizan en varias tablas. Oficina remite a Municipio y este a Provincia. Reduce determinadas repeticiones y añade relaciones al recorrido. |
| Constelación o galaxia | Varias tablas de hechos, por ejemplo Solicitud y DotaciónDiaria, comparten dimensiones como Oficina y Fecha. Cada hecho conserva su propio grano. |
### Dimensiones conformadas
Una dimensión está **conformada** cuando sus claves, atributos relevantes y significados permiten comparar procesos de manera coherente. La arquitectura de Ralph Kimball utiliza estas dimensiones para integrar modelos entregados por procesos.
> Solicitudes y dotaciones diarias no se suman juntas. Para comparar carga y plantilla, calcula las solicitudes por oficina y día y relaciona esos totales con la dotación del mismo nivel. Unir cada solicitud a la plantilla y después sumarla repetiría personal.

## Filas de sucesos, fotos y procesos
Una misma organización necesita contar entradas, saber cuántas personas esperan hoy y conocer cuánto tarda cada solicitud en recorrer sus etapas. Cada necesidad sugiere un tipo de tabla de hechos diferente.
| Tipo | Qué representa una fila |
| Transaccional | Un suceso, como crear, modificar o anular una cita. Permite reconstruir actividad. El día sin movimientos puede carecer de filas. |
| Instantánea periódica | El estado de una oficina en un corte regular, como las plazas y la cola al terminar cada día. Puede haber fila aunque no se produjeran movimientos. |
| Instantánea acumulativa | Un proceso que pasa por hitos definidos. La solicitud incorpora fecha de alta, primera oferta, aceptación y cierre según se producen. |
| Hecho sin medidas numéricas | La existencia de la fila registra una asociación o suceso, como la asistencia de una persona a una sesión. El recuento de filas proporciona una medida. |
### Por qué importa el tiempo
El lunes llegan diez solicitudes y se resuelven seis. Si al inicio había cuatro, al cerrar quedan 4 + 10 − 6 = 8. El martes llegan cinco y se resuelven tres. Al final quedan 8 + 5 − 3 = 10.
Las altas de ambos días suman 15. Las colas finales de 8 y 10 no significan que haya 18 personas pendientes el martes. Algunas pueden estar incluidas en ambos cortes.
> La expresión «hecho transaccional» nombra aquí el grano de una tabla analítica. Un almacén puede conservar una fila histórica por cada reserva aunque el usuario no pueda tramitar reservas en él.

## Qué medidas se pueden sumar
Una **medida** es una magnitud observada o calculada. Las reglas de agregación dependen tanto de su significado como de la dimensión por la que se agrupa.
| Clase | Regla y ejemplo |
| Aditiva | Se puede sumar a través de todas las dimensiones pertinentes con grupos disjuntos. Los minutos dedicados a atenciones distintas se acumulan por oficina, trámite y fecha. |
| Semiaditiva | Admite suma por unas dimensiones y por otras no. La cola al cierre se suma entre oficinas sin personas compartidas en un mismo instante, pero no entre días para obtener el saldo final. |
| No aditiva | Un porcentaje o una razón no se suma directamente. Se agregan los componentes compatibles y se recalcula la división. |
### Una media que parece correcta
El lunes se atendieron dos solicitudes con una espera media de diez días. El martes se atendieron ocho con una media de cinco. La media simple de las dos cifras es 7,5 días. Para calcular la espera media de las diez solicitudes hacen falta los pesos.
La suma de esperas es 2 × 10 + 8 × 5 = 60 días. La espera media por solicitud es 60 / 10 = 6 días. Guardar la suma de esperas y el número de casos permite obtenerla en otros niveles.
### Personas distintas
Una persona puede utilizar dos oficinas. Si Norte atiende a Ana y Luis y Sur a Ana y Eva, cada una cuenta dos personas. La red solo cuenta tres distintas.
> Antes de sumar pregunta si una misma unidad puede aparecer en varios grupos. Ni las medias ni los recuentos de personas distintas se hacen aditivos porque estén almacenados en una columna numérica.

## Qué pasa cuando cambia una oficina
La oficina O7 pertenecía a la zona Norte. Desde el 1 de julio forma parte de la zona Este. Queremos distinguir los resultados según la organización vigente entonces y, en ocasiones, recalcular todo con el mapa actual.
La **clave natural** O7 identifica la oficina en origen. Una **clave sustituta** es un identificador interno asignado en el almacén. Permite distinguir varias filas históricas para la misma oficina.
| Dimensión de cambio lento, SCD por Slowly Changing Dimension | Tratamiento |
| Tipo 1 | Se sobrescribe Norte con Este. Para ese atributo se pierde la clasificación anterior. Puede convenir para corregir una errata sin valor histórico. |
| Tipo 2 | Se cierra la vigencia de la fila anterior y se crea otra con nueva clave sustituta. Se conserva la historia de versiones. |
| Tipo 3 | Se añade un atributo para otra versión, por ejemplo zona anterior junto a zona actual. La historia accesible está limitada por los campos previstos. |
### Resolver una carga tardía con tipo 2
La fila 101 corresponde a O7 en Norte hasta el inicio del 1 de julio, excluido. La 205 corresponde a O7 en Este a partir de ese momento. Un hecho del 30 de junio que llega al almacén el 3 de julio debe guardar 101 si el informe pregunta por la estructura vigente cuando ocurrió.
> La fecha de carga y la fecha del hecho pueden ser distintas. Asignar siempre la última versión haría aparecer esa atención de junio en una zona a la que aún no pertenecía.

## Imaginar un cubo sin dibujarlo
En un modelo multidimensional, cada **dimensión** ofrece un eje para analizar. Un **miembro** es un valor de ese eje. Una **celda** contiene el valor de una medida para una combinación de miembros. Se habla de cubo aunque haya más de tres dimensiones.
### Un corte por el canal web
La medida es el número de solicitudes. Las filas representan oficinas y las columnas, meses. El canal se ha fijado en web.
| Oficina | Enero | Febrero |
| Norte | 10 | 14 |
| Sur | 20 | 16 |
El valor 14 pertenece a la coordenada Norte, febrero, web. En enero hay 30 solicitudes web entre ambas oficinas y en febrero otras 30. El total estable oculta un aumento de cuatro en Norte y una caída de cuatro en Sur.
### Jerarquías y tamaño
Una **jerarquía** relaciona niveles de detalle. En el calendario se pueden recorrer año, trimestre, mes y día. En geografía se puede recorrer provincia, municipio y oficina si cada sede está asignada de forma inequívoca en el periodo.
Con 100 oficinas, 12 meses, 3 canales y 20 trámites hay hasta 100 × 12 × 3 × 20 = 72.000 combinaciones en ese nivel. Si solo 9.000 tienen datos, la ocupación es del 12,5 %. Hay dispersión. Añadir otras dimensiones multiplica el espacio de combinaciones posibles.
> Una celda vacía puede indicar que el trámite no existe en esa sede, que no se cargaron datos o que no hubo actividad. Solo el último caso justifica convertirla directamente en cero cuando la medida es un recuento.

## Elegir la operación OLAP
Seguimos con la medida solicitudes y las dimensiones tiempo, oficina y canal. Identifica qué se transforma al pasar de la pregunta original a la nueva.
| Operación | Ejemplo y efecto |
| Roll-up o consolidación | Se pasa de meses a trimestres y se agregan valores. Si Norte web tiene 10, 14 y 16 en los tres meses, el trimestre suma 40. |
| Drill-down o desglose | Se abre ese trimestre y se vuelven a mostrar 10, 14 y 16 por mes. Cambia el nivel de detalle dentro de la jerarquía. |
| Slice o corte | Se fija el canal web y quedan los ejes oficina y mes. Es la vista de la página anterior. |
| Dice o selección de subcubo | Se eligen dos oficinas, dos meses y los canales web y teléfono dentro de un conjunto mayor. Se restringen varios ejes. |
| Pivot o rotación | Se pasan los meses a filas y las oficinas a columnas. Cambia la disposición. El 14 de febrero en Norte sigue valiendo 14. |
| Drill-through | Desde la celda con 14 se recuperan los registros subyacentes que la explican, si el modelo y los permisos lo permiten. |
| Drill-across | Se comparan medidas de procesos distintos, por ejemplo solicitudes y dotación, agregadas sobre dimensiones conformadas. |
> Ante «ver más detalle», pregunta qué detalle aparece. Si se pasa de año a trimestre dentro del cubo hay drill-down. Si se abre el listado de las solicitudes originales que componen un dato hay drill-through.

## Dónde se conservan los datos analíticos
El usuario puede explorar medidas de manera multidimensional aunque los datos físicos se conserven en tablas. Una cosa es la vista que ofrece el modelo y otra la representación elegida para responder.
| Variante | Cómo se resuelve |
| ROLAP, OLAP relacional | Utiliza tablas relacionales para los datos y puede apoyarse en consultas y agregaciones relacionales. Aprovecha la capacidad del gestor. El coste depende del plan y del volumen leído. |
| MOLAP, OLAP multidimensional | En el modelo clásico se procesan copias de datos y agregaciones en estructuras multidimensionales. Muchas consultas son rápidas, a cambio de espacio y tiempo de procesamiento. |
| HOLAP, OLAP híbrido | En una configuración habitual se guardan agregaciones multidimensionales y se mantiene el detalle en el origen relacional. Bajar al detalle puede cambiar el tiempo de respuesta. |
### Un caso de elección
Se consultan cientos de veces los totales de los últimos cinco años y solo de manera esporádica los justificantes que los componen. Mantener resúmenes multidimensionales con detalle relacional corresponde a HOLAP. La decisión exige medir cuánto tarda la consulta excepcional y qué retraso de actualización se admite.
**MDX**, Multidimensional Expressions, es un lenguaje de consulta y cálculo para modelos multidimensionales. Permite colocar conjuntos de miembros en ejes y definir el contexto de la consulta. SQL, lenguaje de consulta estructurada, opera habitualmente sobre tablas y también permite análisis.
> Una interfaz web o una copia local describen cómo se accede. Trabajar en memoria describe dónde se procesa información. Ninguna de esas pistas por sí sola decide entre almacenamiento relacional, multidimensional o híbrido.

## Cerrar el caso de las citas
La dirección observa que la red ofrece cita en plazo al 87 % de las solicitudes. El objetivo es 90 %. Antes de ampliar turnos hay que saber si esa diferencia es real, dónde se origina y qué intervención merece una prueba.
| Paso | Decisión razonada |
| Validar la medida | Se comprueban fecha de carga, vencimiento de los cinco días, duplicados y solicitudes sin oferta. Se reconstruye el 87 % mediante 87 éxitos sobre 100 solicitudes. |
| Explorar | En el sistema ejecutivo se detecta la excepción. El desglose indica 19 de 20 en Norte y 68 de 80 en Sur. Al fijar el canal y abrir trámites se investiga la concentración de retrasos. |
| Evaluar alternativas | Un DSS permite variar capacidad y demanda. Con el mismo volumen, adelantar tres ofertas tardías de Sur bastaría para pasar de 87 a 90. Todavía hay que comprobar si el turno propuesto alcanza a esas personas. |
| Actuar y medir | Se implanta una prueba acotada. El CMI incorpora plazo de acceso, coste, plazas reaprovechadas y capacitación. Se observan también otras sedes y posibles desplazamientos de demanda. |
### Dos comprobaciones finales
Si el modelo solo estima la cola al final de la jornada, no demuestra directamente que se cumpla la primera oferta en cinco días. Para ello hay que saber cuándo llegó cada solicitud y cuándo se le ofreció una cita.
> El almacén conserva la historia, OLAP permite investigarla, el EIS señala desviaciones, el DSS compara acciones y el CMI conecta las medidas con la estrategia. Confirmar efectivamente la nueva cita vuelve a ser una transacción.

## Ponte a prueba
**1.** Se ha fijado qué cola final se tolera. ¿Qué análisis calcula la productividad necesaria manteniendo fijas las demás variables? A. Rotación. B. Búsqueda de objetivo. C. Carga completa. D. Desglose.
**2.** Una oficina guarda su zona anterior con las fechas de vigencia y añade una fila con nueva clave por cada cambio. ¿Qué aplica? A. Tipo 1. B. Tipo 3. C. Tipo 2. D. Un corte OLAP.
**3.** En una provincia se pasa del total anual a los cuatro trimestres y luego a los registros que explican el segundo. ¿Qué operaciones se han hecho? A. Drill-down y drill-through. B. Roll-up y pivot. C. Slice y roll-up. D. Dos rotaciones.
**4.** La cola al cierre de ayer fue 40 y al cierre de hoy es 35. ¿Cuál es la cola actual y qué clase de medida es al poder sumarla entre oficinas disjuntas? A. 75, aditiva. B. 37,5, no aditiva. C. 5, aditiva. D. 35, semiaditiva.
### Corrección razonada
**1 · B.** El resultado deseado es conocido. Se despeja una entrada. Comparar escenarios haría el recorrido en sentido contrario.
**2 · C.** El tipo 2 conserva filas por versión. El tipo 1 sobrescribe y el 3 conserva el valor alternativo en otro atributo.
**3 · A.** Primero se baja un nivel temporal. Después se sale del agregado hacia los hechos que lo explican. Pivot solo reorganizaría los ejes.
**4 · D.** Se toma el último saldo. La diferencia de cinco es la reducción neta y la media de los dos cortes tampoco indica cuántas personas quedan hoy.

## Repaso
### Clasifica por la pregunta
La inteligencia de negocios (BI) convierte datos en información para decidir. Registrar una reserva es una operación. Analizar tres años de reservas es una consulta analítica.
| Necesidad | Respuesta |
| Comprobar y reservar la última plaza | Procesamiento transaccional en línea (OLTP). Muchas operaciones breves. Atomicidad, consistencia, aislamiento y durabilidad. |
| Comparar esperas por canal, mes y oficina | Procesamiento analítico en línea (OLAP). Agregaciones, series y consultas de varios niveles. |
| Encontrar desviaciones y abrir su detalle | Información ejecutiva (EIS). Vista resumida para dirección, tendencia, excepción y desglose. |
| Decidir qué turno añadir | Soporte a la decisión (DSS). Datos, modelos y diálogo. Puede predominar la comunicación, el conocimiento, los documentos, los datos o los modelos. |
### Cuatro pistas de modelo
**Escenario.** Con 200 solicitudes y 5 personas a 25 atenciones, quedan 75. Con 6 quedan 50.
**Sensibilidad.** Una atención adicional por persona reduce en cinco la cola si siguen trabajando cinco personas y queda demanda.
**Objetivo.** Para dejar como máximo 30 hay que atender 170. A 25 por persona, se necesitan 7 personas completas.
**Optimización.** Entre las combinaciones que cubren la demanda requerida y respetan las restricciones se elige la de menor coste si esa es la función objetivo.
> Un informe periódico puede limitarse a describir. Probar alternativas es función de apoyo a la decisión. Un panel con indicadores solo constituye un cuadro integral si articula la estrategia.

## Estrategia, indicadores y almacenes
### Cuadro de mando integral de Kaplan y Norton
Financiera, clientes, procesos internos, aprendizaje y crecimiento. En el sector público cuenta la misión y el valor para la ciudadanía. El coste sigue siendo relevante.
**Mapa estratégico.** Formar al equipo permite reasignar vacantes y mejorar el acceso. Es una hipótesis. Formación es un inductor respecto al acceso. Los resultados deben comprobarse.
**Objetivo** de mejorar el acceso. **Indicador clave** (KPI) de solicitudes con oferta en plazo sobre todas las elegibles. **Meta** del 90 % en junio. **Iniciativa** de implantar lista de sustitución. Define fecha de corte, fuente, exclusiones y responsable.
> Norte 19 de 20 y Sur 68 de 80. La media de oficinas da 90 %. El porcentaje de solicitudes es 87 de 100. Faltan 3 puntos. Sin denominador no hay porcentaje.
### Reconoce el depósito
| Pista | Nombre |
| Extracción y depuración antes de cargar | Staging, zona de preparación. ETL extrae, transforma y carga. ELT transforma en destino después de cargar. |
| Vista integrada reciente para operación diaria | Almacén operacional (ODS). Escasa profundidad histórica. |
| Orientado a temas, integrado, variante en el tiempo y no volátil | Almacén de datos (DW). Recibe cargas controladas. La modificación cotidiana de reservas ocurre en origen. |
| Alcance departamental | Data mart. Dependiente si procede del almacén e independiente si toma las fuentes directamente. |
| Archivos diversos en formatos de origen | Lago de datos. Lakehouse añade gestión de tablas y capacidades analíticas sobre el lago. |
La marca de agua permite continuar desde el último cambio identificado. La captura de cambios (CDC) puede incluir borrados. Una carga idempotente evita duplicar efectos al repetirla.

## Grano, medidas y operaciones de cubo
**Grano.** Escribe «una fila por…». Una solicitud con tres ofertas son tres hechos a nivel de oferta y uno a nivel de solicitud. Hecho es lo observado, dimensión el contexto, medida la magnitud.
**Diseño.** Estrella relaciona directamente hechos y dimensiones. Copo de nieve normaliza dimensiones. Constelación comparte dimensiones entre hechos de procesos distintos. Agrega cada proceso al mismo nivel antes de compararlos.
**Historia.** Tipo 1 sobrescribe. Tipo 2 añade fila, clave sustituta y vigencia. Tipo 3 conserva otra versión en una columna. Un hecho tardío usa la versión vigente al ocurrir si se busca fidelidad histórica.
**Suma.** Entradas aditivas. Saldos semiaditivos, sumables entre oficinas disjuntas en un corte. Porcentajes no aditivos, se recalculan a partir de sus componentes.
| Acción | Operación |
| Mes a año / año a mes | Roll-up / drill-down. Cambia la granularidad. |
| Solo web / varias zonas y periodos | Slice fija un miembro de un eje. Dice restringe varios ejes. |
| Intercambiar filas y columnas | Pivot. Se mantienen los valores. |
| Abrir registros originales | Drill-through. Drill-across compara procesos mediante dimensiones conformadas. |
### Dónde está el detalle
**ROLAP** usa almacenamiento relacional. **MOLAP** utiliza estructuras multidimensionales. **HOLAP** combina, típicamente, agregados multidimensionales y detalle relacional. **MDX** permite consultar modelos multidimensionales.
> En un cubo con 10 sedes, 3 canales y 12 meses hay 360 combinaciones posibles en ese nivel. Que una celda esté vacía no demuestra por sí solo que el recuento sea cero.

## Fuentes
[Programa · IX.4](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24839)
[INAP · 16 y 17](https://www.inap.es/documents/59312/2194953/Cuestionario_GSI-L_INAP.pdf/c7f32350-c713-c77a-e5c0-4e5cdda130e5)
[Power · DSS](https://dssresources.com/papers/supportingdm/PowerEBKSupp.pdf)
[USC · EIS](https://msbfile03.usc.edu/digitalmeasures/doleary/intellcont/Executive-Information-Systems-1.pdf)
[Escenarios](https://support.microsoft.com/es-es/excel/introduction-to-what-if-analysis)
[Kaplan](https://www.hbs.edu/ris/download.aspx?name=10-074.pdf)
[Mapas](https://www.library.hbs.edu/working-knowledge/mapping-your-corporate-strategy)
[CMI](https://balancedscorecard.org/bsc-basics-overview/)
[PostgreSQL](https://www.postgresql.org/docs/current/tutorial-transactions.html)
[OLTP](https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/online-transaction-processing)
[OLAP](https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/online-analytical-processing)
[Oracle · DW](https://docs.oracle.com/en/database/oracle/oracle-database/19/dwhsg/introduction-data-warehouse-concepts.html)
[Lago](https://aws.amazon.com/what-is/data-lakehouse/)
[ETL](https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl)
[CDC](https://learn.microsoft.com/en-us/fabric/data-factory/incremental-copy-job)
[Kimball · Grano](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/grain/)
[Dimensiones](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/kimball-data-warehouse-bus-architecture/)
[Hechos](https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-fact-tables)
[Medidas](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/additive-semi-additive-non-additive-fact/)
[SCD](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)
[Tipo 3](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/type-3/)
[IBM · Cubos](https://www.ibm.com/es-es/think/topics/olap)
[Modos](https://learn.microsoft.com/es-es/analysis-services/multidimensional-models-olap-logical-cube-objects/partitions-partition-storage-modes-and-processing?view=sql-analysis-services-2025)
[MDX](https://learn.microsoft.com/en-us/analysis-services/multidimensional-models/mdx/mdx-query-the-basic-query?view=sql-analysis-services-2025)

