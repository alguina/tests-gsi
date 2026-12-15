# II.3 · Lenguajes y paradigmas de programación

## Un problema y varias formas de expresarlo
Una oficina cobra tasas. Al cerrar el día quiere conocer el total de los cobros válidos. Han llegado tres apuntes, de 8, 3 y 5 euros. El segundo se ha anulado. Se esperan 13 euros. Antes de programar ya tenemos una **especificación**, una descripción de qué debe hacer la solución, y un caso con el que comprobarla.
Un **algoritmo** describe los pasos efectivos para resolver una clase de problemas. Un **programa** expresa una solución en un lenguaje que una máquina puede llegar a ejecutar. El **paradigma** es la forma de organizar y razonar sobre esa solución.
### Mapa del tema
| Pregunta | Qué estudiar |
| ¿Qué significa el texto? | Sintaxis, semántica, datos, expresiones, control y llamadas. |
| ¿Cómo represento el dinero o una anulación? | Tipos, comprobaciones, conversiones, variantes y valores ausentes. |
| ¿Dónde cambia el dato? | Variables, ámbito, referencias, parámetros y memoria. |
| ¿Quién hace el trabajo? | Procedimientos, objetos, funciones, consultas, reglas y eventos. |
| ¿Cómo llega a ejecutarse? | Compilador, intérprete, máquina virtual, bibliotecas y herramientas de cada plataforma. |
> Ante una pregunta de examen identifica primero la decisión que se está tomando. «Usa funciones» describe muy poco. Averiguar si esas funciones modifican una cuenta compartida o producen nuevos valores ya permite distinguir dos estilos.

## Cómo leer una línea de un programa
Un lenguaje fija un léxico, una gramática y unas reglas de significado. Para representar los 8 euros sin errores de redondeo, la oficina utiliza 800 céntimos. En Python escribe total = total + importe. Suponemos que total ya vale 500 e importe vale 800.
| Nivel | Qué se reconoce |
| Léxico | Nombres como total, operadores como +, signos como = y valores escritos literalmente como 800. El analizador agrupa caracteres en unidades llamadas tokens. |
| Sintaxis | La gramática permite una asignación con un nombre a la izquierda y una expresión a la derecha. Si se termina la línea tras el +, falta un operando. |
| Semántica | Se obtienen los dos enteros, se suman y se vincula total al resultado, 1.300. El signo = asigna en este lenguaje. Para comparar igualdad se usa ==. |
### Tres formas de equivocarse
Escribir una expresión incompleta impide analizar correctamente el programa. Sumar un entero y un texto en Python genera un error de tipo al evaluar la suma. Contar también el recibo anulado puede producir un programa que termina sin avisos y da 16 euros. El último defecto afecta a la lógica de negocio.
Una **expresión** produce un valor. Una **sentencia** ejecuta una acción, como asignar o devolver el control. La frontera depende del lenguaje. En C una asignación también es una expresión.
> En 2 + 3 × 4, la multiplicación tiene prioridad y se obtiene 14. Los paréntesis de (2 + 3) × 4 fuerzan 20. Prioridad de operadores y orden de evaluación de sus operandos son reglas distintas.

## Datos, nombres y operaciones
Un **valor** es una información concreta. Un **tipo** delimita valores y operaciones con sentido sobre ellos. Una variable permite encontrar un valor mediante un nombre. Dependiendo del lenguaje podemos imaginar una ubicación que contiene un dato o un nombre que queda ligado a un objeto.
| Necesidad | Elección y límite |
| Contar recibos | Un entero admite unidades completas. En un entero de 8 bits sin signo hay 256 combinaciones, de 0 a 255. Antes de sumar otra unidad hay que conocer la regla de desbordamiento del lenguaje. |
| Medir tiempos | Un número de coma flotante aproxima un intervalo amplio de magnitudes. Muchas fracciones decimales, como 0,1, carecen de representación binaria finita. |
| Saber si se ha anulado | Un booleano distingue verdadero y falso. Si también se admite «todavía sin comprobar», hace falta representar ese tercer estado. |
| Conservar un código | La cadena de caracteres «0018» conserva los ceros iniciales. Convertirla a entero los perdería. |
### Reunir datos
Frente a tipos primitivos como int o boolean en Java, los tipos compuestos reúnen varios datos. Un **registro** agrupa campos de significado diferente, por ejemplo identificador, importe y estado. Un vector o array ofrece elementos por posición. Un diccionario asocia claves con valores. Un conjunto representa pertenencia y evita duplicados según su criterio de igualdad.
Si se envían dos veces los datos del recibo 47, convertir los importes a conjunto perdería también los de recibos diferentes con igual cuantía. Hay que detectar duplicados por identificador.
> Para importes con dos decimales podemos sumar céntimos enteros o emplear aritmética decimal adecuada. Hay que decidir además cuándo redondear. Redondear cada línea puede cambiar el total frente a redondear una sola vez.

## Cuándo se comprueba un tipo
El **tipado estático** comprueba las restricciones de tipos antes de ejecutar el programa. En un lenguaje con **tipado dinámico**, la validez de muchas operaciones depende de los valores encontrados durante la ejecución. Los valores siguen teniendo tipo.
### Sigue el mismo nombre
| Fragmento | Resultado |
| Java. var importe = 8 y después importe = "ocho" | El compilador infiere int en la declaración local. Rechaza la segunda asignación. Omitir el nombre del tipo ha sido posible gracias a la inferencia. |
| Python. importe = 8 y después importe = "ocho" | Se puede vincular el nombre primero a un entero y después a una cadena. El entero original no se ha transformado. Intentar sumar después importe + 1 produce TypeError. |
| Python. importe con anotación int | Un comprobador externo puede advertir del cambio. La anotación por sí sola no obliga al intérprete a rechazar esa asignación. |
### Dos matices que evitan errores
La **inferencia** deduce el tipo a partir del programa. La **anotación** lo expresa en el texto. Exigir anotaciones en un punto concreto y el momento de comprobación son cuestiones distintas.
También existen combinaciones. En C#, una variable local declarada con var conserva su tipo estático inferido. Con dynamic se aplaza la resolución de ciertas operaciones hasta que se ejecutan.
> En una pregunta sobre tipado dinámico suele decirse que «la variable puede cambiar de tipo». En Python lo preciso es que el nombre puede designar objetos de tipos distintos. Esto no implica que toda operación sobre ellos vaya a ser válida.

## Conversión y compatibilidad
Un formulario envía el texto "8" y hay que añadirle 2. Antes de contestar hay que identificar el lenguaje y qué operación ha elegido para esos operandos.
| Expresión | Explicación |
| "8" + 2 en JavaScript | Se concatenan textos tras convertir el 2 a cadena. Resultado "82". |
| "8" + 2 en Python | Sumar una cadena y un entero así produce TypeError. Con int("8") + 2 se convierte expresamente y se obtiene 10. |
| "8" + 2 en Java | También da la cadena "82". Que Java tenga tipos estáticos no impide esta conversión prevista por el lenguaje. |
Una **coerción** convierte implícitamente un valor. Una conversión explícita la pide el programa. Las etiquetas fuerte y débil se utilizan con distintos criterios para describir restricciones y conversiones. En un test, razona con la operación concreta y separa ese eje del momento de la comprobación.
### Cuándo encaja un objeto
En un sistema **nominal**, como el de las interfaces habituales de Java, importa la relación declarada entre tipos. Dos clases con el mismo método pueden no implementar la misma interfaz.
En el modelo **estructural** de TypeScript pueden bastar los miembros públicos requeridos y sus tipos compatibles. Una función que necesita un campo importe numérico puede aceptar una variable con ese campo y otro llamado fecha.
> En Python es habitual el duck typing. El código intenta utilizar una operación, como leer(), sin exigir una ascendencia concreta. La comprobación estructural estática y este uso dinámico comparten la atención al comportamiento, pero se verifican en momentos distintos.

## Representar estados sin contradicciones
La oficina guarda dos indicadores, pagado y anulado. Si ambos valen verdadero, ¿se cuenta el dinero? La respuesta depende de una regla que el diseño ha dejado fuera. Para este ejemplo solo se admite un estado actual entre pendiente, cobrado y anulado.
### Suma y producto
Un **tipo producto** combina campos que aparecen juntos. Un par formado por una oficina entre tres y un turno entre dos permite 3 × 2 = 6 combinaciones. Una tupla y un registro son ejemplos habituales.
Un **tipo suma** ofrece alternativas etiquetadas. Cada variante puede llevar datos propios. Si hay un estado pendiente sin datos y un resultado entre tres causas de rechazo, se obtienen 1 + 3 = 4 posibilidades distinguibles.
| Variante del cobro | Información que se puede utilizar |
| Pendiente | Todavía no hay justificante de pago. |
| Cobrado(importe, justificante) | Se dispone de ambos campos. Se suma el importe. |
| Anulado(motivo) | Se conserva la causa. No se cuenta el cobro. |
En lenguajes como Haskell o Rust, los **tipos algebraicos** permiten combinar sumas y productos. El ajuste de patrones examina qué alternativa llegó y extrae sus datos. En Rust una expresión match debe cubrir todos los casos posibles.
> Si se añade la variante Reintegrado, una enumeración explícita de los casos antiguos deja de ser exhaustiva. Una rama comodín que acepte todo puede ocultar que falta decidir cómo tratarla. La ventaja es expresar y comprobar posibilidades. No hay promesa de coste cero.

## Ausencia y fallo tampoco son lo mismo
Buscar un recibo por número puede devolver un recibo, terminar sin encontrarlo o fallar porque el servicio no responde. Un tipo anulable admite un marcador de ausencia como null. Si se usa la referencia nula como si fuese un recibo, se produce un error. Usar cero para todos los resultados también pierde información. También podría existir un recibo por importe cero.
### Qué expresa el contrato
| Modelo | Qué sabe quien llama |
| Valor opcional | Hay un valor o falta. En Rust, Option<T> se expresa con Some(valor) o None. T representa el tipo de dato que se espera encontrar. |
| Resultado con error | Result<T, E> separa éxito con dato de tipo T y fallo con información de tipo E. En Rust sus variantes son Ok y Err. |
| Excepción | Se altera el flujo normal y se busca un manejador compatible. Si nadie la captura puede terminar la ejecución de la tarea. |
Un servicio puede devolver un resultado cuyo éxito contiene a su vez un valor opcional. Con Ok(None) ha respondido correctamente y no existe el recibo. Con Err(fallo) no sabemos si existe. Devolver una lista vacía al caer la base de datos podría hacer que el informe afirmara que se recaudó cero.
### Recuperar y limpiar
En un bloque try se realiza la operación que puede fallar. Un catch o except trata excepciones seleccionadas. Una cláusula finally permite ejecutar limpieza al salir normalmente o por excepción, conforme a las reglas del lenguaje.
> Capturar una excepción no deshace por sí solo cambios ya guardados. Si se graban dos apuntes que deben permanecer unidos, se necesita una operación atómica, por ejemplo una transacción que confirme ambos o ninguno.

## Dar órdenes y descomponer el trabajo
El estilo **imperativo** describe cómo cambia el estado con una secuencia de instrucciones. La programación **estructurada** organiza el control con secuencia, selección y repetición. La **procedimental** agrupa instrucciones en operaciones con nombre y parámetros.
### Resolver el cierre en céntimos
El pseudocódigo es una notación para comunicar un algoritmo sin exigir la sintaxis de un lenguaje real. Se inicia total en 0. Para cada recibo, si está cobrado, se hace total = total + recibo.importe. Al terminar el recorrido se devuelve total.
| Recibo | Estado de total tras procesarlo |
| Primero, cobrado por 800 | Se cumple la condición. Se actualiza a 0 + 800 = 800. |
| Segundo, anulado por 300 | La selección evita sumar. Permanece en 800. |
| Tercero, cobrado por 500 | Vuelve a cumplirse. El resultado pasa a 1.300. |
Un **invariante** es una propiedad que se mantiene en un punto de cada iteración. Al acabar cada paso, total contiene exactamente la suma de los cobros válidos ya recorridos. Al principio vale para un conjunto vacío. Cada rama conserva la propiedad y, al agotar los recibos, se obtiene el resultado buscado.
> Una repetición con prueba inicial como while puede ejecutarse cero veces. Una con prueba final como do-while en C ejecuta el cuerpo al menos una vez. Si el día no tiene recibos, intentar leer el primero sin comprobarlo puede ser un error.

## Parámetros y alcance de los nombres
Para reutilizar la regla se define totalizar(recibos). **Recibos** es el parámetro formal, el nombre usado dentro de la función. En totalizar(listaDeHoy), listaDeHoy aporta el argumento real. Un valor de retorno permite utilizar el resultado en otra operación.
### Qué total se está leyendo
El **ámbito** determina en qué parte del programa está visible un nombre. La **duración** indica durante cuánto tiempo existe el dato. En el ámbito léxico se busca la declaración de acuerdo con la estructura escrita del programa.
| Situación | Consecuencia |
| Hay un total global de 90 y totalizar declara su propio total local de 0 | Dentro de ese ámbito el nombre local oculta al exterior. Si solo se modifica el local, al volver sigue existiendo el global de 90. |
| totalizar llama a otra función con una variable local de igual nombre | La coincidencia de nombres no comparte por sí sola el valor. Cada llamada tiene su propio contexto. |
| Se necesita una regla común para varias oficinas | Se puede agrupar en un módulo que exporte una función y oculte auxiliares. El módulo delimita nombres y responsabilidades. |
### Comprobar un contrato
La **precondición** indica lo exigido antes de la llamada, por ejemplo recibir importes enteros en céntimos. La **postcondición** describe lo garantizado al regresar con éxito, por ejemplo obtener la suma válida sin modificar los apuntes.
> Especificar unidades en el contrato evita un defecto que el tipo entero por sí solo no detecta. Un argumento de 13 euros tratado como 13 céntimos supera esa comprobación de tipo y da un resultado cien veces menor.

## Copiar un valor o compartir un objeto
Dos nombres pueden identificar el mismo objeto. Esa situación se llama **aliasing**. El resultado de una modificación depende de si se modifica el objeto o solo el nombre usado para localizarlo.
### Predice el resultado en Python
| Acción | Qué se observa |
| a = [8, 3] y después b = a | Hay una lista con dos nombres. La prueba a is b es verdadera porque compara identidad. |
| b.append(5) | Se modifica la lista compartida. También a muestra [8, 3, 5]. |
| b = [8, 3, 5] | Se crea otra lista. a == b es verdadero por igualdad de contenidos. a is b es falso. |
| b[0] = 9 | Cambia la segunda lista. La primera conserva el 8 en la posición cero. |
Un valor **inmutable** no puede cambiar una vez construido. En Python sumar un sufijo a una cadena y asignar el resultado a un nombre deja intacta la cadena anterior. Las listas, en cambio, admiten mutaciones.
### Dos trampas
Una copia superficial crea un contenedor exterior nuevo, pero puede conservar referencias a las mismas listas interiores. Si se copia una tabla y se altera una fila compartida, ambas tablas pueden mostrar el cambio.
Impedir la reasignación de una referencia, como con una variable final de Java, tampoco congela necesariamente el objeto. Si la lista es modificable, aún se le pueden añadir elementos.
> Dibuja una caja por objeto. Cambiar a qué caja apunta b solo afecta a b. Cambiar el contenido de una caja afecta a todos los que la consultan.

## Qué viaja al llamar a una función
En el **paso por valor** el parámetro recibe una copia del valor del argumento. Si ese valor es una referencia, se copian los medios de llegar al objeto. En el **paso por referencia** el parámetro puede designar la propia variable del llamador.
### Un objeto en Java
El llamador guarda en r una referencia a un recibo de 8 euros. Llama a revisar(r). El parámetro se llama p. Java pasa los argumentos por valor, incluidas las referencias.
| Dentro de revisar | Lo que verá el llamador |
| p.importe = 5 | La copia de la referencia lleva al mismo recibo. Al volver, r.importe vale 5. |
| A continuación, p = nuevo recibo de 20 | La asignación cambia la referencia local. r sigue designando el de 5. |
### Comparar lenguajes
**C.** Un puntero es un valor que permite acceder a una ubicación de memoria. Una función que recibe una copia de ese puntero puede escribir sobre el dato apuntado. Asignar otro puntero al parámetro solo cambia la copia.
**C#.** El paso normal es por valor. Con ref se permite leer y reasignar la variable entregada por referencia. Con out la función debe asignarla antes de retornar normalmente y el llamador no tiene que haberla inicializado.
**Python.** Cada parámetro queda ligado al objeto recibido. Cambiar el contenido de una lista y vincular el nombre local a otra lista son operaciones distintas.
> Que el llamador observe una mutación no basta para deducir paso por referencia. La prueba útil es si reasignar el parámetro puede sustituir la variable del llamador.

## Objetos, clases y contratos
La **programación orientada a objetos** reúne datos y operaciones en entidades que colaboran. Un objeto tiene identidad, estado y comportamiento. Una clase describe cómo son sus instancias en un lenguaje basado en clases. Un método es una operación asociada al objeto o a la clase.
### Un recibo que mantiene sus reglas
La operación anular(motivo) comprueba el estado anterior y conserva la causa. Si el resto del programa puede escribir directamente cualquier combinación de campos, podría omitir esas comprobaciones.
| Concepto | Aplicación |
| Abstracción | Quien llama conoce qué significa anular y cuándo es posible. Puede ignorar el formato interno del historial. |
| Encapsulación | Se reúnen estado y métodos. Limitar el acceso directo a los campos ayuda a que los cambios pasen por las operaciones válidas. |
| Interfaz | Un contrato como Notificador exige enviar(aviso). El cierre puede depender de esa capacidad y utilizar diferentes implementaciones. |
| Clase abstracta | Puede aportar estado y operaciones comunes y dejar otras para las subclases. No se crea directamente una instancia de esa clase. |
### Heredar o componer
Una subclase hereda características de una clase base. Conviene usarla cuando puede actuar como una especialización que respeta el contrato. En la **composición**, el objeto contiene o utiliza otros objetos y puede delegarles tareas.
> Un recibo tiene un notificador. Hacer que el recibo herede de Notificador obligaría a tratarlo como un medio de envío. Recibir un notificador permite cambiar de correo a mensajería sin cambiar la naturaleza del recibo.

## Tres mecanismos llamados polimorfismo
El **polimorfismo** permite trabajar con diferentes tipos mediante una operación común. Conviene separar quién elige la operación, en qué momento y con qué información.
| Mecanismo | Ejemplo |
| Por subtipos | Un Notificador puede ser un Correo o un MensajeMovil. Con enviar(aviso), cada objeto ejecuta su implementación del contrato. |
| Por sobrecarga | En Java dos métodos imprimir tienen parámetros distintos, uno entero y otro cadena. El compilador elige la firma aplicable usando los tipos conocidos en ese punto. |
| Paramétrico | Una función genérica primero recibe una lista de elementos de tipo T y devuelve un T cuando existe. La misma definición sirve para listas de recibos y listas de oficinas. |
### Dos decisiones en una llamada Java
Supón dos métodos estáticos mostrar, uno recibe Object y otro String. Hay una variable declarada como Object que contiene la cadena "cobrado". La llamada mostrar(variable) escoge la versión Object. Se resuelve la **sobrecarga** con el tipo declarado.
Ahora se declara una variable de tipo Notificador y se guarda un Correo. El método de instancia enviar está **sobrescrito** por Correo. La selección dinámica busca la implementación del receptor real y se ejecuta la de Correo.
> En Java, cambiar únicamente el tipo de retorno no permite declarar dos sobrecargas con los mismos parámetros. Los métodos estáticos se pueden ocultar. La selección dinámica del ejemplo requiere un método de instancia que admita sobrescritura.

## Otros caminos para reutilizar comportamiento
En Java una clase puede extender una sola clase base e implementar varias interfaces. Otros lenguajes ofrecen distintas relaciones. Al comparar dos modelos pregunta dónde se busca una operación y qué condición permite sustituir un objeto por otro.
### Delegación en JavaScript
Un objeto puede tener otro objeto como **prototipo**. Si falta una propiedad propia, se busca en el prototipo y así sucesivamente hasta el final de la cadena. También las clases de JavaScript se apoyan en este mecanismo.
| Paso | Lectura de recibo.moneda |
| El prototipo tiene moneda = "EUR" y el objeto carece del campo | La búsqueda asciende y devuelve "EUR". |
| El objeto recibe una propiedad propia moneda = "USD" | Se obtiene "USD". La propiedad heredada ha quedado oculta. |
| Se elimina la propiedad propia configurable | Vuelve a verse "EUR" a través del prototipo. |
### Interfaces en Go
En Go un tipo implementa una interfaz ordinaria si su conjunto de métodos satisface lo que esta exige. No necesita escribir una declaración explícita de implementación. Una interfaz mínima que solo pida enviar permite trabajar con tipos desarrollados por separado.
En C++ se admite herencia múltiple de clases. Cuando el mismo miembro llega por varios caminos hay que resolver posibles ambigüedades. Una interfaz común también puede existir sin herencia múltiple de estado.
> Identifica la pista. Búsqueda en otro objeto, prototipos. Satisfacer métodos sin nombrar la interfaz, implementación implícita de Go. Recibir un colaborador y encargarle parte del trabajo, composición y delegación.

## Funciones que transforman datos
En el estilo **funcional** se construyen resultados combinando funciones. Una función **pura** da el mismo resultado con los mismos argumentos y carece de efectos observables externos. Escribir un fichero, cambiar una variable global o enviar un aviso son efectos.
### Resolver el cierre sin alterar la entrada
Partimos de los tres recibos del día. Definimos esValido para decidir si el estado es cobrado e importe para extraer la cuantía en céntimos.
| Operación | Resultado |
| Filtrar, filter | Aplica una condición. Se conservan el primer y el tercer recibo completos. |
| Transformar, map | Aplica una función a cada elemento. Se obtienen 800 y 500. |
| Plegar, fold o reduce | Combina los datos con un acumulador inicial 0. Primero 0 + 800, luego 800 + 500. Resultado 1.300. |
Las funciones son **valores de primera clase** si se pueden guardar, pasar y devolver como otros valores. Una función **de orden superior** recibe funciones o devuelve una. Filtrar es de orden superior porque recibe la condición que debe aplicar.
### Qué se gana
Si importe es pura, sustituir importe(recibo) por su resultado no cambia lo observable. Esta propiedad se conoce como transparencia referencial. El razonamiento deja de ser válido si cada consulta aumenta un contador visible.
> Para una entrada vacía, el plegado con valor inicial 0 devuelve 0. Una reducción sin valor inicial puede fallar. Especificar la identidad de la suma resuelve un caso que los ejemplos con datos suelen esconder.

## Clausuras, recursión y evaluación diferida
Una **lambda** es una expresión que define una función, a menudo sin darle nombre. Una **clausura** combina una función con acceso al entorno léxico donde fue creada. Puede seguir utilizando esos vínculos después del retorno de la llamada exterior.
### Dos filtros en JavaScript
La expresión const supera = limite => importe => importe > limite crea una función que recibe un límite y devuelve otra función. Con const alto = supera(500) se conserva el límite 500. Con const bajo = supera(100) se obtiene otro entorno.
Al evaluar alto(300) resulta falso y con bajo(300) resulta verdadero. El dato consultado es el mismo. Lo que cambia es el límite disponible para cada función. Una clausura puede capturar una variable cuyo contenido cambie después.
### Resolver un problema con uno menor
Una función **recursiva** se llama a sí misma directa o indirectamente. Para sumar una lista, la suma de la lista vacía vale 0. En los demás casos se suma el primer elemento al resultado de procesar el resto.
Suma de [8, 5] da 8 + suma de [5], después 8 + (5 + suma de []), por último 8 + (5 + 0) = 13. El caso base detiene las llamadas y quitar un elemento en cada paso garantiza el progreso.
### Cuándo hace falta el valor
En la evaluación estricta habitual se evalúan argumentos antes de entrar en la función. En la evaluación perezosa se puede diferir un cálculo hasta exigir su resultado y compartir lo ya calculado, como en Haskell.
> Obtener los tres primeros términos de una secuencia potencialmente infinita puede terminar si se producen bajo demanda. Intentar determinar antes el tamaño total de esa secuencia no termina.

## Consultar por el resultado deseado
El estilo **declarativo** expresa propiedades del resultado y deja decisiones de ejecución al sistema. En el lenguaje de consulta estructurada, SQL, podemos pedir sumas por oficina sin ordenar explícitamente cómo recorrer cada fila.
### Cómo leer una consulta
Supón una tabla cobros. Cada fila contiene oficina, estado e importe en céntimos. En la oficina A están los tres recibos del ejemplo. En B solo hay un cobro de 400.
| Fragmento SQL | Sentido |
| SELECT oficina, SUM(importe) | Se quiere el nombre de la oficina y la suma de las cuantías de cada grupo. |
| FROM cobros | Se usan los registros de esa tabla. |
| WHERE estado = 'cobrado' | Solo pasan las filas cobradas. El de 300 queda fuera antes de formar grupos. |
| GROUP BY oficina | Se forma un grupo por oficina. A suma 1.300 y B suma 400. |
| HAVING SUM(importe) > 500 | Solo se muestran grupos que superen 500. Se devuelve A con 1.300. |
El orden de escritura empieza por SELECT. Para razonar sobre esta consulta hemos filtrado filas, agrupado, calculado y filtrado grupos. El optimizador busca un plan físico equivalente, por ejemplo utilizar un índice en lugar de recorrer todas las filas.
> Si no hay filas de una oficina, ese grupo no aparece. Si se piden todas las oficinas incluso con importe cero, hay que partir del catálogo de oficinas, conservarlas en la unión y tratar los valores ausentes. El requisito modifica la consulta.

## Hechos, reglas y búsqueda en Prolog
La programación **lógica** describe relaciones mediante hechos y reglas. Se formula una consulta y el sistema intenta demostrarla. En Prolog un predicado representa una relación. En los ejemplos, un nombre que empieza por mayúscula es una variable y madrid es un dato concreto.
### Una base mínima de conocimiento
| Texto | Lectura |
| oficina(centro, madrid). | La oficina centro pertenece a Madrid. |
| oficina(norte, madrid). | También norte pertenece a Madrid. |
| oficina(sur, toledo). | La oficina sur pertenece a Toledo. |
| activa(norte). | Consta que norte está activa. |
| disponible(X) :- oficina(X, madrid), activa(X). | Para demostrar que X está disponible se ha de demostrar que pertenece a Madrid y que está activa. La coma exige ambas condiciones. |
### Resolver disponible(X)
La **unificación** intenta compatibilizar términos vinculando variables. Con el primer hecho se obtiene provisionalmente X = centro. Hay que demostrar activa(centro). Como no se encuentra prueba, se deshace esa elección y se busca otra.
Este **retroceso**, o backtracking, conduce a X = norte. El hecho activa(norte) sí está acreditado. Al pedir más alternativas, sur no encaja con madrid y no hay más respuestas.
> El fracaso al demostrar activa(centro) significa que esta base no aporta la prueba buscada. En Prolog importan el orden de las cláusulas y de los objetivos. Una búsqueda que entra en recursión sin fin puede impedir alcanzar una solución posterior.

## Eventos y flujos de información
Una interfaz debe reaccionar al usuario sin saber de antemano cuándo pulsará «Cerrar día». En la programación **dirigida por eventos** se registran manejadores para responder a sucesos. Un bucle de eventos toma trabajo pendiente y lo despacha.
### Ejemplo de principio a fin
Al pulsar se inicia la consulta y se muestra el estado «calculando». Al llegar la respuesta se actualiza el importe. Si se produce un error se ofrece repetir. La función entregada para que se la llame al ocurrir algo se suele llamar callback.
La **inversión de control** se aprecia al comparar una biblioteca con un marco de aplicación. En el primer caso el programa decide cuándo llamar a una biblioteca. En el segundo, el marco controla parte del ciclo de vida y llama al código aportado por el programador.
### De un evento a una secuencia
En programación **reactiva** se expresan dependencias y transformaciones sobre valores o flujos que cambian. Cada nuevo recibo válido puede producir un nuevo total observado por una pantalla. Si los importes son 800 y 500, las actualizaciones acumuladas serán 800 y 1.300.
| Problema | Decisión |
| El emisor entrega 100 avisos por segundo y se procesan 60 | Sin límite ni pérdidas, cada segundo quedan 40 más. Tras 10 segundos habrá 400 pendientes. |
| El consumidor comunica cuántos elementos admite | La contrapresión, o backpressure, permite ajustar la emisión a la capacidad de consumo si el protocolo la respeta. |
> Mostrar solo el último total puede ser válido para una pantalla. Descartar en origen cobros intermedios cambiaría el resultado. Una política de flujo tiene que respetar el significado de los datos.

## Asincronía, concurrencia y paralelismo
**Asincronía** significa que la operación puede entregar su resultado más tarde. **Concurrencia** significa que varias actividades progresan en intervalos solapados. **Paralelismo** implica ejecución simultánea. Un solo hilo puede alternar actividades mientras espera respuestas.
### Dos consultas a oficinas
Se necesitan dos respuestas independientes. Una tarda dos segundos y otra tres, casi todo en espera de red. Si se espera la primera antes de iniciar la segunda, se tardan unos cinco segundos. Si se inician juntas y se esperan ambas, el tiempo ideal se aproxima a tres.
En JavaScript una promesa representa la terminación futura con éxito o fallo. Una función async devuelve una promesa. Con await se suspende la continuación de esa función hasta que se resuelve la espera. El hilo puede atender otras tareas.
> Dos llamadas con await consecutivas, cada una iniciada después de terminar la anterior, siguen sumando esperas. Para solaparlas pueden iniciarse ambas antes de esperar el conjunto con Promise.all.
### Cuándo no basta esperar de otra forma
Si el trabajo consiste en cinco segundos de cálculo continuo dentro del hilo de la interfaz, añadir async al nombre de la función no crea capacidad de cómputo. Hay que repartir el trabajo en pasos o utilizar otros recursos de ejecución.
En Go, go permite iniciar una goroutine, actividad gestionada por el entorno de ejecución. Los canales sirven para transmitir valores y coordinar tareas. Dos tareas que comparten un contador mutable necesitan además garantizar que no se pierden incrementos.

## Cómo llega el texto al procesador
El **código fuente** es la representación escrita por el programador. El procesador ejecuta instrucciones de su arquitectura. Un compilador traduce de un lenguaje a otro. Un intérprete va realizando las operaciones de alguna representación del programa.
### Construir un programa en C
| Etapa habitual | Qué sucede |
| Preprocesamiento | Se expanden macros y se incorporan archivos de cabecera. Una cabecera puede declarar una función cuyo código está en otra unidad. |
| Compilación propiamente dicha | Se analiza y comprueba el programa y se genera código de destino, por ejemplo en lenguaje ensamblador. |
| Ensamblado | Se convierte la notación de instrucciones en código objeto con información para su posterior unión. |
| Enlace | Se combinan módulos objeto y bibliotecas. El enlazador relaciona referencias con definiciones y puede generar un ejecutable. |
Si la declaración de calcular es correcta pero se omite el módulo que la define, puede compilar cada unidad y fallar el enlace por una referencia sin resolver. Si el ejecutable necesita una biblioteca compartida ausente, el fallo puede surgir al cargarlo.
### Dos momentos para traducir
La compilación anticipada, **AOT** por ahead of time, tiene lugar antes de ejecutar. La compilación en tiempo de ejecución, **JIT** por just in time, traduce partes según se necesitan y puede aprovechar información de uso.
> «Compilado» e «interpretado» describen decisiones de implementación que pueden combinarse. Un compilador puede producir instrucciones intermedias y un intérprete ejecutarlas, mientras otro componente compila las partes más utilizadas a código nativo.

## Memoria y duración de los recursos
Cada llamada necesita recordar dónde continuar y qué datos locales utiliza. En un modelo habitual una **pila** de llamadas conserva marcos que se retiran al regresar en orden inverso. En el **montículo**, o heap, caben objetos cuya vida puede superar la llamada que los creó.
Con suma([8, 5]) hay tres llamadas a suma aún activas al llegar a la lista vacía. Se resuelve la última con 0 y se van completando las anteriores con 5 y 13. Una recursión demasiado profunda puede agotar la pila si no se optimiza.
| Modelo | Quién responde de la liberación |
| Manual en C | Al reservar memoria dinámica con malloc hay que prever su liberación con free cuando deja de ser necesaria. Perder la última referencia sin liberarla produce una fuga. |
| Gestión por objetos en C++ | La técnica RAII, adquisición de recursos al inicializar, vincula un recurso a la vida de un objeto. Su destructor lo libera. Un puntero inteligente puede expresar quién posee la memoria. |
| Recolección automática en Java o .NET | Un recolector de basura, GC, puede recuperar memoria de objetos ya inalcanzables. Mantener una referencia innecesaria puede impedir su recuperación. |
| Propiedad en Rust | Las reglas comprobadas por el compilador regulan transferencias de propiedad y préstamos. Un préstamo permite usar el dato sin asumir su propiedad. |
> El recolector no garantiza cerrar un archivo justo al terminar de usarlo. Para recursos externos se emplean mecanismos específicos, como try con recursos en Java o with en Python. La colocación física de datos en pila o montículo puede cambiar con las optimizaciones.

## Java, la máquina virtual y las herramientas
En el recorrido clásico de Java se escribe un archivo .java. El compilador lo traduce a archivos .class con instrucciones intermedias, llamadas bytecode. La máquina virtual de Java, **JVM**, carga y ejecuta esas instrucciones. Puede interpretar y compilar a código nativo durante la ejecución.
| Herramienta | Misión en un ejemplo |
| javac | javac Cierre.java compila el fuente. Puede producir varios archivos .class si se definen varias clases. |
| java | java Cierre inicia la ejecución de la clase con su punto de entrada, suponiendo que puede localizarla. |
| jar | Agrupa clases y recursos en un archivo Java Archive. Empaquetar no sustituye la compilación. |
| javadoc | Genera documentación a partir del programa y de comentarios preparados para ello. |
### Dónde termina el lenguaje
El kit de desarrollo de Java, **JDK**, proporciona herramientas de desarrollo y ejecución. El término **JRE** se refiere al entorno de ejecución de Java, que incluye la máquina virtual y bibliotecas. La distribución concreta de estos componentes ha cambiado con las versiones.
La misma JVM puede ejecutar clases generadas desde otros lenguajes, como Kotlin o Scala. La portabilidad depende también de la versión del formato, las bibliotecas y las dependencias nativas disponibles.
> Si se pide el compilador de línea de órdenes, la respuesta es javac. El lanzador java de versiones modernas también admite ejecutar directamente un archivo fuente en determinados modos. Esa facilidad no cambia el nombre de la herramienta de compilación.

## .NET y la convivencia de varios lenguajes
C# admite clases, funciones anónimas y tipos genéricos, entre otros mecanismos. F# favorece un estilo funcional con inferencia y ajuste de patrones. Ambos pueden utilizar la plataforma .NET y compartir componentes.
| Sigla | Responsabilidad |
| CLI | Common Language Infrastructure. Infraestructura común de lenguajes definida por la norma ECMA-335. Establece un modelo para ejecutar componentes de distintos lenguajes. |
| CTS | Common Type System. Sistema común de tipos. Fija cómo se declaran, representan y utilizan los tipos en ese entorno. |
| CLS | Common Language Specification. Conjunto de reglas que favorece la interoperabilidad. Afecta especialmente a las características que se exponen a otros lenguajes. |
| CIL | Common Intermediate Language. Instrucciones intermedias que puede generar un compilador junto con metadatos sobre el componente. |
| CLR | Common Language Runtime. Entorno de ejecución de Microsoft. Proporciona servicios como ejecución administrada y recolección de memoria. |
### Seguir un componente
Una biblioteca escrita en C# publica una operación que otra aplicación quiere utilizar desde F#. El compilador puede producir un ensamblado con CIL y metadatos. El entorno de ejecución puede traducir los métodos a código nativo al necesitarlos. La plataforma admite también compilación anticipada.
> Para escoger entre siglas, distingue infraestructura normalizada, reglas para exponer componentes y motor de ejecución. Si se pregunta por obtener y gestionar paquetes de .NET, la herramienta que debes reconocer es NuGet.

## Python, PHP y el entorno web
Un **módulo** agrupa definiciones que se pueden importar. Una **biblioteca** ofrece operaciones reutilizables. Un **paquete** agrupa código de acuerdo con las reglas de su ecosistema. Instalarlo y cargarlo durante la ejecución son pasos diferentes.
### Un módulo cuyo nombre llega al ejecutar
Una aplicación Python admite dos módulos instalados y de confianza para generar informes. Al elegir la salida se obtiene el nombre del módulo apropiado. La biblioteca importlib permite importarlo por nombre con importlib.import_module(nombre). Se obtiene el módulo y se puede llamar a su operación de informe.
Para una ruta de fuente sin nombre importable se puede usar un cargador como SourceFileLoader de importlib.machinery. Leer el texto solo obtiene caracteres. Compilar el texto por sí solo tampoco importa el módulo ni deja sus funciones listas en el espacio de nombres de la aplicación.
### Dónde se ejecuta cada parte
| Tecnología | Rasgo que la distingue |
| Python | En CPython es habitual compilar a bytecode e interpretarlo. El lenguaje permite procedimientos, clases y funciones de orden superior. |
| PHP, preprocesador de hipertexto | Muy utilizado para generar respuestas en el servidor. Admite declaraciones de tipos y reglas de coerción. El modo estricto afecta al tratamiento de tipos escalares en las llamadas a las que se aplica. |
| JavaScript | Se ejecuta en navegadores y también en servidores. Combina objetos basados en prototipos, funciones y programación por eventos. |
| TypeScript | Añade comprobaciones estáticas al trabajo con JavaScript. Al emitir JavaScript se eliminan las anotaciones de tipos. Validar datos externos sigue siendo una operación necesaria. |
> Traducir de un lenguaje fuente a otro de nivel parecido suele llamarse transpilación. Es lo que sucede al producir JavaScript desde TypeScript. No se crea por ello una validación automática para cada respuesta recibida por red.

## Reconocer un paradigma en un caso real
La misma aplicación puede combinar varios estilos. Para clasificar un fragmento fíjate en cómo representa el problema y qué decisiones delega. El nombre del fichero o el lenguaje instalado en el servidor rara vez bastan.
| Parte de la solución | Indicio y conclusión |
| Cada cobro válido aumenta una variable total dentro de un bucle | Se describe el cambio de estado paso a paso. Estilo imperativo estructurado. |
| Se entrega al cierre un notificador que sabe enviar el justificante | Hay colaboración entre objetos con un contrato. Si el receptor decide la implementación, hay polimorfismo por subtipos. |
| Se pasa una condición a filtrar y luego se pliegan los importes | Se componen funciones de orden superior. Estilo funcional, que puede escribirse también en Python. |
| Se piden las sumas por oficina y se deja el plan a la base de datos | Consulta declarativa. El motor escoge un procedimiento compatible. |
| Al recibir un nuevo total se actualiza la pantalla suscrita | La dependencia se expresa sobre una secuencia cambiante. Estilo reactivo. |
### Una pregunta que exige cuidado
Para identificar productos basados en PHP, contrasta la plataforma del producto, no su condición de software abierto. WordPress y Drupal utilizan PHP. Jenkins se ejecuta sobre Java. El servidor de Odoo 13 requiere Python.
> El ítem 15 del cuestionario GSI-L de 2022 pide una exclusión y reúne Jenkins y Odoo 13 entre las opciones. Hay dos motivos técnicos para excluir productos. Conviene aprender las asociaciones y evitar memorizar la pregunta como si tuviera una única solución técnica.

## Ponte a prueba
**1.** Una variable local de Java se declara con var a partir de un literal entero. ¿Por qué se rechaza asignarle después una cadena? A. Es una constante. B. El tipo se infirió estáticamente. C. La variable carece de tipo. D. Toda conversión está prohibida.
**2.** Una función recibe por valor una referencia a una lista, añade 8 y luego reasigna su parámetro a otra lista vacía. ¿Qué ve quien conservó la primera? A. Lista vacía. B. Referencia nula. C. La primera lista con el 8 añadido. D. Error de compilación en todo lenguaje.
**3.** Una comparación con patrones deja sin tratar una variante de una enumeración de Rust y no hay comodín. ¿Qué falla? A. Exhaustividad. B. Herencia múltiple. C. Enlace dinámico. D. Recolección.
**4.** Un método Java de instancia sobrescrito se invoca a través de una interfaz. ¿Qué elige la implementación? A. El tipo de retorno. B. El nombre del parámetro. C. El empaquetador. D. El tipo real del receptor.
### Corrección razonada
**1 · B.** Inferir evita escribir el tipo. El valor puede cambiar por otro compatible. Una constante impondría otra restricción.
**2 · C.** La copia de la referencia permite modificar la primera lista. Al reasignar el parámetro solo cambia la copia local.
**3 · A.** La selección debe cubrir las alternativas posibles. No se han definido clases derivadas ni se ha llegado a ejecutar el programa.
**4 · D.** La firma ya está seleccionada. El despacho dinámico busca el comportamiento del receptor. Sobrecargar habría exigido elegir entre firmas.

## Repaso
### Cuatro decisiones independientes
| Pregunta | Recuerda |
| ¿Cuándo se comprueba? | Estático antes de ejecutar, dinámico según los valores en ejecución. Java con var infiere un tipo estático. Python permite volver a ligar un nombre a otro tipo. |
| ¿Qué conversiones se admiten? | Depende de la operación. "8" + 2 produce "82" en Java y JavaScript. En Python da error. Escribir int("8") + 2 da 10. |
| ¿Qué hace compatibles dos tipos? | Nominal, cuenta la relación declarada. Estructural, cuentan miembros compatibles como en TypeScript. Duck typing, se usa la operación disponible en ejecución. |
| ¿Qué estados se representan? | Producto reúne campos. Suma elige una variante. Tres oficinas y dos turnos dan seis pares. Una causa entre tres o un éxito sin datos dan cuatro alternativas. |
### Dónde cambia el dato
**Valor.** Se copia. En Java también se copia la referencia. Mutar la lista se observa desde fuera. Sustituir el parámetro no sustituye la variable original. En C# ref permite reasignar la variable entregada y out exige asignarla al retornar normalmente.
**Identidad.** En Python dos listas distintas pueden ser iguales con ==. La prueba is pregunta si son el mismo objeto. Una copia superficial puede compartir objetos interiores.
**Alcance y vida.** El ámbito decide dónde se puede nombrar. La duración indica cuánto existe. Una clausura conserva acceso al entorno léxico de su creación.
> Caso de ausencia. Encontrar cero, no encontrar un recibo y no poder consultar son resultados diferentes. Rust usa Option para presencia y Result para éxito o fallo. match debe cubrir los casos posibles.

## Cómo distinguir los paradigmas
| Si ves… | Piensa en… |
| Contador que cambia con cada instrucción | Imperativo. Secuencia, selección y repetición caracterizan el control estructurado. Dividir en procedimientos aporta organización. |
| Operación con distintas implementaciones según el receptor | Polimorfismo por subtipos. Sobrescritura de método de instancia y selección dinámica en Java. Sobrecarga elige entre firmas. Los genéricos parametrizan por tipo. |
| Un objeto que encarga un envío a otro | Composición. Herencia expresa especialización. Encapsular reúne estado y operaciones y permite limitar el acceso. |
| Una condición entregada a una función | Orden superior. Filtrar selecciona, map transforma y fold acumula. Función pura, mismos argumentos y resultado sin efectos externos. |
| Condiciones del resultado sin ordenar el recorrido | Declarativo. SQL filtra filas con WHERE y grupos con HAVING. En Prolog, hechos y reglas, unificación y retroceso. |
| Un cambio que dispara una respuesta | Eventos. Si se propagan dependencias sobre flujos, reactivo. Contrapresión para ajustar la emisión a la capacidad de consumo. |
### Dos cuentas rápidas
Cobros 8, 3 y 5 con el central anulado. Filtrar deja 8 y 5. Plegar con suma desde cero da 13. Si no queda ninguno, el acumulador inicial conserva 0.
Dos consultas independientes de 2 y 3 segundos. Esperar una antes de iniciar la otra suma 5. Solapar las esperas permite aproximarse a 3. Asincronía difiere la respuesta, concurrencia solapa avances y paralelismo ejecuta simultáneamente.
> Recursión exige caso base y progreso. La evaluación perezosa permite obtener un prefijo finito de una secuencia potencialmente infinita.

## Herramientas, ejecución y memoria
### De la fuente al resultado
En C, preprocesar, compilar, ensamblar y enlazar. Declaración visible y definición ausente pueden dar error de enlace. El compilador traduce y el intérprete ejecuta una representación. Compilación anticipada (AOT) antes de ejecutar, compilación al vuelo (JIT) durante la ejecución.
| Entorno | Asociación de examen |
| Java | javac compila a .class, java lanza, jar empaqueta y javadoc documenta. La máquina virtual (JVM) ejecuta bytecode. El kit de desarrollo (JDK) contiene las herramientas. |
| .NET | CLI, infraestructura normalizada. CTS, tipos comunes. CLS, reglas de interoperabilidad. CIL, instrucciones intermedias. CLR, entorno de ejecución. NuGet gestiona paquetes. C# y F# son lenguajes. |
| Python | importlib.import_module importa por nombre. Leer o compilar un texto no equivale por sí solo a cargar un módulo. |
| Web | WordPress y Drupal usan PHP. Jenkins usa Java y el servidor de Odoo 13, Python. JavaScript usa prototipos. TypeScript añade comprobaciones estáticas y emite JavaScript. |
### Qué pasa al terminar
La pila conserva marcos de llamadas. El montículo admite objetos que sobreviven al retorno. C permite gestión manual. En C++ el destructor puede liberar recursos asociados. Rust comprueba propiedad y préstamos. Java y .NET recuperan memoria inalcanzable mediante recolección automática.
> Liberar memoria y cerrar un recurso externo son obligaciones distintas. Conservar referencias innecesarias puede retener objetos incluso con recolección automática.

## Fuentes
[Programa · IX.4](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24839)
[INAP · 15, 59 y 60](https://www.inap.es/documents/59312/2194953/Cuestionario_GSI-L_INAP.pdf/c7f32350-c713-c77a-e5c0-4e5cdda130e5)
[Python · Datos](https://docs.python.org/3/reference/datamodel.html)
[Tipos](https://docs.python.org/3/library/typing.html)
[Funciones](https://docs.python.org/3/howto/functional.html)
[Importación](https://docs.python.org/3/library/importlib.html)
[Rust · Patrones](https://doc.rust-lang.org/book/ch06-02-match.html)
[Resultado](https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html)
[Propiedad](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html)
[Java · Argumentos](https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html)
[Polimorfismo](https://docs.oracle.com/javase/tutorial/java/IandI/polymorphism.html)
[Expresiones](https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html)
[javac](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html)
[java](https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html)
[C#](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/method-parameters)
[ECMA-335](https://ecma-international.org/publications-and-standards/standards/ecma-335/)
[CLS](https://learn.microsoft.com/en-us/dotnet/standard/language-independence)
[.NET](https://learn.microsoft.com/en-us/dotnet/standard/managed-execution-process)
[NuGet](https://learn.microsoft.com/en-us/nuget/what-is-nuget)
[JS · Clausuras](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)
[Prototipos](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain)
[TypeScript](https://www.typescriptlang.org/docs/handbook/type-compatibility.html)
[PHP](https://www.php.net/manual/en/language.types.declarations.php)
[WordPress](https://wordpress.org/about/requirements/)
[Drupal](https://www.drupal.org/docs/getting-started/system-requirements/php-requirements)
[Jenkins](https://www.jenkins.io/doc/book/platform-information/support-policy-java/)
[Odoo 13](https://www.odoo.com/documentation/13.0/administration/install/install.html)
[Haskell](https://www.haskell.org/onlinereport/haskell2010/haskellch4.html)
[Go](https://go.dev/tour/methods/10)
[Prolog](https://www.swi-prolog.org/pldoc/man?section=glossary)
[SQL](https://www.postgresql.org/docs/current/tutorial-agg.html)
[GCC](https://gcc.gnu.org/onlinedocs/gcc/Overall-Options.html)
[C++](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)
[Flujos](https://www.reactive-streams.org/)

