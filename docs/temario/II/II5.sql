-- GSI A2 · II.5 · Cinco solicitudes y tres oficinas
-- Ejecuta este archivo sobre una base vacía de SQLite 3.39 o posterior.
-- Con el cliente de consola se puede usar sqlite3 -header -column :memory: < II5.sql
-- La condición de versión se debe a las uniones RIGHT y FULL del ejercicio 2.
-- Antes de cada consulta, predice la salida y comprueba qué sucede con 102, 105 y Sur.

PRAGMA foreign_keys = ON;

CREATE TABLE Oficina (
    codigo INTEGER PRIMARY KEY,
    nombre VARCHAR(40) NOT NULL UNIQUE
);
CREATE TABLE Solicitud (
    id INTEGER PRIMARY KEY,
    oficina INTEGER REFERENCES Oficina(codigo),
    dias INTEGER CHECK (dias >= 0)
);

INSERT INTO Oficina (codigo, nombre) VALUES
    (10, 'Centro'), (20, 'Norte'), (30, 'Sur');
INSERT INTO Solicitud (id, oficina, dias) VALUES
    (101, 10, 5), (102, 10, NULL), (103, 20, 9), (104, 20, 5), (105, NULL, 2);

-- 1. Ambos extremos están incluidos. Desempata por id para obtener 103, 101, 104.
SELECT id, dias AS espera
FROM Solicitud
WHERE dias BETWEEN 5 AND 9
ORDER BY dias DESC, id ASC;

-- 2. Espera 15, 4, 5, 5 y 6 filas. Las dos uniones de cinco filas
-- conservan elementos diferentes. Prueba a mostrar cada pareja cambiando el tipo
-- de unión en el SELECT siguiente.
SELECT 'Producto' AS operacion, COUNT(*) AS filas FROM Oficina CROSS JOIN Solicitud
UNION ALL
SELECT 'Interior', COUNT(*) FROM Oficina o INNER JOIN Solicitud s ON o.codigo = s.oficina
UNION ALL
SELECT 'Izquierda', COUNT(*) FROM Oficina o LEFT JOIN Solicitud s ON o.codigo = s.oficina
UNION ALL
SELECT 'Derecha', COUNT(*) FROM Oficina o RIGHT JOIN Solicitud s ON o.codigo = s.oficina
UNION ALL
SELECT 'Completa', COUNT(*) FROM Oficina o FULL OUTER JOIN Solicitud s ON o.codigo = s.oficina;

SELECT o.nombre, s.id
FROM Oficina o LEFT JOIN Solicitud s ON o.codigo = s.oficina
ORDER BY o.codigo, s.id;

-- 3. Primero se conservan las tres oficinas. Después solo queda Norte con la 103.
SELECT o.codigo, s.id FROM Oficina o
LEFT JOIN Solicitud s ON o.codigo = s.oficina AND s.dias > 5
ORDER BY o.codigo;

SELECT o.codigo, s.id FROM Oficina o
LEFT JOIN Solicitud s ON o.codigo = s.oficina
WHERE s.dias > 5 ORDER BY o.codigo;

-- 4. Sur tiene una fila de resultado y cero altas. Una solicitud no tiene oficina.
SELECT o.codigo, COUNT(*) AS filas, COUNT(s.id) AS altas, COUNT(s.dias) AS medidas
FROM Oficina o LEFT JOIN Solicitud s ON o.codigo = s.oficina
GROUP BY o.codigo ORDER BY o.codigo;

-- 5. La media de los cuatro valores conocidos vale 5,25. Si se atribuye
-- espera cero al pendiente, la media de las cinco filas pasa a 4,2.
SELECT COUNT(*), COUNT(dias), COUNT(DISTINCT dias), SUM(dias), AVG(dias)
FROM Solicitud;
SELECT AVG(COALESCE(dias, 0)) AS media_con_ceros FROM Solicitud;

-- 6. Solo Norte tiene dos esperas conocidas. Solo la 103 supera la media general.
SELECT oficina, AVG(dias) AS media
FROM Solicitud WHERE oficina IS NOT NULL GROUP BY oficina
HAVING COUNT(dias) >= 2 ORDER BY media DESC, oficina;
SELECT id FROM Solicitud WHERE dias > (SELECT AVG(dias) FROM Solicitud);

-- 7. Las tres consultas devuelven respectivamente 30, ninguna fila y 30.
-- La segunda incluye el nulo de la 105 entre los valores comparados.
SELECT o.codigo FROM Oficina o
WHERE NOT EXISTS (SELECT 1 FROM Solicitud s WHERE s.oficina = o.codigo);
SELECT codigo FROM Oficina WHERE codigo NOT IN (SELECT oficina FROM Solicitud);
SELECT codigo FROM Oficina
WHERE codigo NOT IN (SELECT oficina FROM Solicitud WHERE oficina IS NOT NULL);

-- 8. Dos sedes tienen dos altas. La ventana mantiene las cuatro solicitudes asignadas.
WITH Totales AS (
    SELECT oficina, COUNT(*) AS n FROM Solicitud
    WHERE oficina IS NOT NULL GROUP BY oficina
)
SELECT oficina FROM Totales WHERE n = 2 ORDER BY oficina;
SELECT id, AVG(dias) OVER (PARTITION BY oficina) AS media
FROM Solicitud WHERE oficina IS NOT NULL ORDER BY id;

-- 9. Los dos cincos tienen rango 2. El último rango es 4 o 3 según la función.
SELECT id, dias,
       ROW_NUMBER() OVER (ORDER BY dias DESC, id) AS numero,
       RANK() OVER (ORDER BY dias DESC) AS rango,
       DENSE_RANK() OVER (ORDER BY dias DESC) AS rango_denso
FROM Solicitud WHERE dias IS NOT NULL ORDER BY dias DESC, id;

-- 10. Volver a la marca recupera la 104 pero mantiene la espera de la 102 en 4.
-- Deshacer toda la transacción deja otra vez la 102 como pendiente.
CREATE VIEW Pendientes AS SELECT id, oficina FROM Solicitud WHERE dias IS NULL;
SELECT * FROM Pendientes;
BEGIN;
UPDATE Solicitud SET dias = 4 WHERE id = 102;
SAVEPOINT antes;
DELETE FROM Solicitud WHERE id = 104;
SELECT COUNT(*) AS quedan_cuatro FROM Solicitud;
ROLLBACK TO antes;
SELECT id, dias FROM Solicitud WHERE id IN (102, 104) ORDER BY id;
ROLLBACK;
SELECT * FROM Pendientes;
SELECT COUNT(*) AS cinco_solicitudes FROM Solicitud;
