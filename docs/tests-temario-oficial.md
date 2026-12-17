# Tests por tema oficial

Cada tema del mapa ofrece un test de hasta 10 preguntas distintas con confianza
alta. No usa el campo `topic` original ni las copias importadas de cada examen.
La asignación sigue siendo provisional: confianza alta no equivale a revisión
humana. Las bandas media, baja y sin_asignar quedan fuera de estos tests.

El servidor valida tema y tamaño, baraja el conjunto, comprueba que las preguntas
sigan activas y tengan opciones, y crea una sesión con el perfil activo. Si hay
menos preguntas disponibles, usa las disponibles; si no hay ninguna, no crea
una sesión. Las consultas se hacen por lotes pequeños para evitar límites REST.

Se reutiliza el flujo de tests existente: aviso de sesión en curso, guardado,
reanudación, envío y resultados. La configuración oficial se guarda en el
borrador para mantener el aviso al reanudar. No hay migración, cambios de RLS,
nuevas vistas de rendimiento personal ni material de estudio redactado.

Pruebas: cobertura del conjunto por los 57 temas; exclusión de otras bandas y
copias; límites, validación y creación de sesión con perfil/configuración;
rechazo de conjuntos vacíos; pruebas existentes y compilación de producción.

## Varios temas en un mismo test (dic. 2026)

"Entrenar por tema" deja marcar varios temas con casillas (y vaciar la
selección). El servidor reparte las preguntas de forma equitativa entre los
temas elegidos y, si un tema se queda corto, completa el resto con los demás.
Sigue usando solo confianza alta y respeta el tamaño pedido (10, 25 o 50). El
orden final se baraja para que los temas no salgan agrupados.

Enlaces: `?mode=official-topic&topic=I.1` sigue valiendo para un tema. Para
varios se usa el mismo parámetro con comas (`topic=I.1,II.3`) o repetido
(`topic=I.1&topic=II.3`). Al leerlo se descartan los temas desconocidos y los
duplicados, así que un enlace viejo o mal escrito no rompe la página. Los
enlaces que generan la página del temario oficial, el panel y la lista de
repaso no cambian.

Métrica: el test se guarda con el mismo modo `official_topic`, de modo que
sigue fuera de las métricas generales de entrenamiento (sesiones y precisión
global). Los resultados por tema no se guardan por sesión: se calculan desde
los intentos, atribuyendo cada pregunta a su tema de origen. Un test de varios
temas suma a cada tema solo las preguntas que le tocan, sin duplicar cobertura,
y las métricas de un solo tema no cambian.

Pruebas: un tema, varios temas (reparto 5/5 en un test de 10), tema con menos
preguntas que su cuota (se completa con los demás), selección vacía y tema
desconocido dentro de la lista; más el parseo de enlaces (un tema, comas,
parámetro repetido, duplicados y temas inexistentes).
