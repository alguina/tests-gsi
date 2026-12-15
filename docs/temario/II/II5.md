# II.5 · Arquitectura de bases de datos, SQL e interoperabilidad

## Cinco solicitudes, tres oficinas y una pregunta
La oficina Centro tiene dos solicitudes. En la primera se tardaron cinco días en ofrecer cita y la segunda sigue pendiente. En Norte hay otras dos, con esperas de nueve y cinco días. Sur todavía no ha recibido ninguna. Hay una quinta solicitud sin oficina asignada, con una espera de dos días.
Se pide un informe que incluya a **todas las oficinas**. Un primer intento omite Sur. Otro informa de que Sur tiene una solicitud. Para resolverlo hay que entender cómo se almacenan las relaciones, qué conserva una operación de unión y qué cuenta exactamente cada función.
### Mapa del tema
| Pregunta | Recorrido |
| ¿Qué ve cada usuario y qué se guarda? | Los tres esquemas de referencia, sus correspondencias y la independencia de datos. |
| ¿Quién hace el trabajo? | El sistema gestor, su catálogo, los componentes de proceso y los de almacenamiento. |
| ¿Qué datos son válidos? | Modelo relacional, reglas de Codd, claves, restricciones e integridad. |
| ¿Cómo expreso y compruebo el informe? | Lenguaje de consulta estructurada, SQL. Definición, cambios, consultas, valores ausentes, agrupaciones y transacciones. |
| ¿Qué ocurre si cambiamos de gestor? | Norma internacional de SQL, interfaces de acceso, controladores e intercambio de datos. |
> Trabajaremos siempre con las mismas cinco solicitudes. Cuando el resultado cambie, habrá que explicar qué filas se han perdido, duplicado, agrupado o conservado.

## Base de datos, gestor y aplicación
Una **base de datos** es un conjunto organizado de datos relacionados. El **sistema de gestión de bases de datos**, SGBD, es el software que permite definirlos, mantenerlos, consultarlos y controlar su uso. En inglés se usa DBMS por Database Management System.
La aplicación de citas muestra un formulario, comprueba los datos que recibe y pide al gestor que guarde la solicitud. El gestor coordina a los usuarios, comprueba restricciones y decide cómo acceder a los datos persistentes.
| Concepto | Qué significa en la oficina |
| Modelo de datos | Reglas generales con las que se representan y manipulan los datos. En el modelo relacional se utilizan relaciones y operaciones sobre ellas. |
| Esquema | Descripción de la estructura y restricciones. Una solicitud tiene identificador, oficina y días de espera. Cada identificador es único. |
| Instancia o estado | Contenido en un momento concreto. Hoy son cinco solicitudes. Al entrar otra cambia el estado, aunque la estructura siga igual. |
| Catálogo o diccionario | Metadatos sobre objetos, columnas, tipos, restricciones, permisos y otros elementos. Permite, por ejemplo, averiguar qué columnas componen una clave. |
### Distinguir las herramientas
PostgreSQL, MySQL, MariaDB y Oracle Database permiten trabajar con datos relacionales. Un producto puede añadir objetos, documentos u otras capacidades. Apache Cassandra utiliza un modelo distribuido de columnas anchas. Que disponga de un lenguaje parecido a SQL no la convierte en un gestor relacional clásico.
> El mismo término puede depender del contexto. En muchos productos un esquema también es un espacio de nombres para agrupar tablas y otros objetos. En arquitectura de datos, aquí significa la descripción de un nivel.

## Los tres niveles de ANSI/SPARC
El Instituto Nacional Estadounidense de Estándares, **ANSI**, contó con un comité de planificación y requisitos de estándares, **SPARC** por Standards Planning and Requirements Committee. Su arquitectura de referencia separa lo que perciben los usuarios, el significado global de la base y su representación interna.
| Nivel | Qué describe |
| Externo | Cada grupo dispone de una visión útil para su trabajo. Atención consulta solicitudes y sedes. Dirección recibe cifras por zona. Puede haber varios esquemas externos. |
| Conceptual | El esquema global describe entidades, relaciones y restricciones. Una solicitud puede tener una oficina. Una oficina puede recibir muchas solicitudes. No interesa en qué página se guardó una de ellas. |
| Interno | Describe la representación de almacenamiento, organización de registros, archivos, páginas, índices y vías de acceso. |
### Cómo se comunican
Una **correspondencia externo-conceptual** relaciona los elementos visibles con los del esquema global. El total por sede se obtiene agrupando solicitudes vinculadas a la sede. Una **correspondencia conceptual-interna** explica cómo se representa esa información en el almacenamiento.
Una vista SQL puede ofrecer esa perspectiva externa mediante una consulta con nombre. Los tres niveles son un marco para razonar. Un producto no tiene por qué presentar tres ficheros separados llamados externo, conceptual e interno.
> La pregunta de examen puede ofrecer presentación, negocio y datos. Esa clasificación divide responsabilidades de una aplicación. Los tres esquemas ANSI/SPARC describen visiones de una misma base de datos.

## Independencia física y lógica
Hay **independencia de datos** cuando se puede modificar un esquema sin exigir que cambie el esquema inmediatamente superior. El cambio puede obligar a ajustar la correspondencia entre ambos. Para clasificarlo identifica primero el nivel modificado.
| Modificación | Qué se mantiene y por qué |
| Crear un índice para buscar por oficina | Cambia la vía interna de acceso. Las tablas y relaciones lógicas se mantienen. Independencia física. |
| Redistribuir los archivos entre unidades | Se modifica la ubicación física. La definición conceptual de solicitud sigue igual. Independencia física. |
| Separar la zona de la tabla Oficina en otra relación y reconstruir la visión anterior | Cambia el esquema conceptual. Una nueva consulta ofrece los mismos campos a la aplicación. Independencia lógica. |
| Añadir un nuevo campo opcional que no aparece en las vistas antiguas | Puede conservarse cada esquema externo. Es otro caso de independencia lógica. |
### Cuándo no se cumple
Si una aplicación espera todas las columnas en un orden fijo y recibe una nueva en medio, puede fallar. Una vista que seleccione explícitamente los campos esperados reduce esta dependencia. Si se elimina la fecha original y no queda información para reconstruirla, una vista no puede inventarla.
> Física protege al esquema conceptual de cambios internos. Lógica protege a las vistas externas de cambios conceptuales. Crear un índice puede alterar el rendimiento y el orden observado de una consulta sin ordenación explícita. El significado de los datos sigue siendo el mismo.

## El viaje de una consulta por el gestor
Una persona pide los números de solicitud de la oficina 10. SQL expresa qué filas necesita. El procesador de consultas decide qué operaciones usar para llegar a ellas.
### Componentes de proceso del modelo clásico
| Componente | Responsabilidad |
| Intérprete del lenguaje de definición de datos, DDL por Data Definition Language | Procesa la declaración de una tabla o una restricción y registra su descripción en el catálogo. |
| Compilador del lenguaje de manipulación de datos, DML por Data Manipulation Language | Analiza instrucciones de consulta o modificación, las traduce a una representación interna y participa en la obtención de un plan de ejecución. |
| Precompilador de DML embebido | Cuando se inserta SQL en un programa anfitrión, identifica esas instrucciones y las sustituye por llamadas apropiadas para preparar la compilación. |
| Motor de evaluación o ejecución | Ejecuta el plan, obtiene registros mediante los servicios de almacenamiento y devuelve los resultados. |
### Del texto al plan
El análisis distingue si la consulta está bien escrita, si existen las columnas y si tienen tipos compatibles. El optimizador considera alternativas equivalentes. En cinco filas puede resultar más económico leerlas todas que recorrer primero un índice y después acceder a las filas.
En un programa que envía consultas mediante una biblioteca puede no aparecer ningún precompilador de SQL embebido. La clasificación sirve para reconocer la función cuando sí existe.
> Un ejercicio que pida exclusivamente componentes de proceso puede mezclarlos con el gestor de archivos o el de transacciones. Estos últimos pertenecen a los servicios que permiten almacenar y coordinar el acceso.

## Almacenamiento y servicios comunes
El motor de ejecución necesita leer, cambiar y guardar registros. Para ello suele solicitar páginas al gestor de almacenamiento. Una página es una unidad en la que se agrupan datos para su lectura o escritura.
| Servicio | Trabajo que realiza |
| Gestión de archivos y espacio | Organiza registros y páginas y administra el espacio disponible. |
| Gestión de búferes | Mantiene en memoria copias de páginas para reutilizarlas. Una página modificada puede estar pendiente de escritura. |
| Autorización e integridad | Comprueba si el usuario puede realizar la operación y si el resultado respeta las restricciones declaradas. |
| Transacciones y concurrencia | Coordina lecturas y cambios simultáneos de acuerdo con las garantías de aislamiento. |
| Recuperación | Utiliza información persistente que permite restablecer un estado coherente tras un fallo. |
### Otro diagrama de referencia
El grupo de trabajo sobre el marco de arquitectura de bases de datos, **DAFTG** por Database Architecture Framework Task Group, publicó un modelo de referencia para la normalización de gestores. En él aparece el **DMCS**, Data Mapping Control System, núcleo que ofrece operaciones de descripción y manipulación.
Una **DMT**, Data Management Tool o herramienta de gestión de datos, puede traducir peticiones de otro modelo a las operaciones de ese núcleo. El foco es la separación de funciones e interfaces.
> Si las opciones hablan de vistas, significado global y almacenamiento, se preguntan los tres esquemas. Si se habla de traducir operaciones hacia un núcleo común, se están describiendo componentes del gestor.

## Leer el modelo relacional
En el modelo de Edgar F. Codd una **relación** puede imaginarse como una tabla, un **atributo** como una columna y una **tupla** como una fila. Un **dominio** define los valores posibles para un atributo. La cabecera declara los atributos y el cuerpo contiene las tuplas.
### Nuestro conjunto de ensayo
La relación Oficina asocia 10 con Centro, 20 con Norte y 30 con Sur. En Solicitud, id distingue solicitudes, oficina permite localizar la sede y dias expresa la espera. NULL marca información ausente.
| id | oficina | dias |
| 101 | 10 | 5 |
| 102 | 10 | NULL |
| 103 | 20 | 9 |
| 104 | 20 | 5 |
| 105 | NULL | 2 |
El **grado** de Solicitud es 3 por sus tres atributos. Su **cardinalidad** actual es 5 por sus cinco tuplas. La solicitud 102 todavía no tiene espera conocida. La 105 dispone de una espera registrada por el servicio central y carece de oficina asignada.
### Qué cambia en SQL
Una relación matemática es un conjunto sin tuplas duplicadas. Las tablas y resultados de SQL pueden contener repeticiones si nada las impide. El modelo tampoco impone un orden de filas. Si se necesita un orden de presentación hay que pedirlo.
> Cinco tuplas no implican cinco valores distintos en cada columna. El dato 5 se repite en dos solicitudes diferentes. Quitar duplicados de una columna no equivale a eliminar solicitudes repetidas.

## De superclave a clave ajena
Una **superclave** es un conjunto de atributos que identifica de manera unívoca cada tupla en todos los estados permitidos. Si se puede quitar un atributo sin perder esa capacidad, sobra información para identificar.
| Nombre | Cómo se elige |
| Clave candidata | Superclave mínima por inclusión. Ningún subconjunto propio basta para identificar. Puede haber varias y no tienen que medir lo mismo. |
| Clave primaria | Candidata seleccionada como identificador principal. Sus componentes son únicos en conjunto y ninguno puede ser nulo. |
| Clave alternativa | Otra candidata que no fue elegida como primaria. Puede declararse con unicidad y obligatoriedad. |
| Clave compuesta | Está formada por más de un atributo. Por ejemplo, oficina y número local si la numeración se repite en sedes distintas. |
| Clave ajena, externa o foránea | Vincula una fila con una clave admitida de la relación referenciada. Puede repetirse en la tabla que apunta a ella. |
### Resolver la pregunta de la clave mínima
Suponemos que cada solicitud tiene un id único en todo el sistema y que también hay un código de registro obligatorio y único. Tanto id como código son candidatos. Si elegimos id como primaria, código queda como alternativa. El par id y dias es superclave, pero no candidata. Basta id.
> Que hoy todos los nombres de oficina sean distintos no prueba que nombre sea clave candidata. Hace falta una regla que impida repetirlo en cualquier estado válido. Una clave foránea puede referirse a una clave única admitida aunque no sea la primaria.

## Integridad y acciones ante cambios
La **integridad de dominio** limita qué valores admite cada campo. La **integridad de entidad** exige una identificación válida mediante la clave primaria. La **integridad referencial** mantiene coherentes las referencias entre filas.
### Comprueba las cinco solicitudes
Un id 101 repetido viola la clave. Una espera de −2 incumple la regla de que los días conocidos no pueden ser negativos. Una oficina 99 sin fila correspondiente viola la referencia. Permitir oficina nula admite la solicitud 105 sin obligar a crear una oficina ficticia.
| Acción al eliminar la oficina 10 | Resultado para sus solicitudes |
| RESTRICT | Impide la eliminación mientras queden referencias que la bloquean. |
| NO ACTION | Exige que se cumpla la restricción al comprobarla. En sistemas y restricciones que admiten diferirla, la comprobación puede ser posterior. |
| CASCADE | Eliminar la oficina propaga la eliminación a las filas dependientes. Hay que decidir si ese efecto es correcto para el histórico. |
| SET NULL | Deja sin oficina las filas dependientes. La columna debe admitir nulos. |
| SET DEFAULT | Aplica el valor predeterminado. Si este genera otra referencia, también debe ser válida. |
### Cuando la clave tiene varios campos
En el comportamiento MATCH SIMPLE, un nulo en cualquier componente puede evitar la comprobación de la referencia compuesta. Con MATCH FULL se admite la ausencia conjunta, pero no una combinación parcialmente nula. Para exigir siempre la referencia se declaran obligatorios los campos pertinentes.
> ON DELETE rige lo que ocurre al borrar la fila de destino. ON UPDATE rige el cambio de la clave referenciada. No hacen falta dos oficinas Centro para almacenar dos solicitudes de Centro.

## Las reglas de Codd de la 0 a la 6
Se conocen como las doce reglas, precedidas de una regla cero. Son criterios formulados para valorar el carácter relacional de un sistema. Un producto comercial denominado relacional puede cumplirlos en distintos grados.
| Regla | Pista para identificarla |
| 0. Fundamental | El sistema debe poder gestionar la base enteramente mediante sus capacidades relacionales. |
| 1. Información | En el nivel lógico toda la información se representa mediante valores en tablas. |
| 2. Acceso garantizado | Para localizar un valor individual se usa nombre de tabla, valor de la clave primaria y nombre de columna. |
| 3. Tratamiento sistemático de nulos | La información ausente recibe tratamiento coherente. Un nulo se distingue de cero y de una cadena vacía en el modelo. |
| 4. Catálogo dinámico | El catálogo tiene representación relacional y los usuarios autorizados pueden consultarlo con el lenguaje de datos. |
| 5. Sublenguaje completo | Debe existir al menos un lenguaje relacional con definición, vistas, manipulación, integridad, autorizaciones y control de transacciones. |
| 6. Actualización de vistas | Las vistas teóricamente actualizables deben poder actualizarse. Esto no implica que toda vista admita cualquier modificación. |
### El ejemplo de las tres coordenadas
Para saber la espera de la solicitud 103 se usa Solicitud, id 103 y columna dias. El resultado es 9. Nadie necesita la dirección de un bloque de disco ni el número de fila en pantalla.
> Si la pista es «valores en tablas», regla 1. Si da las tres coordenadas para recuperar uno de esos valores, regla 2. Si trata de consultar la propia descripción de las tablas, regla 4.

## Las reglas de Codd de la 7 a la 12
La segunda parte examina si el sistema conserva las propiedades relacionales al cambiar grupos de filas, rediseñar los datos o utilizar vías alternativas de acceso.
| Regla | Cómo reconocerla |
| 7. Operaciones de alto nivel | Inserción, modificación y borrado deben poder aplicarse a conjuntos de filas. Una instrucción puede afectar a todas las solicitudes de una sede. |
| 8. Independencia física | Cambiar el modo de almacenamiento o acceso no debe obligar a reescribir los programas que utilizan el contenido lógico. |
| 9. Independencia lógica | Los cambios lógicos que conservan la información y permiten mantener las vistas previas no deben obligar a rehacer las aplicaciones. |
| 10. Independencia de integridad | Las restricciones se pueden definir en el lenguaje de datos y almacenar en el catálogo, sin depender exclusivamente del código de cada aplicación. |
| 11. Independencia de distribución | La aplicación debe poder trabajar sin depender de cómo se reparten físicamente los datos entre ubicaciones. |
| 12. No subversión | Una interfaz de menor nivel no debe permitir eludir las reglas de integridad relacionales. |
### Distinguir 10 y 12
Si la espera no puede ser negativa y el gestor ofrece una restricción declarativa en la tabla, se está aplicando la idea de la regla 10. Si además una vía de acceso de bajo nivel debe respetarla, se está preguntando por la regla 12.
> La regla 7 habla de actuar sobre conjuntos. Consultar muchas filas ya era posible. La pista más reveladora es que también se puedan insertar, modificar o eliminar varias con una sola operación.

## Dependencias y normalización
Una **dependencia funcional** X → Y significa que dos filas que coincidan en X han de coincidir en Y. X es el determinante. La dependencia es trivial si Y ya está incluido en X. Por ejemplo, (oficina, trámite) → oficina es trivial.
### Por qué separar la oficina
Imagina una única tabla con id, oficina, nombreOficina y dias. Suponemos que cada oficina tiene un único nombre vigente. Por tanto, oficina → nombreOficina. Repetir el nombre en cada solicitud obliga a corregir muchas filas al renombrar Centro. Borrar la última solicitud de Norte podría hacer desaparecer el nombre de la sede.
Separar Oficina y Solicitud evita esos problemas. Una descomposición sin pérdida permite recuperar las combinaciones originales sin inventar otras. También conviene poder comprobar las dependencias con las tablas resultantes.
| Forma normal | Qué exige |
| Primera, 1FN | Un valor del dominio previsto por atributo y tupla, sin grupos de valores repetidos en una celda. |
| Segunda, 2FN | Además de 1FN, cada atributo no primo depende de la totalidad de cada clave candidata, sin dependencia parcial de una de ellas. Un atributo primo pertenece a alguna candidata. |
| Tercera, 3FN | Para cada dependencia no trivial X → A con A simple, X debe ser superclave o A debe ser primo. |
| Boyce-Codd, FNBC | Cada determinante de una dependencia funcional no trivial debe ser superclave. Desaparece la excepción del atributo primo. |
> A → A es trivial y no puede servir para detectar una infracción de Boyce-Codd. Una superclave puede contener atributos sobrantes. Exigir que todo determinante sea una clave mínima sería más restrictivo de lo que pide la definición.

## Qué operación relacional hay detrás
El álgebra relacional combina operaciones que reciben relaciones y producen relaciones. El lenguaje de consulta estructurada, **SQL** por Structured Query Language, permite describir muchos de esos resultados dejando la elección del procedimiento al gestor.
| Operación | Resultado en el ejemplo |
| Selección | Filtra filas. Con oficina = 10 quedan las solicitudes 101 y 102. En SQL se suele expresar con WHERE. |
| Proyección | Escoge atributos. Si se proyecta solo dias entre las esperas conocidas, el conjunto contiene 2, 5 y 9. En SQL se necesita DISTINCT para eliminar la repetición del 5. |
| Producto cartesiano | Combina cada fila con todas las de la otra tabla. Tres oficinas por cinco solicitudes producen 15 parejas. |
| Reunión o join | Combina según una condición. Al exigir que coincida la oficina, se obtienen cuatro parejas válidas. |
| Unión, intersección y diferencia | Entre los conjuntos de oficinas {10, 20, 30} y {10, 20}, la unión da los tres códigos, la intersección los dos primeros y la diferencia del primero menos el segundo da 30. |
### La pregunta con «todos»
Si se pide qué oficinas ofrecen **todos** los trámites obligatorios, puede utilizarse la división relacional. Una forma de razonar es buscar las oficinas para las que no existe un trámite obligatorio sin cubrir. En SQL se puede expresar con dos pruebas de inexistencia.
> La palabra SELECT introduce la lista de expresiones del resultado. En álgebra, seleccionar filtra tuplas y proyectar elige atributos. Son dos decisiones que caben en la misma sentencia SQL.

## Familias de sentencias SQL
Para clasificar una sentencia identifica su efecto principal. Definir una tabla, añadir una fila y confirmar el conjunto de cambios son trabajos distintos.
| Familia | Comandos y función |
| Definición, DDL | CREATE crea objetos, ALTER cambia su definición y DROP elimina el objeto. CREATE VIEW define una vista aunque incluya una consulta. |
| Manipulación, DML | INSERT incorpora filas, UPDATE las modifica y DELETE las borra. MERGE permite decidir operaciones según la correspondencia entre origen y destino en gestores que lo admiten. |
| Consulta, DQL por Data Query Language | SELECT recupera o calcula datos. Algunos esquemas didácticos la separan como DQL y otros la incluyen en DML en sentido amplio. |
| Control de acceso, DCL por Data Control Language | GRANT concede privilegios y REVOKE los retira. Pueden existir otras vías de concesión, por ejemplo pertenecer a un rol. |
| Control de transacciones, TCL por Transaction Control Language | COMMIT confirma, ROLLBACK revierte cambios no confirmados y SAVEPOINT marca un punto de retorno parcial. |
### Tres formas de hacer desaparecer datos
DELETE permite seleccionar filas mediante WHERE. Sin filtro alcanza todas las filas visibles que corresponda eliminar. TRUNCATE vacía una tabla sin admitir ese filtro y conserva la definición. DROP TABLE elimina la propia tabla.
En PostgreSQL se puede revertir TRUNCATE dentro de una transacción. Otras plataformas tienen reglas distintas sobre confirmaciones implícitas. No deduzcas una garantía universal a partir de la familia del comando.
> En el test que empareja CREATE, SELECT, DROP e INSERT con DDL o DML, CREATE pertenece inequívocamente a la definición de objetos. La variación de criterio sobre SELECT no la convierte en DDL.

## Definir el ejemplo con SQL
Cada instrucción en negrita se ejecuta por separado. En un guion SQL se puede añadir un punto y coma al final de cada una. Se crean primero las oficinas porque la segunda tabla va a referirse a ellas. Los tipos INTEGER y VARCHAR(40) indican entero y cadena de longitud variable de hasta 40 caracteres en gestores que aplican ese límite.
### Estructura
**CREATE TABLE Oficina (codigo INTEGER PRIMARY KEY, nombre VARCHAR(40) NOT NULL UNIQUE)**
**CREATE TABLE Solicitud (id INTEGER PRIMARY KEY, oficina INTEGER REFERENCES Oficina(codigo), dias INTEGER CHECK (dias >= 0))**
En este ejercicio se exige que el nombre de oficina sea obligatorio y único. NOT NULL prohíbe la ausencia y UNIQUE impide repetir valores conocidos. PRIMARY KEY establece la clave primaria. REFERENCES declara la clave ajena y CHECK comprueba una condición.
### Estado inicial
**INSERT INTO Oficina (codigo, nombre) VALUES (10, 'Centro'), (20, 'Norte'), (30, 'Sur')**
**INSERT INTO Solicitud (id, oficina, dias) VALUES (101, 10, 5), (102, 10, NULL), (103, 20, 9), (104, 20, 5), (105, NULL, 2)**
Las comillas simples delimitan texto. NULL se escribe sin ellas. La lista de columnas determina a qué campo se asigna cada posición de los valores.
> La restricción CHECK (dias >= 0) rechaza un resultado falso. Con NULL la comparación da desconocido y la fila puede pasar. Si tampoco se admitiera la ausencia, habría que añadir NOT NULL. Aquí queremos conservar la solicitud pendiente.

## Escribir y leer una consulta
Buscamos solicitudes con una espera conocida entre cinco y nueve días, de mayor a menor, y en los empates ponemos primero el número más bajo.
| Fragmento | Cómo se interpreta |
| SELECT id, dias AS espera | Se muestran dos columnas. AS asigna un alias al resultado. No modifica la definición de Solicitud. |
| FROM Solicitud | La fuente es la tabla de las cinco solicitudes. |
| WHERE dias BETWEEN 5 AND 9 | BETWEEN incluye los dos extremos. Pasan 101, 103 y 104. La espera desconocida no satisface el filtro. |
| ORDER BY dias DESC, id ASC | Se ordena primero por espera descendente y, en caso de empate, por identificador ascendente. |
El resultado ordenado es (103, 9), (101, 5) y (104, 5). Si solo se pidieran los dos primeros, el orden del empate decidiría cuál de las esperas de cinco días entra.
### Otros predicados
**IN (10, 20)** comprueba pertenencia. **LIKE 'N%'** busca un texto que empiece por N. El signo % admite cero o más caracteres. El guion bajo representa uno. La distinción entre mayúsculas y minúsculas depende de las reglas de comparación empleadas.
**AND** exige que se cumplan ambas condiciones. **OR** admite al menos una. AND tiene prioridad sobre OR. Si queremos oficinas 10 o 20 y además cinco días, escribimos (oficina = 10 OR oficina = 20) AND dias = 5.
> Sin los paréntesis, oficina = 10 OR oficina = 20 AND dias = 5 admitiría también la 102, porque su oficina ya satisface la primera alternativa.

## Lógica de tres valores y nulos
En SQL una comparación ordinaria que involucra NULL suele producir **desconocido**. La cláusula WHERE conserva solo las filas para las que la condición es verdadera. Así se explica por qué una fila parece perderse tanto en el filtro como en su supuesta negación.
| Condición sobre dias | Solicitudes que pasan |
| dias = 5 | 101 y 104. |
| dias <> 5 | 103 y 105. La espera de 102 es desconocida. |
| dias = NULL | Ninguna con la semántica SQL ordinaria. La prueba correcta es IS NULL. |
| dias IS NULL | 102. |
| dias <> 5 OR dias IS NULL | 102, 103 y 105. Ahora se ha decidido incluir explícitamente las ausencias. |
### Cómo combinar desconocido
Negar desconocido sigue dando desconocido. Con AND, falso basta para que el resultado sea falso. Verdadero AND desconocido queda desconocido. Con OR, verdadero basta para que el resultado sea verdadero. Falso OR desconocido queda desconocido.
La función **COALESCE** devuelve la primera expresión no nula de una lista. COALESCE(dias, 0) mostraría 0 para la 102. **NULLIF(a, b)** da nulo cuando los dos valores son iguales y en otro caso devuelve a. Se puede usar NULLIF(total, 0) para evitar una división por cero.
> Sustituir ausencias por cero para presentar un informe es una decisión de significado. Si se hace antes de calcular una media, se está suponiendo que las personas pendientes esperaron cero días.

## Unir tablas y explicar las filas sin pareja
Damos a Oficina el alias o y a Solicitud el alias s. La condición de unión es o.codigo = s.oficina. Centro se combina con 101 y 102. Norte con 103 y 104. Sur carece de solicitudes y la 105 carece de oficina.
| Operación con Oficina a la izquierda | Filas obtenidas |
| CROSS JOIN | 15. Todas las combinaciones, sin exigir coincidencia. |
| INNER JOIN con la condición | 4. Solo las parejas que cumplen la igualdad. |
| LEFT JOIN con la condición | 5. Las cuatro parejas y una fila para Sur con las columnas de Solicitud a NULL. |
| RIGHT JOIN con la condición | 5. Las cuatro parejas y una fila para la solicitud 105 con las columnas de Oficina a NULL. |
| FULL OUTER JOIN con la condición | 6. Las cuatro parejas y las dos filas sin pareja. |
### Contestar la primera parte del informe
**SELECT o.nombre, s.id FROM Oficina o LEFT JOIN Solicitud s ON o.codigo = s.oficina ORDER BY o.codigo, s.id**
Aparecen Centro dos veces, Norte dos y Sur una con id ausente. La consulta parte de las oficinas y conserva todas. Si se quiere localizar solicitudes sin asignación, es más sencillo filtrar la columna oficina de Solicitud con IS NULL.
> LEFT y RIGHT dan aquí cinco filas cada una. Cuatro coinciden y la quinta cambia según el lado que se conserva. Comprobar solo el número de resultados puede ocultar un error de orientación.

## Poner una condición en ON o en WHERE
Se quiere conservar **todas** las oficinas y mostrar, si existe, la solicitud con espera superior a cinco días. Solo la 103 de Norte cumple el umbral.
### Primera versión, filtrar al emparejar
**SELECT o.codigo, s.id FROM Oficina o LEFT JOIN Solicitud s ON o.codigo = s.oficina AND s.dias > 5 ORDER BY o.codigo**
Centro no encuentra solicitud válida y se conserva con id nulo. Norte se empareja con 103. Sur se conserva sin pareja. El resultado tiene tres filas, (10, NULL), (20, 103) y (30, NULL).
### Segunda versión, filtrar tras la unión
**SELECT o.codigo, s.id FROM Oficina o LEFT JOIN Solicitud s ON o.codigo = s.oficina WHERE s.dias > 5 ORDER BY o.codigo**
Primero se forman las parejas de cada sede y la fila sin pareja de Sur. Al aplicar WHERE, las esperas de cinco quedan fuera y las esperas nulas tampoco producen verdadero. Solo sobrevive (20, 103).
### Por qué añadir «o sin pareja» no siempre lo arregla
Si en la segunda consulta añadimos OR s.id IS NULL, vuelve Sur. Centro sigue fuera, porque inicialmente sí tenía parejas y ninguna cumplía la condición de espera. No se había generado para ella una fila con id nulo.
> En una unión exterior, ON determina qué constituye una pareja válida antes de conservar los elementos sin pareja. WHERE decide qué filas sobreviven después. Mover una condición de un sitio al otro puede cambiar el informe.

## Agrupar y contar sin inventar una solicitud
La consulta del informe debe devolver una fila por oficina, el número de solicitudes y el número de esperas conocidas. Usamos el identificador de solicitud, que no puede ser nulo en una solicitud real.
**SELECT o.codigo, COUNT(*) AS filas, COUNT(s.id) AS altas, COUNT(s.dias) AS medidas FROM Oficina o LEFT JOIN Solicitud s ON o.codigo = s.oficina GROUP BY o.codigo ORDER BY o.codigo**
| Oficina | Filas / altas / medidas | Razón |
| 10 | 2 / 2 / 1 | Centro tiene dos solicitudes y una espera todavía desconocida. |
| 20 | 2 / 2 / 2 | En Norte existen ambas solicitudes y ambas esperas. |
| 30 | 1 / 0 / 0 | La unión conserva Sur con una fila sin pareja. COUNT(*) la cuenta. Las otras funciones ignoran sus nulos. |
### Agregar sobre la propia tabla Solicitud
**SELECT COUNT(*), COUNT(dias), COUNT(DISTINCT dias), SUM(dias), AVG(dias) FROM Solicitud**
Hay 5 filas, 4 esperas conocidas y 3 esperas distintas. La suma vale 5 + 9 + 5 + 2 = 21. La media matemática es 21 / 4 = 5,25. Con los datos nulos sustituidos por cero se obtendría 21 / 5 = 4,2. Para obtener decimales en gestores con promedio entero, convierte primero a un tipo decimal.
> El informe por oficinas cuenta cuatro altas asignadas. La tabla completa tiene cinco. La 105 explica la diferencia. En un conjunto vacío COUNT devuelve cero. SUM y AVG sin valores que agregar devuelven NULL.

## El orden lógico de una consulta agrupada
Se piden las oficinas asignadas con al menos dos esperas conocidas. Para cada una se desea la media, mostrando primero la más alta.
| Texto de la consulta | Papel de cada parte |
| SELECT oficina, AVG(dias) AS media | El resultado tendrá la clave del grupo y una medida calculada sobre él. |
| FROM Solicitud | Se parte de las cinco solicitudes. |
| WHERE oficina IS NOT NULL | Se descarta la 105 antes de agrupar. Quedan cuatro filas. |
| GROUP BY oficina | Se forman los grupos 10 y 20. |
| HAVING COUNT(dias) >= 2 | Solo Norte alcanza dos valores conocidos. Centro tiene dos filas pero una única espera medida. |
| ORDER BY media DESC, oficina | Se ordenan los resultados. Aquí queda solo (20, 7), ya que (9 + 5) / 2 = 7. |
### Regla de lectura
Para esta consulta razona en el orden FROM, WHERE, GROUP BY, HAVING, SELECT y ORDER BY. Si hay eliminación de duplicados del resultado, se aplica a los valores proyectados. El gestor puede reorganizar físicamente las operaciones si conserva el resultado.
Seleccionar también id sin agruparlo ni agregarlo dejaría varios identificadores posibles para la oficina 20. Evita confiar en gestores permisivos que escojan una fila arbitraria.
> WHERE filtra filas. HAVING filtra grupos. Para comparar la media de un grupo no se puede poner directamente AVG(dias) > 5 en el WHERE del mismo nivel de consulta.

## Subconsultas y el engaño de NOT IN
Una **subconsulta** es una consulta dentro de otra. Puede aportar un valor, un conjunto o una condición de existencia. Si utiliza campos de la consulta exterior, se llama correlacionada.
### Una sola cifra
**SELECT id FROM Solicitud WHERE dias > (SELECT AVG(dias) FROM Solicitud)**
La media de las esperas conocidas es 5,25. Solo 103, con nueve días, la supera. La subconsulta de este ejemplo da una única fila y una columna. Se utiliza como un valor escalar.
### Una oficina sin solicitudes
**SELECT o.codigo FROM Oficina o WHERE NOT EXISTS (SELECT 1 FROM Solicitud s WHERE s.oficina = o.codigo)**
Para 10 y 20 se encuentra alguna pareja. Para 30 no se encuentra ninguna. El resultado es 30. EXISTS solo pregunta si hay filas. La constante 1 evita sugerir que se necesita devolver un dato de ellas.
### Por qué esta alternativa devuelve cero filas
**SELECT codigo FROM Oficina WHERE codigo NOT IN (SELECT oficina FROM Solicitud)**
El conjunto que se compara incluye 10, 20 y NULL. Para 30, las pruebas 30 <> 10 y 30 <> 20 son verdaderas, pero 30 <> NULL es desconocida. La conjunción queda desconocida y WHERE descarta la fila.
> Si se excluyen antes los nulos de la subconsulta, NOT IN da aquí el resultado buscado. Con NOT EXISTS la fila de oficina desconocida no genera ninguna igualdad verdadera con los códigos exteriores. Es posible explicar la diferencia sin memorizar excepciones.

## Conjuntos y consultas con nombre
Para combinar resultados con operadores de conjuntos, ambas consultas deben producir el mismo número de columnas y tipos compatibles por posición. Los nombres de las columnas por sí solos no determinan la correspondencia.
### El mismo ejemplo con dos listas
La consulta A obtiene los códigos de Oficina, 10, 20 y 30. La B obtiene las oficinas no nulas de Solicitud, 10, 10, 20 y 20.
| Expresión | Contenido del resultado, sin prometer orden |
| A UNION B | 10, 20 y 30. Se eliminan repeticiones. |
| A UNION ALL B | Siete filas. Aparecen tres 10, tres 20 y un 30. |
| A INTERSECT B | 10 y 20, comunes a ambas. |
| A EXCEPT B | Solo 30. Intercambiar los operandos daría un resultado vacío. |
### Dar un nombre a un resultado intermedio
Una **expresión de tabla común**, CTE por Common Table Expression, define con WITH un resultado con nombre disponible dentro de la sentencia.
**WITH Totales AS (SELECT oficina, COUNT(*) AS n FROM Solicitud WHERE oficina IS NOT NULL GROUP BY oficina) SELECT oficina FROM Totales WHERE n = 2 ORDER BY oficina**
Totales contiene (10, 2) y (20, 2). La consulta exterior devuelve 10 y 20. No se ha creado una tabla permanente. Que el motor calcule una vez el resultado intermedio o lo integre en el plan depende de sus reglas de optimización.
> UNION ALL conserva multiplicidades. Un JOIN combina columnas de filas relacionadas. Si se pide apilar altas de dos periodos con las mismas columnas, no hay que emparejar cada alta con las del otro periodo.

## Ventanas sin perder el detalle
Una **función de ventana** calcula un valor sobre un conjunto de filas relacionadas sin reducirlo necesariamente a una única fila. La cláusula OVER declara la ventana. PARTITION BY separa los grupos y ORDER BY dentro de OVER establece el orden para el cálculo.
### Media de oficina junto a cada solicitud
**SELECT id, AVG(dias) OVER (PARTITION BY oficina) AS media FROM Solicitud WHERE oficina IS NOT NULL ORDER BY id**
Las filas son (101, 5), (102, 5), (103, 7) y (104, 7). La 102 sigue presente. El promedio de su partición ignora su espera nula y usa la única espera conocida de Centro. Con GROUP BY oficina se habría obtenido una fila por oficina.
### Resolver un empate
Tomamos las esperas conocidas por orden descendente, 9, 5, 5 y 2. Para comparar rangos se ordena solo por espera, de modo que ambos cincos empaten.
| Función | Resultado y explicación |
| ROW_NUMBER | 1, 2, 3, 4. Da un número distinto a cada fila. Añade id como segundo criterio para determinar quién lleva cada número en el empate. |
| RANK | 1, 2, 2, 4. El empate deja un hueco. |
| DENSE_RANK | 1, 2, 2, 3. No deja hueco. |
> Si se incluye id dentro del orden de RANK, dos solicitudes con igual espera tendrán claves de ordenación distintas y dejarán de empatar. El ORDER BY final de la consulta puede ordenar la presentación sin modificar el criterio interno de la ventana.

## Vistas, índices y automatismos
Una **vista** ordinaria da nombre a una consulta. Al consultarla se obtiene la información de acuerdo con su definición y el estado visible de los datos. Se puede conceder acceso a una vista que exponga menos columnas que las tablas originales.
**CREATE VIEW Pendientes AS SELECT id, oficina FROM Solicitud WHERE dias IS NULL**
En el estado inicial, Pendientes muestra (102, 10). Si se asigna a la solicitud 102 una espera conocida, sale de la vista. Una vista materializada almacena el resultado y requiere un mecanismo de actualización. Entre dos actualizaciones puede mostrar información antigua.
### Cómo evitar confusiones
| Objeto | Finalidad |
| Índice | Estructura auxiliar que acelera ciertos accesos. Un árbol B permite habitualmente igualdad e intervalos. Un índice hash se especializa en igualdad. Mantener el índice cuesta espacio y trabajo al escribir. |
| Procedimiento o función almacenada | Encapsula operaciones en el gestor. La forma de invocar, devolver valores y controlar transacciones varía según el producto. |
| Disparador o trigger | Ejecuta una acción automáticamente ante un evento definido, por ejemplo tras insertar una fila. Puede actuar por fila o por sentencia si el producto lo admite. |
### Por qué el índice puede no utilizarse
Un plan de ejecución describe cómo se va a acceder a los datos. EXPLAIN permite examinarlo en PostgreSQL. Leer cinco filas consecutivas puede costar menos que pasar por el índice y buscar después cada fila.
> Para elegir una vista busca una perspectiva lógica. Para elegir una materializada busca resultados almacenados y posible desfase. Para elegir un índice busca una vía de acceso. Ninguno garantiza el orden de salida sin ORDER BY.

## Confirmar, deshacer y volver a un punto
Una **transacción** agrupa operaciones en una unidad de trabajo. Usaremos una transacción explícita en un sistema que admite puntos de recuperación parciales. El ejemplo empieza con los datos originales y termina deshaciendo el ensayo.
| Orden de ejecución | Resultado dentro de la sesión |
| BEGIN | Se inicia la transacción. |
| UPDATE Solicitud SET dias = 4 WHERE id = 102 | La espera de 102 pasa a cuatro. La vista Pendientes queda vacía. |
| SAVEPOINT antes | Se marca un punto posterior al cambio anterior. Nada ha sido confirmado todavía. |
| DELETE FROM Solicitud WHERE id = 104 | Se retira temporalmente la 104. Quedan cuatro solicitudes. |
| ROLLBACK TO antes | Se deshace el borrado. Vuelven a existir cinco solicitudes y la 102 mantiene el cuatro. |
| ROLLBACK | Se deshace el conjunto de la transacción. La 102 recupera NULL y vuelve a aparecer en Pendientes. |
Si después de ROLLBACK TO antes se hubiese utilizado COMMIT, se habría confirmado la espera de cuatro días conservando la 104. Liberar un punto de recuperación interior no equivale por sí mismo a confirmar la transacción exterior.
### Qué debe garantizar el gestor
Las propiedades **ACID** son atomicidad, consistencia, aislamiento y durabilidad. El conjunto se completa o se deshace, se mantienen las restricciones, se controlan las interferencias entre transacciones y se conservan los cambios confirmados frente a los fallos cubiertos.
> Con confirmación automática, cada sentencia correcta puede constituir su propia transacción. Antes de razonar sobre ROLLBACK identifica dónde ha empezado y terminado la unidad de trabajo.

## Aislamiento y lecturas concurrentes
Dos sesiones, A y B, consultan y actualizan la misma base. Para clasificar un fenómeno anota qué dato cambió, si ya estaba confirmado y si se volvió a leer una fila o un conjunto definido por una condición.
| Fenómeno | Secuencia |
| Lectura sucia | B cambia 5 por 8 sin confirmar. A lee 8. B revierte. A observó un cambio que nunca se consolidó. |
| Lectura no repetible | A lee 5. B cambia esa fila a 8 y confirma. A vuelve a leerla en la misma transacción y ve 8. |
| Fantasma | A consulta las solicitudes de Centro. B inserta otra para Centro y confirma. Al repetir la condición, A encuentra una fila nueva. |
| Actualización perdida | Ambas sesiones leen un contador 10. Cada una calcula 11 y escribe ese resultado. El contador final es 11 en vez de 12. |
### Garantías mínimas clásicas
**READ UNCOMMITTED** puede admitir los tres fenómenos de lectura. **READ COMMITTED** excluye lecturas sucias. **REPEATABLE READ** excluye además las no repetibles, aunque el mínimo clásico admite fantasmas. **SERIALIZABLE** exige un resultado equivalente al de algún orden en serie de las transacciones completadas.
### Excepción de producto
PostgreSQL trata READ UNCOMMITTED como READ COMMITTED. Su REPEATABLE READ también impide fantasmas, aunque todavía pueden darse anomalías de serialización. Bajo SERIALIZABLE puede ser necesario repetir una transacción rechazada.
> Para una pregunta sobre la norma utiliza sus garantías mínimas. Si se identifica el gestor, consulta sus garantías efectivas. Evitar tres fenómenos de lectura por sí solo no demuestra serialización completa.

## Bloqueos, versiones y recuperación
Un bloqueo compartido permite lecturas compatibles. Uno exclusivo impide otros accesos incompatibles al mismo recurso. En el **bloqueo en dos fases**, 2PL por Two-Phase Locking, primero se adquieren bloqueos y, desde que se empieza a liberar, no se adquieren más. Puede haber interbloqueos si cada transacción espera algo que retiene otra.
### ¿Quién espera y quién reinicia?
T1 tiene marca temporal 8 y T2 marca 10. Cuanto menor es la marca, más antigua es la transacción. T2 conserva un bloqueo incompatible y T1 solicita el mismo recurso.
| Protocolo | T1 antigua pide a T2 joven | Si T2 pide a T1 |
| Wait-die | La antigua espera. | La joven se aborta y reintenta. |
| Wound-wait | La antigua fuerza el aborto de la joven. | La joven espera. |
Al reintentar se conserva la marca temporal original en estos protocolos. Si la pregunta menciona wound-wait y la más antigua es quien pide, la víctima es la más joven que retenía el bloqueo.
### Lecturas y fallos
El **control de concurrencia multiversión**, MVCC por Multi-Version Concurrency Control, conserva versiones que permiten leer un estado visible coherente. Puede combinarse con bloqueos para coordinar escrituras.
El **registro anticipado**, WAL por Write-Ahead Logging, obliga a guardar primero la información de registro correspondiente antes de escribir en almacenamiento persistente las páginas de datos modificadas. El registro permite rehacer cambios tras ciertos fallos.
> Un punto de control o checkpoint ayuda a la recuperación del sistema. Un SAVEPOINT sirve para deshacer parte de una transacción. COMMIT confirma la unidad de trabajo. Son tres momentos diferentes.

## Qué normaliza SQL y qué queda pendiente
Una organización quiere trasladar el informe a otro gestor. Que ambos admitan SQL proporciona un lenguaje común, pero hay que comprobar las características implementadas. La Organización Internacional de Normalización (ISO) y la Comisión Electrotécnica Internacional (IEC) publican la familia **ISO/IEC 9075**.
### Partes que se pueden preguntar
| Parte de SQL:2023 | Función |
| 1 y 2 | Framework establece el marco. Foundation contiene la base del lenguaje. |
| 3, SQL/CLI | Call-Level Interface. Interfaz de llamadas para acceder a las funciones de una base de datos. |
| 4, SQL/PSM | Persistent Stored Modules. Módulos almacenados persistentes, con capacidades procedimentales. |
| 9, SQL/MED | Management of External Data. Gestión de datos externos mediante objetos como servidores y tablas externas. |
| 11, SQL/Schemata | Esquemas de información y definición. INFORMATION_SCHEMA permite consultar metadatos de forma normalizada. |
| 14, 15 y 16 | Especificaciones para lenguaje de marcado extensible (XML), matrices multidimensionales y consultas sobre grafos de propiedades, respectivamente. |
### Interpretar una versión
SQL-92, también conocido como SQL2, es una edición histórica. Hubo ediciones posteriores, entre ellas SQL:1999, SQL:2003, SQL:2011, SQL:2016 y SQL:2023. El núcleo y las características adicionales permiten que los productos difieran en su cobertura.
> Si el objetivo es conocer qué columnas expone una tabla, piensa en el esquema de información. Si se quiere consultar una tabla que representa datos de otro origen, piensa en SQL/MED. Si la aplicación necesita efectuar llamadas al gestor, piensa en SQL/CLI.

## Controladores e interfaces de conexión
Una **interfaz de programación de aplicaciones**, API por Application Programming Interface, define las operaciones que un programa puede solicitar. Un controlador o driver adapta esas operaciones a la forma de comunicarse con el gestor concreto.
### ODBC, la ruta de una llamada
La **conectividad abierta de bases de datos**, ODBC por Open Database Connectivity, define una interfaz de acceso basada en las especificaciones de interfaz a nivel de llamadas. La arquitectura distingue cuatro elementos.
| Elemento | Función |
| Aplicación | Pide abrir una conexión, ejecutar una sentencia, recuperar resultados y cerrar los recursos. |
| Administrador de controladores | Localiza y carga el controlador apropiado y dirige las llamadas. |
| Controlador | Implementa las funciones necesarias para el origen. Puede adaptar tipos, sintaxis y protocolo dentro de las capacidades que ofrece. |
| Origen de datos | Incluye los datos, el entorno que los gestiona y la información necesaria para acceder a ellos. |
Un nombre de origen de datos, **DSN** por Data Source Name, identifica una configuración de conexión. También existen conexiones que proporcionan directamente los parámetros requeridos sin un DSN configurado.
### Caso de migración
El programa abre una conexión mediante ODBC y lanza una consulta con una función de fechas exclusiva del antiguo gestor. El nuevo controlador puede conectar correctamente. La función aún puede fallar porque el destino no la entiende.
> Una API común evita reescribir todo el mecanismo de acceso. Para ejecutar la misma consulta hay que conservar además la sintaxis, los tipos y el significado de las operaciones utilizadas.

## JDBC y los cuatro tipos de controlador
**JDBC**, Java Database Connectivity, ofrece una API de Java para acceder a datos. Una aplicación solicita una conexión mediante DriverManager o un origen DataSource. Con la conexión crea una sentencia, la ejecuta y recorre el conjunto de resultados, ResultSet, cuando la operación lo produce.
### Clasificación clásica
| Tipo | Cómo llega al gestor |
| 1. Puente | Adapta las llamadas JDBC a otra interfaz de acceso, como ODBC. El puente JDBC-ODBC del kit de Java es un ejemplo histórico. |
| 2. Interfaz nativa | Traduce las llamadas a una biblioteca nativa del fabricante instalada en el cliente. Combina Java y código dependiente de la plataforma. |
| 3. Protocolo intermedio | Un cliente escrito en Java habla con un servicio intermedio que traduce al protocolo del gestor. Puede dar acceso a diferentes productos. |
| 4. Protocolo directo | Un controlador Java se comunica directamente mediante el protocolo de red del gestor. No requiere el intermediario del tipo 3 ni la biblioteca nativa del tipo 2. |
### Una consulta con parámetro
Un objeto PreparedStatement puede prepararse con SELECT id FROM Solicitud WHERE oficina = ? y después asociar el entero 10 al primer parámetro. El resultado contiene 101 y 102. Para cambiar a Norte se usa 20. El parámetro representa un dato y no sustituye al nombre de una tabla.
> Si la pista es «Java puro», aún pueden ser los tipos 3 y 4. Pregunta si hay un servidor intermedio que traduce. Con traducción intermedia, 3. Si el controlador habla directamente el protocolo del gestor, 4.

## Intercambio, integración y mapeo de objetos
Hay problemas de interoperabilidad distintos. Una aplicación puede necesitar hablar con dos gestores, consultar datos que permanecen fuera del sistema o trasladar información para dejar de utilizar el producto anterior.
| Necesidad | Vía apropiada |
| Conectar código de aplicación | Utilizar interfaces y proveedores compatibles. En .NET, ADO.NET ofrece conexiones y comandos. DataReader permite una lectura secuencial. Un DataAdapter puede rellenar un DataSet para trabajo desconectado. |
| Tratar filas como objetos | El mapeo objeto-relacional, ORM por Object-Relational Mapping, relaciona clases, atributos y asociaciones con tablas, columnas y claves. Jakarta Persistence es una especificación. Hibernate y Entity Framework Core son ejemplos de herramientas en sus respectivos entornos. |
| Consultar un origen remoto | Una tabla externa describe datos gestionados fuera. En PostgreSQL, postgres_fdw permite acceder a tablas de otros servidores PostgreSQL mediante un adaptador de datos externos. |
| Trasladar datos | Una exportación a valores separados por comas, CSV, transmite registros tabulares. Hay que pactar codificación, separador, representación de ausencias, formato de fechas y tipos. |
### Un error que sí cambia el informe
El exportador representa NULL como un campo vacío y el importador lo transforma en cero. Los cinco registros llegan al destino, pero el promedio de espera baja de 5,25 a 4,2 días. Comparar únicamente el número de filas daría por buena la migración.
> Un ORM puede generar SQL para diferentes dialectos. El controlador transporta las operaciones hacia el gestor. El fichero de intercambio transporta datos y normalmente no incluye por sí mismo restricciones, índices, vistas o procedimientos.

## Verificar una migración con cinco solicitudes
Queremos que el informe siga funcionando en otro gestor. Una batería pequeña con casos límite permite separar un error del controlador de un problema de modelo o de significado.
| Comprobación | Resultado que debemos conservar |
| Estructura | Las claves identifican oficinas y solicitudes. Se admite una oficina sin solicitudes y una solicitud con oficina nula. Una oficina inexistente no nula se rechaza. |
| Datos | Hay tres oficinas y cinco solicitudes. Cuatro esperas son conocidas, suman 21 y tienen media matemática 5,25. Una espera desconocida permanece ausente. |
| Consulta | Las altas por oficina son 2, 2 y 0. La solicitud sin asignación se cuenta aparte. El listado de oficinas sin solicitudes devuelve únicamente Sur. |
| Transacción | Tras deshacer todo el ensayo, la 102 está pendiente y la 104 sigue presente. Vuelve a obtenerse la misma vista. |
| Acceso desde el programa | La sentencia parametrizada con código 10 devuelve 101 y 102. Se comprueba que los tipos devueltos distinguen el entero cero de un valor ausente. |
### Qué adaptar expresamente
Tienen especial interés la precisión decimal, las fechas con zona horaria, la comparación de textos, el orden de los nulos, los identificadores autogenerados y la sintaxis para limitar filas. La primera página de resultados necesita además un orden total y estable.
> Si conectas y obtienes cinco filas pero cambia el promedio, investiga primero el tratamiento de los nulos y la aritmética. Si falla una función exclusiva de un gestor, revisa el dialecto. Si no se consigue conexión, revisa el controlador y el origen configurado.

## Ponte a prueba
**1.** Se divide una relación en dos y se conserva la vista utilizada por la aplicación. ¿Qué independencia interesa? A. Física. B. Lógica. C. De distribución. D. Durabilidad.
**2.** Con Oficina a la izquierda de un LEFT JOIN, Sur no tiene solicitudes. ¿Cuánto valen COUNT(*) y COUNT(s.id) en su grupo? A. 0 y 0. B. 1 y 1. C. 1 y 0. D. 0 y 1.
**3.** Una sesión lee 5. Otra cambia la misma fila a 9 y confirma. La primera vuelve a leerla en la misma transacción y ve 9. A. Lectura sucia. B. Lectura no repetible. C. Fantasma. D. Interbloqueo.
**4.** Un controlador Java llega a un servicio que traduce las peticiones a protocolos de varios gestores. ¿Qué tipo JDBC corresponde? A. 1. B. 2. C. 3. D. 4.
### Corrección razonada
**1 · B.** El esquema conceptual cambia y el externo se mantiene. Un índice habría sido un cambio interno.
**2 · C.** Se conserva una fila por la oficina. El identificador de solicitud en esa fila es nulo y COUNT(s.id) lo ignora.
**3 · B.** Es una fila ya leída y el cambio está confirmado. La lectura sucia requeriría observar un cambio sin confirmar. El ejemplo de fantasma altera la pertenencia al conjunto.
**4 · C.** El tipo 3 utiliza el traductor intermedio. El 4 se comunica directamente. El puente y la biblioteca nativa corresponden a 1 y 2.

## Repaso
### Los tres esquemas ANSI/SPARC
**Externo** es la vista de cada colectivo. **Conceptual** es la estructura lógica global con sus relaciones y restricciones. **Interno** organiza registros, índices y vías de acceso. Las correspondencias permiten cambiar un nivel conservando el superior.
| Pregunta | Respuesta |
| Cambio el índice sin tocar las tablas lógicas | Independencia física. Interno cambia y conceptual se mantiene. |
| Divido la tabla y reconstruyo la vista | Independencia lógica. Conceptual cambia y externo se mantiene. |
| ¿Qué contiene el catálogo? | Metadatos de columnas, claves, restricciones y privilegios. Esquema describe la estructura. Instancia es el estado actual. |
| ¿Qué compone el procesador de consultas clásico? | Intérprete de definición, compilador de manipulación, precompilador de sentencias embebidas y motor de ejecución. Archivos y transacciones son otros servicios. |
### Reglas de Codd
**0–3.** Gestión relacional, información como valores en tablas, acceso garantizado por tabla más clave primaria más columna, tratamiento sistemático de nulos.
**4–7.** Catálogo relacional consultable, lenguaje completo, vistas teóricamente actualizables y cambios por conjuntos.
**8–12.** Independencia física, lógica, de integridad y de distribución. La regla 12 impide eludir restricciones por una vía de menor nivel.
> Grado cuenta atributos y cardinalidad cuenta filas. Una superclave identifica. Una candidata es mínima por inclusión. La primaria es la elegida. Una clave ajena admite repeticiones y, si se permite, nulos. En Boyce-Codd el determinante de toda dependencia funcional no trivial es superclave.

## Consulta SQL sin perder filas
SQL, lenguaje de consulta estructurada. **FROM y JOIN** forman las filas. **WHERE** las filtra. **GROUP BY** agrupa. **HAVING** filtra grupos. **SELECT** proyecta. **DISTINCT** elimina repeticiones. **ORDER BY** ordena.
### Caso para calcular de memoria
Tres oficinas. Dos solicitudes en Centro con esperas 5 y NULL. Dos en Norte con 9 y 5. Sur sin solicitudes. Una solicitud sin oficina con espera 2.
| Pregunta | Resultado |
| ¿Qué queda en cada unión con Oficina a la izquierda? | Producto 15. Interior 4. Izquierda 5, incluye Sur. Derecha 5, incluye la solicitud sin asignar. Exterior completa 6, incluye ambas ausencias. |
| ¿Qué contar en Sur tras la unión izquierda? | COUNT(*) da 1 por la fila conservada. COUNT del identificador de solicitud da 0. |
| ¿Qué pasa al filtrar las esperas mayores de cinco? | En ON se conservan las tres oficinas. En WHERE solo queda Norte, porque las filas sin pareja tampoco satisfacen el filtro. |
| ¿Qué media hay en las cinco solicitudes? | Cuatro valores conocidos que suman 21. Media 5,25. Sustituir NULL por cero da 4,2. Hay tres valores conocidos distintos. |
### Dos trampas
Comparar con NULL da desconocido. Usa IS NULL. NOT IN puede perder todos los candidatos si la subconsulta devuelve un nulo. NOT EXISTS correlacionado encuentra la oficina sin pareja.
UNION quita duplicados y UNION ALL los conserva. INTERSECT obtiene lo común y EXCEPT resta. Una ventana con OVER mantiene el detalle. Con valores 9, 5, 5 y 2 ordenados de mayor a menor, RANK da 1, 2, 2, 4 y DENSE_RANK da 1, 2, 2, 3.

## Cambios, transacciones y aislamiento
| Familia | Comandos que conviene separar |
| Definición, DDL | CREATE, ALTER y DROP. TRUNCATE conserva la tabla y elimina el contenido sin filtro. |
| Manipulación, DML | INSERT, UPDATE, DELETE y MERGE. SELECT se incluye en sentido amplio o se separa como consulta, DQL. |
| Acceso, DCL | GRANT concede y REVOKE retira. |
| Transacciones, TCL | COMMIT confirma. ROLLBACK deshace lo no confirmado. SAVEPOINT permite volver a una marca intermedia. |
### Cuatro niveles, de menor a mayor garantía
**READ UNCOMMITTED** puede admitir lectura sucia. **READ COMMITTED** evita leer cambios no confirmados. **REPEATABLE READ** evita además que cambie una fila releída, pero el mínimo clásico admite fantasmas. **SERIALIZABLE** exige equivalencia con algún orden en serie.
Sucia es leer antes de la confirmación ajena. No repetible es releer una fila modificada. Fantasma es ver cambiar el conjunto de coincidencias. PostgreSQL trata el primer nivel como el segundo y evita también fantasmas en el tercero.
### Quién retrocede
Marca menor, transacción más antigua. Si la antigua pide un bloqueo de la joven, en wait-die espera y en wound-wait fuerza el aborto de la joven. Si la joven pide a la antigua, en wait-die se aborta y en wound-wait espera. Al reintentar conserva la marca.
> Atomicidad, consistencia, aislamiento y durabilidad forman ACID. El registro anticipado (WAL) escribe antes el registro correspondiente que la página persistente. El punto de control ayuda a recuperar el sistema. El punto de retorno parcial pertenece a la transacción.

## Interoperabilidad en cuatro decisiones
### 1. ¿Se pregunta por el lenguaje común?
La familia ISO/IEC 9075 normaliza SQL. SQL-92 es una edición histórica. En SQL:2023, parte 1 marco, 2 fundamentos, 3 interfaz de llamadas (CLI), 4 módulos persistentes (PSM), 9 datos externos (MED), 11 esquemas de información y definición, 16 consultas sobre grafos de propiedades.
### 2. ¿Se pregunta por la conexión?
La conectividad abierta de bases de datos (ODBC) distingue aplicación, administrador de controladores, controlador y origen. El nombre de origen (DSN) identifica una configuración. En Java, JDBC proporciona la interfaz de acceso.
| Tipo JDBC | Pista |
| 1 | Puente a otra interfaz, como ODBC. |
| 2 | Biblioteca nativa del fabricante en el cliente. |
| 3 | Cliente Java y servidor intermedio que traduce. |
| 4 | Java y protocolo directo del gestor. |
### 3. ¿Se pregunta por objetos o datos remotos?
Mapeo objeto-relacional (ORM) vincula clases y tablas. Hibernate y Entity Framework Core son ejemplos. SQL/MED trata fuentes externas. INFORMATION_SCHEMA permite consultar metadatos. Un controlador no sustituye a una herramienta de mapeo.
### 4. ¿Cómo sé si la migración funciona?
Compara restricciones, nulos, decimales, recuentos, sumas, consultas con uniones exteriores y efecto de deshacer cambios. Las funciones exclusivas, la ordenación de textos y el tratamiento de fechas pueden variar entre gestores.
> Una vista ordinaria define una consulta. La materializada conserva un resultado que puede quedar desfasado. Un índice acelera ciertos accesos. Un disparador ejecuta una acción al ocurrir un evento.

## Fuentes
[Programa · IX.4](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24839)
[INAP · 18, 19, 46, 47 y 71](https://www.inap.es/documents/59312/2194953/Cuestionario_GSI-L_INAP.pdf/c7f32350-c713-c77a-e5c0-4e5cdda130e5)
[ANSI/SPARC](https://www.dbis.informatik.uni-goettingen.de/Teaching/DB-WS1415/db-er-model.pdf#page=4)
[NIST · DAFTG](https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nbsir85-3173.pdf)
[Componentes](https://courses.cs.umbc.edu/461/current/burt/lectures/lec01/overall_system_structure.shtml)
[Codd](https://www.ibm.com/support/pages/node/683255)
[Formas normales](https://www3.cs.stonybrook.edu/~pfodor/courses/CSE305/L06_Normalization.pdf)
[Cassandra](https://cassandra.apache.org/doc/latest/cassandra/architecture/overview.html)
[Restricciones](https://www.postgresql.org/docs/current/ddl-constraints.html)
[SELECT](https://www.postgresql.org/docs/current/sql-select.html)
[Subconsultas](https://www.postgresql.org/docs/current/functions-subquery.html)
[Ventanas](https://www.postgresql.org/docs/current/functions-window.html)
[Vistas](https://www.postgresql.org/docs/current/sql-createview.html)
[Índices](https://www.postgresql.org/docs/current/indexes-types.html)
[TRUNCATE](https://www.postgresql.org/docs/current/sql-truncate.html)
[Transacciones](https://www.postgresql.org/docs/current/tutorial-transactions.html)
[Aislamiento](https://www.postgresql.org/docs/current/transaction-iso.html)
[WAL](https://www.postgresql.org/docs/current/wal-intro.html)
[Bloqueos](https://15445.courses.cs.cmu.edu/spring2025/notes/17-twophaselocking.pdf)
[SQLite](https://www.sqlite.org/lang_select.html)
[ISO 9075-1](https://www.iso.org/standard/76583.html)
[Parte 2](https://www.iso.org/standard/76584.html)
[CLI](https://www.iso.org/es/contents/data/standard/08/48/84803.html)
[MED](https://www.iso.org/standard/84804.html)
[PGQ](https://www.iso.org/standard/79473.html)
[Conformidad](https://www.postgresql.org/docs/current/features.html)
[Metadatos](https://www.postgresql.org/docs/current/information-schema.html)
[ODBC](https://learn.microsoft.com/en-us/sql/odbc/reference/odbc-architecture)
[JDBC](https://docs.oracle.com/javase/tutorial/jdbc/basics/connecting.html)
[Tipos JDBC](https://www.ibm.com/docs/en/i/7.5.0?topic=jdbc-types-drivers)
[Parámetros](https://docs.oracle.com/javase/tutorial/jdbc/basics/prepared.html)
[ADO.NET](https://learn.microsoft.com/en-us/dotnet/framework/data/adonet/dataadapters-and-datareaders)
[Jakarta](https://jakarta.ee/specifications/persistence/3.2/)
[EF Core](https://learn.microsoft.com/en-us/ef/core/)
[Datos externos](https://www.postgresql.org/docs/current/postgres-fdw.html)
