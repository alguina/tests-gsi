# III.4 · Diseño de bases de datos y concurrencia

## Dos matrículas para la última plaza
En un centro de formación se imparten varias ediciones del mismo curso. Ana y Leo quieren la última plaza de la edición 7. Durante años bastó con una hoja de cálculo. Ahora hay dos oficinas, ambas consultan el mismo número y las dos prometen la plaza.
Hay dos problemas distintos. Antes de guardar una matrícula hay que saber **qué identifica** al alumno, al curso y a la edición. Al efectuarla hay que asegurar que **el cambio completo** sigue siendo válido aunque intervenga otra oficina.
Una **base de datos** reúne datos relacionados y sus reglas. Un **sistema gestor de bases de datos** o SGBD es el software que permite definirlos, consultarlos, modificarlos y protegerlos, también ante fallos y usos simultáneos.
### Mapa del tema
| Pregunta | Recorrido |
| ¿Qué existe y cómo se relaciona? | Modelado conceptual, entidades, atributos, cardinalidades y métodos de diseño. |
| ¿Cómo se representa? | Relaciones, claves, restricciones y transformación al modelo lógico. |
| ¿Qué se repite y qué se pierde? | Dependencias, claves candidatas, normalización y descomposición. |
| ¿Cómo se guarda y consulta? | Diseño físico, índices, particiones y coste de acceso. |
| ¿Qué pasa al coincidir dos operaciones? | Transacciones, anomalías, aislamiento, bloqueos, versiones y resolución de conflictos. |
> Comprueba al terminar por qué prohibir dos matrículas iguales de Ana todavía permite que Ana y Leo ocupen la misma última plaza.

## El recorrido del diseño
Un **modelo de datos** proporciona conceptos con los que describir estructura, operaciones y restricciones. Un **esquema** expresa una estructura concreta con esos conceptos. Una **instancia** o estado es el contenido en un instante.
| Etapa | Pregunta y producto |
| Requisitos | ¿Qué hechos, reglas, operaciones, volúmenes y tiempos interesan? Una edición tiene aforo y puede abrirse sin matrículas. |
| Conceptual | ¿Qué objetos y asociaciones hay? Un curso tiene ediciones. Cada alumno puede matricularse en varias. Se modela sin elegir disco ni gestor. |
| Lógica | ¿Cómo expresarlo en el modelo escogido? En el relacional se definen tablas, claves, restricciones y dependencias. |
| Física | ¿Cómo lo realizará un gestor concreto? Tipos de almacenamiento, índices, particiones, organización, capacidad y parámetros. |
### Tres formas de avanzar
En un enfoque **descendente** se parte de grandes conceptos y se detallan. En el **ascendente** se reúnen atributos y reglas de formularios e informes para agruparlos mediante dependencias. En un enfoque **mixto** se integran vistas parciales y se valida el resultado con ambos recorridos.
> Si matrícula significa «tasa pagada» para contabilidad e «inscripción» para docencia, hay un homónimo. Si persona inscrita y alumno representan lo mismo, puede haber sinónimos. Resuélvelos antes de fusionar esquemas.

## Tres niveles de una base de datos
La arquitectura **ANSI/SPARC** recibe su nombre del Instituto Nacional Estadounidense de Estándares y su comité de planificación y requisitos de normalización. Explica cómo separar las vistas de usuario del almacenamiento mediante un esquema global.
| Nivel | Qué describe |
| Externo | Cada grupo ve su parte. Docencia consulta listas y secretaría ve también datos administrativos. Puede haber varias vistas. |
| Conceptual | Estructura común de toda la base y sus restricciones, independiente de cómo se almacena. |
| Interno | Representación almacenada, estructuras de acceso y organización de registros. |
Las correspondencias entre niveles permiten cambiar uno y conservar contratos con el superior. La **independencia física** permite crear un índice o reorganizar archivos sin modificar el esquema conceptual. La **independencia lógica** permite modificar el esquema conceptual manteniendo las vistas externas que usan las aplicaciones.
### Cambio resuelto
Se separan dos tablas que antes estaban juntas y una vista reconstruye las columnas que consume docencia. Si ese contrato se mantiene, se ha buscado independencia lógica. Cambiar el modo de acceso a la misma tabla busca independencia física.
> Pregunta 46 del cuestionario de ingreso libre de 2022. Los niveles son externo, conceptual e interno. Conceptual, lógico y físico nombran etapas de diseño. Las listas responden a preguntas distintas.

## Modelar el centro con entidades
En el modelo **entidad-relación** o E/R, una **entidad** es algo distinguible del dominio. Ana es una entidad concreta. Alumno es un **tipo de entidad** que agrupa ejemplares con propiedades comunes. Un **atributo** expresa una propiedad y su **dominio** delimita los valores permitidos.
| Clase de atributo | Ejemplo |
| Simple o compuesto | El código de curso se trata como una unidad. Una dirección puede dividirse en calle, número y localidad. |
| Monovalorado o multivalorado | Una fecha de nacimiento por persona. Varios teléfonos por persona. |
| Almacenado o derivado | Se guarda la fecha de nacimiento. La edad a una fecha de referencia se calcula. |
| Identificador | Código del alumno único y estable. El nombre puede repetirse y cambiar. |
Una **interrelación** asocia ejemplares. La matrícula vincula a una persona con una edición. La fecha de matrícula pertenece al vínculo. Ponerla solo en Alumno haría perder fechas al apuntarse a dos ediciones.
### Notación de Chen
El rectángulo representa un tipo de entidad, el rombo una interrelación y el óvalo un atributo. El atributo clave suele subrayarse. El óvalo doble indica varios valores y el discontinuo un valor derivado.
> Otras notaciones sitúan atributos dentro de cajas y representan los máximos con patas de cuervo. Lee siempre la leyenda y traduce el dibujo a frases en ambos sentidos.

## Cardinalidad, participación y grado
La **cardinalidad máxima** responde cuántos ejemplares pueden asociarse. El **mínimo** distingue participación opcional, cero, de obligatoria, al menos uno. El **grado** de una interrelación describe cuántas posiciones de participación hay en ella. Un mismo tipo puede aparecer más de una vez.
| Regla leída desde un ejemplar | Intervalo de ejemplares asociados |
| Un curso se ofrece en ediciones | De cero a muchas ediciones. |
| Cada edición corresponde a un curso | Exactamente un curso. |
| Un alumno se matricula en ediciones | De cero a muchas ediciones. |
| Una edición admite alumnos | De cero al aforo de esa edición. |
Curso y Edición forman una asociación **uno a muchos**. Alumno y Edición forman una asociación **muchos a muchos**. La relación entre Alumno y una ficha personal única puede ser **uno a uno**. En cada caso hay que preguntar además por la obligatoriedad.
### Papeles y asociaciones múltiples
En «un curso requiere otro curso» aparecen el curso y su prerrequisito. Los papeles distinguen los dos extremos de una asociación recursiva. «Un profesor enseña una materia en una sede» relaciona tres papeles. Conocer las parejas por separado puede ocultar en qué sede imparte cada profesor cada materia.
> El máximo muchos no impone un mínimo de uno. Si se impidiese crear una edición sin alumnos, no se podría publicar antes de abrir la matrícula.

## Entidades débiles y especialización
Una entidad **débil por identificación** necesita la clave de su propietaria para distinguirse. Supón que cada curso numera sus ediciones desde 1. La edición 2 de Redes y la edición 2 de Datos son distintas. Número de edición es una **clave parcial**. Curso y número juntos identifican la edición.
Si cada edición tiene un código global único, como el 7 del ejemplo inicial, puede identificarse por sí sola. Sigue necesitando un curso existente. Depender para existir y depender para identificarse son propiedades diferentes.
### Del tipo general a los subtipos
En una **especialización**, Persona se divide en Alumno y Docente, que heredan identificación y propiedades comunes. La **generalización** llega al tipo común partiendo de tipos más específicos.
| Restricción | Pregunta |
| Total o parcial | ¿Toda persona del modelo debe pertenecer al menos a un subtipo? Si se incluye personal de apoyo sin esos papeles, la cobertura es parcial. |
| Disjunta o solapada | ¿Puede alguien ser alumno y docente a la vez? Si puede, hay solapamiento. |
Una **agregación** permite tratar una asociación con sus participantes como unidad para relacionarla con otra entidad. Así un informe puede evaluar una asignación concreta de docente a edición.
> Una especialización total también puede ser solapada. Cobertura y exclusión son decisiones independientes.

## El modelo relacional
En el modelo de Codd, una **relación** es un conjunto de tuplas sobre atributos definidos. Una **tupla** asocia a cada atributo un valor de su dominio. Una tabla es la representación habitual. El **grado** de la relación cuenta atributos y la **cardinalidad** cuenta tuplas en un estado.
### Matrícula en un instante
| Alumno | Edición | Fecha |
| 1 | 7 | 4 de mayo |
| 1 | 8 | 6 de mayo |
| 2 | 8 | 7 de mayo |
Hay tres atributos y tres tuplas. Al admitir al alumno 3 en la edición 8, la cardinalidad pasa a cuatro y el grado sigue siendo tres. El esquema conserva los nombres, tipos y restricciones aunque cambie la instancia.
### Diferencia con una tabla de uso cotidiano
En el modelo de conjuntos, dos tuplas iguales no aparecen dos veces. El orden de las filas carece de significado. Cada atributo se identifica por su nombre. El **lenguaje de consulta estructurado**, SQL por Structured Query Language, admite resultados con repeticiones salvo que se eliminen, por ejemplo con DISTINCT. Para exigir orden se utiliza ORDER BY.
> En el modelo conceptual una relación puede significar una asociación. En el modelo lógico relacional se llama relación tanto a Alumno como a Matrícula. Tampoco significan lo mismo aquí grado y cardinalidad que en un diagrama E/R.

## Qué identifica una fila
Una **superclave** es un conjunto de atributos que identifica inequívocamente una tupla en todos los estados permitidos. Una **clave candidata** es una superclave mínima por inclusión. Si le quitas cualquier atributo, deja de identificar. Puede haber varias y no tienen por qué medir lo mismo.
| Término | Ejemplo en el centro |
| Primaria | Candidata elegida como identificación principal. El código de alumno. |
| Alternativa | Otra candidata. Un número de expediente que sea obligatorio y único por regla del centro. |
| Compuesta | Incluye más de un atributo. Alumno y edición, si solo se permite una matrícula por pareja. |
| Ajena o foránea | Atributos que referencian una clave admisible de otra tabla o de la misma. Alumno en Matrícula referencia al alumno existente. |
| Artificial | Identificador sin significado de negocio, como un número generado. |
### Comprueba la minimalidad
Si el código identifica al alumno, código y nombre juntos también lo identifican. Son superclave, pero el nombre sobra. Que hoy todos tengan nombres distintos no convierte el nombre en candidato.
> Añadir un identificador automático a Matrícula no impide repetir la pareja alumno y edición. Conserva una restricción de unicidad para el hecho de negocio.

## Integridad y ausencia de valor
| Regla | Qué impide |
| Dominio | Que las plazas disponibles sean negativas. Se puede combinar el tipo entero con una comprobación de rango. |
| Entidad | Que una parte de la clave primaria sea nula. La clave identifica de forma única. |
| Referencial | Que una referencia obligatoria apunte a un curso o alumno inexistente. |
| De negocio | Que el total de matrículas activas supere el aforo. Puede requerir más de una fila y coordinación transaccional. |
En SQL, **NULL** representa ausencia de valor. No equivale al número cero ni a la cadena vacía. Una comparación ordinaria con NULL da desconocido. Para identificarlo se usa IS NULL. Un filtro WHERE conserva solo las filas para las que la condición es verdadera.
En PostgreSQL, una restricción CHECK acepta verdadero o desconocido. Para exigir plazas presentes y no negativas se combinan NOT NULL y CHECK (plazas >= 0). Una columna UNIQUE admite por defecto varios nulos en este gestor. Existe la opción NULLS NOT DISTINCT para tratarlos como iguales en la comprobación de unicidad.
> Pregunta 47 de ingreso libre de 2022. Si el enunciado exige que exista la fila referenciada, piensa en integridad referencial. Una clave ajena opcional puede carecer de valor. En una clave compuesta importan las reglas de coincidencia configuradas.

## Transformar entidades y asociaciones
Cada tipo de entidad fuerte origina normalmente una tabla. Los atributos compuestos se desglosan según el uso. Una propiedad multivalorada, como los teléfonos, se lleva a una tabla aparte con la clave del propietario. Los atributos derivados se calculan cuando sea razonable.
| Asociación | Traducción habitual |
| Uno a muchos | La clave del lado uno se coloca como ajena en el lado muchos. Edición incorpora el código de Curso. Si toda edición tiene curso, se exige valor presente. |
| Uno a uno | Una clave ajena con unicidad. Conviene situarla en el lado de participación obligatoria. Se puede compartir la clave primaria. |
| Muchos a muchos | Tabla intermedia con las claves ajenas y los atributos del vínculo, como fecha de matrícula. |
| Entidad débil | La clave de la propietaria integra la clave primaria junto con el discriminante parcial. También actúa como referencia. |
### Dos trampas
Una clave ajena no nula en Edición obliga a cada edición a tener curso. Para imponer que cada curso tenga alguna edición se necesita otra regla. En una relación uno a uno, una referencia sin unicidad permitiría que muchas filas apuntaran a la misma.
> Si se permite repetir una matrícula tras anularla, quizá haya que identificar el intento o el periodo. La clave se deduce de los hechos que se quieren conservar.

## Transformaciones que exigen pensar
### Asociación ternaria
Guarda Profesor, Materia y Sede juntos si lo importante es el triple. Si cada pareja de materia y sede admite un único docente, esa pareja determina al profesor. Incluir automáticamente las tres referencias en la clave oculta la regla más estricta.
### Jerarquías
| Alternativa | Consecuencia |
| Tabla del tipo general y tabla por subtipo | Cada subtipo comparte su clave con una referencia al general. Permite solapamiento sin repetir datos comunes. Hay que reunir tablas para leer todos los atributos. |
| Una tabla con discriminador | Simplifica lecturas conjuntas. Puede haber atributos sin uso. Un solo valor de tipo encaja con subtipos disjuntos. |
| Una tabla por subtipo concreto | Repite la estructura común. En coberturas parciales hay que representar también a quienes no pertenecen a los subtipos. |
### Qué ocurre al borrar una fila referenciada
RESTRICT impide la operación cuando existen referencias. NO ACTION exige que la regla se cumpla al comprobarla, con posible aplazamiento si el gestor y la declaración lo admiten. CASCADE propaga la operación. SET NULL o SET DEFAULT requieren que el nuevo valor respete el resto de restricciones.
> Si hay que conservar el historial académico, borrar un curso en cascada puede destruir la evidencia que se quería retener. Decide primero el efecto de negocio.

## Operaciones sobre relaciones
El álgebra relacional combina relaciones y produce otra relación. Este cierre permite encadenar operaciones. Con Alumno, Edición y Matrícula podemos responder «¿qué alumnos se han apuntado a todas las ediciones obligatorias?».
| Operación | Resultado |
| Selección | Filtra filas por una condición. Matrículas de la edición 7. |
| Proyección | Conserva atributos. Obtener códigos de alumno, sin repeticiones en el álgebra clásica. |
| Producto cartesiano | Cada tupla de una relación con cada una de la otra. Dos alumnos por tres ediciones dan seis parejas posibles. |
| Reunión o join | Combina tuplas que cumplen una condición. Emparejar cada matrícula con el nombre de su alumno. |
| Diferencia | Las parejas requeridas menos las existentes dejan las que faltan. |
Unión, intersección y diferencia exigen compatibilidad de los esquemas. Renombrar permite distinguir dos papeles o alinear atributos. Una reunión natural compara atributos de igual nombre. Una coincidencia de nombre accidental puede alterar el resultado.
### Resolver el «todas»
Construye todas las parejas de alumno y edición obligatoria, resta las matrículas existentes y proyecta los alumnos con faltas. Al quitarlos del conjunto inicial quedan quienes cumplen. Esta idea expresa una **división**. Si no hay ediciones obligatorias, ningún alumno del conjunto inicial tiene faltas.
> Una reunión externa conserva también filas sin pareja del lado elegido. En SQL sus campos sin correspondencia aparecen con nulos.

## Por qué normalizar
La secretaría guarda una fila por matrícula y repite en ella el nombre de alumno, el título del curso y la sede de la edición. Parece cómodo para imprimir un listado, pero cada fila reúne hechos con identificadores distintos.
| Operación | Anomalía |
| Inserción | No se puede registrar un nuevo curso hasta inventar o esperar una primera matrícula si la pareja de la matrícula identifica la fila. |
| Modificación | Si cambia el título en nueve filas y queda una antigua, el mismo curso tiene dos nombres contradictorios. |
| Borrado | Eliminar la única matrícula de una edición puede hacer desaparecer su sede. |
**Normalizar** consiste en estudiar dependencias y descomponer los datos con reglas que eviten esas redundancias y anomalías. Es deseable recuperar los hechos mediante reuniones sin inventar combinaciones y poder exigir las reglas sin reconstruirlo todo.
### El caso que resolveremos
Usaremos A para código de alumno, N para nombre, E para edición de código global, S para sede, C para curso, T para título y F para fecha de matrícula. El esquema de partida es R(A, N, E, S, C, T, F). El centro permite una matrícula por pareja A y E.
> Una columna con valores repetidos no demuestra por sí sola una redundancia incorrecta. Distintas personas pueden llamarse Ana. El problema es repetir el mismo hecho sobre la misma persona.

## Dependencias funcionales
Se escribe **X → Y** si dos tuplas que coinciden en los atributos X tienen que coincidir también en los atributos Y. X es el **determinante**. El sentido de la flecha importa. Si dos alumnos pueden llamarse Ana, el nombre no determina su código.
| Regla del centro | Dependencia |
| Cada código de alumno tiene un nombre actual | A → N |
| Una edición se imparte en una sede y corresponde a un curso | E → S, C |
| Cada curso tiene un título | C → T |
| Cada pareja alumno y edición tiene una fecha de matrícula | A, E → F |
### Trivial, completa y parcial
La dependencia es **trivial** si la derecha está incluida en la izquierda. A, E → A es trivial. También lo es A → A. La determinación de F por A y E es **completa** si ni A ni E por sí solas bastan. N depende solo de A y por tanto depende de forma **parcial** de la pareja A, E.
La dependencia E → T se deduce por el curso. Aparece un paso intermedio, E → C y C → T. Es la situación transitiva que resolveremos al avanzar de forma normal.
> Dos filas con el mismo código y distinto nombre refutan A → N en esa instancia. No encontrar el contraejemplo en los datos actuales no demuestra una regla universal.

## Calcular una clave de principio a fin
Los **axiomas de Armstrong** permiten deducir dependencias. Reflexividad, un conjunto determina sus subconjuntos. Aumento, si X determina Y, añadir Z a ambos lados mantiene la dependencia. Transitividad, si X determina Y e Y determina Z, X determina Z. También se pueden unir o descomponer partes derechas con el mismo determinante.
El **cierre de un conjunto de atributos**, escrito X+, contiene lo que puede obtenerse de X aplicando las dependencias hasta que no se añada nada.
| Paso desde A y E | Atributos que ya conocemos |
| Partida | A, E |
| A → N y E → S, C | A, E, N, S, C |
| C → T | A, E, N, S, C, T |
| A, E → F | A, E, N, S, C, T, F. Están todos. |
La pareja es superclave. El cierre de A solo da A y N. El de E da E, S, C y T. Como no podemos quitar ninguno, **A y E forman una clave candidata**. Además, ninguno aparece a la derecha de las reglas dadas, así que ambos son imprescindibles y, con estas reglas, es la única candidata.
> El cierre de un conjunto de dependencias contiene todas las dependencias que implica. El de un conjunto de atributos contiene atributos. Distingue qué objeto se está cerrando.

## Primera y segunda formas normales
Un atributo **primo** pertenece al menos a una clave candidata. Los demás son no primos. En nuestro esquema de matrículas solo A y E son primos.
### Primera forma normal o 1FN
Cada atributo toma un valor individual de su dominio en cada tupla. Si en un campo se agrupan tres teléfonos que deben buscarse y modificarse por separado, se extrae Teléfono(A, Número). Los grupos repetidos se representan con filas propias. La atomicidad depende de qué se trate como unidad en el dominio.
### Segunda forma normal o 2FN
Exige 1FN y que cada atributo no primo dependa completamente de **cada** clave candidata. N depende solo de A. S, C y, por transitividad, T dependen solo de E. Esos hechos no necesitan identificar una matrícula.
| Tras separar | Dependencias que quedan |
| Alumno(A, N) | A → N. |
| Edición(E, S, C, T) | E → S, C y C → T. |
| Matrícula(A, E, F) | A, E → F. |
Las tres relaciones cumplen 2FN con las reglas indicadas. En Edición sigue repitiéndose el título de un curso ofrecido en varias sedes.
> Si todas las candidatas son simples, no hay una parte propia no vacía de una clave de la que depender. Que solo la primaria artificial sea simple no descarta otras candidatas compuestas.

## Tercera forma normal
En la tabla Edición(E, S, C, T), el título depende de C, que puede aparecer en muchas ediciones. Se sigue repitiendo el hecho «el curso tiene este título». Una edición que cambia de curso obliga a actualizar también el título asociado.
### La regla exacta
Para cada dependencia funcional no trivial X → B, con un atributo a la derecha, la **tercera forma normal** o **3FN** exige que X sea superclave o que B sea primo. Es preciso considerar también las dependencias deducibles.
En C → T, el cierre de C contiene solo C y T. No alcanza E ni S. C no es superclave de Edición y T no es primo. Separamos Curso(C, T) y dejamos Edición(E, S, C).
| Relación final | Clave y referencias |
| Alumno(A, N) | Clave A. |
| Curso(C, T) | Clave C. |
| Edición(E, S, C) | Clave E. C referencia a Curso. |
| Matrícula(A, E, F) | Clave conjunta A y E. Ambas son también referencias a sus tablas. |
Ahora se puede cambiar el título en una sola fila. Al reunir la matrícula con su edición y el curso se recupera el título que le corresponde.
> «Eliminar transitivas» sirve de recordatorio en el ejemplo simple. Cuando aparecen varias claves y atributos primos, aplica la prueba formal.

## Boyce-Codd con un contraejemplo
La **forma normal de Boyce-Codd**, FNBC o BCNF en inglés, exige que en toda dependencia funcional no trivial el determinante sea superclave. Desaparece la excepción de la derecha prima. Una superclave puede llevar atributos sobrantes.
### Un esquema distinto para comparar
Considera Tutoría(A, E, T). Aquí A es alumno, E edición y **T es tutor**. Cada alumno tiene un solo tutor en cada edición y cada tutor está adscrito a una sola edición. Hay dos reglas, A, E → T y T → E.
| Cierre | Conclusión |
| A y E | Añaden T y alcanzan todos los atributos. La pareja es mínima. |
| A y T | T añade E y se alcanza todo. También es mínima. |
| T | Solo T y E. Falta A, ya que el tutor puede llevar varios alumnos. |
Las claves candidatas son las parejas (A, E) y (A, T). Los tres atributos son primos. La dependencia T → E es no trivial y su derecha es prima. Cumple 3FN. Su izquierda no identifica al alumno. **Incumple FNBC**.
> T → T sería trivial. Tampoco hay que exigir que todo determinante sea una clave mínima. Una relación puede cumplir Boyce-Codd aunque un determinante sea una superclave con atributos adicionales.

## Separar sin inventar ni perder reglas
Hay dos objetivos diferentes. Una **reunión sin pérdida** reconstruye el estado original a partir de sus proyecciones sin añadir tuplas espurias. La **preservación de dependencias** permite hacer cumplir las reglas mediante las dependencias proyectadas en las partes, sin tener que reunirlas.
### Prueba de la reunión binaria
Con dependencias funcionales, la descomposición en dos esquemas es sin pérdida si su intersección determina todos los atributos de al menos uno de ellos. En Tutoría separamos (A, T) y (T, E). Comparten T y T determina E. Se recupera el original.
### La regla que se escapa
| Tabla | Nuevo estado de ejemplo |
| Alumno y tutor | Ana con T1, Leo con T2 y Ana con T2. |
| Tutor y edición | T1 en E1 y T2 en E1. |
Cada tabla admite esas filas localmente. Al reunirlas, Ana tiene dos tutores para E1. La dependencia A, E → T ya no se impone con las claves locales. Haría falta un control adicional o conservar el esquema en 3FN.
> El ejemplo crea un estado nuevo después de separar. No contradice la reunión sin pérdida de las proyecciones de un original válido. El programa de la práctica prueba ambas situaciones.

## Cómo descomponer en un ejercicio
### Detección de filas espurias
Una tabla registra (Ana, Redes, Norte) y (Leo, Redes, Sur). Representa alumno, curso y sede. Si solo se conservan las parejas alumno y curso por una parte, y curso y sede por otra, al reunir por curso aparecen también Ana en Sur y Leo en Norte. Redes no identifica una sede ni a un alumno. Se perdió la correspondencia.
### Síntesis en tercera forma
Primero obtén una **cubierta mínima**, un conjunto equivalente de dependencias con una sola derecha por regla, sin atributos sobrantes a la izquierda ni reglas redundantes. Para probar si sobra una regla, retírala y calcula si aún se deduce. Para probar si sobra un atributo izquierdo, calcula el cierre del resto con las dependencias de partida.
Crea relaciones con determinantes y dependientes, agrupando reglas con el mismo determinante. Elimina las incluidas en otra. Si ninguna contiene una clave candidata de la relación original, añade una relación con una clave. La síntesis clásica logra 3FN, reunión sin pérdida y preservación de dependencias.
### Descomposición en Boyce-Codd
Ante X → Y no trivial con X que no sea superclave, separa X con Y y conserva en la otra parte X y lo restante, quitando solo los atributos de Y ajenos a X. Repite con las dependencias proyectadas en cada parte.
> La descomposición clásica en FNBC garantiza reunión sin pérdida. La preservación de todas las dependencias puede fallar.

## Cuarta y quinta formas normales
### Dos hechos independientes
Una docente habla dos idiomas y domina dos herramientas. Si son capacidades independientes, representarlas juntas obliga a guardar las cuatro combinaciones. Añadir un idioma requiere repetirlo por cada herramienta. Ningún idioma concreto queda determinado por la docente.
Una **dependencia multivaluada** indica aquí que, fijada la docente, el conjunto de idiomas es independiente de las herramientas. Es no trivial cuando el lado derecho no está contenido en el izquierdo y entre ambos no agotan la relación. La **cuarta forma normal** o 4FN exige que el determinante de cada dependencia multivaluada no trivial sea superclave.
Separa DocenteIdioma y DocenteHerramienta. Si solo puede usar cada herramienta en ciertos idiomas, la independencia no se cumple y la separación inventaría combinaciones.
### Una regla de reunión
En una tabla de proveedor, material y sede, supón que un triple es válido exactamente cuando lo son sus tres parejas. Entonces la reunión de las tres proyecciones por parejas reconstruye el original. Esa equivalencia es una **dependencia de reunión**.
La **quinta forma normal** o 5FN exige que las dependencias de reunión no triviales estén implicadas por las claves candidatas. Una regla adicional como la anterior puede justificar separar en tres relaciones.
> 4FN aborda combinaciones independientes. 5FN generaliza el problema a reuniones de más partes. Nunca deduzcas independencia solo de encontrar hoy todas las combinaciones.

## Diseño físico a partir de la carga
En el diseño lógico se decidió que una edición tiene una clave. En el físico interesa cómo localizarla y cuánto cuesta mantener las estructuras. Una **página** es una unidad de almacenamiento e intercambio que puede contener muchas filas. Consultar una fila puede implicar traer una página completa.
### Ficha de carga
| Dato | Qué cambia en el diseño |
| Volumen y crecimiento | Dimensionar datos, índices, copias, registro de cambios y espacio temporal para ordenar o reconstruir. |
| Consultas frecuentes | Distinguir búsquedas exactas, intervalos, recorridos masivos, reuniones y ordenaciones. |
| Ritmo de escritura | Determinar cuánto mantenimiento de índices y cuánta contención se puede tolerar. |
| Objetivo de servicio | Definir tiempo de respuesta, disponibilidad, recuperación y condiciones de medida. |
### Cálculo de páginas
Si quedan 8.000 bytes útiles por página y cada registro fijo ocupa 300 bytes sin poder dividirse entre páginas, caben 26. Para 1.000 registros hacen falta 39 páginas, redondeando hacia arriba 1.000 / 26. La estimación deja fuera índices y espacio libre reservado.
> En un archivo sin orden de búsqueda, una consulta puede recorrer muchas páginas. Una organización ordenada favorece intervalos, pero mantener el orden bajo inserciones puede costar más.

## Índices y planes de acceso
Un **índice** mantiene claves de búsqueda y medios para localizar los registros. Reduce ciertas lecturas a cambio de espacio y trabajo al insertar, borrar o modificar atributos indexados. No toda consulta mejora usando un índice.
| Estructura | Uso habitual |
| Árbol B+ | Nodos internos orientan la búsqueda y hojas ordenadas permiten recorridos por rango. Muchas entradas por nodo reducen la altura. |
| Dispersión o hash | Una función dirige la clave a un grupo. Útil para igualdad. No proporciona el orden necesario para recorrer un intervalo. |
| Índice compuesto | Ordena por varias columnas. La posición de cada una condiciona qué porción del índice puede descartarse. |
| Índice de cobertura | Contiene la información necesaria para una consulta. Puede ahorrar accesos a la tabla si el gestor puede comprobar también la visibilidad. |
### Consulta concreta
Para buscar matrículas de una edición en un periodo, un árbol ordenado por (edición, fecha) agrupa primero la edición y recorre después el intervalo. Una consulta solo por fecha no tiene esa misma ventaja. El gestor puede escoger otro plan según distribución y coste.
> Un criterio poco selectivo devuelve gran parte de la tabla. Recorrerla secuencialmente puede ser más barato. EXPLAIN permite examinar el plan en PostgreSQL. EXPLAIN ANALYZE ejecuta además la sentencia.

## Particionar y medir
**Particionar** distribuye los datos en partes manejables. El particionado horizontal separa filas y el vertical separa columnas conservando una forma de reconstruir cada fila, normalmente su clave.
| Criterio horizontal | Ejemplo |
| Rango | Una partición por año de matrícula. Acotar las fechas permite descartar años enteros. |
| Lista | Una partición para cada conjunto definido de sedes. |
| Hash | Aplicar dispersión al identificador para repartir registros. Dificulta localizar un intervalo como unidad física. |
En una consulta por edición sin fecha, dividir por años puede obligar a consultar todas las particiones. La **poda de particiones** consiste en descartar las que no pueden aportar filas según la condición.
### Cuándo duplicar información
La **desnormalización** introduce redundancia deliberada tras medir un problema. Un contador de matrículas evita agregarlas cada vez. También exige decidir cuál es la fuente de verdad, cuándo actualizarlo, qué desfase se permite y cómo reconstruirlo si falla.
Una **vista** guarda la definición de una consulta. Una vista materializada conserva su resultado, con coste de actualización y posible desfase. Un índice organiza el acceso a datos, aunque ciertos índices permitan resolver consultas completas.
> Mide el conjunto de la carga. Acelerar una pantalla de informes a costa de bloquear las matrículas de todas las oficinas puede empeorar el servicio.

## Transacciones y garantías ACID
Una **transacción** agrupa operaciones en una unidad lógica. Para matricular a Ana hay que consumir una plaza y crear la matrícula. Si la segunda operación falla, la primera debe deshacerse. En SQL, BEGIN inicia una transacción explícita en muchos gestores, COMMIT la confirma y ROLLBACK la revierte.
| Propiedad | Aplicación |
| A · Atomicidad | O se hacen efectivos ambos cambios o ninguno. |
| C · Consistencia | Una transacción correcta lleva de un estado válido a otro que respeta las reglas. Depende de restricciones y lógica adecuadas. |
| I · Aislamiento | Limita cómo interfieren las transacciones concurrentes y qué resultados intermedios se ven. El nivel elegido importa. |
| D · Durabilidad | Una vez confirmado el cambio, sobrevive a los fallos cubiertos por las garantías de persistencia configuradas. |
**ACID** son las iniciales inglesas de Atomicity, Consistency, Isolation y Durability. La recuperación puede utilizar un registro persistente de cambios y puntos de control para rehacer trabajo confirmado o deshacer trabajo pendiente según el método.
### Pregunta 45 de ingreso libre de 2022
La I es aislamiento. La integridad es esencial, pero no sustituye ese término. La autenticación y la confidencialidad describen otras garantías.
> Dos operaciones confirmadas por separado permiten que se descuente una plaza sin crear la matrícula. El aislamiento de cada operación por separado no corrige una mala frontera transaccional.

## Anomalías al intercalar operaciones
Dos transacciones pueden avanzar intercaladas incluso con un solo procesador. El problema se identifica escribiendo qué leyó cada una, quién escribió y si se había confirmado.
| Problema | Secuencia mínima |
| Lectura sucia | A cambia las plazas de 1 a 0. B lee 0 antes de que A confirme. A revierte y B ha usado un valor que nunca quedó confirmado. |
| Lectura no repetible | B lee una fila con 1 plaza. A la cambia a 0 y confirma. B relee la misma fila dentro de su transacción y ve 0. |
| Fantasma | B obtiene la lista de matrículas de E7. A inserta una que cumple el filtro y confirma. B repite el filtro y aparece otra fila. |
| Actualización perdida | A y B leen 10. Ambas restan una unidad y escriben el valor calculado 9. Deberían quedar 8, pero una escritura tapa la otra. |
### Pregunta para decidir
Si ha cambiado el valor de la misma fila, piensa en lectura no repetible. Si cambia el conjunto de filas que cumplen un predicado, piensa en fantasma. Una actualización también puede hacer que una fila entre o salga del conjunto.
> Para perder una actualización no hace falta leer un valor sucio. Basta con tomar decisiones sobre el mismo valor antiguo y sobrescribir sin detectar el cambio.

## Serie, equivalencia y grafo de conflictos
Una **planificación en serie** ejecuta una transacción entera y luego otra. Una planificación **serializable** permite intercalarlas, pero su efecto equivale al de algún orden en serie según el criterio considerado.
Dos operaciones de transacciones distintas **entran en conflicto** si acceden al mismo dato y al menos una escribe. Dos lecturas del mismo dato no bastan. En el grafo de precedencias se dibuja un nodo por transacción y una flecha desde la que opera primero hacia la posterior por cada conflicto.
### Dos ejercicios
| Orden de operaciones | Grafo y conclusión |
| A lee X, A escribe X, B lee X, A lee Y, B escribe X | Los conflictos sobre X van de A a B. No hay ciclo. El orden A antes que B es equivalente por conflictos. |
| A lee X, B lee X, A escribe X, B escribe X | La lectura de A precede a la escritura de B y la de B precede a la de A. Hay un ciclo en ambas direcciones. |
Una planificación es **serializable por conflictos** si y solo si el grafo es acíclico. Una ordenación que respete las flechas proporciona un orden serie equivalente. La serializabilidad por vistas es más amplia y tiene en cuenta lecturas de origen y últimas escrituras.
> El grafo de precedencias razona sobre operaciones realizadas. El grafo de esperas, que veremos después, trata de transacciones bloqueadas en este momento.

## Confirmar en un orden recuperable
La serializabilidad por conflictos no basta para decidir qué ocurre ante un aborto. Importa de quién se han leído valores y cuándo se confirma.
| Propiedad | Condición |
| Recuperable | Si B lee un valor escrito por A y B confirma, A debe haber confirmado antes que B. |
| Sin abortos en cascada | B solo lee el dato escrito por A después de su confirmación. Así un aborto de A no obliga a deshacer a B por esa lectura. |
| Estricta | Tras escribir A un dato, ninguna otra transacción puede leerlo ni sobrescribirlo hasta que A confirme o aborte. |
### Ver tres secuencias
A escribe X, B lee X, B confirma y A aborta. B confirmó apoyándose en un dato retirado. Es **irrecuperable** aunque los conflictos solo vayan de A hacia B.
A escribe X, B lee X, A confirma y B confirma. Es recuperable. La lectura fue prematura y habría obligado a retroceder a B si A hubiese abortado.
A escribe X, A confirma, B lee X y B confirma. Para ese dato se ha respetado también la regla estricta.
> Estricta implica sin cascada y sin cascada implica recuperable. No inviertas las implicaciones. En el examen, anota las confirmaciones junto a las lecturas y escrituras.

## Niveles de aislamiento
El aislamiento especifica qué efectos concurrentes debe impedir el gestor. Para las tres lecturas clásicas, conviene aprender los mínimos de SQL y después las garantías adicionales de cada producto.
| Nivel | Qué impide como mínimo |
| Read Uncommitted | Puede permitir lectura sucia, no repetible y fantasma. |
| Read Committed | Impide la sucia. Dos consultas sucesivas pueden ver confirmaciones distintas. |
| Repeatable Read | Impide sucia y no repetible. El mínimo todavía permite fantasmas. |
| Serializable | Impide las tres y exige resultados compatibles con una ejecución en serie. Puede ser necesario reintentar. |
### El caso de PostgreSQL
El valor predeterminado habitual es Read Committed. Una consulta ordinaria ve una instantánea al empezar la sentencia, además de los cambios propios aplicables. Dos consultas de la misma transacción pueden ver distintos resultados.
Read Uncommitted se comporta como Read Committed. En Repeatable Read se conserva una instantánea estable desde la primera sentencia relevante de la transacción y tampoco aparecen fantasmas. Aun así pueden existir anomalías de serialización.
> Si la pregunta dice «permite», no implica que todos los gestores deban producir la anomalía. Si dice «PostgreSQL», aplica sus garantías. Una instantánea fija por sí sola no equivale a serialización completa.

## Bloqueos y protocolo de dos fases
Un **bloqueo** reserva ciertos usos de un recurso. En el modelo clásico, un bloqueo compartido S, de shared, permite leer y convivir con otros compartidos. Un bloqueo exclusivo X, de exclusive, para escribir no es compatible con otro S ni X de otra transacción sobre el mismo recurso.
| Fase del protocolo 2PL | Qué está permitido |
| Crecimiento | Obtener bloqueos y ampliar permisos sin liberar. |
| Decrecimiento | Liberar bloqueos sin adquirir otros nuevos. |
**2PL** significa Two-Phase Locking. El protocolo básico garantiza serializabilidad por conflictos cuando protege los accesos pertinentes, pero puede haber interbloqueos. En la variante estricta se mantienen los exclusivos hasta confirmar o abortar. En la rigurosa se mantienen todos. Algunos textos llaman estricta fuerte a esta última.
### ¿Por qué no basta bloquear las filas vistas?
Al consultar todas las matrículas de E7 se bloquean las filas encontradas. Si otra transacción puede insertar una nueva de E7, se altera el conjunto. Para proteger el criterio puede necesitarse bloquear intervalos de claves o predicados, o aplicar un mecanismo equivalente de aislamiento.
> Una fila da más concurrencia y más trabajo de gestión que una tabla completa. Los bloqueos de intención coordinan escalas. El protocolo de dos fases de bloqueo y la confirmación distribuida en dos fases resuelven problemas distintos.

## Esperas, interbloqueo e inanición
La oficina A bloquea la edición 7 y necesita la 8. B bloquea la 8 y solicita la 7. Cada una espera que la otra libere algo. Es un **interbloqueo**. En un grafo de esperas simples se dibuja A hacia B y B hacia A. El ciclo revela la dependencia circular.
| Estrategia | Ejemplo |
| Prevenir | Pedir siempre las ediciones por código ascendente. También se pueden pedir todos los recursos antes de empezar en el protocolo conservador. |
| Detectar y recuperar | Buscar ciclos, elegir una transacción víctima, revertirla, liberar sus bloqueos y reintentar si procede. |
| Limitar la espera | Agotar un plazo dispara una acción. Una espera larga por carga normal también puede agotar el plazo. |
### Si se asigna antigüedad a las transacciones
En **wait-die**, una solicitante más antigua espera a una joven. Si la solicitante es más joven que la titular, la solicitante aborta. En **wound-wait**, la antigua fuerza la retirada de la joven que la bloquea y la joven espera a la antigua. Fíjate en quién solicita.
> La inanición aparece si una transacción queda relegada repetidamente aunque las demás avancen. Se combate, por ejemplo, respetando la antigüedad al reintentar. No es imprescindible un ciclo.

## Marcas de tiempo y control optimista
Hay alternativas a reservar los datos por adelantado. Una **marca de tiempo** establece un orden lógico entre transacciones. Puede ser un contador creciente. El orden básico por marcas comprueba que las operaciones sean compatibles con él.
### Ejemplo de una escritura tardía
A recibe la marca 10. B recibe la 20 y lee X antes de que A lo escriba. El gestor registra 20 como máxima marca lectora de X. Si ahora A quisiera escribir X, la operación llegaría demasiado tarde para el orden impuesto. En el protocolo básico se rechaza y A se reinicia. B ya leyó sin ver la escritura que debía precederla.
| Control optimista | Qué ocurre |
| Lectura | Se trabaja sobre datos y cambios locales, registrando lo leído y lo que se pretende escribir. |
| Validación | Se comprueba que la concurrencia observada permite confirmar en el orden admitido. |
| Escritura | Si pasa, se publican los cambios de forma protegida. Si falla, se descartan y se repite según la política. |
### Una versión en el formulario
Ana abre la versión 5. Otra oficina guarda la 6. La actualización de Ana exige que el registro siga en versión 5 e incrementa la versión en la misma sentencia. Se modifican cero filas. Hay que comprobar si hubo cambio o borrado y resolverlo sin sobrescribir.
> El control optimista reduce esperas cuando hay pocos choques. Con alta contención puede desperdiciar trabajo mediante reintentos.

## Versiones simultáneas y escritura sesgada
El **control multiversión de concurrencia**, MVCC por Multi-Version Concurrency Control, conserva distintas versiones de los datos y determina cuál puede ver cada operación. Una instantánea permite consultar una versión anterior coherente mientras otra transacción prepara cambios.
### Un fallo sin escribir la misma fila
Deben quedar al menos dos docentes de guardia. Hay tres, Ana, Leo y Eva. Ana y Leo piden salir de la guardia en operaciones distintas. Ambas transacciones consultan la misma instantánea.
| Paso | Efecto |
| 1. Ana cuenta tres | Concluye que puede retirar su propia fila y aún quedarán dos. |
| 2. Leo cuenta tres | Toma la misma decisión para su propia fila. |
| 3. Ambos actualizan filas distintas | Si el mecanismo solo detecta escrituras sobre la misma fila, ambas podrían confirmar. Solo quedaría Eva. |
Esta anomalía se denomina **escritura sesgada** o write skew. En una ejecución en serie, la segunda persona habría visto dos y no habría salido. No se ha perdido una escritura sobre la misma fila.
### Cómo impedirla
Con una lectura actualizada tras la espera se puede coordinar el acceso bloqueando primero un registro común de la guardia o utilizar aislamiento serializable con tratamiento de reintentos. En PostgreSQL el modo serializable detecta dependencias peligrosas y puede abortar una transacción.
> Mantener versiones favorece las lecturas concurrentes. Los conflictos entre escritores y las invariantes sobre varias filas siguen exigiendo una estrategia.

## Resolver la última plaza
### Alternativa de escritura condicionada
La tabla Edicion contiene id y plazas disponibles. En una transacción se ejecuta una actualización indivisible que descuenta una plaza solo si quedan. La sintaxis siguiente es un ejemplo de SQL.
**UPDATE Edicion SET plazas = plazas - 1 WHERE id = 7 AND plazas > 0**
| Resultado | Qué debe hacer la aplicación |
| Una fila actualizada | Insertar la matrícula de la persona en la misma transacción. Confirmar solo si tiene éxito. |
| Cero filas | No insertar. Comprobar si la edición existe y la disponibilidad. Cerrar la operación sin consumir plaza. |
| Falla la inserción | Revertir toda la transacción para recuperar la plaza. Una matrícula duplicada puede provocar este caso. |
| Conflicto transitorio | Revertir y evaluar un reintento completo desde una lectura nueva. No reutilizar la decisión anterior. |
### Otras opciones
En PostgreSQL se puede leer la fila con SELECT FOR UPDATE y comprobar la capacidad mientras se mantiene el bloqueo hasta el final. Todos los caminos de reserva deben respetar la misma regla. Si el aforo se calcula contando varias filas, protege también el conjunto sobre el que se decide.
> Un error de serialización de PostgreSQL lleva el código 40001. Repite la transacción entera con límites y evita duplicar efectos externos. Un rechazo definitivo por falta de plaza exige otra respuesta.

## Laboratorio con dos conexiones
El archivo **III4.py** del proyecto reproduce primero el cierre de atributos de Tutoría y la descomposición que pierde una regla local. Después crea una base temporal de SQLite con claves ajenas activas y dos conexiones llamadas A y B. Solo contiene ejemplos.
### Predice qué leerá cada una
En modo **WAL**, de Write-Ahead Logging, los cambios se añaden a un registro separado de escritura anticipada. SQLite permite que una lectura mantenga su instantánea mientras un escritor confirma. Sigue habiendo un único escritor cada vez.
| Secuencia | Resultado comprobado |
| B inicia lectura | Ve una plaza. |
| A descuenta e inscribe a Ana | Confirma ambos cambios. Una lectura nueva de A devuelve cero. |
| B vuelve a leer | Su misma instantánea aún muestra una. |
| B intenta reservar | SQLite rechaza el paso a escritura desde esa instantánea obsoleta con SQLITE_BUSY_SNAPSHOT. |
| B revierte y empieza otra vez | La actualización condicionada afecta a cero filas. Queda una sola matrícula. |
La práctica verifica además el rechazo de un alumno inexistente y la reversión de una anulación. Tras deshacer la anulación siguen ocupadas todas las plazas.
> Es un comportamiento concreto de SQLite en modo WAL. No lo extrapoles a la consulta ordinaria de PostgreSQL en Read Committed, donde cada sentencia puede obtener otra instantánea.

## Ponte a prueba
### 1 · ¿En qué lado está la referencia?
Cada edición tiene un curso obligatorio. Un curso admite muchas ediciones. ¿Qué basta para expresar esa referencia? A. Curso guarda una sola edición. B. Edición guarda curso como clave ajena no nula. C. Nombre de curso único en Edición. D. No se necesita restricción.
### 2 · Una clave que se solapa
En R(A, E, T) rigen AE → T y T → E. ¿Cuál es la forma más alta entre estas cuatro? A. 1FN. B. 2FN. C. 3FN. D. Boyce-Codd.
### 3 · El conjunto cambia
En dos consultas por el mismo criterio aparece una matrícula nueva que otra oficina acaba de confirmar. ¿Qué fenómeno describe? A. Fantasma. B. Lectura sucia. C. Interbloqueo. D. Pérdida de escritura.
### 4 · Un ciclo de esperas
Dos transacciones conservan bloqueos y cada una espera un dato de la otra. ¿Qué medida previene ese ciclo? A. Otro índice. B. Más tiempo de espera. C. Menos restricciones. D. Solicitar los recursos en el mismo orden global.
### Corrección razonada
**1 B.** Varias filas de Edición pueden referenciar al mismo curso. La obligatoriedad impide dejarlo vacío.
**2 C.** AE y AT son claves. T no determina A pero E es primo. Se admite T → E en tercera, no en Boyce-Codd.
**3 A.** Cambia el conjunto que satisface la búsqueda. La nueva fila ya se confirmó.
**4 D.** Un orden común impide retener uno mayor para pedir después otro menor, evitando esa espera circular.

## Repaso
### Dos tríos distintos
Diseño conceptual identifica hechos y reglas. Diseño lógico crea relaciones, claves y restricciones. Diseño físico decide estructuras de acceso y almacenamiento. En ANSI/SPARC los niveles son externo para las vistas, conceptual para el esquema común e interno para la representación almacenada.
### Traducir un diagrama
| Relación | Transformación |
| Uno a muchos | Clave ajena en el lado muchos. No nula si cada fila debe tener propietario. |
| Uno a uno | Añadir unicidad a la referencia o compartir clave primaria. |
| Muchos a muchos | Tabla puente con referencias y atributos de la asociación. |
| Entidad débil | Clave de propietaria más discriminante parcial. |
| Atributo múltiple | Filas en otra tabla con referencia al propietario. |
### Pistas de examen
Mínimo cero significa opcional. En una tabla, grado cuenta atributos y cardinalidad cuenta filas. Superclave identifica, candidata identifica sin atributos sobrantes y primaria es la candidata elegida. Una clave ajena exige una referencia válida cuando corresponde. Una clave artificial no preserva por sí sola la unicidad del negocio.
Selección filtra filas, proyección conserva columnas, reunión combina y división responde a «todos». En SQL, IS NULL busca la ausencia de dato.

## Normalizar con papel y lápiz
### Procedimiento
Parte de los atributos que no aparecen a la derecha y calcula su cierre. Cada vez que tengas una izquierda, añade su derecha. Si faltan atributos, ensaya extensiones mínimas. Busca todas las claves candidatas. Es primo quien pertenece al menos a una.
| Forma | Condición que debes contrastar |
| 1FN | Un valor por atributo y tupla en el dominio elegido. |
| 2FN | Ningún no primo depende de una parte propia de una clave candidata. |
| 3FN | Para X → B no trivial, X es superclave o B es primo. |
| Boyce-Codd | Para toda dependencia funcional no trivial, la izquierda es superclave. |
| 4FN | Para toda dependencia multivaluada no trivial, la izquierda es superclave. |
| 5FN | Dependencias de reunión no triviales implicadas por las claves candidatas. |
### Contraejemplo para recordar
Si AE → T y T → E, las claves son AE y AT. T no identifica A, pero E es primo. Tercera sí, Boyce-Codd no. Separar AT y TE permite reunir sin pérdida porque T determina TE. Las claves locales ya no bastan para exigir AE → T.
> A → A es trivial. En una separación binaria bajo dependencias funcionales, los atributos comunes deben determinar una de las partes para asegurar reunión sin pérdida.

## Acceso físico y transacciones
### ¿Qué estructura escoger?
Árbol B+ para igualdad, orden e intervalos. Dispersión para igualdad. En un índice ordenado por edición y fecha aprovecha primero la edición. Particionar por año ayuda si se pueden descartar años. Los índices ocupan espacio y exigen mantenimiento al escribir.
### ACID de la matrícula
Atomicidad, se confirman juntos descuento e inscripción. Consistencia, se preservan reglas. Aislamiento, se limitan interferencias. Durabilidad, sobrevive lo confirmado. COMMIT confirma y ROLLBACK revierte.
| Si ocurre esto | Nombre y clave |
| Leer lo que aún puede revertir otro | Lectura sucia. |
| Releer una fila y ver un valor confirmado nuevo | Lectura no repetible. |
| Repetir el filtro y ver otro conjunto | Fantasma. |
| Dos escrituras basadas en el mismo valor antiguo y una tapa otra | Actualización perdida. |
| Decisiones sobre la misma instantánea, escrituras en filas distintas e infracción conjunta | Escritura sesgada. |
### Escalera de aislamiento
El mínimo de Read Uncommitted puede permitir las tres lecturas. Read Committed impide la sucia. Repeatable Read impide además la no repetible. Serializable excluye las tres y exige equivalencia en serie. PostgreSQL eleva el primero a Read Committed y evita también fantasmas en Repeatable Read.

## Resolver choques de acceso
### Grafos distintos
Precedencias por conflictos entre operaciones de transacciones distintas, mismo dato y al menos una escritura. Sin ciclos hay serializabilidad por conflictos. Esperas simples entre bloqueados, un ciclo significa interbloqueo.
### Recuperación
Si B lee de A, la planificación recuperable exige que A confirme antes que B cuando B confirma. Sin cascada exige esperar a que A confirme antes de leer. Estricta impide también sobrescribir el dato pendiente.
| Técnica | Señal que la identifica |
| Dos fases de bloqueo | Adquirir antes de empezar a liberar. En la estricta se retienen exclusivos hasta terminar. |
| Prevención | Orden global de recursos. En wait-die la antigua espera y la joven solicitante aborta. En wound-wait la antigua aparta a la joven y la joven solicitante espera. |
| Marcas | Rechazo de operaciones incompatibles con el orden lógico. |
| Optimista | Leer, validar y publicar o reiniciar. |
| Multiversión | Distintas versiones visibles mediante instantáneas. Aún puede haber conflictos. |
### Última plaza
Descontar con condición de saldo positivo, comprobar fila afectada, insertar y confirmar juntos. Ante fallo, revertir. Ante conflicto transitorio, reintentar desde la lectura. Una restricción de matrícula única por alumno y edición no limita el aforo total.

## Fuentes
[BOE IX.4](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24839)
[INAP 2022](https://www.inap.es/documents/59312/2194953/Cuestionario_GSI-L_INAP.pdf/c7f32350-c713-c77a-e5c0-4e5cdda130e5)
[Chen](https://userhome.brooklyn.cuny.edu/irudowsky/CIS717.1/articles/ERM_Chen1976.pdf)
[Niveles](https://www.andrews.edu/~vyhmeisr/Database%20Systems%20for%20Management.pdf)
[Codd](https://research.ibm.com/publications/a-relational-model-of-data-for-large-shared-data-banks)
[E/R](https://www.db-book.com/slides-dir/PDF-dir/ch6.pdf)
[Diseño](https://www.db-book.com/slides-dir/PDF-dir/ch7.pdf)
[Fagin](https://research.ibm.com/publications/multivalued-dependencies-and-a-new-normal-form-for-relational-databases)
[Formas](https://www.db-book.com/slides-dir/PDF-dir/ch28.pdf)
[Índices](https://www.postgresql.org/docs/current/indexes-types.html)
[Compuestos](https://www.postgresql.org/docs/current/indexes-multicolumn.html)
[Partición](https://www.postgresql.org/docs/current/ddl-partitioning.html)
[EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
[Reglas](https://www.postgresql.org/docs/current/ddl-constraints.html)
[ACID](https://www.db-book.com/slides-dir/PDF-dir/ch17.pdf)
[Control](https://www.db-book.com/slides-dir/PDF-dir/ch18.pdf)
[2PL](https://15445.courses.cs.cmu.edu/fall2026/notes/19-twophaselocking.pdf)
[Aislamiento](https://www.postgresql.org/docs/current/transaction-iso.html)
[Bloqueos](https://www.postgresql.org/docs/current/explicit-locking.html)
[Reintentos](https://www.postgresql.org/docs/current/mvcc-serialization-failure-handling.html)
[SQLite](https://sqlite.org/isolation.html)
[WAL](https://sqlite.org/wal.html)
[Claves](https://sqlite.org/foreignkeys.html)
[Práctica](https://github.com/alguina/tests-gsi/blob/main/docs/temario/III/III4.py)
