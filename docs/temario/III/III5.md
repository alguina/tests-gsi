# III.5 · Estructuras de datos, ficheros y algoritmos

## Qué necesita hacer el programa
Un registro recibe solicitudes. Debe atenderlas por orden de entrada, localizar cualquiera por su número y entregar al final del día una relación ordenada por municipio. Una sola colección de solicitudes da lugar a tres problemas. La forma más cómoda de resolver uno puede encarecer los otros.
Un **dato** representa algo que interesa al programa. Una **clave** es el valor o conjunto de valores que se utiliza para localizar, distinguir u ordenar elementos. El número de registro puede identificar de forma única una solicitud. El municipio se repite y permite agrupar muchas.
### Mapa para estudiar el tema
| Pregunta | Herramienta |
| ¿Qué se permite hacer? | Un tipo abstracto de datos especifica valores, operaciones y comportamiento observable. |
| ¿Cómo se guardan y enlazan los elementos? | Estructuras como vectores, listas, árboles, tablas y grafos. |
| ¿Cómo se mantienen en almacenamiento persistente? | Organización del fichero, registros, bloques, claves e índices. |
| ¿Qué pasos producen la respuesta? | Un algoritmo es un procedimiento preciso que termina para las entradas admitidas. Hay estrategias para diseñarlo y razones para confiar en él. |
| ¿Cómo comparar dos soluciones? | Coste en tiempo y espacio, hipótesis sobre los datos y propiedades que se deben conservar. |
### Primer ejemplo
Para atender por turno pedimos una cola. El programa cliente solo necesita añadir al final, consultar el primero y retirar al primero. La autora de la implementación puede usar posiciones consecutivas de memoria o nodos enlazados. Si respeta las operaciones, el cliente observa el mismo orden de servicio.
> Empezar por «siempre usaría un árbol» deja sin contestar la primera pregunta. Antes de elegir averigua si necesitas el siguiente, el menor, un elemento concreto o todos los de un intervalo.

## El contrato de un tipo abstracto
Un **tipo abstracto de datos (TAD)** fija el significado de sus operaciones con independencia de una representación concreta. Puede expresar qué condiciones deben cumplirse antes de llamar a una operación, sus precondiciones, y qué debe cumplirse después, sus postcondiciones.
### Probar una pila sin verla por dentro
Una pila guarda elementos con la disciplina **LIFO**, último en entrar, primero en salir. Apilar añade en la cima. Consultar la cima devuelve su valor sin retirarlo. Desapilar retira el elemento superior. Supongamos que en este contrato también lo devuelve.
| Operación | Resultado y contenido de abajo arriba |
| Crear una pila | Vacía. |
| Apilar A y después B | Quedan A, B. |
| Consultar cima | Devuelve B y siguen A, B. |
| Desapilar y después apilar C | Sale B. Quedan A, C. |
| Desapilar dos veces | Salen C y A, en ese orden. La pila queda vacía. |
Si consultar requiere una pila no vacía, una consulta posterior incumple la precondición. Una interfaz alternativa podría definir expresamente una excepción o un resultado especial para ese caso. El contrato decide cuál de las opciones es correcta.
### Más contratos
Un **conjunto** admite pertenencia sin repetir sus elementos. Un multiconjunto conserva multiplicidades. Un **diccionario** asocia valores a claves. Una lista posiciona sus elementos en una secuencia y puede contener repetidos.
> Una pila para deshacer cambios puede implementarse con un vector. El programa que la usa no adquiere por eso el derecho a borrar el tercer elemento. El vector es una decisión interna.

## Cómo leer el coste de un algoritmo
Llama n al número de elementos. Para comparar algoritmos se cuenta cómo crecen las operaciones al aumentar n. El tiempo real depende además del equipo, los datos y la implementación. La **complejidad espacial auxiliar** mide memoria adicional, incluida la pila de llamadas cuando se utiliza recursión.
| Notación asintótica | Qué afirma para entradas suficientemente grandes |
| O, cota superior | El crecimiento no supera el de la función indicada multiplicada por una constante positiva. |
| Ω (omega), cota inferior | El crecimiento es al menos el de esa función multiplicada por una constante positiva. |
| Θ (theta), orden ajustado | Hay cota superior e inferior de ese mismo orden. Para 3n + 7, la cota ajustada es Θ(n). |
Primero fija qué se está midiendo. Buscar en una lista uno a uno puede acabar en la primera comparación o requerir n. Para el mejor caso cabe escribir Θ(1) y para el peor Θ(n). O no significa por sí sola «peor caso», ni Ω significa «mejor caso».
### Qué pasa al duplicar el trabajo
Un coste constante, O(1), puede corresponder a consultar una posición conocida. En un coste lineal, Θ(n), recorrer el doble de registros exige aproximadamente el doble de pasos. En uno cuadrático, Θ(n²), exige aproximadamente cuatro veces más.
Un **logaritmo** en base dos cuenta cuántas veces hay que dividir entre dos para llegar a uno cuando n es una potencia de dos. De 1.024 a 1 hay diez divisiones. De 2.048 a 1 hay once.
> En orden creciente, para n grande, aparecen 1, log n, n, n log n, n², 2 elevado a n y n factorial. Una cota superior puede ser correcta y poco precisa. Busca la más ajustada cuando eso pregunte el examen.

## Contar bucles y llamadas
Dos recorridos consecutivos de un vector de n elementos hacen n + n visitas. El resultado crece linealmente. Si para cada elemento se recorren los n, hay n × n visitas. Con dos tamaños independientes n y m, los costes respectivos serían Θ(n + m) y Θ(n × m).
### No todos los bucles anidados cuestan lo mismo
| Patrón | Cuenta resuelta |
| Para cada posición se visitan solo las anteriores | 0 + 1 + … + (n − 1) = n(n − 1) / 2. Sigue siendo cuadrático. |
| En cada vuelta se dobla el índice, empezando en 1 y mientras sea menor que n | Para n = 16 se visitan 1, 2, 4 y 8. Son cuatro vueltas. Crecimiento logarítmico. |
| Se repite el patrón anterior por cada registro | Hay n repeticiones de unas log n vueltas. El coste es Θ(n log n). |
Una función **recursiva** llama a una versión del problema más pequeña hasta un caso base. Si conserva una sola mitad y hace trabajo constante por llamada, el tiempo cumple T(n) = T(n/2) + constante. Hay orden logarítmico de llamadas y, sin optimizaciones, de memoria de pila.
Si resuelve las dos mitades y luego las mezcla recorriendo n elementos, el coste es T(n) = 2T(n/2) + Θ(n). En cada nivel se recorren en total n posiciones. Como hay unos log n niveles, el tiempo total es Θ(n log n).
> Contar niveles da la profundidad. Para obtener el tiempo hay que sumar el coste de todos los nodos de cada nivel. Las llamadas a dos mitades pueden ejecutarse consecutivamente y no estar a la vez en la pila.

## Vector o lista enlazada
Un **vector** o array almacena elementos de igual tamaño en posiciones contiguas. Con origen cero, dirección inicial B y tamaño de elemento s, el elemento i empieza en B + i × s. Si B vale 1.000 y s vale 8, el quinto elemento tiene índice 4 y empieza en 1.032.
Una lista enlazada guarda nodos con un valor y un enlace al siguiente. En una lista doblemente enlazada también se conserva el anterior. Los nodos pueden estar dispersos. La lista circular enlaza de vuelta al comienzo.
| Operación | Vector contiguo | Lista enlazada |
| Consultar por posición | O(1) mediante cálculo de dirección. | O(n) en el peor caso para llegar al nodo. |
| Insertar al principio | Hay que mover hasta n elementos si se conserva el orden. | O(1) actualizando la cabeza. |
| Insertar tras un nodo conocido | Puede exigir desplazar el sufijo. | O(1) actualizando enlaces. Localizar antes el nodo puede costar O(n). |
| Borrar un nodo | Desplazar el resto si debe conservarse el orden. | O(1) si se tienen los enlaces necesarios. En la simple puede hacer falta buscar el anterior. |
### Coste amortizado
Un vector dinámico que duplica capacidad al llenarse copia a veces todos sus elementos. Al pasar por capacidades 1, 2, 4 y 8 copia 1 + 2 + 4 = 7 elementos para almacenar los ocho primeros. El total de copias crece linealmente en una secuencia de n altas. Cada alta al final cuesta O(1) amortizado.
> El coste amortizado reparte trabajo entre operaciones de una secuencia. El coste medio exige hipótesis sobre la distribución de los casos. Un alta concreta puede seguir siendo cara.

## Colas, extremos y prioridades
Una **cola** sigue la disciplina FIFO, primero en entrar, primero en salir. Encolar añade por detrás y desencolar retira por delante. Una **doble cola** o deque admite inserción y extracción por ambos extremos. Una cola de prioridad extrae según una clave de prioridad, con un criterio de desempate si se quiere conservar el turno entre iguales.
### Una cola circular de cuatro huecos
En un vector podemos mover el índice delantero sin desplazar todos los elementos. Al sobrepasar el extremo volvemos a cero. La operación «módulo 4» da el resto de dividir por 4. Usaremos una variable que cuenta elementos, de modo que se pueden utilizar los cuatro huecos.
| Acción | Estado de la cola |
| Encolar A, B y C | Ocupan 0, 1 y 2. El frente es 0 y la próxima escritura es 3. |
| Retirar dos | Salen A y B. Queda C en 2. |
| Añadir D y E | D entra en 3. E entra en (3 + 1) módulo 4 = 0. |
| Leer en orden de salida | C, D, E. En memoria E está antes que C, pero el frente sigue siendo 2. |
Si el siguiente hueco de escritura coincide con el de lectura, el contador distingue vacía y llena. También se puede reservar un hueco libre y cambiar el criterio de lleno. Entonces una capacidad física de cuatro admite tres valores.
> Un historial de llamadas pendientes de retorno utiliza pila. Los trabajos por turno utilizan cola. Si quien tenga el vencimiento más próximo debe salir primero, interesa una cola de prioridad con clave mínima.

## Tablas de dispersión y colisiones
Una **función de dispersión** o hash transforma una clave en una posición inicial de tabla. Dos claves distintas pueden producir la misma posición. Eso es una **colisión**. Para recuperar un registro hay que comprobar la clave, incluso cuando coincide el valor de dispersión.
### Insertar 12, 19 y 26
Se usan siete casillas, del 0 al 6, y como función el resto de dividir la clave por 7. Las tres claves dan 5. Con encadenamiento, la posición 5 apunta a una colección donde se conservan las tres. Con direccionamiento abierto se buscan otras posiciones dentro de la propia tabla.
| Sondeo | Cómo busca hueco |
| Lineal | Prueba posiciones consecutivas, volviendo al principio. Se ocupan 5, 6 y 0. Puede crear grupos de casillas ocupadas. |
| Cuadrático | Usa desplazamientos con términos cuadráticos. La cobertura de la tabla depende de los parámetros y del tamaño. |
| Doble dispersión | Una segunda función determina el salto. Para recorrer toda la tabla, el salto y el tamaño deben ser primos entre sí. |
Si se borra 19 en el ejemplo lineal y se declara su casilla «nunca usada», una búsqueda de 26 puede detenerse prematuramente. Una marca de borrado permite continuar. Otra solución es reorganizar el tramo afectado.
El **factor de carga** es el número de elementos dividido por el de casillas. Con buena dispersión y carga controlada se espera coste constante para una búsqueda. En el peor caso puede ser lineal. Con encadenamiento la carga puede superar uno.
> Para una igualdad por número de expediente, considera dispersión. Para recorrer números consecutivos entre dos límites, interesa una estructura que mantenga orden.

## Árboles y recorridos a mano
Un **árbol enraizado** tiene una raíz y cada nodo restante tiene un único padre. Los hijos de un nodo encabezan subárboles. Una hoja carece de hijos. La profundidad cuenta aristas desde la raíz y la altura del árbol es la mayor profundidad. Aquí un árbol con solo la raíz tiene altura cero.
En un árbol binario cada nodo tiene a lo sumo dos hijos diferenciados, izquierdo y derecho. En uno estricto cada nodo interno tiene dos hijos. En uno perfecto todas las hojas están al mismo nivel y cada nodo interno tiene dos hijos. En uno completo el último nivel puede quedar incompleto y se llena de izquierda a derecha.
### Reconstruye este ejemplo
La raíz es 8. Su hijo izquierdo es 3 y el derecho 10. De 3 cuelgan 1 a la izquierda y 6 a la derecha. De 10 solo cuelga 14 a la derecha. Primero dibuja estas cinco aristas. Después decide en qué momento visitas la raíz de cada subárbol.
| Recorrido | Regla y resultado |
| Preorden | Raíz, izquierda, derecha. 8, 3, 1, 6, 10, 14. |
| Inorden | Izquierda, raíz, derecha. 1, 3, 6, 8, 10, 14. |
| Postorden | Izquierda, derecha, raíz. 1, 6, 3, 14, 10, 8. |
| Por niveles | Se utiliza una cola. 8, 3, 10, 1, 6, 14. |
> Tiene seis nodos, cinco aristas y altura dos. El inorden sale creciente porque se ha respetado el orden de búsqueda. Un árbol binario cualquiera no tiene por qué producir esa secuencia.

## Buscar por orden y conservar el equilibrio
En un **árbol binario de búsqueda** con claves distintas, todas las del subárbol izquierdo son menores que la raíz y todas las del derecho son mayores. La condición se cumple recursivamente. Para claves duplicadas se debe decidir, por ejemplo, si se almacena una colección en cada nodo.
### Buscar, insertar y borrar
Con la raíz 8 y los hijos 3 y 10 del ejemplo anterior, para buscar 6 se baja a 3 y después a su hijo derecho 6. Para insertar 5 se sigue el mismo recorrido y se añade a la izquierda de 6. En cada paso se descarta un subárbol.
| Nodo que se borra | Operación |
| Hoja | Se elimina el enlace que la alcanza. |
| Con un hijo | Se enlaza su padre con ese hijo. Al borrar la raíz, el hijo pasa a ocuparla. |
| Con dos hijos | Una opción es sustituir su contenido por el del menor nodo de la derecha y eliminar después ese nodo. También sirve el mayor de la izquierda. |
El coste depende de la altura. Insertar 1, 2, 3, 4 y 5 en ese orden sin reequilibrar forma una cadena de altura cuatro. En el peor caso la búsqueda es lineal.
Un árbol **AVL**, por Adelson-Velski y Landis, mantiene una diferencia de alturas de como máximo uno entre los dos subárboles de cada nodo. Las rotaciones restauran el equilibrio sin cambiar el inorden. Un árbol rojinegro emplea reglas de color para acotar la altura. Ambos mantienen búsqueda, inserción y borrado en O(log n).
> Si se insertan 3, 2 y 1 en un AVL, una rotación simple a la derecha deja 2 en la raíz y 1 y 3 como hijos. La secuencia ordenada sigue siendo 1, 2, 3.

## Montículos para extraer el siguiente
Un **montículo binario** o heap es un árbol binario completo con una regla local. En un montículo de mínimos cada padre es menor o igual que sus hijos. El mínimo está en la raíz. En uno de máximos se invierte la desigualdad. Dos hermanos no tienen por qué estar ordenados entre sí.
### Representación sin enlaces
Se almacenan los nodos por niveles en un vector con origen cero. Para una posición i, los hijos ocupan 2i + 1 y 2i + 2, si existen. El padre de un elemento distinto de la raíz está en la parte entera de (i − 1) / 2.
| Operación sobre 2, 5, 3, 9, 7 | Resultado |
| Insertar 1 | Se añade en la posición 5. Sube intercambiándose primero con 3 y luego con 2. Queda 1, 5, 2, 9, 7, 3. |
| Extraer el mínimo | Sale 1. Se sube el último valor, 3, a la raíz. Se intercambia con el menor hijo, 2. Queda 2, 5, 3, 9, 7. |
Consultar el mínimo es constante. Insertar o extraer cuesta O(log n) en el peor caso porque se recorre como máximo la altura. Construir de abajo arriba reajustando desde el último nodo interno cuesta O(n). La mayoría de los nodos están cerca de las hojas y apenas bajan.
> En el vector inicial, el 3 queda a la derecha del 5. La estructura respeta el orden entre cada padre y sus hijos, pero una búsqueda binaria sobre el vector sería incorrecta. Encontrar una clave arbitraria puede requerir recorrer n elementos.

## Grafos y representaciones
Un **grafo** es un conjunto de vértices y aristas. Los vértices pueden ser oficinas. Una arista representa una conexión. Si existe un sentido de circulación, se emplean arcos dirigidos. Si se anotan distancias, hay pesos. El grado de un vértice no dirigido cuenta las incidencias de aristas. En uno dirigido se distinguen entrada y salida.
### Cuánto se guarda
Denotemos por V el número de vértices y por E el número de aristas. En un grafo simple no dirigido sin bucles caben V(V − 1) / 2 aristas. Cada par de vértices distintos admite una. Con cuatro oficinas el máximo es seis.
| Representación | Coste y uso |
| Matriz de adyacencia | Una celda por par. Ocupa Θ(V²) y permite comprobar en O(1) si hay arco de u a v. Para listar vecinos se inspecciona una fila de V celdas. |
| Listas de adyacencia | Una colección de vecinos por vértice. Ocupan Θ(V + E). En el no dirigido cada arista figura normalmente dos veces. Son adecuadas si hay pocas conexiones. |
| Lista de aristas | Registra extremos y, si procede, peso. Facilita ordenar aristas por coste, pero para localizar vecinos sin índice puede ser necesario recorrer la lista. |
Un **camino** enlaza vértices mediante aristas. Un ciclo vuelve al origen. Un grafo no dirigido es conexo si hay camino entre cada par de vértices. Un árbol no dirigido es conexo y carece de ciclos. Con V vértices tiene V − 1 aristas.
> Una matriz cuadrada de 10.000 oficinas tiene cien millones de celdas aunque solo existan unas pocas rutas por oficina. Que consultar una celda sea rápido no elimina el coste de almacenarlas.

## Recorrer, encontrar rutas o conectar la red
En un recorrido se marcan los vértices descubiertos para no repetir indefinidamente un ciclo. En listas de adyacencia, explorar el grafo entero cuesta O(V + E). Para alcanzar componentes desconectados hay que reiniciar desde vértices aún sin visitar.
| Algoritmo | Pregunta que responde |
| Búsqueda en anchura (BFS) | Una cola explora por niveles. Encuentra caminos con el mínimo número de aristas desde el origen. |
| Búsqueda en profundidad (DFS) | Una pila, explícita o de llamadas, lleva una rama hasta el fondo y permite retroceder. Sirve para examinar ciclos y dependencias. |
| Dijkstra | Obtiene distancias mínimas desde un origen con pesos no negativos. Va fijando la menor distancia provisional y mejora las de sus vecinos. |
| Bellman-Ford | Admite aristas negativas y puede detectar ciclos negativos alcanzables desde el origen. En los vértices afectados no existe distancia mínima finita. |
| Prim y Kruskal | Minimizan el peso total para conectar un grafo no dirigido conexo. Prim amplía un árbol. Kruskal añade aristas de menor peso que no formen ciclo. |
### Mismas aristas, dos objetivos
Hay carreteras de A a B de coste 3, de A a C de coste 4 y de B a C de coste 2, utilizables en ambos sentidos. Desde A, los caminos mínimos a B y C son los directos. Las dos carreteras suman 7. Para conectar las tres oficinas al menor coste bastan A-B y B-C, que suman 5. Por ellas, llegar de A a C ahora cuesta 5.
> Un orden topológico sitúa cada prerrequisito antes de su dependiente. Existe para grafos dirigidos sin ciclos. Si dos tareas se exigen mutuamente, no se puede ordenar así el conjunto.

## Del registro lógico al bloque físico
Un **fichero** conserva información en almacenamiento persistente. El programa puede interpretarlo como una secuencia de bytes o como registros. Un **registro** agrupa los campos de una entidad, por ejemplo número, fecha y unidad. Un bloque es la unidad en que supondremos que se transfiere información entre almacenamiento y memoria.
Con registros de longitud fija se calcula una posición a partir del tamaño y el ordinal cuando están contiguos. Con longitud variable suele hacer falta una longitud explícita, separadores o un directorio de posiciones. Un registro puede quedar entero en un bloque o permitirse que cruce un límite.
### Calcular los bloques necesarios
Hay 1.000 registros de 100 bytes y bloques de 512 bytes, sin cabeceras ni información adicional. Si los registros deben caber enteros, el **factor de bloqueo** es la parte entera de 512 / 100, es decir, cinco registros por bloque.
| Supuesto | Resultado |
| Registros sin partir | 1.000 / 5 = 200 bloques. En cada uno se desaprovechan 12 bytes. El desperdicio total es de 2.400 bytes. |
| Flujo continuo que permite partir registros | 100.000 / 512 = 195,3125. Se redondea hacia arriba a 196 bloques. En un sistema real habría que contar los metadatos de fragmentación. |
| Sin partir, pero con 16 bytes de cabecera por bloque | Quedan 496 bytes útiles. Caben cuatro registros enteros. Hacen falta 250 bloques. |
> Para saber cuántos registros caben redondea hacia abajo. Para saber cuántos bloques debes reservar redondea hacia arriba. Primero descuenta cabeceras y comprueba si el enunciado permite partir registros.

## Organización y forma de acceso
La **organización** define cómo se disponen los registros. El **modo de acceso** describe cómo se solicitan. Un fichero con índice puede recorrerse secuencialmente y también consultarse por clave. Un fichero secuencial no tiene por qué estar ordenado por la clave que interesa buscar.
| Organización | Ventaja y coste |
| Por llegada o montón de registros | Añadir al final suele ser sencillo. Buscar una clave sin índice puede obligar a recorrer todo el fichero. |
| Secuencial ordenada | Favorece barridos, intervalos y fusiones por esa clave. Insertar manteniendo el orden puede exigir mover registros o usar espacio de desbordamiento. |
| Relativa o directa por posición | Un número relativo identifica un hueco. Es eficiente si se conoce el ordinal y puede desperdiciar espacio si hay muchos huecos. |
| Dispersa | Se calcula un cubo a partir de la clave. Favorece igualdad. Las colisiones exigen tratamiento y el orden lógico no se conserva. |
| Secuencial indexada | Un índice orienta hacia el bloque correspondiente. Combina recorrido y acceso por clave a cambio de mantener información adicional. |
### Organizaciones en IBM
En el método de acceso al almacenamiento virtual **VSAM** de IBM, un fichero ESDS conserva secuencia de entrada y permite localización por dirección relativa de byte. Un KSDS ordena por clave y dispone de índice. Un RRDS se organiza por número relativo de registro. Un LDS es un conjunto lineal direccionable por bytes.
> Para emitir todos los recibos de cada mes, un recorrido secuencial puede ser mejor que miles de búsquedas independientes. Para abrir solo el recibo 734 conviene disponer de una vía de acceso directa o indexada.

## Índices y árboles de varias vías
Un **índice** contiene valores de clave y referencias que permiten evitar parte del recorrido de datos. Un índice denso ofrece entrada para cada valor buscable, con referencias a todos sus registros. Uno disperso puede guardar solo la primera clave de cada bloque cuando el fichero se ordena por esa clave.
### Ejemplo de índice disperso
Tres bloques comienzan en 100, 150 y 230. Para buscar 178 se toma la mayor entrada que no excede 178. Es 150. Se consulta ese bloque y se comprueba si 178 existe. El índice acota la zona. No demuestra que exista un registro con esa clave.
| Estructura | Dónde buscar |
| Método de acceso secuencial indexado (ISAM) clásico | El índice principal se construye sobre datos ordenados. Las altas pueden acabar en áreas de desbordamiento. Si crecen las cadenas, interesa reorganizar. |
| Árbol B | Cada nodo puede separar muchas ramas. Mantiene las hojas a la misma profundidad y puede contener referencias a datos en nodos internos y hojas. |
| Árbol B+ | Los nodos internos orientan mediante separadores. Las entradas de datos quedan en las hojas, habitualmente enlazadas para recorrer rangos. |
Para minimizar lecturas se intenta que un nodo quepa en un bloque y permita elegir entre muchas ramas. En árboles B y B+ un nodo lleno puede dividirse al insertar. Ante falta de ocupación al borrar, se redistribuyen entradas o se fusionan nodos.
> Un índice secundario ofrece otra ruta, por ejemplo municipio, aunque el fichero se ordene por número. Cada índice añade espacio y coste de actualización. Pregunta siempre qué consultas acelera.

## Estrategias para diseñar algoritmos
Antes de programar se concreta la entrada admitida, la salida buscada y cuándo termina el proceso. Luego se decide si se puede descartar trabajo sin perder la solución.
| Estrategia | Idea y ejemplo |
| Fuerza bruta | Examina todas las posibilidades pertinentes. Para encontrar el par de importes más cercano, comparar cada par requiere n(n − 1) / 2 comparaciones. |
| Divide y vencerás | Resuelve subproblemas más pequeños y combina resultados. La ordenación por mezcla ordena dos mitades y las fusiona. |
| Voraz | Elige en cada paso la opción local preferida y no la reconsidera. Necesita una justificación de que esa elección permite alcanzar un óptimo global. |
| Programación dinámica | Reutiliza soluciones de subproblemas repetidos. Puede guardar resultados al pedirlos, mediante memoización, o llenar una tabla desde los casos pequeños. |
### Por qué «primero la mayor» puede fallar
Se quieren obtener seis unidades con el menor número de monedas de 1, 3 y 4, sin límite de existencias. La elección voraz toma 4 y luego 1 y 1. Tres monedas. Dos monedas de 3 resuelven lo mismo con dos.
Para programación dinámica define C(x) como el mínimo para x. C(0) = 0. Para x positivo se prueba cada moneda que quepa y se suma uno al mejor resultado para el resto. Para 1, 2, 3, 4 y 5 se obtiene 1, 2, 1, 1 y 2. Para 6, el mínimo de 1 + C(5), 1 + C(3) y 1 + C(2) es 2.
> Aquí las cantidades pequeñas reaparecen al estudiar distintas opciones. Guardarlas evita repetir cálculos. Una solución voraz correcta para unas denominaciones puede fallar si cambian.

## Cuándo dejar de explorar una rama
Un problema de asignación puede representarse mediante un árbol de decisiones. En cada nivel se elige una tarea más. Una rama representa una solución parcial. **Podar** consiste en justificar que ya no hace falta completarla.
### Vuelta atrás o backtracking
Se buscan turnos, uno por persona. Si una elección asigna la misma persona a dos puestos simultáneos, ya incumple una condición. Se deshace esa elección y se intenta otra. La razón para podar es que ninguna extensión del estado actual respetará todas las reglas.
### Ramificación y acotación
Para minimizar un coste conservamos el valor de la mejor solución completa conocida. Es una cota superior del óptimo. Para cada rama calculamos una cota inferior válida de lo que costaría terminarla. Si ni en el caso más favorable puede mejorar el resultado, se descarta.
| Rama cuando ya se conoce una solución de 17 | Decisión si basta un óptimo |
| Se han gastado 13 y hacen falta como mínimo 5 más | El mejor coste posible es al menos 18. Se poda aunque la asignación sea factible. |
| Se han gastado 11 y hacen falta como mínimo 4 más | La cota es 15. Se explora. Puede que la rama termine costando más de 17. |
| La cota inferior es exactamente 17 | No puede mejorar la solución. Si se piden todas las soluciones óptimas, hay que conservar la posibilidad de empate. |
> La vuelta atrás suele ilustrarse con restricciones. La ramificación y acotación usa además el objetivo y las cotas. En ambas estrategias puede quedar un número exponencial de alternativas en el peor caso.

## Buscar en una secuencia
La búsqueda **secuencial** comprueba elementos de uno en uno. Sirve sin orden previo. Si la clave está una sola vez y cada posición es igualmente probable, una búsqueda con éxito requiere de media (n + 1) / 2 comprobaciones. Si no está y no hay más información, hay que comprobar las n.
### Búsqueda binaria
En un vector ordenado se compara la clave con el elemento central y se descarta la mitad incompatible. La propiedad que se mantiene después de cada paso, llamada **invariante**, es que, si la clave aparece, queda alguna aparición en el intervalo aún no descartado.
Busca 23 en 3, 5, 9, 12, 16, 23, 31 y 41. Numeramos de 0 a 7. Los extremos están incluidos y al calcular el punto medio redondeamos hacia abajo.
| Intervalo | Comparación y decisión |
| 0 a 7 | Centro 3, valor 12. Como 23 es mayor, el nuevo límite inferior es 4. |
| 4 a 7 | Centro 5, valor 23. Se ha encontrado la clave en la sexta posición. |
Si buscáramos 22, en el segundo paso quedarían los límites 4 y 4. Se examinaría 16 y se avanzaría a 5. Como 5 supera al límite superior 4, el intervalo estaría vacío y concluiríamos que 22 no aparece.
> O(log n) comparaciones dan tiempo logarítmico cuando se accede al centro en coste constante. En una lista enlazada llegar repetidamente al centro tiene otro coste. Con duplicados, encontrar cualquier coincidencia y encontrar la primera requieren criterios de parada distintos.

## Ordenar y saber qué se conserva
Ordenar consiste en disponer elementos según una relación, por ejemplo por municipio y, dentro de cada municipio, por fecha. Una ordenación **estable** mantiene el orden relativo previo de las claves iguales. Una ordenación en el propio vector procura evitar una segunda colección proporcional al tamaño de la entrada.
### Un ejemplo que distingue tres métodos
Cada letra identifica un registro. El número es su clave de ordenación. Se parte de 3A, 3B y 1C. Si se conserva el orden entre los dos treses, el resultado será 1C, 3A, 3B.
| Método elemental | Qué hace en su versión habitual |
| Selección | Busca el mínimo de lo que queda y lo intercambia con el primero. Al intercambiar 1C y 3A quedan 1C, 3B, 3A. Puede perder estabilidad. Hace Θ(n²) comparaciones incluso con datos ordenados. |
| Inserción | Amplía un prefijo ordenado insertando cada nuevo elemento en su sitio. Al desplazar solo claves mayores, conserva 3A antes de 3B. Mejor caso lineal y peor cuadrático. |
| Burbuja | Compara vecinos e intercambia solo si están invertidos. Es estable con ese criterio. Una bandera que detecta una pasada sin intercambios permite terminar en tiempo lineal si ya estaba ordenado. Peor caso cuadrático. |
El método de **Shell** aplica inserciones entre posiciones separadas por saltos decrecientes hasta llegar al salto uno. Suele perder la estabilidad. Sus cotas dependen de la sucesión de saltos.
> Si primero se ordena por fecha y luego de forma estable por municipio, la clave principal final es el municipio. Entre registros del mismo municipio se conserva el orden de fechas.

## Mezcla, ordenación rápida y montículo
Para ordenar 7, 2, 5 y 1 por **mezcla** o mergesort se divide hasta obtener elementos sueltos. Las dos primeras mezclas producen 2, 7 y 1, 5. Para fusionarlas se compara la cabeza de cada secuencia pendiente. Se copia 1, luego 2, después 5 y queda 7. Elegir primero la parte izquierda en caso de empate mantiene la estabilidad.
### Qué hace el pivote
La **ordenación rápida** o quicksort selecciona un pivote y particiona. Piensa en 5 como pivote. Quedan 2 y 1 a un lado y 7 al otro. Ahora se ordenan esas partes. Con divisiones equilibradas se recorren unos log n niveles con trabajo lineal total por nivel.
Si cada pivote resulta ser el menor y se deja el resto en una única parte, los tamaños pendientes son n − 1, n − 2 y así sucesivamente. La suma de comparaciones de esas particiones es cuadrática. Aleatorizar la elección mejora la garantía en esperanza, pero deja abierta esa posibilidad.
| Implementación usual sobre vector | Tiempo y almacenamiento auxiliar |
| Mergesort | Θ(n log n) en el peor caso. Estable con desempate correcto. Suele reservar un vector auxiliar de tamaño lineal. |
| Quicksort | Θ(n log n) esperado con pivotes aleatorios y claves distintas. Θ(n²) en el peor caso. La partición en el vector suele ser inestable. La pila recursiva ingenua puede alcanzar O(n). |
| Heapsort | Construye un montículo de máximos y desplaza cada máximo al final. Peor caso Θ(n log n). Versión iterativa con espacio auxiliar constante. Habitualmente inestable. |
> La pregunta 28 del bloque III de ingreso libre de 2013 especifica el peor caso de quicksort. Esa precisión excluye contestar con el coste esperado.

## Ordenar sin comparar todos los pares
Para n claves distintas hay n factorial órdenes posibles. Un algoritmo que solo obtiene información mediante comparaciones binarias debe distinguirlos. Un árbol de decisiones de altura h tiene como máximo 2 elevado a h hojas. Por tanto, en el peor caso se necesitan al menos del orden de n log n comparaciones para ordenar en general.
### Cuándo se puede ir más deprisa
Si la clave es un entero pequeño puede usarse como posición de una tabla. Ese método aprovecha información adicional sobre el dominio. Por eso el límite anterior no impide una ordenación lineal bajo condiciones adecuadas.
| Método | Supuesto y coste |
| Por conteo o counting sort | Cuenta apariciones en un rango de k valores. Tiempo Θ(n + k). La versión estable calcula posiciones acumuladas y suele emplear un vector de salida. |
| Por dígitos o radix sort | En la versión que comienza en el dígito menos significativo, cada pasada debe ser estable. Con d posiciones y conteo de base k, el tiempo es Θ(d × (n + k)). |
| Por cubos o bucket sort | Distribuye elementos por intervalos y ordena cada cubo. Puede acercarse al coste lineal esperado si hay buen reparto. Acumular todo en un cubo puede anular la ventaja. |
### Dos pasadas con unidades y decenas
Partimos de 21, 12, 11, 22. Al ordenar establemente por unidades queda 21, 11, 12, 22. Al ordenar establemente por decenas queda 11, 12, 21, 22. La segunda pasada ha mantenido el orden de unidades dentro de cada decena.
> Para cien claves repartidas por un rango de miles de millones, reservar un contador por valor posible puede resultar prohibitivo. Evalúa k además de n.

## Si los datos no caben en memoria
La **ordenación externa** utiliza almacenamiento secundario para manejar un conjunto mayor que la memoria disponible. Interesa reducir las lecturas y escrituras de bloques. Una mezcla de varias vías permite trabajar sobre secuencias ya ordenadas leyendo una parte de cada una.
### Caso resuelto
Un fichero ocupa 100 bloques. Caben cinco bloques en memoria. Primero se cargan cinco, se ordenan y se escriben como una secuencia ordenada independiente. Se repite hasta producir 20 secuencias. Suponemos que no se utilizan técnicas para alargar estas secuencias iniciales.
De los cinco espacios de memoria se reserva uno para salida. Quedan cuatro para entrada, por lo que pueden mezclarse hasta cuatro secuencias a la vez. Se emite siempre el menor elemento pendiente entre sus cabeceras. Al agotar un bloque se lee el siguiente de esa secuencia.
| Fase | Secuencias resultantes |
| Generación inicial | 100 / 5 = 20. |
| Primera pasada de mezcla | 20 / 4 = 5. |
| Segunda pasada de mezcla | Se mezclan cuatro y queda otra. Hay dos. |
| Tercera pasada de mezcla | Se obtiene el fichero final. |
Si en cada fase se leen y escriben **todos** los bloques, incluida la copia de las secuencias que quedan solas, hay cuatro fases de 100 lecturas y 100 escrituras. En total, 800 transferencias. Si se evita copiar una secuencia sobrante o se entrega directamente la salida a otro proceso, cambia la cuenta.
> Distingue el número de pasadas de mezcla, tres, del total de fases con generación inicial, cuatro. El número de vías también cambia al reservar memoria para la salida.

## Resolver el supuesto del registro
Volvamos al registro inicial. Una unidad recibe escritos durante el día, atiende por turno, permite consultar el número exacto y publica una relación por municipio en la que debe mantenerse el orden de llegada entre iguales.
| Necesidad | Elección y motivo |
| Conservar los originales | Fichero de altas por llegada. Un identificador estable permite referenciar cada registro desde otras estructuras. |
| Servir por turno | Cola de identificadores. Si cambia la regla y manda el vencimiento, sustituirla por una cola de prioridad y desempatar por llegada. |
| Consultar un número exacto | Índice de dispersión para igualdad, comprobando la clave real. |
| Listar también todos los números de una semana | Si la consulta es un intervalo por número, interesa un índice ordenado. Si se filtra por fecha, examina un índice sobre fecha y número. |
| Preparar la relación | Leer por llegada y ordenar establemente por municipio. Si no cabe en memoria, usar mezcla externa conservando el orden en empates. |
### El error aparece al combinar decisiones
Un programador extrae primero todos los registros de una tabla de dispersión y luego aplica una ordenación estable por municipio. El orden preservado será el de extracción de esa tabla. Puede haberse perdido el de llegada. Para recuperarlo se lee la secuencia original o se ordena por la pareja municipio y ordinal de entrada.
### Cómo comprobarlo
Prueba una colección vacía, un solo registro, varias claves iguales y el número que no existe. Provoca una colisión, borra la primera clave y busca la segunda. Comprueba que cada alta queda localizable y que una retirada de la cola no borra el original.
> Una solución correcta debe conservar las relaciones que exige el enunciado incluso cuando la operación individual funciona perfectamente.

## Ponte a prueba
**1.** En una lista simplemente enlazada se conoce el nodo tras el que insertar, con memoria ya reservada. ¿Cuánto cuesta enlazar? A. Θ(1). B. Θ(log n). C. Θ(n). D. Θ(n²).
**2.** Un árbol de búsqueda recibe 5, 2, 8, 1, 3, sin rotaciones. ¿Cuál es su postorden? A. 1, 2, 3, 5, 8. B. 5, 2, 8, 1, 3. C. 1, 3, 2, 8, 5. D. 5, 2, 1, 3, 8.
**3.** Un fichero tiene 101 registros de 90 bytes, sin fragmentación. Cada bloque de 512 bytes reserva 32 de cabecera. ¿Cuántos bloques hacen falta? A. 18. B. 19. C. 20. D. 21.
**4.** Se necesita estabilidad y un tiempo O(n log n) en el peor caso en un vector de claves arbitrarias. Cabe otro vector. ¿Qué versión clásica elegirías? A. Quicksort. B. Mergesort. C. Heapsort. D. Selección directa.
### Corrección razonada
**1 · A.** Bastan cambios de enlaces. Buscar antes una posición arbitraria podría costar tiempo lineal, pero el nodo ya está localizado.
**2 · C.** Se visitan 1 y 3 antes de su padre 2. Después llega 8 y se termina por la raíz 5. Las otras opciones son inorden, niveles y preorden.
**3 · D.** Quedan 480 bytes útiles. Caben cinco registros enteros. Veinte bloques alojan cien y el registro restante exige otro bloque.
**4 · B.** La mezcla que ante empate toma primero el registro de la izquierda respeta ambas condiciones. El montículo clásico pierde estabilidad y la ordenación rápida puede degenerar. Selección directa tiene coste cuadrático.

## Repaso
### Qué estructura pedirías
| Necesidad | Elección y límite |
| Deshacer la última acción | Pila. Último en entrar, primero en salir (LIFO). |
| Respetar turnos | Cola. Primero en entrar, primero en salir (FIFO). En una cola circular controla el contador o reserva un hueco. |
| Consultar una posición conocida | Vector, O(1). Insertar al principio puede desplazar n elementos. Añadir al final con duplicación de capacidad es O(1) amortizado. |
| Insertar después de un nodo conocido | Lista enlazada, O(1). Llegar al nodo puede costar O(n). |
| Buscar por igualdad | Dispersión, O(1) esperado con buena distribución y carga controlada. Peor caso O(n). |
| Mantener claves ordenadas | Árbol de búsqueda equilibrado, O(log n) por alta, baja o consulta. Sin equilibrio puede degenerar en cadena. |
| Ver y retirar el mínimo | Montículo de mínimos. Ver O(1), retirar O(log n), construir de abajo arriba O(n). |
**Tipo abstracto de datos.** Especifica qué operaciones se ofrecen y cómo se comportan. La estructura concreta determina su coste. Un diccionario puede implementarse con un árbol o una tabla de dispersión.
### Reconoce la colisión
Cadenas de elementos en un cubo, encadenamiento. Otra casilla de la misma tabla, direccionamiento abierto. Al borrar en un sondeo lineal hay que poder continuar hasta las claves desplazadas.
**Prueba rápida.** En un montículo con origen cero, ¿qué posiciones son hijas de 4? Las 9 y 10 si existen. ¿Y su padre? La posición 1.
> O es cota superior, Ω inferior, Θ ajustada. Describe aparte el caso. Promedio sobre casos y amortización sobre secuencias son análisis diferentes.

## Árboles, grafos y ficheros
### Pon la raíz donde corresponda
Preorden, raíz al principio. Inorden, entre izquierda y derecha. Postorden, al final. Por niveles, usa cola. Con raíz 7 e hijos 2 y 9, el postorden es 2, 9, 7. El inorden da claves crecientes si se cumple la propiedad de búsqueda con claves distintas.
| Pregunta | Respuesta |
| ¿Mínimo de saltos? | Anchura (BFS), cola. Profundidad (DFS) usa pila. Con listas de adyacencia el recorrido completo cuesta O(V + E) para V vértices y E aristas. |
| ¿Distancia mínima desde un origen? | Dijkstra con pesos no negativos. Bellman-Ford admite aristas negativas y detecta ciclos negativos alcanzables. |
| ¿Conectar al mínimo coste total? | Prim amplía un árbol. Kruskal toma aristas baratas sin formar ciclos. En un grafo conexo no dirigido se eligen V − 1 aristas. |
| ¿Ordenar prerrequisitos? | Orden topológico de un grafo dirigido sin ciclos. |
### Pista de almacenamiento
Secuencial por llegada, altas y barridos. Secuencial ordenado, intervalos y fusiones. Directo relativo, ordinal conocido. Dispersión, igualdad. Índice B+, separadores internos y entradas de datos en hojas enlazadas.
En almacenamiento virtual de IBM (VSAM), ESDS indica orden de entrada, KSDS clave, RRDS número relativo y LDS secuencia de bytes.
**Haz la cuenta.** Bloque de 1.024 bytes, cabecera 24 y registros indivisibles de 120. Caben ocho. Para 81 registros hacen falta once bloques.
> Tamaño útil dividido por registro, redondeo hacia abajo. Total de registros dividido por los que caben, redondeo hacia arriba. Cambia la cuenta si se permite partir registros.

## Búsqueda, ordenación y diseño
**Secuencial.** Hasta n comprobaciones. **Binaria.** Orden previo y descarte por mitades. Para tiempo O(log n) se necesita acceso eficiente al centro. Distingue hallar un duplicado de hallar el primero.
| Ordenación clásica en vector | Peor tiempo | Estabilidad habitual |
| Selección | Cuadrático, incluso con entrada ordenada. | Inestable por intercambio lejano. |
| Inserción | Cuadrático. Lineal si ya está ordenado. | Estable si solo desplaza mayores. |
| Burbuja | Cuadrático. Puede detenerse tras una pasada limpia. | Estable si no permuta iguales. |
| Mezcla | O(n log n). Suele usar memoria lineal extra. | Estable al desempatar por la izquierda. |
| Rápida | Cuadrático. Esperado O(n log n) con pivotes aleatorios y claves distintas. | Normalmente inestable. |
| Montículo | O(n log n). Espacio extra constante en la iterativa. | Normalmente inestable. |
**Conteo** depende del rango de claves. **Radix** desde las unidades necesita pasadas estables. **Shell** depende de los saltos. En ordenación externa cuenta una fase para crear secuencias y las pasadas para mezclarlas.
### Estrategias de diseño
Divide y vencerás resuelve partes y combina. Una estrategia voraz se compromete con la mejor elección local. Programación dinámica guarda resultados repetidos. Vuelta atrás deshace elecciones inviables. Si una cota demuestra que una rama no puede mejorar la mejor solución, se aplica ramificación y acotación.
> Con monedas de 1, 3 y 4, para pagar 6 la opción voraz usa tres monedas. Dos de 3 bastan. Una sola excepción desmonta la garantía de optimalidad.

## Fuentes
[Programa · IX.4](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24839)
[Open Data Structures](https://opendatastructures.org/ods-java/)
[NIST · Diccionario](https://xlinux.nist.gov/dads/)
[Búsqueda binaria](https://xlinux.nist.gov/dads/HTML/binarySearch.html)
[Acotación](https://xlinux.nist.gov/dads/HTML/branchNbound.html)
[MIT · Diseño](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2012/)
[Colas](https://docs.python.org/3/library/collections.html)
[Montículos](https://docs.python.org/3/library/heapq.html)
[Costes](https://algs4.cs.princeton.edu/cheatsheet/)
[Mezcla](https://algs4.cs.princeton.edu/22mergesort/)
[Quicksort](https://algs4.cs.princeton.edu/23quicksort/index.php)
[Rutas](https://algs4.cs.princeton.edu/44sp/index.php)
[Prim](https://algs4.cs.princeton.edu/code/javadoc/edu/princeton/cs/algs4/PrimMST.html)
[IBM · VSAM](https://www.ibm.com/docs/en/zos/3.2.0?topic=organizations-vsam-data-sets)
[Índices](https://www.postgresql.org/docs/18/indexes-types.html)
[Árboles B+](https://opendsa-server.cs.vt.edu/ODSA/Books/vt/cs5040/spring-2023/TR_500_PM/html/BTree.html)
[Mezcla externa](https://opendsa-server.cs.vt.edu/ODSA/Books/CS3S26masterslides/html/ExternalSorting.html)
