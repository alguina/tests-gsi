# III.6 · Construcción, despliegue y formación

## ¿Qué recibe una oficina cuando cambia el programa?
La oficina piloto necesita que cada matrícula genere un justificante descargable. En el portátil del programador funciona. En la oficina el documento sale sin el nuevo identificador, el personal busca el botón antiguo y soporte ignora qué versión está activa. Los tres problemas pueden tener causas diferentes.
**Construir** es convertir especificaciones y fuentes en componentes probados y productos que se puedan entregar. **Desplegar** es colocar una versión en un entorno y dejarla operativa. Para que la oficina la use también hacen falta instrucciones adecuadas y personas capaces de aplicarlas.
### Mapa del tema
| Pregunta | Recorrido |
| ¿Qué se necesita para construir? | Entornos, fuentes, versiones, dependencias, herramientas y generación de código. |
| ¿Cómo se comprueba lo que se entrega? | Compilación, empaquetado, integración y automatización. |
| ¿Cómo llega al usuario? | Entrega, despliegue, activación, control de versiones en servicio y prácticas de DevOps. |
| ¿Qué debe quedar por escrito? | Normas, información para usuarios, manual técnico y documentación como código. |
| ¿Cómo se aprende el cambio? | Necesidades, objetivos, métodos, materiales y evaluación según el perfil. |
> Mantén separadas tres evidencias. Una prueba demuestra que el justificante es correcto. El registro de despliegue identifica la versión. Una práctica de usuario comprueba que alguien sabe obtenerlo.

## De la fuente al servicio
El **código fuente** contiene instrucciones escritas en un lenguaje de programación. Para convertirlo en un servicio hacen falta también datos de configuración, reglas de construcción y a menudo bibliotecas externas. Una **biblioteca** ofrece funciones reutilizables, como producir un documento.
| Objeto | Cómo reconocerlo |
| Repositorio de fuentes | Conserva los cambios de código, pruebas, contratos, documentación y reglas de construcción. |
| Construcción o build | Proceso que prepara, transforma, comprueba y empaqueta. También se usa el término para identificar un resultado concreto. |
| Artefacto | Producto generado y conservado. Puede ser un paquete, una biblioteca, una imagen para ejecutar la aplicación o un informe. |
| Repositorio de artefactos | Guarda productos identificados por versión para distribuirlos y recuperarlos. |
| Instancia en ejecución | Una copia activa del programa, con configuración, recursos y estado de ejecución propios. |
### Regla de trazabilidad
Dada una incidencia, hay que recuperar qué artefacto se usó, a partir de qué revisión, con qué herramientas y configuración se construyó, qué comprobaciones superó, cuándo se desplegó y dónde.
> Una versión de código puede dar varios artefactos para plataformas distintas. El número de una versión comercial tampoco identifica por sí solo todos los componentes activos.

## Entornos y separación
Un **entorno** reúne máquinas o recursos virtuales, sistema operativo, herramientas, permisos, dependencias, servicios y datos para una finalidad.
| Entorno | Qué se hace en él |
| Desarrollo | Escribir, depurar y ensayar cambios locales. Facilita ver estados internos del programa. |
| Construcción | Crear salidas desde entradas controladas en un espacio limpio y repetible. |
| Integración y pruebas | Comprobar componentes juntos y condiciones normales y anómalas con datos adecuados. |
| Preproducción | Ensayar una entrega en condiciones representativas del servicio real, incluidas configuración e interfaces. |
| Producción | Prestar el servicio efectivo con accesos restringidos, observación y procedimientos de recuperación. |
Una organización puede separar además aceptación, formación o pruebas de rendimiento para evitar interferencias. Los nombres varían. Lo importante es la finalidad, el aislamiento y qué evidencia habilita el paso siguiente.
### El fallo que solo se ve al desplegar
El portátil tiene instalada una tipografía que la biblioteca de justificantes utiliza de forma implícita. El entorno de construcción carece de ella y sustituye los caracteres. Se declara la dependencia y se prueba el documento en un entorno limpio.
> Buscar semejanza con producción no autoriza a copiar datos personales de producción ni a compartir sus credenciales. Para formación sirven expedientes sintéticos con los mismos casos relevantes.

## Herramientas que intervienen
Un **entorno integrado de desarrollo**, IDE por Integrated Development Environment, reúne editor, navegación, ejecución y depuración. Puede invocar las mismas herramientas que el servidor. Para automatizar conviene que la secuencia se pueda ejecutar también sin abrir la interfaz gráfica.
| Herramienta | Decisión que resuelve |
| Control de versiones | Git identifica revisiones y ramas, permite comparar y reunir cambios. |
| Gestor de dependencias | Obtiene bibliotecas y resuelve versiones compatibles. Una dependencia transitiva llega a través de otra. |
| Herramienta de construcción | Calcula qué tareas ejecutar y en qué orden. Ejemplos, Make, Maven y Gradle. |
| Compilador y enlazador | Traducen fuentes y resuelven referencias entre módulos. |
| Analizador estático | Busca ciertas propiedades o defectos sin ejecutar el programa analizado. |
| Ejecutor de pruebas | Ejecuta casos y compara observaciones con resultados esperados. |
| Orquestador | Coordina trabajos automáticos, recursos, condiciones y resultados. |
### Una herramienta puede cumplir varios papeles
Maven gestiona dependencias y gobierna una construcción mediante fases y complementos. Un servidor de integración puede invocar Maven y guardar su informe. Saber qué producto aparece en cada paso ayuda más que memorizar marcas.

## Compilar, enlazar e interpretar
En una cadena clásica de C, una aplicación se construye a partir de varios archivos. Supón que un módulo llama a una función que dibuja el justificante y otro aporta su implementación.
| Etapa de construcción | Transformación |
| Preprocesamiento | Resuelve inclusiones de cabeceras, macros y condiciones de compilación. |
| Compilación | Analiza sintaxis, tipos y significado, puede optimizar y generar una representación equivalente de menor nivel. |
| Ensamblado | Transforma instrucciones del ensamblador en código objeto con información pendiente de resolución. |
| Enlace | Reúne módulos y bibliotecas, resuelve referencias y produce un ejecutable o una biblioteca. |
En el enlace estático se incorporan las partes necesarias al producto. En el dinámico interviene una biblioteca compartida que debe estar disponible y ser compatible al cargar o ejecutar.
### Localizar la causa
Un paréntesis sin cerrar suele fallar durante el análisis sintáctico. Una función declarada y usada sin definición aportada al enlazar puede producir un símbolo sin resolver. Si se enlazó con una biblioteca compartida y esta falta en destino, el fallo puede surgir al arrancar.
> Hay otras cadenas. Java puede compilar a instrucciones intermedias llamadas bytecode y una máquina virtual interpretarlas o compilarlas durante la ejecución. Compilar y ejecutar mediante un entorno de ejecución pueden coexistir.

## Generar código desde una descripción
Un **generador** transforma una especificación, un modelo o una plantilla en código u otros artefactos. Su entrada expresa decisiones comunes una vez. Por ejemplo, Protocol Buffers define la estructura de mensajes y su compilador genera clases o funciones para manipularlos en varios lenguajes.
### Ejemplo de dos aplicaciones
Secretaría emite un mensaje con referencia y fecha. El portal lo lee para mostrar el justificante. Si los dos equipos mantienen a mano estructuras distintas, uno podría escribir fecha como texto y otro esperar un número. Un contrato compartido y versionado reduce ese riesgo.
| Paso | Control necesario |
| Definir | Acordar significado, identificadores, tipos, opcionalidad y evolución compatible. |
| Generar | Fijar versión del generador, complementos, opciones y lugar de salida. |
| Integrar | Compilar el código obtenido con la biblioteca de ejecución compatible. |
| Verificar | Probar mensajes reales de ejemplo en ambos sentidos, también con la versión anterior todavía activa. |
### Dónde corregir
Si el error se repite en treinta clases generadas, corrige el modelo o la plantilla y vuelve a generar. Una modificación manual del resultado puede perderse. Usa puntos de extensión para la lógica propia.
> Que dos programas puedan leer un campo no demuestra que interpreten igual su contenido. Unidades, redondeo y zona horaria siguen siendo parte del contrato.

## Construcción completa e incremental
Una **construcción limpia** elimina resultados anteriores y parte de las entradas declaradas. La **incremental** reaprovecha trabajo válido y recalcula los productos afectados. Para acertar hay que declarar de qué depende cada salida.
### Pequeño grafo de trabajo
El contrato genera el módulo de mensajes. Este y el módulo de negocio producen el paquete. Las pruebas de integración consumen el paquete y una base temporal. Una guía de uso se publica a partir del manual y las capturas.
| Cambio | Qué habría que considerar |
| Solo cambia una captura | Regenerar la guía. Si la captura forma parte del paquete, rehacer también ese paquete. |
| Cambia el contrato | Generar mensajes, reconstruir dependientes y ejecutar pruebas de compatibilidad. |
| Cambia una opción del compilador | Invalidar salidas afectadas aunque ningún archivo de código cambie de fecha. |
La **caché** conserva resultados para ahorrar tiempo. Su clave debe identificar las entradas relevantes. El artefacto de entrega se conserva como resultado identificado aunque se elimine toda la caché.
> Si falla el proceso limpio y el incremental pasa, busca entradas olvidadas, productos antiguos y dependencias ocultas antes de dar por buena la entrega.

## Maven y Gradle sin confundir conceptos
En Apache Maven el **modelo de objeto de proyecto** o POM, de Project Object Model, se describe habitualmente en pom.xml. Incluye identidad del proyecto, dependencias y configuración. Un ciclo de vida tiene fases y los complementos aportan objetivos ejecutables.
| Fase del ciclo principal | Qué suele ocurrir |
| validate y compile | Validar la información del proyecto y compilar las fuentes principales. |
| test y package | Ejecutar pruebas unitarias configuradas y producir el paquete. |
| verify | Comprobar el resultado, incluidas verificaciones de integración vinculadas al ciclo. |
| install | Guardar el producto en el repositorio local para otros proyectos. |
| deploy | Publicar el artefacto en un repositorio remoto para compartirlo. |
Pedir una fase ejecuta las anteriores de ese ciclo. **mvn clean verify** solicita limpiar mediante otro ciclo y avanzar en el principal hasta verify. Qué se ejecuta exactamente depende del tipo de paquete y de las vinculaciones configuradas.
### Gradle
En Gradle se distinguen inicialización, configuración y ejecución. El proceso identifica proyectos, configura las tareas y ejecuta el grafo necesario para lo solicitado. Una tarea puede depender de otras.
> La fase deploy de Maven puede haber publicado el paquete sin que la oficina reciba tráfico de esa versión. El nombre de la operación cambia de significado según la herramienta.

## Reproducibilidad y procedencia
Una construcción **reproducible** permite obtener artefactos idénticos byte a byte a partir de las mismas fuentes, entorno e instrucciones definidos. Poder volver a ejecutar el proceso y conseguir un programa aparentemente equivalente es una meta menos exigente.
| Fuente de variación | Cómo tratarla |
| Dependencias resueltas cada día | Fijar versiones y, cuando proceda, el archivo de resolución con las transitivas y sus verificaciones. |
| Herramientas distintas | Identificar compilador, generador y entorno base. Registrar opciones y plataforma. |
| Fechas y rutas | Controlar marcas de tiempo incrustadas, rutas locales, configuración regional y orden de empaquetado. |
| Entrada externa variable | Declarar y controlar toda entrada que pueda modificar el resultado. |
Una **huella criptográfica** resume el contenido y permite compararlo con una referencia fiable. La **procedencia** informa del origen, materiales y proceso de construcción. Una firma verificable aporta evidencia sobre quién respalda un artefacto o su procedencia.
### Decisión ante dos archivos distintos
Misma revisión con dos huellas distintas obliga a examinar entradas y resultados. Puede haberse incrustado la fecha o haber cambiado una dependencia. Una coincidencia de huellas tampoco demuestra que el requisito funcional sea correcto.
> Conserva las evidencias del producto probado. Promover ese mismo producto evita introducir una nueva construcción entre pruebas y producción.

## Integración continua
La **integración continua**, CI por Continuous Integration, es la práctica de incorporar cambios pequeños con frecuencia a una línea compartida y obtener respuesta rápida mediante una construcción y verificaciones automáticas. Un servidor puede automatizar las comprobaciones sin que el equipo esté integrando con frecuencia.
### Qué ocurre al proponer un cambio
| Momento | Acción y evidencia |
| Preparar | Actualizar la copia de trabajo, introducir un cambio acotado y ejecutar comprobaciones locales. |
| Proponer | Una solicitud de incorporación, pull request, reúne diferencia, motivo, revisión y pruebas. |
| Verificar | Crear un entorno limpio, resolver dependencias, compilar y comprobar el conjunto relevante. |
| Integrar | Combinar con la línea común y confirmar que el resultado integrado sigue siendo válido. |
| Reaccionar | Si falla, identificar la causa, corregir pronto o retirar el cambio problemático y volver a comprobar. |
### Integración semántica
Dos cambios pueden combinarse sin conflicto textual. El primero cambia el formato de la referencia y el segundo sigue contando con la longitud anterior en otra función. La herramienta de versiones acepta ambos. Una prueba del justificante completo revela el fallo.
> Una rama aislada durante meses con pruebas verdes todos los días obtiene información sobre esa rama. Apenas informa de su compatibilidad con los cambios recientes de los demás.

## Leer una cadena automática
Un **pipeline** es una secuencia o grafo de trabajos automatizados con condiciones de paso. En GitHub Actions un evento puede activar un flujo de trabajo. Cada trabajo, job, se ejecuta en un agente o runner. Dentro hay pasos que invocan acciones reutilizables o comandos.
| Trabajo | Depende de | Duración |
| A. Preparar y compilar | Inicio | 4 min |
| B. Prueba unitaria | A | 3 min |
| C. Análisis estático | A | 2 min |
| D. Probar integración | B y C | 6 min |
| E. Publicar paquete aprobado | D | 1 min |
Con dos agentes compatibles, B y C se solapan. El tiempo sin esperas adicionales es 4 + máximo de 3 y 2 + 6 + 1 = **14 minutos**. Con un único agente y esa misma secuencia se tardan 16.
### Condición de calidad
Una **puerta de calidad** es una condición explícita para continuar. Si C detecta un incumplimiento bloqueante y D requiere que B y C tengan éxito, el paquete no se publica. Un informe generado sin efecto sobre la decisión solo aporta información.
> Una prueba inestable a veces pasa y a veces falla sin cambio relevante. Repetirla hasta obtener verde puede ocultar un defecto de concurrencia, datos compartidos o un entorno mal aislado.

## Integración, entrega y despliegue
Las mismas iniciales **CD** se usan para Continuous Delivery, entrega continua, y Continuous Deployment, despliegue continuo. La distinción práctica es quién toma la decisión final y qué evidencia deja.
| Práctica | Resultado esperado |
| Integración continua | Cambios frecuentes comprobados en una línea común. |
| Entrega continua | El software se mantiene en un estado que permite ponerlo en producción bajo demanda con un proceso fiable. Puede haber aprobación humana. |
| Despliegue continuo | Los cambios que satisfacen todas las condiciones avanzan automáticamente a producción sin una aprobación manual por cambio. |
Una **publicación funcional** o release hace que una capacidad esté disponible para su audiencia. Puede haber una versión instalada con la nueva descarga desactivada mediante un **indicador de funcionalidad** o feature flag. Activarlo para dos oficinas separa despliegue de exposición.
### Tres casos resueltos
El equipo compila a diario pero cada trimestre reconstruye a mano para poner en servicio. Solo hay evidencia de integración si además se combinan los cambios. Otro equipo puede desplegar cualquier revisión aprobada pulsando una autorización. Es entrega continua. Un tercero promueve automáticamente cada cambio apto. Es despliegue continuo.
> Automatizar tareas técnicas permite conservar una decisión humana de negocio. Un pipeline con aprobación previa a producción encaja con entrega continua.

## Preparar el despliegue
Un **paquete** agrupa lo necesario para distribuir una versión. Una **imagen de contenedor** sirve de plantilla para crear instancias aisladas con el programa y sus dependencias. El **contenedor** es una instancia de esa imagen. Sus datos persistentes requieren tratamiento específico.
### Separar construcción y ejecución
En una construcción por etapas se pueden usar compiladores y herramientas de prueba en una primera imagen y copiar al producto final solo las salidas y bibliotecas necesarias. La imagen en producción puede prescindir de las herramientas usadas para construirla.
| Elemento | Decisión |
| Versión | Identificar la imagen o paquete exacto y el repositorio de procedencia. Una etiqueta reutilizable puede apuntar a otro contenido mañana. |
| Configuración | Inyectar valores del entorno al ejecutar. Gestionar los secretos con mecanismos de acceso restringido. |
| Estado | Acordar migración de datos, persistencia, compatibilidad y recuperación. |
| Salud | Distinguir proceso arrancado, disponibilidad para recibir tráfico y capacidad real de completar el trámite. |
> Publicar una imagen en el registro solo la deja disponible. Todavía hace falta que el entorno de destino seleccione esa imagen, cree instancias sanas, las conecte a los servicios correctos y encamine tráfico.

## Cuatro maneras de sustituir la versión
| Estrategia | Funcionamiento y coste |
| Reemplazo completo | Se retira la versión anterior y se arranca la nueva. Sencillo si se acepta la interrupción. |
| Gradual o rolling | Se sustituyen grupos de instancias. Durante un tiempo conviven versiones y hay que garantizar capacidad y compatibilidad. |
| Azul y verde | Se prepara un segundo entorno, se valida y se cambia el tráfico hacia él. Permite volver a encaminarlo si el entorno anterior sigue siendo compatible. |
| Canario | Se dirige primero una fracción limitada de uso real a la versión candidata. Se compara con la estable y se amplía o detiene según resultados. |
### Caso para calcular
Se envían 1.000 solicitudes al canario y 9.000 a la versión anterior. Hay diez errores en el primero y dieciocho en la segunda. La candidata presenta 10 / 1.000 = 1 % y la estable 18 / 9.000 = 0,2 %. Hay menos errores absolutos en la candidata, pero su tasa es cinco veces mayor.
Si el plan exige detener al superar 0,5 % en la muestra mínima acordada de mil solicitudes, se detiene. Se comprueba también que operaciones y perfiles sean comparables.
> Una versión gradual describe cómo se reemplazan instancias. Un canario limita exposición para aprender antes de continuar. Se pueden usar ambas ideas en un mismo despliegue.

## Cambiar datos y poder volver
La nueva versión escribe una referencia separada en serie y número. La antigua solo lee la columna referencia. Si se elimina esa columna al desplegar el primer servidor nuevo, los antiguos dejan de entender los registros.
### Ampliar, migrar y retirar
| Etapa | Cambio compatible |
| Ampliar | Añadir las nuevas columnas y preparar software que tolere ambos formatos. Acordar qué dato prevalece y cómo mantener coherencia. |
| Migrar | Completar datos anteriores, adaptar lectores y escritores, detectar diferencias y validar resultados. Mientras haya versiones antiguas, conservar su contrato. |
| Retirar | Cuando ya no haya consumidores del formato antiguo y termine la ventana de retorno, retirar dependencias y estructuras obsoletas de manera controlada. |
La **reversión**, rollback, devuelve un componente o entorno a un estado anterior conocido. El **avance correctivo** consiste en distribuir otra versión que corrige el fallo. La decisión depende de qué cambios son reversibles, cuántas operaciones se han hecho y qué impacto tiene la espera.
### Ejemplo de decisión
Tras diez matrículas reales, restaurar la copia previa descartaría diez operaciones. Si los datos siguen siendo compatibles, se puede retirar la versión problemática y conservar las operaciones. Si no, hay que aplicar el procedimiento de recuperación y conciliación acordado.
> Volver a una imagen anterior no deshace correos enviados, pagos ni escrituras de un servicio externo.

## Qué añade DevOps
**DevOps** une desarrollo, Development, y operaciones, Operations. Busca que quienes cambian el servicio y quienes lo mantienen compartan objetivos, responsabilidad y aprendizaje durante el ciclo completo.
| Práctica | Problema que resuelve |
| Cambios pequeños y revisables | Facilitan aislar qué cambió y reducen el tamaño de la corrección. |
| Infraestructura como código | Describe recursos y configuración mediante archivos versionados y revisables. Reduce diferencias entre entornos. |
| Automatización de pruebas y entrega | Aplica controles repetibles y deja evidencia de la revisión que se ha comprobado. |
| Observación en servicio | Permite detectar deterioros y relacionarlos con el cambio desplegado. |
| Revisión posterior de incidentes | Reconstruye decisiones y barreras fallidas para mejorar el proceso. |
### De síntoma a causa
Una **métrica** muestra que aumentó el tiempo de descarga. Un **registro** describe errores concretos e instantes. Una **traza distribuida** permite seguir una petición a través de varios componentes y localizar en cuál espera. Ninguna señal aislada prueba por sí sola el motivo.
Se habla de **DevSecOps** cuando se hace explícita la integración de seguridad en ese trabajo compartido desde el diseño, la selección de dependencias y la comprobación de permisos hasta la operación.
> Compartir responsabilidad es compatible con separar permisos y exigir que quien autoriza un cambio sea distinto de quien lo propone.

## Declarar el estado y reconciliarlo
Un sistema **declarativo** expresa el resultado deseado. Un controlador compara esa declaración con la realidad y actúa para reducir la diferencia. En Kubernetes, una plataforma de orquestación de contenedores, un recurso Deployment puede declarar la imagen y el número de réplicas mantenidas.
En **GitOps** el estado deseado se registra de forma declarativa, versionada y con historial. Agentes lo obtienen automáticamente y reconcilian continuamente lo observado con lo esperado.
### La versión vuelve a cambiar sola
Una operadora reemplaza a mano la imagen 4 por la 3 durante una incidencia. El repositorio todavía declara la 4. Con reconciliación automática activa, el controlador puede restaurar la 4. El plan de emergencia debe contemplar la fuente del estado deseado y dejar constancia del cambio de retorno.
### Contraste con la pregunta 32 del proyecto
**Flux** separa controladores de fuentes, aplicación de configuraciones y otros componentes. Dispone de integraciones visuales de su ecosistema. **Argo CD** ofrece interfaz web e incluye un servidor de acceso, un servidor de repositorios y un controlador de aplicaciones.
> Ambos pueden obtener el estado deseado y reconciliarlo. La opción del cuestionario que distingue controladores de Flux y panel de Argo CD acierta en esos rasgos. Calificar la arquitectura de Argo CD como un único bloque contradice su documentación.

## La construcción en Métrica 3
La metodología española llama **Construcción del Sistema de Información**, CSI, al proceso que convierte especificaciones de diseño en productos construidos y probados. Sus nueve actividades ayudan a situar documentos y participantes en el examen.
| Actividad | Trabajo y resultado |
| CSI 1 y 2 | Preparar el entorno de generación y construcción. Generar el código de componentes y procedimientos. |
| CSI 3, 4 y 5 | Ejecutar pruebas unitarias, de integración y del sistema, con resultados y evaluaciones. |
| CSI 6 | Elaborar manuales de usuario. |
| CSI 7 | Definir la formación de usuarios finales, incluidos materiales y entornos. |
| CSI 8 | Construir componentes y procedimientos de migración y carga inicial de datos y comprobarlos. |
| CSI 9 | Presentar y aprobar el sistema construido. |
### Preguntas 50 y 52 de ingreso libre de 2022
En la 50, identifica quién figura como participante. En CSI 1 intervienen administradores de bases de datos, en CSI 2 programadores y en CSI 7 el equipo de formación. Los usuarios finales son destinatarios de esa formación. De las cuatro opciones, son quienes no aparecen como perfil participante en ese proceso.
La 52 se resuelve recorriendo los productos de planificación, análisis, diseño, construcción, implantación y mantenimiento. Hay documentación a lo largo del ciclo aunque los manuales tengan una actividad concreta.
> Aprobar el producto construido no sustituye la implantación y aceptación del sistema, que tiene su propio proceso.

## Cómo elegir un estándar de documentación
La documentación informa, guía acciones y deja constancia de decisiones o resultados. El destinatario y la tarea determinan qué debe contener y cómo comprobarla. Una referencia normativa puede fijar qué información hace falta sin imponer un único tipo de archivo.
### Referencias internacionales
Las siglas conjuntas ISO, IEC e IEEE identifican a la Organización Internacional de Normalización, la Comisión Electrotécnica Internacional y el Instituto de Ingenieros Eléctricos y Electrónicos.
| Referencia | Pregunta a la que responde |
| 15289 de 2019 | ¿Qué contenido corresponde a los elementos de información del ciclo de vida de sistemas y software? |
| 26514 de 2022 | ¿Cómo diseñar y desarrollar la información que necesitan los usuarios? |
| 26513 de 2026 | ¿Cómo probar y revisar la información para usuarios? |
| 26515 de 2018 | ¿Cómo desarrollar información de usuario en un entorno ágil? |
### Elegir por la finalidad
Si el problema es que el manual se publica tarde en cada iteración, consulta la guía para trabajo ágil. Si el usuario sigue fielmente las instrucciones y no llega al resultado, interesa revisar y probar la información. Para el contenido de un plan de ciclo de vida, parte de 15289.
> Distingue la referencia, su edición y lo que se exige en el encargo. Una plantilla no acredita por sí sola que la información sirva al lector.

## Un manual de usuario que resuelve una tarea
Un **manual de usuario** debe permitir completar una actividad y recuperarse de errores previsibles. Organiza el acceso por tareas y usa los nombres reales de las acciones. Indica producto, versión, perfil, permisos previos y resultado observable.
### Ejemplo para la oficina · Obtener un justificante
**Antes de empezar.** Se necesita el perfil de tramitación de la sede correspondiente y una matrícula confirmada. Ten a mano la referencia que aparece en el resguardo de alta.
**1.** Abre Matrículas y localiza la referencia. Comprueba que coinciden curso y edición antes de continuar.
**2.** Abre la matrícula. Si el estado es Confirmada, elige Descargar justificante. Espera al aviso de descarga.
**3.** Abre el documento y comprueba la referencia y la fecha. Guárdalo solo en el destino autorizado.
| Si ocurre esto | Qué hacer |
| Sigue en borrador | Comprobar si se concluyó el alta. No crear otra matrícula para obtener el documento. |
| Figura confirmada y falla la descarga | Consultar de nuevo la misma referencia. Si persiste el error, comunicar hora y código de incidencia por el canal previsto. |
### Prueba del manual
Entrega el texto y un caso ficticio a una persona del perfil previsto. Observa si lo consigue sin explicaciones de quien lo escribió. Una captura puede orientar, pero el procedimiento debe seguir siendo comprensible sin depender del color o de la imagen.

## Manual técnico y procedimiento operativo
El **manual técnico** explica componentes, dependencias, interfaces, configuración, decisiones y límites. La guía de instalación se centra en preparar una versión. El manual de operación indica cómo mantener y recuperar el servicio. Un procedimiento operativo acota una intervención concreta.
### Ejemplo de ficha para soporte
| Sección | Contenido en la versión del justificante |
| Alcance y responsable | Servicio de documentos, versión afectada, entornos autorizados, equipo de guardia y contacto de escalado. |
| Prerrequisitos | Acceso de lectura a estado y registros, identificador de versión y expediente de prueba. Referencia segura para obtener permisos. |
| Diagnóstico | Verificar versión activa, estado del servicio y dependencias. Consultar el error por identificador técnico y hora. |
| Acción y parada | Seguir la alternativa aprobada según el síntoma. Detenerse ante datos incoherentes, versión imprevista o falta de permisos. |
| Comprobación y registro | Descargar un documento ficticio, cotejar campos y anotar evidencia, acciones, resultado y hora. |
### Qué espera desarrollo
Para mantener el módulo hacen falta además la especificación del contrato, cómo regenerar el componente, cómo construir y probar, qué decisiones se tomaron y qué compatibilidad se debe conservar.
> El operador necesita instrucciones controladas ante un síntoma. La oficina necesita completar el trámite. El mismo error requiere explicaciones diferentes en cada manual.

## Documentación como código
En **Docs as Code**, documentación como código, los archivos fuente de la ayuda siguen una disciplina semejante a la del software. Se versionan, se propone una modificación, se revisa el cambio, se genera la salida y se publica la versión que corresponda.
### Caso de la pregunta 57 del proyecto
La descarga se mueve desde el menú principal a la ficha de matrícula. Una práctica coherente es cambiar junto con el código las instrucciones afectadas, revisar ambas partes y generar la guía en el flujo automático. Mantener una copia manual al final del trimestre puede dejar varias versiones en servicio sin su ayuda correcta.
| Control | Qué detecta y qué deja pendiente |
| Generador | Comprueba que la guía se puede producir. Un texto falso también puede compilar. |
| Comprobador de enlaces | Señala destinos rotos. Un destino accesible puede llevar a una versión equivocada. |
| Ejemplos ejecutables | Comprueban que los ejemplos siguen funcionando bajo las condiciones ensayadas. |
| Revisión de especialistas y usuarios | Detecta pasos omitidos, jerga, riesgos, accesibilidad y errores de significado. |
### Mantener más de una versión
Marca para qué versión sirve cada página. Conserva la guía anterior mientras haya oficinas que la necesiten. Coordina retirada y enlaces cuando la versión se deje de utilizar.
> La documentación automática de interfaces ayuda a describir parámetros y estructuras. Para elegir qué operación conviene y cómo recuperarse de un error hace falta contexto.

## Planificar la formación por perfiles
Una **necesidad formativa** es la distancia entre lo que una persona debe saber hacer y lo que ya sabe hacer. Antes de programar un curso comprueba si el obstáculo es de conocimientos, permisos, rendimiento del sistema o diseño de la interfaz.
### Del diagnóstico a un objetivo observable
| Perfil | Conducta final y condición de éxito |
| Personal tramitador | Descargar el justificante correcto sin ayuda en tres casos diferentes y detectar un borrador sin duplicar la matrícula. |
| Soporte inicial | Clasificar cuatro incidencias ficticias y escalar las que superen su autoridad con los datos técnicos requeridos. |
| Equipo técnico | Desplegar en ensayo la versión aprobada, verificarla y ejecutar un retorno controlado conservando las operaciones válidas. |
El plan especifica destinatarios, conocimientos previos, secuencia, formadores, grupos, calendario, recursos, canales de apoyo, pruebas y seguimiento. Se reserva una versión del producto y se prepara un entorno que pueda reiniciarse de forma segura.
### En Métrica 3
En construcción se define la formación de usuarios finales. En **Implantación y Aceptación del Sistema**, IAS, la actividad 2 prepara y forma al equipo de implantación, prepara la formación a usuarios finales y realiza su seguimiento.
> Una sesión de navegación básica no acredita que el equipo técnico sea capaz de efectuar la recuperación. El objetivo debe indicar qué hará cada perfil, en qué condiciones y qué resultado contará como válido.

## Elegir método y materiales
| Método | Para qué sirve y con qué material |
| Demostración guiada | Presentar una tarea completa explicando las decisiones. Guion, pantalla de ensayo y ejemplo resuelto. |
| Práctica tutelada | Repetir con variaciones y recibir corrección inmediata. Cuaderno de casos y datos reiniciables. |
| Simulación | Entrenar situaciones poco frecuentes sin afectar al servicio. Guion de incidencia, roles y hoja de observación. |
| Autoformación | Aprender a ritmo propio. Guía por tareas, vídeo subtitulado con transcripción, ejercicios con retroalimentación. |
| Formación de formadores | Escalar una implantación por sedes. Material común versionado y ensayo de enseñanza con criterios compartidos. |
### Dos itinerarios
La oficina observa una descarga y practica después sin ayuda con un registro confirmado, uno en borrador y uno que produce un error. Se lleva una ficha breve para usar en el puesto.
El equipo técnico trabaja en un entorno de ensayo con versiones conocidas, instrucciones de operación y una incidencia preparada. Debe reconocer cuándo detenerse y demostrar que recupera el servicio.
> La modalidad presencial o a distancia decide el canal. La actividad puede seguir siendo una demostración, un taller o una simulación. Comprueba accesibilidad, compatibilidad del material y soporte durante los turnos reales.

## Comprobar que la formación sirve
Hay que separar satisfacción, aprendizaje, aplicación en el puesto y efecto en el servicio. Cada pregunta necesita un tipo de evidencia y un momento de medida.
| Pregunta | Evidencia |
| ¿El curso pareció útil? | Encuesta de satisfacción y comentarios abiertos. |
| ¿Saben hacerlo? | Resolución sin ayuda de casos equivalentes antes y después, con una pauta de corrección. |
| ¿Lo aplican? | Observación posterior en el puesto o revisión de una muestra anonimizada de incidencias. |
| ¿Mejora la oficina? | Porcentaje de duplicados o errores por volumen tramitado y periodo comparable. |
### Ejemplo resuelto
Antes del taller, 12 de 20 personas descargan bien el justificante sin apoyo. Después lo hacen 18 de 20 ante casos equivalentes. El porcentaje pasa de 60 % a 90 %, una mejora de **30 puntos porcentuales** y del 50 % relativo respecto del valor inicial.
Un mes después, las incidencias pasan de 12 en 400 operaciones a 10 en 500. La tasa baja del 3 % al 2 %. Antes de atribuirlo al curso, comprueba si también cambiaron la aplicación o la dificultad de las operaciones.
> Si la prueba final falla por permisos caducados, arregla el entorno antes de concluir que faltó aprendizaje. Documenta qué se observó y qué queda por comprobar.

## Ponte a prueba
### 1 · El archivo que reaparece
Se corrige manualmente una clase generada y al reconstruir vuelve el error. ¿Dónde actuar? A. En el modelo o plantilla y sus pruebas. B. Solo en el paquete final. C. En la copia de producción. D. En el calendario.
### 2 · Una aprobación pendiente
Todo cambio apto queda listo para producción. Solo falta la autorización de negocio por cambio. ¿Qué describe mejor el proceso? A. Sin automatización. B. Despliegue continuo. C. Entrega continua. D. Integración exclusivamente manual.
### 3 · El manual
¿Qué actividad de Métrica 3 elabora manuales de usuario? A. CSI 3. B. CSI 6. C. CSI 7. D. IAS 2.
### 4 · La formación
Se quiere saber si, pasado un mes, soporte escala correctamente los errores. ¿Qué evidencia responde mejor? A. Asistencia. B. Satisfacción. C. Cuestionario al salir. D. Muestra de actuaciones en el puesto e indicadores de escalado.
### Corrección razonada
**1 A.** El producto se regenera. El cambio debe hacerse en la entrada controlada o en una extensión prevista.
**2 C.** Se mantiene la capacidad de publicar bajo demanda. La decisión final sigue siendo humana.
**3 B.** CSI 6 elabora manuales, CSI 7 define la formación e IAS 2 la prepara y sigue durante la implantación.
**4 D.** La transferencia al puesto exige observar el comportamiento posterior en las condiciones de uso.

## Repaso
### Del código a la versión que se entrega
| Pista | Qué identifica |
| Falla una inclusión | Preprocesamiento. |
| Error de sintaxis | Compilación. |
| Falta la definición de un símbolo usado | Enlace si se esperaba resolverlo al reunir módulos. |
| Se pierde un arreglo de código generado | Corregir plantilla o contrato y regenerar. |
| Mismo proyecto, salida distinta | Revisar versiones, fechas, plataforma, entradas ocultas y orden de empaquetado. |
Un repositorio de fuentes identifica cambios. Una caché ahorra trabajo. Un repositorio de artefactos distribuye resultados. Para promover una entrega reutiliza el paquete probado e identifica la configuración de destino.
### Maven y Gradle
En Maven validar, compilar, probar, empaquetar, verificar, instalar en local y publicar en remoto son hitos del ciclo principal. Clean pertenece a otro ciclo. Deploy publica un artefacto en un repositorio remoto. Gradle inicializa, configura y ejecuta tareas con dependencias.
### Métrica 3
En construcción, CSI 1 prepara entorno, 2 genera, 3 prueba unidades, 4 integración, 5 sistema, 6 manuales, 7 formación prevista, 8 migración y carga, 9 aprobación. En implantación, IAS 2 prepara y sigue la formación.

## El paso a producción
### Tres decisiones
Integración continua, unir cambios frecuentes y verificarlos. Entrega continua, poder promover el resultado bajo demanda aunque se autorice a mano. Despliegue continuo, los cambios que pasan los controles llegan a producción automáticamente. Activar una función puede ser una decisión posterior.
| Estrategia | Palabra que la distingue |
| Reemplazo | Retirar la anterior antes de arrancar la nueva. |
| Gradual | Sustituir réplicas por grupos. |
| Azul y verde | Preparar otro entorno y conmutar tráfico. |
| Canario | Exponer una fracción y medir antes de ampliar. |
### Juicio rápido
Diez errores por mil son 1 %. Dieciocho por nueve mil son 0,2 %. El primer grupo falla cinco veces más en proporción. Mira el denominador antes de decidir.
### Operación
DevOps comparte responsabilidad entre desarrollo y operación. Métricas para medir, registros para reconstruir hechos y trazas para seguir una petición. GitOps compara continuamente estado declarado y estado observado.
> Para cambiar un formato, amplía primero, migra después y retira lo antiguo cuando deje de necesitarse. Volver de versión no recupera por sí solo los datos.

## Manuales y aprendizaje
| Referencia | Recuerdo |
| 15289 | Contenido documental del ciclo de vida. |
| 26514 | Diseño y desarrollo de información para usuarios. |
| 26513 | Pruebas y revisión de esa información. |
| 26515 | Información para usuarios en agilidad. |
### Según quién lo lee
Usuario, objetivo, requisitos previos, pasos, resultado y recuperación. Técnico, arquitectura, contratos, dependencias, configuración y mantenimiento. Operación, síntoma, diagnóstico, acción autorizada, criterio de parada, verificación y escalado.
Documentación como código, versionar con el cambio, revisar entre pares, generar y comprobar automáticamente y validar las instrucciones con personas.
### Según qué se quiere medir
Una demostración enseña el procedimiento. La práctica exige repetirlo. La simulación añade incidentes en un entorno seguro. La formación de formadores extiende el cambio a otras sedes.
Satisfacción se pregunta. Aprendizaje se demuestra con tareas comparables. Transferencia se observa después en el puesto. Resultado del servicio se mide con indicadores por volumen.
> Pasar de 60 % a 90 % son 30 puntos porcentuales y un 50 % de aumento relativo. La asistencia no demuestra que alguien pueda completar la tarea.

## Fuentes
[BOE IX.4](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24839)
[INAP 2022](https://www.inap.es/documents/59312/2194953/Cuestionario_GSI-L_INAP.pdf/c7f32350-c713-c77a-e5c0-4e5cdda130e5)
[CSI](https://administracionelectronica.gob.es/content/dam/pae/pae-home/documentos/documentacion/metodologias-y-guias/metricav3/METRICA_V3_Construccion_del_Sistema_de_Informacion.pdf)
[IAS](https://administracionelectronica.gob.es/content/dam/pae/pae-home/documentos/documentacion/metodologias-y-guias/metricav3/METRICA_V3_Implantacion_y_Aceptacion_del_Sistema.pdf)
[GCC](https://gcc.gnu.org/onlinedocs/gcc/Overall-Options.html)
[Protobuf](https://protobuf.dev/getting-started/pythontutorial/)
[Maven](https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html)
[Gradle](https://docs.gradle.org/current/userguide/build_lifecycle.html)
[Build](https://reproducible-builds.org/docs/definition/)
[SLSA](https://slsa.dev/spec/v1.1/provenance)
[GitHub](https://docs.github.com/en/actions/get-started/continuous-integration)
[CI](https://dora.dev/capabilities/continuous-integration/)
[CD](https://dora.dev/capabilities/continuous-delivery/)
[Entornos](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments)
[Docker](https://docs.docker.com/build/building/multi-stage/)
[Estrategias](https://docs.aws.amazon.com/whitepapers/latest/introduction-devops-aws/deployment-strategies.html)
[DevOps](https://learn.microsoft.com/en-us/devops/what-is-devops)
[GitOps](https://opengitops.dev/)
[Argo CD](https://argo-cd.readthedocs.io/en/stable/operator-manual/architecture/)
[Flux](https://fluxcd.io/flux/components/)
[Paneles](https://fluxcd.io/ecosystem/)
[15289](https://www.iso.org/standard/74909.html)
[26513](https://www.iso.org/standard/89070.html)
[26514](https://www.iso.org/standard/77451.html)
[26515](https://www.iso.org/standard/70880.html)
[Docs](https://www.writethedocs.org/guide/docs-as-code/)
[10015](https://www.iso.org/standard/10015)
[Evaluación](https://www.cdc.gov/training-development/php/about/evaluate-training-measuring-effectiveness.html)
