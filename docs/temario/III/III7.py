"""Laboratorio de pruebas. Python 3.9 o posterior, sin dependencias externas."""

from collections import Counter
from itertools import combinations, product
import unittest


def admite(cantidad, plazas, abierto):
    return abierto and 1 <= cantidad <= 5 and cantidad <= plazas


def version_defectuosa(cantidad, plazas, abierto):
    # Defecto intencional para comprobar la capacidad de detección de cada conjunto.
    return abierto and 1 <= cantidad < 5 and cantidad <= plazas


def discrepancias(funcion, casos):
    return {cantidad for cantidad, esperado in casos.items()
            if funcion(cantidad, 10, True) != esperado}


class PruebasMatricula(unittest.TestCase):
    def test_particiones_y_limites(self):
        representantes = {-3: False, 3: True, 9: False}
        fronteras = {0: False, 1: True, 5: True, 6: False}
        self.assertEqual(discrepancias(version_defectuosa, representantes), set())
        self.assertEqual(discrepancias(version_defectuosa, fronteras), {5})
        self.assertEqual(discrepancias(admite, {**representantes, **fronteras}), set())
        vecinos = {x + salto for x in fronteras for salto in (-1, 0, 1)}
        self.assertEqual(vecinos, {-1, 0, 1, 2, 4, 5, 6, 7})

    def test_decisiones(self):
        casos = [(True, 5, True), (True, 0, False),
                 (False, 5, False), (False, 0, False)]
        for abierto, plazas, esperado in casos:
            with self.subTest(abierto=abierto, plazas=plazas):
                self.assertEqual(admite(5, plazas, abierto), esperado)

    def test_cobertura_por_parejas(self):
        filas = [("Web", "A", 1), ("Web", "B", 2),
                 ("Oficina", "A", 2), ("Oficina", "B", 1)]
        dominios = [("Web", "Oficina"), ("A", "B"), (1, 2)]
        for i, j in combinations(range(3), 2):
            esperadas = set(product(dominios[i], dominios[j]))
            self.assertEqual({(fila[i], fila[j]) for fila in filas}, esperadas)
        self.assertEqual(len(set(product(*dominios)) - set(filas)), 4)
        self.assertNotIn(("Web", "A", 2), filas)

    def test_conciliacion(self):
        origen = [("A", 20), ("B", 30), ("C", 30), ("D", 50)]
        destino = [("A", 20), ("B", 30), ("B", 30), ("D", 50)]
        self.assertEqual(len(origen), len(destino))
        self.assertEqual(sum(v for _, v in origen), sum(v for _, v in destino))
        self.assertEqual(sum(v for _, v in destino), 130)
        inicial = Counter(k for k, _ in origen)
        final = Counter(k for k, _ in destino)
        self.assertEqual(inicial - final, {"C": 1})
        self.assertEqual(final - inicial, {"B": 1})


if __name__ == "__main__":
    unittest.main(verbosity=2)
