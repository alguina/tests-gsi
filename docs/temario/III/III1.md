# III.1 · Ciclo de vida de los sistemas y sus modelos

## ¿Cuándo termina un sistema de citas?
Un ayuntamiento quiere evitar que varias personas acudan a la misma hora a la oficina de padrón. El equipo entrega una aplicación, pero siguen llegando citas duplicadas. Los huecos telefónicos se anotan en una hoja separada. El programa funciona como se pidió y el problema de la oficina continúa.
Un **sistema de información** incluye personas, reglas, datos, procedimientos y medios técnicos que permiten realizar una actividad. El software es una parte. Aquí hay que coordinar también a quien atiende el teléfono, la agenda de la oficina y el portal de reservas.
El **ciclo de vida** abarca lo que ocurre desde que se reconoce una necesidad hasta que se retira la solución y se resuelve el destino de sus datos y responsabilidades.
### Mapa del tema
| Pregunta | Recorrido |
| ¿Qué se hace y cuándo? | Necesidad, viabilidad, requisitos, diseño, construcción, pruebas, transición, operación, mantenimiento y retirada. |
| ¿Cómo sabemos si sirve? | Resultados de cada etapa, criterios de paso, verificación, validación y trazabilidad. |
| ¿Cómo se ordena el trabajo? | Cascada, V, prototipos, desarrollo rápido, iteración, incrementos, evolución y espiral. |
| ¿Cómo se aplica? | Proceso Unificado, enfoques ágiles, normas de ciclo de vida, Métrica 3 y elección razonada de modelo. |
> Mantén dos preguntas abiertas. ¿Qué debemos comprobar antes de gastar más? ¿Cuándo veremos por primera vez si una reserva web impide asignar el mismo hueco por teléfono?

## Producto, proyecto y ciclo de desarrollo
El **producto** es el resultado que se utiliza y mantiene. Un **proyecto** organiza trabajo temporal para alcanzar un objetivo. La oficina puede implantar una primera versión en un proyecto de cuatro meses y contratar después una ampliación. El sistema continúa funcionando entre ambos.
| Concepto | Qué incluye en el ejemplo |
| Ciclo de desarrollo | Trabajo que conduce desde la definición de la solución hasta una versión preparada y aceptada según el alcance. |
| Ciclo del sistema | También incluye la explotación en la oficina, el soporte, los cambios y la retirada. Puede contener varios desarrollos. |
| Ciclo de una versión | Desde que se propone un conjunto de cambios hasta que esa versión deja de utilizarse y recibir soporte. |
| Ciclo del proyecto | Desde la autorización del encargo hasta su cierre. Puede cubrir únicamente la migración de agendas. |
### La regla de estudio y su límite
La división clásica entre definición, desarrollo y mantenimiento sirve para recordar que sigue habiendo trabajo tras la entrega. Para resolver un supuesto real, sitúa también adquisición, operación y retirada. Puede terminar el proyecto sin que termine el mantenimiento.
**Ejercicio.** Tras cerrar el proyecto de reservas se abre otro para incorporar videollamada. ¿Cuántos ciclos hay? Dos proyectos claramente diferenciados dentro de la vida del mismo sistema, si la identidad y finalidad del servicio se mantienen.

## Etapas, procesos y métodos
Una **etapa** o fase agrupa trabajo alrededor de ciertos objetivos durante la vida del sistema. Un **proceso** transforma entradas en resultados mediante actividades. Una actividad se concreta en tareas. Un proceso puede repetirse en etapas distintas.
| Término | Ejemplo |
| Modelo de ciclo de vida | Indica cómo se organizan y relacionan las etapas, qué se repite y cuándo se revisan resultados. |
| Metodología | Concreta procesos, participantes, productos y orientaciones para realizar el trabajo. |
| Técnica | Procedimiento concreto, como entrevistar a una operadora para descubrir qué hace cuando alguien anula una cita. |
| Entregable | Resultado comprobable. Una especificación de la regla de reserva o una versión operativa. |
| Hito | Suceso relevante, por ejemplo la aprobación del piloto. Normalmente se representa sin duración. |
| Criterio de salida | Condición verificable para cerrar una etapa. Por ejemplo, conciliar todas las agendas del piloto sin duplicados. |
### Interpretación
El proceso de gestión de riesgos empieza al estudiar las alternativas y continúa durante la operación. La técnica de entrevista sirve para entender requisitos y para estudiar por qué se dejó de usar una función.
> Una lista de procesos no impone por sí sola el orden de las fases. Se puede aplicar el mismo proceso de pruebas una vez por gran entrega o varias veces por semana.

## Antes de programar
El punto de partida es la necesidad observada. Conviene distinguir el problema de la solución sugerida. «Queremos una aplicación móvil» elige ya un medio. «Se asigna más de una cita al mismo puesto y hora» permite investigar causas y comparar alternativas.
### Tres decisiones tempranas
| Decisión | Evidencia para tomarla |
| Delimitar el sistema | Observar el circuito real desde la petición hasta la atención. Identificar canales, unidades, usuarios y fuentes de horarios. |
| Estudiar viabilidad | Comparar agenda compartida, adaptación del sistema actual o servicio externo. Valorar encaje jurídico, técnico, operativo, económico y temporal. |
| Aprobar el alcance | Acordar qué oficinas y trámites entran, qué queda fuera y con qué medida se juzgará el resultado. |
### Caso resuelto
Dos de cada cien huecos asignados aparecen duplicados. Solo ocurre cuando se usa la hoja telefónica. Renovar la interfaz web sin incorporar ese canal no elimina la causa. Se propone una agenda común con una oficina piloto y dos formas de entrada.
El informe de viabilidad puede recomendar continuar, revisar el alcance o abandonar una opción. Descartar a tiempo una alternativa inviable es un resultado útil.
> Una parte interesada es quien influye en el sistema o recibe sus efectos. Aquí cuentan también las personas que atienden el teléfono y quienes no pueden utilizar el portal.

## Del requisito al componente
Un **requisito** expresa una necesidad o condición que debe cumplir el sistema. El análisis aclara el comportamiento necesario y las restricciones. El diseño decide cómo satisfacerlas. La construcción materializa esa decisión mediante código, configuración o integración de componentes.
| Nivel | Resultado sobre la reserva |
| Necesidad | Evitar desplazamientos inútiles cuando una oficina no puede atender a dos personas en el mismo hueco. |
| Requisito R1 | Para un puesto de capacidad uno, como máximo una reserva estará confirmada en una misma fecha y franja, cualquiera que sea el canal. |
| Arquitectura | Un único servicio de agenda atiende a teléfono y web. La arquitectura distribuye responsabilidades y establece cómo se comunican las partes. |
| Diseño detallado | Una operación comprueba y asigna el hueco de manera indivisible. La segunda petición recibirá una alternativa cuando la primera ya lo haya ocupado. |
| Construcción | Se implementa la operación, se conectan ambos canales y se configura el calendario del piloto. |
### Comprueba la distinción
«La confirmación debe llegar en menos de dos segundos en las condiciones acordadas» establece calidad medible si se concreta la carga y el punto de medida. «Instalar dos servidores» propone una solución. Podría ser una restricción impuesta, pero no demuestra por sí sola el tiempo de respuesta.
Cada resultado puede trazarse hacia su justificación y hacia la prueba que lo comprobará.

## Verificar y validar
**Verificar** significa obtener evidencia de que se han cumplido requisitos especificados. **Validar** significa comprobar que el resultado cubre el uso previsto y las necesidades reales en su contexto. Las dos actividades pueden comenzar antes de escribir código.
### Dos comprobaciones sobre el mismo sistema
| Actividad | Pregunta y evidencia |
| Verificación temprana | ¿El diseño satisface R1? Una revisión detecta que la agenda telefónica todavía permite confirmar por separado. |
| Verificación ejecutable | Dos peticiones por vías distintas compiten por un solo puesto. Se comprueba que solo hay una confirmación persistente. |
| Validación temprana | Operadores y usuarios recorren una maqueta. Descubren que una persona debe poder reservar también para un familiar. |
| Validación en servicio | En una oficina piloto se observa si se evitan desplazamientos fallidos y si quienes reservan por teléfono pueden ser atendidos. |
### Un programa correcto con resultado insuficiente
La especificación inicial se limitaba a reservas web. El programa la cumple, pero la oficina continúa duplicando turnos por teléfono. Pasa la verificación de ese requisito y falla la validación del servicio. Hay que ampliar el requisito, el diseño y las pruebas relacionadas.
> Una revisión estática examina un producto sin ejecutar el programa. Una prueba dinámica lo ejecuta. Esta clasificación es distinta de verificar frente a especificaciones o validar frente a necesidades.

## Transición y puesta en servicio
La **transición** prepara el paso a la utilización real. Incluye datos, configuración, formación, soporte, autorizaciones y condiciones de retorno. El **despliegue** instala o distribuye la versión. La **aceptación** expresa que el resultado satisface los criterios acordados. Son hechos que pueden tener fechas diferentes.
| Estrategia | Qué implica |
| Cambio directo | En el momento previsto se sustituye el sistema anterior. Acorta la coexistencia y exige una preparación cuidadosa de la recuperación. |
| En paralelo | Se mantienen ambos durante un periodo para comparar resultados. Aumenta el trabajo de conciliación y exige controlar dónde se confirma cada transacción. |
| Piloto | Una oficina representativa empieza primero. Permite aprender con una exposición limitada antes de extender. |
| Por etapas | La incorporación se organiza por funciones, sedes o colectivos. Hay que controlar las dependencias entre lo antiguo y lo nuevo. |
### Resolver la migración
Hay 400 citas futuras. El importador indica que creó 400 registros. Al contrastar identificadores aparece una cita repetida y otra omitida. El recuento no bastaba. Se corrige la correspondencia, se comprueba cada turno y se decide si se cumplen los criterios de arranque.
El plan de vuelta debe indicar cómo tratar las citas creadas después del cambio. Restaurar únicamente una copia anterior podría perderlas.

## Operación, mantenimiento y retirada
La **operación** presta el servicio cotidiano. El soporte ayuda a los usuarios y atiende incidencias. El mantenimiento modifica el producto después de su entrega. Una petición puede empezar en soporte y acabar en un nuevo desarrollo.
### Cuatro motivos de cambio en Métrica 3
| Tipo | Qué motiva el cambio |
| Correctivo | Corregir un fallo. La agenda admite un duplicado pese al requisito R1. |
| Adaptativo | Mantener el funcionamiento en un entorno cambiado. Se sustituye el gestor de base de datos. |
| Evolutivo | Incorporar, cambiar o retirar funcionalidad por nuevas necesidades. Se añade una lista de espera. |
| Perfectivo | Mejorar calidad interna, por ejemplo reestructurando código difícil de mantener. |
Otras clasificaciones distinguen mantenimiento **preventivo** cuando se corrige un defecto latente antes de que cause fallos en producción. Para contestar hay que mirar la clasificación citada. El proceso de mantenimiento de Métrica 3 desarrolla específicamente los cambios correctivos y evolutivos relacionados con desarrollo.
### Retirada
Cuando otra plataforma sustituye al sistema se identifican dependencias y expedientes pendientes. Se migran los datos necesarios, se asegura el acceso a la documentación que debe conservarse, se cierran integraciones y permisos y se comprueba el cese efectivo.
> Apagar una versión antigua y eliminar todos sus datos son decisiones distintas. Puede haber obligaciones de conservación que sobrevivan al cierre.

## Qué fijan las normas
ISO es la Organización Internacional de Normalización. IEC es la Comisión Electrotécnica Internacional. IEEE es el Instituto de Ingenieros Eléctricos y Electrónicos. Publican conjuntamente referencias que permiten acordar procesos aunque cliente y proveedor organicen el calendario de forma diferente.
| Referencia y edición | Objeto |
| 15288 de 2023 | Procesos del ciclo de vida de sistemas. Incluye una visión de ingeniería que permite tratar elementos y sistemas de sistemas. |
| 12207 de 2026 | Procesos del ciclo de vida del software. Comprende adquisición, suministro, desarrollo, operación, mantenimiento y retirada, entre otras actividades. |
| 24748-1 de 2024 | Orientaciones sobre gestión del ciclo de vida de sistemas y software. Complementa 15288 y 12207. |
| 14764 de 2022 | Mantenimiento del software. |
### Resolver la pregunta 39 del INAP
El Instituto Nacional de Administración Pública (INAP) pregunta por el estándar de procesos de ciclo de vida **del software**. La referencia es 12207. Las ediciones cambian. El cuestionario de 2022 es anterior a la edición de 2026 y pregunta por el número.
La propia norma 12207 admite la aplicación concurrente, iterativa y recursiva de procesos y su aplicación incremental a elementos. No exige utilizar cascada ni una metodología determinada.

## Cascada y codificación directa
En la **codificación directa** o code and fix se programa y corrige según aparecen dificultades, sin un proceso explícito de análisis, diseño y control. Es fácil confundir la rapidez del primer resultado con la capacidad de gestionar cambios. La ausencia de una referencia dificulta saber qué se ha roto al corregir.
En la **cascada clásica** las fases se suceden y el resultado de una actúa como entrada de la siguiente. Se definen requisitos, se diseña, se construye, se prueba y se pone en servicio. Cada transición permite revisar y aceptar productos como la especificación o el diseño.
### Qué gana y qué arriesga la oficina
La secuencia ayuda a fijar responsabilidades y presupuestar un trabajo conocido. Si se espera hasta disponer del sistema completo para enseñarlo, una interpretación equivocada de la reserva telefónica puede obligar a rehacer requisitos, diseño y código.
Una variante con realimentación permite revisar fases anteriores bajo control de cambios. El artículo histórico de Winston Royce sobre gestión de grandes desarrollos ya advertía de los riesgos de dejar la comprobación efectiva demasiado tarde.
> Pregunta 40 del INAP. En la formulación clásica se buscan fases sucesivas que se completan antes de pasar a la siguiente. Puede haber entregables intermedios como documentos revisados sin que haya una versión operativa intermedia.

## Modelo en V y niveles de prueba
En la rama descendente se concretan progresivamente las necesidades, requisitos, arquitectura y componentes. A la vez se preparan comprobaciones. En la base se construyen componentes. En la rama ascendente se ejecutan pruebas sobre unidades y conjuntos cada vez más amplios.
| Referencia de partida | Ejecución correspondiente en una V habitual |
| Diseño del componente | Prueba de componente o unitaria. El cálculo de huecos excluye los festivos configurados. |
| Arquitectura e interfaces | Integración de componentes. La pantalla y la agenda entienden el mismo identificador de puesto. |
| Requisitos del sistema | Prueba de sistema. Se ejercita R1 desde los dos canales con el conjunto integrado. |
| Necesidades y criterios de aceptación | Prueba de aceptación. Personal y representantes de usuarios comprueban la atención diaria en situaciones acordadas. |
La integración entre sistemas puede tener su propio nivel, por ejemplo para comprobar la conexión con el servicio externo de avisos. El número de niveles depende de la representación. Lo característico es vincular cada prueba con una referencia anterior.
> Pregunta 42 del INAP. Preparar una prueba al estudiar el requisito está en el lado de definición. Ejecutar esa prueba corresponde a la subida. La V hace visible esa correspondencia y favorece detectar ambigüedades pronto.

## Trazabilidad cuando cambia una regla
La **trazabilidad bidireccional** permite recorrer de una necesidad hasta sus pruebas y desde cada prueba hasta la razón por la que existe. Una matriz de trazabilidad recoge esas relaciones. No hace falta que todos los elementos se correspondan uno a uno.
### Caso resuelto
| Referencia | Relación de trabajo |
| R1 | Una confirmación como máximo por puesto y franja de capacidad uno. |
| D1 | Servicio común de adjudicación para web y teléfono. Satisface R1. |
| P1 | Peticiones simultáneas desde ambos canales. Esperamos una confirmación y una respuesta que ofrezca otro hueco. |
| P2 | Anulación seguida de reserva legítima. El hueco debe poder ocuparse de nuevo. |
La oficina añade turnos de grupo. El requisito pasa a limitar las confirmaciones a la capacidad de cada actividad. Se revisan la regla y su diseño, el calendario de capacidades y las comprobaciones. P1 sigue siendo necesaria para capacidad uno. Se añade un caso con capacidad tres y cuatro solicitudes.
La **prueba de confirmación** comprueba que se corrigió un defecto concreto. La **regresión** busca efectos adversos en otras funciones o escenarios que antes funcionaban. Volver a ejecutar P2 después de ampliar la capacidad puede ser una prueba de regresión.
> Un caso de prueba sin requisito asociado puede revelar trabajo superfluo o un requisito que nadie documentó. Se investiga antes de eliminarlo.

## Prototipos para despejar una duda
Un **prototipo** es una representación parcial creada para aprender algo antes de comprometer más recursos. Se elige una incertidumbre, se construye la representación suficiente, se observa a usuarios o se hacen mediciones y se decide qué cambiar.
| Distinción | Qué se quiere descubrir |
| Horizontal | Representa muchas pantallas con poca lógica interna. Permite recorrer el proceso completo y descubrir que falta una opción para representantes. |
| Vertical | Desarrolla con profundidad una parte limitada, por ejemplo una reserva realista desde la pantalla hasta una agenda de prueba. Comprueba viabilidad e integración. |
| Desechable | Se conserva lo aprendido y se descarta la implementación provisional. Es adecuado si se hicieron simplificaciones incompatibles con producción. |
| Evolutivo | Se mejora progresivamente hasta constituir parte de la solución. Requiere una base que pueda cumplir las exigencias de calidad, seguridad y mantenimiento. |
### Dos ejes distintos
Un prototipo vertical puede ser desechable si solo pretendía medir el tiempo de respuesta de una integración. Una maqueta de muchas pantallas no demuestra capacidad bajo carga. La dimensión que se elija debe corresponder a la duda.
**Piloto o prototipo.** Un piloto despliega una solución preparada en un ámbito limitado para evaluar su uso real. Un prototipo puede carecer de funciones esenciales y trabajar solo con datos ficticios.

## Desarrollo rápido de aplicaciones
RAD significa Rapid Application Development, desarrollo rápido de aplicaciones (DRA). Busca acortar la entrega mediante participación intensa de usuarios, prototipos, ciclos cortos, reutilización y herramientas que reduzcan trabajo repetitivo.
### Dos descripciones frecuentes
En el enfoque de James Martin se reconocen planificación de requisitos, diseño con los usuarios, construcción y puesta en funcionamiento. Diseño y construcción se realimentan. Otro esquema habitual, recogido en los apuntes de Preparatic, detalla el trabajo de construcción de la siguiente forma.
| Trabajo | Resultado aplicado |
| Modelado de gestión | Flujo de información entre atención, agenda y notificaciones. |
| Modelado de datos | Puestos, horarios, reservas, titulares y sus relaciones. |
| Modelado de procesos | Operaciones que crean, modifican y anulan reservas. |
| Generación de aplicaciones | Reutilizar componentes y generar o construir formularios y operaciones. |
| Pruebas y entrega | Comprobar componentes nuevos, configuración y conexiones antes de implantar. |
### Cuándo encaja
Es más sencillo acotar y construir con rapidez una agenda modular con personal disponible para revisar cada versión que un sistema con dependencia indivisible de numerosos proveedores. Reutilizar una biblioteca ensayada no prueba que su integración en la agenda sea correcta.

## Iterar e incrementar
**Iterar** significa volver sobre un trabajo para revisarlo y mejorarlo. **Incrementar** significa añadir una porción de capacidad al producto. Se puede hacer una cosa sin la otra, aunque es frecuente combinarlas.
| Escenario | Clasificación razonada |
| Tres maquetas del mismo formulario sin servicio operativo | Iteraciones de diseño. Se aprende y se refina. No se ha añadido una función utilizable en el servicio. |
| Primero reservar, después anular y finalmente cambiar fecha | Construcción incremental si cada entrega incorpora la capacidad indicada a la anterior. Puede haberse planificado toda la secuencia desde el principio. |
| Tras observar la primera versión se simplifica la reserva y se añade anulación | Iteración sobre lo existente e incremento funcional. |
| Un equipo entrega solo tablas y otro solo pantallas todavía desconectadas | Hay productos intermedios. Falta demostrar que existe un incremento utilizable de reserva de citas. |
### Evolución de la solución
Un enfoque evolutivo permite que la información adquirida con versiones previas cambie los requisitos y el rumbo de la solución. Si las personas prefieren recibir una llamada antes que navegar por diez fechas, la siguiente versión puede priorizar una lista de espera.
> Una iteración no equivale necesariamente a una publicación. Un incremento puede quedar listo y pasar a producción cuando proceda según las condiciones del servicio.

## La espiral de Boehm
El modelo en espiral de Barry Boehm organiza ciclos en torno al **riesgo**. Una decisión incierta que puede invalidar el proyecto merece atención temprana. El riesgo determina qué trabajo conviene hacer y con qué profundidad.
| Sector | Ejemplo de una vuelta |
| Fijar objetivos, alternativas y restricciones | Queremos una agenda común. Podemos conectar la existente o sustituirla. La oficina debe seguir atendiendo durante el cambio. |
| Evaluar alternativas y reducir riesgos | La duda principal es si la agenda existente admite una única confirmación. Se hace una prueba de viabilidad limitada. |
| Desarrollar y verificar el siguiente resultado | Si la integración es viable, construir y probar una primera operación de reserva. Si no lo es, revisar la alternativa antes de continuar. |
| Planificar la vuelta siguiente | Revisar los resultados con quienes deben comprometer recursos y decidir el alcance, medios y objetivos siguientes. |
En el diagrama clásico el radio refleja el coste acumulado y el ángulo indica el avance dentro de una vuelta. Un radio mayor no significa necesariamente que el riesgo haya aumentado.
### Qué puede producir una vuelta
Puede dar lugar a un concepto de operación, una especificación, un prototipo o una parte desarrollada. Repetir entregas a intervalos fijos sin analizar qué incertidumbre justifica cada vuelta no basta para identificar la espiral.

## Resolver la pregunta de la espiral
La pregunta 41 de GSI libre de 2022 propone secuencias con cuatro etiquetas. Para elegir, sigue la decisión técnica. Antes de construir hay que saber qué se pretende y reducir el riesgo que podría invalidar la construcción.
### Dos maneras de describir una vuelta
| Etiqueta del ejercicio | Interpretación |
| Planificación | Establecer qué se quiere lograr, las opciones y las restricciones del ciclo. |
| Análisis de riesgos | Valorar alternativas y despejar la incertidumbre prioritaria. |
| Ingeniería | Desarrollar y verificar el resultado elegido. |
| Evaluación | Revisar con los interesados lo obtenido y decidir cómo continuar. Esa revisión alimenta la planificación de la siguiente vuelta. |
En la formulación original hay evaluación de alternativas junto al análisis de riesgos y planificación del ciclo siguiente al final. El cuestionario usa «evaluación» para la revisión posterior al trabajo de ingeniería. Entre sus opciones encaja la secuencia de la tabla.
### Prueba de transferencia
La primera vuelta demuestra que la agenda cumple el tiempo de respuesta con un solo canal. La segunda incorpora teléfono y web simultáneos. Aunque ya se hubiera diseñado un formulario excelente, si la agenda externa no evita duplicados, el mayor riesgo seguiría abierto. El equipo debe resolverlo antes de ampliar a más oficinas.

## Proceso Unificado y fases de RUP
RUP significa Rational Unified Process, una concreción del Proceso Unificado. Es iterativo e incremental, organiza el desarrollo alrededor de casos de uso y presta especial atención a la arquitectura y a los riesgos. Un caso de uso describe cómo un actor interactúa con el sistema para lograr un objetivo.
| Fase | Pregunta en el hito de cierre |
| Inicio o concepción | ¿Se entienden alcance, objetivos, viabilidad y principales riesgos? Se revisan los objetivos del ciclo de vida. |
| Elaboración | ¿La arquitectura establecida permite abordar los requisitos importantes y están tratados los riesgos principales? Se revisa la arquitectura del ciclo de vida. |
| Construcción | ¿Se dispone de un producto integrado suficientemente preparado para pasar a sus usuarios? Se comprueba la capacidad operativa inicial. |
| Transición | ¿La solución está implantada y aceptada en condiciones de uso? Se evalúa la entrega del producto. |
### Fases y disciplinas
Una fase es un periodo con un objetivo. Una disciplina agrupa trabajo especializado como requisitos, diseño, implementación o pruebas. Puede haber varias iteraciones dentro de una fase y varias disciplinas en cada iteración.
**Pregunta 47 de App tests.** Que haya cuatro fases con nombre no convierte RUP en cascada. Una iteración de elaboración puede ejecutar código para comprobar si la arquitectura funcionará.

## Enfoques ágiles y entrega de valor
La agilidad propone colaboración frecuente, resultados utilizables y adaptación de los planes cuando aparece conocimiento nuevo. El Manifiesto Ágil expresa preferencias entre valores y reconoce que también importan procesos, herramientas, documentación, contratos y planes.
### Qué cambia en el caso de las citas
En vez de intentar acertar al inicio con todos los detalles de la interfaz, el equipo acuerda el objetivo y las restricciones, prepara una primera reserva completa y observa su uso. Puede priorizar la anulación antes que las estadísticas si eso libera más huecos. La regla de capacidad y las obligaciones legales siguen vigentes.
En Scrum se trabaja en intervalos de duración fija llamados **Sprints**, de un mes o menos. El equipo crea incrementos utilizables que cumplen una definición común de terminado. Los resultados se inspeccionan y los planes se adaptan. Un mismo Sprint puede producir varios incrementos y se puede entregar valor antes de la revisión final.
### Distingue los términos
«Predictivo» acentúa la planificación adelantada. «Adaptativo» destaca la revisión de las decisiones al obtener evidencia. «Incremental» describe el crecimiento por partes. «Iterativo» describe la repetición para refinar. «Ágil» añade principios y formas de colaborar.
> La pregunta 46 del proyecto asocia agilidad a colaboración y flexibilidad. No exige fijar toda la arquitectura desde el inicio ni separar por obligación desarrollo y mantenimiento.

## Métrica 3, del plan a la implantación
La metodología pública española Métrica versión 3 organiza su estructura principal en Planificación de Sistemas de Información (PSI), Desarrollo de Sistemas de Información y Mantenimiento de Sistemas de Información (MSI). La pregunta 43 del INAP pide distinguir esos tres nombres de una expresión parecida sin proceso asociado.
### Procesos del desarrollo
| Sigla | Resultado que se busca |
| EVS | Estudio de Viabilidad del Sistema. Delimitar la necesidad, valorar soluciones y seleccionar una viable. |
| ASI | Análisis del Sistema de Información. Especificar necesidades, requisitos y modelos que permitan entender la solución requerida. |
| DSI | Diseño del Sistema de Información. Definir arquitectura, componentes y especificaciones para construir. |
| CSI | Construcción del Sistema de Información. Generar los componentes, integrarlos y realizar las pruebas correspondientes. |
| IAS | Implantación y Aceptación del Sistema. Preparar el entorno, poner la solución a disposición y obtener la aceptación según el procedimiento. |
Cuatro interfaces conectan actividades que atraviesan el trabajo principal. Son gestión de proyectos, seguridad, aseguramiento de la calidad y gestión de la configuración. Esta última identifica y controla versiones y cambios de productos.
> La planificación de sistemas de información estudia las necesidades y prioridades de la organización. Planificar el calendario de un proyecto concreto forma parte de otra función.

## Una actividad concreta de Métrica 3
Una vez recibido el encargo de poner en común las agendas, hay que aclarar si el sistema abarca solo el portal o también las reservas telefónicas. La actividad EVS 1 establece el alcance. Sus tareas tienen nombres parecidos y productos distintos.
| Tarea | Pregunta |
| EVS 1.1. Estudio de la solicitud | ¿Qué se solicita, con qué objetivo y qué se conoce ya? |
| EVS 1.2. Identificación del alcance del sistema | ¿Qué funciones, unidades y usuarios entran y qué restricciones o dependencias existen con otros proyectos? |
| EVS 1.3. Especificación del alcance del EVS | ¿Con qué actividades, tareas y profundidad se hará el propio estudio de viabilidad? |
### La pregunta 44 del INAP
En EVS 1.2 participan **Comité de Dirección, Jefe de Proyecto y Analistas**. El documento del proceso recoge descripción del contexto y estructura organizativa, restricciones o dependencias y catálogo de usuarios como resultados. Entre las técnicas aparecen el diagrama de flujo de datos y la descomposición funcional.
En el ejemplo, identificar que teléfono comparte el calendario pertenece a delimitar el sistema. Decidir qué tareas incluirá el estudio y cuánto se profundizará en las alternativas se refiere al alcance del estudio. Una referencia a «alcance» sin su complemento no basta para elegir.

## Cómo elegir un modelo con restricciones reales
No existe una opción superior en cualquier escenario. Primero se identifica qué se conoce, qué puede cambiar y cuál sería el coste de descubrir tarde un error. Después se comprueba si el producto puede dividirse en partes útiles.
| Situación dominante | Elección razonada |
| Prestación estable, dependencias claras y revisión formal por etapas | Una secuencia predictiva facilita preparar y aprobar resultados. Incorporar trazabilidad en V ayuda a definir pruebas desde el principio. |
| No está claro cómo reserva una persona con representante | Prototipar y observar antes de fijar la interfaz y el flujo. |
| Una dependencia técnica puede invalidar todas las opciones | Abordar primero ese riesgo mediante un experimento, como en la espiral. |
| Hay demanda inmediata de una función separable | Entregar un incremento pequeño utilizable y medir si satisface la necesidad. |
| El alcance puede evolucionar y hay usuarios disponibles | Organizar iteraciones breves con revisión y adaptación de prioridades. |
### Solución combinada
El ayuntamiento exige una fecha de apertura fija y aceptación formal. Primero ensaya el riesgo de doble confirmación. Después desarrolla por incrementos, prepara las pruebas de aceptación al definir cada regla y realiza un piloto. El acuerdo de implantación fija hitos sin imponer que todas las funciones se construyan en una sola entrega.

## Ponte a prueba
### 1 · El resultado no resuelve el problema
La aplicación satisface el requisito de asignación web. Siguen los duplicados por teléfono, contra el objetivo de la oficina. ¿Qué describe mejor el caso? A. Validación suficiente. B. Verificación del requisito y validación insuficiente. C. Fallo probado de programación. D. Retirada del servicio.
### 2 · Preparar frente a ejecutar
En una V se escribe el caso de aceptación mientras se aclara la necesidad. ¿Qué actividad corresponde a la subida? A. Delimitar alcance. B. Diseñar la arquitectura. C. Ejecutar el caso en la solución integrada. D. Redactar la primera especificación.
### 3 · Elegir la siguiente vuelta
Se decide qué construir según la incertidumbre que podría obligar a abandonar la solución. ¿Qué modelo caracteriza mejor esa regla? A. Espiral. B. Codificación directa. C. Cascada estricta. D. Calendario de despliegue por sedes.
### 4 · Recordar una referencia
¿Qué norma trata específicamente procesos de ciclo de vida del software? A. 15288. B. 14764. C. 24748-1. D. 12207.
### Corrección razonada
**1 B.** Se ha comprobado lo especificado. El uso real muestra una necesidad no cubierta. No hay prueba de que el código contradiga lo escrito.
**2 C.** El lado descendente define referencias y prepara comprobaciones. El ascendente ejecuta los niveles de prueba.
**3 A.** Las decisiones guiadas por riesgo distinguen la espiral. Un despliegue por sedes no indica cómo se eligió el trabajo.
**4 D.** 15288 trata sistemas, 14764 se centra en mantenimiento y 24748-1 orienta la gestión de ciclos.

## Repaso
### Del problema a la retirada
Necesidad, alternativas y viabilidad, requisitos, diseño, construcción, pruebas, transición, operación y soporte, mantenimiento y retirada. Las actividades pueden repetirse o solaparse. Terminar el proyecto no acaba la vida del sistema.
| Pregunta | Respuesta breve |
| ¿Qué ordena las etapas? | El modelo de ciclo de vida. La metodología concreta cómo trabajar. Una técnica resuelve una tarea. |
| ¿Qué entrego y qué apruebo? | Entregable es el resultado. Hito es el suceso. Criterio de salida es la condición para avanzar. |
| ¿Cumple el requisito? | Verificación. Puede empezar revisando el diseño. |
| ¿Resuelve la necesidad real? | Validación. Puede comenzar con un prototipo. |
| ¿Cómo sigo el impacto de un cambio? | Trazabilidad de necesidad a requisito, diseño, componente y prueba, también en sentido inverso. |
### Cuatro motivos de mantenimiento
En Métrica 3, corregir fallo es correctivo, cambiar de entorno adaptativo, añadir funcionalidad evolutivo y mejorar calidad interna perfectivo. El proceso MSI desarrolla correctivo y evolutivo. En otras clasificaciones aparece preventivo para defectos latentes.
**Recuerda.** Nueva versión instalada, sistema aceptado y servicio utilizado pueden corresponder a tres fechas diferentes.

## Identifica el modelo por una decisión
| Pista del enunciado | Qué contestar |
| Se programa y corrige sin referencia previa | Codificación directa. No basta repetir correcciones para hablar de agilidad. |
| Se termina cada fase antes de la siguiente | Cascada. Puede producir entregables documentales intermedios. |
| Se preparan casos al definir y se ejecutan al integrar | V. Desde componente hasta aceptación al ascender. |
| Se experimenta con muchas pantallas sin lógica profunda | Prototipo horizontal. Vertical profundiza en una función. Desechable o evolutivo se refiere a su destino. |
| Usuarios disponibles, componentes reutilizables y plazo corto | Desarrollo rápido de aplicaciones, RAD. |
| Se refina el mismo comportamiento | Iteración. Si se añade capacidad utilizable, incremento. Pueden coincidir. |
| El riesgo decide el trabajo | Espiral de Boehm. Radio indica coste acumulado y ángulo avance en la vuelta. |
### Orden de la espiral
Objetivos, opciones y límites. Evaluar y reducir riesgos. Desarrollar y verificar. Revisar y planificar el ciclo siguiente.
En la pregunta 41 de GSI-L 2022 se reconoce la secuencia planificación, análisis de riesgos, ingeniería y evaluación. La revisión de resultados sirve para decidir el siguiente compromiso.

## Nombres que se confunden
### Cuatro números
Software 12207. Sistemas 15288. Orientación sobre gestión del ciclo 24748-1. Mantenimiento 14764. La norma de procesos no impone un único modelo.
### Proceso Unificado
RUP es iterativo e incremental. Inicio fija objetivos, elaboración consolida arquitectura, construcción alcanza capacidad operativa inicial y transición entrega al usuario. Las disciplinas atraviesan fases. En Scrum el Sprint dura un mes o menos y puede producir más de un incremento.
### Métrica versión 3
| Nivel | Qué recordar |
| Principal | Planificación de Sistemas de Información, Desarrollo y Mantenimiento. |
| Dentro de desarrollo | EVS viabilidad, ASI análisis, DSI diseño, CSI construcción, IAS implantación y aceptación. |
| Interfaces | Proyectos, seguridad, calidad y configuración. |
| EVS 1 | Primero solicitud. Después delimitar sistema. Por último delimitar estudio. En EVS 1.2 participan Comité de Dirección, Jefe de Proyecto y Analistas. |
### Ponte un caso
Se repite tres veces el diseño de pantalla, se entrega la reserva y después la anulación, y arranca una sola oficina. Hay iteraciones de diseño, dos incrementos y una implantación piloto. Cada término responde a una dimensión diferente.
## Fuentes
[BOE IX.4](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24839)
[INAP 2022](https://www.inap.es/documents/59312/2194953/Cuestionario_GSI-L_INAP.pdf/c7f32350-c713-c77a-e5c0-4e5cdda130e5)
[12207](https://www.iso.org/standard/90219.html)
[15288](https://www.iso.org/standard/81702.html)
[24748-1](https://www.iso.org/standard/84709.html)
[14764](https://www.iso.org/standard/80710.html)
[Royce](https://cse.msu.edu/~cse435/Homework/HW3/royce1970.pdf)
[Boehm](https://www.cs.hmc.edu/~markk/SWE_copies/boehmspiral.pdf)
[Validación](https://www.nasa.gov/reference/2-4-distinctions-between-product-verification-and-product-validation/)
[Pruebas](https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf)
[Prototipos](https://www.gov.uk/service-manual/design/making-prototypes)
[RAD](https://www.ibm.com/think/topics/rapid-application-development/jcr%3Acontent)
[RUP](https://www.redbooks.ibm.com/redpapers/pdfs/redp3877.pdf)
[Métrica 3](https://administracionelectronica.gob.es/pae_Home/pae_Documentacion/pae_Metodolog/pae_METRICA_v3.html)
[MSI](https://administracionelectronica.gob.es/pae_Home/dam/jcr%3Ae15c0c5b-dd9c-4e48-82e3-9e36ba18e839/METRICA_V3_Mantenimiento_de_Sistemas_de_Informacion.pdf)
[Modelos](https://sebokwiki.org/wiki/Development_Approach_Concepts)
[EVS](https://administracionelectronica.gob.es/pae_Home/dam/jcr%3A75728be8-964e-45e8-865e-e3582c232cc8/METRICA_V3_Estudio_de_Viabilidad_del_Sistema.pdf)
[Procesos](https://administracionelectronica.gob.es/pae_Home/dam/jcr%3Afa21fe9d-7790-4cb4-be89-023b6f8fe954/METRICA_V3_Introduccion.pdf)
[Ágil](https://agilemanifesto.org/iso/es/manifesto.html)
[Principios](https://agilemanifesto.org/iso/es/principles.html)
[Scrum](https://scrumguides.org/scrum-guide.html)
