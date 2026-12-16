# II.7 · Contenedores y microservicios

## Qué cambia al cerrar una convocatoria
El último día de una convocatoria, un portal recibe diez veces más solicitudes de lo habitual. Las personas necesitan un justificante de registro al presentar su solicitud. Además se les envía por correo un aviso de cortesía. Los avisos se retrasan, el portal responde cada vez peor y hay que corregir una errata en el texto del correo.
Si todo se ejecuta y se publica junto, cambiar el texto puede exigir desplegar también el registro. Si el correo tarda y el portal espera su respuesta, cada envío ocupa recursos que otras personas necesitan. Son dos problemas distintos que vamos a resolver paso a paso.
### Mapa de decisiones
| Pregunta | Concepto que la resuelve |
| ¿Qué puede cambiar y crecer por separado? | Límites de un microservicio, responsabilidad sobre los datos y comunicación entre servicios. |
| ¿Qué se entrega para ejecutar la aplicación? | Imagen, registro, contenedor, red y almacenamiento. |
| ¿Quién mantiene varias copias en funcionamiento? | Orquestador, clúster, unidades de trabajo y servicios de red. |
| ¿Cómo entra una versión nueva sin interrumpir el registro? | Integración y entrega continuas, estrategias de despliegue y comprobaciones de salud. |
| ¿Qué observa el equipo y cuándo aumenta la capacidad? | Métricas, registros, trazas, objetivos, escalado y límites. |
> En este ejemplo el justificante pertenece al registro. El correo es complementario. Esta decisión del caso permite aplazar el aviso sin aplazar la confirmación de la solicitud.

## Separar por capacidades
Un **monolito** se entrega como una unidad. Puede estar bien organizado en módulos, tener varias copias en funcionamiento y usar una sola transacción para confirmar cambios relacionados. Es una opción razonable cuando un equipo pequeño realiza cambios coordinados.
Un **microservicio** implementa una capacidad delimitada, ofrece un contrato a otros componentes y puede desplegarse de manera independiente. El tamaño en líneas de código ayuda poco a identificarlo. Interesa saber qué decisión toma y qué puede cambiar sin forzar al resto a cambiar a la vez.
### Dos propuestas para el portal
| División | Consecuencia |
| Pantallas, reglas y tablas | Separa responsabilidades técnicas. Añadir un tipo de aviso puede exigir cambiar las tres piezas a la vez. Corresponde a una división por capas. |
| Registro y avisos | Registro adjudica el número y conserva el justificante. Avisos elige el mensaje y registra su entrega. Una plantilla nueva puede cambiar solo Avisos. |
La segunda opción permite ampliar Avisos por separado. Su coste incluye comunicaciones de red, versiones de los contratos, más procesos que vigilar y fallos que pueden afectar a una sola parte de la operación.
### Prueba de independencia
Si cada cambio en Avisos exige compilar Registro e instalar ambos en el mismo minuto, el despliegue sigue acoplado. Si Avisos depende de leer tablas internas de Registro, modificar una columna también puede romperlo.
> Un contenedor es una forma de ejecutar software. Un monolito cabe en un contenedor. Un microservicio puede ejecutarse directamente en una máquina virtual. Son decisiones independientes.

## Contratos, datos y comunicación
Un **contrato** describe lo que un servicio acepta, devuelve o publica y qué significan los resultados. Una interfaz de programación de aplicaciones, API por Application Programming Interface, puede permitir consultar un justificante. Un evento comunica algo ya ocurrido, por ejemplo SolicitudRegistrada.
### Elegir según cuándo se necesita la respuesta
| Interacción | Ejemplo | Precio |
| Síncrona | La pantalla solicita el justificante y espera el resultado. Puede utilizar el protocolo de transferencia de hipertexto, HTTP. | El tiempo de espera del cliente depende del servicio invocado. Una cadena larga acumula demoras. |
| Asíncrona | Registro publica un evento. Un intermediario lo guarda en una cola hasta que Avisos pueda procesarlo. | Hay que seguir el retraso, los posibles duplicados y los errores de procesamiento. |
Cada servicio controla las modificaciones de los datos que le corresponden. Esto se puede conseguir con bases independientes o con separación lógica y permisos en un mismo gestor. El consumidor usa contratos estables para evitar depender de detalles internos.
### Qué verá el usuario
A las 10.00 se confirma la solicitud. A las 10.02 se envía el correo. Durante esos dos minutos conviven «registrada» y «aviso pendiente». La diferencia es válida en el proceso descrito. Si una copia de lectura de Avisos refleja finalmente la actualización al cesar los cambios, hablamos de **consistencia eventual**.
> La disponibilidad de Registro no tiene por qué depender de que el correo responda al instante. Sí depende de guardar de forma fiable la obligación de enviar el aviso.

## Caso resuelto · el evento que podía perderse
Registro guarda la solicitud y, justo antes de enviarla al intermediario, se detiene. La solicitud existe y Avisos nunca la conocerá. Invertir el orden tampoco resuelve el fallo. Se podría emitir un aviso de una solicitud que al final no llega a confirmarse.
### Una bandeja de salida transaccional
**1.** Guardar la solicitud, su justificante y una fila «evento 91 pendiente de envío» en la misma transacción local. Una transacción confirma los cambios en conjunto o los descarta en conjunto.
**2.** Otro proceso lee la bandeja de salida, publica el evento y anota su envío. Si se detiene antes de publicar, la fila pendiente permite reanudar el trabajo.
**3.** Si publica y se detiene antes de anotar el envío, puede volver a publicar. El consumidor identifica el evento 91 y evita volver a crear la tarea interna si ya se creó. La comprobación y el alta de esa tarea se hacen en una misma transacción.
### Qué queda por asegurar
Para que tampoco se duplique un correo externo tras perderse la respuesta del proveedor, este debe admitir, por ejemplo, una clave de idempotencia. Una operación idempotente conserva el efecto pretendido al repetirla. Si el proveedor carece de esa garantía, habrá que prever conciliación y posibles duplicados.
Una **saga** coordina una secuencia de transacciones locales de servicios distintos. Si se confirma el bloqueo de una plaza y falla un pago, una operación de compensación puede liberar la plaza.
> La bandeja de salida resuelve la coordinación entre cambio local y publicación. La saga coordina un proceso de negocio distribuido. Pueden utilizarse juntas.

## La entrada y las comunicaciones internas
El portal necesita exponer una dirección conocida a los ciudadanos aunque cambien las copias de Registro. También necesita que sus servicios internos puedan encontrarse, aplicar límites y comunicar fallos.
| Pieza | Pregunta a la que responde |
| Puerta de enlace de API, o API gateway | ¿Cómo entra una petición de un cliente? Puede autenticar, limitar la frecuencia, elegir un servicio según la ruta y reunir respuestas. |
| Descubrimiento | ¿Dónde están ahora las instancias disponibles de Registro? Una instancia es una copia concreta en funcionamiento. Un nombre estable permite encontrar destinos que cambian. |
| Balanceo | ¿A cuál de las copias disponibles se envía una petición? Permite repartir el trabajo. No aumenta por sí solo el número de copias. |
| Malla de servicios, o service mesh | ¿Cómo aplicar políticas comunes de comunicación entre servicios? Soluciones como Istio permiten gestionar tráfico, identidad y observación sin repetir toda la lógica en cada aplicación. |
### Cuando el servicio vecino tarda
Una espera máxima libera al cliente cuando se agota el plazo. Un reintento limitado y espaciado puede superar un fallo temporal. Si el fallo persiste, un **disyuntor** o circuit breaker deja de llamar durante un tiempo y después admite pruebas de recuperación. Para proteger el registro también se pueden reservar grupos separados de recursos para trabajos de distinta prioridad.
> Tres capas que hacen hasta tres intentos cada una pueden generar hasta 3 × 3 × 3 = 27 llamadas al último servicio por una sola solicitud. Concentrar los reintentos y fijar un plazo total limita la carga añadida.

## Qué aísla un contenedor
Una aplicación en marcha es uno o más procesos. Necesita bibliotecas, acceso a archivos y recursos del equipo. Un **contenedor** ofrece a esos procesos un entorno delimitado, con un sistema de archivos y una configuración. En la modalidad habitual de Linux comparte el núcleo del sistema operativo anfitrión.
| Comparación | Máquina virtual | Contenedor habitual |
| Frontera | Un hipervisor proporciona equipos virtuales. Cada invitado arranca su propio núcleo. | El núcleo común aísla procesos. Se empaquetan la aplicación y las dependencias de espacio de usuario. |
| Inicio y coste | Arrancar un sistema invitado suele requerir más tiempo y memoria. | Crear procesos aislados suele ser más ligero. Descargar una imagen grande puede demorar el inicio. |
| Compatibilidad | El invitado puede usar un núcleo diferente del anfitrión. | Se necesita una plataforma compatible con el núcleo y la arquitectura de procesador esperados. |
### Dos mecanismos de Linux
Los **espacios de nombres** o namespaces separan la vista de recursos como procesos, red y puntos de montaje. Los **grupos de control** o cgroups contabilizan y gobiernan el consumo de recursos como tiempo de procesador y memoria.
Si un proceso ve una lista reducida de otros procesos, piensa en su espacio de nombres. Si deja de poder consumir más tiempo de procesador al alcanzar un tope, piensa en el control de recursos.
> En un portátil puede haber una máquina virtual Linux que aloja varios contenedores Linux. Cada contenedor comparte el núcleo de esa máquina virtual. Los dos mecanismos de virtualización pueden combinarse.

## Imagen, contenedor y registro
Una **imagen** es un paquete inmutable con archivos y metadatos de ejecución. El motor puede crear varios contenedores a partir de ella. Cada uno tiene su propio estado de ejecución y, normalmente, una capa de escritura privada sobre las capas de solo lectura de la imagen.
Un **registro** distribuye imágenes. Un repositorio del registro agrupa las variantes identificadas bajo un nombre. La referencia registro.ejemplo/portal/avisos:2.1 identifica el registro, el repositorio portal/avisos y la etiqueta 2.1.
### El caso de las dos instalaciones distintas
Una etiqueta, o tag, es un nombre que puede reasignarse si el registro lo permite. El lunes 2.1 identifica la imagen A y el martes se reasigna a B. Un equipo conserva A en su caché. Otro descarga B. Leer 2.1 en ambos manifiestos de despliegue ya no garantiza que ejecuten lo mismo.
Un **digest** identifica el contenido mediante un resumen criptográfico. Al fijar una referencia con @sha256 y su valor completo se elige un contenido concreto. Un índice de imágenes puede remitir a manifiestos distintos según la plataforma. Para comparar ejecutables hay que considerar también esa plataforma.
### Qué hace la iniciativa OCI
La **Open Container Initiative** publica especificaciones de imagen, distribución y ejecución. Permiten que herramientas de construcción, registros y motores diferentes cooperen mediante formatos y operaciones comunes.
> latest es una etiqueta convencional. No demuestra qué versión se publicó antes ni qué imagen se ejecuta. Fijar contenido ayuda a reproducir un despliegue. La confianza en el origen requiere una comprobación adicional.

## Construir una imagen con Docker
Docker ofrece herramientas para construir, distribuir y ejecutar contenedores. El cliente comunica peticiones al servicio de Docker. En la construcción moderna, BuildKit procesa las instrucciones de la receta, llamada **Dockerfile**.
| Instrucción | Cuándo actúa y para qué |
| FROM | Abre una etapa de construcción a partir de una imagen base. Puede haber varias etapas. |
| WORKDIR | Establece el directorio de trabajo para las instrucciones posteriores a las que se aplica. |
| COPY | Copia archivos desde el contexto de construcción o desde otra etapa indicada. |
| RUN | Ejecuta una orden al construir. Los cambios de archivos resultantes pueden formar parte de la imagen. |
| ENTRYPOINT | Define el ejecutable de arranque habitual. En forma de lista puede combinarse con argumentos por defecto. |
| CMD | Proporciona la orden o los argumentos por defecto al arrancar. Se pueden sustituir al ejecutar. |
### Resolver una compilación en dos etapas
La primera etapa incluye el compilador, descarga dependencias y genera el programa avisos. La segunda parte de una base compatible con lo que necesita el programa en ejecución. COPY --from trae el resultado. ENTRYPOINT inicia avisos cuando se crea y arranca un contenedor.
El compilador queda fuera de la etapa final. Separar la copia de las dependencias menos cambiantes de la del código que varía a menudo también permite aprovechar mejor la caché de construcción.
> RUN ejecuta durante la construcción. CMD y ENTRYPOINT definen el arranque. Cambiar una variable de ejecución de un contenedor no reconstruye la imagen de origen.

## Elegir dónde conservar y distribuir
### La vida de los datos
Los archivos de la capa de escritura suelen sobrevivir a parar y volver a iniciar el mismo contenedor de Docker. Se pierden al eliminarlo. La sustitución por una instancia nueva crea otra capa. Para conservar datos más allá de esa vida se utiliza almacenamiento externo.
| Soporte | Uso y consecuencia |
| Volumen | El motor gestiona el almacenamiento. Un volumen conservado se puede volver a montar desde otro contenedor en un entorno compatible. |
| Montaje de ruta, bind mount | Se expone una ruta del anfitrión. Útil al desarrollar, pero crea dependencia de la estructura de ese equipo y sus permisos. |
| Memoria temporal, tmpfs | Adecuada para archivos transitorios que pueden desaparecer al detener el contenedor. Consume memoria. |
### La vida de las imágenes
**Docker Hub** permite alojar y compartir imágenes. **Harbor** ofrece un registro que puede gestionar la propia organización. **Terraform** describe y aprovisiona infraestructura mediante código. Puede crear recursos para albergar un registro, una función distinta de almacenar las imágenes.
Para una utilidad de código abierto destinada a distribuirse públicamente, un repositorio público facilita el acceso. Una aplicación interna puede exigir permisos de lectura y escritura restringidos y un registro privado. Quién aloja el registro y quién puede descargar una imagen son dos preguntas independientes.
> El registro conserva paquetes. El volumen conserva datos de ejecución. Un archivo de actividad o log cuenta lo sucedido. La palabra «registro» puede referirse a cosas distintas según la pregunta.

## De una composición a un clúster
Para probar en desarrollo necesitamos un proceso de registro de solicitudes, una base de datos y un consumidor de avisos. Docker Compose permite describir en un archivo **YAML**, un formato de datos estructurados mediante sangría, los servicios, las redes y los volúmenes del conjunto.
El nombre de un servicio en la red de Compose permite contactar con él. Que un proceso haya arrancado no implica que acepte consultas. El consumidor debe esperar a que el recurso esté listo o tolerar su indisponibilidad inicial.
### Qué aporta la orquestación
Un **clúster** reúne máquinas o nodos. Un orquestador decide dónde colocar el trabajo, mantiene las copias solicitadas, sustituye instancias y coordina cambios de versión. Las máquinas pueden ser físicas o virtuales.
| Solución | Alcance |
| Docker Compose | Describe una aplicación de varios contenedores. En su uso local habitual permite iniciar y detener el conjunto en un motor. |
| Docker Swarm | Los nodos gestores mantienen el estado del clúster y distribuyen tareas de servicios a nodos de trabajo. |
| Kubernetes | Expresa un estado deseado mediante objetos. Sus controladores comparan lo solicitado con lo observado y actúan para aproximarlos. |
### Un mismo paquete en varias soluciones
La imagen de Avisos sirve para el ensayo local y, si las plataformas son compatibles, para el clúster. Cambian la configuración, los recursos, la exposición y el modo de recuperarse de un fallo.
> Un orquestador puede mantener tres procesos que están ejecutando exactamente el mismo error. Para detectar ese problema hacen falta comprobaciones de salud y medidas del resultado real.

## Kubernetes · quién se encarga de cada paso
Queremos tres copias de Registro. En vez de iniciar tres procesos a mano, describimos la versión y el número de copias mediante un documento llamado **manifiesto**. La orden de la herramienta cliente kubectl llega al plano de control, que coordina el clúster.
| Componente | Responsabilidad |
| kube-apiserver | Expone la API de Kubernetes. Tramita las operaciones sobre los objetos y sirve de punto común de comunicación para los componentes. |
| etcd | Conserva los datos de estado del clúster en un almacén distribuido de claves y valores. La base de solicitudes ciudadanas tiene otra misión. |
| Controladores | Observan objetos y actúan sobre la diferencia entre situación real y deseada. Muchos se ejecutan en kube-controller-manager. |
| kube-scheduler | El planificador busca para cada unidad pendiente un nodo adecuado según recursos, restricciones y preferencias. |
| kubelet | Agente del nodo. Procura que se ejecuten los contenedores que corresponden a ese nodo y comunica su estado. |
| Motor de ejecución | Crea y administra contenedores. El kubelet lo utiliza mediante CRI, interfaz de ejecución de contenedores. Ejemplos son containerd y CRI-O. |
### Dónde se decide el destino
Si un servidor se pierde, los controladores detectan que faltan copias y solicitan sustitutas cuando corresponde. El planificador selecciona nuevos destinos. Cada kubelet coordina la ejecución local. El componente de red kube-proxy o una implementación alternativa permite encaminar tráfico de los servicios.
> Un registro de imágenes, el almacén etcd y la base de negocio guardan información distinta. Recuperar uno no recupera los otros dos.

## Pod, réplica y etiqueta
Un **Pod** es la unidad mínima desplegable que Kubernetes programa en un nodo. Contiene uno o varios contenedores que se ejecutan juntos. Comparten la red del Pod, incluida su dirección y sus puertos. Pueden compartir volúmenes si se montan en ellos.
La aplicación escucha en el puerto 8080. Un ayudante que envía telemetría puede comunicarse con ella a través de localhost, el propio entorno de red. Dos procesos del mismo Pod no pueden ocupar sin más la misma combinación de dirección local, protocolo y puerto.
### ¿Cuándo colocar procesos juntos?
Un ayudante estrechamente ligado al ciclo de vida de una aplicación se denomina a menudo **sidecar**. Un contenedor de inicialización ordinario, init container, termina su preparación antes de que arranquen los contenedores de aplicación. Si Registro y Avisos tienen necesidades de crecimiento distintas, conviene separarlos en Pods diferentes.
### Ejercicio de recuento
| Situación | Resultado |
| Tres réplicas de un Pod con aplicación y ayudante, ambos activos | Tres Pods y seis contenedores en marcha. El número de nodos depende de la colocación. |
| Aumentar a cinco réplicas | Cinco Pods y diez contenedores. También se multiplica el ayudante. |
| Sustituir un Pod | El nuevo tiene identidad propia. Su dirección puede cambiar. Un mismo nombre visible no garantiza que sea el objeto anterior. |
Una **etiqueta** de Kubernetes es un par clave y valor como app=registro. Un selector identifica un conjunto por esas etiquetas. Facilita localizar las copias aunque sus direcciones sean nuevas.
> Etiquetar un objeto para seleccionarlo y poner una etiqueta de versión a una imagen son operaciones diferentes.

## Elegir el controlador adecuado
Crear un Pod por sí solo sirve para entender la ejecución, pero no expresa que queramos conservar tres copias después de perder una máquina. Elegimos un controlador según el ciclo de vida del trabajo.
| Objeto | Objetivo y ejemplo |
| ReplicaSet | Mantener el número deseado de réplicas de Pods que coinciden con su selector. |
| Deployment | Gestionar actualizaciones de una plantilla de Pod mediante ReplicaSets. Adecuado para copias intercambiables de Registro cuya información duradera se guarda fuera. |
| StatefulSet | Mantener identidades estables y un orden de gestión cuando se necesita. Permite asociar almacenamiento estable a cada réplica. Útil cuando un miembro debe recuperar su identidad. |
| DaemonSet | Mantener una copia de un Pod en cada nodo elegible o en el subconjunto indicado. Ejemplo típico, recogida local de registros. |
| Job | Ejecutar trabajo hasta alcanzar las terminaciones satisfactorias indicadas. Ejemplo, recalcular un lote de estadísticas. |
| CronJob | Crear Jobs de acuerdo con un calendario. Ejemplo, preparar el informe de cada madrugada. |
### Preguntas que distinguen dos opciones
Un agente por cada uno de los ocho nodos elegibles parece equivalente a pedir ocho réplicas. Al incorporar un noveno nodo se aprecia la diferencia. El DaemonSet lo cubre y el número fijado en un Deployment sigue siendo ocho.
Un StatefulSet proporciona identidad a los miembros. Las garantías de replicación de datos, recuperación y elección de un primario pertenecen al sistema que ejecutamos.
> Los trabajos programados deben tolerar repeticiones e incidencias de calendario. Una ejecución planificada no garantiza por sí sola que un efecto externo se produzca exactamente una vez.

## Cómo llega una petición al Pod
Un **Service** ofrece una forma estable de alcanzar un conjunto de destinos. En el caso habitual su selector elige Pods por etiquetas. Los objetos EndpointSlice recogen direcciones, puertos y condiciones de esos destinos. El sistema de nombres de dominio, DNS, permite dirigirse al servicio por su nombre.
La pantalla envía una petición al puerto 80 del servicio registro. Su puerto de destino, targetPort, es 8080. El tráfico llega al 8080 de una copia disponible. Reemplazarla modifica los destinos y permite conservar la dirección de servicio.
| Tipo de Service | Alcance habitual |
| ClusterIP | Tipo predeterminado. Dirección virtual interna al clúster. La variante sin dirección virtual, headless, permite descubrir directamente los destinos. |
| NodePort | Publica el servicio en un puerto de los nodos. Alcanzarlo desde fuera exige conectividad y permisos adecuados. |
| LoadBalancer | Solicita un balanceador externo a una implementación compatible. Su disponibilidad depende de la infraestructura. |
| ExternalName | Hace que el nombre del servicio remita a otro nombre DNS. No crea un conjunto de copias locales. |
### Enviar /registro y /avisos a servicios distintos
Un recurso **Ingress** expresa reglas de entrada web por nombre de host o por ruta. Un controlador las aplica. Gateway API ofrece un modelo más amplio con responsabilidades separadas para la infraestructura de entrada y las rutas. Por ejemplo, HTTPRoute define cómo dirigir peticiones HTTP.
> Service selecciona destinos y permite acceso estable. El controlador de la aplicación mantiene el número de réplicas. Una regla de entrada por sí sola no instala el controlador que la interpreta.

## Configuración, datos y permisos
La misma imagen debe servir en pruebas y producción. Los textos no sensibles, el acceso a un servicio externo y los justificantes duraderos tienen requisitos diferentes.
| Objeto | Qué aporta |
| ConfigMap | Pares clave y valor de configuración no confidencial, por ejemplo el nombre visible del portal. |
| Secret | Objeto para información sensible. Permite separar su acceso del de la configuración general. La codificación Base64 es reversible y no proporciona cifrado. |
| emptyDir | Volumen que comienza vacío para el Pod. Sobrevive al reinicio de un contenedor de ese Pod y desaparece al quitar el Pod del nodo. |
| PersistentVolume, PV | Recurso de almacenamiento persistente del clúster. Su ciclo de vida es independiente del Pod que lo usa. |
| PersistentVolumeClaim, PVC | Petición de almacenamiento con capacidad y modalidad de acceso. Se vincula a un volumen adecuado, que puede aprovisionarse dinámicamente según la clase de almacenamiento. |
### Aislamiento práctico
Un namespace de Kubernetes delimita nombres y agrupa objetos. El **control de acceso basado en roles**, RBAC, permite otorgar solo las acciones necesarias. Son complementarios. Se restringe quién puede leer secretos y se configura su cifrado en reposo. También se protege la copia de seguridad.
En un servicio ordinario se evita ejecutar contenedores privilegiados, se limita la identidad del proceso y se prescinde de permisos especiales innecesarios. Un contenedor privilegiado pierde gran parte de las restricciones normales. El permiso de elevar privilegios y el modo privilegiado son ajustes distintos.
> Eliminar un Pod, eliminar una petición de almacenamiento y eliminar los datos del soporte son sucesos distintos. Hay que comprobar la política de recuperación del volumen.

## Integrar, entregar y desplegar
El equipo modifica la plantilla del aviso. Antes de que llegue a los ciudadanos, el cambio debe superar pruebas y convertirse en un paquete identificable.
**Integración continua**, CI por Continuous Integration, combina con frecuencia los cambios de código en una base compartida y automatiza comprobaciones de construcción y pruebas. Si cada parte pasa sus pruebas aislada, todavía falta comprobar el contrato entre el evento de Registro y el consumidor de Avisos.
### Dos lecturas habituales de CD
| Expresión | Qué garantiza el proceso previsto |
| Continuous Delivery, entrega continua | Hay una versión validada y preparada para publicarse. La decisión de pasar a producción puede ser manual. |
| Continuous Deployment, despliegue continuo | Cada cambio que supera los controles se despliega automáticamente en producción. |
### Recorrido del cambio
**1.** El sistema obtiene una revisión concreta del código. Ejecuta las pruebas de la plantilla y las del contrato, incluidos los eventos de la versión anterior.
**2.** Construye una imagen. Comprueba sus componentes y su procedencia. La publica en un registro y conserva el identificador de contenido.
**3.** Despliega ese mismo contenido con configuración de prueba. Verifica que la solicitud sigue generando un solo justificante y que el aviso se puede emitir.
**4.** Promueve la referencia comprobada a producción, según el proceso elegido. Observa errores, tiempos y entregas antes de completar la sustitución.
> Publicar la imagen en el registro solo la deja disponible. Actualizar los procesos del entorno y comprobar el resultado son pasos posteriores.

## Estado deseado y entrega con GitOps
Git conserva versiones de archivos y el historial de sus cambios. Con **GitOps** se describe de forma declarativa el estado deseado, se guarda versionado con historial, agentes lo obtienen automáticamente y reconcilian de manera continua el entorno real con la declaración.
Imagina que Git describe cuatro réplicas de Registro y una revisión concreta de la imagen. Si se cambia a mano la imagen del clúster, el estado observado difiere. El sistema puede mostrar esa desviación o corregirla de acuerdo con la política de sincronización.
| Herramienta | Qué reconocer |
| Helm | Agrupa plantillas, valores y otros archivos como un paquete llamado chart. Una instalación concreta del paquete es una release. |
| Argo CD | Aplicación declarativa de entrega para Kubernetes. Compara el estado real y el deseado de aplicaciones y ofrece una interfaz web integrada para examinarlos y sincronizarlos. |
| Flux | Conjunto de controladores que cooperan, por ejemplo para obtener fuentes, aplicar personalizaciones y gestionar publicaciones de Helm. Se integra con interfaces adicionales. |
### Qué pasa si se necesita volver atrás
Se restaura la referencia estable en la declaración versionada y se verifica su reconciliación. Una modificación manual del clúster puede ser revertida por el reconciliador. Si la actualización transformó datos, restaurar la imagen anterior puede ser insuficiente.
> Argo CD y Flux admiten que agentes recuperen el estado deseado. La distinción útil en un test es la organización de los controladores y la interfaz integrada. Ambos pueden participar después de la integración continua.

## Estrategias para cambiar de versión
| Estrategia | Funcionamiento y coste |
| Recreación | Se retira la versión anterior antes de levantar la nueva en el cambio planificado. Ahorra solapamiento pero puede dejar el servicio sin copias disponibles. |
| Progresiva, rolling update | Se sustituyen grupos de copias de forma gradual. Durante un tiempo conviven versiones y sus contratos deben ser compatibles. |
| Azul y verde, blue-green | Se prepara un segundo conjunto, se verifica y se dirige el tráfico al nuevo. Puede facilitar el retorno al anterior a cambio de mantener capacidad adicional. |
| Canario, canary | Se expone la nueva versión a una parte limitada del tráfico, se comparan resultados y se amplía o cancela el cambio. |
### Calcular una actualización progresiva
Para un Deployment con ocho réplicas deseadas se fija maxUnavailable en 25 % y maxSurge en 25 %. La primera cantidad limita la indisponibilidad permitida durante la actualización. La segunda admite copias adicionales sobre las deseadas.
25 % de 8 son 2. El controlador planea mantener al menos seis disponibles y puede llegar a diez copias dentro del presupuesto de actualización. Con siete deseadas, 1,75 se redondea hacia abajo para indisponibles, una, y hacia arriba para adicionales, dos. El intervalo planificado va de seis disponibles a nueve copias.
Estos límites orientan al controlador. Las averías externas pueden reducir la disponibilidad y los Pods que todavía están terminando pueden consumir recursos adicionales transitorios.
> Un Pod nuevo entre diez no garantiza recibir exactamente el 10 % de las peticiones. Para controlar el peso del tráfico conviene disponer de un mecanismo de enrutamiento y medir el reparto real.

## Tres preguntas sobre la salud de un proceso
Una **sonda** realiza una comprobación periódica. Puede consultar una ruta HTTP, comprobar una conexión de transporte o ejecutar una comprobación en el contenedor. Antes de elegirla decide qué acción debe desencadenar el fallo.
| Sonda | Pregunta y consecuencia |
| startupProbe | ¿Ha completado el arranque? Mientras no tenga éxito, las sondas de disponibilidad y vitalidad esperan. Superar el umbral de fallos puede provocar un reinicio conforme a la política. |
| readinessProbe | ¿Puede atender peticiones ahora? Al fallar, el Pod deja de estar listo y normalmente sale del conjunto de destinos para tráfico ordinario. La sonda no ordena reiniciarlo. |
| livenessProbe | ¿Está vivo y puede progresar? Al alcanzar el umbral de fallos, el kubelet termina el contenedor afectado. Su reinicio sigue la política configurada. |
### Diagnóstico resuelto
Registro tarda hasta 70 segundos en preparar su caché. Una sonda de arranque con un periodo de 5 segundos y un umbral de 20 fallos ofrece un margen aproximado de 100 segundos. Hay que considerar también retrasos iniciales y tiempos de respuesta.
Después de arrancar, una copia se está preparando para atender y aún rechaza peticiones. Corresponde disponibilidad. Si el proceso queda bloqueado y reiniciarlo permite recuperar el progreso, corresponde vitalidad.
> Una dependencia compartida tarda en responder. Si todas las copias interpretan esa demora como un fallo de vitalidad, pueden reiniciarse juntas y empeorar la caída. La prueba debe distinguir fallos locales de problemas externos.

## Reservar capacidad y limitar el consumo
Para ubicar un Pod el planificador tiene en cuenta las **solicitudes de recursos**, requests. Los **límites**, limits, acotan el consumo durante la ejecución. El uso observado es una tercera cantidad que puede cambiar a lo largo del tiempo.
Una unidad de CPU, unidad central de procesamiento, equivale a un núcleo físico o virtual según la plataforma. El sufijo m indica milésimas. 500m de CPU son media unidad. En memoria, un mebibyte, MiB, son 1.048.576 bytes y un gibibyte, GiB, son 1.024 MiB. En los manifiestos de recursos se usan Mi y Gi.
### ¿Cuántas réplicas caben en un nodo?
Tras descontar las demás solicitudes quedan 2 CPU y 3 GiB de capacidad asignable. Cada nuevo Pod de un solo contenedor solicita 500m y 1 GiB. Su límite es una CPU y 1,5 GiB. Supongamos que no hay otras restricciones.
| Recurso | Cálculo de colocación |
| CPU | 2.000m / 500m = 4 posibles. |
| Memoria | 3 GiB / 1 GiB = 3 posibles. |
| Resultado | El menor valor manda. Caben tres según sus solicitudes. |
Si las tres copias alcanzasen a la vez su límite de memoria, solicitarían en uso 4,5 GiB. Que se hayan podido colocar no garantiza ese consumo simultáneo.
> En Linux, un límite de CPU se aplica habitualmente restringiendo el tiempo de ejecución. Superar el límite de memoria puede acabar con la terminación de un proceso por falta de memoria, OOM por Out Of Memory.

## Observar una petición de principio a fin
La **monitorización** sigue señales conocidas para saber si el sistema se comporta como se espera. La **observabilidad** es la capacidad de inferir lo que sucede dentro a partir de las señales que produce. Ayuda a investigar incluso problemas para los que todavía no existe una alarma.
| Señal | Ejemplo | Pregunta que permite contestar |
| Métrica | 2 % de respuestas fallidas en cinco minutos. | ¿Cuánto falla y desde cuándo? Es una medición numérica a lo largo del tiempo. |
| Registro de actividad, log | A las 10.02 el intento con referencia técnica 91 agotó el plazo. | ¿Qué ocurrió en ese componente? Es un suceso con contexto. |
| Traza distribuida | Una petición pasa por la entrada, Registro y la base de datos. Cada operación medida forma un tramo, span. | ¿Dónde se ha consumido el tiempo y qué llamadas dependen de cuáles? |
### Resolver una demora
Una traza dura 900 milisegundos. La entrada emplea 40 en trabajo propio. Dentro de Registro se ejecutan en paralelo dos consultas de 800 y 300 milisegundos que empiezan juntas. El trabajo restante dura 60. La duración es 40 + 800 + 60 = 900. Sumar los dos tramos paralelos como si fuesen sucesivos daría un resultado falso.
**OpenTelemetry** proporciona instrumentos e interfaces para generar, recoger y exportar señales y propagar el contexto entre servicios. El lugar donde se conservan y consultan los datos puede elegirse aparte.
> Un identificador técnico permite vincular registros y trazas. Evita exponer datos personales en los avisos o usar una etiqueta de métrica distinta para cada solicitud. Esta última decisión multiplicaría las series almacenadas.

## Qué medir y cómo interpretar el panel
Las cuatro señales de partida son **tráfico**, cantidad de trabajo recibido, **latencia**, tiempo de respuesta, **errores**, proporción de resultados incorrectos, y **saturación**, proximidad al límite de capacidad. Conviene distinguir las duraciones de las peticiones correctas de las fallidas.
| Instrumento | Qué representa |
| Contador, counter | Acumula sucesos y puede reiniciarse al arrancar de nuevo. Para medir ritmo se calcula su variación por unidad de tiempo teniendo en cuenta los reinicios. |
| Indicador, gauge | Puede subir y bajar. Ejemplos son trabajadores activos o mensajes pendientes. |
| Histograma | Distribuye observaciones, como duraciones, en intervalos. Permite calcular proporciones bajo ciertos umbrales y estimar percentiles. |
### La media esconde esperas
De 100 peticiones, 94 tardan 100 milisegundos y seis tardan 3.000. La media es (94 × 100 + 6 × 3.000) / 100 = 274 milisegundos. Ordenadas por duración, la observación 95 tarda 3.000. Con el método del rango más próximo, ese es el percentil 95, o p95.
### Una cadena habitual
Prometheus obtiene normalmente métricas consultando destinos periódicamente y guarda series temporales. Las reglas evalúan condiciones. Alertmanager recibe alertas, agrupa, elimina duplicados y dirige notificaciones. Grafana permite consultar fuentes y construir paneles.
> Número de mensajes recibidos desde el arranque, contador. Número de mensajes que quedan ahora, indicador. Tiempo que ha esperado cada mensaje, distribución. Una cola vacía también puede indicar que dejaron de llegar solicitudes.

## Definir el éxito para el usuario
El portal puede tener todos sus procesos activos y entregar justificantes erróneos. Para elegir una alerta útil hay que medir el resultado que interesa a la persona usuaria.
| Término | Ejemplo medible |
| SLI, indicador de nivel de servicio | Proporción de solicitudes admisibles que obtienen su justificante correcto en menos de dos segundos. Se definen la población, la medida y la ventana. |
| SLO, objetivo de nivel de servicio | Alcanzar al menos un 99,9 % en una ventana de 30 días. |
| SLA, acuerdo de nivel de servicio | Compromiso pactado que puede incluir consecuencias si se incumple. El objetivo interno puede ser más exigente. |
### Ejercicio de presupuesto de error
Durante la ventana se cuentan 200.000 solicitudes admisibles. Con un objetivo del 99,9 %, la fracción admitida fuera del objetivo es 0,1 %, es decir, 0,001. El margen total equivale a 200 solicitudes. Si 150 ya han incumplido el criterio, se ha consumido el 75 % del margen y quedan 50 para ese total.
No se debe convertir directamente ese margen en minutos. Se han contado peticiones, no minutos disponibles, y la carga puede estar muy concentrada.
### Un segundo objetivo para avisos
Definimos el porcentaje de avisos entregados en menos de diez minutos. Para adelantarnos a su incumplimiento observamos la edad del mensaje pendiente más antiguo y el ritmo al que crece la cola.
> La señal para avisar al equipo debería conducir a una acción. Muchas alertas por consumo momentáneo de procesador pueden ocultar un retraso sostenido en la emisión de justificantes.

## Tres maneras de aumentar capacidad
**Escalabilidad** es la capacidad de atender un crecimiento de trabajo al incorporar recursos. **Elasticidad** añade la posibilidad de ajustar la capacidad a la demanda, también al descender. **Disponibilidad** mide si se puede recibir el servicio. Aumentar una cifra no asegura automáticamente las demás.
| Cambio | Mecanismo y límite |
| Horizontal | Añadir copias. Horizontal Pod Autoscaler, HPA, ajusta las réplicas de una carga según métricas. Requiere que el trabajo pueda repartirse y que haya nodos disponibles. |
| Vertical | Asignar más recursos a cada copia. Vertical Pod Autoscaler, VPA, puede recomendar o aplicar cambios de solicitudes si está instalado. Según la plataforma y el modo, puede ser necesario recrear el Pod. |
| De nodos | Incorporar máquinas cuando hay Pods que no pueden colocarse y retirar capacidad sobrante cuando sea posible. Requiere un mecanismo de aprovisionamiento configurado. |
### Qué elegir en cada caso
Registro realiza cálculos independientes por solicitud y usa almacenamiento compartido. Añadir réplicas puede ser útil. Un único cálculo necesita más memoria de la disponible en una copia. Ocho copias iguales tampoco podrían ejecutar ese cálculo indivisible. Hay que ampliar la memoria por copia o rediseñarlo.
Si el HPA crea más Pods de los que caben, algunos quedan pendientes hasta que aparezca capacidad compatible. Aumentar el máximo de réplicas no crea máquinas por sí solo.
> HPA puede trabajar con métricas de recursos, personalizadas o externas. KEDA, Kubernetes Event-driven Autoscaling, facilita el escalado por fuentes de eventos, por ejemplo una cola. Elige la señal que refleja el trabajo pendiente.

## Ejercicio resuelto · ajustar réplicas
Tenemos cuatro Pods listos e iguales. Cada uno solicita 500m de CPU y consume en promedio 375m. El objetivo del HPA es una utilización media del 50 % de lo solicitado. Se permiten entre dos y ocho réplicas. Hay datos completos y no hay otras restricciones activas.
### Paso 1 · Obtener la utilización
375m / 500m = 0,75. La utilización observada es el 75 %. Si el límite fuera 1.000m, dividir entre 1.000 daría 37,5 %. Ese cálculo usa una referencia incorrecta para esta métrica.
### Paso 2 · Calcular la recomendación inicial
**Réplicas propuestas = redondeo hacia arriba de (réplicas actuales × valor observado / valor objetivo).**
4 × 75 / 50 = 6. Se proponen seis réplicas. Si el trabajo total se reparte sin costes nuevos, 4 × 375m = 1.500m. Divididos entre seis dan 250m por copia. Es el 50 % de los 500m solicitados.
### Paso 3 · Cambiar las condiciones
Con cuatro réplicas y el 65 % observado, 4 × 65 / 50 = 5,2. Se sube a seis. Si el máximo configurado fuera cinco, no se pasaría de cinco. Con varias métricas disponibles el controlador considera la mayor recomendación calculada.
### Por qué el gráfico real puede diferir
Hay tolerancias, ventanas de estabilización y límites a la velocidad de cambio. También influyen Pods en arranque y mediciones ausentes. Si faltan las solicitudes necesarias, la utilización relativa de CPU puede quedar indefinida.
> Mira primero qué se mide y su denominador. Una consigna de consumo absoluto por copia, una de utilización relativa y una de longitud de cola son tres métricas diferentes.

## Caso final · vaciar la cola antes del cierre
Entran 60 avisos por segundo. Cada consumidor completa 15 por segundo a ritmo estable. Tenemos tres consumidores y ya hay 900 avisos pendientes. El objetivo es eliminar esa acumulación en 30 segundos sin frenar la entrada.
### Calcular el número necesario
| Pregunta | Cálculo |
| ¿Qué ocurre con tres? | 3 × 15 = 45 salidas por segundo. La cola crece en 60 − 45 = 15 avisos por segundo. |
| ¿Bastan cuatro? | 4 × 15 = 60. Se iguala la entrada. Los 900 pendientes seguirían pendientes en el modelo ideal. |
| ¿Qué trabajo extra se necesita? | 900 / 30 = 30 salidas adicionales por segundo. Se necesitan 60 + 30 = 90 salidas por segundo. |
| ¿Cuántas copias? | 90 / 15 = 6 consumidores activos desde el principio. Con cinco, el exceso sería de 15 por segundo y se tardarían 60 segundos. |
### Comprobar el supuesto que puede invalidarlo
Si el proveedor admite como máximo 75 envíos por segundo, el ritmo neto de vaciado no puede superar 15. Tampoco con diez consumidores se cumplirán los 30 segundos. Si se tarda en arrancar las nuevas copias, habrá que descontar ese tiempo y contar los avisos que se acumulen entretanto.
### Cierre del incidente
Se mantiene Registro independiente. Se verifica el ritmo de salida, la edad de los pendientes, los fallos y los duplicados. Se prueba el nuevo texto en una parte de los envíos y solo después se amplía. Al bajar la carga se retiran copias con margen para evitar oscilaciones.
> La primera pregunta al escalar es qué recurso impide completar más trabajo. Un procesador desocupado puede estar esperando a un servicio saturado.

## Ponte a prueba · operación del portal
**1.** Se publicará una imagen para que cualquiera pueda descargar una utilidad libre. ¿Qué opción proporciona directamente un repositorio de imágenes?
A) Terraform. B) Docker Hub. C) kube-scheduler. D) Grafana.
**2.** Una copia está viva, pero necesita dejar de recibir tráfico mientras renueva su caché. ¿Qué mecanismo expresa ese estado temporal sin ordenar un reinicio?
A) readinessProbe. B) livenessProbe. C) CronJob. D) Aumentar maxSurge.
**3.** Hay cinco copias listas con solicitudes idénticas. La utilización media observada es 72 % y la objetivo, 60 %. Con datos completos y sin otros límites, ¿qué arroja la fórmula inicial del HPA?
A) Cuatro. B) Cinco. C) Seis. D) Siete.
**4.** ¿Qué mecanismo ayuda a conservar el envío pendiente si Registro se detiene justo después de confirmar la solicitud?
A) Una segunda etiqueta de imagen. B) Aumentar el límite de memoria. C) Reiniciar todas las copias. D) Guardar la intención de publicar en la misma transacción.
### Corrección razonada
**1 B.** Docker Hub distribuye imágenes. Terraform aprovisiona recursos, el planificador asigna Pods y Grafana visualiza datos.
**2 A.** La disponibilidad controla la recepción ordinaria de tráfico. Fallar vitalidad puede terminar un proceso que aún funciona.
**3 C.** 5 × 72 / 60 = 6. Las dos medidas son de utilización relativa y se comparan directamente.
**4 D.** La bandeja de salida conserva el trabajo pendiente. Si hay reentrega, todavía hay que controlar duplicados.

## Repaso
### Distingue cuatro decisiones
| Pregunta | Clave de memoria |
| ¿Qué se publica junto? | Monolito, una unidad. Microservicio, capacidad de negocio desplegable por separado, con contrato y responsabilidad sobre sus datos. Más autonomía exige manejar red, versiones y fallos parciales. |
| ¿Cómo colaboran? | Síncrono espera respuesta. Asíncrono admite cola y demora. La puerta de enlace recibe al cliente. El descubrimiento encuentra copias. El balanceador reparte. La malla gestiona comunicaciones internas. |
| ¿Cómo conservo el trabajo pendiente? | Bandeja de salida, cambio local y evento en la misma transacción. Consumidor idempotente para reentregas. Saga para pasos distribuidos con compensaciones. |
| ¿Cómo ejecuto? | Máquina virtual con núcleo invitado. Contenedor habitual con núcleo compartido. Namespaces aíslan vistas, cgroups gobiernan recursos. El contenedor puede alojar un monolito. |
### Construcción y distribución
Imagen inmutable, contenedor con estado propio, volumen para datos que deben sobrevivir. Registro de imágenes como Harbor o Docker Hub. Terraform aprovisiona infraestructura. Etiqueta reasignable, digest ligado al contenido.
Dockerfile se lee por fases. FROM parte de una base, COPY trae archivos y RUN trabaja al construir. ENTRYPOINT establece el ejecutable habitual y CMD la orden o argumentos por defecto. Varias etapas permiten dejar fuera el compilador.
> Compose describe un conjunto de servicios. Swarm y Kubernetes orquestan trabajo entre nodos. Una imagen publicada aún puede no estar desplegada.

## Kubernetes en orden de ejecución
**Primero declara.** El servidor de la interfaz de programación recibe objetos. etcd conserva estado. Los controladores reconcilian. El planificador asigna el nodo. El kubelet coordina la ejecución local con el motor.
**Después cuenta.** Un Pod agrupa contenedores en un nodo con red común. Cuatro réplicas de dos contenedores permanentes dan cuatro Pods y ocho contenedores. Una etiqueta permite seleccionarlos.
| Necesidad | Objeto |
| Copias intercambiables y actualizaciones | Deployment gestiona ReplicaSets. ReplicaSet mantiene copias. |
| Identidad estable por miembro | StatefulSet. La aplicación sigue siendo responsable de la coherencia de los datos. |
| Una copia por nodo elegible | DaemonSet. |
| Lote y calendario | Job completa el trabajo. CronJob crea Jobs periódicamente. |
| Dirección estable | Service. ClusterIP interno, NodePort puerto en nodos, LoadBalancer pide balanceador, ExternalName remite a otro nombre. Ingress o Gateway con rutas para entrada web. |
| Configuración y datos | ConfigMap para valores no sensibles. Secret para secretos con acceso restringido. Base64 no cifra. emptyDir dura lo que el Pod. PVC solicita almacenamiento y PV representa el volumen. |
### Tres verbos
**Arrancar**, startupProbe da margen antes de las demás. **Servir**, readinessProbe decide si está listo para tráfico ordinario. **Progresar**, livenessProbe puede causar reinicio tras fallos.
> Un Pod pendiente puede necesitar un nodo. Un Pod vivo pero no listo necesita recuperar su capacidad de atender. Reiniciarlo todo no resuelve ambos casos.

## Publicación y observación
**CI** integra y prueba continuamente. **CD** puede ser entrega continua, preparada para publicar con posible decisión manual, o despliegue continuo, producción automática tras superar controles.
**GitOps** conserva estado deseado versionado y lo reconcilia con el real. Argo CD incluye interfaz web. Flux reúne controladores modulares. Helm empaqueta plantillas y valores en un chart.
| Estrategia | Coste o pista |
| Recreación | Primero retira, después inicia. Posible corte. |
| Progresiva | Conviven versiones. Para siete copias al 25 %, maxUnavailable redondea hacia abajo, una. maxSurge hacia arriba, dos. |
| Azul y verde | Dos conjuntos y conmutación. Requiere capacidad adicional y compatibilidad de datos. |
| Canario | Parte limitada del tráfico. Medir antes de ampliar. |
### De la señal a la acción
Métrica cuantifica. Log describe un suceso. Traza relaciona tramos. En paralelo manda el camino más largo. OpenTelemetry instrumenta y exporta. Prometheus consulta métricas. Alertmanager agrupa alertas. Grafana muestra paneles.
Contador para acumulados, indicador para valores que pueden bajar, histograma para distribución. Examina tráfico, latencia, errores y saturación. Un percentil alto puede revelar esperas que la media oculta.
> Indicador SLI mide, objetivo SLO fija el umbral, acuerdo SLA establece compromisos. Objetivo de 99,9 % sobre 200.000 peticiones, margen de 200 incumplimientos.

## Escalado · resuelve antes de mirar
| Dato | Qué se hace con él |
| Solicitud de recursos | Se utiliza para planificar. 500m de CPU equivalen a media unidad de procesador. |
| Límite | CPU, restricción de tiempo. Memoria, posible terminación por falta de memoria. |
| Aumentar copias | Escalado horizontal, HPA. Adecuado si el trabajo puede repartirse. |
| Aumentar recursos por copia | Escalado vertical, VPA si está instalado. Útil cuando un trabajo individual necesita más memoria. |
| Aumentar máquinas | Escalado de nodos. Un Pod sin sitio no procesa trabajo. |
### Prueba 1 · colocación
Quedan dos CPU y tres GiB. Cada copia pide media CPU y un GiB. ¿Cuántas caben? Por procesador, cuatro. Por memoria, tres. Se toma el menor valor, tres.
### Prueba 2 · utilización relativa
Cuatro copias consumen 375m cada una y piden 500m. El objetivo es 50 %. Utilización = 375 / 500 = 75 %. Propuesta inicial = redondear hacia arriba (4 × 75 / 50) = seis. Aplicar después límites, tolerancias y estabilización.
### Prueba 3 · cola
Entran 60 por segundo y se quieren eliminar 900 pendientes en 30 segundos. Hay que servir 60 + 900 / 30 = 90 por segundo. Cada trabajador procesa 15. Hacen falta seis ya activos.
> Si el proveedor solo acepta 75 por segundo, el exceso útil es 15. El mejor tiempo para vaciar la cola sube a 60 segundos aunque se creen más copias.

## Fuentes
[Programa · IX.4](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24839)
[INAP · 21–23](https://www.inap.es/documents/59312/2194953/Cuestionario_GSI-L_INAP.pdf/c7f32350-c713-c77a-e5c0-4e5cdda130e5)
[Microservicios](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices)
[Outbox](https://microservices.io/patterns/data/transactional-outbox.html)
[Istio](https://istio.io/latest/docs/concepts/what-is-istio/)
[Docker](https://docs.docker.com/engine/security/)
[OCI](https://opencontainers.org/about/overview/)
[Dockerfile](https://docs.docker.com/reference/dockerfile/)
[Etapas](https://docs.docker.com/build/building/multi-stage/)
[Volúmenes](https://docs.docker.com/engine/storage/)
[Harbor](https://goharbor.io/docs/)
[Docker Hub](https://docs.docker.com/docker-hub/)
[Terraform](https://developer.hashicorp.com/terraform/intro)
[Compose](https://docs.docker.com/compose/intro/compose-application-model/)
[Swarm](https://docs.docker.com/engine/swarm/key-concepts/)
[Clúster](https://kubernetes.io/docs/concepts/overview/components/)
[Pods](https://kubernetes.io/docs/concepts/workloads/pods/)
[Deployment](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)
[StatefulSet](https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/)
[DaemonSet](https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/)
[CronJob](https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/)
[Service](https://kubernetes.io/docs/concepts/services-networking/service/)
[Gateway](https://kubernetes.io/docs/concepts/services-networking/gateway/)
[PV](https://kubernetes.io/docs/concepts/storage/persistent-volumes/)
[Secret](https://kubernetes.io/docs/concepts/configuration/secret/)
[Seguridad](https://kubernetes.io/docs/concepts/security/pod-security-standards/)
[CI/CD](https://aws.amazon.com/what-is/ci-cd/)
[GitOps](https://opengitops.dev/)
[Helm](https://helm.sh/docs/topics/charts/)
[Argo CD](https://argo-cd.readthedocs.io/en/stable/)
[Flux](https://fluxcd.io/flux/components/)
[Estrategias](https://argo-rollouts.readthedocs.io/en/stable/concepts/)
[Sondas](https://kubernetes.io/docs/concepts/workloads/pods/probes/)
[Recursos](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/)
[Señales](https://opentelemetry.io/docs/concepts/signals/)
[Prometheus](https://prometheus.io/docs/concepts/metric_types/)
[Alertas](https://prometheus.io/docs/alerting/latest/alertmanager/)
[Monitorización](https://sre.google/sre-book/monitoring-distributed-systems/)
[Objetivos](https://sre.google/sre-book/service-level-objectives/)
[HPA](https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/)
[VPA](https://kubernetes.io/docs/concepts/workloads/autoscaling/vertical-pod-autoscale/)
[Nodos](https://kubernetes.io/docs/concepts/cluster-administration/node-autoscaling/)
[KEDA](https://keda.sh/docs/latest/concepts/)
