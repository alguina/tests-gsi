# II.2 · Sistemas operativos de servidor, escritorio y móvil

## Qué hace posible abrir un expediente
Marta abre un visor de documentos, busca un expediente e imprime una página. Al mismo tiempo sigue recibiendo mensajes. El visor no conoce el modelo exacto del disco ni decide cuándo interrumpir al correo para usar el procesador. El **sistema operativo (SO)** administra los recursos del equipo y ofrece servicios comunes mediante los que trabajan las aplicaciones.
Una **abstracción** permite utilizar un recurso sin conocer cada detalle físico. Marta ve un fichero con un nombre. El programa solicita una lectura. El sistema localiza los bloques que contienen los bytes y comprueba si Marta tiene permiso para leerlos.
### Mapa del tema
| Al abrir el visor… | Qué gestiona el sistema |
| Se pone en marcha un programa | Procesos, hilos, privilegios y cambios de contexto. |
| Coinciden visor, mensajería e impresión | Planificación del procesador, sincronización y comunicación entre tareas. |
| Se cargan páginas del documento | Direcciones virtuales, memoria física y sustitución de páginas. Una página de memoria no tiene por qué coincidir con una hoja del documento. |
| Se guarda e imprime | Sistemas de ficheros, controladores, colas, permisos y recuperación. |
| Se cambia de plataforma | Interfaces y administración de UNIX, Linux, Windows y otros sistemas. Android e iOS añaden límites vinculados a batería, aislamiento y ciclo de vida. |
> Un sistema puede tener varios usuarios, ejecutar muchas tareas y contar con un solo núcleo. Usuario, tarea y procesador son unidades diferentes. La multitarea en un único núcleo se consigue alternando ejecuciones.

## Aplicación, núcleo y privilegios
El **núcleo** o kernel es la parte del SO que ejerce el control privilegiado de recursos. En el modelo de dos modos, el procesador distingue el **modo usuario**, con operaciones restringidas, del **modo núcleo**, que permite ejecutar instrucciones privilegiadas y acceder a recursos protegidos.
### Qué ocurre al leer un fichero
El visor llama a una función de biblioteca. Si necesita pedir datos al SO, se realiza una **llamada al sistema**. El procesador entra en el núcleo por una vía prevista. El núcleo valida la petición y, si los datos están disponibles, los devuelve. Si hay que esperar al disco, puede bloquear al solicitante y dar paso a otra tarea.
| Suceso | Qué lo origina |
| Llamada al sistema | Una petición deliberada del programa para obtener un servicio. Hay funciones de biblioteca que resuelven todo en el espacio de usuario. |
| Excepción síncrona | La ejecución de la instrucción actual. Por ejemplo, se accede a una página que todavía no está en memoria. Algunas excepciones permiten continuar tras resolverlas. |
| Interrupción externa | Un dispositivo o temporizador comunica un suceso que puede producirse con independencia de la instrucción ejecutada. |
Una llamada al sistema puede volver al mismo hilo que la efectuó. En ese caso ha habido una transición de modo sin seleccionar otro hilo. En un cambio de contexto entre hilos se conserva el estado de uno y se recupera el del siguiente.
> Una cuenta de administrador puede tener permisos para solicitar operaciones especiales. Sus aplicaciones siguen ejecutando código ordinario en modo usuario. El modo del procesador y los permisos de la cuenta se aplican en planos diferentes.

## Qué se deja dentro del núcleo
Los sistemas operativos distribuyen las funciones de formas distintas. Importa dónde se ejecuta cada servicio y qué debe atravesar una petición para llegar hasta él.
| Organización | Consecuencia |
| Monolítica | Gran parte de los servicios, como memoria, ficheros y controladores, se ejecutan en el espacio privilegiado. Las llamadas internas son directas, pero un fallo de un controlador puede comprometer al conjunto. |
| Monolítica modular | Admite cargar componentes en el núcleo sin reconstruirlo por completo. Linux es un ejemplo. Un módulo de núcleo sigue compartiendo el entorno privilegiado. |
| Micronúcleo | Conserva mecanismos esenciales, como planificación básica y comunicación. Traslada más servicios a procesos separados. Favorece aislamiento y exige gestionar los intercambios entre procesos. QNX Neutrino es un ejemplo. |
| Híbrida | Combina decisiones de varios modelos. Windows NT y el núcleo XNU de Apple se suelen describir así. Para comparar, indica qué servicios operan en cada modo. |
### Del encendido al inicio de sesión
El firmware del equipo inicializa el hardware necesario y localiza un medio de arranque. Un cargador sitúa el núcleo y los componentes iniciales en memoria. El núcleo prepara memoria, controladores y planificación. Después se inicia el entorno de usuario y se activan los servicios necesarios para atender sesiones.
En un Linux con systemd, el primer proceso del espacio de usuario lleva el identificador de proceso 1 y coordina las unidades de arranque. La interfaz gráfica y el intérprete de órdenes son programas que utilizan servicios del sistema.
> Que un sistema admita módulos o tenga un escritorio reemplazable no lo convierte en micronúcleo. Pregunta si el servicio puede fallar en un proceso separado o si ejecuta código dentro del núcleo.

## Qué problema resuelve cada tipo de sistema
El criterio de clasificación cambia con la pregunta. **Multiprogramación** significa mantener varios trabajos disponibles para aprovechar el procesador cuando uno espera. **Tiempo compartido** destaca el reparto frecuente del procesador para lograr interacción. **Multiprocesamiento** requiere recursos físicos que permitan ejecución simultánea.
| Situación | Qué se persigue |
| Proceso por lotes | Se reúnen trabajos y se ejecutan sin diálogo continuo. Interesan las tareas terminadas por unidad de tiempo y el tiempo total de cada trabajo. |
| Sistema interactivo | Un usuario envía órdenes y espera respuestas. Interesa que una operación larga no impida responder a los demás. |
| Tiempo real estricto | Incumplir un plazo puede invalidar el funcionamiento del sistema. Interesan las garantías temporales incluso en el peor caso previsto. |
| Tiempo real flexible | Perder algún plazo degrada la calidad del servicio. En reproducción multimedia puede descartarse un fotograma tardío. |
| Sistema empotrado | Está integrado en un dispositivo que cumple una función concreta. Puede tener poca memoria y consumir poca energía. Algunos requieren tiempo real y otros no. |
### Dos equipos con tiempos muy distintos
El sistema A tarda normalmente 2 milisegundos en calcular una salida y en ocasiones tarda 40. B tarda siempre entre 6 y 9. Si el requisito exige terminar en 10 milisegundos en todas las condiciones previstas y se han demostrado esos límites, B lo cumple y A falla.
> Tiempo real exige considerar el plazo y la previsibilidad. Una media excelente puede ocultar incumplimientos. Un sistema de tiempo compartido, por su parte, suele priorizar la respuesta interactiva y la equidad.

## Programa, proceso e hilo
Un **programa** es código preparado para ejecutarse. Un **proceso** es una instancia en ejecución con identidad, espacio de direcciones y recursos. Un **hilo** es una secuencia de ejecución dentro del proceso. Un proceso puede tener varios hilos.
### El visor y sus dos tareas
Un hilo del visor atiende la interfaz mientras otro prepara la vista previa de la página siguiente. El primero puede leer los datos que el segundo acaba de dejar en una región común. Eso ahorra copias y obliga a establecer cuándo se considera terminada la vista previa.
| Propiedad | Alcance habitual |
| Código, datos globales y memoria dinámica del proceso | Compartidos entre sus hilos. Cada proceso dispone por regla general de su propio espacio virtual. Pueden establecerse regiones compartidas expresamente. |
| Contador de programa, registros y pila de llamadas | Propios de cada hilo. La pila conserva, entre otras cosas, información necesaria para regresar de las llamadas. |
| Identificador de proceso (PID) | Identifica el proceso. Los hilos pueden disponer además de identificadores propios. |
| Ficheros abiertos | Los hilos del mismo proceso suelen compartir sus referencias. Deben coordinar operaciones sobre un estado común. |
El SO mantiene estructuras de control con la información que necesita para administrar procesos e hilos. El **bloque de control de proceso (PCB)** representa, en el modelo clásico, su identidad, estado, información de planificación, memoria y recursos.
> Dos hilos concurrentes pueden alternarse en un núcleo. Para ejecutar literalmente al mismo tiempo hacen falta recursos de ejecución paralelos. Si un hilo modifica sin control un objeto común puede afectar a los demás hilos del proceso.

## De preparado a bloqueado
En el modelo básico, una tarea **preparada** puede avanzar tan pronto como reciba la unidad central de procesamiento (CPU). Una tarea **en ejecución** ya la usa. Una tarea **bloqueada** espera un suceso y todavía no puede avanzar aunque el procesador quede libre.
| Transición | Ejemplo |
| Preparado a ejecución | El planificador elige al visor y el despachador restaura el estado necesario para ejecutarlo. |
| Ejecución a bloqueado | El visor pide leer una parte del documento que no está disponible y espera la entrada/salida (E/S). |
| Bloqueado a preparado | El controlador anuncia que la lectura terminó. El visor ya puede reanudar su tarea cuando sea elegido. |
| Ejecución a preparado | Se agota el turno y el SO decide dar paso a otra tarea que estaba esperando CPU. |
| Ejecución a terminado | El programa finaliza y el sistema libera recursos. Puede conservar información de salida para otro proceso. |
### Qué significa estar suspendido
Un modelo más detallado permite suspender una tarea y retirarla de las candidatas inmediatas a ejecución. Puede seguir esperando un suceso, suspendida y bloqueada, o haberlo recibido y continuar suspendida hasta su reactivación.
### Caso breve
A espera el disco y B hace un cálculo. Termina la lectura de A. Si B conserva la CPU, A pasa a preparada. Si la política permite apropiación y A tiene prioridad suficiente, puede ocurrir además que A desplace a B.
> Terminar una E/S modifica la posibilidad de avanzar. La elección de quién avanza efectivamente corresponde a la planificación. Son dos decisiones distintas.

## Elegir a quién se da la CPU
Una **ráfaga de CPU** es un intervalo de cálculo antes de que la tarea espere, ceda el procesador o termine. En planificación **no apropiativa** la política deja avanzar a la tarea hasta que se bloquea, cede o finaliza. En la **apropiativa**, también llamada expulsiva, el SO puede retirarle la CPU para ejecutar otra.
| Política | Regla y coste posible |
| FCFS, primero en llegar, primero en ser atendido | Sirve por llegada. Un trabajo largo delante de muchos cortos provoca efecto convoy. |
| SJF, trabajo más corto primero | Elige la menor ráfaga estimada de entre las disponibles, sin expulsión en la versión clásica. Hay que estimar lo que falta. |
| SRTF, menor tiempo restante primero | Variante expulsiva. Si llega una tarea que necesita menos tiempo que el restante de la actual puede desplazarla. |
| Round Robin, turno rotatorio | Cada tarea recibe hasta un intervalo llamado cuanto o quantum. Si sigue lista al agotarlo, vuelve al final de la cola. |
| Prioridades | Se favorecen las tareas de mayor prioridad. Una de baja prioridad puede sufrir espera indefinida. El envejecimiento aumenta progresivamente la prioridad de las que esperan. |
### ¿Conviene un cuanto pequeño?
Con intercambio de contexto de 0,1 milisegundos y un cuanto de 1 milisegundo completamente consumido, en cada ciclo de 1,1 se dedican 0,1 al cambio, cerca del 9,1 %. Con un cuanto de 10 se dedica aproximadamente un 1 %. A cambio, las demás tareas pueden esperar más hasta su turno.
> Si el cuanto supera la duración de todas las ráfagas y todas las tareas están ya preparadas, Round Robin se comporta como FCFS. «No apropiativa» no significa que se hayan desactivado todas las interrupciones del equipo.

## Resolver una planificación con llegadas
Un procesador recibe tres trabajos. A llega en el instante 0 y necesita 7 unidades de CPU. B llega en 2 y necesita 3. C llega en 3 y necesita 1. No hay E/S ni coste de cambio de contexto.
### Qué se mide
El **retorno** es finalización menos llegada. La **respuesta inicial** es primera ejecución menos llegada. La **espera** suma el tiempo en preparados. Aquí, sin bloqueos, se calcula restando al retorno la duración de CPU.
| Política | Ejecución y resultado |
| FCFS | A ocupa de 0 a 7. B de 7 a 10. C de 10 a 11. Las esperas son 0, 5 y 7. Media 4. |
| SJF sin expulsión | En 0 solo hay A, que termina en 7. Luego C de 7 a 8 y B de 8 a 11. Esperas de A, B y C, respectivamente, 0, 6 y 4. Media 3,33. |
| SRTF | A de 0 a 2. B de 2 a 3. C de 3 a 4. B de 4 a 6. A de 6 a 11. Las esperas son 4, 1 y 0. Media 1,67. |
### Comprueba la fila más difícil
En 2 a A le quedan cinco unidades. B solo pide tres y la desplaza. En 3 a B le quedan dos y C solo pide una. En 4 vuelve B. Termina en 6. Desde 6 hasta 11 se consumen las cinco pendientes de A.
> B comenzó nada más llegar, luego su respuesta inicial fue cero. Aun así esperó una unidad mientras se ejecutaba C. Confundir respuesta inicial y espera total da resultados distintos aunque la secuencia sea correcta.

## Comunicar procesos y proteger datos comunes
Dos hilos incrementan un contador que vale 20. Ambos leen 20, calculan 21 y guardan 21. Se pierde un incremento. Es una **condición de carrera** porque el resultado depende de cómo se intercalan las operaciones.
Una **sección crítica** es el fragmento que accede a un recurso compartido y debe protegerse. La exclusión mutua impide que dos participantes ejecuten simultáneamente secciones incompatibles. En el contador, hay que proteger lectura, cálculo y escritura como una unidad o utilizar un incremento atómico.
| Mecanismo | Uso característico |
| Mutex | Cerrojo con propietario. Quien lo adquiere entra y después lo libera. Sirve para proteger un estado compartido. |
| Semáforo contador | Representa permisos disponibles. Una espera consume uno o bloquea si no hay. Una señal devuelve un permiso o despierta a un participante. |
| Monitor y condición | El monitor agrupa operaciones con exclusión mutua. La espera en una condición libera el cerrojo asociado mientras se espera y lo readquiere antes de continuar. Se vuelve a comprobar la condición. |
### Cómo pasan los datos
Una tubería conecta el flujo de salida de un proceso con la entrada de otro. Una cola de mensajes conserva mensajes diferenciados. Un socket representa un extremo de comunicación local o por red. La memoria compartida permite acceder a bytes comunes, pero no resuelve por sí sola el orden de las operaciones.
> Para tres impresoras equivalentes puede utilizarse un semáforo inicializado a tres. Para proteger la lista que indica qué impresora está libre hace falta coordinar también sus cambios. Contar recursos y proteger la lista son funciones distintas.

## Interbloqueo, inanición y espera activa
Un hilo A posee el bloqueo del índice y necesita el del fichero. Otro hilo B posee el del fichero y espera el del índice. Ninguno puede continuar para liberar lo que ya tiene. Se ha producido **interbloqueo** o deadlock.
### Las cuatro condiciones clásicas de Coffman
| Condición | Cómo aparece en el caso |
| Exclusión mutua | Un único hilo puede poseer cada bloqueo. |
| Retención y espera | Cada hilo conserva un recurso mientras solicita otro. |
| Sin retirada forzosa del recurso | El sistema no arrebata el bloqueo a su propietario para concedérselo al otro. Esto no se refiere a quitarle tiempo de CPU. |
| Espera circular | A espera a B y B espera a A. |
La **prevención** elimina alguna condición. Si todos piden primero índice y luego fichero, se evita ese ciclo. La **evitación** estudia cada concesión para permanecer en un estado seguro. El algoritmo del banquero requiere conocer demandas máximas. La **detección y recuperación** permite la aparición del problema y actúa cuando se identifica.
Con una única instancia por tipo de recurso, un ciclo en el grafo clásico de asignación implica interbloqueo. Con varias instancias puede existir una liberación externa que rompa la espera.
### Qué ocurre si los demás sí avanzan
En la **inanición**, una tarea no consigue el recurso mientras otras progresan. En el **livelock** o bloqueo activo, los participantes cambian de estado, por ejemplo cediéndose el paso continuamente, sin completar su trabajo. En espera activa un hilo consume CPU comprobando una condición.
> Un estado inseguro indica que no se puede garantizar una secuencia de terminación para las demandas declaradas. El sistema puede seguir avanzando en ese momento.

## Memoria virtual y protección
Dos procesos pueden utilizar la misma dirección numérica y leer contenidos distintos. Cada uno trabaja con su **espacio de direcciones virtuales**. El procesador traduce las direcciones mediante la unidad de gestión de memoria (MMU), utilizando información que configura el núcleo. El resultado identifica una posición de memoria física y permite comprobar las autorizaciones.
### Dos maneras de dividir un programa
| Técnica | Qué se divide y qué problema aparece |
| Segmentación | Se separan unidades lógicas de tamaño variable, como código y datos. Un esquema contiguo por segmento puede dejar huecos externos difíciles de aprovechar. |
| Paginación | El espacio virtual se divide en páginas de tamaño fijo y la memoria física en marcos de ese tamaño. Las páginas de un programa pueden residir en marcos no contiguos. El último marco puede quedar parcialmente vacío. |
**Fragmentación externa.** Hay huecos libres de 3, 5 y 4 unidades separados por zonas ocupadas. Suman 12, pero no permiten reservar un único segmento contiguo de 8. La compactación puede reunir huecos si se permite reubicar.
**Fragmentación interna.** Con páginas de 4.096 bytes, reservar 9.000 bytes mediante páginas completas ocupa tres. Se asignan 12.288 bytes y sobran 3.288 dentro de lo reservado.
### Qué aporta la memoria virtual
La traducción permite aislar programas, compartir ciertas páginas y cargar partes bajo demanda. El área de intercambio o swap puede respaldar páginas que salen de la memoria principal. El sistema puede seguir usando direcciones virtuales aunque no haya configurado un espacio de intercambio.
> Memoria virtual describe una forma de presentar y administrar la memoria. Swap es uno de sus posibles mecanismos de respaldo.

## Traducir una dirección sin perder el desplazamiento
Una **tabla de páginas** contiene la correspondencia entre páginas virtuales y marcos físicos, junto con información de protección y estado. Una pequeña caché de traducciones, el **búfer de traducción anticipada (TLB)**, conserva correspondencias recientes para evitar consultar toda la estructura en cada acceso.
### Ejemplo completo
Se usa una dirección virtual de 32 bits y páginas de 4 KiB. Un kibibyte (KiB) equivale a 1.024 bytes. Como 4.096 es 2 elevado a 12, los últimos 12 bits indican la posición dentro de la página. Los 20 primeros identifican la página virtual.
| Dato | Cálculo |
| Dirección virtual 13.000, numerando desde cero | 13.000 = 3 × 4.096 + 712. La página es la 3 y el desplazamiento 712. |
| Página 3 asociada al marco 9 | Se sustituye el número de página por el de marco. La dirección física es 9 × 4.096 + 712 = 37.576. |
| Tamaño de una tabla plana completa | Hay 2 elevado a 20 entradas. A cuatro bytes cada una, ocupa 4.194.304 bytes, es decir, 4 mebibytes (MiB). |
Una tabla multinivel divide ese índice en varios campos. Permite evitar la reserva de tablas inferiores para zonas del espacio virtual sin utilizar. A cambio, recorrer la estructura puede requerir más accesos.
> Un fallo de TLB significa que falta la traducción en la caché. Si la tabla indica que la página está presente y se permite el acceso, se completa la traducción sin leer del disco. No todo fallo de TLB es un fallo de página.

## Qué hacer ante un fallo de página
Si el procesador no puede completar un acceso con la traducción y los permisos actuales, se produce una excepción. El núcleo analiza la dirección, la operación y la región a la que pertenece.
| Situación | Respuesta posible |
| Página válida todavía no cargada | Se asigna un marco y se obtiene el contenido. Puede leerse un fichero o inicializarse una página a cero. Después se reintenta la instrucción. |
| Página compartida con copia al escribir | La lectura estaba permitida. Al escribir, el sistema puede crear una copia privada y ajustar la traducción. |
| Dirección ajena al espacio autorizado | El sistema comunica un error de acceso. El proceso puede terminar si no puede tratarlo. |
### Tres indicadores que no se deben intercambiar
El **bit de presencia** indica, en el modelo básico, si la traducción dispone de marco residente. El **bit de referencia** registra que se ha accedido a la página desde que se puso a cero. El **bit de modificación** o dirty bit indica que se ha escrito en la página desde el último estado considerado limpio.
Una página de un fichero se carga y solo se consulta. Puede estar presente y referenciada sin estar modificada. Si el programa la cambia sobre un mapeo compartido, pasa a estar sucia. Antes de reutilizar ese marco habrá que preservar los cambios pendientes cuando corresponda.
> Una página limpia con copia válida puede descartarse y leerse otra vez. El indicador de modificación ayuda a decidir si hay que escribir. No indica antigüedad, corrupción ni frecuencia de uso. Un fallo de página puede resolverse sin E/S física.

## Elegir una página para sustituir
Si se necesita un marco y no hay ninguno disponible, el sistema elige una víctima. Un buen criterio intenta evitar expulsar justo la página que se volverá a usar.
| Política | Qué sacrifica |
| FIFO, primera en entrar, primera en salir | La más antigua por fecha de carga. Una consulta no rejuvenece su posición. En ciertas secuencias, disponer de más marcos puede aumentar los fallos. Es la anomalía de Belady. |
| LRU, usada menos recientemente | La que lleva más tiempo sin acceso. Registrar el orden exacto puede ser costoso. |
| Óptima de Belady | La que tardará más en volver a usarse. Requiere conocer el futuro, por lo que sirve de referencia para comparar. |
| Reloj o segunda oportunidad | Recorre marcos circularmente. Si el bit de referencia vale uno, lo borra y sigue. Selecciona un candidato con bit a cero. Aproxima la idea de uso reciente. |
### Simulación con tres marcos vacíos
La secuencia es 1, 2, 3, 1, 4, 1. La primera entrada de cada página 1, 2 y 3 produce un fallo. La cuarta petición, 1, es un acierto. Cuando llega 4, FIFO elimina 1 por ser la primera cargada. LRU elimina 2, que lleva más tiempo sin usarse.
La última petición de 1 provoca un nuevo fallo con FIFO y un acierto con LRU. Totales de cinco y cuatro fallos respectivamente, contando las cargas iniciales.
> El **conjunto de trabajo** reúne páginas activas en una ventana reciente. Si varios procesos compiten por pocos marcos pueden expulsar continuamente lo que necesitan. Esa paginación excesiva o thrashing deja muy poco tiempo para trabajo útil.

## Entrada, salida y almacenamiento temporal
Un **controlador de dispositivo** o driver traduce operaciones del sistema a las que entiende un periférico. Los dispositivos de bloques, como un disco, permiten acceder a bloques identificables. Los de caracteres ofrecen una interfaz de flujo, como una terminal.
### Cómo llega un dato
El sistema prepara la petición. El dispositivo puede transferir un bloque mediante **acceso directo a memoria (DMA)**, sin que la CPU copie cada byte, y notificar el final por interrupción. El controlador comprueba el resultado y permite continuar a quien esperaba.
| Mecanismo | Para qué sirve |
| Búfer | Mantiene datos en tránsito y adapta ritmos o tamaños. El visor puede emitir partes de una página mientras se prepara la siguiente. |
| Caché | Retiene una copia para atender peticiones futuras. Reabrir un documento reciente puede evitar una lectura física. |
| Cola de impresión o spooling | Conserva trabajos pendientes para que un periférico que atiende de uno en uno pueda ser compartido por varios productores. |
### Dos distinciones cercanas
Una **lectura bloqueante** puede suspender al solicitante si no hay datos. Una lectura no bloqueante puede regresar de inmediato avisando de que todavía no hay nada disponible y dejar a la aplicación decidir cuándo repetirla.
Con **E/S asíncrona** se remite una operación que puede seguir pendiente después de volver al programa. La terminación se comunica o se consulta más tarde. Una petición no bloqueante que vuelve sin haber iniciado el trabajo no equivale a una petición asíncrona ya admitida.
> En el visor, entregar un documento a la cola confirma que se ha admitido el trabajo. Para afirmar que ha salido en papel hay que comprobar otro estado, el de finalización.

## Qué guarda un sistema de ficheros
Un **sistema de ficheros** organiza datos persistentes, espacio libre y metadatos. Los metadatos describen tamaño, propietario, fechas, permisos y cómo localizar el contenido. Un directorio relaciona nombres con objetos. Una ruta absoluta parte de la raíz y una relativa se interpreta desde un directorio de referencia.
| Asignación de espacio | Consecuencia |
| Contigua | Los bloques están seguidos. El acceso por posición es sencillo. Ampliar el fichero puede exigir reubicarlo. |
| Enlazada | Cada bloque conduce al siguiente. Crecer es fácil, pero localizar una posición lejana puede exigir atravesar la cadena. |
| Indexada | Una estructura contiene referencias a los bloques. Permite encontrar posiciones sin recorrer todos los datos anteriores. |
| Por extensiones | Cada extensión describe un tramo contiguo. Un fichero puede componerse de varios tramos. Reduce el número de referencias cuando hay continuidad. |
### Recuperación tras un corte
Crear un fichero implica reservar espacio y actualizar referencias. Si se corta la energía entre ambas operaciones, pueden quedar incoherencias. El **registro de transacciones** o journaling anota cambios de forma que el sistema pueda recuperar un estado consistente. En ext4, habitual en Linux, el diario protege por defecto metadatos. Se puede configurar para incluir también datos.
Una **instantánea** conserva una vista de un momento. Una **copia de seguridad** en almacenamiento independiente permite recuperarse incluso de determinados fallos del soporte original.
> Si Marta borra un documento de manera autorizada, el diario puede reflejar un borrado perfectamente coherente. Para recuperar su contenido necesita una versión conservada. Consistencia y recuperación de una versión anterior responden a fallos diferentes.

## UNIX, Linux y la idea de portabilidad
**UNIX** designa una familia histórica y una marca asociada a sistemas que cumplen la especificación correspondiente. **POSIX**, interfaz portable de sistema operativo, normaliza interfaces, órdenes y comportamiento para facilitar el traslado de programas. Dos sistemas con interfaces compatibles pueden utilizar núcleos y formatos de ejecutable distintos.
**Linux** es un núcleo de tipo Unix. Una distribución combina ese núcleo con herramientas, bibliotecas, un gestor de paquetes y decisiones de configuración. Debian y Fedora son distribuciones. Un intérprete de órdenes o **shell**, como Bash, lee instrucciones, prepara redirecciones y puede lanzar otros programas.
### Un programa que cuenta líneas
Marta ejecuta «wc -l < avisos.txt». El intérprete abre el fichero para que sea la entrada estándar de la orden. El programa wc cuenta saltos de línea y escribe el resultado en la salida estándar. Los mensajes de error disponen de otro canal, la salida de error estándar.
| Concepto | Qué debe reconocerse |
| Descriptores 0, 1 y 2 | Entrada, salida y error estándar. Son referencias numéricas del proceso a recursos abiertos. |
| Tubería | Conecta por defecto la salida estándar de un programa con la entrada del siguiente. El canal de errores se mantiene aparte si no se redirige. |
| Entorno | Variables que un proceso puede transmitir a otro. PATH enumera directorios donde el intérprete busca órdenes externas sin ruta explícita. |
> La interfaz gráfica y la terminal pueden abrir el mismo fichero mediante servicios del núcleo. Cambiar de intérprete no sustituye al núcleo. Que dos entornos ofrezcan órdenes parecidas tampoco garantiza que compartan los mismos ejecutables.

## Crear un proceso en Unix
El patrón clásico separa cuatro operaciones. Interesa seguir cuál cambia el número de procesos y cuál sustituye el programa ejecutado.
| Operación | Resultado |
| fork | Si tiene éxito crea un hijo. El padre obtiene el identificador del hijo y el hijo obtiene cero como valor de retorno de la llamada. Cada uno sigue ejecutando desde el punto posterior a fork. |
| exec | Una función de esta familia sustituye la imagen del proceso por otro programa. Si tiene éxito conserva el PID y no vuelve a la instrucción posterior del programa antiguo. |
| exit | Termina la ejecución y deja información sobre el resultado. |
| wait o waitpid | Permite al padre recoger información de estado de un hijo. Puede esperar si el hijo aún no ha terminado. |
### Ejemplo paso a paso
El intérprete tiene PID 410. Crea un hijo con PID 562. En el padre, fork devuelve 562. En el hijo devuelve 0 y ese hijo ejecuta el visor mediante exec. El visor continúa con PID 562. Cuando termina, el padre recoge el estado. Han intervenido dos procesos, aunque se hayan ejecutado programas diferentes.
En Linux, **copia al escribir** permite que padre e hijo utilicen al principio páginas físicas comunes para zonas privadas. Se crea una copia al modificarlas cuando procede. Se evita duplicar enseguida toda la memoria.
> Un zombi ya terminó y espera que se recoja su estado. Un huérfano ha perdido a su padre original y puede seguir ejecutándose bajo un nuevo padre. Una señal es una notificación a un proceso o hilo. Enviar una señal no implica necesariamente terminarlo.

## Rutas, inodos y permisos en Linux
El árbol de directorios parte de la raíz, escrita «/». **Montar** consiste en incorporar un sistema de ficheros a ese árbol en un directorio. Un **inodo** identifica un objeto dentro de un sistema de ficheros y recoge metadatos y referencias al contenido. El nombre figura en una entrada de directorio asociada al inodo.
Un **enlace duro** es otro nombre para el mismo inodo. En general no cruza sistemas de ficheros. Un **enlace simbólico** contiene una ruta que puede cruzarlos y quedar sin destino si se elimina el nombre original.
### Resolver un permiso
Con los permisos básicos se distingue propietario, grupo y otros. Leer (r) vale 4, escribir (w) vale 2 y ejecutar (x) vale 1. Se elige la clase aplicable a la identidad del proceso. No se suman los permisos de las tres clases para obtener los de una persona.
| Ejemplo | Interpretación |
| Fichero 640 | El propietario lee y escribe. El grupo lee. El resto no obtiene permisos por estos bits. |
| Directorio 750 | El propietario puede listar, cambiar entradas y atravesar. El grupo lista y atraviesa. En un directorio, x permite buscar un nombre o atravesar la ruta. |
| Creación solicitada 666 con máscara 027 | La máscara de creación, umask, elimina los bits indicados. Queda 640 si se usan los permisos básicos sin listas por defecto. Se aplica una máscara de bits, no una resta decimal. |
> Poder cambiar el contenido de un fichero y poder borrar su nombre son permisos distintos. Para borrar importa especialmente disponer de escritura y búsqueda en el directorio padre. Pueden existir restricciones adicionales, como el bit de permanencia de un directorio compartido.

## Administrar un Linux sin confundir recursos
La administración empieza por localizar el estado que se quiere comprobar. Un proceso en marcha, un servicio preparado para arrancar y un fichero de configuración son objetos diferentes.
| Ubicación | Para qué se consulta |
| /etc | Configuración del equipo. /etc/passwd recoge datos de cuentas locales. En sistemas con contraseñas en sombra, /etc/shadow almacena la información restringida de autenticación local. |
| /home y /root | Directorios personales habituales y, por separado, directorio personal del usuario administrador root. La raíz del árbol es /. |
| /var y /run | Datos variables como registros persistentes y colas en /var. Estado de ejecución temporal desde el arranque en /run. |
| /dev, /proc y /sys | Interfaces de dispositivos, información de procesos y del núcleo, y objetos y atributos del sistema. Muchos de estos ficheros son vistas generadas en memoria. |
### Un servicio que falta tras reiniciar
En un sistema con **systemd**, una unidad representa un recurso administrado. Una unidad de servicio controla un servicio, un temporizador programa una activación y un objetivo o target agrupa unidades. «systemctl is-active visor.service» pregunta si está activo ahora. «systemctl is-enabled visor.service» pregunta cómo queda configurada su habilitación.
«journalctl -u visor.service» consulta mensajes de esa unidad. «ps» muestra una instantánea de procesos. «df» informa del espacio de los sistemas montados y «du» estima lo que ocupan rutas seleccionadas.
> Un servicio puede estar activo y no estar habilitado para el siguiente arranque. También puede estar habilitado y haber fallado hoy. Comprueba estado, configuración de arranque y registro del fallo por separado.

## Planificación y distribución de Linux
La palabra Linux identifica el núcleo, pero para administrar también importa la distribución. El gestor de paquetes resuelve dependencias, registra instalaciones y obtiene versiones de los repositorios configurados.
| Familia | Herramientas que conviene reconocer |
| Debian y Ubuntu | Los paquetes usan el formato .deb. dpkg gestiona paquetes individuales y su estado local. APT, herramienta avanzada de paquetes, coordina repositorios y dependencias. |
| Fedora y familia Red Hat | Los paquetes utilizan el formato RPM. La herramienta rpm consulta paquetes. El gestor DNF resuelve dependencias a partir de repositorios. |
### Políticas de CPU
En Linux hay varias clases de planificación. Para tareas ordinarias el valor de cortesía o **nice** modifica el peso relativo. En el rango habitual, de −20 a 19, un número más bajo implica más preferencia en esa clase. Es distinto de la prioridad estática de tiempo real.
El planificador completamente justo (**CFS**) se asocia a tiempo de ejecución virtual. Desde la serie 6.6 el núcleo incorporó progresivamente **EEVDF**, que elige entre tareas elegibles atendiendo a su plazo virtual más próximo. No debe inferirse de ese nombre que se garanticen plazos físicos estrictos.
En tiempo real, **SCHED_FIFO** permite a un hilo seguir hasta que se bloquea, cede o es desplazado por otro de mayor prioridad. **SCHED_RR** añade rotación por cuanto entre iguales. En ambos casos influyen los límites de recursos configurados.
> Una prioridad elevada no vuelve ejecutable una tarea que espera datos. Si el visor está bloqueado por una lectura, darle mayor preferencia de CPU no resuelve el tiempo del disco.

## Arquitectura y planificación de Windows
En la familia **Windows NT (New Technology)**, las aplicaciones y muchos servicios funcionan en modo usuario. Las funciones privilegiadas incluyen un núcleo que realiza tareas de bajo nivel, componentes del ejecutivo, controladores y una capa de abstracción del hardware (HAL) que reduce la dependencia de detalles físicos.
El **ejecutivo** proporciona, entre otros, mecanismos de administración de memoria, procesos, objetos y E/S. Una aplicación utiliza un identificador de acceso, llamado handle, para referirse a un objeto abierto con determinados permisos. El número del proceso y el handle de un proceso cumplen finalidades distintas.
### Qué programa Windows
La unidad que recibe tiempo de CPU es el hilo. Su prioridad de base depende de la clase del proceso y del nivel relativo del hilo. Se toman decisiones entre hilos preparados teniendo en cuenta prioridad, procesadores utilizables y otras restricciones.
| Hecho | Qué puede ocurrir |
| Un hilo espera un evento | Pasa a espera. El sistema elige otro hilo preparado. |
| Se prepara un hilo de mayor prioridad | Puede desplazar al que ocupa un procesador adecuado. |
| Hay varios hilos preparados de máxima prioridad igual para un procesador | Se reparten turnos de ejecución. La prioridad dinámica puede variar según la política. |
### La pregunta del hilo central
El código que toma decisiones de planificación se ejecuta al producirse acontecimientos como un bloqueo, la expiración de un cuanto o la aparición de un hilo listo. La planificación no requiere un hilo central permanentemente en ejecución que vaya asignando tiempo a todos los demás.
> El hilo que está ejecutando cada procesador, el que puede ejecutarse después y las rutinas que deciden el cambio no son tres nombres para el mismo objeto.

## Servicios, Registro y herramientas de Windows
Un **servicio** es un componente administrado que puede funcionar sin que un usuario haya iniciado una sesión interactiva. El administrador de control de servicios (SCM) mantiene su configuración y coordina arranque, parada y dependencias. Varios servicios pueden compartir un proceso.
El **Registro de Windows** es una base jerárquica de claves y valores de configuración. HKEY_LOCAL_MACHINE recoge información del equipo. HKEY_CURRENT_USER presenta la configuración del usuario actual. Los sucesos de ejecución se consultan en los registros de eventos.
| Pregunta | Herramienta apropiada |
| ¿Qué proceso consume recursos? | Administrador de tareas o Get-Process en PowerShell. Para tendencias y contadores a lo largo del tiempo, Monitor de rendimiento. |
| ¿Qué estado tiene el servicio? | Consola de servicios o Get-Service. La configuración de inicio se consulta aparte. |
| ¿Qué ocurrió al arrancar? | Visor de eventos o Get-WinEvent. Filtra por hora, origen y canal del incidente. |
| ¿Qué dispositivo tiene problemas de controlador? | Administrador de dispositivos. Una unidad de almacenamiento y sus particiones se examinan en Administración de discos. |
### Por qué importa la salida de una orden
PowerShell encadena objetos con propiedades. Al consultar procesos es posible seleccionar aquellos cuyo nombre coincide con el visor y ordenar por consumo sin tener que interpretar columnas impresas. En una tubería tradicional de órdenes externas de Unix suelen circular bytes, a menudo texto.
> Fallo de examen habitual. El Registro guarda configuración, el Visor de eventos conserva evidencias de ejecución y el administrador de servicios gestiona su estado. Que un proceso exista no demuestra que todos los servicios que hospeda funcionen correctamente.

## Identidad, autorización y formatos de disco
La **autenticación** comprueba una identidad. La **autorización** decide si esa identidad puede realizar una operación. En Windows, al iniciar sesión se crea un token de acceso que incluye identificadores de seguridad (SID) del usuario y de sus grupos, así como privilegios.
Una **lista de control de acceso** (ACL) reúne entradas asociadas a identidades. La lista discrecional (DACL) contiene permisos y denegaciones. La lista de sistema (SACL) permite especificar, entre otras funciones, qué accesos auditar junto a la política correspondiente. El control de cuentas de usuario (UAC) permite solicitar elevación cuando se necesitan privilegios administrativos.
### Qué se conserva al copiar
| Sistema de ficheros | Característica examinable |
| NTFS, sistema de ficheros de nueva tecnología | Permisos por objeto, registro de cambios de metadatos y funciones como cuotas y compresión. Habitual en volúmenes del sistema Windows. |
| FAT32, tabla de asignación de ficheros de 32 bits | Amplia compatibilidad. Un fichero individual admite como máximo 4 GiB menos un byte. Un gibibyte (GiB) equivale a 2 elevado a 30 bytes. |
| exFAT, tabla de asignación extendida | Admite ficheros mayores y se usa en medios extraíbles. Carece de las listas de permisos propias de NTFS. |
| ReFS, sistema de ficheros resiliente | Orientado a integridad y disponibilidad en escenarios compatibles. La corrección de determinados daños aprovecha la redundancia disponible. |
> Un dispositivo con 20 GiB libres y FAT32 no acepta un único fichero de 6 GiB. La causa es el límite del fichero. Al trasladar un documento desde NTFS a exFAT tampoco se puede confiar en conservar los permisos NTFS.

## Cómo comparar la administración de ambas familias
Una oficina informa de que el visor funciona en el equipo de Marta y falla en el de Daniel. Antes de cambiar nada se identifica si falla el inicio del programa, la lectura del documento o el acceso al servicio remoto.
| Comprobación | Linux con systemd | Windows |
| Identidad efectiva | id muestra usuario y grupos. Se revisan también los permisos de los directorios recorridos. | whoami /all permite examinar identidad, grupos y privilegios del contexto actual. |
| Proceso o servicio | ps para procesos. systemctl status para la unidad que presta el servicio. | Get-Process y Get-Service responden a preguntas diferentes sobre ejecución y servicio. |
| Evidencia | journalctl permite consultar la unidad y acotar el intervalo. | Visor de eventos y Get-WinEvent permiten filtrar por registro y fecha. |
| Capacidad | df sobre el punto de montaje correspondiente. Una falta de inodos puede impedir crear ficheros aunque queden bytes. | Administración de discos y propiedades del volumen correspondiente. Comprueba el sistema de ficheros y las cuotas. |
### Diagnóstico razonado
Daniel abre otros documentos y el registro responde. Solo falla una carpeta de red. Empieza por comprobar su identidad y el acceso a esa carpeta. En Windows, si se accede por un recurso compartido se aplican además sus permisos de compartición. Ver un permiso de lectura en el disco no demuestra que el recurso remoto permita utilizarlo.
Los **servicios de dominio de Active Directory** centralizan objetos como usuarios, grupos y equipos. Una cuenta local reside en un ámbito distinto del de una cuenta del dominio, incluso si se muestran con el mismo nombre.
> Conviene comparar dos usuarios sobre el mismo recurso y un usuario sobre dos recursos. Cambiar simultáneamente permisos, versión del visor y configuración del servicio impediría saber qué factor explicaba el fallo.

## Otros sistemas que conviene reconocer
Un nombre puede designar un núcleo, un sistema completo, una interfaz o un producto de virtualización. Para situarlo, pregunta qué arranca en el equipo, qué entorno ofrece al usuario y qué aplicaciones debe ejecutar.
| Sistema | Rasgo que lo distingue |
| macOS | Su base Darwin incluye el núcleo XNU, que integra componentes de Mach y de la tradición BSD, distribución de software de Berkeley. Dispone de herramientas de estilo Unix y de un entorno gráfico propio. |
| FreeBSD | Sistema de tipo Unix que desarrolla de forma conjunta núcleo y herramientas básicas de usuario. Los programas adicionales pueden instalarse como paquetes o construirse mediante la colección de ports. |
| z/OS | Sistema de IBM para grandes ordenadores centrales. Permite combinar trabajos por lotes, servicios transaccionales y un entorno de servicios Unix. |
| QNX Neutrino | Sistema de tiempo real basado en micronúcleo y paso de mensajes. Un servicio puede residir en un proceso separado del núcleo. |
### Una instantánea y un clon
En el sistema de ficheros de Apple (APFS), un clon puede compartir inicialmente bloques con el original y separarse al modificarse los datos. Una instantánea conserva una vista del volumen en un momento determinado. Ambas funciones aprovechan mecanismos de copia al escribir.
### Un trabajo en el gran sistema
El **lenguaje de control de trabajos (JCL)** describe al sistema cómo ejecutar un trabajo. La sentencia JOB identifica el trabajo, EXEC indica el programa o procedimiento de un paso y DD define los conjuntos de datos u otros recursos de E/S asociados.
> Si se habla de un lote de nóminas con pasos y conjuntos de datos en un mainframe, identifica z/OS y JCL. Si se pregunta por el núcleo de los sistemas de Apple, identifica XNU. APFS es el sistema de ficheros.

## Android desde el núcleo hasta la aplicación
En un móvil el sistema debe reaccionar al usuario, administrar sensores y comunicaciones y conservar batería y memoria. Android utiliza el núcleo Linux. El **proyecto de código abierto de Android (AOSP)** proporciona la base abierta de la plataforma. Los servicios y aplicaciones comerciales que un fabricante añade pueden tener otra licencia.
| Capa | Responsabilidad |
| Núcleo Linux | Procesos, planificación de hilos, memoria, comunicación con dispositivos y mecanismos de aislamiento. |
| Abstracción del hardware (HAL) | Interfaces para que las capas superiores utilicen componentes como cámara o audio sin conocer cada modelo físico. |
| Bibliotecas nativas y entorno de ejecución | Las bibliotecas ofrecen funciones como gráficos y acceso a datos. Android Runtime (ART) ejecuta código de las aplicaciones en formato ejecutable DEX y combina interpretación y compilación según el sistema. Dalvik fue su predecesor. |
| Marco de aplicaciones | Proporciona servicios y clases para organizar actividades, recursos, notificaciones y acceso a componentes. |
| Aplicaciones | Incorporan pantalla, lógica y datos propios. Pueden solicitar funciones a otros componentes mediante las interfaces previstas. |
### Aislamiento y permiso son dos pasos
Por defecto, cada aplicación recibe una identidad de usuario de Linux propia. El **entorno aislado** o sandbox limita qué puede leer y modificar. El permiso para la cámara permite utilizar esa función en las condiciones autorizadas. No concede acceso libre a las fotografías privadas de otra aplicación.
> Una aplicación Android escrita en Kotlin sigue utilizando la plataforma Android. Linux es su núcleo, ART es un entorno de ejecución y Kotlin es un lenguaje. Las tres respuestas corresponden a capas distintas.

## Una pantalla no es un proceso
En Android, una **actividad** representa un punto de interacción con el usuario. Una aplicación puede mantener varias pantallas dentro de una actividad o utilizar varias actividades. El sistema decide cuánto tiempo conserva su proceso en memoria.
| Componente | Ejemplo |
| Actividad | Presenta el formulario de una incidencia y recibe las acciones de Marta. |
| Servicio | Permite organizar trabajo sin una pantalla propia. No crea por sí mismo un hilo independiente ni proporciona ejecución ilimitada en segundo plano. |
| Receptor de difusión | Reacciona a acontecimientos difundidos por el sistema u otras aplicaciones dentro de las restricciones aplicables. |
| Proveedor de contenido | Expone datos mediante una interfaz controlada, con comprobación de permisos. |
Un **intent** describe una operación o un mensaje. Puede dirigirse a un componente concreto o indicar una acción para la que el sistema localiza un componente compatible.
### Qué ocurre al cambiar de aplicación
Al crearse una actividad se ejecuta onCreate. onStart indica que se hace visible y onResume que pasa al estado de interacción activa. Con onPause puede permanecer parcialmente visible. onStop indica que deja de verse. El sistema puede destruirla y recrearla, por ejemplo ante un cambio de configuración.
Marta cambia a la cámara y el sistema recupera memoria terminando el proceso del visor. Al volver, el visor debe reconstruir el estado. No puede confiar en que se ejecutara onDestroy antes de la terminación. Para trabajo persistente diferible puede utilizarse el planificador WorkManager.
> Guarda el identificador de la incidencia para reconstruir la pantalla y conserva el borrador importante en almacenamiento persistente. El estado visual temporal y los datos del usuario tienen necesidades diferentes.

## iOS y la administración de móviles
iOS e iPadOS comparten la base Darwin y el núcleo XNU. Las aplicaciones de terceros se ejecutan en entornos aislados. La firma de código, las capacidades autorizadas y los permisos para datos o sensores limitan qué puede utilizar una aplicación.
### Qué cambia al salir de una pantalla
Una escena de la aplicación puede estar activa en primer plano, pasar a inactiva y quedar en segundo plano. El sistema puede conceder tiempo para terminar determinadas operaciones o planificar trabajo posterior. Cuando el proceso está suspendido conserva estado en memoria mientras el sistema lo permita, pero no ejecuta instrucciones. Puede terminarse para recuperar recursos.
| Necesidad | Consecuencia práctica |
| Reanudar una vista | Conservar estado suficiente para reconstruirla. En una aplicación con varias escenas puede haber vistas con estados diferentes. |
| Completar una tarea diferida | Usar los mecanismos de segundo plano que admite la plataforma. Solicitar una ejecución futura no garantiza una hora exacta. |
| Separar datos personales y de trabajo | En Android puede usarse un perfil de trabajo. En plataformas Apple se pueden gestionar aplicaciones y aplicar reglas al intercambio de datos administrados. |
La **gestión de dispositivos móviles (MDM)** permite distribuir perfiles, políticas y aplicaciones y consultar el estado permitido por el modo de inscripción. La capacidad de retirar solo datos corporativos o actuar sobre el dispositivo completo depende del régimen de gestión.
> Tanto Android como iOS pueden recuperar memoria de procesos que el usuario ya no está viendo. Mantener la aplicación entre las recientes no prueba que siga ejecutándose ni garantiza que se conserve el proceso.

## Resolver una incidencia de principio a fin
El visor de documentos responde con retraso desde la última actualización. El registro de incidencias mezcla mensajes como «se queda pensando», «desaparece la ventana» y «se reinicia el equipo». Antes de intervenir, hay que comprobar cuál de estos hechos se ha producido.
| Indicio | Primera interpretación y comprobación |
| El proceso consume mucha CPU y sigue respondiendo | Puede estar calculando. Comprueba carga por hilo y tamaño del documento. Un hilo saturado puede quedar disimulado por el promedio de varios núcleos. |
| Hay CPU libre y el visor no avanza | Puede esperar al disco, la red o un cerrojo. Comprueba estado de espera y recurso solicitado. Poca CPU no demuestra interbloqueo. |
| Se multiplican las lecturas de páginas y la sesión pierde fluidez | Comprueba presión de memoria y fallos que requieren E/S. Si el conjunto de trabajo no cabe, puede haber paginación excesiva. |
| Solo desaparece el visor | Puede haber terminado el proceso por una excepción o por una decisión del sistema. Comprueba su salida y el registro de aplicación. |
| Se detiene el sistema completo | En Linux, un kernel panic indica un fallo crítico del núcleo que impide seguir con normalidad. Puede producirse un reinicio según la configuración. En Windows, una parada crítica se conoce como bug check. |
### Dos pruebas de control
El mismo documento abre en otro equipo y los documentos pequeños abren en el primero. Al reducir las aplicaciones concurrentes dejan de darse lecturas constantes del área de intercambio. Cobra fuerza la hipótesis de presión de memoria. Una caída del núcleo exigiría evidencias de la parada del sistema.
> Distingue el síntoma observado, la hipótesis y la prueba que podría descartarla. La palabra «fallo» puede describir una traducción de memoria perfectamente recuperable o una parada crítica.

## Ponte a prueba
**1.** Una llamada al sistema regresa al mismo hilo sin ejecutar otro. ¿Qué ha ocurrido necesariamente en el modelo de dos modos? A. Cambio de proceso. B. Paso al núcleo. C. Lectura de disco. D. Sustitución de página.
**2.** Con páginas de 1.024 bytes se traduce la dirección virtual 2.100. Su página está en el marco 7. ¿Cuál es la dirección física? A. 7.168. B. 7.170. C. 7.220. D. 9.268.
**3.** Un hilo posee el cerrojo A y trata de obtener B. Otro posee B y espera A. Solo los propietarios pueden liberarlos y ninguno lo hará mientras espere. ¿Qué ocurre? A. Interbloqueo. B. Fallo de caché. C. Cambio de prioridad. D. Paginación excesiva.
**4.** Un servicio de systemd figura habilitado y en estado fallido. ¿Qué se deduce? A. Está ejecutándose. B. Debe estar deshabilitado. C. Es imposible. D. La configuración de activación y el estado actual son distintos.
### Corrección razonada
**1 · B.** Entrar al núcleo permite solicitar el servicio. El hilo puede volver sin bloqueo, sin otra tarea y sin acceder al disco.
**2 · C.** 2.100 = 2 × 1.024 + 52. Se conserva el desplazamiento. El marco comienza en 7 × 1.024 = 7.168. La dirección es 7.168 + 52.
**3 · A.** Cada hilo conserva un recurso exclusivo que el otro necesita. La espera forma un ciclo que ninguno puede resolver en las condiciones dadas.
**4 · D.** La habilitación configura relaciones de activación. La ejecución puede haber fallado. Consulta el estado y los eventos antes de atribuir la causa.

## Repaso
### Qué ha cambiado al entrar en el núcleo
**Modo usuario y modo núcleo.** Una llamada al sistema pide un servicio. Una excepción se vincula a la instrucción y una interrupción externa puede llegar desde un dispositivo. Cambiar de modo puede dejar al mismo hilo en ejecución.
**Proceso e hilo.** El proceso contiene el espacio de direcciones y los recursos. El hilo tiene contexto, registros y pila. Los hilos de un proceso comparten memoria y deben coordinar cambios.
| Hecho | Qué recordar |
| Espera disco | Bloqueado. Tras terminar la lectura pasa a preparado. Para ejecutar debe obtener procesador. |
| Sale porque consume su cuanto | Expulsión. Round Robin rota entre preparados. Con cuanto muy grande se aproxima al orden de llegada. |
| Se elige el trabajo más corto | SJF, sin expulsión en la variante clásica. SRTF considera el tiempo restante y puede desplazar al actual. |
| Nunca recibe turno mientras otros progresan | Inanición. El envejecimiento aumenta progresivamente la prioridad de quien espera. |
| Dos hilos actualizan un contador y se pierde una suma | Carrera. Protege la operación completa con exclusión mutua o utiliza una operación atómica. |
### Fórmulas y condiciones
Llegada en 2, primer uso de procesador en 5, final en 11 y cuatro unidades de cálculo sin bloqueos. Respuesta inicial 5 − 2 = 3. Retorno 11 − 2 = 9. Espera 9 − 4 = 5.
**Interbloqueo.** Exclusión mutua, retener mientras se espera, imposibilidad de retirar el recurso y espera circular. Ordenar las peticiones rompe el ciclo. El banquero comprueba seguridad antes de conceder.
> Un mutex tiene propietario. Un semáforo cuenta permisos. En tiempo real importa cumplir el plazo, incluso si una alternativa tiene mejor media.

## Memoria, ficheros y procesos de Unix
### Localiza el dato exacto
| Si preguntan por… | Responde |
| División fija o variable | Páginas fijas y marcos del mismo tamaño. Segmentos lógicos de longitud variable. Fragmentación interna en páginas y externa en asignación contigua variable. |
| Traducción reciente | La caché de traducciones (TLB) guarda asociaciones. Fallar en ella no obliga a leer disco. |
| ¿Está cargada? ¿Se ha usado? ¿Se ha escrito? | Presencia, referencia y modificación, respectivamente. Dirty bit indica escritura. |
| Víctima de sustitución | FIFO expulsa la primera cargada. LRU, la menos recientemente utilizada. Reloj usa segunda oportunidad. En FIFO más marcos pueden producir más fallos. |
| Lectura aplazada | Una solicitud asíncrona sigue pendiente hasta completarse. Una llamada no bloqueante puede simplemente avisar de que aún no hay datos. |
**Traducción de memoria.** Dirección 9.000 con páginas de 4.096 bytes. Cociente 2 y resto 808. Si corresponde al marco 4, dirección física 4 × 4.096 + 808 = 17.192.
### Cuatro nombres de llamada
fork crea un hijo. exec sustituye la imagen conservando el identificador de proceso. exit termina. wait recoge el estado. Un zombi ya terminó. Un huérfano perdió al padre original.
**Enlaces.** Duro, mismo inodo. Simbólico, ruta que puede quedar sin destino. El diario recupera consistencia. Una copia independiente conserva datos ante pérdida del soporte.
> Lectura vale 4, escritura 2 y ejecución 1. En un directorio x permite atravesar. Con 750 el propietario tiene las tres, el grupo lee y atraviesa y el resto carece de esos permisos.

## Reconocer plataforma y tarea
| Pista | Sistema o herramienta |
| Núcleo monolítico modular | Linux. systemctl consulta unidades y journalctl consulta sucesos en sistemas con systemd. Habilitado y activo son estados distintos. |
| Núcleo pequeño y servicios en procesos separados | Micronúcleo. Ejemplo, QNX Neutrino. |
| Núcleo NT | Windows planifica hilos por prioridad y puede expulsarlos. Las decisiones se activan por sucesos, sin un hilo planificador central permanente. |
| Darwin y núcleo XNU | macOS e iOS. El sistema de ficheros de Apple (APFS) ofrece clones e instantáneas. |
| JOB, EXEC y DD | Lenguaje de control de trabajos de z/OS. Trabajo, paso y definición de datos. |
### Windows en cuatro preguntas
¿Qué se está ejecutando? Get-Process. ¿Qué servicio está activo? Get-Service. ¿Qué ocurrió? Get-WinEvent. ¿Dónde se conserva la configuración? Registro.
En permisos de Windows, la lista discrecional autoriza o deniega y la lista de sistema permite definir auditoría. El formato FAT32 limita cada fichero a menos de cuatro gibibytes. NTFS admite permisos por objeto.
### Dos móviles, dos errores típicos
**Android.** Núcleo Linux, entorno de ejecución ART y aplicaciones aisladas. Una actividad puede dejar de verse sin que muera el proceso. Un servicio no crea automáticamente un hilo. No confíes en recibir siempre onDestroy.
**iOS.** Una escena puede pasar a segundo plano. Una aplicación suspendida no recibe tiempo de ejecución. El sistema puede terminar el proceso para recuperar memoria.
> Si solo falla una aplicación, investiga ese proceso. Un kernel panic en Linux o un bug check en Windows implica una parada crítica del sistema.

## Fuentes
[Programa · IX.4](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24839)
[INAP · 13, 14 y 69](https://www.inap.es/documents/59312/2194953/Cuestionario_GSI-L_INAP.pdf/c7f32350-c713-c77a-e5c0-4e5cdda130e5)
[OSTEP](https://pages.cs.wisc.edu/~remzi/OSTEP/)
[POSIX](https://posix.opengroup.org/)
[Procesos](https://man7.org/linux/man-pages/man2/fork.2.html)
[Hilos](https://man7.org/linux/man-pages/man7/pthreads.7.html)
[Memoria](https://docs.kernel.org/next/mm/page_tables.html)
[ext4](https://docs.kernel.org/filesystems/ext4/journal.html)
[Permisos](https://man7.org/linux/man-pages/man2/umask.2.html)
[Sistemas de ficheros](https://man7.org/linux/man-pages/man7/inode.7.html)
[systemctl](https://www.freedesktop.org/software/systemd/man/latest/systemctl.html)
[Planificación](https://man7.org/linux/man-pages/man7/sched.7.html)
[EEVDF](https://kernel.org/doc/html/latest/scheduler/sched-eevdf.html)
[Windows NT](https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/user-mode-and-kernel-mode)
[Prioridad](https://learn.microsoft.com/es-es/windows/win32/procthread/scheduling-priorities)
[Despacho](https://osm.hpi.de/bsArch/2005/Unit04/4.4_ThreadScheduling_2.pdf#page=6)
[Servicios](https://learn.microsoft.com/en-us/windows/win32/services/service-control-manager)
[ACL](https://learn.microsoft.com/en-us/windows/win32/secauthz/access-control-lists)
[Volúmenes](https://learn.microsoft.com/en-us/windows/win32/fileio/filesystem-functionality-comparison/)
[XNU](https://github.com/apple-oss-distributions/xnu)
[FreeBSD](https://www.freebsd.org/about/)
[Parada crítica](https://docs.kernel.org/admin-guide/sysctl/kernel.html)
[JCL](https://www.ibm.com/docs/en/zos-basic-skills?topic=collection-basic-jcl-concepts)
[QNX](https://www.qnx.com/developers/docs/8.0/com.qnx.doc.neutrino.sys_arch/topic/intro.html)
[Android](https://developer.android.com/guide/platform)
[Actividad](https://developer.android.com/guide/components/activities/activity-lifecycle)
[Aislamiento](https://source.android.com/docs/security/app-sandbox)
[iOS](https://support.apple.com/guide/security/security-of-runtime-process-sec15bfe098e/web)
[Ciclo de vida](https://developer.apple.com/documentation/UIKit/managing-your-app-s-life-cycle)
