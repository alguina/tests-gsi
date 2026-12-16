# II.8 · Modelos OSI y TCP/IP, direcciones y rutas

## Cómo llega una página desde otra red
Un equipo de una oficina solicita una página a un servidor situado en otra red. En la mesa de al lado hay una impresora conectada a la misma red local. Para contactar con la impresora, el equipo puede entregarle los datos directamente. Para contactar con el servidor remoto necesita una primera máquina que los reenvíe.
Hay tres preguntas diferentes. ¿A qué aplicación se entregan los datos al final? ¿Qué dirección identifica al destino a través de varias redes? ¿Qué equipo recibe la transmisión inmediata? El puerto, la dirección de Internet y la dirección de enlace contestan, respectivamente, a esas preguntas en el ejemplo.
### Mapa de estudio
| Decisión | Recorrido |
| Repartir funciones | Modelo de interconexión de sistemas abiertos, OSI. Capas, servicios, interfaces y protocolos. |
| Seguir los datos | El protocolo de control de transmisión (TCP) y el protocolo de Internet (IP). Encapsulación, enlace, red, transporte y aplicación. |
| Identificar una red | Direcciones binarias, máscaras, prefijos, subredes y direcciones especiales de las versiones 4 y 6 de IP. |
| Elegir el siguiente salto | Resolución de direcciones, puerta de enlace, tabla de rutas y coincidencia de prefijo más largo. |
| Saber cómo aparecen las rutas | Rutas conectadas, estáticas y protocolos de encaminamiento dentro de una organización o entre organizaciones. |
> Usaremos redes reservadas para documentación. Los cálculos son los mismos que en una red real. No hace falta enviar tráfico ni conocer la configuración de tu equipo.

## Qué es una capa y qué problema resuelve
Una red conecta sistemas para intercambiar datos. Un equipo final, también llamado **host**, origina o recibe comunicaciones. Un dispositivo intermedio puede reenviarlas. Una **arquitectura por capas** agrupa funciones relacionadas y establece qué recibe y qué entrega cada nivel.
Supongamos que un programa quiere enviar una serie de bytes en orden. Un byte de ocho bits se llama octeto. Un bit es un dígito binario, 0 o 1. Al programa le interesa recibir el mismo contenido aunque durante el trayecto se pierda alguna parte.
| Concepto | Pregunta y ejemplo |
| Servicio | ¿Qué ofrece la capa inferior a la superior? Por ejemplo, entregar un flujo de bytes ordenado o comunicar el fallo de la conexión. |
| Interfaz | ¿Cómo se solicita localmente ese servicio? Puede haber operaciones para abrir, enviar, recibir y cerrar. |
| Protocolo | ¿Qué reglas siguen las entidades del mismo nivel en extremos distintos? Por ejemplo, numerar bytes e indicar cuál se espera recibir. |
Una **entidad** es la parte activa que realiza las funciones de una capa. Las entidades homólogas aplican las mismas reglas de comunicación. Su relación es lógica. Para que los bits viajen de verdad, cada una depende de las capas inferiores de su sistema.
### Cambio que no debería romper el servicio
Al pasar de un cable de red a un enlace inalámbrico cambian las señales y las reglas locales. Una aplicación que sigue recibiendo el mismo servicio de transporte puede conservar sus operaciones.
> En un dibujo por niveles, busca las interfaces en los límites verticales de la pila y los protocolos entre entidades homólogas. Cada nivel puede usar varios protocolos.

## Los siete niveles de OSI
La Organización Internacional de Normalización, **ISO**, describe el modelo de referencia de interconexión de sistemas abiertos, **OSI** por Open Systems Interconnection. La recomendación X.200 de la Unión Internacional de Telecomunicaciones recoge el mismo modelo básico. Sirve para situar funciones y razonar sobre sus límites.
| Nivel | Función central | Pregunta que lo identifica |
| 7 | Aplicación | ¿Qué servicio de comunicación requiere la aplicación, como transferir archivos? |
| 6 | Presentación | ¿En qué sintaxis se representan los datos para que ambos extremos los interpreten? |
| 5 | Sesión | ¿Cómo se organiza el diálogo y en qué punto se puede resincronizar? |
| 4 | Transporte | ¿Cómo se intercambian datos entre los extremos con la calidad de servicio requerida? |
| 3 | Red | ¿Por qué redes y sistemas intermedios se alcanza el destino? |
| 2 | Enlace de datos | ¿Cómo se entregan tramas a través de un enlace? |
| 1 | Físico | ¿Qué señales representan los bits en el medio de transmisión? |
### Aprender el orden en ambas direcciones
Al enviar desde una aplicación se desciende del 7 al 1. Al recibir en el destino se asciende del 1 al 7. Un equipo intermedio que solo reenvía paquetes no necesita ejecutar la aplicación de los extremos para decidir por dónde enviarlos.
> De abajo arriba, los tres primeros niveles llevan los datos por la infraestructura. El cuarto enlaza los extremos. Los tres superiores organizan el diálogo, acuerdan la representación y dan servicio a la aplicación. «Usuario» no añade un octavo nivel.

## Niveles 1 y 2 · bits y tramas
El nivel **físico** concreta cómo se transmite un flujo de bits. Interesan las señales eléctricas, ópticas o de radio, los conectores, los tiempos y la velocidad de señalización. No interpreta una dirección de destino de la aplicación.
El nivel de **enlace** delimita grupos de bits llamados tramas. Puede identificar al emisor y al destinatario locales, gestionar el acceso al medio y detectar errores. Determinadas tecnologías también recuperan errores localmente. Esas capacidades varían según el enlace.
### Ejemplo con Ethernet
Ethernet es una familia de tecnologías de red local. En una trama Ethernet ordinaria las direcciones de control de acceso al medio, **MAC** por Media Access Control, tienen 48 bits. Se suelen escribir como seis parejas hexadecimales. Cada pareja representa un octeto. Un ejemplo local es 02:00:00:00:00:0A.
La trama incluye información para reconocer el tipo de contenido y una secuencia de comprobación, **FCS** por Frame Check Sequence. En Ethernet se calcula mediante un código de redundancia cíclica, CRC. Permite detectar alteraciones accidentales. Una comprobación correcta no demuestra por sí sola el origen de la información.
| Equipo clásico | Qué información utiliza |
| Repetidor o concentrador físico | Regenera o replica señales. No elige un puerto según una tabla de direcciones MAC. |
| Puente o conmutador de enlace | Aprende direcciones de origen y reenvía según la dirección de destino dentro del ámbito de enlace. |
> Un conmutador de nivel 2 se pregunta dónde está la dirección MAC. Un dispositivo que también encamina paquetes puede desempeñar funciones de otro nivel.

## Niveles 3 y 4 · red y transporte
El nivel de **red** permite comunicar sistemas a través de distintos enlaces. Usa direcciones lógicas y decide cómo hacer avanzar un paquete. Un encaminador o router conecta redes y toma decisiones de reenvío. El protocolo de Internet, IP por Internet Protocol, desempeña esta función en la arquitectura de Internet.
El nivel de **transporte** ofrece comunicación a los usuarios del servicio de transporte en los extremos. Puede repartir datos, recomponerlos, controlar el ritmo y recuperar pérdidas según el protocolo elegido. En Internet utiliza números de puerto para distinguir aplicaciones.
### Un equipo y dos conversaciones
El mismo portátil descarga una página y realiza una consulta de nombres. Ambos intercambios pueden utilizar la misma dirección IP local y la misma puerta de enlace. Para entregar los datos al proceso apropiado, el sistema distingue el protocolo de transporte y los extremos de cada comunicación.
| Problema del enunciado | Función relevante |
| Elegir una salida que lleve hacia otra red | Nivel 3. Consulta de destinos y rutas. |
| Entregar a la conversación correcta en el equipo final | Nivel 4. Multiplexación al compartir el servicio inferior y separación o desmultiplexación al recibir. |
| Detectar que faltan bytes y retransmitirlos entre los extremos | Transporte fiable de extremo a extremo. Puede coexistir con mecanismos locales de enlace. |
> La palabra «error» aparece en varios niveles. Para elegir la capa mira qué se protege. Un enlace, un paquete, un flujo entre extremos o un diálogo con puntos de recuperación plantean problemas distintos.

## Niveles 5, 6 y 7 · organizar el intercambio
Imagina el intercambio de un expediente con cien secciones. Las dos partes quieren decidir cuándo puede intervenir cada una, entender los caracteres recibidos y solicitar un documento por su nombre.
| Capa | Responsabilidad en el ejemplo |
| Sesión, 5 | Organizar el diálogo y sincronizarlo. Si se establecen puntos de sincronización, las partes pueden coordinar una reanudación a partir de uno conocido. |
| Presentación, 6 | Acordar la representación que viaja. Una misma información puede expresarse con distintas codificaciones y transformaciones, incluida la compresión. |
| Aplicación, 7 | Proporcionar funciones de comunicación a los procesos de aplicación, por ejemplo solicitar la transferencia de un documento. |
### Distinguir la recuperación de una sesión
Si falta el byte 2.001 de un flujo fiable de Internet, el transporte puede recuperarlo sin que la aplicación conozca la pérdida. Si hay que volver al punto de diálogo acordado tras terminar la sección 20, la pista conceptual es sesión.
Un texto recibido completo pero interpretado con una codificación equivocada ilustra un problema de representación. Si el documento solicitado ya no existe y el servidor lo comunica correctamente, la comunicación puede haber funcionado en todos los niveles inferiores.
> Compresión y cifrado suelen ilustrar transformaciones de presentación en preguntas de funciones OSI. En sistemas reales se aplican también en otros niveles. Clasifica una función según el modelo que pregunte el enunciado. El nombre comercial de un protocolo no basta para atribuirle una capa OSI exclusiva.

## Interfaces y primitivas de servicio
Un **punto de acceso al servicio**, SAP por Service Access Point, es el lugar conceptual en que una entidad utiliza el servicio de la capa inferior. Una primitiva describe una interacción en esa frontera. El modelo no obliga a convertir cada primitiva en un mensaje de red.
### Un intercambio confirmado
Una parte A solicita establecer una relación con B. En el modelo distinguimos a cada usuario local de su proveedor de servicio. Lee la secuencia por orden temporal.
| Primitiva | En qué lado y en qué sentido |
| 1. Request, solicitud | El usuario A pide a su proveedor que inicie la operación. |
| 2. Indication, indicación | En el otro extremo el proveedor comunica al usuario B que hay una petición. |
| 3. Response, respuesta | El usuario B comunica al proveedor su decisión. |
| 4. Confirm, confirmación | En el primer extremo el proveedor entrega al usuario A el resultado. |
En una transferencia **no confirmada** típica se modelan solicitud e indicación. En el ejemplo confirmado se emplean las cuatro. Confirmar puede comunicar un rechazo. Lo importante es que A reciba el resultado.
### Qué es lo que viaja
Entre solicitud e indicación las entidades proveedoras pueden intercambiar uno o varios mensajes según el protocolo. Una operación interna de la interfaz y una unidad de datos transmitida cumplen funciones distintas.
> Si te preguntan quién emite Response, elige al usuario llamado. Si te preguntan quién recibe Confirm, elige al solicitante. Indication y Confirm van del proveedor al usuario en lados distintos.

## Encapsular y desencapsular
En la frontera entre dos niveles, la información que se entrega para que una capa la transporte es una **unidad de datos de servicio**, SDU por Service Data Unit. La unidad que maneja el protocolo de esa capa se llama **unidad de datos de protocolo**, PDU por Protocol Data Unit.
La capa incorpora información de control, por ejemplo direcciones, numeración o comprobación de errores. Se suele colocar en una cabecera y, en algunos casos, también al final. Al bajar un nivel, la unidad ya formada puede ser el contenido que el siguiente debe transportar.
### Un ejemplo sin divisiones ni agrupaciones
| Paso en el emisor | Unidad resultante |
| La aplicación aporta 200 octetos | Datos de aplicación. |
| El transporte añade 20 octetos de cabecera | Un segmento de 220 octetos en el ejemplo. |
| IP añade 20 octetos | Un paquete de 240 octetos. |
| Ethernet añade 14 octetos de cabecera y 4 de comprobación | Una trama de 258 octetos, sin etiquetas adicionales ni contar el preámbulo o los intervalos entre tramas. |
En el receptor se interpretan los campos pertinentes y se entrega el contenido al nivel superior. Si el transporte divide los datos en varias unidades o agrupa varios envíos, deja de haber una relación uno a uno entre lo entregado y lo transmitido.
> Una cabecera se cuenta una vez por cada unidad que la lleva. Para obtener el rendimiento útil del ejemplo, 200 / 258 ≈ 77,52 % de los octetos de la trama pertenecen a los datos iniciales.

## La arquitectura de Internet
**TCP/IP** recibe su nombre del protocolo de control de transmisión, TCP por Transmission Control Protocol, y del protocolo de Internet, IP. Designa una familia mucho más amplia. Los documentos técnicos de la serie RFC, Request for Comments, especifican numerosos protocolos y requisitos de Internet.
El esquema clásico de cuatro capas se reconoce en los requisitos para equipos de Internet de la RFC 1122 y la RFC 1123. La correspondencia con OSI es funcional y aproximada.
| Internet | Niveles OSI aproximados | Ejemplos y función |
| Aplicación | 5, 6 y 7 | Aplicaciones web, resolución de nombres, formatos y gestión del diálogo que necesite el servicio. |
| Transporte | 4 | TCP y UDP, protocolo de datagramas de usuario, distinguen extremos de transporte y ofrecen distintas garantías. |
| Internet | 3 | IP lleva paquetes entre redes. ICMP, protocolo de mensajes de control de Internet, comunica determinadas incidencias y permite diagnósticos. |
| Enlace o acceso a red | 1 y 2 | Reglas y medios para transportar paquetes por el enlace concreto. Ethernet es un ejemplo. |
### Por qué también aparecen cinco capas
Muchos textos docentes separan enlace y físico. Obtienen aplicación, transporte, red, enlace y físico. Si un test pide el modelo de cuatro niveles, reúne esos dos últimos. Si pide OSI, separa además sesión y presentación.
> En Internet no desaparece la necesidad de representar datos u organizar conversaciones. Las aplicaciones y las bibliotecas pueden resolver esas funciones sin dos capas independientes que se llamen sesión y presentación.

## Un nombre, dos direcciones y varios puertos
La persona escribe portal.example. El sistema de nombres de dominio, **DNS**, permite consultar información asociada al nombre. Un registro A contiene una dirección IPv4 y uno AAAA una dirección IPv6. Un nombre puede tener varias direcciones y una dirección atender a varios nombres.
La aplicación elige una dirección. Al servicio remoto le corresponde un número de puerto. El equipo cliente utiliza también un puerto local. Una dirección IP y un puerto identifican un extremo de transporte dentro del protocolo elegido.
### Dos conexiones simultáneas
| Dato | Conexión 1 | Conexión 2 |
| Transporte | TCP | TCP |
| Origen | 192.0.2.10, puerto 52001 | 192.0.2.10, puerto 52002 |
| Destino | 198.51.100.20, puerto 443 | 198.51.100.20, puerto 443 |
El conjunto de protocolo, dirección y puerto de origen y dirección y puerto de destino forma una **quíntupla**. La diferencia en los puertos de origen basta para distinguir estas conversaciones. Al volver los datos se invierte el sentido de los extremos.
### Rangos de la autoridad de números de Internet
La autoridad de asignación de números de Internet (IANA) distingue puertos de sistema, 0–1023, de usuario, 1024–49151, y dinámicos o privados, 49152–65535. El 0 está reservado. El intervalo efímero elegido por un sistema puede variar. TCP y UDP tienen espacios de puertos distintos.
> Un socket es una abstracción local para comunicarse. Un servidor puede escuchar en un puerto y aceptar muchas conexiones con ese mismo puerto local. El resto de los datos de cada conexión permite separarlas.

## Dos servicios de transporte
**TCP** ofrece una conexión bidireccional con entrega fiable y ordenada de un flujo de bytes mientras pueda mantener la comunicación. Si es imposible continuar, puede informar del fallo. No conserva las fronteras entre las escrituras de la aplicación.
**UDP**, User Datagram Protocol, transporta unidades independientes llamadas datagramas. Conserva los límites de cada datagrama que entrega. No establece por sí solo una conexión ni aporta confirmación, retransmisión, ordenación o control de congestión.
| Aspecto | TCP | UDP |
| Unidad y cabecera | Segmento. Cabecera mínima de 20 octetos. Puede incluir opciones. | Datagrama. Cabecera de 8 octetos. |
| Campos | Puertos, secuencia, acuse, longitud de cabecera, indicadores, ventana, suma de comprobación y puntero urgente, entre otros. | Puertos de origen y destino, longitud total de UDP y suma de comprobación. Cuatro campos de 16 bits. |
| Uso | Transferencias que requieren un flujo ordenado. Ejemplo, una conexión web con el protocolo de transferencia de hipertexto (HTTP) en su versión 1.1. | Mensajes independientes o base para otro protocolo. Ejemplo, muchas consultas DNS. |
### Deducción práctica
Una aplicación escribe «AB» y luego «CD» en TCP. El receptor podría leer «A» y después «BCD». La aplicación debe definir cómo delimita sus mensajes. En UDP, dos datagramas recibidos conservan sus límites, aunque uno pueda llegar antes que el otro o perderse.
> QUIC es un protocolo de transporte que emplea datagramas UDP y proporciona, entre otras funciones, flujos fiables y control de congestión. HTTP/3, la tercera versión principal de HTTP, utiliza QUIC. Una capa superior puede añadir garantías.

## TCP · conexión, secuencia y acuses
Antes de transferir datos, los extremos sincronizan números iniciales de secuencia. Usaremos una apertura ordinaria sin datos iniciales. **SYN** solicita sincronización. **ACK** indica que es válido el campo de acuse de recibo.
| Paso | Campos relevantes y explicación |
| Cliente a servidor | SYN con secuencia 100. El cliente anuncia su número inicial. |
| Servidor a cliente | SYN y ACK, secuencia 700 y acuse 101. El servidor anuncia su propio inicio y reconoce el del cliente. |
| Cliente a servidor | ACK, secuencia 101 y acuse 701. Se reconoce el inicio del servidor. |
### La regla del siguiente byte
SYN consume una posición de secuencia. El cliente envía ahora 300 bytes numerados del 101 al 400, ambos incluidos. Si llegan seguidos, el receptor acusa **401**. El acuse acumulativo señala el siguiente número esperado, no el del último byte recibido.
Si se pierde el segmento que empieza en 401 y llegan bytes posteriores, el receptor puede seguir indicando 401. El emisor puede retransmitir por expiración del temporizador o al detectar indicios de pérdida en los acuses.
### Cierre
**FIN** comunica que ya no se enviarán más datos en ese sentido y también consume una posición. Como cada sentido se cierra por separado, pueden verse cuatro segmentos de cierre, aunque algunos combinarán funciones. Un ACK sin datos ni SYN ni FIN no consume posición. **RST** reinicia abruptamente la conexión.
> Que el transporte acuse los bytes de una petición acredita recepción en ese nivel. No demuestra que el servidor haya grabado la solicitud en su base de datos.

## Flujo, congestión y tamaño del segmento
El emisor necesita saber si el receptor tiene espacio y si el camino permite enviar más datos. Son dos restricciones complementarias.
| Mecanismo | Qué protege |
| Control de flujo | El receptor anuncia cuánto puede aceptar. Esa ventana de recepción se suele abreviar rwnd. |
| Control de congestión | El emisor ajusta la ventana de congestión, cwnd, según las señales de la red. Evita mantener un ritmo que desborde el camino. |
### Un límite con dos ventanas
El receptor ofrece 24.000 bytes. El emisor tiene una ventana de congestión de 10.000. En el modelo simplificado, puede haber hasta el menor valor, 10.000, en tránsito sin confirmar. Si ya hay 6.000 pendientes, el margen inmediato es 4.000. Sumar las dos ventanas carece de sentido.
### ¿Cuánto cabe en un segmento?
La **unidad máxima de transmisión**, MTU por Maximum Transmission Unit, limita aquí el tamaño del paquete IP que el enlace puede transportar sin fragmentarlo. El **tamaño máximo de segmento**, MSS por Maximum Segment Size, se refiere a datos de TCP, excluidas las cabeceras IP y TCP.
En Ethernet con MTU de 1.500 octetos, 20 de cabecera IPv4 y 20 de TCP, caben 1.460 de datos en un segmento sin opciones. Con cabecera base IPv6 de 40 y TCP de 20, caben 1.440. Las opciones o cabeceras adicionales pueden reducir la carga efectiva.
> Las cabeceras y la comprobación de la propia trama Ethernet quedan fuera de esos 1.500. Una ventana limita los datos pendientes de confirmación. El tamaño de segmento limita cuánto se incluye en una unidad.

## IPv4 · leer una cabecera
IP presta un servicio de datagramas de mejor esfuerzo. Se intenta reenviar cada paquete sin reservar previamente un circuito ni prometer entrega, orden o ausencia de duplicados. IPv4 es la versión 4. Cada una de sus direcciones tiene 32 bits.
| Campo | Qué aporta |
| Versión e IHL | Cuatro bits cada uno. IHL indica la longitud de cabecera en palabras de 32 bits. Valores de 5 a 15 representan de 20 a 60 octetos. |
| Servicios y longitud | Un octeto para diferenciación de servicios y notificación de congestión. Longitud total de 16 bits para cabecera y datos, hasta 65.535 octetos. |
| Identificación y fragmentación | Identificación de 16 bits, tres indicadores y desplazamiento de 13 bits para el tratamiento de fragmentos. |
| TTL y protocolo | Ocho bits cada uno. TTL limita la vida del paquete. Protocolo identifica el contenido siguiente, por ejemplo 6 para TCP, 17 para UDP o 1 para ICMP. |
| Suma de cabecera | 16 bits. Comprueba la cabecera IPv4. Debe ajustarse al cambiar campos como TTL. |
| Direcciones | Origen y destino, 32 bits cada una. Pueden seguir opciones y relleno. |
### Cálculo de longitudes
IHL significa Internet Header Length. Si vale 6, la cabecera mide 6 × 4 = 24 octetos. Para una longitud total de 1.024 quedan 1.000 de contenido IP. Si lleva UDP sin fragmentar, se descuentan otros ocho y quedan 992 de datos de la aplicación.
> TTL significa Time To Live. Cada encaminador que reenvía descuenta al menos uno. Cuando se agota, se descarta el paquete y normalmente se informa al origen mediante ICMP. Así se limita la circulación en bucle.

## Fragmentación de IPv4 con números
Un datagrama IPv4 de 4.000 octetos, incluidos 20 de cabecera sin opciones, debe cruzar un enlace con MTU 1.500. Se permite fragmentar. El destino tendrá que reconstruir los 3.980 octetos de contenido original.
El indicador **DF**, Don’t Fragment, prohíbe fragmentar cuando vale uno. **MF**, More Fragments, indica que quedan fragmentos posteriores cuando vale uno. El desplazamiento cuenta grupos de ocho octetos de contenido original. Por ello, salvo en el último fragmento, la cantidad de datos debe ser múltiplo de ocho.
### Paso 1 · Capacidad por fragmento
1.500 − 20 = 1.480. Dividir entre ocho da 185 exactos. Podemos usar 1.480 octetos de contenido en los dos primeros fragmentos. Quedan 3.980 − 2 × 1.480 = 1.020 para el último.
| Parte | Datos y longitud total | Desplazamiento y MF |
| Primera | 1.480 datos. Total 1.500. | 0 / 8 = 0. MF vale 1. |
| Segunda | 1.480 datos. Total 1.500. | 1.480 / 8 = 185. MF vale 1. |
| Tercera | 1.020 datos. Total 1.040. | 2.960 / 8 = 370. MF vale 0. |
Los tres fragmentos comparten identificación. Suman 4.040 octetos, porque hay dos cabeceras más. Si falta un fragmento, el destino no puede reconstruir el datagrama completo.
> Con DF activo, el encaminador que no pueda reenviar por falta de tamaño descarta e indica normalmente mediante ICMP que sería necesario fragmentar. Este aviso ayuda al origen a ajustar el tamaño al trayecto.

## De los bits a un prefijo de red
Una dirección IPv4 se escribe como cuatro octetos decimales separados por puntos. Cada octeto tiene ocho posiciones binarias. De izquierda a derecha valen 128, 64, 32, 16, 8, 4, 2 y 1. Sumar las posiciones activas da un número entre 0 y 255.
### Leer 192.0.2.141/26
El número **/26** es la longitud del prefijo de red. Los primeros 26 bits identifican la red y los 6 restantes distinguen posiciones dentro de ella. La **máscara** escribe unos para el prefijo y ceros para el resto. Tres octetos completos de unos y dos bits más producen 255.255.255.192.
| Último octeto | Binario | Qué se conserva |
| Dirección 141 | 10001101 | 128 + 8 + 4 + 1. |
| Máscara 192 | 11000000 | Solo cuentan los dos bits iniciales para el prefijo. |
| Red 128 | 10000000 | La operación lógica AND deja un uno solo donde ambos tienen uno. |
La red es 192.0.2.128/26. Con seis bits libres hay 2 elevado a 6 = 64 posiciones. La primera es 128 y la última es 128 + 63 = 191.
### Dirección de difusión y equipos
En esta subred ordinaria la posición con todos los bits de equipo a cero identifica la red. La que tiene todos a uno es la difusión dirigida o broadcast de la subred. Quedan las direcciones 192.0.2.129 a 192.0.2.190, 62 utilizables para interfaces.
> /26 significa 26 bits fijos de red. No son 26 direcciones ni 26 bits libres. La máscara es una propiedad de la configuración, no se deduce de los cuatro números de la dirección aislada.

## Método rápido de máscaras y comodines
Cuando el prefijo termina dentro de un octeto, cuenta cuántos unos quedan en ese octeto. El salto entre redes consecutivas en esa posición equivale a 256 menos su valor de máscara. Los octetos de la derecha se ponen a cero para hallar la dirección de red.
| Bits fijos | Máscara parcial | Salto |
| 1 o 2 | 128 o 192 | 128 o 64 |
| 3 o 4 | 224 o 240 | 32 o 16 |
| 5 o 6 | 248 o 252 | 8 o 4 |
| 7 u 8 | 254 o 255 | 2 o 1 |
### Caso de examen · 171.25.63.87/17
Los primeros 16 bits ocupan dos octetos. Falta un bit del tercero. La máscara es **255.255.128.0**. El comodín inverso, llamado wildcard en estos ejercicios, se obtiene restando cada octeto a 255. El resultado es **0.0.127.255**.
El salto del tercer octeto es 128. El 63 pertenece al intervalo 0–127. Red 171.25.0.0/17, difusión 171.25.127.255. Quedan 15 bits variables. Hay 32.768 posiciones y 32.766 direcciones ordinarias de equipo.
### Si además preguntan la clase
En el sistema histórico, el primer octeto 171 pertenece al intervalo de clase B, con máscara natural /16. El enunciado aporta /17 y esa es la longitud válida para el cálculo. La clase y el prefijo efectivo son preguntas distintas.
> Comprueba el comodín sumándolo octeto por octeto a la máscara. Cada resultado debe ser 255. Si has obtenido 129 para el tercero, 128 + 129 = 257 revela el error.

## Redes sin clases y subredes de distinto tamaño
En el esquema histórico, las clases A, B y C tenían prefijos naturales de 8, 16 y 24 bits. Sus primeros octetos iban en general de 1 a 126, de 128 a 191 y de 192 a 223. Los valores 0 y 127 tienen usos especiales. La antigua clase D corresponde a multidifusión y la E a espacio reservado.
**CIDR**, encaminamiento entre dominios sin clases, identifica cada bloque mediante dirección y longitud de prefijo. Permite asignar y agregar bloques de tamaños variados. Con **VLSM**, máscaras de subred de longitud variable, una organización puede repartir su propio bloque según la necesidad de cada red.
### Repartir 192.0.2.0/24 para 100, 50 y 20 equipos
Se elige para cada red ordinaria el menor número de bits que deje suficientes direcciones tras descontar red y difusión. Empezar por la mayor facilita respetar la alineación.
| Equipos | Bloque elegido | Direcciones del último octeto |
| 100 | /25, 128 posiciones y 126 utilizables. | Red 0. Equipos 1–126. Difusión 127. |
| 50 | /26, 64 posiciones y 62 utilizables. | Red 128. Equipos 129–190. Difusión 191. |
| 20 | /27, 32 posiciones y 30 utilizables. | Red 192. Equipos 193–222. Difusión 223. |
Queda libre 192.0.2.224/27. El total asignado es 128 + 64 + 32 = 224 posiciones. La reserva de 32 completa las 256 iniciales.
> Para obtener cuatro subredes iguales de un /24 se toman dos bits más, /26. Son cuatro bloques de 64 posiciones. No hay que descontar dos del número de subredes en el cálculo moderno.

## Excepciones y direcciones especiales
| Intervalo IPv4 | Uso |
| 10.0.0.0/8 | Direcciones privadas. Incluye cualquier valor de los tres últimos octetos. |
| 172.16.0.0/12 | Privadas desde 172.16.0.0 hasta 172.31.255.255. 172.32.0.1 queda fuera. |
| 192.168.0.0/16 | Tercer bloque privado de la RFC 1918. 192.0.2.0/24, en cambio, está reservado para ejemplos. |
| 127.0.0.0/8 | Bucle local o loopback. 127.0.0.1 permite comunicarse dentro del propio equipo. |
| 169.254.0.0/16 | Ámbito local de enlace. No se reenvía de una red a otra como tráfico ordinario. |
| 0.0.0.0 y 255.255.255.255 | Dirección no especificada en determinados usos de origen y difusión limitada al enlace, respectivamente. |
Una dirección privada se puede encaminar dentro de una organización. No se anuncia como dirección global de Internet. Una dirección que no pertenezca a los tres bloques privados tampoco es necesariamente pública. Puede estar reservada para una función especial.
### Cuándo no se resta dos
En un enlace IPv4 punto a punto configurado según la RFC 3021, un prefijo **/31** permite utilizar las dos direcciones como extremos. Un **/32** identifica una sola dirección, por ejemplo una ruta de equipo. Ninguno se resuelve aplicando mecánicamente la resta de red y difusión de una subred ordinaria.
> 0.0.0.0/0 identifica el conjunto de todos los destinos IPv4 para una ruta por defecto. La dirección 0.0.0.0 usada como origen al iniciar una configuración tiene otro sentido. Mira siempre si aparece un prefijo.

## IPv6 · escribir y leer 128 bits
Una dirección IPv6 tiene 128 bits agrupados en ocho bloques de 16. Cada bloque se representa con hasta cuatro dígitos hexadecimales. Después de 9 vienen a, b, c, d, e y f, que representan los valores 10 a 15. Un dígito hexadecimal equivale a cuatro bits.
### Abreviar sin perder información
Dirección completa del ejemplo.
**2001:0db8:0000:0000:0000:00ab:0000:0001**
Al suprimir ceros iniciales de cada grupo queda 2001:db8:0:0:0:ab:0:1. La secuencia de tres grupos consecutivos a cero puede sustituirse por el signo ::. Resultado canónico, **2001:db8::ab:0:1**.
La representación canónica usa minúsculas, elige la serie más larga de grupos nulos y, en empate, la primera. No utiliza el signo :: para un único grupo a cero. Solo se puede emplear la abreviatura :: una vez en una dirección. Al deshacerla, cuenta los grupos visibles y completa hasta ocho.
### Interpretar el prefijo
En 2001:db8:1234:56::9/64, los cuatro primeros grupos suman 64 bits. El prefijo es 2001:db8:1234:56::/64. A partir de un /48 pueden obtenerse 2 elevado a 16 = 65.536 prefijos /64. Un /128 designa una dirección concreta.
> En IPv6 se utilizan frecuentemente subredes /64, en particular para autoconfiguración en redes habituales. Existen otras longitudes. No se resta una dirección de difusión porque IPv6 no utiliza broadcast.

## IPv6 · destinos y cabecera base
**Unicast** identifica una interfaz y el paquete se dirige a ella. **Multicast** destina el paquete al conjunto de interfaces del grupo dentro de su ámbito. **Anycast** asigna la misma dirección a varias interfaces y el encaminamiento elige una, normalmente la más próxima según sus criterios de ruta, que no necesariamente es la más próxima en kilómetros.
| Ejemplo o prefijo | Significado |
| :: y ::1 | Dirección no especificada y bucle local, respectivamente. |
| fe80::/10 | Direcciones locales de enlace. El ámbito se circunscribe al enlace. Para indicar la interfaz local se puede necesitar un identificador de zona. |
| fc00::/7 | Direcciones locales únicas. El esquema de asignación local definido emplea fd00::/8. |
| ff00::/8 | Multidifusión. ff02::1 identifica todos los nodos del enlace y ff02::2 todos sus encaminadores. |
| 2001:db8::/32 | Prefijo reservado para documentación. |
### Cuarenta octetos fijos
La cabecera base IPv6 contiene versión, 4 bits, clase de tráfico, 8, y etiqueta de flujo, 20. Siguen longitud de carga, 16, cabecera siguiente, 8, y límite de saltos, 8. Las direcciones aportan 128 bits cada una. Total, 320 bits o 40 octetos.
La cabecera siguiente puede identificar otra cabecera de extensión o el transporte. La longitud de carga ordinaria **excluye** los 40 octetos base e incluye las extensiones. Un valor de 1.200 y ocho octetos de extensión dejan 1.192 para el contenido posterior y dan un paquete de 1.240 octetos.
> IPv6 sustituye TTL por Hop Limit, prescinde de la suma de cabecera de IPv4 y permite extensiones. El tamaño fijo se refiere a la cabecera base, no al paquete completo.

## Descubrir un vecino y configurar el equipo
En una red Ethernet hay que averiguar qué dirección MAC corresponde al siguiente salto IP. Si el destino está en el propio enlace, el siguiente salto es el destinatario. Si la ruta pasa por una puerta de enlace, se busca la dirección de esa puerta.
### IPv4
**ARP**, protocolo de resolución de direcciones, permite obtener la dirección de enlace asociada a una dirección IPv4 local. Si falta en la caché, la solicitud ordinaria se difunde en la red local y el propietario de la dirección suele responder directamente. El resultado se guarda temporalmente.
**DHCP**, protocolo de configuración dinámica de equipos, puede proporcionar dirección, máscara, puerta de enlace y servidores de nombres. En una adjudicación inicial típica, el cliente busca servidores, recibe una oferta, solicita la configuración y recibe su confirmación. Los mensajes son Discover, Offer, Request y ACK.
### IPv6
El descubrimiento de vecinos, **NDP** por Neighbor Discovery Protocol, utiliza mensajes de control ICMPv6. La solicitud y el anuncio de vecino permiten resolver direcciones de enlace. La solicitud y el anuncio de encaminador permiten conocer routers y parámetros del enlace.
Con **SLAAC**, autoconfiguración de direcciones sin estado, el equipo puede formar una dirección usando un prefijo anunciado para ello. La detección de direcciones duplicadas comprueba si otra interfaz emplea la dirección propuesta. DHCPv6 también puede aportar direcciones o parámetros según la configuración.
> En el funcionamiento ordinario de IPv6 la puerta de enlace se descubre mediante anuncios de encaminador. No se sustituye ARP por DHCPv6. Una función resuelve vecinos y otra suministra configuración.

## Mensajes de control y tamaño del camino
**ICMP** y su equivalente para IPv6 comunican información de control. Una solicitud de eco y su respuesta permiten comprobar si en ese momento se obtiene respuesta de un extremo. Un mensaje de destino inalcanzable comunica determinadas dificultades de entrega. Un mensaje de tiempo excedido puede indicar que se agotó el límite de saltos.
No todos los paquetes perdidos generan una notificación. La falta de respuesta de eco por sí sola no prueba que una aplicación esté caída. Tampoco una respuesta de eco garantiza que la aplicación acepte solicitudes.
### El menor enlace condiciona el tamaño
Una ruta tiene enlaces con MTU de 1.500, 1.400 y 1.500 octetos. La MTU del camino en ese sentido es 1.400. Enviar paquetes de 1.500 porque caben en el primer enlace puede dar problemas en el segundo. La ruta de vuelta podría ser distinta.
| Familia | Comportamiento ante un paquete demasiado grande |
| IPv4 | Un encaminador puede fragmentar si está permitido. Si se prohíbe, normalmente comunica que se necesita fragmentación. |
| IPv6 | Los encaminadores no fragmentan. Descartan el paquete demasiado grande y envían ICMPv6 Packet Too Big. El origen puede reducir el tamaño o usar una cabecera de fragmentación. |
Con el ejemplo anterior, un paquete IPv6 sin extensiones deja 1.400 − 40 − 20 = 1.340 octetos para datos TCP sin opciones. La MTU mínima de enlace que exige IPv6 es de 1.280 octetos. Un medio incapaz de transportar ese tamaño debe resolverlo por debajo de IPv6.
> Descubrir la MTU del camino permite al emisor elegir tamaños compatibles con la ruta. Reconstruir fragmentos en el destino es una tarea diferente.

## Leer una tabla de rutas
**Encaminar** comprende conocer y seleccionar caminos. **Reenviar** es aplicar esa información a un paquete concreto. Un equipo final también consulta rutas. En el caso sencillo de encaminamiento por destino, cada entrada asocia un prefijo con una salida y, cuando se necesita, un siguiente salto.
| Prefijo de la ruta instalada | Cómo continuar |
| 192.0.2.0/24 | Directamente por la interfaz local de la oficina. |
| 198.51.100.0/24 | A través del encaminador 192.0.2.1. |
| 198.51.100.64/26 | A través del encaminador 192.0.2.2. |
| 0.0.0.0/0 | Si no hay mejor coincidencia, a través de 192.0.2.254. |
### Cuatro decisiones
**192.0.2.33** pertenece al enlace conectado. Se busca la dirección local de ese equipo.
**198.51.100.91** coincide con /24, /26 y /0. El bloque /26 abarca 64–127. Como fija más bits del destino, es el más específico. Se envía a 192.0.2.2.
**198.51.100.190** coincide con /24 y /0. El 190 queda fuera del /26. Se envía a 192.0.2.1.
**203.0.113.8** solo coincide con /0. Actúa la ruta por defecto. Sin ella y sin otra coincidencia, el equipo carecería de ruta para ese destino.
> La regla es el prefijo coincidente más largo entre las rutas instaladas. No se elige el número de prefijo más alto sin comprobar la pertenencia. En IPv6 la ruta por defecto se escribe ::/0.

## De dónde salen las rutas
Al configurar una interfaz puede aparecer una ruta conectada. Una ruta **estática** se establece por configuración. Una ruta **dinámica** procede del intercambio y cálculo de información de encaminamiento. Una ruta por defecto puede ser estática o aprendida. «Por defecto» indica qué destinos cubre.
Un **sistema autónomo**, AS por Autonomous System, agrupa redes bajo una política de encaminamiento común. Dentro de un dominio se emplean protocolos interiores, IGP. Para intercambiar información entre sistemas autónomos se utilizan protocolos exteriores.
| Protocolo | Qué intercambia y cómo decide |
| RIP | Routing Information Protocol. Vector de distancia. Usa el número de saltos. En su esquema clásico, 15 es la mayor distancia alcanzable y 16 representa infinito. RIPv2 incluye máscaras. |
| OSPF | Open Shortest Path First. Estado de enlace. Difunde información de enlaces y calcula un árbol de caminos de coste mínimo con el algoritmo de Dijkstra dentro del área. |
| BGP | Border Gateway Protocol. Vector de caminos. Intercambia prefijos y atributos como AS_PATH, el camino de sistemas autónomos. Aplica políticas. También existen sesiones internas para distribuir información BGP. |
### Dos rutas para un mismo prefijo
Cuando varias fuentes ofrecen rutas de idéntico prefijo, intervienen las preferencias de origen y las reglas de selección de la implementación. Dentro de un mismo protocolo puede intervenir la métrica. No se comparan directamente tres saltos de RIP con un coste 20 de OSPF como si fueran la misma unidad.
> Una ruta más específica ya instalada gana al reenviar aunque la ruta general se haya aprendido de otra fuente. Decidir qué rutas se instalan y decidir cuál coincide con un paquete son operaciones distintas.

## Costes, agregación y estabilidad
### Resolver un camino de coste mínimo
En una misma área y para rutas del mismo tipo, A tiene un enlace directo a D de coste 12. También llega a B con coste 3 y a C con coste 5. B conecta con D a coste 6 y C conecta con D a coste 2. Son las únicas posibilidades relevantes.
| Alternativa | Suma de costes |
| A a D | 12. Es la que recorre menos enlaces. |
| A por B hasta D | 3 + 6 = 9. Mejora la directa. |
| A por C hasta D | 5 + 2 = 7. Gana si se minimiza esa métrica de coste. |
Con una métrica de un salto por enlace, ganaría la primera. El menor número de saltos y el menor coste pueden señalar rutas diferentes. La **convergencia** es el proceso por el que los encaminadores se adaptan hasta disponer de una visión coherente tras un cambio.
### Anunciar un conjunto de redes
192.0.2.0/26 cubre 0–63 y 192.0.2.64/26 cubre 64–127. El conjunto coincide exactamente con 192.0.2.0/25. Si ambos bloques se alcanzan por el mismo camino, una sola entrada agregada puede bastar.
En cambio, 64–127 y 128–191 suman 128 posiciones consecutivas pero cruzan el límite entre dos bloques /25. Una sola ruta /25 no los representa exactamente. Una ruta /24 incluiría además 0–63 y 192–255.
> Para agregar exactamente, comprueba tamaño, continuidad y alineación binaria. Para reenviar, comprueba pertenencia y longitud de prefijo. La agregación reduce las entradas necesarias pero puede ocultar diferencias internas.

## Viaje completo de una trama y un paquete
El ordenador 192.0.2.10/24 se comunica mediante TCP con 198.51.100.91, puerto 443. Usamos la tabla de la oficina. La comunicación no atraviesa traducciones ni túneles. Ambos enlaces son Ethernet.
**1.** El ordenador compara el destino con sus rutas. Gana 198.51.100.64/26. El siguiente salto es 192.0.2.2. Si no conoce su dirección MAC, obtiene la de 192.0.2.2 por ARP.
**2.** Construye una trama cuya dirección MAC de destino pertenece a la primera puerta de enlace. Dentro viaja el paquete IP cuyo destino sigue siendo 198.51.100.91. El puerto de destino de TCP es 443.
**3.** El encaminador recibe la trama y extrae el paquete. Consulta su propia tabla, reduce TTL y actualiza la suma de cabecera IPv4. En la nueva trama utiliza la dirección de salida del encaminador como origen de enlace y la del siguiente salto como destino.
**4.** Cuando el último encaminador está en el enlace del servidor, resuelve la dirección local de este y le entrega la trama. El servidor utiliza la información de transporte para localizar la conexión.
### Qué cambiaría con traducción
**NAT**, traducción de direcciones de red, modifica direcciones según una correspondencia. **NAPT** traduce también puertos de transporte. Así, dos conexiones internas pueden compartir una dirección externa y conservar correspondencias distintas gracias a los puertos. El traductor mantiene información para devolver las respuestas al extremo apropiado.
> En el reenvío ordinario del ejemplo se renueva la cabecera de enlace, cambia TTL y se conservan direcciones IP y puertos. Con traducción puede cambiar también parte de esa identificación de extremo.

## Ponte a prueba · razona cada salto
**1.** Dos procesos quieren fijar puntos para reanudar su diálogo. Según OSI, ¿qué nivel se ocupa específicamente de esa sincronización?
A) Presentación. B) Red. C) Sesión. D) Enlace.
**2.** ¿Cuál es la dirección de difusión de la subred ordinaria que contiene 198.51.100.189/27?
A) 198.51.100.190. B) 198.51.100.191. C) 198.51.100.192. D) 198.51.100.255.
**3.** Un encaminador tiene instaladas 192.0.2.0/24 por A, 192.0.2.128/26 por B y una ruta por defecto por C. ¿Qué salida elige para 192.0.2.200?
A) A. B) B. C) C. D) Descarta por solapamiento.
**4.** Un encaminador IPv6 recibe un paquete que supera la MTU de salida. ¿Qué comportamiento corresponde?
A) Fragmentar en el encaminador. B) Enviar por difusión. C) Reducir el tamaño recortando datos. D) Descartar e informar mediante Packet Too Big.
### Corrección razonada
**1 C.** Sesión coordina el diálogo. Presentación acuerda la representación. Transporte puede recuperar bytes sin conocer los puntos del diálogo.
**2 B.** /27 avanza de 32 en 32. El 189 cae entre 160 y 191. El 190 es el último equipo utilizable y 192 inicia otro bloque.
**3 A.** El /26 solo cubre 128–191. Para 200 se comparan /24 y /0. El /24 es más específico.
**4 D.** Los encaminadores IPv6 no fragmentan. El origen puede adaptar el tamaño al trayecto.

## Repaso
### Siete niveles de abajo arriba
| Nivel | Pista para identificarlo |
| 1. Físico | Bits, señales, conectores, repetidor. |
| 2. Enlace | Tramas, direcciones locales MAC, acceso al medio y detección de errores de trama. Puente o conmutador de enlace. |
| 3. Red | Paquetes, direcciones IP, rutas y encaminadores. |
| 4. Transporte | Extremos, puertos y multiplexación. TCP fiable y ordenado. UDP conserva datagramas sin garantizar entrega. |
| 5. Sesión | Diálogo, turnos y resincronización. |
| 6. Presentación | Sintaxis y transformación de la representación. |
| 7. Aplicación | Funciones de comunicación para la aplicación, por ejemplo transferencia de archivos. |
**OSI** es el modelo de interconexión de sistemas abiertos. En Internet, TCP/IP, las cuatro capas clásicas agrupan 1–2 en acceso a red, 3 en Internet, 4 en transporte y 5–7 en aplicación. En cinco capas se separan físico y enlace.
### Dos relaciones
Servicio expresa qué ofrece el nivel inferior. Interfaz dice cómo pedirlo localmente en un punto de acceso, SAP. Protocolo fija reglas entre entidades homólogas. SDU es el contenido entregado al servicio. PDU es la unidad del protocolo.
> Operación confirmada típica. A emite Request. B recibe Indication y emite Response. A recibe Confirm. En la no confirmada típica quedan Request e Indication. Las primitivas se observan en interfaces, no hay que contar cuatro paquetes.

## Transporte y tamaños que se confunden
Una conexión se distingue por protocolo y dos parejas de dirección IP y puerto. El puerto del servidor puede repetirse en conexiones diferentes. Puertos de sistema hasta 1023, usuario hasta 49151, dinámicos de 49152 a 65535.
| Protocolo | Recuerdo activo |
| TCP | Flujo de bytes. Cabecera mínima 20. Apertura SYN, SYN con ACK, ACK. El acuse es el siguiente byte esperado. SYN y FIN consumen una posición cada uno. |
| UDP | Datagramas independientes. Cabecera de 8 con dos puertos, longitud y suma de comprobación. Sin retransmisión propia. QUIC añade transporte sobre UDP. |
| IPv4 | Direcciones de 32 bits. Cabecera de 20 a 60. IHL × 4 da octetos. Longitud total incluye cabecera. TTL limita la vida. Suma de cabecera. |
| IPv6 | Direcciones de 128 bits. Base de 40 octetos. Longitud de carga excluye la base e incluye extensiones. Hop Limit y cabecera siguiente. Sin suma de cabecera base. |
### Tres operaciones
Ventana de recepción protege al receptor y de congestión al camino. En el ejercicio simple se toma la menor y se descuentan los bytes pendientes.
MTU de 1.500 menos IPv4 de 20 menos TCP de 20 da 1.460 octetos útiles. Con IPv6 de 40 quedan 1.440.
> IPv4 permite fragmentar salvo prohibición DF. MF indica que quedan fragmentos. Desplazamiento en bloques de ocho de datos. En IPv6 solo fragmenta el origen. ICMPv6 avisa de tamaño excesivo. El menor enlace limita el camino.

## Direcciones sin calculadora
**IPv4** tiene cuatro octetos. El prefijo indica bits fijos. Posiciones = 2 elevado a (32 − prefijo). En una subred ordinaria se descuentan red y difusión. /31 punto a punto admite dos extremos. /32 es una dirección.
| Prefijo | Máscara final y salto | Equipos ordinarios |
| /25 | 128 y 128 | 126 |
| /26 | 192 y 64 | 62 |
| /27 | 224 y 32 | 30 |
| /28 | 240 y 16 | 14 |
| /29 | 248 y 8 | 6 |
| /30 | 252 y 4 | 2 |
**Ejercicio.** En /17 hay 16 bits completos y uno del tercer octeto. Máscara 255.255.128.0. Inversa restando a 255, 0.0.127.255. Si el tercer octeto vale 63, el intervalo es 0–127. El cuarto recorre 0–255.
Privadas 10/8, 172.16/12 hasta 172.31.255.255 y 192.168/16. Bucle local 127/8. Enlace local 169.254/16.
### IPv6 en ocho grupos
Cuatro dígitos hexadecimales por grupo. Se omiten ceros iniciales. En escritura canónica se comprime una vez la serie de grupos nulos más larga de al menos dos, la primera en empate.
> :: no especificada, ::1 bucle, fe80::/10 local de enlace, fc00::/7 local única, ff00::/8 multidifusión. Sin broadcast. Unicast va a una interfaz, multicast al grupo y anycast a una según la ruta.

## Elige el siguiente salto
**1.** Identifica el destino IP y filtra las rutas instaladas que realmente lo incluyen. Gana el prefijo coincidente más largo. /0 solo cuando no hay uno más específico. En IPv6 la ruta por defecto es ::/0.
**2.** Si la entrega es directa, busca la dirección local del destino. Si hay puerta de enlace, busca la de la puerta. ARP resuelve en IPv4. NDP usa ICMPv6 en IPv6. DNS consulta nombres. DHCP configura. Los anuncios de encaminador permiten descubrir la salida en IPv6.
**3.** Al pasar por un router se sustituye la trama. TTL o límite de saltos disminuye. En reenvío ordinario se conservan IP y puertos. NAT traduce direcciones. NAPT puede traducir también puertos.
| Pista | Protocolo o cálculo |
| Vector de distancia | RIP, saltos. 15 alcanzable, 16 infinito. RIPv2 admite máscaras. |
| Estado de enlace | OSPF, Dijkstra y coste acumulado. Un camino de dos enlaces de coste 3 y 4 gana a uno directo de coste 10. |
| Vector de caminos | BGP intercambia prefijos y atributos como AS_PATH. Política entre sistemas autónomos. |
| Agregación | Dos /26 contiguos y alineados pueden formar un /25. Comprueba los límites, además del tamaño. |
> Autoprueba. Cubren 198.51.100.0/24 por A y 198.51.100.64/26 por B. El último octeto 91 va por B y 190 por A. El /26 abarca 64–127. Una ruta más específica solo gana dentro de su intervalo.

## Fuentes
[Programa · IX.4](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24839)
[INAP · 24 y 25](https://www.inap.es/documents/59312/2194953/Cuestionario_GSI-L_INAP.pdf/c7f32350-c713-c77a-e5c0-4e5cdda130e5)
[ISO 7498-1](https://www.iso.org/standard/20269.html)
[X.200](https://www.itu.int/rec/T-REC-X.200-199407-I/en)
[X.210](https://www.itu.int/rec/T-REC-X.210-199311-I/en)
[IEEE](https://grouper.ieee.org/groups/802/3/ad_hoc/etholaps/public/docs/draftX86rev1.pdf#page=10)
[MAC](https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/lyr2-fwd/cdp-lldp-mac-udld/cdp-lldp-mac-udld-configuration-guide/configure-mac.html)
[Puertos](https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml)
[IANA](https://www.iana.org/assignments/iana-ipv4-special-registry/iana-ipv4-special-registry.xhtml)
[UDP](https://www.rfc-editor.org/rfc/rfc768.html)
[IPv4](https://www.rfc-editor.org/rfc/rfc791.html)
[ICMP](https://www.rfc-editor.org/rfc/rfc792.html)
[ARP](https://www.rfc-editor.org/rfc/rfc826.html)
[Ethernet](https://www.rfc-editor.org/rfc/rfc894.html)
[DNS](https://www.rfc-editor.org/rfc/rfc1034.html)
[Capas](https://www.rfc-editor.org/rfc/rfc1122.html)
[Aplicaciones](https://www.rfc-editor.org/rfc/rfc1123.html)
[MTU](https://www.rfc-editor.org/rfc/rfc1191.html)
[Rutas](https://www.rfc-editor.org/rfc/rfc1812.html)
[Privadas](https://www.rfc-editor.org/rfc/rfc1918.html)
[DHCP](https://www.rfc-editor.org/rfc/rfc2131.html)
[OSPF](https://www.rfc-editor.org/rfc/rfc2328.html)
[RIP](https://www.rfc-editor.org/rfc/rfc2453.html)
[/31](https://www.rfc-editor.org/rfc/rfc3021.html)
[NAT](https://www.rfc-editor.org/rfc/rfc3022.html)
[AAAA](https://www.rfc-editor.org/rfc/rfc3596.html)
[Local](https://www.rfc-editor.org/rfc/rfc4193.html)
[BGP](https://www.rfc-editor.org/rfc/rfc4271.html)
[Direcciones](https://www.rfc-editor.org/rfc/rfc4291.html)
[ICMPv6](https://www.rfc-editor.org/rfc/rfc4443.html)
[CIDR](https://www.rfc-editor.org/rfc/rfc4632.html)
[NDP](https://www.rfc-editor.org/rfc/rfc4861.html)
[SLAAC](https://www.rfc-editor.org/rfc/rfc4862.html)
[Congestión](https://www.rfc-editor.org/rfc/rfc5681.html)
[Ejemplos](https://www.rfc-editor.org/rfc/rfc5737.html)
[Formato](https://www.rfc-editor.org/rfc/rfc5952.html)
[Rangos](https://www.rfc-editor.org/rfc/rfc6335.html)
[IPv6](https://www.rfc-editor.org/rfc/rfc8200.html)
[MTU v6](https://www.rfc-editor.org/rfc/rfc8201.html)
[QUIC](https://www.rfc-editor.org/rfc/rfc9000.html)
[HTTP/3](https://www.rfc-editor.org/rfc/rfc9114.html)
[TCP](https://www.rfc-editor.org/rfc/rfc9293.html)
[DHCPv6](https://www.rfc-editor.org/rfc/rfc9915.html)
