# II.9 · Lenguajes de marcas y de script

## Una agenda que puedan leer personas y programas
Un centro cultural publica dos talleres. Quiere mostrar una agenda accesible, enviar los mismos datos a otras entidades y ofrecer un botón que cuente los talleres con plazas. Se podría escribir «Grabado, 2 plazas. Teatro, completo» en un párrafo. Un lector lo entiende. Para un programa, adivinar dónde acaba el título y qué significa «completo» requiere reglas adicionales.
Un **lenguaje de marcas** permite señalar la estructura y, según el vocabulario, el significado de partes del contenido. Una marca puede identificar un título, un enlace o un número de plazas. Un **script** es un programa que ejecuta instrucciones dentro de un entorno, por ejemplo el navegador o un intérprete en el servidor.
### Mapa del tema
| Trabajo de la agenda | Qué aprenderás a decidir |
| Identificar elementos | Qué es una marca, cómo se anidan elementos y cómo se relacionan los lenguajes de marcas generales y los vocabularios concretos. |
| Publicar la web | Qué estructura entiende el navegador, cómo enlazar, crear formularios accesibles y separar el estilo del contenido. |
| Intercambiar datos | Cómo escribir documentos estructurados, identificar nombres y comprobar tanto la sintaxis como la conformidad con un esquema. |
| Explotar los datos | Cómo seleccionar, enlazar, consultar y transformar fragmentos, y cuándo procesar un árbol o una secuencia de eventos. |
| Automatizar | Qué ejecuta un script, qué aporta el entorno y cómo comprobar el resultado con ejemplos de JavaScript y Python. |
> Mantén separadas tres preguntas. ¿El documento se puede leer con esas reglas? ¿Tiene la estructura y los tipos acordados? ¿Sus datos reflejan la realidad del centro?

## Texto, etiquetas, elementos y atributos
Observa este fragmento de un vocabulario inventado para la agenda.
**<taller id="t1"><titulo>Grabado</titulo><plazas>2</plazas></taller>**
Una **etiqueta de apertura** inicia un elemento y una **etiqueta de cierre** lo termina. El elemento taller comprende ambas marcas y su contenido. El atributo id aporta información asociada a la apertura. El valor "t1" identifica el taller en el convenio de la agenda.
### Reconstruir el árbol
| Parte | Relación o contenido |
| taller | Es el elemento exterior de este fragmento. Contiene dos elementos hijos. |
| titulo y plazas | Son hijos de taller y hermanos entre sí. Su orden puede formar parte del contrato. |
| Grabado y 2 | Son texto. El carácter 2 podrá interpretarse como número si el esquema o el programa lo establece. |
| id | Es un atributo de taller. No es un elemento hijo. Para seleccionarlo habrá que pedir un atributo. |
### Dónde guardar los datos
Un atributo sirve para un valor breve como un identificador. Un elemento permite introducir estructura propia, repetirse o incluir texto intercalado con marcas. Una descripción con una palabra destacada se expresa cómodamente como contenido mixto, por ejemplo <nota>Trae <aviso>guantes</aviso> limpios.</nota>.
Se podría acordar otro diseño con plazas como atributo. Una aplicación que espera un elemento plazas tendría que adaptarse. La sintaxis por sí sola no determina la mejor decisión.
> Marcar el texto como título comunica una función. Aumentar el tamaño de letra solo cambia el aspecto. Un lector automático necesita reconocer primero qué representa cada parte.

## SGML y el origen de la familia
Un lenguaje de marcado concreto fija qué marcas existen y cómo se combinan. Un **metalenguaje** permite definir lenguajes. SGML, Standard Generalized Markup Language o lenguaje de marcado generalizado estándar, se normalizó en ISO 8879. Permite especificar vocabularios de documentos y su estructura.
### Cómo se distingue una definición de un ejemplo
Una declaración de tipo de documento puede remitir a una **DTD**, Document Type Definition o definición de tipo de documento. En ella se puede indicar que agenda contiene talleres, que cada taller requiere título y plazas y que tiene un atributo identificador. El catálogo del martes es una instancia concreta que se puede comprobar con esas reglas.
| Nombre | Relación histórica y actual |
| HTML | HyperText Markup Language, lenguaje de marcado de hipertexto. HTML 4.01 se definió como aplicación de SGML. El HTML actual define su propia sintaxis y algoritmo de análisis. |
| XML | Extensible Markup Language, lenguaje de marcado extensible. Se diseñó como un subconjunto simplificado de SGML para definir documentos y datos con reglas comunes. |
| XHTML | Extensible HyperText Markup Language. XHTML 1.0 reformuló HTML 4 siguiendo las reglas de XML. Permite usar el vocabulario de la web con sintaxis XML. |
### La pregunta que suele inducir a error
¿Tenemos que consultar una DTD histórica para analizar una página HTML moderna? El estándar vivo de HTML especifica cómo convertir su sintaxis en un árbol, incluso cómo tratar muchos errores. La declaración breve <!doctype html> conserva una función para elegir el modo de interpretación.
> Antes de elegir una respuesta sobre SGML, identifica la versión de HTML. Una afirmación histórica acerca de HTML 4.01 no se puede trasladar automáticamente al análisis del HTML actual.

## HTML · leer una página mínima
El **hipertexto** permite pasar de un documento o fragmento a otro mediante enlaces. HTML proporciona al navegador un vocabulario conocido. En este ejemplo usamos la sintaxis que se procesa como text/html, el tipo de contenido habitual de una página web.
<!doctype html>
<html lang="es">
<head><meta charset="utf-8"><title>Agenda del centro</title></head>
<body>
<main><h1>Talleres</h1><p>Consulta las plazas.</p></main>
</body>
</html>
### Qué aporta cada línea
| Marca | Función |
| doctype | Declaración inicial que en este caso conduce al modo de estándares del navegador. No es un elemento ni la raíz del árbol. |
| html | Elemento raíz. lang declara la lengua del contenido, útil para procesarlo y pronunciarlo. |
| head | Metadatos. meta indica aquí la codificación de caracteres UTF-8. title da nombre al documento y suele verse en la pestaña. |
| body | Contenido del documento. main delimita el contenido principal. h1 identifica un encabezado de primer nivel y p un párrafo. |
**UTF-8** es una codificación de Unicode, el repertorio con el que representamos letras y otros símbolos. Declararla no convierte por arte de magia un archivo guardado con otra codificación. Los bytes reales y la interpretación deben coincidir.
> title y h1 pueden contener el mismo texto y tener funciones diferentes. El primero identifica el documento, el segundo encabeza contenido dentro de la página.

## Elegir una marca por su significado
### La agenda desde una tecnología de apoyo
Una persona puede recorrer los encabezados, saltar al contenido principal o consultar la lista de enlaces sin leer antes todos los párrafos. Las relaciones estructurales deben poder deducirse del documento aunque se quite la presentación visual.
| Elemento | Uso adecuado |
| header y footer | Introducción y pie de la página o de una sección. header es distinto de head, que contiene metadatos. |
| nav y main | Agrupación principal de navegación y contenido dominante de la página. |
| article | Unidad con sentido propio que se podría distribuir de manera independiente, como una ficha completa de taller. |
| section | Sección temática identificable, habitualmente con encabezado. Para agrupar solo con fines de estilo pueden bastar div o span. |
| aside | Contenido relacionado de forma tangencial, por ejemplo una nota sobre otras actividades. |
| strong y em | Importancia y énfasis, respectivamente. Que se vean en negrita o cursiva es una decisión de presentación. |
### Datos que se comparan
Para los talleres ordenados por fecha puede usarse una lista ordenada, ol, con elementos li. Una lista sin orden significativo usa ul. Si el lector necesita cruzar taller, fecha y plazas, conviene una tabla de datos.
En una tabla, caption da un título, tr contiene una fila, th marca una cabecera y td una celda de datos. En el caso sencillo, scope="col" asocia una cabecera a su columna.
> Para ir a la ficha utiliza un enlace. Para calcular el total de plazas al pulsar, un botón. Ambos se pueden presentar visualmente de manera similar y conservar comportamientos de teclado y significados diferentes.

## Enlaces, imágenes y rutas
Un identificador uniforme de recurso, **URI**, identifica un recurso. Una dirección web expresada como localizador uniforme, **URL**, permite situarlo. Una referencia relativa necesita una dirección base para resolverse.
Supongamos que la base es https://centro.example/agenda/mes.html y que no existe un elemento base que indique otra. El atributo href de un enlace contiene la referencia.
| Referencia | Resultado en el ejemplo |
| taller.html | Conserva el directorio. La ruta resultante es /agenda/taller.html. |
| ../inicio.html | Sube un directorio. Se obtiene /inicio.html. |
| /ayuda | Comienza en la raíz del mismo origen. Se obtiene https://centro.example/ayuda. |
| #teatro | Señala un fragmento del documento actual. Un elemento con id="teatro" permite localizar la ficha. |
| ?mes=4 | Sustituye la consulta de la dirección base y conserva la ruta /agenda/mes.html. |
### Dos formas de referirse a otro recurso
<a href="taller.html">Ficha de Grabado</a> ofrece un enlace activable. <img src="grabado.jpg" alt="Rodillo y plancha de grabado"> incorpora una imagen y proporciona una alternativa de texto.
Si la imagen solo adorna un título y no aporta otra información, se usa alt="" para que pueda ignorarse. Si una imagen es el único contenido de un enlace, la alternativa debe comunicar el propósito del enlace.
> En una navegación web ordinaria, el fragmento situado tras # lo procesa el cliente. La parte de consulta tras ? sí forma parte de la dirección de la petición que recibe el servidor.

## Formularios · qué dato se envía
El portal tiene un buscador de talleres. Cada control necesita una función clara. Lee las tres apariciones de texto parecidas en el ejemplo.
<form action="/buscar" method="get">
<label for="entrada">Taller</label>
<input id="entrada" name="q" required>
<button type="submit">Buscar</button>
</form>
### Resolver el envío
**1.** El atributo for del rótulo coincide con id del control. Al activar el rótulo se identifica el campo correspondiente. El texto «Taller» sigue dando contexto después de escribir.
**2.** La persona escribe Teatro. El par que aporta el control es **q=Teatro**. name determina el nombre del dato. id permite identificar el elemento en el documento. Si se quita name, este campo de texto deja de aportar el par al envío ordinario.
**3.** Con el método GET, la ruta de destino incluye la consulta /buscar?q=Teatro. Con POST, los datos de formulario se suelen transportar en el cuerpo de la petición. El método no cifra por sí mismo la comunicación.
### Excepciones que se preguntan
Un control deshabilitado con disabled queda fuera del envío normal. Un campo de texto de solo lectura con readonly puede enviarse. Una casilla de verificación sin marcar normalmente no aporta ningún par. El atributo required declara una restricción que el navegador puede comprobar.
> La validación en el navegador mejora la interacción. El servidor debe validar de nuevo antes de modificar datos. Un botón que solo calcula un total dentro del formulario puede declarar type="button" para evitar un envío accidental.

## HTML, XHTML y la recuperación de errores
El **analizador** o parser convierte una secuencia de caracteres en una estructura. El tipo de contenido influye en el analizador que el navegador usa. Dos archivos de aspecto parecido pueden producir resultados distintos al procesarse como text/html y como application/xhtml+xml.
| Caso | Sintaxis HTML | Sintaxis XML de XHTML |
| Mayúsculas | El analizador HTML no distingue entre mayúsculas y minúsculas latinas básicas en los nombres de estas etiquetas. | XML distingue mayúsculas y minúsculas. Los nombres del vocabulario XHTML se escriben como están definidos. |
| Elemento vacío | br e img son elementos vacíos y no llevan etiqueta final. | Deben cerrarse, por ejemplo <br />. |
| Atributo | Un atributo booleano como disabled actúa al estar presente. Ciertos valores pueden escribirse sin comillas. | Se escribe un valor entre comillas, por ejemplo disabled="disabled". |
| Error | El algoritmo puede reconstruir un árbol a partir de texto incorrecto. | Un error fatal de buena formación impide continuar el procesamiento normal como XML. |
### Dos trampas
En HTML, disabled="false" sigue dejando el control deshabilitado. Para habilitar ese control se quita el atributo. En HTML ordinario, la barra de <div/> no cierra un elemento div. En XML sí representa un elemento vacío.
La raíz de un documento XHTML suele declarar el espacio de nombres http://www.w3.org/1999/xhtml mediante xmlns. Ese identificador permite distinguir el vocabulario.
> Que el navegador muestre contenido no prueba la conformidad del documento. En HTML algunas omisiones están permitidas y otras se recuperan como errores. En XML se exige anidamiento correcto.

## Estilos, árbol del documento y comportamiento
Las hojas de estilo en cascada, **CSS** por Cascading Style Sheets, describen la presentación. Un selector determina qué elementos reciben las declaraciones de una regla. Por ejemplo, .disponible selecciona la clase disponible y #agenda un elemento con ese identificador.
### Resolver una competencia de reglas
Sobre <p id="aviso" class="dato">Dos plazas</p> se aplican reglas para p, .dato y #aviso. Cada una propone un color distinto. Suponemos el mismo origen, importancia, capa de cascada y ámbito, sin estilos en el atributo style.
| Selector | Especificidad en este caso |
| p | 0, 0, 1. Un selector de tipo. |
| .dato | 0, 1, 0. Una clase. |
| #aviso | 1, 0, 0. Un identificador. |
Gana #aviso. Se comparan las posiciones de izquierda a derecha. Con igual especificidad y las demás condiciones empatadas puede decidir el orden de aparición. La herencia de ciertas propiedades desde el elemento padre es un mecanismo diferente.
### Qué modifica JavaScript
El **modelo de objetos del documento**, DOM por Document Object Model, representa la página como nodos y ofrece operaciones para consultarlos y modificarlos. Un script puede cambiar el texto de un párrafo o añadir una clase. CSS interpreta la clase y aplica el aspecto correspondiente.
> Si solo cambiamos el color de un taller agotado, algunos lectores pueden no percibir la diferencia. Conviene conservar también una palabra como «completo». El texto aporta la información y el color la refuerza.

## XML · escribir el documento de intercambio
El centro acuerda un vocabulario con otras entidades. XML proporciona reglas para escribir los documentos. Las palabras agenda, taller, titulo y plazas pertenecen a nuestro acuerdo. A diferencia del navegador ante un encabezado HTML, un programa genérico de XML no deduce por el nombre cómo debe mostrarse un taller.
<?xml version="1.0" encoding="UTF-8"?>
<agenda>
<taller id="t1"><titulo>Grabado</titulo><plazas>2</plazas></taller>
<taller id="t2"><titulo>Teatro</titulo><plazas>0</plazas></taller>
</agenda>
### Comprobación de buena formación
**Una raíz.** El único elemento exterior es agenda. Los dos talleres están dentro. La declaración XML inicial, opcional en este ejemplo con codificación UTF-8, no cuenta como elemento.
**Anidamiento y cierre.** Cada elemento termina antes de cerrar su padre. El nombre del cierre coincide exactamente, incluidas las mayúsculas. Un elemento vacío se puede escribir como <nota/> o <nota></nota>.
**Atributos.** Los valores llevan comillas simples o dobles y no se repite el mismo atributo en una apertura. En el ejemplo se puede repetir el nombre id en talleres distintos.
**Contenido.** El texto no puede introducir un signo menor que o un ampersand literal sin el tratamiento apropiado, pues tienen significado en la sintaxis.
> Cambiar 2 por dos deja un documento bien formado. La buena formación solo prueba las reglas sintácticas de XML. Aún no se ha exigido que el número de plazas se pueda interpretar como entero.

## Caracteres especiales y espacios de nombres
En contenido de texto XML, &lt; permite representar el signo menor que y &amp; el carácter &. También están predefinidas &gt;, &quot; y &apos; para mayor que y los dos tipos de comilla. En un atributo delimitado por comillas dobles puede escribirse &quot; para incluirlas como dato.
El fragmento <titulo>Arte &amp; oficio</titulo> produce como texto «Arte & oficio». En una sección **CDATA** como <![CDATA[2 < 3]]> se puede incluir texto que de otro modo parecería marcado. La secuencia de cierre ]]> no puede aparecer dentro de la sección.
### Dos vocabularios llaman «titulo» a cosas distintas
<agenda xmlns="urn:centro" xmlns:p="urn:persona">
<titulo>Programación</titulo>
<p:titulo idioma="es">Doctora</p:titulo>
</agenda>
La declaración xmlns fija el espacio de nombres por defecto de los elementos sin prefijo. xmlns:p asigna p al identificador urn:persona. El nombre expandido combina identificador de espacio y nombre local.
| Nombre | Cómo se interpreta |
| titulo | Elemento titulo del espacio urn:centro. |
| p:titulo | Elemento titulo del espacio urn:persona. Otro prefijo asociado al mismo identificador tendría el mismo significado. |
| idioma | Atributo sin prefijo. El espacio por defecto de los elementos no se aplica a este atributo. |
> Un identificador de espacio de nombres sirve para identificar el vocabulario. No obliga al analizador a descargar un esquema. Un documento puede usar espacios de nombres y carecer de reglas de validación suministradas.

## Buena formación, validez y reglas de negocio
Una comprobación sintáctica permite construir el árbol. Para validar necesitamos indicar las reglas que se usan. En la especificación de XML 1.0, la validez se formula respecto de una definición de tipo de documento. En la práctica también hablamos de validación frente a un esquema XML específico.
### El contrato de la agenda
Exigimos al menos un taller, un identificador por taller, un título seguido del número de plazas y un número entero de plazas mayor o igual que cero. Aparte, el centro exige que la suma de las plazas ofertadas no rebase el aforo que consta en otro sistema.
| Cambio | Primera comprobación que lo detecta |
| Escribir <titulo>Teatro</Titulo> | Buena formación. No coincide el nombre de cierre. |
| Intercambiar el orden de titulo y plazas | La sintaxis sigue siendo correcta. Falla una regla que exija esa secuencia. |
| Escribir <plazas>dos</plazas> | El texto es legal en XML. Falla el tipo entero del esquema. |
| Indicar 80 plazas cuando se autorizaron 30 | Puede pasar el esquema. La comprobación de negocio debe consultar el aforo aplicable. |
### Cómo responder a un test
Si solo sabemos que se respeta la sintaxis y no se aporta un XML Schema, podemos afirmar que el documento está bien formado. No podemos inferir que se haya validado. La ausencia de ese esquema tampoco excluye que exista una DTD o que el validador reciba reglas externas.
> Una buena respuesta identifica exactamente qué prueba se ha realizado. No conviertas «sin esquema adjunto» en «inválido» ni «se ha podido abrir» en «cumple el contrato».

## DTD · declarar las reglas del vocabulario
He aquí una DTD externa para la agenda. Podría guardarse por separado y emplearse para comprobar el documento de los talleres. Una DTD también puede formar parte del propio documento mediante una declaración de tipo con subconjunto interno.
<!ELEMENT agenda (taller+)>
<!ELEMENT taller (titulo, plazas)>
<!ATTLIST taller id ID #REQUIRED>
<!ELEMENT titulo (#PCDATA)>
<!ELEMENT plazas (#PCDATA)>
### Interpretación línea a línea
**ELEMENT** declara elementos. Agenda contiene uno o más talleres. Cada taller contiene primero un titulo y después plazas. La coma fija una secuencia. La barra vertical expresa alternativa. Los paréntesis agrupan las condiciones.
**ATTLIST** declara atributos. El atributo id es obligatorio por #REQUIRED. El tipo ID exige identificadores con una forma apropiada y únicos en el documento. Un atributo de tipo IDREF puede hacer referencia a un ID existente.
**#PCDATA** representa datos de caracteres analizados. Aquí permite texto sin elementos hijos. Describe como texto tanto 2 como dos. La DTD utilizada no comprueba que las plazas sean un entero.
| Indicador | Número de apariciones permitido |
| Sin indicador | Exactamente una. |
| ? | Cero o una. |
| * | Cero o más. |
| + | Una o más. |
> <agenda/> está bien formado pero falla esta DTD. Sustituir + por * permitiría una agenda sin talleres. Duplicar el ID t1 en dos talleres distintos sigue permitiendo leer el XML, pero incumple la regla de unicidad de la DTD.

## XML Schema · añadir restricciones de tipo
**XSD** designa el lenguaje XML Schema Definition. Sus esquemas se escriben en XML. El prefijo xs suele vincularse a http://www.w3.org/2001/XMLSchema. Aporta tipos predefinidos, restricciones de valores, mecanismos de composición y tratamiento de espacios de nombres.
### Cómo leer el contenido de un taller
Este fragmento pertenece al interior de una declaración de tipo complejo. El esquema completo declara además la raíz agenda y las repeticiones de taller.
<xs:sequence>
<xs:element name="titulo" type="xs:string"/>
<xs:element name="plazas" type="xs:nonNegativeInteger"/>
</xs:sequence>
<xs:attribute name="id" type="xs:ID" use="required"/>
La secuencia impone orden. El título admite una cadena y plazas un entero no negativo. El cero es válido. Con positiveInteger el cero dejaría de serlo. El atributo es obligatorio.
### Tres distinciones útiles
Un **tipo simple** describe valores sin elementos hijos ni atributos propios. Un **tipo complejo** permite describir una estructura con elementos o atributos. Un elemento de contenido de texto con un atributo también puede requerir un tipo complejo de contenido simple.
**sequence** exige el orden indicado. **choice** permite elegir entre alternativas. **all** permite miembros en distintos órdenes con restricciones específicas de composición.
**minOccurs** y **maxOccurs** valen uno por defecto en las partículas habituales. Para taller, mínimo 1 y máximo unbounded equivalen a una o más apariciones. Para un atributo se usa use.
> Un esquema puede restringir un entero con límites o una cadena con patrones y enumeraciones. Para decidir si una plaza sigue disponible hay que consultar además el estado actual.

## Laboratorio · predecir antes de validar
Se aplican la DTD y el esquema XSD a copias independientes del documento. La práctica reproducible está en II9.py, junto al tema. En cada fila se vuelve al original con dos talleres, identificadores t1 y t2 y valores 2 y 0. Solo se realiza el cambio indicado.
| Cambio | Analizador XML y DTD | Resultado con XSD |
| Ninguno | Bien formado. Cumple la DTD. | Válido. Cero es un entero no negativo. |
| 2 pasa a dos | Se lee. Cumple la regla de texto de la DTD. | Falla el tipo numérico. |
| 2 se cambia por -1 | Se lee. El signo y el dígito son texto admitido. | Falla el límite inferior. |
| t2 cambia a t1 | Se lee, pero la DTD detecta el identificador repetido. | El tipo ID también impone unicidad. |
| Un taller lleva primero plazas y después titulo | Se lee, pero la DTD exige el otro orden. | Falla la secuencia del esquema. |
| Se omite el cierre de un taller | Falla el análisis de XML. | No hay un documento bien formado que validar. |
### La regla que aún falta
Si se deja un título vacío con <titulo/>, el esquema de ejemplo lo acepta porque una cadena puede estar vacía. Exigir que exista el elemento y exigir que contenga un nombre informativo son condiciones diferentes. Para la segunda se puede restringir el tipo y definir cómo tratar los espacios en blanco.
> Si falla el analizador, corrige primero la sintaxis. Si se lee pero falla la validación, localiza la declaración incumplida. Si pasa ambas pruebas, comprueba los datos frente a las reglas de la actividad.

## Recorrer un árbol o recibir eventos
Un analizador puede construir una representación en memoria o ir comunicando lo que encuentra. Elegir depende tanto del tamaño como de las operaciones posteriores.
| Modelo | Ventaja | Coste |
| DOM | Representa el documento como un árbol. Permite volver a un hermano, consultar ancestros y editar nodos. | Mantener todo el árbol puede requerir varias veces el tamaño del archivo. |
| SAX | Simple API for XML, una interfaz de programación para analizar XML mediante eventos. El analizador llama a funciones al comenzar un elemento, encontrar caracteres o terminarlo. | Si se quiere volver atrás hay que guardar contexto o repetir la lectura. |
| Lectura por demanda, pull | El programa pide el siguiente evento cuando está preparado. Puede procesar registros y liberar partes que ya no necesita. | Hay que controlar qué elementos se conservan. Leer por partes no garantiza ahorrar memoria si todo queda retenido. |
### Sumar las plazas con eventos
Al abrir plazas se inicia un acumulador de texto. Cada aviso de caracteres añade su fragmento. Al recibir el cierre se convierte el texto completo a entero y se suma. Para Grabado y Teatro obtenemos 2 + 0 = 2.
Es importante acumular antes de convertir. El analizador puede entregar los caracteres del número 12 como dos fragmentos «1» y «2». Sumarlos por separado daría 3.
> Para corregir varias fichas relacionadas entre sí, un árbol pequeño facilita los cambios. Para contar elementos en un archivo enorme basta a menudo un recorrido secuencial con el estado imprescindible. Ambas técnicas pueden trabajar con el mismo XML.

## XPath · de la raíz a los datos
**XPath**, XML Path Language, permite construir expresiones sobre nodos y valores. Usaremos la agenda original, sin espacio de nombres. Un paso indica cómo avanzar desde el contexto actual. Un predicado entre corchetes limita los candidatos.
| Expresión | Resultado en la agenda |
| /agenda/taller | Los dos elementos taller que son hijos directos de la raíz agenda. |
| //titulo | Los elementos titulo en cualquier profundidad desde el documento. |
| /agenda/taller[1]/titulo | El elemento titulo del primer taller. Las posiciones comienzan en uno. |
| //taller[@id='t2'] / titulo / text() | El nodo de texto cuyo contenido es Teatro. @ solicita un atributo. |
| //taller[plazas > 0]/@id | El atributo id del taller con plazas. Su valor es t1. |
| count(//taller) | El número 2. Cuenta talleres, no plazas. |
| sum(//plazas) | El número 2. La coincidencia con el recuento en este documento es accidental. |
### Cambiar de contexto
Desde el elemento titulo del segundo taller, un punto representa el nodo actual. Dos puntos permiten subir al taller. La ruta ../plazas llega al elemento hermano de ese título. El texto de plazas es 0.
Si el documento usa un espacio de nombres por defecto, no basta siempre con utilizar los nombres locales sin prefijo. En XPath 1.0, se asocia un prefijo al identificador de espacio en el procesador y se escribe, por ejemplo, /c:agenda/c:taller.
> Seleccionar el elemento titulo, su nodo de texto o el valor convertido a cadena son tres resultados relacionados pero distintos. Comprueba qué tipo de salida requiere el ejercicio.

## Predicados y consultas con XQuery
Añadimos temporalmente una segunda sede para resolver una ambigüedad habitual. Cada sede tiene dos talleres. Los identificadores son a1 y a2 en la primera, b1 y b2 en la segunda.
<red>
<sede><taller id="a1"/><taller id="a2"/></sede>
<sede><taller id="b1"/><taller id="b2"/></sede>
</red>
### Diferencia entre dos expresiones
**//taller[1]** selecciona los talleres que son el primer hijo taller de su respectivo padre. Devuelve a1 y b1 si se toman sus identificadores.
**(//taller)[1]** forma primero el resultado completo y luego elige el primero. Devuelve únicamente el taller a1.
### Crear una salida con XQuery
XQuery es un lenguaje de consulta que incorpora expresiones de XPath y permite, por ejemplo, construir nuevos elementos a partir de los resultados. Volvemos a la agenda inicial.
for $t in /agenda/taller
let $n := xs:integer($t/plazas)
where $n gt 0
order by $n descending
return <libre>{$t/titulo/text()}</libre>
El bucle recorre talleres. La asignación obtiene el número, el filtro exige un valor mayor que cero y la ordenación coloca antes los más altos. El resultado es <libre>Grabado</libre>. Las llaves permiten evaluar la expresión dentro del elemento construido.
> FLWOR recuerda las cláusulas for, let, where, order by y return. No todas deben aparecer en cada consulta. XPath también calcula valores. XQuery ofrece además construcciones para componer resultados y organizar consultas complejas.

## XSLT · convertir datos en una presentación
**XSL** es la familia Extensible Stylesheet Language. Dentro de ella, **XSLT** permite transformar documentos mediante reglas llamadas plantillas. Una expresión XPath selecciona datos o ayuda a establecer qué regla aplicar. El resultado puede ser otro documento XML, una página HTML o texto.
### Plantilla para mostrar solo talleres disponibles
Usamos estas instrucciones dentro de una hoja de transformación que declara el prefijo xsl con el identificador http://www.w3.org/1999/XSL/Transform.
<xsl:template match="/">
<ul>
<xsl:for-each select="/agenda/taller[plazas > 0]">
<li><xsl:value-of select="titulo"/></li>
</xsl:for-each>
</ul>
</xsl:template>
La plantilla empieza en el nodo del documento. for-each recorre solo talleres disponibles y cambia el contexto al taller en curso. value-of obtiene el valor de su título. La estructura resultante es <ul><li>Grabado</li></ul>. Teatro no genera ningún elemento de lista.
### Transformación frente a maquetación
Otra estrategia usa apply-templates para delegar el tratamiento de los nodos seleccionados en plantillas apropiadas. **XSL-FO**, XSL Formatting Objects, permite describir áreas, páginas y bloques para un formateador. Una transformación podría crear ese vocabulario y un formateador producir un documento paginado.
> CSS aplica reglas de presentación. XSLT puede cambiar la estructura, ordenar y descartar elementos al producir una salida. XPath identifica o calcula valores en ese proceso. Una plantilla no tiene que dar como resultado una página web.

## Enlazar, localizar e incorporar
Una biblioteca quiere incluir una referencia al taller de Teatro en la ficha de un libro. Existen varias preguntas distintas. ¿Cómo se declara la relación? ¿Qué parte del documento de agenda interesa? ¿Se desea copiar contenido en el árbol resultante?
| Mecanismo | Qué expresa |
| XLink | XML Linking Language. Describe enlaces entre recursos mediante elementos y atributos XML. Un enlace simple puede remitir de un recurso a otro. Un enlace extendido puede relacionar varios recursos mediante arcos. |
| XPointer | Marco para identificar fragmentos en recursos XML. El esquema element() permite designar elementos mediante identificadores o secuencias de posiciones. |
| XPath | Expresiones para seleccionar nodos y calcular resultados en un contexto. Útil dentro de otros lenguajes y herramientas. |
| XInclude | Indica que se incorpore contenido de otro recurso al procesar las inclusiones. Una referencia ordinaria no realiza por sí sola esa inserción. |
### Leer una referencia
Con el prefijo xlink asociado a http://www.w3.org/1999/xlink, un ejemplo de enlace simple es el siguiente.
<ficha xlink:type="simple" xlink:href="agenda.xml#t2"/>
Para que t2 identifique el elemento por su ID, el procesador debe reconocerlo como identificador, por ejemplo mediante la declaración de la DTD. El nombre id sin declarar no garantiza ese reconocimiento en cualquier vocabulario XML.
> Un enunciado sobre relaciones cruzadas entre documentos apunta a XLink. Un fragmento interno apunta a XPointer. El marco XPointer admite distintos esquemas. No todos se reducen a escribir cualquier expresión XPath tras el signo #.

## Identificar vocabularios y herramientas
Un lenguaje de marcado se puede especializar para un ámbito. Ante una sigla, distingue si designa un vocabulario, un modelo de datos, un protocolo de mensajería o una herramienta que lee un archivo XML.
| Necesidad | Tecnología y rasgo identificador |
| Publicar novedades | RSS 2.0, Really Simple Syndication, organiza un canal con entradas item. Atom utiliza feed y entry. Un lector puede consultar nuevas publicaciones sin rastrear toda la presentación web. |
| Gráficos y fórmulas | SVG, Scalable Vector Graphics, describe gráficos vectoriales. MathML, Mathematical Markup Language, representa notación matemática. Pueden integrarse en HTML. |
| Datos relacionados | RDF, Resource Description Framework, describe afirmaciones mediante sujeto, predicado y objeto. RDF/XML es una forma de serializar ese modelo. También existen otras representaciones. |
| Información empresarial | XBRL, Extensible Business Reporting Language, identifica hechos de informes empresariales mediante taxonomías. Facturae define un formato estructurado de factura electrónica en España. |
| Firma y mensajes | XAdES, XML Advanced Electronic Signatures, define propiedades de firmas electrónicas XML. SOAP define un marco de mensajería estructurada con envoltura y cuerpo. |
| Interfaces y proyectos | XAML, Extensible Application Markup Language, permite declarar objetos de interfaz. Maven gestiona proyectos y usa un modelo POM, Project Object Model, normalmente escrito en pom.xml. |
### Reconocer por el contenido
Una sucesión de noticias encaja en RSS o Atom. Un círculo con centro y radio en una ilustración vectorial apunta a SVG. Una lista de dependencias de un proyecto en pom.xml aporta datos que Maven interpreta.
> Compartir sintaxis XML facilita reutilizar analizadores. Para interpretar las unidades, la estructura y las reglas de una factura se necesita además su vocabulario y versión.

## Qué ejecuta un lenguaje de script
Un programa de script expresa un procedimiento. Puede leer una entrada, decidir, repetir operaciones y producir una salida. Se usa a menudo para automatizar un entorno existente. El entorno proporciona los medios concretos para abrir un archivo, acceder a una página o atender una petición.
| Entorno | Qué permite y qué recibe la persona |
| Navegador | JavaScript puede leer el DOM y reaccionar a eventos. El código enviado al navegador queda al alcance del cliente. |
| Servidor web | PHP, Python o JavaScript con Node.js pueden consultar información autorizada y generar respuestas. El navegador recibe el resultado del procesamiento. |
| Automatización | Un script de Python puede validar un lote de agendas. PowerShell permite encadenar órdenes que se comunican mediante objetos. |
### Lenguaje, motor y entorno
**ECMAScript** especifica el núcleo del lenguaje que implementa JavaScript, como los tipos, las expresiones y las funciones. Un motor ejecuta el programa. El navegador añade objetos como document. Node.js ejecuta JavaScript fuera del navegador y no incorpora por defecto el documento de una página.
Se habla con frecuencia de lenguajes interpretados. Un motor también puede traducir a una representación intermedia o compilar partes a código de máquina durante la ejecución. El uso como script no exige un único método de traducción.
> HTML describe el botón. CSS decide su aspecto. El entorno del navegador notifica que se ha pulsado. JavaScript ejecuta la función que calcula y actualiza el texto. El servidor vuelve a verificar las plazas al aceptar una reserva.

## JavaScript · leer el dato antes de sumarlo
Los valores de un campo de texto de la agenda pueden llegar como cadenas. JavaScript distingue cadenas, números, booleanos, los valores null y undefined y objetos, entre otros. Una variable es un nombre que permite recuperar un valor.
### Sigue el resultado de cada expresión
| Expresión | Resultado y explicación |
| "2" + "3" | "23". Aquí el operador + concatena texto. |
| Number("2") + Number("3") | 5. Se convierten las cadenas a números antes de sumar. |
| "2" === 2 | false. La igualdad estricta distingue tipos. |
| "2" == 2 | true. La igualdad no estricta realiza una conversión en esta comparación. |
| Number("dos") | NaN, Not a Number. Se obtiene un valor numérico especial que representa un resultado numérico inválido. |
### Declarar una variable
**let** declara una variable con alcance de bloque y permite reasignar. **const** también tiene alcance de bloque e impide reasignar la referencia. Si guarda una lista, sus elementos aún se pueden modificar. **var** tiene alcance de función o del entorno superior correspondiente y no se limita al bloque de un condicional.
### Un error que sí pasa la conversión
Number("") devuelve cero. Si la cadena vacía significa «dato pendiente», tratarla como cero haría aparecer un taller completo. Primero hay que decidir qué entradas son aceptables y después efectuar la conversión. Number.isInteger ayuda a comprobar que el resultado es un entero.
> null suele expresar una ausencia explícita. undefined puede aparecer al leer una propiedad inexistente. En un ejercicio de salida, identifica los tipos antes de evaluar los operadores.

## Caso resuelto · plazas frente a talleres
La lista original tenía dos plazas en un taller y cero en otro. Añadimos Fotografía con tres plazas. Una lista o array permite recorrer los tres valores. La condición decide si la entrada suma un taller disponible.
const plazas = [2, 0, 3]
let disponibles = 0
let total = 0
for (const n of plazas) {
if (n > 0) disponibles += 1
total += n
}
### Traza manual
| Valor n | Talleres disponibles | Total de plazas |
| 2 | Pasa el filtro. Se incrementa a 1. | 0 + 2 = 2. |
| 0 | No pasa el filtro. Se mantiene 1. | 2 + 0 = 2. |
| 3 | Pasa el filtro. Se incrementa a 2. | 2 + 3 = 5. |
El recorrido for...of obtiene los valores. La expresión += actualiza el acumulador sumando la cantidad indicada. Partimos de enteros no negativos comprobados. Si la lista estuviera vacía, ambos resultados seguirían a cero.
### Escribirlo como operación sobre listas
plazas.filter(n => n > 0).length vale 2. La función flecha decide qué entradas conservar. length obtiene cuántas quedan. plazas.reduce((suma, n) => suma + n, 0) vale 5. El último cero proporciona un valor inicial, incluso si la lista está vacía.
> Contar los elementos, contar los que cumplen una condición y sumar sus valores son tres operaciones distintas. Para [2, 0, 3], los resultados son 3, 2 y 5.

## Eventos y momento de ejecución
Queremos mostrar el resultado cuando se active un botón. El documento contiene <button id="ver" type="button">Contar</button> y <p id="salida"></p>. Cuando ya existen estos elementos, un script puede ejecutar lo siguiente.
const boton = document.querySelector("#ver")
const salida = document.querySelector("#salida")
boton.addEventListener("click", () => {
salida.textContent = "Talleres con plazas: " + disponibles
})
El selector busca el primer elemento coincidente. Si no encuentra ninguno devuelve null. addEventListener registra una función para un evento. La función se ejecuta al producirse el clic. La asignación a textContent inserta el resultado como texto.
### ¿Por qué a veces no se encuentra el botón?
Un script que se ejecuta cuando el analizador aún no ha construido el botón no podrá encontrarlo. Supongamos scripts externos clásicos introducidos por las etiquetas del documento.
| Atributos | Relación con el análisis de la página |
| Sin async ni defer | El análisis espera normalmente la descarga y ejecución antes de continuar. |
| defer | Se descarga en paralelo y se ejecuta después de analizar el documento. Los scripts diferidos clásicos mantienen el orden del documento y preceden a DOMContentLoaded. |
| async | Se descarga en paralelo y se ejecuta cuando está disponible. Puede adelantarse a otro script escrito antes o a la creación del botón. |
Los scripts de módulo, type="module", se difieren por defecto y gestionan sus dependencias. DOMContentLoaded señala que el análisis ha terminado y se han ejecutado los scripts diferidos pertinentes.
> Entregar una función para que se ejecute más tarde es distinto de invocarla al registrarla. Elegir async para dos scripts dependientes puede alterar el orden que necesitaban.

## Consultar el servidor sin recargar la página
**AJAX** nació como abreviatura de Asynchronous JavaScript and XML. La técnica permite intercambiar datos y actualizar parte de una página. Se pueden usar varios formatos. JSON, JavaScript Object Notation, representa objetos, listas y valores sin exigir que el documento de intercambio sea XML.
### Esperar un resultado
Una **promesa** representa el resultado futuro de una operación. Puede quedar pendiente, cumplirse o rechazarse. Una función async devuelve una promesa. Dentro de ella, await permite continuar cuando se resuelve la espera sin detener todo el navegador.
async function leerAgenda() {
const respuesta = await fetch("/agenda.json")
if (!respuesta.ok) throw new Error("No se pudo leer la agenda")
return await respuesta.json()
}
El ejemplo pide datos al servidor y comprueba el estado antes de interpretar el contenido. Un error web 404, recurso no encontrado, puede entregar una respuesta normal a fetch con ok igual a false. Un problema de conexión puede rechazar la promesa sin entregar esa respuesta. Un contenido mal formado puede fallar después, al analizarlo.
### Orden de ejecución
Un programa muestra A, programa una función con Promise.resolve().then para mostrar B y, en la línea siguiente, muestra C. El orden es A, C, B. La continuación de la promesa se ejecuta como microtarea una vez terminada la ejecución síncrona actual.
> Para una interfaz fiable, distingue carga, lista vacía y error de lectura. Mostrar cero plazas porque no se pudo consultar la agenda convierte un fallo técnico en una afirmación falsa sobre la disponibilidad.

## Python · automatizar el tratamiento de datos
Python se emplea para programas completos y para scripts. La sangría delimita bloques. La palabra import da acceso a un módulo, una unidad de código con sus propios nombres. Aquí se usa el módulo de análisis de árboles XML de la biblioteca estándar.
from xml.etree import ElementTree as ET
raiz = ET.parse("agenda.xml").getroot()
valores = [int(t.findtext("plazas")) for t in raiz.findall("taller")]
print(sum(n > 0 for n in valores), sum(valores))
### Resolver la salida
El archivo contiene la agenda original, con Grabado y Teatro. parse construye el árbol y getroot obtiene agenda. findall busca sus hijos taller. Para cada uno se extrae el texto del hijo plazas y se convierte a entero. valores queda como [2, 0].
La comparación n > 0 produce verdadero y falso. Al sumar en Python cuentan como uno y cero. Se imprime **1 2**, un taller con plazas y dos plazas en total. Si el primer valor fuera dos escrito con letras, la conversión fallaría. Analizar XML y validar el tipo son operaciones distintas.
### Cargar un módulo elegido durante la ejecución
Si conocemos un nombre de módulo importable en el entorno de la aplicación, importlib.import_module permite obtenerlo a partir de una cadena. Si se parte de una ruta de archivo Python de confianza, importlib.util.spec_from_file_location permite construir su especificación para cargarlo con el mecanismo de importación.
> Abrir un archivo solo lee su contenido. Compilar texto no equivale a importar un módulo. Deserializar un objeto tampoco carga funciones de un archivo fuente como módulo. La importación ejecuta código y debe limitarse a módulos de confianza.

## Resolver la agenda de principio a fin
El centro ha recibido tres documentos. El primero contiene dos talleres llamados t1 y t2, con 2 y 0 plazas. Al segundo le falta una etiqueta de cierre. El tercero contiene la palabra dos donde se espera un entero. La web debe mostrar solo talleres disponibles.
### 1 · Elegir las comprobaciones en orden
El analizador descarta el segundo por mala formación. El tercero se puede leer y cumple la DTD de texto. El esquema XSD detecta que dos no pertenece al tipo entero no negativo. El primero satisface las dos definiciones. Aún se contrasta el aforo con los datos del centro.
### 2 · Preparar dos salidas
Para un listado web generado desde XML, la plantilla XSLT selecciona /agenda/taller[plazas > 0] y escribe un elemento de lista por cada título. La agenda inicial produce una entrada, Grabado.
Para una petición que solo requiere cifras, el servidor puede devolver un objeto JSON como {"talleres":1,"plazas":2}. Los nombres indican qué se ha contado. El cliente actualiza la zona de resultados sin reconstruir el resto de la página.
### 3 · Elegir qué conserva cada entorno
El documento de intercambio conserva los identificadores estables y las cifras originales. La página puede mostrar «Completo» en lugar de 0. Un script calcula el número de resultados visibles tras aplicar los filtros de la persona usuaria.
Si dos personas leen la última plaza, los datos de sus pantallas pueden ser correctos para el momento de la consulta. Al reservar, el sistema central debe comprobar de nuevo que puede adjudicarla.
> El contrato de datos, la transformación y el comportamiento interactivo resuelven tareas diferentes. Si se altera la representación de una cifra para mostrarla, hay que conservar su valor original para poder calcular con él.

## Ponte a prueba · de las marcas al programa
**1.** Un XML respeta la sintaxis. En plazas figura el texto «dos». La DTD exige texto y el esquema XSD exige entero no negativo. ¿Qué ocurre?
A) No está bien formado. B) Pasa las dos validaciones. C) Cumple la DTD y falla el XSD. D) Falla la DTD por carecer de dígitos.
**2.** Se quieren describir relaciones entre varios recursos, con enlaces extendidos y arcos. ¿Qué tecnología corresponde?
A) XPath. B) XLink. C) XPointer. D) XSL-FO.
**3.** Dos sedes tienen cada una dos hijos taller. ¿Qué expresión selecciona un único taller, el primero del conjunto del documento?
A) //taller[1]. B) //sede/taller[1]. C) //taller[2]. D) (//taller)[1].
**4.** Un script recibe los textos "2" y "3" de un formulario. ¿Qué produce en JavaScript la expresión "2" + "3" y qué produce Number("2") + Number("3")?
A) "23" y 5. B) 5 y 5. C) 5 y "23". D) Dos errores.
### Corrección razonada
**1 C.** El texto es legal en XML y está permitido por la DTD dada. El tipo del esquema añade una restricción numérica.
**2 B.** XLink describe los enlaces. XPointer localiza fragmentos y XPath selecciona o calcula. XSL-FO trata la presentación paginada.
**3 D.** Los paréntesis agrupan la selección previa. Sin ellos se aplica la posición en el paso de cada padre.
**4 A.** Dos cadenas se concatenan. Las conversiones explícitas producen dos números antes de la suma.

## Repaso
### Del metalenguaje a la página
| Nombre | Regla examinable |
| SGML | Metalenguaje normalizado en ISO 8879. HTML 4.01 se definió como aplicación de SGML. El HTML actual tiene reglas de análisis propias. |
| HTML | Vocabulario de hipertexto. En text/html el navegador puede recuperar errores. Que se muestre una página no garantiza conformidad. |
| XML | Marcado extensible, subconjunto simplificado de SGML. El vocabulario se acuerda. Una raíz, cierre y anidamiento correctos, nombres sensibles a mayúsculas y atributos entre comillas sin repetir. |
| XHTML | Vocabulario HTML con reglas XML. <br /> funciona como cierre vacío en XML. En HTML una barra en <div/> no cierra el div. |
### Al leer una página
head contiene metadatos. header introduce una página o sección. title nombra el documento. h1 encabeza contenido. main contiene lo principal. nav agrupa navegación. article tiene sentido independiente. section delimita un tema.
Enlace a con href para navegar. Botón para actuar. Imagen con src y alternativa alt según su finalidad. Tabla con caption, filas tr, cabeceras th y datos td.
**Formulario.** for del rótulo coincide con id del campo. name viaja con el valor. disabled excluye el control. readonly en un campo de texto permite enviarlo. disabled="false" sigue siendo presencia del atributo booleano.
> GET de formulario aporta la consulta en la dirección. POST suele usar el cuerpo. # señala un fragmento local. La validación del navegador no sustituye la comprobación en el servidor.

## XML · tres filtros consecutivos
**Sintaxis.** Un documento bien formado respeta las reglas XML. &amp; representa & y &lt; representa el signo menor que. CDATA delimita texto. xmlns declara espacios de nombres. El nombre expandido combina identificador de espacio y nombre local. El espacio por defecto no se aplica a atributos sin prefijo.
**Estructura y tipos.** La validez se comprueba frente a reglas concretas. Sin información sobre validación solo se puede asegurar la buena formación si se ha comprobado la sintaxis.
| DTD | XSD |
| Declara estructura y atributos. #PCDATA admite texto. ID exige identificador único. IDREF lo referencia. | Esquema escrito en XML con tipos y restricciones. nonNegativeInteger incluye cero y positiveInteger lo excluye. |
| Sin signo, una aparición. ? cero o una. * cero o más. + una o más. | minOccurs y maxOccurs suelen valer 1 por defecto. unbounded elimina el máximo. Para un atributo obligatorio, use="required". |
| Coma para secuencia. Barra vertical para alternativa. | sequence ordena, choice ofrece alternativas y all admite orden variable bajo sus restricciones. |
**Negocio.** Un entero 80 puede ser válido para el esquema aunque la sala admita 30. Un elemento obligatorio de tipo cadena puede estar vacío.
> Prueba rápida. <plazas>dos</plazas> se lee como XML y cumple una regla de texto. No cumple un tipo entero. <plazas>2</Plazas> falla antes, porque cambia la mayúscula del cierre.

## Localizar, consultar, enlazar y transformar
**DOM** construye un árbol que facilita volver a otros nodos. **SAX** entrega eventos y obliga a conservar contexto. Un número puede llegar en varios fragmentos de texto. Se acumula y se convierte al cierre.
| Pista | Respuesta |
| Camino al nodo | XPath. / hijo desde la posición indicada, // búsqueda en profundidad, @ atributo, [ ] filtro, .. padre, text() nodos de texto. Las posiciones se cuentan desde 1. |
| Consulta que genera elementos | XQuery. FLWOR recuerda for, let, where, order by y return. |
| Relación entre recursos | XLink, enlaces simples o extendidos con arcos. |
| Fragmento de un XML | XPointer, por ejemplo el esquema element(). |
| Incorporación de contenido | XInclude. |
| Plantillas | XSLT transforma estructuras. XPath selecciona. XSL-FO describe objetos de formato para maquetar. |
### Dos expresiones para recordar
Si cada una de dos sedes tiene dos talleres, //taller[1] selecciona uno por sede y (//taller)[1] uno en todo el documento. //taller[plazas > 0]/@id devuelve identificadores de los disponibles.
### Identificación de vocabularios
RSS y Atom, novedades. SVG, gráficos vectoriales. MathML, fórmulas. RDF, modelo de triples con varias serializaciones. XBRL, informes empresariales. Facturae, factura electrónica. XAdES, firma XML. SOAP, mensajería. XAML, interfaz. POM de Maven, proyecto.
> Cuenta con count y suma con sum. En una lista de plazas 2, 0 y 3 hay tres talleres, dos disponibles y cinco plazas. No confundas esos resultados.

## Scripts · predice la salida
**HTML** identifica la estructura. **CSS** aplica estilos. A igualdad de condiciones en la cascada, identificador gana a clase y clase a tipo. **JavaScript** programa comportamiento. ECMAScript define el núcleo. El navegador aporta document y eventos. Node.js ejecuta JavaScript fuera del navegador.
| Expresión o pista | Resultado |
| "2" + "3" | "23". Con Number aplicado a ambos, 5. Una cadena vacía se convierte a cero. |
| "2" === 2 | false por tipo. Con == se produce conversión y resulta true. |
| let y const | Alcance de bloque. const impide reasignar, aunque un objeto referenciado pueda cambiar. var tiene alcance de función o del entorno superior. |
| filter y reduce | Filtrar conserva los que cumplen. Reducir acumula con una función. for...of recorre valores. |
| querySelector y textContent | El primero obtiene el primer elemento coincidente o null. El segundo permite escribir texto. addEventListener registra una función. |
**Script clásico externo.** defer conserva orden y espera al análisis. async ejecuta al estar disponible. Los módulos se difieren por defecto.
**Promesas.** Primero el código síncrono. Después las continuaciones en microtareas. fetch puede entregar una respuesta 404. Comprueba ok antes de interpretar el contenido.
**Python.** ElementTree.parse lee un árbol. findall localiza elementos. int convierte texto. importlib.import_module recibe un nombre importable. Una ruta de código de confianza exige el mecanismo de carga apropiado.
> HTML no ejecuta el cálculo por marcar un número. XML tampoco le da por sí solo un tipo aritmético. El esquema comprueba la restricción y el programa realiza la operación.

## Fuentes
[Programa · IX.4](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24839)
[INAP · 26 y 27](https://www.inap.es/documents/59312/2194953/Cuestionario_GSI-L_INAP.pdf/c7f32350-c713-c77a-e5c0-4e5cdda130e5)
[SGML](https://www.iso.org/standard/16387.html)
[HTML 4](https://www.w3.org/TR/html401/intro/sgmltut.html)
[HTML](https://html.spec.whatwg.org/multipage/syntax.html)
[XHTML](https://www.w3.org/TR/xhtml1/)
[URL](https://url.spec.whatwg.org/)
[URI](https://www.rfc-editor.org/rfc/rfc3986.html)
[Controles](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html)
[Rótulos](https://www.w3.org/WAI/tutorials/forms/labels/)
[Imágenes](https://www.w3.org/WAI/tutorials/images/)
[Selectores](https://www.w3.org/TR/selectors-4/)
[CSS](https://www.w3.org/TR/css-cascade-5/)
[DOM](https://dom.spec.whatwg.org/)
[XML](https://www.w3.org/TR/REC-xml/)
[Nombres](https://www.w3.org/TR/xml-names/)
[XSD](https://www.w3.org/TR/xmlschema-0/)
[Tipos](https://www.w3.org/TR/xmlschema11-2/)
[SAX](https://docs.python.org/3/library/xml.sax.html)
[XPath](https://www.w3.org/TR/xpath-31/)
[XQuery](https://www.w3.org/TR/xquery-31/)
[XSLT](https://www.w3.org/TR/xslt-30/)
[XSL-FO](https://www.w3.org/TR/xsl11/)
[XLink](https://www.w3.org/TR/xlink11/)
[XPointer](https://www.w3.org/TR/xptr-framework/)
[element](https://www.w3.org/TR/xptr-element/)
[XInclude](https://www.w3.org/TR/xinclude/)
[RSS](https://www.rssboard.org/rss-specification)
[Atom](https://www.rfc-editor.org/rfc/rfc4287.html)
[SVG](https://www.w3.org/TR/SVG2/)
[MathML](https://www.w3.org/TR/mathml-core/)
[RDF](https://www.w3.org/TR/rdf11-concepts/)
[XBRL](https://www.xbrl.org/the-standard/what/an-introduction-to-xbrl/)
[Facturae](https://www.facturae.gob.es/formato/ultima-version)
[XAdES](https://www.w3.org/TR/XAdES/)
[XAML](https://learn.microsoft.com/en-us/dotnet/desktop/wpf/xaml/)
[Maven](https://maven.apache.org/pom.html)
[Scripts](https://html.spec.whatwg.org/multipage/scripting.html)
[ECMAScript](https://tc39.es/ecma262/)
[Eventos](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener)
[Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
[Promesas](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises)
[Node.js](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs)
[ElementTree](https://docs.python.org/3/library/xml.etree.elementtree.html)
[importlib](https://docs.python.org/3/library/importlib.html)
