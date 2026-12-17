# III.3 · Obtención y especificación de requisitos

## Antes de dibujar una pantalla
En una oficina de becas piden un botón rojo para «deshacer». Una persona quiere corregir un borrador, otra quiere sustituir un documento ya entregado y una tercera necesita retirar una petición. Si se programa un único botón que borra datos, ¿a quién se ha escuchado?
Un **requisito** expresa una necesidad o una condición que debe satisfacerse. La **ingeniería de requisitos** permite averiguar de quién procede, comprenderla, decidir su alcance, expresarla con precisión, comprobarla y mantenerla cuando cambia el contexto.
### Mapa del tema
| Pregunta que resolveremos | Instrumento |
| ¿Qué problema hay? | Objetivos, límites, interesados, tipos y fuentes de requisitos. |
| ¿Cómo lo descubrimos? | Entrevista, observación, talleres y derivación a partir del sistema heredado. |
| ¿Qué pasa en cada situación? | Análisis de datos y flujos, estados, decisiones, casos de uso e historias. |
| ¿Cómo se resuelve una duda? | Prototipos, contraste de alternativas, negociación y prioridades. |
| ¿Qué queda acordado? | Especificación de requisitos de software, criterios de calidad, validación, trazabilidad y gestión del cambio. |
> Trabajaremos con las reglas inventadas de una oficina piloto. Son condiciones de un ejemplo de diseño. Un trámite real exige confirmar antes qué permite su normativa.

## Del objetivo al comportamiento
Una petición suele juntar problema, necesidad y solución propuesta. Separarlos reduce el riesgo de construir algo que cumple las palabras y deja intacto el problema.
| Nivel | Ejemplo en la oficina |
| Problema | Las personas envían un segundo formulario para corregir un teléfono. |
| Objetivo de negocio | Reducir las solicitudes duplicadas por errores de contacto. |
| Necesidad de usuario | Como solicitante quiero corregir mi teléfono antes del envío para recibir los avisos. |
| Requisito de sistema | La oficina debe permitir que el titular corrija el teléfono de su borrador y pueda comprobar el cambio. |
| Requisito de software | Al guardar un teléfono válido en un borrador propio, la aplicación deberá mostrar el nuevo valor al volver a abrirlo. |
| Diseño posible | Un campo editable con una acción de guardar y un aviso de confirmación. |
El **sistema** puede comprender software, equipos, personas y procedimientos. La necesidad de ayudar a quien no tiene dispositivo podría satisfacerse con atención presencial. Antes de especificar software hay que decidir qué parte se le asigna.
> Una solución técnica puede convertirse en una restricción legítima si existe una razón para imponerla. Documenta el origen de la obligación. De lo contrario, conserva abierta la decisión de diseño.

## Funciones, cualidades y restricciones
Un requisito **funcional** dice qué respuesta o transformación se espera. Un requisito de **calidad** fija con qué propiedad o nivel debe prestarse. Una **restricción** limita las soluciones admisibles. Los dos últimos suelen agruparse como no funcionales.
| Enunciado | Qué lo caracteriza |
| Permitir guardar un borrador | Capacidad del software. |
| Completar el guardado en un tiempo límite bajo una carga concreta | Rendimiento medible. |
| Usar el servicio corporativo de identidad ya designado | Restricción de integración si el órgano competente lo exige. |
| Solo el titular puede modificar el borrador | Regla de dominio sobre quién está autorizado. Origina comprobaciones funcionales. |
### La etiqueta «seguridad» no resuelve el tipo
«Al recibir una petición de otra cuenta, el sistema deberá rechazar el cambio» describe un comportamiento comprobable. «El servicio conservará la confidencialidad de los datos» expresa una propiedad que aún hay que concretar frente a accesos y situaciones definidos.
Un **requisito de interfaz** describe la interacción con una persona, dispositivo u otro sistema. Puede precisar operaciones, estructura de mensajes, tiempos y tratamiento de errores. Algunas categorías se solapan.
> Una regla del negocio puede existir incluso si mañana se tramita en papel. El análisis determina qué funciones, controles o procedimientos hacen falta para cumplirla.

## Dibujar el límite y buscar fuentes
El **alcance** determina qué entra en el encargo. El **contexto** incluye los elementos externos relevantes para entenderlo. Un **interesado** es quien afecta al resultado o se ve afectado. Un **actor** representa un papel que interactúa con el sistema. Hay interesados que nunca usarán la aplicación.
### Inventario de la oficina
| Fuente | Qué puede aclarar |
| Solicitantes y personas de apoyo | Vocabulario, barreras, errores habituales y formas de resolverlos. |
| Personal tramitador | Estados, permisos, excepciones y consecuencias de una corrección. |
| Servicio de identidad | Identificación del titular, datos devueltos y respuesta ante indisponibilidad. |
| Instrucciones y formularios | Reglas aprobadas, fechas, campos y definiciones. Hay que comprobar versión y vigencia. |
| Soporte y explotación | Incidencias, periodos de carga, copias, mantenimiento y recuperación. |
Una primera lista debe incluir usuarios ocasionales, personas con distintas capacidades, unidades que reciben los datos y responsables de decidir ante desacuerdos. Usa ejemplos ficticios o debidamente protegidos para investigar.
> El sistema de identidad es externo al formulario y participa como actor de apoyo. Quien financia el proyecto es interesado, aunque nunca inicie una sesión.

## Cómo se llega al acuerdo
La **elicitación**, también llamada obtención o descubrimiento, busca información explícita y conocimiento tácito. Este último guía el trabajo cotidiano aunque nadie haya sabido formularlo como regla.
| Actividad | Pregunta y resultado |
| Obtener | ¿Qué sucede ahora y qué hace falta? Se reúnen evidencias, necesidades y dudas. |
| Analizar | ¿Qué se deduce, qué falta y dónde hay conflictos? Se elaboran modelos y alternativas. |
| Negociar | ¿Qué se incluye, en qué orden y con qué límites? Se registran decisiones y motivos. |
| Especificar | ¿Cómo lo entenderán igual usuarios, desarrollo y pruebas? Se escribe y modela el acuerdo. |
| Validar | ¿La solución descrita atendería el problema real? Los interesados contrastan escenarios. |
| Gestionar | ¿Qué cambia y a qué afecta? Se mantienen identificadores, versiones, estado y trazas. |
### El ciclo se repite
Una entrevista sugiere que «se puede editar hasta el viernes». El registro histórico contiene cambios del lunes. El análisis plantea dos hipótesis, una ampliación de plazo o dos tipos de operación. La próxima entrevista las comprueba y el modelo se modifica.
> Una contradicción bien localizada es un resultado útil de la investigación. No se resuelve suprimiendo el dato que incomoda.

## Entrevistar para obtener hechos
Una **entrevista** es una conversación preparada con una persona que conoce una parte del problema. Define primero la decisión pendiente y escoge perfiles que puedan aportar experiencias distintas.
| Modalidad de entrevista | Cuándo conviene |
| Estructurada | Preguntas y orden comunes. Facilita comparar respuestas de varias oficinas. |
| Semiestructurada | Guion estable con repreguntas. Explora casos inesperados sin perder los asuntos previstos. |
| Abierta | Una cuestión amplia dirige la conversación. Útil cuando se desconoce el proceso y hace falta descubrir vocabulario. |
### Preparación y desarrollo
Explica el propósito, el uso de las notas y el tratamiento de la información. Acuerda si se puede grabar. Pide reconstruir una ocasión reciente con ejemplos sin datos personales. La secuencia de hechos ayuda a distinguir lo habitual, lo deseable y lo excepcional.
Empieza con preguntas **abiertas** para descubrir. «Cuéntame la última vez que corregiste una solicitud». Profundiza con «¿qué viste justo antes?» y termina con preguntas **cerradas** para confirmar límites. «¿En ese momento ya había justificante?».
> «¿Te gustaría un botón para deshacer?» introduce la solución y favorece un sí de cortesía. «¿Qué necesitabas recuperar?» permite descubrir si faltaba un dato, una versión o un resguardo.

## Una entrevista resuelta
La responsable dice «aquí siempre pueden corregir». La expresión sugiere una regla universal. Conviene pedir un contraejemplo antes de convertirla en requisito.
| Pregunta | Respuesta y lectura del analista |
| ¿Qué ocurrió ayer? | Una alumna cambió su móvil. Falta conocer el estado del formulario. |
| ¿Ya lo había presentado? | Seguía en borrador. El caso solo demuestra edición previa al envío. |
| ¿Y después de recibir justificante? | El personal abre otra actuación vinculada al envío. El original se conserva. |
| ¿Quién puede hacerlo? | Se distingue al titular del personal habilitado. Faltan los permisos precisos. |
| ¿Dónde consta esa regla? | La responsable aporta una instrucción. Se comprobarán versión y alcance. |
### Cerrar y devolver
Resume en voz alta. «Entiendo que antes de enviar cambia el borrador y después se crea una actuación distinta. ¿En qué caso no ocurre así?». Registra perfil, fecha, fuente, acuerdos, dudas, responsable de contestarlas y plazo.
La salida útil separa **hecho observado**, **interpretación** y **decisión pendiente**. Aquí hay evidencia de un cambio en borrador, una hipótesis sobre el tratamiento posterior y una cuestión abierta sobre representación.
> Validar el acta confirma lo que esa persona explicó. La regla puede requerir además el acuerdo de otra unidad con autoridad.

## Observación, encuesta y taller
| Técnica | Aporta | Riesgo |
| Observar | Trabajo real, interrupciones y atajos que nadie verbaliza. | El comportamiento puede cambiar al sentirse observado. |
| Encuesta | Respuestas comparables de una población amplia. | Preguntas ambiguas o una muestra sesgada llevan a conclusiones erróneas. |
| Taller | Confronta perspectivas y permite acordar decisiones en grupo. | La jerarquía o una voz dominante pueden ocultar desacuerdos. |
| Ideas libres | Genera opciones antes de juzgarlas. | Una buena idea aún puede ser inviable. |
En una **investigación contextual** se observa el trabajo donde se hace y se pregunta por decisiones concretas. Si el personal copia un identificador en papel, averigua qué evita. Puede estar conservándolo porque al cambiar de pantalla se pierde.
### Dos talleres de Métrica 3
**JRP**, de Joint Requirements Planning, reúne perspectivas de alto nivel para acordar objetivos, necesidades y alcance. **JAD**, de Joint Application Design, involucra a usuarios y especialistas para detallar funciones y soluciones. Comparten preparación, moderación, registro y contraste de resultados.
> Para descubrir cuántas oficinas sufren el problema, usa datos o una encuesta adecuada. Para saber por qué aparece, observa y entrevista. Para acordar qué hacer, reúne a quienes puedan decidir.

## Derivar requisitos de un sistema existente
Un sistema **heredado** sigue prestando servicio aunque su tecnología, documentación o reglas provengan de otra etapa. La ingeniería inversa analiza artefactos para recuperar componentes, relaciones y significado a un nivel más alto. La **arqueología del sistema** explora las huellas de uso y construcción para obtener necesidades candidatas.
| Fuente | Inferencia posible y cautela |
| Manual y pantalla | Aparece un teléfono obligatorio. El manual puede ser de una versión anterior. |
| Esquema de datos | Una columna impide valores nulos. Podría haberse elegido por comodidad técnica. |
| Código y configuración | Hay una validación de longitud. Puede aplicarse solo al canal web o estar desactivada. |
| Mensajes y pruebas | Un consumidor rechaza campos vacíos. Hay que confirmar qué versión sigue usando. |
| Historial de incidencias | Usuarios inventan números para poder guardar. La regla quizá esté produciendo datos peores. |
Una observación de **caja negra** relaciona entradas y resultados sin conocer la implementación. Una revisión interna explica qué rama o restricción produjo ese comportamiento. Las dos aproximaciones pueden complementarse en un entorno autorizado de prueba.
> Recuperar conocimiento y decidir el sistema futuro son pasos diferentes. Un defecto antiguo puede estar perfectamente documentado.

## Ejercicio de derivación paso a paso
En la versión antigua el botón Guardar se desactiva sin teléfono. La nueva oficina quiere recuperar borradores incompletos. ¿Debe impedirse guardar?
### 1 · Reconstruir el comportamiento
Se prueban guardar y presentar con teléfono vacío, válido y mal formado. Se repite por el canal asistido usando registros ficticios. El canal asistido permite guardar vacío y ambos rechazan presentar sin contacto.
### 2 · Contrastar con artefactos y responsables
El esquema acepta un dato ausente. El formulario web comprueba la obligatoriedad antes de cualquier acción. La instrucción vigente de la oficina exige contacto para presentar. La responsable confirma que se debe poder guardar a medias.
| Decisión | Evidencia y consecuencia |
| Conservar | Presentar exige un teléfono válido en este piloto. Se valida en el servicio común. |
| Cambiar | Se permite guardar borrador sin teléfono desde los dos canales. |
| Retirar | Se elimina el valor ficticio que el personal usaba para eludir la regla antigua. |
| Investigar | Antes de migrar, estudiar cómo detectar valores ficticios sin alterar teléfonos reales. |
### 3 · Hacer comprobable la diferencia
Prueba positiva, guardar vacío y recuperar el borrador. Prueba negativa, intentar presentarlo y comprobar que permanece sin presentar.
> Documenta versión de origen, evidencia, autoridad que decide y requisito resultante. Así se podrá distinguir después una mejora deliberada de una regresión.

## Analizar mediante modelos
Un modelo selecciona lo importante para resolver una pregunta. El **modelo actual** explica cómo se trabaja. El **modelo futuro** describe el acuerdo deseado. Guarda ambos cuando haya que justificar una diferencia.
| Pregunta | Representación adecuada |
| ¿Qué cruza el límite? | Diagrama de contexto con actores o entidades externas y sus intercambios. |
| ¿Qué transforma la información? | Diagrama de flujo de datos, DFD, con procesos, flujos, almacenes y entidades externas. |
| ¿Qué información persiste? | Modelo de datos y diccionario de términos con significado, dominio y relaciones. |
| ¿Qué depende del historial? | Estados y transiciones. |
| ¿Qué combinación de condiciones manda? | Tabla de decisión. |
| ¿Qué objetivo consigue una persona? | Caso de uso con flujo habitual, alternativas y errores. |
### Comprobar un flujo
En el contexto, el titular entrega datos y recibe una confirmación o un rechazo. Al descomponer el proceso en validar, registrar y responder, deben seguir apareciendo las entradas y salidas externas. Esta conservación se denomina **balanceo**.
> Una flecha de datos indica qué información circula. Si la duda es si se permite editar después de presentar, hace falta además el estado de la solicitud.

## Estados, transiciones y reglas
Un **estado** resume la situación relevante de un objeto. Un **evento** puede disparar un cambio. Una **guarda** es la condición que debe cumplirse para tomar una transición. Una **acción** es el efecto que se produce.
| Estado previo | Evento y condición | Resultado |
| Borrador | Guardar por el titular, aunque aún falte teléfono. | Se conserva el borrador actualizado. |
| Borrador | Presentar por el titular con datos completos y plazo abierto. | Pasa a presentada y se genera justificante. |
| Borrador | Intentar presentar con datos incompletos. | Permanece en borrador y se indican los campos pendientes. |
| Presentada | Se intenta sobrescribir el original. | Se rechaza el cambio. La original sigue presentada. |
### Qué preguntas descubre el modelo
Si entra una segunda orden de presentación mientras se envía la primera, ¿se crea otro registro? Si se corta la conexión tras confirmar, ¿cómo se obtiene de nuevo el justificante? El modelo obliga a discutir **idempotencia**, la propiedad de que repetir la misma operación tenga el mismo efecto previsto que ejecutarla una vez.
> El proceso de corrección posterior puede vincularse al envío original y tener sus propios estados. Utilizar la palabra «editar» para ambas operaciones escondía esa diferencia.

## Tabla de decisión y valores límite
Una tabla de decisión cruza condiciones con acciones. Para una petición de envío usaremos tres condiciones binarias y cuatro reglas en orden lógico. En cada fila se deja explícito qué información resulta indiferente.
| Regla | Condiciones | Acción |
| 1 | Quien pide el envío no es titular. Da igual el resto. | Rechazar sin exponer el contenido. |
| 2 | Titular y ya presentada. Da igual si se cerró el plazo. | Recuperar el justificante existente. |
| 3 | Titular, borrador, requisitos de envío incumplidos. | Mantener el borrador y explicar qué impide presentar. |
| 4 | Titular, borrador, requisitos de envío cumplidos. | Presentar una vez y entregar justificante. |
Se consideran titularidad, presentación previa y cumplimiento de las condiciones de envío. La regla 1 cubre cuatro combinaciones, la 2 dos y las restantes una cada una. Se cubren las ocho sin resultados incompatibles. Dentro de la tercera condición se comprueban aparte plazo y datos.
### Prueba de frontera
Si el acuerdo exige recibir antes de las 14.00, a las 13.59.59 se cumple y a las 14.00.00 ya no. Especifica fecha, zona, reloj autorizado y si cuenta la recepción o el clic. Una diferencia de un segundo puede cambiar la respuesta.
> Una tabla completa para tres condiciones no garantiza haber elegido todas las condiciones relevantes.

## Un caso de uso completo
Un **caso de uso** describe interacciones entre actores y un sistema que permiten alcanzar un objetivo observable. Un **escenario** es un recorrido concreto por ese caso, por ejemplo una presentación correcta en el primer intento.
### CU-01 · Presentar solicitud
**Actor principal.** Titular. El servicio corporativo de identidad actúa como apoyo. **Precondiciones.** Titular identificado, borrador existente y acceso autorizado. **Disparador.** El titular pide presentar.
| Paso habitual | Resultado que se observa |
| 1. Revisar | El sistema muestra los datos que se van a presentar. |
| 2. Confirmar | El titular confirma la presentación. |
| 3. Comprobar | Se verifican el estado actual, los datos requeridos y el plazo al recibir la orden. |
| 4. Registrar | El sistema guarda la versión presentada y asigna una referencia única. |
| 5. Responder | Se ofrece el justificante vinculado a la referencia. |
**Alternativa en 2.** Si el titular desiste de confirmar, vuelve al borrador. **Excepción en 3.** Si falta un dato, se indica cuál y se mantiene el borrador. **Fallo en 5.** Si se pierde la respuesta tras el registro, la consulta posterior recupera la misma referencia.
> La postcondición de éxito es una presentación persistente con referencia recuperable. La pantalla de éxito por sí sola no acredita que el registro exista.

## Leer las relaciones de casos de uso
En el **lenguaje unificado de modelado** o UML, de Unified Modeling Language, un rectángulo puede representar el límite del sistema. Los actores quedan fuera y los casos de uso se representan con elipses. Una asociación muestra participación.
| Relación | Sentido y significado |
| Inclusión, include | Desde el caso que necesita el comportamiento hacia el caso incluido. Al alcanzar la inclusión se incorpora ese comportamiento común. |
| Extensión, extend | Desde el caso que añade comportamiento hasta el caso base. Este conserva sentido por sí solo. La extensión actúa en puntos previstos y según su condición si la hay. |
| Generalización | Desde el elemento especializado hacia el más general. El triángulo hueco señala al general. |
### Ejercicio de dirección
Presentar y modificar datos requieren comprobar autorización. Ambos pueden incluir «Comprobar autorización». El extremo de la flecha de inclusión señala la comprobación compartida.
En el caso base «Consultar justificante», se ofrece la opción «Enviar copia por correo» si se ha solicitado y hay dirección confirmada. Si se modela como extensión, la flecha parte de enviar copia y señala consultar justificante.
> Una secuencia temporal de dos pantallas no justifica por sí sola una inclusión. Un diagrama de casos de uso tampoco especifica los pasos ni los errores del flujo.

## Historias de usuario y aceptación
Una **historia de usuario** abre una conversación sobre valor. «Como solicitante, quiero conservar un borrador incompleto para reunir los documentos otro día». La breve tarjeta, la conversación y la confirmación mediante ejemplos forman las tres ces en inglés, Card, Conversation y Confirmation.
### Evaluar una historia con INVEST
El acrónimo recuerda seis propiedades deseables. Independent, Negotiable, Valuable, Estimable, Small y Testable se traducen como independiente, negociable, valiosa, estimable, pequeña y comprobable. Una historia enorme sobre toda la tramitación se puede dividir en resultados utilizables como guardar, recuperar y presentar.
### Criterio observable
La estructura **Dado, Cuando, Entonces** separa contexto, acción y consecuencia. Se utiliza, entre otros formatos, en el lenguaje de escenarios Gherkin.
| Parte | Ejemplo de aceptación |
| Dado | Un borrador propio que carece de teléfono y contiene ya el nombre del curso. |
| Cuando | Lo guardo, cierro la sesión y vuelvo a abrirlo con la misma cuenta. |
| Entonces | Recupero el curso, el teléfono sigue vacío y la solicitud continúa en borrador. |
> Comprueba también el caso de otra cuenta. Una historia puede tener varios criterios. Las reglas compartidas de permisos, datos y rendimiento necesitan una referencia común para que no se contradigan entre historias.

## Para qué sirve cada prototipo
Un **prototipo** es una representación parcial creada para aprender antes de comprometer toda la solución. Define primero la duda y después el alcance del ensayo.
| Eje de clasificación | Opciones que se pueden combinar |
| Destino | Desechable para aprender y descartar. Evolutivo si se decide que crecerá hasta formar parte de la solución y se cuida su ingeniería. |
| Amplitud | Horizontal si recorre muchas funciones superficialmente. Vertical si profundiza en una porción a través de varias capas. |
| Fidelidad | Baja, como un boceto de papel. Alta, si reproduce con detalle aspecto, interacción o comportamiento en las dimensiones relevantes. |
| Interacción | Estático para discutir contenido y jerarquía. Interactivo para ejecutar una secuencia y observar decisiones. |
### Dos encargos distintos
Si se duda entre «Terminar» y «Presentar», un boceto con ambas acciones puede bastar. Si se duda de la recuperación tras perder una respuesta, hace falta experimentar con la persistencia real de una referencia. Una **prueba de concepto** puede centrarse en la viabilidad técnica de esa operación.
> Una maqueta de muchas pantallas puede ser horizontal, interactiva, visualmente muy fiel y desechable a la vez. La profundidad técnica y el acabado visual son dimensiones independientes.

## Diseñar una prueba con usuarios
La pregunta es si una persona distingue guardar de presentar. Antes de enseñar la maqueta escribe qué conducta confirmaría o refutaría la hipótesis.
### Ensayo resuelto
**Tarea.** «Te falta el teléfono y tienes que irte. Deja esto preparado para mañana sin enviar la solicitud». Se evita nombrar el botón correcto. El moderador observa la primera acción, dudas, ayuda y comprobación final.
| Observación ficticia | Decisión que justifica |
| Cuatro de seis participantes pulsan Terminar y creen que han guardado. | Revisar etiquetas y separación visual. Indicio de confusión, sin inferir un porcentaje para toda la población. |
| Dos vuelven para comprobar si se conservó el trabajo. | Probar una señal persistente con estado y momento del último guardado. |
| La maqueta responde siempre al instante. | Dejar abierta la conducta ante espera y fallo de red. Ensayarla en otro prototipo. |
### Vuelta al requisito
Se propone que al guardar se muestre el estado «Borrador sin presentar» y que al reabrirlo se recupere el contenido. Se vuelve a ensayar con perfiles variados y se registra qué cambió y por qué.
> Una sesión cualitativa sirve para descubrir problemas. La conformidad con un objetivo cuantitativo de usabilidad exige fijar muestra, tareas, medidas y condiciones de aceptación.

## Elegir qué entra en la primera versión
Los conflictos pueden estar en el lenguaje, los hechos, los intereses o los recursos. Primero aclara si dos personas usan «cerrar» para cosas distintas. Después contrasta las restricciones y acuerda quién decide.
### Priorizar con MoSCoW
El método clasifica por necesidad dentro de un plazo concreto. Las letras en mayúscula recuerdan las categorías inglesas.
| Categoría | Pregunta y ejemplo |
| Must have | ¿Sin esto la entrega deja de ser viable? Impedir que otra cuenta modifique el borrador. |
| Should have | Importante, con una alternativa temporal asumible. Buscar borradores por curso mientras aún se pueden localizar en una lista breve. |
| Could have | Deseable si queda capacidad. Personalizar el orden de las columnas. |
| Won't have this time | Excluido de esta entrega por acuerdo. Edición colaborativa. Puede reconsiderarse después. |
### Resolver el desacuerdo
Soporte quiere permitir que cualquiera con un enlace corrija el teléfono. La oficina exige control de titularidad. Se preserva el límite obligatorio y se estudia una asistencia con permisos definidos y registro de actuación. Si falta autorización, no se incluye.
> Una votación ordena preferencias cuando las opciones son admisibles. Primero comprueba obligaciones, dependencias, coste de demora y riesgo. Una función muy votada puede necesitar otra menos visible.

## Qué contiene una especificación
La **especificación de requisitos de software** o **ERS**, en inglés Software Requirements Specification o SRS, es la referencia acordada de lo que deberá cumplir el software. Puede organizarse como documento o como conjunto de elementos relacionados bajo control de versiones.
### Una estructura útil
| Parte | Contenido que debe poder localizarse |
| Introducción | Propósito, alcance, lectores, vocabulario, referencias, versión y responsables. |
| Contexto | Límite del producto, usuarios, entorno operativo, restricciones, supuestos y dependencias externas. |
| Requisitos concretos | Funciones, datos, interfaces, reglas, cualidades y reacciones ante errores. Identificadores estables y criterios de comprobación. |
| Comprobación | Método previsto para cada requisito, escenarios, medidas y relación con pruebas de aceptación. |
| Soportes | Modelos, diccionario, decisiones, trazas, historial y asuntos pendientes con responsable. |
Una **línea base** identifica una versión acordada que permite construir y evaluar cambios. Conviene distinguir las obligaciones de las justificaciones, las alternativas consideradas y los ejemplos explicativos.
> Un catálogo sin contexto deja dudas. Un texto extenso sin identificadores resulta difícil de mantener. La prueba práctica consiste en localizar una obligación, su razón y cómo demostrarla.

## Una ficha que se puede probar
### RF-12 · Recuperación del borrador
**Texto normativo.** Al abrir un borrador propio tras iniciar una sesión nueva, la aplicación deberá devolver los valores del último guardado confirmado para ese borrador.
| Campo de la ficha | Contenido acordado |
| Identidad | RF-12, requisito funcional, versión 2, aprobado para el piloto. |
| Fuente y objetivo | Entrevista E-03 y decisión D-02 de la oficina. Evitar volver a introducir datos. |
| Precondiciones | Titular autenticado, borrador accesible y guardado anterior confirmado. |
| Datos | El diccionario precisa qué campos forman parte del contenido, cómo representar un campo vacío y qué significa confirmación. |
| Dependencias | RF-10, guardar incompleto. RF-11, autorizar el acceso. La prioridad de RF-12 es imprescindible. |
| Verificación | Prueba P-12 con dos guardados de valores distintos y nueva sesión. Se espera el segundo conjunto exacto. |
### Qué falta por decidir
Si dos dispositivos guardan en paralelo, hay que definir qué significa «último». La oficina adopta una versión creciente asignada al confirmar y rechaza escrituras sobre una versión desactualizada. Se registra esta nueva regla por separado y se añade una prueba de conflicto.
> Evita encadenar la nueva regla dentro del requisito anterior. Una obligación por identificador permite revisar y ensayar cada cambio.

## Corregir «rápido y amigable»
La pregunta 50 del material del proyecto pide detectar el defecto de un requisito sobre informes de notas. La función de generar el informe sí es reconocible. Las expresiones de rapidez y facilidad carecen de un criterio objetivo y además se han agrupado varias obligaciones.
### Tres acuerdos diferentes
**Función.** Al elegir un curso y un periodo válidos, el sistema deberá generar el informe de las asignaturas y notas de ese periodo para el alumnado autorizado.
**Rendimiento.** En el ensayo R-1, al menos 950 de 1.000 solicitudes válidas deberán entregar el informe correcto completo en dos segundos o menos. El reloj corre desde que el servicio recibe la petición hasta que acaba de enviar la respuesta. Cada error cuenta como incumplimiento.
**Usabilidad.** En la tarea U-1, al menos 18 de 20 docentes del perfil acordado deberán obtener el informe correcto sin ayuda en su primer intento en menos de dos minutos.
### Qué fija el protocolo
R-1 define entorno, tamaño de datos, mezcla de peticiones, 50 sesiones concurrentes y calentamiento. U-1 identifica perfiles, datos, instrucciones y momento de inicio y fin. Los umbrales son ilustrativos y requieren acuerdo del responsable.
> Con 949 respuestas correctas dentro del límite, el ensayo falla aunque el tiempo medio sea excelente. Una respuesta exactamente a los dos segundos sí entra.

## Requisitos de datos, interfaz y fallo
Una especificación debe permitir que dos equipos construyan componentes compatibles. Decir «se conectará con identidad» deja sin resolver qué pide cada parte y cómo reacciona al recibir una respuesta anómala.
| Aspecto | Qué se acuerda con el servicio externo |
| Intercambio | Qué operación se invoca, quién la solicita, entradas y salidas, formato y versión aceptada. |
| Significado | Identificador estable del titular, tipo, longitud, obligatoriedad y tratamiento de valores ausentes. |
| Tiempo y errores | Espera máxima, condición de reintento, mensajes comprensibles y estado que se conserva al fallar. |
| Protección | Qué datos se transmiten y registran, quién puede verlos y cuándo se eliminan según reglas aplicables. |
### Escenario de calidad
Durante una sesión válida, el proveedor tarda más de lo admitido en renovar la identificación. El formulario debe bloquear una presentación no autorizada, explicar la interrupción y mantener el último guardado confirmado. Se especifican obligaciones independientes con pruebas de fallo y recuperación.
Para precisar una cualidad ayuda identificar origen del estímulo, estímulo, entorno, parte afectada, respuesta y medida. Así se puede comparar la reacción normal con la que se espera bajo carga o degradación.
> Un ejemplo de mensaje enseña un caso. La definición de campos, reglas y errores delimita el conjunto de intercambios válidos.

## Revisar una frase y revisar el conjunto
| Criterio | Pregunta para detectar el defecto |
| Necesario | ¿Qué objetivo o regla quedaría sin atender si lo quitamos? |
| Inequívoco | ¿Dos equipos interpretarían igual el actor, el momento y el resultado? |
| Singular | ¿Hay una obligación que se pueda modificar y comprobar por separado? |
| Factible | ¿Puede cumplirse con los límites técnicos, presupuestarios y de plazo? |
| Verificable | ¿Existe un procedimiento finito y objetivo para decidir si cumple? |
| Trazable | ¿Se localizan origen, versión, dependencias y evidencias? |
### Defectos que requieren leer más de una frase
Un conjunto es **inconsistente** si obliga a conservar y a borrar el mismo dato en el mismo instante y bajo las mismas condiciones. Es **incompleto** si solo trata el guardado correcto y deja sin respuesta un fallo de escritura. La duplicación de la misma regla en varias secciones dificulta modificarla con seguridad.
«El sistema responderá en un milisegundo en el ensayo definido» puede ser perfectamente verificable y resultar inviable. «Responderá con agilidad» puede ser deseable y no permitir una decisión objetiva.
> Usa sujeto, condición, acción y resultado. Expresa una obligación con el verbo acordado, por ejemplo «deberá». Las razones y preferencias se distinguen en campos separados.

## Verificar, validar y probar
Cuando el objeto es la especificación, **verificar** consiste en comprobar que está bien construida y satisface las reglas aplicables. **Validar** busca confirmar con los interesados que expresa la necesidad correcta. En etapas posteriores se comprueba también el software construido contra esos requisitos y con las personas usuarias.
### Cuatro medios habituales de comprobación
| Método | Evidencia para el expediente |
| Inspección | Leer la especificación y comprobar que el catálogo de errores define una respuesta para cada tipo de fallo. |
| Análisis | Calcular si la capacidad disponible permite conservar el volumen previsto durante el periodo acordado. |
| Demostración | Mostrar que una persona puede recuperar un justificante sin volver a presentar. |
| Prueba | Provocar dos envíos de la misma orden y medir que queda una única presentación con la misma referencia. |
### Doble diagnóstico
El requisito «exigir teléfono para guardar» puede ser claro, factible y tener una prueba exacta. La oficina ha confirmado que exige el teléfono solo al presentar. Se ha descrito con precisión una condición equivocada. Una revisión de redacción no bastaba.
> Intentar diseñar una prueba antes de programar revela vaguedades. Recorrerla con usuarios puede revelar que se estaba comprobando lo equivocado.

## Seguir los cambios en ambas direcciones
La **trazabilidad** relaciona cada obligación con su origen y con los elementos que la realizan o la comprueban. Permite preguntar qué se ve afectado por una decisión y también por qué existe una función.
| Origen | Requisito | Evidencia prevista |
| D-02 | RF-10 permite guardar sin teléfono. | P-10 guarda un borrador incompleto. |
| D-02 | RF-12 recupera el último guardado. | P-12 abre otra sesión y compara campos. |
| D-05 | RF-20 exige teléfono para presentar. | P-20 rechaza el envío incompleto. |
### Cambio solicitado
Se propone admitir un correo confirmado como alternativa al teléfono en la presentación. La traza hacia delante lleva de D-05 a RF-20, la tabla de decisión, la validación del contacto en ambos canales y las pruebas. También podría afectar al servicio de avisos.
La traza hacia atrás desde P-10 lleva a D-02. El guardado incompleto sigue permitido. Conviene conservar P-10 como prueba de regresión para detectar un cambio involuntario.
### Procedimiento
Registrar la petición, estimar impacto, decidir, versionar los elementos aprobados, actualizar relaciones y pruebas, comunicar y comprobar. Si se rechaza, conservar el motivo.
> Un 100 % de requisitos enlazados con alguna prueba describe trazabilidad. Todavía puede faltar un requisito entero o estar mal elegido el resultado esperado.

## Normas y Métrica 3
La referencia conjunta **ISO/IEC/IEEE 29148** pertenece a la Organización Internacional de Normalización, la Comisión Electrotécnica Internacional y el Instituto de Ingenieros Eléctricos y Electrónicos. Trata procesos de ingeniería de requisitos e información que producen, en sistemas y software.
La ficha oficial consultada identifica **2018** como segunda edición publicada y muestra una revisión en fase de proyecto de norma internacional, DIS por Draft International Standard. Un proyecto en consulta no sustituye a la edición publicada. La recomendación histórica IEEE 830 de 1998 sobre especificaciones fue reemplazada por la primera 29148 de 2011.
### En la metodología española
| Momento | Papel de los requisitos |
| Estudio de viabilidad del sistema | Catálogo inicial de necesidades y alternativas para decidir el alcance. |
| Análisis del sistema de información | Detalle de requisitos y modelos de datos y procesos o de casos de uso y clases. Se revisa la consistencia y se obtiene la especificación de requisitos de software. |
| Diseño y etapas siguientes | La especificación orienta el diseño y las pruebas. Un cambio se contrasta con la referencia acordada. |
> Ante una pregunta sobre la ERS distingue su propósito del nombre de una plantilla. Una lista de secciones no garantiza consenso, consistencia ni verificabilidad.

## Ponte a prueba
### 1 · El formulario antiguo
El formulario exige un segundo apellido, pero hay usuarios sin él. ¿Qué hacer primero? A. Copiar la validación. B. Suprimir el campo. C. Contrastar la regla con fuentes vigentes y casos reales. D. Precargar un valor ficticio.
### 2 · Una duda de navegación
Se quiere probar si se localizan seis trámites antes de construir el servicio. ¿Qué encaja? A. Prototipo horizontal navegable. B. Prueba de carga. C. Implementación completa de un trámite. D. Estimación de costes.
### 3 · El objetivo equivocado
Una regla medible está bien escrita, pero impide trabajar según lo acordado por la oficina. ¿Qué comprobación la cuestiona directamente? A. Formato. B. Numeración. C. Compilación. D. Validación con los interesados.
### 4 · Cambia la norma interna
¿Qué permite hallar rápidamente las pruebas que revisar? A. Orden alfabético. B. Trazas de regla a requisito y prueba. C. Número de entrevistas. D. Tamaño de la especificación.
### Corrección razonada
**1 C.** El sistema actual demuestra un comportamiento. Hay que determinar si es necesario, heredado o erróneo.
**2 A.** La duda afecta a amplitud y navegación. Construir un solo trámite en profundidad no contrasta los seis accesos.
**3 D.** La calidad formal de una frase no garantiza que responda a la necesidad.
**4 B.** Las relaciones localizan impactos y permiten justificar por qué se conserva o modifica cada prueba.

## Repaso
### Del problema a la obligación
Objetivo es el efecto buscado. Necesidad es lo que alguien debe conseguir. Requisito es la condición acordada. Diseño es cómo se resolverá. Pedir un botón puede ocultar varios objetivos.
| Pista de la pregunta | Respuesta |
| Comportamiento | Funcional. Guardar un borrador. |
| Nivel exigido | Calidad. Completar al menos 950 de 1.000 guardados correctos en dos segundos o menos en un ensayo definido. |
| Límite impuesto | Restricción. Usar un servicio corporativo designado. |
| Interesado o actor | El primero afecta al resultado o se ve afectado. El segundo interactúa desde un papel concreto. |
### Escoge la fuente
Entrevista abierta para descubrir, estructurada para comparar y semiestructurada para profundizar con guion. Observa para ver trabajo tácito. Encuesta para comparar respuestas de una muestra. Taller para confrontar versiones. JRP para acordar requisitos globales y JAD para detallar la aplicación conjuntamente.
### El sistema heredado
Observa entradas y resultados, revisa código, datos y documentación, contrasta con autoridad vigente y decide conservar, cambiar, retirar o investigar. Una obligación antigua de pantalla puede ser un defecto. Registra el motivo de la decisión.

## Modelos y prototipos
| Si la pregunta trata de | Elige |
| Límite e intercambios | Contexto. Al descomponer un flujo de datos conserva las entradas y salidas externas. |
| Condiciones simultáneas | Tabla de decisión. Tres condiciones binarias generan ocho combinaciones antes de agrupar. |
| Historia previa | Estado, evento, condición de paso y acción. |
| Objetivo de un actor | Caso de uso con precondiciones, flujo, excepciones y postcondiciones. Un escenario es un recorrido. |
### Dos flechas que confunden
Inclusión, desde el caso que necesita una conducta hasta el incluido. Extensión, desde quien añade conducta hasta el caso base, que ya tiene sentido solo. Generalización, hacia el elemento más general.
### Prototipo según la pregunta
Horizontal para muchas funciones superficiales. Vertical para una porción profunda. Desechable para explorar. Evolutivo si se convertirá en producto. Fidelidad visual y funcionamiento real pueden variar independientemente.
### Historia y prioridad
Tarjeta, conversación, confirmación. Dado un contexto, cuando sucede algo, entonces debe observarse un resultado. MoSCoW ordena lo imprescindible, lo importante con alternativa, lo deseable y lo excluido de esta entrega.

## Especificar y examinar
Una especificación de requisitos de software, ERS, conecta alcance, actores y entorno con funciones, reglas, interfaces, datos, calidad, restricciones, errores y comprobación. En Métrica 3 se concreta en análisis y sirve de referencia para cambios. IEEE 830 es histórica. La referencia conjunta es 29148.
### Convierte adjetivos en pruebas
«Fácil» pide perfil, tarea, condiciones, medida y umbral. «Dieciocho de veinte docentes obtienen el informe correcto sin ayuda en menos de dos minutos» ya admite una decisión si están definidos el ensayo y el perfil. Separa rendimiento y usabilidad.
| Defecto | Cómo reconocerlo |
| Ambigüedad | Admite varias interpretaciones. |
| Falta de verificabilidad | No hay un modo objetivo de aceptar o rechazar. |
| Inviabilidad | Se entiende y se puede medir, pero resulta inalcanzable. |
| Inconsistencia | Dos reglas aplicables al mismo caso exigen efectos incompatibles. |
| Incompletitud | La excepción queda sin respuesta. |
### Último filtro
Verificar la especificación revisa cómo está construida. Validar contrasta si expresa lo necesario. Traza hacia delante para medir impacto y hacia atrás para justificar. Una prueba enlazada todavía puede no haberse ejecutado o haber fallado.

## Fuentes
[BOE IX.4](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24839)
[INAP 2022](https://www.inap.es/documents/59312/2194953/Cuestionario_GSI-L_INAP.pdf/c7f32350-c713-c77a-e5c0-4e5cdda130e5)
[29148](https://www.iso.org/standard/72089.html)
[Revisión](https://www.iso.org/standard/94091.html)
[IEEE](https://standards.ieee.org/ieee/29148/5289/)
[25010](https://www.iso.org/standard/78176.html)
[NASA](https://www.nasa.gov/reference/appendix-c-how-to-write-a-good-requirement/)
[Validación](https://swehb.nasa.gov/spaces/SWEHBVD/pages/102695440/SWE-055%2B-%2BRequirements%2BValidation)
[IREB](https://cockpit.ireb.org/media/pages/downloads/cpre-requirements-elicitation-syllabus/a411224bf5-1733311665/cpre_elicitation_syllabus_en_3.2.pdf)
[SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf)
[Métrica 3](https://administracionelectronica.gob.es/pae_Home/dam/jcr%3Afa21fe9d-7790-4cb4-be89-023b6f8fe954/METRICA_V3_Introduccion.pdf)
[Talleres](https://administracionelectronica.gob.es/pae_Home/dam/jcr%3Ada7d91fa-d6bd-467c-be32-a72e27c603b3/METRICA_V3_Tecnicas.pdf)
[Entrevistas](https://www.gov.uk/service-manual/user-research/using-in-depth-interviews)
[Observación](https://www.gov.uk/service-manual/user-research/contextual-research-and-observation)
[Prototipos](https://www.gov.uk/service-manual/design/making-prototypes)
[UML](https://www.omg.org/spec/UML/2.5.1)
[Historias](https://agilealliance.org/glossary/three-cs/)
[INVEST](https://agilealliance.org/glossary/invest/)
[MoSCoW](https://www.agilebusiness.org/resource/what-is-moscow-prioritization/)
[Gherkin](https://cucumber.io/docs/gherkin/reference/)
