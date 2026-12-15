# II.1 · Del dispositivo móvil al superordenador y la nube

## Qué ordenador necesita cada parte del servicio
Una brigada municipal fotografía desperfectos con el móvil. Una aplicación asigna un número a cada aviso y guarda las imágenes. Por la noche, un modelo reconstruye el estado del pavimento de toda la ciudad. El primer día de lluvias intensas se reciben diez veces más avisos de lo habitual.
En las cuatro situaciones hay programas que ejecutan instrucciones sobre datos. Lo que cambia es el recurso que más importa. En la calle se quiere terminar la jornada con batería. Al registrar interesa que varias personas reciban respuesta sin perder avisos. Para reconstruir el mapa interesa terminar antes de la mañana. Ante el pico de demanda hace falta ampliar la capacidad a tiempo.
### Mapa del tema
| Pregunta | Concepto que la resuelve |
| ¿Qué ocurre al capturar y enviar una foto? | Procesador, memoria, almacenamiento y entrada/salida. Tiempo de ejecución y movimiento de datos. |
| ¿Por qué hay equipos tan distintos? | Integración en un chip, ordenadores personales, servidores, grandes sistemas transaccionales y supercomputación. |
| ¿Cómo trabajan juntos varios procesadores? | Flujos de instrucciones y datos, memoria compartida, intercambio de mensajes y límites del paralelismo. |
| ¿Cómo crece el sistema? | Escalado vertical u horizontal, virtualización y reparto del trabajo entre nodos. |
| ¿Qué se contrata en la nube? | Capacidad bajo demanda, modelos de servicio y de despliegue. Responsabilidades del proveedor y del cliente. |
> Antes de comparar equipos define una medida de éxito. «Procesar el mapa en menos de dos horas» permite decidir si una ampliación sirve. «Tener más potencia» todavía no dice qué se quiere acelerar.

## El viaje de una fotografía
Un **bit** puede valer cero o uno. Un **byte** comprende ocho bits. Una imagen digital contiene números que representan intensidades y colores. Para girarla, reducirla o comprimirla se ejecuta una secuencia de instrucciones, el programa.
| Componente | Intervención en la tarea |
| Entrada y salida (E/S) | La cámara produce datos. La pantalla muestra el resultado y la interfaz de red lo envía. Los controladores permiten al sistema comunicarse con cada dispositivo. |
| Memoria principal | Contiene los datos e instrucciones en uso. La memoria de acceso aleatorio (RAM) habitual es volátil. Pierde su contenido al dejar de recibir alimentación. |
| Unidad central de procesamiento (CPU) | Ejecuta instrucciones y coordina operaciones con otras unidades. Puede encargar tareas a procesadores especializados. |
| Almacenamiento | Conserva la imagen al apagar el equipo. En un móvil es habitual usar memoria flash. |
| Interconexión | Transporta información entre unidades. Puede emplear buses compartidos y enlaces dedicados. La placa base ofrece soporte físico e interconexión para los componentes del ordenador. |
### Cuánto ocupa la imagen
Si hay 4.000 columnas y 3.000 filas de píxeles y cada píxel contiene tres canales de 8 bits, hay 12 millones de píxeles por 3 bytes. Resultan 36 millones de bytes, 36 megabytes (MB) decimales. Un mebibyte (MiB) son 1.048.576 bytes, así que el mismo contenido ocupa unos 34,33 MiB.
> El cálculo supone píxeles sin comprimir, sin relleno ni cabeceras. Un archivo comprimido de 4 MB puede exigir mucha más RAM al abrirlo. Guardar treinta fotos y editar treinta simultáneamente plantean necesidades distintas.

## Cómo se ejecuta una instrucción
La CPU dispone de **registros**, espacios muy pequeños y rápidos con los que opera directamente. Entre ellos, el contador de programa permite localizar la siguiente instrucción. La unidad de control dirige el trabajo y la unidad aritmético-lógica realiza operaciones como sumar, comparar y aplicar operaciones binarias.
### De la instrucción al resultado
Para aclarar una imagen hay que aumentar la intensidad de sus píxeles. En un modelo sencillo, el procesador busca la instrucción, la decodifica, obtiene operandos, ejecuta la operación y deposita el resultado. Si la intensidad vale 250 y se añaden 10, un programa que limite el valor a 255 debe hacer también esa comprobación.
La **arquitectura del repertorio de instrucciones (ISA)** define qué instrucciones y registros puede utilizar el software y con qué efectos. La **microarquitectura** decide cómo se realizan físicamente. Dos procesadores compatibles con el mismo programa pueden tener diferentes cachés, profundidades de segmentación y consumos.
| Distinción | Qué describe |
| Von Neumann y Harvard | En el modelo clásico de Von Neumann se comparte memoria para instrucciones y datos. Harvard los separa. Un diseño actual puede separar las cachés de instrucciones y datos y compartir la memoria principal. |
| RISC y CISC | Computadores con repertorio reducido o complejo de instrucciones. RISC favorece operaciones regulares y acceso a memoria mediante cargas y almacenamientos. CISC admite instrucciones más variadas y complejas. Las implementaciones modernas pueden traducirlas internamente a operaciones sencillas. |
> Arm y x86 son familias de arquitecturas. Linux y Windows son sistemas operativos. A la hora de instalar un ejecutable hay que comprobar ambas compatibilidades, además de las bibliotecas necesarias.

## Por qué más gigahercios no garantizan menos tiempo
Un reloj de 3 gigahercios (GHz) marca 3.000 millones de ciclos por segundo. El número de instrucciones que se completan en esos ciclos depende del programa y del procesador. **CPI** indica ciclos medios por instrucción e **IPC**, instrucciones por ciclo. Para los mismos totales y el mismo intervalo, uno es el inverso del otro.
### Comparación resuelta
El tiempo de CPU se obtiene multiplicando las instrucciones ejecutadas por el CPI y dividiendo entre la frecuencia en ciclos por segundo.
| Equipo y ejecución | Ciclos necesarios y tiempo |
| A, 3 GHz | 900 millones de instrucciones × 2 ciclos = 1.800 millones de ciclos. Al dividir por 3.000 millones salen 0,60 segundos. |
| B, 2 GHz | 1.000 millones de instrucciones × 1 ciclo = 1.000 millones de ciclos. Al dividir por 2.000 millones salen 0,50 segundos. |
B termina antes esta carga. La aceleración respecto a A vale 0,60 / 0,50 = 1,2. El tiempo disminuye en 0,10 / 0,60, aproximadamente un 16,7 %. La cantidad de trabajos iguales que se pueden terminar por segundo aumenta un 20 % si se mantienen esas condiciones.
### Tres formas de aprovechar mejor los ciclos
La **segmentación** o pipeline solapa etapas de instrucciones diferentes. Una CPU superescalar puede iniciar varias operaciones en un ciclo si hay recursos y las dependencias lo permiten. La predicción de saltos intenta anticipar qué camino seguirá el programa. Si falla, se descarta trabajo especulativo.
> Solapar etapas mejora el ritmo de salida una vez llena la cadena. Una instrucción individual sigue atravesando sus etapas. El tiempo que espera el usuario incluye además colas y E/S.

## Memoria rápida cerca de quien calcula
Una CPU necesita datos antes de operar. Si para cada suma tuviera que ir al almacenamiento, pasaría gran parte del tiempo esperando. La **jerarquía de memoria** combina niveles pequeños y rápidos con otros más amplios y de mayor latencia.
| Nivel | Para qué sirve |
| Registros | Operandos inmediatos de las instrucciones. |
| Cachés L1, L2 y L3 | Conservan copias de bloques llamados líneas. L1 suele ser la más cercana al núcleo. La última caché puede compartirse. Habitualmente usan RAM estática (SRAM). |
| RAM principal | Suele emplear RAM dinámica (DRAM), que necesita refresco periódico. Su capacidad permite mantener programas y conjuntos de datos mayores. |
| Almacenamiento persistente | Unidades de estado sólido (SSD) o discos magnéticos (HDD). Suelen ofrecer más capacidad y mayor latencia. |
La **localidad temporal** explica por qué conviene retener un contador utilizado muchas veces. La **localidad espacial** explica por qué se trae una línea completa al leer el primer píxel de una fila. Es probable que a continuación se lean los vecinos.
### Coste medio de un acceso
Consultar una caché lleva 2 nanosegundos y en el 5 % de los accesos se produce un fallo con 80 nanosegundos adicionales. El tiempo medio es 2 + 0,05 × 80 = 6 nanosegundos. Para cien consultas se pagan cien búsquedas y, en promedio, cinco penalizaciones.
> Si el enunciado aporta el tiempo total de un fallo, no vuelvas a sumar la consulta. Con 2 de acierto y 82 de fallo total, la media es 0,95 × 2 + 0,05 × 82 = 6.

## Mover datos también cuesta tiempo
La **latencia** es el tiempo que tarda una operación. El **ancho de banda** expresa la capacidad de transferencia por unidad de tiempo. El caudal útil indica cuánto se consigue transferir realmente. Para una petición pequeña puede dominar la espera inicial. En una copia grande importa mucho el caudal sostenido.
### Del dispositivo a la memoria
Un periférico puede notificar mediante una **interrupción** que ha terminado. Otra opción es el sondeo, en el que el procesador consulta periódicamente su estado. Con **acceso directo a memoria (DMA)** un controlador mueve bloques entre dispositivo y memoria tras la configuración inicial, sin que la CPU copie cada byte.
| Términos que aparecen juntos | Qué diferencia hay |
| PCI Express (PCIe) | Interconexión serie mediante enlaces con uno o varios carriles. Puede conectar una tarjeta gráfica, una tarjeta de red o una unidad de almacenamiento. |
| NVMe | Protocolo de acceso a memoria no volátil. Está diseñado para aprovechar colas y paralelismo de dispositivos rápidos. Es habitual sobre PCIe. |
| M.2 | Formato de módulo y conector. Según el equipo y la unidad puede admitir una interfaz de almacenamiento serie SATA o PCIe. La forma física por sí sola no determina el protocolo. |
### Una cifra engañosa
Con un caudal útil de 80 megabits por segundo, enviar 40 MB decimales lleva al menos 40 × 8 / 80 = 4 segundos. Si el resto del recorrido introduce 0,15 segundos fijos sin solaparse, el total será de 4,15 segundos.
> Si optimizar la compresión ahorra 50 milisegundos pero el envío ocupa cuatro segundos, mide primero cuántos bytes podrías dejar de transmitir.

## El móvil y el ordenador personal
En un móvil el procesador comparte un presupuesto de energía y de calor con la pantalla, la cámara y las comunicaciones. Un **sistema en un chip (SoC)** integra en un circuito varias funciones que en otros equipos pueden estar repartidas. Según el diseño incorpora núcleos de CPU, gráficos, tratamiento de imagen, controladores de memoria y comunicaciones.
### Qué se gana al especializar
| Unidad | Tarea en el teléfono de la brigada |
| CPU | Ejecuta el sistema operativo y la lógica que asocia una dirección al aviso. Un diseño heterogéneo puede combinar núcleos de alto rendimiento y núcleos eficientes, como en big.LITTLE de Arm. |
| Procesador de señal de imagen (ISP) | Transforma datos del sensor, por ejemplo ajustando color o reduciendo ruido. |
| Unidad de procesamiento gráfico (GPU) | Compone la vista del mapa y aplica operaciones similares a numerosos píxeles. |
| Unidad de procesamiento neuronal (NPU) | Acelera operaciones frecuentes en redes neuronales. Puede detectar defectos localmente si se dispone de un modelo compatible. |
Un ordenador personal de sobremesa suele ofrecer más posibilidades de ampliar memoria, refrigeración y tarjetas. En un portátil se negocian peso, autonomía y capacidad térmica. Una estación de trabajo prioriza cargas profesionales, por ejemplo diseño tridimensional con mucha memoria y gráficos especializados.
### Rendimiento sostenido
Un teléfono puede completar la primera imagen en un segundo y necesitar dos por imagen al calentarse y reducir su frecuencia. Para estimar una sesión de diez minutos conviene medir el ritmo mantenido tras el calentamiento.
> Procesar en el dispositivo reduce los bytes transmitidos y permite trabajar sin conexión. Procesar en un servidor facilita compartir recursos y sustituir un modelo grande. La decisión depende del consumo, el plazo y la conectividad.

## Servidores y sistemas transaccionales
Un **servidor** presta un servicio a otros programas, llamados clientes. El término también designa al equipo que aloja esos programas. Un ordenador puede prestar varios servicios y un servicio puede repartirse entre varios ordenadores.
| Formato físico | Qué lo caracteriza |
| Torre | Caja independiente. Puede instalarse sin bastidor. Es habitual cuando se necesitan pocos equipos. |
| En bastidor o rack | Se aloja en un armario normalizado. La altura se expresa en unidades U. Una U equivale a 44,45 mm. Un equipo de 2U consume dos posiciones verticales. |
| Cuchilla o blade | Módulo que se inserta en un chasis y suele compartir alimentación, refrigeración e interconexión. Aumenta la densidad y crea dependencias comunes. |
Un servidor de producción puede incorporar memoria con códigos de corrección de errores (**ECC**), fuentes redundantes, discos sustituibles en caliente y gestión remota independiente del sistema operativo. La sustitución en caliente permite intervenir sin apagar cuando el componente y el diseño lo admiten.
### Por qué sigue existiendo el mainframe
Un **mainframe** o gran sistema central está orientado a gestionar muchas operaciones concurrentes, gran volumen de E/S, continuidad y aislamiento de cargas. Puede registrar transacciones en tiempo real y, por lotes, liquidar millones de apuntes. La partición lógica permite dedicar recursos a entornos distintos dentro del mismo sistema.
> Clasificar por caja, por función y por carga son tres preguntas distintas. Un equipo de bastidor puede ser servidor de ficheros o nodo de cálculo. La computación de altas prestaciones describe un uso y una arquitectura, no el tamaño del chasis.

## Núcleos, hilos y aceleradores
Un **núcleo** es una unidad capaz de ejecutar instrucciones. Un **hilo** de software es una secuencia de ejecución que puede programarse. En una CPU multinúcleo pueden avanzar varios hilos a la vez. El **multihilo simultáneo (SMT)** permite que un mismo núcleo aproveche sus unidades de ejecución con instrucciones de varios hilos de hardware.
### Contar sin duplicar la potencia
Un servidor tiene dos zócalos ocupados, cada procesador dispone de ocho núcleos y cada núcleo admite dos hilos simultáneos. Hay 2 × 8 = 16 núcleos físicos. Con SMT habilitado y todos los recursos visibles, el sistema operativo ve 32 procesadores lógicos. Dos hilos del mismo núcleo comparten recursos, por lo que su rendimiento conjunto depende de la carga.
| Tecnología | Trabajo que suele aprovecharla |
| CPU | Decisiones irregulares, control y pocas operaciones que deben responder pronto. |
| GPU | Muchas operaciones similares sobre elementos diferentes. Si varios hilos de un grupo deben seguir caminos distintos, puede perderse eficiencia. |
| Circuito integrado de aplicación específica (ASIC) | Implementa funciones para un dominio concreto. Puede conseguir alta eficiencia a cambio de limitar el tipo de cálculo. |
| Matriz de puertas programable en campo (FPGA) | Permite reconfigurar la lógica digital después de fabricar el circuito. Sirve para diseñar recorridos de datos especializados. |
> Si la GPU tarda 10 milisegundos en calcular pero mover los datos de ida y vuelta consume 40, el tiempo total sin solapamiento es 50. Una CPU que tarde 35 en resolver todo el trabajo termina antes.

## La clasificación de Flynn
Un **flujo de instrucciones** es la secuencia de operaciones que sigue una unidad de ejecución. Un flujo de datos aporta los valores sobre los que se opera. Flynn combina una o varias secuencias de cada clase. En las siglas inglesas, S significa único, M múltiple, I instrucciones y D datos.
| Clase | Cómo reconocerla |
| SISD | Una secuencia de instrucciones, una de datos. Modelo escalar secuencial. Un procesador que aplica una suma a un valor cada vez sirve como ejemplo conceptual. |
| SIMD | Una secuencia de instrucciones aplicada a varios datos. Una suma vectorial eleva el brillo de varios píxeles con una sola instrucción. |
| MISD | Varias secuencias de instrucciones trabajan sobre un único flujo de datos. Es una categoría poco habitual. El mero hecho de tener varias etapas en una CPU no basta para atribuírsela. |
| MIMD | Varios procesadores siguen secuencias independientes sobre sus respectivos datos. Pueden ejecutar programas diferentes o el mismo programa en puntos distintos. |
### Una sola máquina puede encajar en varias filas
En el servidor hay un núcleo que recibe fotografías y otro que genera informes. A ese nivel hay MIMD. Dentro de uno de los núcleos, una instrucción vectorial suma ocho pares de valores. A ese nivel hay SIMD.
**SPMD** significa un programa, múltiples datos. Es una forma de escribir el software. Varios procesos arrancan el mismo programa y pueden tomar ramas diferentes según el lote asignado. Eso encaja en hardware MIMD. En GPU, **SIMT** significa una instrucción, múltiples hilos. Cada hilo tiene su propio estado y se agrupan para ejecutar instrucciones.
> En el examen identifica si cuentan instrucciones, programas o hilos. Compartir el binario de un programa no obliga a que todos ejecuten la misma instrucción en cada instante.

## Qué memoria ve cada procesador
Dentro de MIMD, la clasificación asociada a **Tanenbaum** distingue el acoplamiento entre procesadores. Pregunta si comparten memoria direccionable o si cada computador administra su propia memoria. En un segundo eje interesa si se conectan por un medio común o por una red conmutada.
| Organización | Cómo se intercambian resultados |
| Multiprocesador con memoria compartida | Las unidades pueden acceder a datos en un espacio de direcciones común. Hay que coordinar las escrituras y mantener una visión coherente de las copias en caché. |
| Multicomputador con memorias privadas | Cada computador maneja su propia memoria. Para comunicar un resultado se utilizan mensajes u otros mecanismos de comunicación entre nodos. |
Un bus compartido se disputa entre los participantes. Una interconexión conmutada puede ofrecer varios caminos simultáneos. Ninguno de estos dos nombres especifica por sí solo si el programa ve memoria común.
### Dos formas de acceder a memoria compartida
En **UMA**, acceso uniforme a memoria, el coste nominal de llegar a la memoria principal es comparable desde cualquier procesador. En **NUMA**, acceso no uniforme, depende de dónde esté situada la memoria respecto del procesador. La variante ccNUMA mantiene coherencia de caché entre los nodos.
Ejemplo. Dos procesadores ven la misma tabla. El primero tarda 80 nanosegundos en leer una página local y 140 en leer otra conectada al segundo. Si puede direccionar ambas directamente, encaja en NUMA. Si debe solicitar al otro programa que envíe los datos de su memoria privada, la organización es diferente.
> En multiprocesamiento simétrico (SMP) los procesadores desempeñan papeles equivalentes bajo un sistema operativo común. La simetría de funciones y la uniformidad de latencias contestan preguntas distintas.

## De varios nodos a un superordenador
Un **nodo** es una unidad de cómputo dentro de un sistema mayor. Puede contener varias CPU y GPU. La **computación de altas prestaciones (HPC)** combina recursos para resolver tareas de gran exigencia, como simular el tiempo atmosférico o reconstruir el pavimento de toda una ciudad.
| Organización | Qué se comparte y quién la gestiona |
| Clúster | Nodos conectados y coordinados para prestar un servicio o ejecutar trabajos. Un gestor puede reservar nodos y repartir tareas. Existen clústeres de cálculo, de reparto de carga y de alta disponibilidad. |
| Procesamiento masivamente paralelo (MPP) | Muchas unidades cooperan en un problema. Es habitual distribuir memoria y utilizar interconexiones especializadas para intercambiar resultados. |
| Malla de computación o grid | Federa recursos autónomos, incluso de instituciones distintas. Acuerda cómo localizar, autorizar y repartir trabajos. La malla mundial de cálculo de la Organización Europea para la Investigación Nuclear (CERN) combina centros de diversos países. |
### Programar una ejecución híbrida
Para reconstruir el mapa se asigna un distrito por proceso. La **interfaz de paso de mensajes (MPI)** ofrece operaciones para enviar, recibir y combinar datos entre procesos. Dentro de cada proceso, **OpenMP** permite expresar trabajo paralelo mediante directivas y repartir bucles entre hilos que comparten memoria. También incluye mecanismos para enviar trabajo a aceleradores.
Si cada distrito se procesa sin consultar a los demás, la coordinación cuesta poco. Si tras cada paso hay que intercambiar bordes con los distritos vecinos, la latencia de red y la espera al distrito más lento pueden dominar.
> Un superordenador moderno puede construirse como clúster. «Superordenador» señala la capacidad del sistema completo. «Clúster» describe la organización de sus nodos.

## Medir la ganancia de paralelizar
La **aceleración** con p unidades es el tiempo de una unidad dividido por el tiempo con p. La **eficiencia paralela** divide esa aceleración entre p. Si el mismo trabajo tarda 80 minutos con una unidad y 20 con ocho, la aceleración es 4 y la eficiencia es 4 / 8 = 50 %.
### La ley de Amdahl
De 100 minutos, 20 se emplean en leer y reunir resultados de forma estrictamente secuencial. Los otros 80 se pueden repartir. Con cuatro unidades ideales, esos 80 pasan a 20. Quedan 20 + 20 = 40 minutos. La aceleración es 100 / 40 = 2,5.
| Unidades | Tiempo ideal para el mismo problema |
| 1 | 20 + 80 = 100 minutos. |
| 4 | 20 + 80 / 4 = 40 minutos. |
| 8 | 20 + 80 / 8 = 30 minutos. |
| Límite al añadir unidades | Quedan 20 minutos. La aceleración no superará 100 / 20 = 5 bajo estas hipótesis. |
Para una fracción secuencial s, la aceleración ideal de Amdahl es 1 / [s + (1 − s) / p]. En el cálculo se ha supuesto reparto perfecto y coste adicional nulo. Con cinco minutos extra de comunicación en la ejecución de cuatro unidades, el resultado real sería 100 / 45, aproximadamente 2,22.
> **Escalado fuerte** significa mantener fijo el problema y aumentar recursos. En **escalado débil** se mantiene aproximadamente fijo el trabajo por unidad al aumentar el problema. La idea de Gustafson es aprovechar más procesadores para resolver problemas mayores en tiempo comparable.

## Qué revela una prueba de rendimiento
Una prueba normalizada o **benchmark** permite comparar equipos bajo condiciones definidas. El número solo sirve para interpretar la carga que se ha medido. Para un registro interesan las transacciones completadas por segundo y cuánto tarda cada respuesta. Para una simulación puede importar cuántas operaciones numéricas se realizan por segundo.
| Métrica | Qué mide |
| FLOPS | Operaciones en coma flotante por segundo. El prefijo tera (TFLOPS) multiplica por 10 elevado a 12 y peta (PFLOPS) por 10 elevado a 15. Conviene comparar a la misma precisión. |
| Rpeak | Pico teórico calculado a partir de la capacidad de las unidades de ejecución. |
| Rmax | Máximo rendimiento alcanzado en la prueba de referencia. La clasificación TOP500 utiliza la resolución de sistemas lineales densos mediante LINPACK de altas prestaciones. |
| IOPS | Operaciones de entrada y salida por segundo. Para comparar dispositivos hay que fijar tamaño, patrón de acceso y mezcla de lecturas y escrituras. |
### Comparar sin mezclar escalas
Un equipo obtiene 6 petaflops en la prueba y su pico teórico es de 10. Ha conseguido el 60 % del pico. Otro alcanza 5 sobre 6, es decir, un 83,3 %. El primero entrega más cálculo absoluto en esa prueba. El segundo se acerca más a su techo.
Una unidad de almacenamiento que complete 10.000 transferencias de 4.096 bytes por segundo mueve 40.960.000 bytes por segundo. Si cambia el tamaño de bloque y se mantienen las operaciones por segundo, cambia el volumen transferido.
> Una aplicación que espera datos de memoria puede desaprovechar una unidad de cálculo rápida. Antes de comprar procesadores, compara tiempo de cálculo, esperas, transferencias y sincronización.

## Crecer sin interrumpir el servicio
El **escalado vertical** aumenta los recursos de un equipo. El **horizontal** añade instancias que reparten la carga. En el primer caso puede bastar ampliar RAM. En el segundo hace falta decidir cómo distribuir peticiones, datos y sesiones entre instancias.
### El caso de las fotografías
Una instancia procesa 15 avisos por segundo. Durante una tormenta entran 50. En condiciones ideales se necesitan al menos cuatro instancias. Con cuatro se alcanzan 60. Si se pierde una quedan 45 y la cola crece en cinco avisos por segundo.
| Objetivo | Dimensionamiento con esa capacidad |
| Admitir 50 incluso si falla una | Instalar al menos cinco. Cuatro operativas ofrecen 60. |
| No superar el 70 % de la capacidad con 50 avisos | Cada instancia aporta 15 × 0,70 = 10,5 a ese objetivo. Se redondea 50 / 10,5 hacia arriba. Hacen falta cinco. |
| Cumplir ambas condiciones a la vez, también tras el fallo | Deben quedar cinco disponibles. Se provisionan seis. |
Un **balanceador** distribuye peticiones entre instancias disponibles. Si cada una guarda la única copia de la sesión, la pérdida de un nodo puede dejar al usuario sin continuidad. Un almacén de sesiones común y redundante permite que otra instancia atienda la petición.
La **replicación** mantiene copias de los datos. El **particionado** reparte subconjuntos, por ejemplo por distrito. Se pueden combinar para que cada partición tenga réplicas.
> Si la base de datos común solo admite 40 escrituras por segundo y cada aviso exige una, ninguna cantidad de servidores de entrada sostendrá 50. Una cola puede amortiguar el pico, pero necesitará tiempo para vaciarse.

## Virtualizar los recursos físicos
Una **máquina virtual (MV)** ofrece a un sistema operativo invitado procesadores, memoria y dispositivos virtuales. El **hipervisor** gestiona esa abstracción y reparte los recursos físicos. Un mismo servidor puede alojar varios invitados con núcleos de sistema operativo distintos.
| Diseño | Dónde se ejecuta |
| Tipo 1, nativo | El hipervisor controla directamente el hardware. Puede apoyarse en una partición privilegiada para administrar dispositivos. Es habitual en servidores. |
| Tipo 2, alojado | Se ejecuta sobre un sistema operativo anfitrión convencional, como otra aplicación. Es frecuente en laboratorios de escritorio. |
| Contenedor convencional | Aísla procesos y su entorno de ejecución compartiendo el núcleo del sistema que los hospeda. Puede funcionar dentro de una máquina virtual. |
La **virtualización completa** presenta una máquina que permite ejecutar un invitado sin modificar. En la **paravirtualización** el invitado coopera explícitamente con el hipervisor. Un invitado con virtualización asistida por hardware puede utilizar además controladores paravirtualizados de red y disco.
### Lo asignado y lo disponible
Cuatro máquinas virtuales con cuatro CPU virtuales cada una suman dieciséis procesadores presentados a los invitados. Si el anfitrión solo tiene ocho núcleos físicos, se ha asignado más capacidad lógica que núcleos. Si todas las cargas exigen procesador simultáneamente, competirán por él.
> La distinción entre tipo 1 y tipo 2 depende de la posición del hipervisor. La distinción entre virtualización completa y paravirtualización depende de cómo se presenta la máquina al invitado. Son criterios diferentes.

## Cuándo una infraestructura es nube
El Instituto Nacional de Estándares y Tecnología de Estados Unidos (**NIST**) define la computación en la nube como acceso por red, bajo demanda, a un conjunto compartido de recursos configurables que se pueden proporcionar y liberar rápidamente con poca intervención de gestión.
### Las cinco características de la publicación 800-145
| Característica | Cómo se reconoce en un supuesto |
| Autoservicio bajo demanda | El equipo solicita una máquina o espacio por sí mismo, sin que una persona del proveedor tramite cada alta. |
| Amplio acceso por red | Se usan mecanismos normalizados desde diferentes dispositivos. El acceso puede realizarse a través de una red privada. |
| Agrupación de recursos | El proveedor reúne capacidad para múltiples consumidores y la asigna dinámicamente. El cliente puede elegir una región sin conocer el servidor concreto. |
| Elasticidad rápida | Se amplía y se libera capacidad con rapidez según la demanda. Parte del ajuste puede ser automático. |
| Servicio medido | Se mide, controla e informa del uso, por ejemplo en horas de cómputo o volumen almacenado. Puede existir una tarifa fija. |
### Comparar dos ofertas
Un proveedor alquila un servidor físico remoto. Para ampliar memoria se abre un parte que resolverá la semana siguiente. Existe acceso por red, pero faltan indicios de autoservicio, agrupación y elasticidad. Otra oferta permite crear diez instancias desde un catálogo, retirarlas al finalizar un trabajo y consultar su consumo. Esos hechos sí apoyan el modelo de nube.
> La escalabilidad permite soportar más carga al incorporar recursos. La elasticidad adapta la dotación a la demanda, también cuando disminuye. Una plataforma capaz de crecer y que nunca libera recursos puede ser escalable y poco elástica.

## Qué administra el consumidor
El modelo de servicio indica la capa que entrega el proveedor. Para resolver una pregunta identifica primero qué recibe el cliente y después qué sigue configurando. En los tres modelos debe decidir qué datos incorpora y a quién autoriza.
| Modelo | Reparto habitual de tareas |
| Infraestructura como servicio (IaaS) | Se proporcionan cómputo, almacenamiento y redes. El consumidor instala o administra el sistema operativo invitado, el entorno de ejecución y la aplicación. |
| Plataforma como servicio (PaaS) | El consumidor despliega su código en un entorno gestionado por el proveedor. Conserva el control de la aplicación y las opciones de configuración disponibles. |
| Software como servicio (SaaS) | El consumidor utiliza una aplicación terminada. Gestiona cuentas, contenidos y ajustes permitidos. El proveedor opera la aplicación y las capas inferiores. |
### El mismo registro, tres contratos
Una unidad instala el sistema operativo y la base de datos en máquinas virtuales alquiladas. Consume IaaS. Otra entrega el código de su registro a un servicio que lo compila y ejecuta sobre un entorno gestionado. Consume PaaS. Una tercera accede al registro ya construido, crea perfiles y personaliza formularios. Consume SaaS.
El modelo de **funciones como servicio (FaaS)** permite aportar una función que se ejecuta al ocurrir un evento. Por ejemplo, al llegar una imagen se crea su miniatura. En la modalidad llamada serverless el proveedor se ocupa de la infraestructura de ejecución. Sigue habiendo servidores físicos.
> Una función bajo demanda y una base de datos administrada son ofertas habituales del mercado. Si se preguntan los tres modelos de la definición clásica del NIST, marca IaaS, PaaS y SaaS.

## Cómo se despliega y quién interviene
El modelo de despliegue atiende a quién puede utilizar la infraestructura y cómo se combina. No se deduce de la capa contratada. Un organismo puede disponer de infraestructura como servicio en una nube privada o contratarla en una pública.
| Despliegue según el NIST | Criterio |
| Privado | Uso exclusivo de una organización, que puede incluir varias unidades. Puede gestionarlo un tercero y estar fuera de las instalaciones propias. |
| Comunitario | Uso exclusivo de una comunidad de organizaciones con requisitos comunes, por ejemplo una misión o políticas compartidas. |
| Público | Disponible para el público general. Que la oferta sea abierta no significa que los datos de cada cliente se publiquen. |
| Híbrido | Combina infraestructuras de nube diferenciadas que conservan su identidad y se enlazan mediante tecnología que permite trasladar datos o aplicaciones. |
### Dos situaciones parecidas
Un organismo contrata correo a un proveedor y videoconferencia a otro, sin conexión entre ellos. Utiliza varios proveedores, estrategia llamada multinube. Ese dato por sí solo no demuestra un despliegue híbrido. Si su nube privada puede enviar trabajos y datos a otra pública durante los picos, hay una combinación híbrida.
### Los cinco actores del modelo de referencia
El **consumidor** utiliza el servicio. El **proveedor** lo presta. El **intermediario** puede integrar o combinar ofertas y negociar su uso. El **transportista** facilita la conectividad entre proveedor y consumidor. El **auditor** realiza una evaluación independiente del servicio, sus operaciones o sus controles.
> Las cinco características esenciales pertenecen a la definición del modelo. Los cinco actores pertenecen a su arquitectura de referencia. Son listas distintas aunque tengan el mismo número de elementos.

## De la solicitud a la puesta en servicio
Cuando se solicita un servidor a una nube, el **plano de control** recibe la petición, comprueba los permisos, selecciona recursos y registra la configuración. El **plano de datos** transporta el tráfico real de los usuarios. La orquestación coordina operaciones que dependen unas de otras, como crear red, conectar disco y arrancar máquina.
| Recurso | Qué se entrega al programa |
| Cómputo | Una máquina, un entorno para contenedores o una función. Hay que dimensionar CPU, memoria y posibles aceleradores. |
| Bloques | Un volumen que el sistema invitado puede tratar como disco y formatear. |
| Ficheros | Un espacio con directorios y rutas accesibles por varios clientes según el servicio y sus permisos. |
| Objetos | Contenido identificado por una clave junto con metadatos. Es útil para muchas fotografías que se recuperan individualmente. |
| Red | Direcciones, subredes, enrutamiento y distribución de conexiones. Los permisos de red y los de acceso a objetos se configuran por separado. |
### Reconocer OpenStack
OpenStack es un conjunto de servicios para construir nubes. **Keystone** gestiona identidad. **Nova** administra instancias de cómputo. **Glance** cataloga imágenes de máquinas. **Neutron** gestiona redes. **Cinder** proporciona almacenamiento de bloques y **Swift** almacenamiento de objetos.
> La imagen con la que arranca una máquina y la fotografía de una calle son imágenes en sentidos distintos. En OpenStack la primera corresponde al catálogo de Glance. La segunda puede guardarse como objeto en Swift.

## Caso resuelto de capacidad y disponibilidad
La brigada espera 50 avisos por segundo durante diez minutos. Cada aviso incluye una fotografía ya comprimida de 4 MB. Se exige confirmación rápida de recepción y se permite analizar las imágenes después.
### 1. Separar registro y análisis
La aplicación guarda el objeto, registra su identificador y genera una tarea pendiente. Confirma la recepción cuando ya dispone de una referencia persistente que permite continuar. Los trabajadores de análisis consumen la cola. Si se reintenta el mismo envío, un identificador de operación evita que la aplicación genere dos avisos.
### 2. Dimensionar datos y cola
| Magnitud | Resultado |
| Entrada útil | 50 × 4 = 200 MB por segundo, equivalentes a 1,6 gigabits por segundo. Un enlace de 1 gigabit por segundo no basta. |
| Espacio durante el pico | 50 × 600 = 30.000 imágenes. A 4 MB son 120.000 MB, es decir, 120 GB decimales antes de copias y metadatos. |
| Análisis a 40 fotos por segundo | Se acumulan 10 por segundo durante 600 segundos. Quedan 6.000. Sin nuevas entradas tardarán 150 segundos en procesarse. |
### 3. Pensar en la caída
En un proveedor que organiza una región geográfica en varias zonas de disponibilidad, se pueden repartir instancias entre zonas separadas. Comprueba también dónde están el registro, la cola y los objetos. Duplicar el frontal con una base de datos que depende de una sola zona deja una causa común de interrupción.
> Si la exigencia cambiara a «cada fotografía debe quedar analizada antes de confirmar», ya no serviría justificar los 40 análisis por segundo con una cola. La respuesta depende del compromiso adquirido.

## Ponte a prueba
**1.** Dos procesadores ven las mismas direcciones de memoria. Una lectura local suele ser más rápida que una remota. ¿Qué describe ese dato? A. UMA. B. NUMA. C. Dos memorias privadas sin direcciones comunes. D. MISD.
**2.** Una máquina física ejecuta un sistema operativo de escritorio. Dentro de él se instala una aplicación que aloja dos invitados. ¿Qué identifica la descripción? A. Contenedores sin núcleo propio. B. Hipervisor nativo. C. Hipervisor de tipo 2. D. Cómputo en malla.
**3.** De una tarea de 60 minutos, 12 son secuenciales. El resto se reparte perfectamente entre seis unidades. Sin otros costes, ¿cuánto tarda? A. 10 minutos. B. 12 minutos. C. 18 minutos. D. 20 minutos.
**4.** Tres organismos con requisitos comunes utilizan en exclusiva una plataforma gestionada que recibe su código. ¿Qué combinación encaja? A. Comunitaria y PaaS. B. Pública y SaaS. C. Privada de una sola organización e IaaS. D. Híbrida y SaaS.
### Corrección razonada
**1 · B.** La diferencia depende de la ubicación de la memoria. Se mantiene una visión compartida. MISD clasifica flujos de instrucciones y datos.
**2 · C.** El sistema operativo anfitrión ya existe y soporta al hipervisor como aplicación. El número de invitados no determina el tipo.
**3 · D.** Quedan 12 minutos sin dividir y 48 / 6 = 8 de trabajo paralelo. La aceleración es 60 / 20 = 3.
**4 · A.** Los requisitos y el uso exclusivo de varias organizaciones describen la comunidad. Aportar código a un entorno administrado identifica la plataforma.

## Repaso
### Qué cifra te están dando
| Pista | Operación |
| Tiempo de unidad central de procesamiento (CPU) | Instrucciones × ciclos medios por instrucción (CPI) / frecuencia en ciclos por segundo. Más gigahercios no garantizan menos tiempo. |
| Caché | Consulta + tasa de fallos × penalización adicional. Si el fallo ya incluye la consulta, pondera tiempos totales. |
| Transferencia | Convierte bytes a bits multiplicando por 8. Para 15 MB a 60 megabits por segundo hacen falta 2 segundos de transmisión ideal. |
| Aceleración | Tiempo inicial / tiempo final. Eficiencia paralela = aceleración / número de unidades. |
| Pico y prueba | Rpeak, techo teórico. Rmax, máximo medido en LINPACK. Un resultado de 4 sobre 5 representa el 80 % del pico. |
### Distingue las capas
**Arquitectura de instrucciones.** Lo que ve el programa. **Microarquitectura.** Cómo lo implementa el procesador. La segmentación solapa etapas. El multihilo simultáneo aprovecha recursos compartidos de un núcleo. Ocho núcleos con dos hilos cada uno presentan dieciséis procesadores lógicos.
**Registros, cachés, memoria principal, almacenamiento.** Reutilizar la misma variable es localidad temporal. Leer posiciones vecinas aprovecha localidad espacial. La memoria principal habitual pierde los datos al apagarse.
**Móvil.** Un sistema en un chip integra funciones. La unidad gráfica paraleliza cálculos similares. La neuronal acelera operaciones de redes neuronales. Para una carga larga importa el límite térmico.
> Torre, bastidor y cuchilla son formatos. Un mainframe prioriza transacciones y entrada/salida. Un superordenador busca capacidad de cálculo. El mismo formato físico puede alojar servicios distintos.

## Paralelismo y crecimiento
### La regla de Flynn
S significa uno y M varios. El primer par cuenta flujos de instrucciones (I) y el segundo, flujos de datos (D).
| Siglas | Imagen para recordar |
| SISD | Una secuencia procesa un flujo de datos. |
| SIMD | Una operación vectorial sobre muchos valores. |
| MISD | Varias secuencias sobre el mismo flujo de datos. Poco habitual. |
| MIMD | Varios procesadores avanzan de forma independiente. Pueden ejecutar el mismo programa con datos distintos. |
**Tanenbaum.** Dentro de MIMD distingue multiprocesador con memoria compartida y multicomputador con memoria privada. Bus o conmutación describen la interconexión.
**Acceso uniforme (UMA)** frente a **no uniforme (NUMA)**. En NUMA la memoria puede ser común y la distancia importar. Una interfaz de paso de mensajes (MPI) comunica procesos. OpenMP permite trabajo paralelo entre hilos sobre memoria compartida.
### Dos cálculos de examen
De 40 segundos, 10 se ejecutan en serie. Con cinco unidades ideales, 10 + 30 / 5 = 16 segundos. Aceleración 2,5. Eficiencia 50 %. Límite de Amdahl 40 / 10 = 4. Problema fijo, escalado fuerte. Trabajo fijo por unidad, escalado débil.
A 12 peticiones por segundo por servidor, hacen falta cuatro para atender 40. Para mantener esas 40 tras perder uno, hacen falta cinco si no hay otros límites.
> Vertical, más capacidad por nodo. Horizontal, más nodos. Replicar conserva copias. Particionar reparte datos. Elasticidad implica poder reducir también. Un clúster coordina nodos. Una malla federa recursos autónomos.

## Nube en tres preguntas
### 1. ¿Cumple el modelo?
Según el Instituto Nacional de Estándares y Tecnología de Estados Unidos (NIST), busca cinco rasgos. Autoservicio bajo demanda, amplio acceso por red, recursos agrupados, elasticidad rápida y servicio medido. Un servidor remoto alquilado no demuestra por sí solo esos rasgos.
### 2. ¿Qué entrega el proveedor?
| Objeto del contrato | Capa de servicio |
| Capacidad y máquinas virtuales. El cliente administra el sistema invitado. | Infraestructura como servicio (IaaS). |
| Entorno gestionado. El cliente aporta la aplicación. | Plataforma como servicio (PaaS). |
| Aplicación acabada. El cliente administra contenidos y usuarios. | Software como servicio (SaaS). |
### 3. ¿Quién usa la infraestructura?
Una organización en exclusiva, privada. Una comunidad con requisitos compartidos, comunitaria. Oferta al público, pública. Dos nubes diferenciadas y enlazadas para trasladar datos o aplicaciones, híbrida. Contratar a varios proveedores no demuestra por sí solo esa integración.
### Repasa sin mezclar conceptos
**Hipervisor.** Tipo 1 sobre hardware. Tipo 2 sobre un sistema anfitrión. La máquina virtual dispone de sistema invitado. El contenedor convencional comparte núcleo.
**OpenStack.** Keystone identifica, Nova ejecuta, Glance cataloga imágenes de máquinas, Neutron conecta, Cinder proporciona bloques y Swift objetos.
**Actores de referencia.** Consumidor, proveedor, intermediario, transportista y auditor. El intermediario combina servicios. El transportista aporta conectividad.
> Pregunta rápida. Un proveedor externo opera una plataforma exclusiva para una sola organización que despliega su código. Corresponde a PaaS en nube privada. La ubicación externa no la convierte en pública.

## Fuentes
[Programa · IX.4](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24839)
[INAP · 11, 12 y 81](https://www.inap.es/documents/59312/2194953/Cuestionario_GSI-L_INAP.pdf/c7f32350-c713-c77a-e5c0-4e5cdda130e5)
[Intel](https://www.intel.com/content/www/us/en/developer/articles/technical/intel64-and-ia32-architectures-optimization.html)
[Arm](https://www.arm.com/technologies/big-little)
[Cachés](https://www.cs.cornell.edu/courses/cs3410/2025sp/notes/caches.html)
[Discos](https://www.kingston.com/es/ssd/ssd-faq)
[IBM](https://www.ibm.com/think/topics/mainframe)
[NVIDIA](https://docs.nvidia.com/cuda/cuda-programming-guide/01-introduction/programming-model.html)
[LLNL · Paralelismo](https://hpc.llnl.gov/documentation/tutorials/introduction-parallel-computing-tutorial)
[Tanenbaum · Taxonomía](https://osm.hpi.de/mds/2008/mds01_introduction.pdf#page=6)
[Linux · NUMA](https://docs.kernel.org/admin-guide/mm/numa_memory_policy.html)
[MPI](https://www.mpi-forum.org/docs/)
[OpenMP](https://www.openmp.org/specifications/)
[Amdahl](https://www-inst.eecs.berkeley.edu/~n252/paper/Amdahl.pdf)
[TOP500](https://top500.org/project/linpack/)
[CERN](https://home.cern/science/computing/grid/)
[NIST · Virtualización](https://csrc.nist.gov/pubs/sp/800/125/final)
[SP 800-145](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf)
[SP 500-292](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication500-292.pdf)
[Azure](https://learn.microsoft.com/es-es/azure/security/fundamentals/shared-responsibility)
[Zonas](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-availability-zones.html)
[OpenStack](https://docs.openstack.org/install-guide/openstack-services.html)
