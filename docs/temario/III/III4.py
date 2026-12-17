"""Laboratorio de III.4. Ejecutar con Python 3.11 o posterior y SQLite local."""

from contextlib import closing
from itertools import combinations
from pathlib import Path
import sqlite3
from tempfile import TemporaryDirectory


def comprobar(condicion, mensaje):
    if not condicion:
        raise AssertionError(mensaje)
    print("OK ·", mensaje)


def cierre(inicio, dependencias):
    """Aplica las dependencias funcionales hasta que el conjunto deja de crecer."""
    actual = set(inicio)
    while True:
        antes = actual.copy()
        for izquierda, derecha in dependencias:
            if set(izquierda) <= actual:
                actual.update(derecha)
        if antes == actual:
            return actual


def tutoria():
    # A = alumno, E = edición y T = tutor. Se consideran solo las reglas declaradas.
    universo = "AET"
    reglas = [("AE", "T"), ("T", "E")]
    candidatas = []
    for longitud in range(len(universo) + 1):
        for grupo in combinations(universo, longitud):
            if any(set(clave) <= set(grupo) for clave in candidatas):
                continue
            if cierre(grupo, reglas) == set(universo):
                candidatas.append("".join(grupo))
    comprobar(candidatas == ["AE", "AT"], "Las claves mínimas son AE y AT")
    comprobar(cierre("T", reglas) == {"T", "E"}, "T determina E, pero no A")
    primas = set("".join(candidatas))
    for izquierda, derecha in reglas:
        superclave = cierre(izquierda, reglas) == set(universo)
        comprobar(superclave or set(derecha) <= primas,
                  f"La dependencia {izquierda} → {derecha} satisface 3FN")
    comprobar(not set("E") <= set("T") and cierre("T", reglas) != set(universo),
              "T → E es no trivial y viola Boyce-Codd")
    # Hay una reunión sin pérdida de las proyecciones de todo estado válido.
    inicial = {("Ana", "E1", "T1"), ("Leo", "E1", "T2")}
    at = {(a, t) for a, e, t in inicial}
    te = {(t, e) for a, e, t in inicial}
    resultado = {(a, e, t) for a, t in at for tutor, e in te if tutor == t}
    comprobar(resultado == inicial, "Reunir AT y TE recupera las dos tutorías")
    # Se crea un NUEVO estado local que cumple ambas restricciones de clave.
    at.add(("Ana", "T2"))
    tutores = {t for a, t in at for tutor, e in te
               if tutor == t and (a, e) == ("Ana", "E1")}
    comprobar(tutores == {"T1", "T2"},
              "Comprobar por separado las dos tablas ya no basta para AE → T")


def conectar(ruta):
    con = sqlite3.connect(ruta, timeout=0, isolation_level=None)
    con.execute("PRAGMA foreign_keys = ON")
    return con


def matriculas(ruta):
    with closing(conectar(ruta)) as a, closing(conectar(ruta)) as b:
        modo = a.execute("PRAGMA journal_mode = WAL").fetchone()[0]
        comprobar(modo == "wal", "Base temporal con registro WAL y dos conexiones")
        a.executescript("""
            CREATE TABLE alumno(id INTEGER PRIMARY KEY, nombre TEXT NOT NULL);
            CREATE TABLE edicion(
                id INTEGER PRIMARY KEY,
                plazas INTEGER NOT NULL CHECK(plazas >= 0)
            );
            CREATE TABLE matricula(
                alumno INTEGER NOT NULL REFERENCES alumno(id),
                edicion INTEGER NOT NULL REFERENCES edicion(id),
                PRIMARY KEY (alumno, edicion)
            );
            INSERT INTO alumno VALUES (1, 'Ana'), (2, 'Leo');
            INSERT INTO edicion VALUES (7, 1);
        """)
        try:
            a.execute("INSERT INTO matricula VALUES (3, 7)")
        except sqlite3.IntegrityError as error:
            comprobar(error.sqlite_errorname == "SQLITE_CONSTRAINT_FOREIGNKEY",
                      "Se rechaza al alumno inexistente")
        else:
            raise AssertionError("Falta la integridad referencial")

        def plazas(c):
            return c.execute("SELECT plazas FROM edicion WHERE id = 7").fetchone()[0]

        reservar = "UPDATE edicion SET plazas = plazas - 1 WHERE id = 7 AND plazas > 0"
        b.execute("BEGIN")
        comprobar(plazas(b) == 1, "B abre una instantánea con una plaza")
        a.execute("BEGIN IMMEDIATE")
        comprobar(a.execute(reservar).rowcount == 1, "A consume la última plaza")
        a.execute("INSERT INTO matricula VALUES (1, 7)")
        a.execute("COMMIT")
        comprobar(plazas(b) == 1 and plazas(a) == 0,
                  "La instantánea de B es estable aunque A ya confirmó")
        try:
            b.execute(reservar)
        except sqlite3.OperationalError as error:
            comprobar(error.sqlite_errorname == "SQLITE_BUSY_SNAPSHOT",
                      "B no puede escribir desde su instantánea obsoleta")
        else:
            raise AssertionError("Se esperaba un conflicto de instantánea")
        finally:
            b.execute("ROLLBACK")

        b.execute("BEGIN IMMEDIATE")
        comprobar(b.execute(reservar).rowcount == 0,
                  "Al reintentar desde el inicio no queda plaza para Leo")
        b.execute("ROLLBACK")
        comprobar(b.execute("SELECT * FROM matricula").fetchall() == [(1, 7)]
                  and plazas(b) == 0, "Una sola matrícula y cero plazas disponibles")
        a.execute("BEGIN")
        a.execute("DELETE FROM matricula")
        a.execute("UPDATE edicion SET plazas = 1")
        a.execute("ROLLBACK")
        comprobar(plazas(a) == 0 and a.execute("SELECT count(*) FROM matricula").fetchone()[0] == 1,
                  "La anulación revertida deja intactos ambos datos")


if __name__ == "__main__":
    tutoria()
    with TemporaryDirectory() as carpeta:
        matriculas(Path(carpeta) / "piloto.sqlite")
