"""Laboratorio de II.9. Ejecutar con Python 3 y lxml. Solo usa datos locales."""

from io import BytesIO

from lxml import etree

AGENDA = b"""<agenda>
  <taller id="t1"><titulo>Grabado</titulo><plazas>2</plazas></taller>
  <taller id="t2"><titulo>Teatro</titulo><plazas>0</plazas></taller>
</agenda>"""

DTD = etree.DTD(BytesIO(b"""
<!ELEMENT agenda (taller+)>
<!ELEMENT taller (titulo, plazas)>
<!ATTLIST taller id ID #REQUIRED>
<!ELEMENT titulo (#PCDATA)>
<!ELEMENT plazas (#PCDATA)>
"""))

XSD = etree.XMLSchema(etree.XML(b"""
<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema">
  <xs:element name="agenda">
    <xs:complexType>
      <xs:sequence>
        <xs:element name="taller" minOccurs="1" maxOccurs="unbounded">
          <xs:complexType>
            <xs:sequence>
              <xs:element name="titulo" type="xs:string"/>
              <xs:element name="plazas" type="xs:nonNegativeInteger"/>
            </xs:sequence>
            <xs:attribute name="id" type="xs:ID" use="required"/>
          </xs:complexType>
        </xs:element>
      </xs:sequence>
    </xs:complexType>
  </xs:element>
</xs:schema>
"""))

TRANSFORMAR = etree.XSLT(etree.XML(b"""
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:template match="/">
    <ul>
      <xsl:for-each select="/agenda/taller[plazas > 0]">
        <li><xsl:value-of select="titulo"/></li>
      </xsl:for-each>
    </ul>
  </xsl:template>
</xsl:stylesheet>
"""))


def comprobar(datos):
    """Devuelve los resultados de análisis, DTD y XSD, por ese orden."""
    try:
        raiz = etree.XML(datos)
    except etree.XMLSyntaxError:
        return False, None, None
    # La DTD puede marcar atributos de tipo ID en el árbol. Para que las
    # pruebas sean independientes, el esquema recibe su propia copia limpia.
    return True, DTD.validate(raiz), XSD.validate(etree.XML(datos))


def laboratorio():
    # Cada cambio parte de la misma agenda original.
    casos = [
        ("Original", AGENDA, (True, True, True)),
        ("Texto", AGENDA.replace(b">2<", b">dos<"), (True, True, False)),
        ("Negativo", AGENDA.replace(b">2<", b">-1<"), (True, True, False)),
        ("ID repetido", AGENDA.replace(b't2', b't1'), (True, False, False)),
        ("Orden", AGENDA.replace(
            b"<titulo>Grabado</titulo><plazas>2</plazas>",
            b"<plazas>2</plazas><titulo>Grabado</titulo>",
        ), (True, False, False)),
        ("Falta cierre", AGENDA.replace(b'</taller>', b'', 1), (False, None, None)),
        ("Título vacío", AGENDA.replace(b'Grabado', b''), (True, True, True)),
        ("Sin talleres", b"<agenda/>", (True, False, False)),
    ]
    print(f"{'Caso':16} {'Sintaxis':14} {'DTD':14} XSD")
    estado = {True: "Cumple", False: "Falla", None: "Sin evaluar"}
    for nombre, datos, esperado in casos:
        resultado = comprobar(datos)
        print(f"{nombre:16}", *(f"{estado[x]:14}" for x in resultado))
        if resultado != esperado:
            raise ValueError(f"{nombre} produjo {resultado} en lugar de {esperado}")

    raiz = etree.XML(AGENDA)
    sedes = etree.XML(b"""<red>
      <sede><taller id="a1"/><taller id="a2"/></sede>
      <sede><taller id="b1"/><taller id="b2"/></sede>
    </red>""")
    for doc, expresion, esperado in [
        (raiz, "//taller[@id='t2']/titulo/text()", ["Teatro"]),
        (raiz, "//taller[plazas > 0]/@id", ["t1"]),
        (raiz, "count(//taller)", 2),
        (raiz, "sum(//plazas)", 2),
        (sedes, "//taller[1]/@id", ["a1", "b1"]),
        (sedes, "(//taller)[1]/@id", ["a1"]),
    ]:
        resultado = doc.xpath(expresion)
        print(expresion, "→", resultado)
        if resultado != esperado:
            raise ValueError(f"Resultado XPath inesperado en {expresion}")

    lista = etree.tostring(TRANSFORMAR(raiz).getroot(), encoding="unicode")
    print("Lista de talleres con plazas →", lista)
    if lista != "<ul><li>Grabado</li></ul>":
        raise ValueError("La lista no contiene exactamente el taller disponible")


if __name__ == "__main__":
    laboratorio()
