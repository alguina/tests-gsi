# II.6 · Cliente, servidor, capas y servicios web

## Una plaza libre y dos personas que la piden
Una biblioteca permite reservar salas desde el móvil, la web y el mostrador. A las nueve quedan libres la sala 4 y la franja de las diez. Ana la ve en el móvil. Luis la pide a un empleado. Los dos pulsan «Reservar» antes de que se actualice la pantalla del otro.
Mostrar la disponibilidad es un trabajo. Tomar una decisión que sea válida para todos es otro. Conservarla incluso si se apaga el ordenador es un tercero. La **arquitectura** describe qué partes asumen esos trabajos, cómo se relacionan y qué límites se imponen a la comunicación.
### Mapa del tema
| Pregunta | Dónde buscar la respuesta |
| ¿Quién pide y quién responde? | Cliente y servidor como papeles. Equipos centrales, redes entre iguales y sistemas distribuidos. |
| ¿Dónde coloco cada responsabilidad? | Presentación, lógica de aplicación y de negocio, acceso a datos y almacenamiento. Capas lógicas y niveles de despliegue. |
| ¿Cómo sirvo a varios dispositivos? | Clientes ligeros y pesados, web adaptable, aplicaciones móviles, estado local y sincronización. |
| ¿Cómo colaboran piezas distintas? | Contratos, intermediarios, objetos remotos, mensajes e interoperabilidad. |
| ¿Cómo se describe e invoca un servicio web? | Mensajería estructurada, descripción y descubrimiento de servicios. Recursos, métodos y respuestas de la web. |
> Mantén una regla durante todo el tema. Ver una plaza libre es una observación provisional. Solo el sistema que controla las reservas puede confirmar que la plaza se ha adjudicado una vez.

## Cliente y servidor son papeles
Un **cliente** inicia una interacción para solicitar una capacidad. Un **servidor** ofrece esa capacidad y atiende peticiones conforme a unas reglas. Puede tratarse de programas que se ejecutan en equipos separados o incluso en el mismo ordenador.
### Sigue una petición
| Interacción | Quién actúa como qué |
| El móvil pide las salas disponibles | El móvil actúa como cliente. La aplicación de reservas presta el servicio. |
| La aplicación consulta el calendario de festivos | Ahora la aplicación es cliente del servicio de calendario. Sigue siendo servidor para el móvil. |
| La aplicación pide las reservas almacenadas | El gestor de base de datos es servidor de la aplicación. El móvil no necesita conocer su lenguaje ni su dirección. |
El lugar accesible al que se envía la solicitud se llama **punto de acceso** o endpoint. El **protocolo** establece las reglas para intercambiar mensajes. La **interfaz** especifica qué operaciones se ofrecen y cómo usarlas. La implementación resuelve internamente la petición.
### Quién inicia la comunicación
En una consulta simple el cliente espera una respuesta. También puede abrir una suscripción y recibir avisos posteriores. El servidor puede atender a numerosos clientes y mantener varias operaciones en curso. Esto exige coordinar los cambios sobre recursos compartidos.
> Una máquina pequeña puede ofrecer un servicio y un gran ordenador puede consumirlo. Para identificar el cliente en una pregunta, sigue una interacción concreta desde quien pide la operación hasta quien la presta.

## Centralización, reparto y redes entre iguales
Un **sistema distribuido** reúne componentes que se coordinan intercambiando información entre nodos. Un nodo es una unidad participante en la red. Las partes pueden fallar por separado. Ese fallo parcial es una diferencia importante respecto a una única llamada local.
| Modelo | Ventaja y coste en el ejemplo |
| Procesamiento central con terminales | La aplicación y los datos residen en un sistema central. El puesto muestra y recoge información. Se controla una sola instalación, pero perder el enlace puede inutilizar el puesto. |
| Cliente-servidor | Un cliente puede encargarse de la interacción y un servidor coordina reservas. Se comparten reglas y recursos. El servidor puede convertirse en cuello de botella si no se dimensiona bien. |
| Entre iguales, P2P por peer-to-peer | Cada participante puede obtener y aportar recursos. Distribuir un catálogo público por fragmentos puede repartir la carga. Mantener una única adjudicación de sala requiere un mecanismo específico de acuerdo. |
### Dos matices
Una red entre iguales puede disponer de un directorio central para localizar a otros participantes y después intercambiar datos directamente. En un diseño más descentralizado, la propia localización se reparte entre los nodos.
Un servicio lógicamente centralizado puede estar replicado en varias máquinas. La biblioteca puede utilizar un único nombre de servicio con cuatro procesos que atienden consultas.
> Contar máquinas no determina el modelo. Pregunta si hay proveedores y consumidores diferenciados, qué se comparte y quién puede adoptar cada papel. Después localiza el recurso cuya caída detendría la actividad.

## De una aplicación a tres responsabilidades
Una **capa lógica** reúne funciones parecidas. Define qué ofrece al resto y de qué otras partes depende. La división clásica en tres capas separa presentación, lógica y datos.
| Capa | Responsabilidades |
| Presentación | Mostrar el calendario, recoger fecha y hora, señalar campos vacíos, traducir errores a mensajes útiles y atender la navegación con teclado o pantalla táctil. |
| Lógica | Coordinar la reserva y aplicar reglas. Por ejemplo, comprobar el límite de dos reservas por persona, verificar la disponibilidad y ordenar que se guarde el resultado. |
| Datos | Consultar y conservar salas y reservas, garantizar restricciones de integridad y coordinar cambios concurrentes mediante el gestor. |
### Una decisión y dos controles
El móvil puede impedir elegir una hora pasada. Así evita un viaje innecesario por la red. La aplicación que confirma debe volver a aplicar la regla usando la hora de referencia acordada, porque existen otros clientes y el reloj del dispositivo puede diferir.
El gestor puede imponer que, para intervalos predefinidos, no existan dos adjudicaciones activas de la misma sala, fecha y franja. Eso protege el dato incluso cuando dos peticiones llegan casi juntas.
> La respuesta clásica de examen es presentación, lógica y almacenamiento. La red transporta datos entre procesos. Puede existir una separación lógica en tres capas aunque todas se comuniquen dentro del mismo proceso.

## Capas lógicas y niveles de despliegue
En muchos textos se usa «capa» tanto para una responsabilidad, layer en inglés, como para un nivel físico de despliegue, tier. Identifica el sentido antes de contar. Una capa puede tener varias réplicas y varias capas pueden compartir un proceso.
### Tres diseños del servicio
| Despliegue | Qué se gana y qué cuesta |
| Un nivel | Interfaz, reglas y base local en el equipo del bibliotecario. Instalación sencilla para un puesto aislado. Compartir una agenda actualizada con otras sedes resulta difícil. |
| Dos niveles | El programa de escritorio presenta la agenda y aplica reglas. Se conecta directamente al servidor de base de datos. Hay pocos intermediarios, pero cada puesto necesita la configuración y las actualizaciones adecuadas. |
| Tres niveles | El navegador llama a un nivel de aplicación y este accede a otro de datos. Se centralizan reglas y conexiones. Aparecen una comunicación adicional y otro servicio que operar. |
### Caso de examen
La presentación y el cálculo de límites viven en un ejecutable del ordenador de mostrador. El almacenamiento está en un servidor remoto. Distinguimos tres responsabilidades y dos niveles físicos. Si se mueve el cálculo a un servidor de aplicaciones independiente, pasan a ser tres niveles físicos.
> Cuatro servidores idénticos detrás de un único punto de entrada son cuatro réplicas del mismo nivel. Para contar niveles sigue el camino de una petición y agrupa las máquinas que desempeñan la misma función en paralelo.

## Qué se deja en el cliente
El reparto puede cambiar aunque haya dos extremos visibles. La distinción entre **cliente ligero** y **cliente pesado** alude a las responsabilidades asumidas por el cliente, especialmente el procesamiento local y los recursos que necesita.
| Reparto | Ejemplo |
| Presentación remota | El equipo central ejecuta la aplicación. El puesto recibe la imagen de la sesión y transmite acciones de teclado y ratón. |
| Interfaz en el cliente | El móvil dibuja la agenda y captura datos. Pide al servicio que calcule y confirme las franjas permitidas. |
| Lógica repartida | El dispositivo prepara una propuesta usando horarios descargados. El servidor valida las reglas actuales y gestiona la reserva común. |
| Cliente con gran autonomía | Un programa local edita calendarios, calcula previsiones y persiste borradores. La sede sincroniza los cambios al recuperar la red. |
### Comparar costes
Concentrar procesamiento en el servidor facilita distribuir cambios y atender dispositivos modestos. Puede aumentar la dependencia de la red. Llevar procesamiento al puesto mejora algunas interacciones y admite trabajo local, pero multiplica versiones y exige resolver la sincronización.
Un navegador puede recibir una página prácticamente terminada o ejecutar una aplicación compleja durante horas. Ambos utilizan tecnologías web.
> Para clasificar el cliente pregunta dónde se calculan las decisiones, cuánto puede hacer sin red y qué hay que actualizar al cambiar una regla. El tamaño de la pantalla y el hecho de usar un navegador dan pocas pistas por sí solos.

## Cuándo añadir otra capa
Al crecer el sistema aparecen tareas que cambian por razones distintas. Puede convenir separar la coordinación del caso de uso, las reglas propias del negocio y el mecanismo de persistencia.
| Componente | Si cambia este requisito… |
| Controlador de entrada | El móvil cambia el formato con el que comunica la fecha. El controlador traduce los datos al formato interno. |
| Servicio de aplicación | Antes de devolver la confirmación ahora hay que preparar el envío de un justificante. Se modifica la secuencia de trabajo. |
| Dominio | El máximo de reservas pasa de dos a tres según el tipo de usuario. Cambia una regla de la biblioteca. |
| Repositorio y adaptador | Se sustituye el gestor de datos. El repositorio ofrece operaciones como buscarDisponibles. El adaptador concreta las consultas para el nuevo producto. |
La **cohesión** aumenta cuando cada parte reúne funciones relacionadas. El **acoplamiento** disminuye cuando una modificación interna afecta a pocas partes ajenas. Para conseguirlo hace falta una interfaz estable. Crear más carpetas o servidores no lo garantiza.
### Capas cerradas y abiertas
En un esquema estricto, cada capa utiliza los servicios de la inmediatamente inferior. En uno relajado se permiten saltos. El salto puede ahorrar trabajo, pero crea una dependencia que debe mantenerse y podría evitar una validación necesaria.
> Si la nueva capa solo reenvía parámetros sin aportar una responsabilidad o aislar una decisión cambiante, revisa su coste. Cada frontera remota añade además latencia y posibles fallos.

## Interfaz, servidor web y servidor de aplicación
La parte con la que interactúa el usuario suele llamarse **front-end**. El **back-end** ofrece las operaciones y datos que la respaldan. Una parte de la presentación puede incluso generarse en el servidor antes de llegar al navegador.
### Qué ocurre al abrir el calendario
| Elemento | Función |
| Servidor web | Atiende el protocolo de transferencia de hipertexto, HTTP. Puede entregar archivos, como hojas de estilo, y delegar peticiones dinámicas en otro proceso. |
| Proxy inverso | Recibe las peticiones dirigidas al servicio y las reenvía a servidores internos. Puede ocuparse de funciones comunes y reparto de carga. |
| Servidor de aplicaciones | Proporciona un entorno para ejecutar componentes de aplicación. Según el producto puede gestionar transacciones, conexiones y mensajería. |
| Gestor de datos | Atiende consultas y cambios persistentes. Se encarga de coordinar accesos al almacenamiento compartido. |
### No confundir MVC con tres máquinas
El patrón **modelo, vista y controlador**, MVC, organiza la interacción. La vista presenta la agenda. El controlador recibe la acción de reservar y la encauza. El modelo representa datos y comportamiento de la aplicación. Los tres pueden convivir en un proceso.
Un mismo producto puede incluir servidor web y entorno de ejecución. Apache Tomcat implementa, entre otras especificaciones web de Java, la de servlets, componentes que atienden peticiones. JUnit se utiliza para pruebas de software.
> Si se habla de pantalla, eventos y representación del modelo, identifica MVC. Si se pregunta por presentación, reglas y persistencia de todo el sistema, identifica la separación lógica en tres capas.

## Atender a móviles, web y puestos de trabajo
Una arquitecta recibe tres requisitos. El mostrador necesita comparar semanalmente doce salas. Un visitante quiere ver el siguiente hueco desde la calle. Un técnico debe anotar incidencias en un sótano sin cobertura. La mejor interfaz y la cantidad de datos necesaria cambian.
| Opción | Uso y renuncia |
| Web adaptable | Un mismo sitio reorganiza su contenido con reglas de estilo según el espacio disponible. Evita una instalación tradicional. Hay que cuidar descarga, accesibilidad y navegación en pantallas pequeñas. |
| Aplicación nativa | Se construye para la plataforma y sus interfaces. Permite integrar capacidades del dispositivo según permisos. Mantener varias plataformas puede exigir diferentes desarrollos. |
| Aplicación híbrida | Empaqueta contenido web en una aplicación con una vista web y mecanismos de acceso a funciones nativas. Comparte código, pero depende de la integración con la plataforma. |
| Aplicación web progresiva, PWA por Progressive Web App | Puede incorporar instalación y trabajo sin conexión cuando el navegador lo permite. Un service worker, componente que atiende eventos en segundo plano, puede interceptar peticiones y utilizar contenido almacenado. |
### Adaptar el servidor a cada canal
El patrón **Backends for Frontends**, BFF, ofrece una fachada específica para cada tipo de interfaz. La del móvil devuelve los tres huecos próximos. La de escritorio prepara una semana completa. Ambas llaman al mismo servicio para confirmar.
> La fachada puede decidir cómo agrupar y presentar los datos. Si cada fachada decide de manera independiente quién puede reservar, la organización tendrá que mantener la misma regla en varios sitios.

## Trabajar sin conexión y conciliar cambios
Un técnico descarga las salas que debe revisar. Pierde cobertura, anota una avería y vuelve a conectarse al salir. Otra persona ha cambiado la misma ficha mientras tanto. Leer una copia local y aceptar cambios definitivos son problemas distintos.
### Una secuencia que permite recuperarse
El dispositivo conserva la ficha, su versión y la hora de la última sincronización. Guarda la nueva observación con una identidad propia y el estado pendiente. Al recuperar la red, la envía. El servicio comprueba la versión y devuelve el resultado. Solo entonces el dispositivo la marca como sincronizada.
| Situación | Política razonable |
| Dos observaciones independientes | Conservar ambas con sus identificadores. Un reenvío del mismo apunte no debe crear una tercera observación. |
| Dos cambios incompatibles sobre el aforo | Detectar que la versión cambió y pedir conciliación según la regla del servicio. Elegir siempre la última escritura puede perder una corrección. |
| Dos usuarios solicitan el mismo hueco | El dispositivo puede guardar una solicitud pendiente. Sin un mecanismo previo que le otorgue esa plaza en exclusiva, no puede prometer la adjudicación global. |
### Qué guardar entre peticiones
Un cliente puede conservar el filtro y la página actual. La reserva confirmada necesita un registro compartido y duradero. Si una réplica conserva la única copia de esos datos en su memoria, un fallo puede hacerlos desaparecer.
> El modo sin conexión se diseña operación por operación. Consultar una agenda antigua con advertencia, redactar una nota y adjudicar en exclusiva una plaza tienen requisitos de consistencia diferentes.

## Componentes que se entienden
Un **componente** es una unidad de software con responsabilidades identificables y puntos de interacción definidos. Un conector permite que dos componentes colaboren. Puede ser una llamada en el mismo programa, un canal de mensajes o una conexión de red.
La **interoperabilidad** es la capacidad de intercambiar información y utilizarla para el fin previsto. Dos programas que reciben exactamente los mismos caracteres pueden interpretar cosas distintas.
| Plano | Prueba concreta |
| Técnico | ¿Pueden comunicarse y negociar un protocolo compatible? Un equipo que solo atiende mensajes de un protocolo no comprende automáticamente los de otro. |
| Sintáctico | ¿Tienen los campos el formato, tipos y estructura acordados? Un programa espera una fecha y recibe texto libre. |
| Semántico | ¿Tiene el dato el mismo significado? Ambos reciben el entero 30. Uno interpreta minutos y otro segundos. |
| Organizativo | ¿Está acordado quién decide, cuándo termina el trámite y qué hacer ante discrepancias? Una oficina considera suficiente admitir la solicitud y otra exige la adjudicación. |
### Qué poner en el contrato
Una interfaz de programación de aplicaciones, **API** por Application Programming Interface, define cómo utilizar las capacidades expuestas. En el contrato de solicitarReserva importan los parámetros, la zona horaria, los requisitos, los resultados válidos y los posibles fallos.
> Un mensaje que supera la validación del formato puede pedir una sala para un día de cierre. Verificar la sintaxis permite interpretar el mensaje. La regla de apertura se comprueba después.

## Middleware y llamadas remotas
El **middleware** es software intermedio que facilita la comunicación entre componentes y puede ofrecer servicios comunes. Puede ocuparse de localizar destinos, convertir datos, transportar peticiones, gestionar transacciones o distribuir mensajes. Ayuda a ocultar diferencias entre plataformas sin eliminar los protocolos subyacentes.
### Pedir disponibilidad en otro equipo
La **llamada a procedimiento remoto**, RPC por Remote Procedure Call, permite expresar una invocación con una forma parecida a una función local.
| Paso | Operación |
| 1. Representante local | El programa llama a consultar(4). Una pieza local, proxy o stub, representa al servicio en el cliente. |
| 2. Preparación y envío | La serialización transforma los parámetros en una representación transmisible. Se añaden los datos necesarios para identificar la operación. |
| 3. Recepción | El extremo servidor interpreta el mensaje, reconstruye los parámetros y dirige la petición a la implementación apropiada. |
| 4. Respuesta | El resultado o el fallo se traduce a un mensaje y el representante local lo presenta al programa cliente. |
En una llamada local se puede compartir una referencia de memoria. Una dirección de memoria de un proceso carece de ese significado para un proceso remoto. Hay que transmitir el dato o una referencia remota que el otro extremo sepa resolver.
> La diferencia decisiva surge al agotarse el tiempo de espera. El cliente puede ignorar si la petición se perdió antes de llegar o si se perdió la respuesta después de completarse la operación.

## Objetos distribuidos y contratos tipados
Un objeto remoto ofrece operaciones invocables desde otro proceso. El cliente conoce una interfaz y una referencia para llegar al objeto. Varios entornos resuelven de forma distinta la traducción entre lenguajes y el transporte.
| Tecnología | Qué conviene reconocer |
| CORBA | Common Object Request Broker Architecture. Define una arquitectura para integrar objetos de distintos lenguajes y plataformas. Un intermediario de peticiones a objetos, ORB, facilita la invocación. |
| Java RMI | Remote Method Invocation. Permite invocar métodos de objetos remotos mediante interfaces Java. Se distingue pasar un dato serializable por copia de pasar la referencia de un objeto remoto exportado. |
| COM y DCOM | Component Object Model de Microsoft define la comunicación mediante interfaces de componentes. Su variante distribuida, DCOM, extiende esa interacción a través de la red. |
| Jakarta Enterprise Beans | Componentes empresariales del entorno Jakarta, conocidos históricamente como EJB. Un contenedor les puede aportar transacciones, gestión del ciclo de vida y control de acceso. |
### Cómo reconocer CORBA
Un lenguaje de definición de interfaces, **IDL**, declara operaciones y tipos con independencia del lenguaje que las implementa. En CORBA se pueden generar adaptaciones para varios lenguajes. El protocolo general entre intermediarios, GIOP, tiene una concreción para Internet denominada IIOP.
> Si la pista es «interfaz neutral e intermediario ORB», piensa en CORBA. Si son métodos remotos de objetos Java y un representante local, piensa en RMI. Si son servicios proporcionados al componente por su contenedor empresarial, piensa en EJB.

## Una cola o una notificación a muchos
Al confirmar la sala hay que generar un justificante y actualizar estadísticas. Hacer que la reserva espere al servicio que prepara informes mensuales introduce una dependencia innecesaria. Podemos separar esas tareas mediante mensajes.
Un **productor** envía un mensaje a un intermediario o broker. El intermediario lo encamina y, según la configuración, lo conserva hasta que un consumidor puede procesarlo.
| Patrón | Uso en la biblioteca |
| Cola con consumidores competidores | Hay diez justificantes pendientes y dos procesos capaces de generarlos. Cada entrega se dirige a uno de ellos para repartir el trabajo. |
| Publicación y suscripción | La aplicación publica ReservaConfirmada. Estadísticas y avisos tienen suscripciones independientes. Cada una debe recibir la información que le corresponde. |
| Petición y respuesta por mensajes | Se envía una consulta y se responde más tarde. Un identificador de correlación permite asociar la respuesta a su petición. |
### El fallo después de trabajar
El consumidor genera el justificante pero pierde la conexión antes de confirmar la recepción. El intermediario puede entregarlo otra vez. Si el consumidor reconoce el identificador de reserva y comprueba el justificante ya generado, puede devolverlo sin emitir un segundo documento.
> En una entrega al menos una vez pueden aparecer repeticiones. En una entrega a lo sumo una vez puede perderse trabajo. Una cola no garantiza por sí sola que un efecto externo se produzca exactamente una vez.

## Tiempo de espera, reintentos y disponibilidad
La **latencia** es el tiempo que transcurre hasta obtener respuesta. El **caudal** indica cuántas operaciones se completan por unidad de tiempo. Un sistema puede atender muchas peticiones en paralelo y seguir tardando demasiado en resolver cada una.
### Cuánto cuesta dividir una llamada
La interfaz consulta cinco salas con cinco peticiones consecutivas. Cada viaje de ida y vuelta añade 40 milisegundos de red y cada consulta necesita 10 de procesamiento. El total simplificado es 5 × (40 + 10) = 250 milisegundos.
Si el servicio acepta una petición con las cinco salas, conserva los 50 milisegundos de procesamiento y paga una vez los 40 de red. Tarda 90 milisegundos. La reducción es de 160 / 250 = 64 %. Se ha supuesto que el tamaño de la respuesta no introduce otros costes.
### Cómo contener un fallo
Un **tiempo de espera máximo** limita lo que aguarda el cliente. Un reintento puede resolver un fallo transitorio si se puede repetir la operación sin efectos indeseados. Espaciar los intentos y añadir variación aleatoria evita que todos vuelvan a la vez.
Un **interruptor de circuito**, circuit breaker, normalmente deja pasar peticiones. Si se acumulan fallos se abre y devuelve un error rápido. Tras una espera deja pasar un número limitado de pruebas. Si funcionan, se cierra.
> Si fallan las recomendaciones de lectura, se puede seguir reservando. Si falla la comprobación de ocupación, prometer una sala sería engañoso. La degradación admisible depende del trabajo solicitado.

## Arquitectura orientada a servicios
La **arquitectura orientada a servicios**, SOA por Service-Oriented Architecture, organiza capacidades que distintos consumidores pueden utilizar a través de contratos. La biblioteca ofrece consultar disponibilidad, confirmar reserva y emitir justificante. Los consumidores no necesitan reproducir sus reglas internas.
### Tres condiciones de uso
Un consumidor debe poder conocer la existencia del servicio y alcanzarlo. Debe comprender cómo interactuar con él y qué efecto produce. Una confirmación puede crear un derecho de uso de la sala. Consultar el catálogo solo obtiene información.
| Decisión | Ventaja y riesgo |
| Establecer un contrato estable | La web y el móvil pueden evolucionar a ritmos distintos. Cambiar el significado de un campo sin avisar rompe la compatibilidad aunque siga siendo un número. |
| Ofrecer una operación de negocio completa | Confirmar una reserva evita exponer varios pasos internos al cliente. Una operación excesivamente amplia puede obligar a consumidores sencillos a enviar información innecesaria. |
| Permitir composición | Un proceso puede combinar disponibilidad, identidad y avisos. Si necesita que todos respondan en el momento, acumula dependencias de disponibilidad. |
### Bus de servicios
Un **bus de servicios empresarial**, ESB por Enterprise Service Bus, puede mediar entre sistemas, transformar mensajes, seleccionar destinos o traducir protocolos. Resulta útil para integrar sistemas heterogéneos. Concentrar demasiadas decisiones de negocio en el bus dificulta su evolución.
> SOA describe una forma de organizar capacidades. La presencia de un bus o de un formato de mensaje concreto no es requisito universal para que exista una arquitectura orientada a servicios.

## Orquestación y coreografía
La biblioteca ofrece también una sala con equipo audiovisual. Para confirmar hay que reservar ambos recursos. El primer sistema acepta la sala y el segundo comunica que no queda proyector.
| Estrategia | Cómo se resuelve |
| Orquestación | Un coordinador conoce el proceso. Solicita sala, solicita equipo y, si falta el equipo, ordena liberar la sala o solicita otra decisión al usuario. |
| Coreografía | Cada participante sigue reglas acordadas y reacciona a mensajes. El servicio de equipo recibe SalaRetenida y publica EquipoNoDisponible. El servicio de reservas reacciona liberando la retención. |
La primera opción facilita localizar la secuencia completa y las decisiones. La segunda reduce la necesidad de un director único, pero obliga a seguir los eventos de varios participantes para saber por qué un proceso quedó a medias.
### Compensar una operación ya confirmada
Si dos servicios han efectuado cambios en transacciones independientes, una reversión local en el segundo no deshace lo confirmado en el primero. Una **compensación** es una operación de negocio posterior que corrige el efecto, como liberar la sala.
Una secuencia de transacciones locales con acciones compensatorias se conoce como **saga**. La propia liberación puede fallar. Hay que conservar el estado pendiente y prever su recuperación.
> La coordinación y el transporte son cuestiones distintas. Un orquestador puede enviar mensajes asíncronos. La pista de examen es quién conoce y dirige el flujo, no si existe una cola.

## El modelo clásico de servicios web
Un **servicio web** permite la colaboración entre programas mediante mensajes y tecnologías de red. En el modelo clásico se distingue al proveedor que ofrece una capacidad, al consumidor que la necesita y al registro que puede ayudar a localizarla.
### Publicar, buscar y enlazar
El proveedor publica la descripción de Reservas. El portal de otra localidad consulta un directorio para localizar un servicio compatible. Obtiene la información técnica y dirige sus mensajes al punto de acceso del proveedor. El directorio no tiene que ejecutar la reserva ni estar en cada llamada.
| Necesidad | Tecnología de la familia clásica |
| Representar datos | XML, lenguaje de marcado extensible, expresa estructuras con elementos y atributos. Un esquema XML, XSD por XML Schema Definition, describe tipos y restricciones. |
| Construir el mensaje | SOAP define un marco de mensajería basado en XML. Incluye una envoltura y reglas de procesamiento. |
| Describir las operaciones | WSDL, Web Services Description Language, especifica la interfaz y cómo y dónde llegar a una implementación. |
| Publicar y descubrir | UDDI, Universal Description, Discovery and Integration, define mecanismos de registro y consulta de información sobre servicios y proveedores. |
### Si no se consulta un directorio
Dos organismos pueden intercambiar directamente la descripción del servicio y configurar el destino. Un catálogo dinámico es una posibilidad de descubrimiento. No todos los servicios web necesitan un registro UDDI.
> «Publicar o registrar» y «describir» son pistas diferentes en los cuestionarios. Para saber cómo se llama la operación se consulta el contrato. Para buscar proveedores se utiliza el directorio.

## Leer un mensaje SOAP
SOAP 1.1 utilizaba la denominación Simple Object Access Protocol. La especificación 1.2 usa SOAP como nombre. El mensaje se expresa mediante XML. Un espacio de nombres distingue, por ejemplo, la envoltura estándar de los elementos propios de la biblioteca.
| Elemento | Función y posición |
| Envelope | Elemento raíz obligatorio. Delimita el mensaje. Su espacio de nombres permite reconocer la versión. |
| Header | Cabecera opcional anterior al cuerpo. Sus bloques pueden llevar información de direccionamiento, seguridad o correlación para los nodos a los que se dirigen. |
| Body | Cuerpo obligatorio. Lleva la información destinada al receptor final, por ejemplo los datos de la reserva. |
| Fault | Estructura de fallo dentro del cuerpo. En SOAP 1.2, si se utiliza como fallo SOAP es el único elemento hijo del cuerpo. |
### Un error antes de entrar en la aplicación
Un nodo recibe un bloque de cabecera dirigido a él que exige comprensión mediante mustUnderstand. Si no lo entiende, debe generar el fallo correspondiente. La mera presencia de una cabecera opcional en el modelo no autoriza a ignorar todos sus bloques.
En SOAP 1.2, Code identifica el fallo y Reason ofrece una explicación legible. Sender orienta a corregir el mensaje enviado. Receiver apunta a un problema del receptor. Los nombres próximos en 1.1 son Client y Server.
> La cabecera HTTP y el Header de SOAP pertenecen a niveles distintos. SOAP puede viajar mediante HTTP y dispone de un marco para asociarse con otros protocolos. XML proporciona la representación del mensaje.

## Del contrato a la llamada con WSDL
El proveedor ofrece reservarSala y anularReserva. Cambia la dirección del servidor del entorno de pruebas a producción. ¿Hay que rediseñar los tipos de datos? Para averiguarlo se distinguen la parte abstracta, qué hace el servicio, y su concreción, cómo se intercambian mensajes y dónde.
| WSDL 1.1 | Aplicación al ejemplo |
| types | Declara tipos o elementos, como una fecha y un código de sala, a menudo con XSD. |
| message | Reúne partes lógicas de los datos de entrada o de salida. |
| portType | Agrupa operaciones abstractas. Cada operation identifica intercambios, por ejemplo una petición seguida de una respuesta. |
| binding | Asocia el tipo de puerto a un protocolo y a un formato concreto. Aquí se decide, por ejemplo, el uso de SOAP. |
| port | Une un binding a una dirección de acceso. Es el extremo concreto al que se envía la petición. |
| service | Agrupa puertos relacionados. El mismo servicio puede ofrecer más de una forma de acceso. |
Si solo varía la dirección, se modifica la localización del extremo. El cliente puede mantener sus tipos y la operación. Cambiar una fecha por un intervalo obligatorio sí afecta a los mensajes.
### La versión decide el vocabulario
En **WSDL 2.0** aparecen description como raíz, interface en lugar de portType y endpoint en lugar de port. Se mantiene la distinción entre interfaz, enlace técnico y servicio. Desaparece el elemento independiente message de 1.1. Las operaciones describen los intercambios con referencias a elementos de esquema.
> Un puerto de WSDL identifica un extremo de servicio. Un puerto de transporte es un número que se usa en las comunicaciones de red.

## Del registro al mensaje de reserva
En un registro UDDI, las llamadas páginas blancas ayudan a identificar entidades, las amarillas clasifican por actividad y las verdes informan de cómo acceder. Son vistas conceptuales del contenido del registro.
Una **businessEntity** representa al proveedor. Un **businessService** recoge información sobre un servicio. Un **bindingTemplate** aporta datos técnicos de acceso. Un **tModel** identifica un modelo técnico reutilizable, por ejemplo la referencia a una especificación compartida.
### Mensaje mínimo de ejemplo
El cliente obtiene el contrato, elige el extremo y prepara esta petición SOAP 1.2. La letra s acorta los nombres de la envoltura y b los de la biblioteca. Cada declaración xmlns asocia el prefijo al espacio de nombres correspondiente.
<s:Envelope xmlns:s="http://www.w3.org/2003/05/soap-envelope" xmlns:b="urn:ejemplo:biblioteca">
<s:Body>
<b:Reservar><b:franja>F47</b:franja></b:Reservar>
</s:Body>
</s:Envelope>
En este ejemplo el contrato define F47 como identificador de una sala, un día y una hora concretos. Estar bien formado como XML solo asegura reglas de escritura. Falta comprobar si el contrato admite el elemento Reservar y, después, si la franja sigue libre y la persona tiene permiso.
### Extensiones con funciones distintas
WS-Addressing representa datos de direccionamiento y correlación en los mensajes. WS-Security especifica cómo incluir elementos de seguridad, por ejemplo firmas. El cifrado del canal cubre el trayecto entre extremos de esa conexión. Una firma del mensaje puede verificarse después de que este pase por intermediarios.

## REST y los recursos de la biblioteca
**REST**, Representational State Transfer, es un estilo arquitectónico. Un recurso es algo que se puede identificar, como la reserva 82. Un identificador uniforme de recurso, URI, permite referirse a él. En los ejemplos se abrevia su dirección a /reservas/82. Una representación comunica un estado de ese recurso en determinado formato.
### Las restricciones se entienden por su efecto
| Restricción | Qué implica |
| Cliente y servidor | Separar interfaz de usuario y gestión del servicio permite evolucionar ambas por separado. |
| Sin estado de sesión en el servidor | Cada petición contiene el contexto necesario para procesarla. No depende de que el mismo proceso recuerde el paso anterior de esa conversación. |
| Caché | La respuesta permite determinar si puede reutilizarse. Se evitan consultas repetidas, con el riesgo de servir datos desactualizados si se gestiona mal. |
| Interfaz uniforme | Se emplean identificadores, representaciones, mensajes que describen cómo tratarlos y enlaces o controles para guiar el siguiente paso. |
| Sistema por capas | El cliente trata con su interlocutor inmediato. Puede haber un intermediario que distribuya la carga o almacene respuestas. |
| Código bajo demanda | Restricción opcional. El servidor puede ampliar la capacidad del cliente enviando código ejecutable, como un script. |
¿Dónde está la reserva al volver mañana? En el almacenamiento del servicio. El estado persistente del recurso es compatible con REST. Lo que se evita es depender de un recuerdo privado de la conversación para entender la petición siguiente.
> Una API que usa HTTP y devuelve datos estructurados puede cumplir solo parte de estas restricciones. Hay que comprobar su comportamiento.

## Cómo leer una petición HTTP
El método expresa la intención, el destino identifica el recurso, las cabeceras aportan metadatos y, cuando procede, el contenido transmite datos. El cliente solicita una representación con GET /reservas/82. La respuesta incluye un código que explica el resultado.
Una operación es **segura** si el cliente no solicita una modificación. Es **idempotente** si repetir peticiones idénticas tiene el mismo efecto pretendido en el servidor que realizar una sola. Pueden cambiar el código de respuesta y los registros de actividad.
| Método | Uso habitual | Propiedades definidas |
| GET | Recuperar una representación. | Seguro e idempotente. |
| HEAD | Obtener los metadatos de GET sin el contenido de respuesta. | Seguro e idempotente. |
| OPTIONS | Consultar opciones de comunicación. | Seguro e idempotente. |
| POST | Pedir procesamiento según el recurso, por ejemplo crear una reserva dentro de una colección. | No se garantiza idempotencia. |
| PUT | Crear o sustituir el estado en la dirección elegida. | Idempotente, no seguro. |
| DELETE | Retirar la asociación del recurso con la dirección. | Idempotente, no seguro. |
| PATCH | Aplicar un conjunto de cambios parciales. | No garantiza idempotencia. Depende de los cambios y las condiciones. |
### Dos pruebas rápidas
Un primer DELETE elimina la reserva y devuelve 204. El segundo encuentra que ya falta y responde 404. El resultado perseguido sigue siendo su ausencia. Un cambio parcial «incrementa en uno» sí acumula efecto al repetirse. «Fija en tres» puede diseñarse para que no lo acumule.
> Seguro en esta clasificación se refiere al efecto solicitado. Es otra cuestión que la comunicación esté protegida.

## Resultados, caché y concurrencia
| Código | Lectura en una biblioteca |
| 200, 201 | 200 indica éxito. 201 confirma la creación. Location puede señalar /reservas/82 como recurso creado. |
| 202, 204 | 202 acepta una solicitud para procesarla, sin asegurar el resultado final. 204 confirma éxito sin contenido de respuesta. |
| 304 | Tras una consulta condicional, se puede aprovechar la representación previa. La respuesta carece de contenido. |
| 400, 401, 403 | Petición incorrecta, ausencia de credenciales válidas o rechazo del acceso, respectivamente. El 401 exige un desafío de autenticación. |
| 404, 405 | El recurso no se encuentra o no se revela su existencia. En 405 el método se conoce pero no está admitido para ese recurso. |
| 409, 412 | Conflicto con el estado actual o incumplimiento de una precondición de las cabeceras. |
| 500, 503 | Error interno inesperado o indisponibilidad generalmente temporal. |
### Ejercicio de dos lecturas
La primera consulta devuelve la etiqueta de versión **ETag** "v1". Después, GET con If-None-Match: "v1" pregunta si hay otra representación. Si sigue igual, el servidor puede responder 304 sin retransmitirla. Cache-Control: no-cache exige validar antes de reutilizar. no-store prohíbe almacenar en caché.
Ana quiere sustituir la reserva solo si nadie la ha cambiado. Envía PUT con If-Match: "v1". Luis ya la actualizó a "v2". Al fallar la comparación fuerte y tratarse de un cambio distinto, corresponde 412. Ana debe recuperar la versión actual y decidir si mantiene el cambio.
> Si Ana omitió la condición y el horario ya está ocupado, el servicio puede comunicar el conflicto de negocio con 409.

## Formatos, descripciones y formas de diálogo
**JSON**, JavaScript Object Notation, es una notación de intercambio de datos. Un objeto contiene pares nombre y valor. Una lista ordenada de valores es un array. También hay cadenas, números, booleanos y null, que representa el valor nulo.
{"id":82,"confirmada":true,"avisos":["correo","app"]}
Los nombres y cadenas se escriben entre comillas dobles. true es un booleano y "true" sería texto. Una fecha se puede acordar como cadena. JSON carece de un tipo fecha propio. Un procesador de XML también puede expresar la reserva con elementos y atributos. Ambos requieren acordar el significado de los campos.
### Elegir según la pregunta
| Necesidad | Tecnología y límite |
| Describir una API HTTP | OpenAPI especifica rutas, operaciones, parámetros, esquemas y respuestas. El documento puede expresarse en JSON o YAML, otro lenguaje de serialización. |
| Invocar métodos remotos | gRPC permite definir métodos y mensajes, habitualmente con Protocol Buffers, y generar clientes. Admite intercambios individuales y flujos de mensajes. |
| Pedir campos concretos | GraphQL ofrece un lenguaje de consulta sobre un esquema tipado. El cliente selecciona, por ejemplo, solo título y hora. El servidor debe resolverlos y controlar el coste de la consulta. |
| Diálogo bidireccional | WebSocket mantiene un canal que permite enviar mensajes en ambos sentidos, útil para un tablero colaborativo. Hay que gestionar conexiones y reconexiones. |
> SOAP especifica mensajería. REST impone restricciones de diseño. JSON y XML representan datos. WSDL y OpenAPI describen interfaces. Cambiar de formato no determina por sí solo la arquitectura.

## Caso resuelto · quién consigue la sala
Una consulta devuelve F47 libre a Ana y Luis. Ana pide la reserva desde el móvil. Luis lo hace desde el mostrador. La aplicación tiene dos servidores detrás de un distribuidor de tráfico. Los dos comprueban que la última lectura indicaba disponibilidad.
### 1 · Localizar el punto de decisión
Desactivar el botón ayuda a cada persona a no pulsarlo dos veces. Aun así, hay dos clientes distintos. Un bloqueo en la memoria de cada servidor tampoco basta. El otro proceso puede tomar su propia decisión.
### 2 · Definir lo que no se puede incumplir
En este diseño, la tabla de ocupaciones activas admite una sola fila por franja. La franja ya identifica sala, día y hora. Una restricción de unicidad impide registrar F47 dos veces. La creación de la reserva y de su ocupación se confirma como una unidad, una **transacción**. Si falla la ocupación, se deshace también el alta.
### 3 · Explicar cada resultado
La transacción de Ana confirma antes. La de Luis no puede insertar la misma clave. El servicio traduce el conflicto a 409 y el mostrador refresca los horarios disponibles. Ana recibe 201 con la localización de la reserva si llega la respuesta.
### 4 · La respuesta de Ana se pierde
Antes de enviar su POST, el móvil generó un identificador de intento. El servidor lo guarda junto con la operación, la persona y su resultado. Si se repite el mismo intento con los mismos datos, recupera el resultado. Si se reutiliza el identificador con datos distintos, rechaza esa reutilización.
> La unicidad de la franja arbitra entre usuarios. La identificación del intento resuelve la repetición de una misma solicitud. Son dos problemas distintos.

## Ponte a prueba · capas y servicios
**1.** Hay un único proceso con módulos de presentación, reglas y acceso a datos. ¿Qué está demostrado?
A) Tres máquinas. B) Tres capas lógicas. C) Tres procesos independientes. D) Un servicio web por módulo.
**2.** Un organismo quiere localizar proveedores y después identificar las operaciones abstractas en WSDL 1.1. ¿Qué pareja debe consultar, en ese orden?
A) SOAP y port. B) UDDI y portType. C) WSDL y Header. D) XML y binding.
**3.** Un móvil lee una ficha con etiqueta fuerte "a". Otro cliente la cambia a "b". El móvil intenta guardar un cambio distinto con If-Match: "a". ¿Qué respuesta corresponde si se evalúa la condición?
A) 201. B) 202. C) 304. D) 412.
**4.** Un servicio de reservas atiende una petición en cualquier réplica. Cada petición identifica al usuario y el recurso. Los datos se guardan en una base compartida. ¿Qué se deduce?
A) La persistencia impide REST. B) Debe emplear XML. C) Es compatible con la restricción de ausencia de estado de sesión. D) Todo POST se vuelve idempotente.
### Corrección razonada
**1 B.** Los módulos separan responsabilidades. Para contar equipos o procesos se necesita información del despliegue.
**2 B.** UDDI permite descubrir. portType agrupa operaciones. El binding concreta protocolo y formato, y el port añade dirección.
**3 D.** Falla la precondición de escritura. 304 permite reutilizar una representación en una lectura condicional.
**4 C.** Persistir un recurso no exige recordar la conversación con el cliente. Para repetir un alta sin duplicarla hacen falta garantías adicionales.

## Repaso
### Dibuja la reserva de una sala de memoria
| Pista | Respuesta |
| Quién inicia | Cliente solicita. Servidor ofrece. Un servidor de aplicación es cliente cuando consulta datos. En una red entre iguales un participante puede asumir ambos papeles. |
| Quién hace qué | Presentación pide y muestra. Negocio autoriza y decide. Datos persisten y aplican restricciones. El botón no protege contra dos altas concurrentes. |
| Dónde se ejecuta | Capa lógica agrupa responsabilidades. Nivel físico separa ejecución. Tres capas pueden convivir en un proceso. Dos niveles típicos conectan cliente y servidor de datos. Tres interponen servidor de aplicación. |
| Cliente ligero o pesado | El ligero delega procesamiento y facilita cambios centrales. El pesado puede trabajar más en local, a cambio de instalar, actualizar y sincronizar. |
| Multidispositivo | Diseño adaptable ajusta la interfaz. Aplicación nativa aprovecha el dispositivo. Adaptador de servidor por tipo de cliente reduce viajes y puede duplicar lógica si se le trasladan reglas comunes. |
### Contrastes rápidos
Modelo, vista y controlador separan datos o estado, representación e interpretación de entradas. El patrón puede aplicarse dentro de la presentación. No cuenta máquinas.
Servidor web atiende HTTP, el protocolo de transferencia de hipertexto. El de aplicaciones ejecuta lógica y ofrece servicios de infraestructura. Pueden coexistir.
> Sin red, diferencia «pendiente de envío» de «confirmado». Al reconectar, el servidor arbitra. Un identificador del intento evita repetir el alta. Una clave única de franja evita adjudicarla dos veces.

## Las piezas que conectan aplicaciones
| Pregunta de examen | Asociación que hay que recuperar |
| ¿Qué se promete? | Una API es una interfaz de programación. El contrato fija datos, significado, errores y comportamiento. Sintaxis compartida y significado compartido son requisitos distintos. |
| ¿Quién intermedia? | Middleware comunica componentes y puede transformar, enrutar o gestionar transacciones. Una llamada a procedimiento remoto, RPC, añade latencia y fallos parciales. |
| ¿Cómo llegan los objetos? | CORBA usa un intermediario ORB y el lenguaje de interfaces IDL. RMI invoca métodos remotos en Java. DCOM distribuye componentes del modelo COM de Microsoft. |
| ¿Cuántos destinatarios? | Cola con consumidores competidores reparte trabajo. Publicación y suscripción distribuye el evento a las suscripciones interesadas. Una reentrega exige controlar duplicados. |
| ¿Cómo se coordina? | Arquitectura orientada a servicios, SOA. Orquestación con coordinador. Coreografía por eventos acordados. El bus de servicios puede mediar y transformar. |
### El cuarteto clásico
**UDDI** registra y permite descubrir. Blancas identifican, amarillas clasifican y verdes detallan el acceso. **WSDL** describe. En 1.1, types y message definen datos, portType agrupa operaciones, binding concreta protocolo y formato, port añade dirección y service agrupa puertos. En 2.0 busca interface y endpoint.
**SOAP** define el mensaje. Envelope contiene Header opcional y Body obligatorio. Fault va en Body. En 1.2, Sender orienta al emisor y Receiver al receptor. **XML** marca los datos. XSD describe el esquema.
> Cuando piden localizar, piensa en registro. Cuando piden invocar, identifica contrato, formato y dirección.

## Recursos web en tres decisiones
**REST** identifica recursos y transfiere representaciones. Recuerda cliente y servidor, peticiones completas sin depender de sesión previa, caché, interfaz uniforme, capas y código bajo demanda opcional. El servidor sí puede conservar reservas.
**JSON** expresa objetos, listas, cadenas, números, booleanos y null. **OpenAPI** documenta operaciones HTTP. **GraphQL** selecciona campos sobre un esquema. **WebSocket** permite diálogo bidireccional.
| Decisión | Recupera la regla sin mirar los apuntes |
| ¿Se pide cambiar algo? | GET consulta, HEAD omite el contenido, OPTIONS consulta opciones. Son seguros e idempotentes. PUT crea o sustituye y DELETE retira. Ambos son idempotentes aunque el código devuelto pueda variar. |
| ¿Qué pasa al repetir? | POST procesa y PATCH cambia parcialmente. No se presupone idempotencia. Repetir «suma uno» acumula efecto. Repetir «fija en dos» puede conservarlo. |
| ¿Ha cambiado desde la lectura? | ETag identifica versión. GET con If-None-Match coincidente permite 304. PUT con If-Match obsoleto y cambio distinto lleva a 412. Conflicto con la ocupación actual sin precondición, 409. |
### Códigos por parejas
201 creado, 202 aceptado sin terminar, 204 éxito sin contenido. 401 exige credenciales válidas, 403 deniega. 404 recurso ausente u oculto, 405 método no admitido. 500 error inesperado, 503 indisponibilidad.
> Autoprueba. Dos DELETE devuelven 204 y 404. ¿Se rompe la idempotencia? No. Al final el recurso sigue retirado. La prueba es el efecto esperado, no repetir la respuesta.

## Fuentes
[Programa · IX.4](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24839)
[INAP · 20, 61 y 62](https://www.inap.es/documents/59312/2194953/Cuestionario_GSI-L_INAP.pdf/c7f32350-c713-c77a-e5c0-4e5cdda130e5)
[Capas](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/n-tier)
[P2P](https://www.rfc-editor.org/rfc/rfc5694)
[MVC](https://martinfowler.com/eaaCatalog/modelViewController.html)
[Clientes](https://learn.microsoft.com/en-us/azure/architecture/patterns/backends-for-frontends)
[Sin red](https://developer.android.com/topic/architecture/data-layer/offline-first)
[Tomcat](https://tomcat.apache.org/)
[CORBA](https://www.omg.org/spec/CORBA/3.4/About-CORBA)
[RMI](https://docs.oracle.com/en/java/javase/21/docs/specs/rmi/arch.html)
[DCOM](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-dcom/4a893f3d-bd29-48cd-9f43-d9777a4415b0)
[Beans](https://jakarta.ee/specifications/enterprise-beans/4.0/)
[Mensajes](https://www.rabbitmq.com/tutorials/tutorial-three-python)
[Saga](https://learn.microsoft.com/en-us/azure/architecture/patterns/saga)
[Servicios web](https://www.w3.org/TR/ws-arch/)
[SOAP 1.1](https://www.w3.org/TR/2000/NOTE-SOAP-20000508/)
[SOAP 1.2](https://www.w3.org/TR/soap12-part1/)
[WS-Addressing](https://www.w3.org/TR/ws-addr-core/)
[WS-Security](https://docs.oasis-open.org/wss-m/wss/v1.1.1/os/wss-SOAPMessageSecurity-v1.1.1-os.html)
[WSDL 1.1](https://www.w3.org/TR/2001/NOTE-wsdl-20010315)
[WSDL 2.0](https://www.w3.org/TR/wsdl20/)
[UDDI](https://www.ibm.com/docs/en/rsas/7.5.0?topic=standards-universal-description-discovery-integration-uddi)
[REST](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm)
[HTTP](https://www.rfc-editor.org/rfc/rfc9110)
[Caché](https://www.rfc-editor.org/rfc/rfc9111)
[PATCH](https://www.rfc-editor.org/rfc/rfc5789)
[JSON](https://www.rfc-editor.org/rfc/rfc8259)
[OpenAPI](https://spec.openapis.org/oas/v3.1.1.html)
[gRPC](https://grpc.io/docs/what-is-grpc/core-concepts/)
[GraphQL](https://graphql.org/learn/queries/)
[WebSocket](https://www.rfc-editor.org/rfc/rfc6455)
