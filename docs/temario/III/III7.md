# III.7 · Planificación y ejecución de pruebas

## ¿Podemos abrir la matrícula?
La pantalla confirma una matrícula y ofrece el justificante. Parece funcionar. Quedan preguntas. ¿Se ha guardado la edición correcta? ¿Qué pasa con el último día del plazo? ¿Pueden dos oficinas consumir una única plaza? ¿Sabe el personal actuar si falla la impresora? ¿Se ha trasladado el histórico completo?
Una **prueba** busca información sobre la calidad y los riesgos de un objeto. Incluye actividades para detectar defectos, comprobar condiciones y apoyar decisiones. El objeto puede ser un requisito, un programa, un dispositivo, un procedimiento o los datos que lo alimentan.
### Mapa del tema
| Pregunta | Recorrido |
| ¿Por qué probar? | Error, defecto, fallo, riesgo y principios. |
| ¿Qué se comprueba y cómo? | Niveles, tipos, revisiones y técnicas para diseñar casos. |
| ¿Qué se prepara? | Plan, evidencias, entorno, datos, resultados esperados y trazabilidad. |
| ¿Qué objetos cambian el ensayo? | Software, hardware, actuación de personas y calidad de datos. |
| ¿Qué decidimos al final? | Incidencias, confirmación de correcciones, regresión y riesgo residual. |
> Usaremos reglas de un sistema de formación ficticio. Una reserva admite entre 1 y 5 plazas enteras si hay disponibilidad y el plazo sigue abierto. Separaremos cada condición antes de combinarlas.

## Error, defecto y fallo
Una persona interpreta que cinco plazas son demasiadas, aunque la regla admite hasta cinco incluidas. Programa «cantidad menor que cinco». Cuando alguien pide cinco y hay capacidad, la aplicación rechaza la petición.
| Concepto | Qué se ha observado |
| Error humano | Interpretar mal el límite superior. |
| Defecto | La condición escrita excluye un valor válido. Puede estar en un programa, requisito, dato o instrucción. |
| Fallo | Al ejecutarse bajo las condiciones adecuadas, se rechaza una reserva que debería aceptarse. |
| Causa raíz | El origen más profundo investigado. Por ejemplo, dos documentos vigentes daban límites contradictorios y nadie resolvió la discrepancia. |
Un defecto puede permanecer oculto si nadie ensaya el valor cinco. Un fallo observado puede deberse al entorno, los datos o la propia prueba. Antes de asignar la causa se debe reproducir y acotar.
### Tareas que se complementan
**Probar** identifica diferencias y aporta evidencia. **Depurar** localiza, analiza y corrige su causa. **Asegurar la calidad** actúa sobre los procesos para prevenir problemas. El control de calidad evalúa productos y resultados concretos.
> Corregir la condición arregla el defecto local. Resolver la contradicción documental reduce la posibilidad de repetirlo en otro canal.

## Principios para decidir dónde mirar
La organización internacional de certificación en pruebas de software, ISTQB por International Software Testing Qualifications Board, recoge siete principios prácticos en su programa de nivel básico.
| Principio | Consecuencia para el caso |
| Se detecta presencia de defectos | Una suite correcta aporta confianza limitada a lo ensayado. No demuestra ausencia de errores en todo caso posible. |
| La exhaustividad suele ser inviable | Selecciona por riesgo, límites, escenarios y combinaciones representativas. |
| Empezar pronto ahorra trabajo | Descubrir una regla contradictoria al revisar requisitos evita construir dos implementaciones incompatibles. |
| Los defectos se agrupan | Si muchos están en el cálculo de plazas, investiga ese componente sin olvidar otras áreas. |
| Las pruebas pierden eficacia | Repetir siempre los mismos casos encuentra cada vez menos problemas nuevos. Renueva datos y escenarios. |
| El contexto importa | Un simulador de formación y un sistema que decide ayudas no justifican idéntica intensidad de prueba. |
| Sin defectos conocidos puede no haber utilidad | El programa podría cumplir lo escrito y bloquear a los usuarios que realmente necesitan el servicio. |
> Conservar pruebas de regresión estables sigue siendo útil. El principio de pérdida de eficacia invita a completarlas para descubrir defectos nuevos.

## Niveles, tipos y técnicas
Se suelen mezclar tres clasificaciones. El **nivel** indica el alcance del objeto. El **tipo** identifica el objetivo, como la función o el rendimiento. La **técnica** indica cómo se han elegido las pruebas.
| Nivel de prueba | Ejemplo |
| Componente o unidad | La función que decide si una cantidad pertenece al intervalo permitido. |
| Integración de componentes | La validación entrega la cifra correcta al módulo que descuenta plazas. |
| Sistema | Una persona completa el recorrido desde identificarse hasta obtener justificante. |
| Integración de sistemas | La aplicación intercambia mensajes con el servicio externo de identidad y trata una respuesta tardía. |
| Aceptación | La oficina comprueba con criterios acordados si el producto permite prestar el servicio y está preparado para usarse. |
Hay documentos que agrupan las dos integraciones bajo un nivel y distinguen cuatro niveles. El programa básico de ISTQB 4.0.1 explicita los cinco anteriores.
### Pregunta 68 del cuestionario del proyecto
Si se deducen las pruebas del comportamiento esperado sin usar la estructura interna, la técnica es de **caja negra**. Se podría aplicar incluso a una función pequeña. «Unitaria» diría el nivel y «regresión» el propósito tras un cambio.
> Una prueba puede ser a la vez de sistema, funcional, automatizada y diseñada por valores límite. Esas etiquetas responden a preguntas distintas.

## Probar sin ejecutar
Una prueba **estática** examina un producto de trabajo sin ejecutar el programa objeto. Puede revisar un contrato de datos en papel o analizar código con una herramienta. Una prueba **dinámica** ejecuta el objeto y observa su comportamiento.
| Revisión | Rasgo que la distingue |
| Informal | Intercambio flexible para detectar problemas. Puede bastar una lectura por pares. |
| Recorrido guiado | El autor conduce una explicación paso a paso. Sirve para aprender y descubrir malentendidos. |
| Revisión técnica | Especialistas contrastan decisiones, coherencia y alternativas, habitualmente con moderación. |
| Inspección | Método formal con roles, preparación, criterios, registro de anomalías y seguimiento. |
### Revisar una instrucción
Un requisito dice «hasta 5 inclusive». La ayuda del formulario dice «de 1 a 4». Una revisión cruzada ya detecta el desacuerdo sin construir nada. El analizador estático de código quizá no pueda decidir cuál de esas cifras corresponde al negocio.
Una revisión organizada planifica, inicia, distribuye el material, permite el examen individual, discute y registra hallazgos y comprueba su resolución. Quien modera cuida el proceso. Quien registra recoge resultados. El autor aclara y corrige.
> Una revisión puede descubrir directamente un defecto. La ejecución revela un fallo observable cuya causa debe investigarse.

## El plan empieza por el riesgo
Un **riesgo de producto** describe una deficiencia posible y sus consecuencias. Un **riesgo de proyecto** amenaza el propio trabajo, por ejemplo recibir tarde la impresora de ensayo. El plan debe tratar ambos.
### Prioridad resuelta
Supón una escala acordada de 1 a 5 para probabilidad e impacto. El equipo multiplica ambas puntuaciones para ordenar casos. El resultado orienta prioridades dentro de esa escala.
| Riesgo | Cálculo y estrategia |
| Dos reservas para la misma plaza | 4 × 5 = 20. Simular accesos simultáneos, repetir y comprobar la base final. |
| Histórico incompleto | 2 × 5 = 10. Conciliar identificadores y totales antes de aceptar. |
| Icono de aspecto distinto | 4 × 1 = 4 si carece de efecto funcional. Revisar visualmente. |
Si el icono impide entender cómo confirmar, el impacto asignado era erróneo. Revisar los supuestos importa más que preservar una puntuación inicial. El producto de escalas ordinales tampoco equivale a dinero esperado.
### Decisión ante un plazo corto
Probar primero lo que combina impacto, probabilidad y exposición altos. Mantener las comprobaciones obligatorias y registrar qué riesgos quedan sin evaluar. El responsable de aceptar el riesgo debe conocer esas lagunas.
> Una incidencia poco frecuente que impide recuperar todos los datos puede merecer prioridad máxima aunque un cálculo simplificado dé un número modesto.

## Qué contiene el plan de pruebas
El **plan de pruebas** organiza objetivos, recursos y calendario y establece cómo decidir si se puede avanzar. La **base de prueba** reúne aquello de lo que se derivan casos, como requisitos, arquitectura, reglas o riesgos.
| Bloque del plan | Ejemplo en la inscripción |
| Alcance y exclusiones | Incluir reserva y justificante. Aplazar la exportación estadística dejando constancia del motivo. |
| Estrategia | Revisiones, niveles, técnicas, grado de independencia, automatización y pruebas manuales con la oficina. |
| Medios | Personas, responsabilidades, calendario, presupuesto, herramientas, dispositivos, red, datos y turnos. |
| Seguimiento | Cobertura por riesgo y requisito, resultados, defectos, bloqueos y periodicidad del informe. |
| Contingencias | Qué hacer si falla el entorno externo o no llega el dispositivo. Definir qué permite y qué limita una simulación. |
### Estimar tiempo
Se prevén 24 casos manuales de 15 minutos. Son seis horas de ejecución. Si preparar datos exige dos y analizar resultados otra, se presupuestan nueve horas de persona antes de reservar tiempo para repetir o corregir. Dos personas no pueden compartir simultáneamente una única impresora si cada caso la necesita en exclusiva.
> Un criterio de cobertura se define antes de ejecutar. Si se selecciona después de ver los resultados, puede ocultar precisamente la parte que no se llegó a probar.

## Condiciones para empezar y terminar
| Decisión | Condición fijada en el ejemplo |
| Entrada | Versión identificada e instalada, cuentas de ensayo, inventario de datos conocido y entorno verificado. |
| Suspensión | Se pierde el control del saldo inicial o una caída general impide atribuir los resultados al producto. |
| Reanudación | Se restaura la base conocida, se confirma la versión, se supera una comprobación breve y se decide qué repetir. |
| Salida | Ejecutados todos los casos críticos, sin defectos bloqueantes abiertos, riesgos restantes documentados y aceptados por la autoridad prevista. |
Una **prueba de humo** recorre un conjunto pequeño de funciones esenciales para saber si compensa iniciar ensayos más amplios. Acceder, abrir una edición y emitir un justificante de ejemplo puede bastar para esa decisión inicial.
### ¿Y si se agota el tiempo?
Si termina la ventana con dos casos críticos bloqueados, puede cerrarse administrativamente la campaña. Queda incumplido el criterio de salida previsto. El informe debe explicar el bloqueo, la evidencia ausente, las alternativas y quién toma la decisión.
> «Ya no hay presupuesto» explica por qué se interrumpe una prueba. La suficiencia de la evidencia se juzga con otra pregunta.

## De la condición a la evidencia
Una **condición de prueba** identifica qué se quiere comprobar. Un **caso de prueba** concreta precondiciones, entradas, acciones y resultados esperados. Un **procedimiento de prueba** ordena los pasos y casos necesarios para ejecutarlos. Una **suite** agrupa casos o procedimientos.
### Caso P-05 · Cantidad máxima admitida
| Campo | Especificación |
| Objetivo | Discriminar entre máximo incluido y excluido. Requisito R-1. |
| Estado inicial | Edición E7 abierta con cinco plazas libres y cuenta habilitada sin reservas anteriores. |
| Entrada y pasos | Solicitar cinco plazas, confirmar una sola vez y consultar el justificante y el saldo. |
| Resultado esperado | Una reserva por cinco plazas, una referencia y saldo cero. Nueva petición por una plaza rechazada. |
| Estado final | Conservar evidencia y restaurar el estado inicial en el entorno de ensayo para el siguiente caso. |
El **oráculo** es la fuente que permite determinar el resultado correcto. Puede ser una regla aprobada, un cálculo independiente o un conjunto de resultados de referencia. El resultado real se registra después, junto con versión, entorno, fecha y evidencia.
> Si solo verificas el mensaje de éxito, puede pasar inadvertido que se hayan restado cuatro plazas. Comprueba también los efectos persistentes y la ausencia de duplicados.

## Documentación y seguimiento
El **análisis** determina qué comprobar. El **diseño** transforma condiciones en casos y especifica datos y entorno. La **implementación de pruebas** prepara procedimientos, conjuntos ejecutables y medios. La **ejecución** obtiene evidencias. El seguimiento y control acompañan estas actividades y el cierre reúne resultados y lecciones.
### Referencias internacionales
ISO, IEC e IEEE son la Organización Internacional de Normalización, la Comisión Electrotécnica Internacional y el Instituto de Ingenieros Eléctricos y Electrónicos. Dentro de la familia conjunta **29119** de pruebas de software conviene distinguir estas partes.
| Parte y edición | Objeto |
| 1 de 2022 | Conceptos generales. |
| 2 de 2021 | Procesos de prueba. |
| 3 de 2021 | Documentación de las pruebas. |
| 4 de 2021 | Técnicas de prueba. |
| 5 de 2024 | Pruebas dirigidas por palabras clave, donde acciones reutilizables se expresan mediante términos definidos. |
### Documentos con propósitos distintos
El plan anticipa. El registro de ejecución conserva lo ocurrido. El informe de incidencia comunica una discrepancia investigable. El informe de progreso orienta decisiones durante la campaña. El de finalización contrasta resultados, objetivos, pendientes y riesgos.
> Una plantilla común ayuda a comparar versiones, pero su utilidad depende de registrar valores comprobables y poder recuperar la evidencia.

## Caja negra y clases de equivalencia
La **partición de equivalencia** divide los posibles datos en grupos para los que se espera un tratamiento equivalente respecto a una regla. Se elige al menos un representante de cada partición que se quiera cubrir.
### Una sola variable
La cantidad es un entero. El intervalo válido incluye 1 y 5. El resto de condiciones se mantiene favorable, con diez plazas libres.
| Partición | Representante y respuesta |
| Cantidad menor que 1 | −3. Rechazar sin crear reserva. |
| De 1 a 5 | 3. Admitir y descontar tres. |
| Cantidad mayor que 5 | 9. Rechazar sin crear reserva. |
Con −3 y 3 se cubren dos de las tres particiones, es decir, un 66,7 %. Añadir 9 cubre las tres. Aun así podría seguir oculto un error que excluya exactamente el 5.
### Cambia el dominio
Si la entrada es una caja de texto, aparecen condiciones adicionales, como campo vacío, letras, decimales o números demasiado grandes para el formato. No estaban en el dominio inicial de enteros ya interpretados. Hay que probar la conversión y la regla de negocio por separado.
> Si una cantidad inválida y una cuenta bloqueada se prueban juntas, la primera comprobación puede impedir llegar a la segunda. Para identificar la causa, aísla las condiciones inválidas.

## Valores límite con convenio explícito
Los defectos suelen aparecer al pasar de un grupo ordenado al siguiente. En los enteros del ejemplo tenemos dos cortes, de 0 a 1 y de 5 a 6. Para cada uno se pueden probar ambos lados.
| Objetivo | Valores y motivo |
| Dos valores por corte | 0 y 1, 5 y 6. Se ejercitan los extremos de las dos particiones contiguas en cada corte. |
| Vecinos de los dos extremos válidos | 0, 1, 2 y 4, 5, 6. Sirve si se pide un valor interior, el extremo y uno exterior alrededor de 1 y 5. |
| Tres valores por cada frontera identificada en las tres particiones | Para 0, 1, 5 y 6 se toman ambos vecinos además del propio valor. Al quitar duplicados quedan −1, 0, 1, 2, 4, 5, 6 y 7. |
### Por qué hay listas distintas
El programa básico de ISTQB 4.0.1 pide identificar antes los valores frontera de las particiones. Si solo se nombran los extremos del intervalo válido se está resolviendo un encargo distinto de considerar también los extremos de las particiones inválidas.
Con 4, 5 y 6 se distingue la aceptación correcta de cinco, su rechazo equivocado y la admisión indebida de seis.
> Define el dominio y su paso. El vecino de una cantidad entera es otra unidad. En importes con dos decimales, el paso puede ser un céntimo. En magnitudes continuas hace falta acordar precisión.

## Tablas de decisión y estados
Una **tabla de decisión** asocia combinaciones de condiciones a acciones. Con dos condiciones binarias independientes hay cuatro combinaciones. La cantidad solicitada se supone válida.
| Plazo abierto | Hay plazas | Resultado |
| Sí | Sí | Crear reserva. |
| Sí | No | Avisar de falta de plazas. |
| No | Sí | Rechazar por plazo. |
| No | No | Rechazar por plazo. |
Si no se comprueba capacidad una vez cerrado el plazo, las dos últimas reglas pueden reunirse indicando indiferencia sobre el aforo. El número de columnas o filas representadas cambia. La cobertura se refiere al conjunto de reglas definido.
### Cuando importa el recorrido anterior
Una reserva empieza pendiente. Confirmar la deja confirmada. Anular una confirmada libera sus plazas y pasa a anulada. Una segunda anulación no debe volver a liberarlas.
Visitar los tres **estados** no demuestra haber ensayado todas las **transiciones**. Una transición incluye origen, evento, condición y destino o acción. Diseña secuencias para transiciones válidas y otras para eventos indebidos.
> Tras dos peticiones de anulación, comprobar únicamente que el estado es «Anulada» omite el fallo peligroso. Verifica también que el saldo aumentó una sola vez.

## Combinaciones, experiencia y exploración
Supón dos canales, web y oficina, dos idiomas y dos navegadores. Las ocho combinaciones son asequibles. Con diez factores de cuatro valores ya serían 4 elevado a 10, más de un millón. Una selección por parejas, **pairwise**, busca que aparezca cada pareja posible de valores de factores distintos.
| Canal | Idioma | Navegador |
| Web | A | Uno |
| Web | B | Dos |
| Oficina | A | Dos |
| Oficina | B | Uno |
Cada pareja canal e idioma, canal y navegador, e idioma y navegador aparece al menos una vez. Faltan cuatro triples. Un defecto que solo ocurra con web, idioma A y navegador dos pasaría inadvertido. Las combinaciones imposibles se excluyen y justifican antes de medir.
### Experiencia aplicada
La **conjetura de errores** aprovecha defectos habituales, como repetir una acción al no recibir respuesta. Las listas de comprobación recuerdan aspectos frecuentes. En una **prueba exploratoria** se aprende, diseña y ejecuta durante la sesión.
Una misión concreta sería dedicar media hora a interrumpir y reanudar la descarga en distintas fases. Se documentan notas, condiciones, hallazgos y pasos para reproducir.
> Explorar no significa trabajar sin objetivo. Complementa las comprobaciones repetibles con escenarios que surgen al observar el producto.

## Caja blanca y cobertura
En **caja blanca** se eligen casos a partir de la estructura del objeto, por ejemplo el flujo de control del programa. La cobertura divide elementos ejercitados entre elementos identificados para el criterio elegido.
### Rama que se queda sin recorrer
Una función asigna precio 10, reduce a 8 si la persona tiene descuento y finalmente devuelve el precio. Solo hay una decisión con dos resultados posibles.
| Prueba | Qué se ejecuta |
| Con descuento | Se asigna 10, se cambia a 8 y se devuelve 8. Se ejecutan las tres sentencias de acción y el resultado verdadero de la decisión. |
| Sin descuento | Se asigna 10, se omite la rebaja y se devuelve 10. Ahora se ha recorrido también la salida falsa. |
La primera prueba puede lograr el 100 % de sentencias y solo uno de los dos resultados de la decisión. Al medir todas las ramas de un grafo se especifica si se cuentan además transferencias incondicionales. No confundas ese denominador con los dos resultados de este ejemplo.
### Condiciones y caminos
Con dos condiciones unidas por «y», la decisión puede ser falsa por cualquiera. Probar ambos resultados globales no implica ensayar cada condición en ambos sentidos. La evaluación en cortocircuito puede omitir la segunda. Un bucle puede generar una cantidad inabarcable de caminos.
> Cubrir todas las ramas implica cubrir las sentencias alcanzables que contienen. La cobertura estructural completa no descubre por sí sola una función que nunca se programó.

## Preparar datos de prueba
Los **datos de prueba** son las entradas y el estado que el ensayo necesita. Incluyen expedientes, fechas, permisos, saldos y relaciones entre tablas. Cambiar solo el valor introducido en la pantalla puede dejar el escenario mal preparado.
| Grupo | Ejemplo y objetivo |
| Ordinarios | Tres plazas disponibles y petición de dos. Confirmar y descontar con normalidad. |
| Límite | Última plaza, minuto de cierre y texto de longitud máxima. |
| Inválidos | Cantidad negativa, fecha inexistente o referencia desconocida. Esperar rechazo sin efectos indebidos. |
| Excepcionales | Respuesta duplicada, servicio no disponible o reloj de prueba justo después del cierre. |
| Volumen y distribución | Muchas solicitudes concentradas en pocas ediciones. Una distribución uniforme podría ocultar la contención. |
### Elegir el origen
Los datos **sintéticos** se crean para el ensayo. Los datos transformados a partir de un conjunto real necesitan autorización, minimización, protección y análisis de reidentificación. Sustituir solo el nombre puede dejar identificable a alguien por otros campos. Un dato seudonimizado puede seguir siendo personal.
> Diseña el conjunto mínimo que reproduce la condición y especifica su resultado correcto. Una copia enorme sin oráculo puede dificultar más la detección de errores que diez registros bien escogidos.

## Repetibilidad e independencia
Un **estado de prueba preparado**, a menudo llamado fixture, incluye los datos y recursos que se establecen antes de un caso y se retiran o restauran después. La ejecución no debería depender por accidente del orden de los casos.
### Por qué falla solo en grupo
P-1 reserva la última plaza. P-2 espera encontrar una libre y comprueba su precio. Por separado pasan. Juntas y en ese orden, P-2 no puede ejecutarse correctamente.
| Opción | Cuándo sirve |
| Restaurar una base conocida | Repetir cada caso desde el mismo estado si se controla todo el entorno. |
| Aislar registros por caso | Ejecutar en paralelo con ediciones o identificadores independientes. |
| Revertir una transacción | Si los cambios están bajo esa transacción y no hay efectos externos que escapen a la reversión. |
| Documentar una secuencia | Si se quiere comprobar deliberadamente una cadena de acciones que necesita el estado anterior. |
### Controlar lo que cambia
Para reproducir una fecha límite, fija el reloj del entorno de ensayo a través del mecanismo previsto. En generación aleatoria conserva semilla, generador y versión. Registra dependencias y zona horaria.
> Deshacer cambios en una base no retira mensajes ya enviados. Usa destinos de prueba y registra también las interacciones con servicios externos.

## Probar software e interfaces
Se diseña una escalera de evidencia. La unidad comprueba el cálculo. La integración verifica intercambios. El recorrido completo combina navegación, permisos, persistencia y documentos.
### Integración progresiva
En una estrategia **descendente** se ensayan primero componentes superiores y se sustituyen temporalmente los inferiores aún no disponibles. Un **stub** o sustituto devuelve respuestas preparadas. En una estrategia **ascendente** se prueban primero los inferiores y un **driver** o conductor simula al llamador.
| Técnica | Ejemplo |
| Sustituto de respuesta | El servicio de identidad simulado devuelve una cuenta de ensayo. |
| Doble con expectativas, mock | Se comprueba que al confirmar se pidió una sola emisión del justificante con la referencia correcta. |
| Integración conjunta de golpe | Se conectan todos los elementos a la vez. Aumenta la dificultad de localizar la causa si varias interfaces fallan simultáneamente. |
### Qué ensayar en el contrato
Mensajes válidos, versiones compatibles, campos desconocidos o ausentes, errores, demoras, reintentos y duplicados. Si se pierde la respuesta tras crear la reserva, repetir la misma orden no debería crear otra.
> Un sustituto responde como fue programado por el equipo de pruebas. Reserva ensayos con el servicio real autorizado para detectar discrepancias entre la simulación y el contrato operativo.

## Rendimiento, capacidad y recuperación
| Prueba | Pregunta |
| Carga | ¿Se cumplen los tiempos con el uso esperado y la mezcla habitual de operaciones? |
| Estrés | ¿Cómo se degrada y recupera el servicio al superar las condiciones previstas o reducir los recursos? |
| Pico | ¿Qué pasa ante una subida o bajada brusca, como la apertura de plazo? |
| Resistencia | ¿Aparecen degradación progresiva o consumo creciente tras muchas horas? |
| Volumen | ¿Cambia el comportamiento al aumentar el tamaño del histórico? |
| Recuperación | Tras un fallo controlado, ¿se recuperan el servicio y datos dentro de los objetivos acordados? |
### Calcular con el denominador correcto
En 100 segundos se intentan 5.000 operaciones. Hay 100 errores y 4.700 éxitos dentro de dos segundos. La tasa intentada es 50 por segundo, la de éxito 49 por segundo y la de error 2 %. Cumplen el umbral 4.700 / 5.000 = 94 % del total. Si el requisito exige 95 % del total, falla.
Medir solo sobre los 4.900 éxitos daría 95,9 %. Cambiar el denominador cambia el veredicto. Conviene especificar también concurrencia, datos, calentamiento y cómo se miden tiempos y errores.
> La disponibilidad de un proceso en ejecución no demuestra que se pueda reservar. Comprueba el resultado de negocio al nivel de carga previsto.

## Pruebas de hardware
El **hardware** comprende los componentes físicos. Antes de medir, identifica modelo, revisión, firmware o software interno, controladores, conexiones, condiciones ambientales y herramienta de diagnóstico. Ensaya en equipos autorizados y con datos prescindibles para las pruebas que escriban.
| Componente de hardware | Ensayo y evidencia |
| Memoria | Ejecutar patrones de escritura y lectura en diagnóstico controlado. Registrar direcciones afectadas, repeticiones y configuración. |
| Almacenamiento | Escribir un conjunto de prueba, leerlo, comparar contenido, medir latencia y verificar alertas de diagnóstico. |
| Red | Comprobar enlace, transferencia, pérdida y comportamiento al cambiar una conexión prevista como redundante. |
| Impresora | Probar tamaños, caracteres especiales, varias páginas, aviso de falta de papel y reanudación sin duplicar la salida. |
### Aislar variables
Si un justificante se imprime mal, revisa primero el documento generado. Si es correcto, contrasta el mismo archivo en otra impresora y un archivo conocido en la primera, registrando controlador y configuración. Cambiar una variable por vez permite localizar mejor la causa.
> Una pasada satisfactoria de diagnóstico no garantiza ausencia de fallos intermitentes. Un error de memoria tampoco identifica automáticamente qué pieza lo causa. Dependen también de controlador, compatibilidad y condiciones.

## Probar procedimientos
Un **procedimiento** establece quién debe hacer qué, en qué orden, con qué autorización y cómo se comprueba el resultado. Puede fallar aunque todas las pantallas funcionen.
### Simulación de caída de impresora
Se confirma una matrícula y la impresora queda indisponible. El personal debe comprobar la referencia, evitar repetir el alta, ofrecer la alternativa autorizada y dejar constancia de la incidencia. Soporte debe identificar la cola y confirmar la recuperación.
| Modalidad | Qué evidencia aporta |
| Revisión documental | Localiza pasos incompatibles, responsables ausentes, instrucciones obsoletas o referencias rotas. |
| Ejercicio de mesa | Los participantes razonan ante un guion e incidencias introducidas por quien dirige. Comprueba decisiones y coordinación sin ejecutar todo el sistema. |
| Ejercicio funcional | Se ejecutan acciones en un entorno controlado para comprobar medios, tiempos, permisos y recuperación. |
### Criterio observable
En el caso preparado debe quedar una sola matrícula, un justificante recuperable y una incidencia asignada al grupo adecuado dentro del tiempo acordado. Registra tiempos y decisiones y realiza una revisión posterior con las personas participantes.
> Un simulacro de mesa puede mostrar que nadie sabe a quién escalar. Para acreditar el tiempo real de restauración hace falta ejecutar y medir la recuperación.

## Probar los propios datos
Cuando los **datos son el objeto** de la prueba, la pregunta es si representan correctamente la realidad o la fuente autorizada. Un programa que suma con exactitud registros duplicados puede producir un total incorrecto.
| Propiedad | Comprobación |
| Exactitud | Contrastar el valor con una referencia fiable. Una fecha posible puede no ser la fecha real. |
| Completitud | Verificar presencia de registros y campos obligatorios. |
| Unicidad | Buscar claves de negocio repetidas, aunque los identificadores técnicos sean distintos. |
| Integridad referencial | Localizar matrículas cuyo alumno o edición no existe. |
| Consistencia | Una matrícula anulada no puede computar como plaza activa si esa es la regla acordada. |
| Actualidad | Comprobar que la versión o fecha de actualización responde a la necesidad del servicio. |
### Calidad frente a forma
Que una fecha cumpla el formato previsto solo aporta validez sintáctica. Cruzarla con la apertura de la edición permite revisar coherencia. Compararla con la solicitud original sirve para examinar exactitud.
> La calidad de datos se estudia específicamente en ISO/IEC 25012 y su medición en 25024. Conviene distinguir las propiedades del dato de las propiedades del producto software que lo procesa.

## Conciliar una carga sin dejarse engañar
Se migran cuatro expedientes. La fuente contiene A por 20 euros, B por 30, C por 30 y D por 50. Al llegar se encuentran A por 20, B por 30, B por 30 y D por 50.
| Control | Resultado |
| Número de filas | Cuatro en cada lado. Parece correcto. |
| Suma global | 130 euros en ambos. Tampoco detecta el problema. |
| Recuento por clave | B aparece dos veces en destino. |
| Diferencia de identificadores | C falta en destino. |
| Comparación de campos | Además de detectar la ausencia, hay que cotejar valores, conversiones, unidades y relaciones. |
### Estrategia reproducible
Fija un instante de corte común. Documenta qué se excluye y cómo se transforma. Compara recuentos por grupo, dominios, claves, nulos, duplicados, importes y referencias. Contrasta los casos de excepción y el informe de rechazados.
Si el origen admite cambios después del corte, incorpora el tratamiento de esas diferencias. Repite una carga de prueba para comprobar que el reinicio previsto no duplica datos.
> La práctica del tema reproduce esta discrepancia. Una suma de control de archivos binarios sirve para detectar cambios de contenido cuando se esperaba identidad de bytes. Tras cambiar de formato hace falta comprobar equivalencia de significado.

## Informar de defectos y repetir
Una **incidencia de prueba** documenta una diferencia que requiere investigación. La **severidad** mide su impacto. La **prioridad** indica la urgencia de resolverla. Pueden diferir por calendario, alternativas provisionales y usuarios expuestos.
### Informe reproducible
| Dato | Ejemplo |
| Identificación | INC-8, versión 4.1, entorno de ensayo, canal web, requisito R-1 y caso P-05. |
| Estado y pasos | Edición abierta con cinco plazas. Solicitar cinco y confirmar. |
| Esperado y real | Esperada una reserva y saldo cero. Se obtiene aviso de cantidad inválida y quedan cinco. |
| Evidencia | Hora, traza del caso ficticio, mensaje y repetibilidad en tres intentos desde estado restaurado. |
### Dos objetivos después de corregir
**Confirmación** o repetición de prueba, ejecutar el caso fallido y otros necesarios para comprobar la corrección. **Regresión**, buscar consecuencias imprevistas en otras funciones o condiciones, por ejemplo comprobar que seis sigue rechazándose y que la anulación devuelve el saldo.
En Métrica 3, el mantenimiento especifica y ejecuta pruebas de regresión. La pregunta 53 de ingreso libre de 2022 obliga a reconocerlas como parte de ese trabajo. También se hace regresión durante el desarrollo.
> El mismo caso puede servir para confirmar hoy y formar parte de la regresión de mañana. Cambia la pregunta que se intenta responder.

## Interpretar el informe final
De 100 casos previstos, 80 se completan con veredicto. Pasan 72 y fallan 8. Otros 12 están bloqueados por el entorno y 8 aún no se han iniciado. El plan separa expresamente bloqueados de ejecutados con veredicto.
| Indicador | Cálculo |
| Progreso con veredicto | 80 / 100 = 80 %. |
| Éxito entre ejecutados | 72 / 80 = 90 %. |
| Éxito demostrado sobre el plan | 72 / 100 = 72 %. |
| Sin veredicto | (12 + 8) / 100 = 20 %. |
### Lo que no dicen esas cifras
Si el caso de la última plaza está bloqueado, hay riesgo crítico sin evaluar. Ocho casos fallidos podrían compartir un solo defecto. Un requisito enlazado a un caso que nunca se ejecutó tiene cobertura de diseño, pero carece de evidencia de ejecución.
Un informe de cierre identifica versión, alcance y cambios respecto al plan, resultados, criterios satisfechos o incumplidos, incidencias abiertas, riesgos residuales y recomendaciones. Se archivan datos reproducibles y lecciones para la siguiente campaña.
> Para decidir sobre la apertura, combina cobertura real de riesgos, gravedad de los fallos y capacidad de recuperación. El porcentaje de casos verdes por sí solo no autoriza la puesta en uso.

## Ponte a prueba
### 1 · Cantidades permitidas
Solo se admiten enteros de 1 a 5, ambos incluidos. ¿Qué conjunto cubre ambos lados inmediatos de los dos cortes? A. 1, 3 y 5. B. 0, 1, 5 y 6. C. −3, 3 y 9. D. 2 y 4.
### 2 · Una corrección reciente
Se arregla el rechazo del cinco. Se comprueba que la anulación sigue devolviendo las plazas. ¿Qué finalidad tiene esto último? A. Confirmación del límite. B. Inspección. C. Regresión. D. Estrés.
### 3 · El saldo cuadra
Una carga mantiene recuento e importe total. ¿Qué detecta una sustitución de un expediente por otro del mismo importe? A. Comparar claves y multiplicidades. B. Repetir la suma. C. Medir duración. D. Comprobar solo formato.
### 4 · Procedimiento de recuperación
¿Qué proporciona mejor evidencia del tiempo real necesario? A. Encuesta. B. Revisión de sintaxis. C. Ejercicio de mesa sin ejecución. D. Ensayo funcional cronometrado en condiciones representativas.
### Corrección razonada
**1 B.** Los cortes están entre 0 y 1 y entre 5 y 6. Tres representantes de particiones no cubren todos esos extremos.
**2 C.** Se busca un efecto colateral. Confirmar la corrección exigiría repetir la petición de cinco.
**3 A.** Los agregados pueden ocultar ausencias y duplicados que se compensan.
**4 D.** La discusión comprueba coordinación prevista. Para medir duración hace falta ejecutar.

## Repaso
### Clasifica por la pregunta
Error humano introduce un defecto. Al ejecutarlo puede observarse un fallo. Probar busca evidencia. Depurar localiza y corrige causas. Las pruebas reducen incertidumbre sin demostrar ausencia absoluta de defectos.
| Si te preguntan | Qué distinguir |
| Alcance | Componente, integración de componentes, sistema, integración de sistemas y aceptación. |
| Objetivo | Función, rendimiento, protección, recuperación o cambio. |
| Técnica | Caja negra por comportamiento, blanca por estructura y experiencia por conocimiento de fallos. |
| Ejecución | Estática revisa sin ejecutar el objeto. Dinámica lo ejecuta. |
### Documentos y decisiones
Plan para alcance, riesgos, recursos y calendario. Caso para estado, entradas, acciones y resultado esperado. Oráculo para decidir lo correcto. Registro para resultado real. Incidencia para investigar. Informe final para cobertura, pendientes y riesgo.
29119 distingue conceptos en la parte 1, procesos en 2, documentación en 3, técnicas en 4 y palabras clave en 5.
> Entrada permite empezar. Suspensión y reanudación gobiernan interrupciones. Salida dice cuándo la evidencia basta según el plan.

## Diseña una prueba que discrimine
### Cantidades de 1 a 5
Tres clases de enteros. Menores que 1, válidos y mayores que 5. Representantes −3, 3 y 9. Los dos cortes exigen 0, 1, 5 y 6 para comprobar cada lado inmediato. El defecto «menor que cinco» se descubre con cinco.
| Técnica | Pista |
| Tabla de decisión | Combinar reglas simultáneas. Tres condiciones binarias dan ocho combinaciones antes de eliminar imposibles y agrupar indiferentes. |
| Transiciones | El pasado afecta a la respuesta. Anular dos veces solo libera una vez. |
| Parejas | Cubrir pares de valores no garantiza probar cada triple. |
| Caja blanca | Cubrir sentencias no obliga a recorrer la salida falsa de una decisión sin alternativa explícita. |
| Exploración | Objetivo, tiempo, observaciones y reproducción de hallazgos. |
### Tras un cambio
Confirmar repite el caso defectuoso. Regresión busca daños laterales. Ambos objetivos pueden convivir en el mismo conjunto automatizado. Un sustituto responde en lugar del servicio llamado. Un conductor invoca al componente que se quiere probar.
> Severidad expresa impacto. Prioridad decide cuándo resolver.

## Cuatro objetos y tres denominadores
| Objeto | Evidencia |
| Software | Respuesta, persistencia, permisos, integración y comportamiento ante errores. |
| Hardware | Configuración concreta, patrón de diagnóstico, medición, repetición y aislamiento de variables. |
| Procedimiento | Responsables, permisos, orden, tiempos y escalado. El ejercicio de mesa discute. El funcional ejecuta. |
| Datos | Comparar claves, duplicados, ausencias, valores, reglas, vínculos y totales. Cuadrar sumas deja posibles errores. |
### Rendimiento
Carga para uso previsto, estrés para superar límites, pico para cambios bruscos, resistencia para permanencia y volumen para muchos datos.
### Las cuentas del cierre
De 100 previstos, 80 con veredicto y 72 correctos. Progreso de ejecución 80 %, éxito sobre ejecutados 90 %, éxito demostrado sobre el plan 72 %. Si el caso crítico no tiene veredicto, señala el riesgo antes de decidir.
### Datos para probar frente a datos probados
Para probar prepara un estado conocido, entradas normales, erróneas y extremas, y restablece los efectos. Para probar los propios datos contrasta lo obtenido con una referencia independiente.

## Fuentes
[BOE IX.4](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24839)
[INAP 2022](https://www.inap.es/documents/59312/2194953/Cuestionario_GSI-L_INAP.pdf/c7f32350-c713-c77a-e5c0-4e5cdda130e5)
[ISTQB](https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf)
[29119-1](https://www.iso.org/standard/81291.html)
[Parte 2](https://www.iso.org/standard/79428.html)
[Parte 3](https://www.iso.org/standard/79429.html)
[Parte 4](https://www.iso.org/standard/79430.html)
[Parte 5](https://www.iso.org/standard/87233.html)
[25012](https://www.iso.org/standard/35736.html)
[25024](https://www.iso.org/standard/35749.html)
[25010](https://www.iso.org/standard/78176.html)
[Pares](https://csrc.nist.gov/projects/automated-combinatorial-testing-for-software)
[Ejercicios](https://csrc.nist.gov/pubs/sp/800/84/final)
[Hardware](https://docs.redhat.com/en/documentation/red_hat_hardware_certification/2024/pdf/red_hat_hardware_certification_test_suite_user_guide/Red_Hat_Hardware_Certification-2024-Red_Hat_Hardware_Certification_Test_Suite_User_Guide-en-US.pdf)
[Memoria](https://www.memtest86.com/troubleshooting.htm)
[Carga](https://learn.microsoft.com/en-us/azure/well-architected/performance-efficiency/performance-test)
[Rendimiento](https://istqb.org/wp-content/uploads/2024/11/ISTQB-CT-PT_Syllabus_v1.0_2018.pdf)
[Calidad](https://administracionelectronica.gob.es/content/dam/pae/pae-home/documentos/documentacion/metodologias-y-guias/metricav3/METRICA_V3_Aseguramiento_de_la_Calidad.pdf)
[CSI](https://administracionelectronica.gob.es/content/dam/pae/pae-home/documentos/documentacion/metodologias-y-guias/metricav3/METRICA_V3_Construccion_del_Sistema_de_Informacion.pdf)
[MSI](https://administracionelectronica.gob.es/content/dam/pae/pae-home/documentos/documentacion/metodologias-y-guias/metricav3/METRICA_V3_Mantenimiento_de_Sistemas_de_Informacion.pdf)
[Práctica](https://github.com/alguina/tests-gsi/blob/main/docs/temario/III/III7.py)
