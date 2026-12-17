"""Maqueta los temas revisados y compila el tomo al completar el bloque."""
import json
import re
import sys
import os
from pathlib import Path
from html import escape
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph, Table, TableStyle

BASE = Path(__file__).resolve().parent
HEADINGS = {
    "I": "Organización del Estado y Administración electrónica",
    "II": "Tecnología básica",
    "III": "Desarrollo de sistemas",
    "IV": "Sistemas y comunicaciones",
}
BLOCK = sys.argv[1]
HEADING = HEADINGS[BLOCK]
ROOT = BASE / BLOCK
DEST = Path(sys.argv[2]) if len(sys.argv)>2 else ROOT / "pdf"
SYLLABUS = json.loads((BASE.parents[1] / "src/data/gsi-temario-oficial.json").read_text())
EXPECTED = {row["tema"] for row in SYLLABUS if row["bloque"] == BLOCK}
FONTS = Path(os.environ.get("LATO_DIR", "/usr/share/fonts/truetype/artifacts/lato"))
for key, name, alt in [("Lato", "Lato_400Regular.ttf", "Lato-Regular.ttf"),
                       ("LatoB", "Lato_700Bold.ttf", "Lato-Bold.ttf")]:
    pdfmetrics.registerFont(TTFont(key, str(next(p for p in (FONTS/name, FONTS/alt) if p.is_file()))))
pdfmetrics.registerFontFamily("Lato", normal="Lato", bold="LatoB")
SYMBOL_DIR = Path(os.environ.get("DEJAVU_DIR", "/usr/share/fonts/truetype/dejavu"))
for key, name in [("MathSymbols", "DejaVuSans.ttf"), ("MathSymbolsB", "DejaVuSans-Bold.ttf")]:
    pdfmetrics.registerFont(TTFont(key, str(SYMBOL_DIR / name)))
pdfmetrics.registerFontFamily("MathSymbols", normal="MathSymbols", bold="MathSymbolsB")
MAIN_GLYPHS = set(pdfmetrics.getFont("Lato").face.charWidths) & set(pdfmetrics.getFont("LatoB").face.charWidths)
SYMBOL_GLYPHS = set(pdfmetrics.getFont("MathSymbols").face.charWidths)

def rich_text(text, bold):
    parts = []
    for char in text:
        if ord(char) in MAIN_GLYPHS:
            parts.append(escape(char))
        else:
            assert ord(char) in SYMBOL_GLYPHS, f"Unsupported character {char!r}"
            font = "MathSymbolsB" if bold else "MathSymbols"
            parts.append(f'<font name="{font}">{escape(char)}</font>')
    return "".join(parts)

W,H = A4
M = 42
WIDTH = W-2*M
INK,TEAL,DARK,SLATE,PURPLE = "#1A2C39","#006B68","#11464A","#47606B","#5A448C"
C = colors.HexColor
items = {}
for path in sorted(ROOT.glob(BLOCK+"[0-9]*.md"),key=lambda p:int(p.stem[len(BLOCK):])):
    n = int(path.stem[len(BLOCK):])
    title, *pages = re.split(r"^## ",path.read_text().strip(),flags=re.M)
    assert title.startswith(f"# {BLOCK}.{n} · ") and n in EXPECTED and n not in items
    name = title.strip().split(" · ",1)[1]
    assert pages[-1].startswith("Fuentes")
    links = re.findall(r"\[([^]]+)\]\(([^)]+)\)", pages[-1])
    ix=next(i for i,pg in enumerate(pages) if pg.startswith("Repaso\n"))
    assert pages[ix-1].startswith("Ponte a prueba")
    items[n] = name, pages[:ix], pages[ix:-1], links

def p(t,size,lead=None,color=INK,bold=False):
    st=ParagraphStyle("text",fontName="LatoB" if bold else "Lato",fontSize=size,leading=size*(lead or 1.32),textColor=C(color),splitLongWords=False)
    return Paragraph(re.sub(r"\*\*(.+?)\*\*",r"<b>\1</b>",rich_text(t,bold)),st)

def frame(pdf,num,name,short,page,count,book):
    pdf.setFillColor(C(PURPLE if short else TEAL))
    pdf.setFont("LatoB",10.3)
    pdf.drawString(M,H-34,f"GSI  A2     /     {BLOCK}.{num}      ·      {'REPASO' if short else 'ESTUDIO'}")
    pdf.setFillColor(C(SLATE))
    fs=min(10.3,338/pdfmetrics.stringWidth(name,'LatoB',1))
    pdf.setFont("LatoB",fs)
    pdf.drawRightString(W-M,H-34,name)
    pdf.setStrokeColor(C("#C9DCD9"))
    pdf.line(M,H-46,W-M,H-46)
    pdf.line(M,45,W-M,45)
    pdf.setFont("Lato",10)
    pdf.drawString(M,26,f"Bloque {BLOCK}    /    {HEADING}")
    if book:
        pdf.setFillColor(C(TEAL))
        pdf.setFont('LatoB',10)
        pdf.drawRightString(W-M-63,26,"Volver al índice")
        pdf.linkRect("",'inicio',(W-M-144,18,W-M-56,42),relative=0,thickness=0)
    pdf.setFillColor(C(INK))
    pdf.setFont('LatoB',10.5)
    pdf.drawRightString(W-M,26,f"{page} / {count}")

def box(rows,size,kind,short):
    note=kind=="note"
    columns=len(rows[0])
    if columns==1: frac=[1]
    elif columns==3: frac=[.18,.40,.42]
    else:
        mx=max(len(row[0]) for row in rows)
        frac=[.23,.77] if mx<19 else ([.285,.715] if mx<30 else [.335,.665])
    col=[WIDTH*f for f in frac]
    fill=PURPLE if short else DARK
    data=[]
    for i,row in enumerate(rows):
        assert len(row)==columns,rows
        data.append([p(t,size*(.964 if note else .917),1.25, DARK if note else ('#FFFFFF' if i==0 else (fill if j==0 else INK)),not note and (i==0 or j==0)) for j,t in enumerate(row)])
    pad=.48*size
    table=Table(data,colWidths=col)
    styles=[('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),9),
            ('RIGHTPADDING',(0,0),(-1,-1),9),('TOPPADDING',(0,0),(-1,-1),pad+1.3),
            ('BOTTOMPADDING',(0,0),(-1,-1),pad+1)]
    if note:
        styles.extend([('BACKGROUND',(0,0),(-1,-1),C("#E5F4F0")),('LINEBEFORE',(0,0),(0,0),2.5,C(TEAL)),('LEFTPADDING',(0,0),(0,0),13)])
    else:
        styles.extend([('BACKGROUND',(0,0),(-1,0),C(fill)),('ROWBACKGROUNDS',(0,1),(-1,-1),[C("#F0F5F5"),C("#FAFBFC")]),('LINEBELOW',(0,1),(-1,-1),.38,C("#CDDADB"))])
    table.setStyle(TableStyle(styles))
    return table

def layout(title,lines,size,short):
    objs=[(p(title,min(24,size*1.88),1.14,INK,True),0)]
    i=0
    while i<len(lines):
        t=lines[i].strip()
        i+=1
        if not t: continue
        if t.startswith('|'):
            rows=[]
            while True:
                rows.append([x.strip() for x in t.strip('|').split('|')])
                if i>=len(lines) or not lines[i].startswith('|'): break
                t=lines[i].strip()
                i+=1
            objs.append((box(rows,size,"table",short),.76))
        elif t.startswith('> '):
            objs.append((box([[t[2:]]],size,"note",short),.83))
        elif t.startswith('### '):
            objs.append((p(t[4:],size*1.16,1.22,PURPLE if short else TEAL,True),.96))
        else:
            objs.append((p(t,size),.52 if len(objs)>1 else .9))
    heights=[(o,o.wrap(WIDTH,9999)[1],size*sp) for o,sp in objs]
    return heights,sum(h+sp for o,h,sp in heights)

def put_sources(pdf,links):
    widths=[pdfmetrics.stringWidth(str(i)+"  "+label,'LatoB',9.1) for i,(label,url) in enumerate(links,1)]
    x=M+45
    rows=0
    for wid in widths:
        if x+wid>W-M: rows+=1; x=M
        x+=wid+15
    x=M
    y=58+14*rows
    top=y
    pdf.setFont("LatoB",9.1)
    pdf.setFillColor(C(SLATE))
    pdf.drawString(x,y,"Fuentes")
    x+=45
    for i,(label,url) in enumerate(links,1):
        txt=str(i)+"  "+label
        wid=pdfmetrics.stringWidth(txt,'LatoB',9.1)
        if x+wid>W-M: y-=14; x=M
        pdf.setFillColor(C(TEAL))
        pdf.drawString(x,y,txt)
        pdf.linkURL(url,(x,y-2,x+wid,y+10),relative=0,thickness=0)
        x+=wid+15
    return top

def one(pdf,num,short,book=False,inspect=False):
    name,pages,repaso,links=items[num]
    pages=repaso if short else pages
    for i,page in enumerate(pages,1):
        head,*lines=page.strip().splitlines()
        if short and i==1: head=name
        frame(pdf,num,name,short,i,len(pages),book)
        key=f"t{num}-{i}"
        pdf.bookmarkPage(key)
        if i==1: pdf.addOutlineEntry(f"{BLOCK}.{num}   {name}",key,0)
        if not short:
            if i == 1:
                # The topic and its first heading need separate outline names.
                key += "-section"
                pdf.bookmarkPage(key)
            pdf.addOutlineEntry(head,key,1)
        bound=58
        if not short and i==len(pages):bound=put_sources(pdf,links)+25
        available=H-62-bound
        for step in range(145,94,-1):
            size=step/10
            objs,total=layout(head,lines,size,short)
            if total<=available:break
        assert total<=available, (num,i,total)
        y=H-62
        gap=min(3,(available-total)*.65/(len(objs)-1))
        for j,(ob,h,sp) in enumerate(objs):
            y-=h+sp+(gap if j else 0)
            ob.drawOn(pdf,M,y)
        if inspect:print(num,'R' if short else i, size,round(y-bound),head[:25])
        pdf.showPage()

def index(pdf,short):
    pdf.bookmarkPage('inicio')
    pdf.addOutlineEntry("Índice",'inicio',0)
    pdf.setFont("LatoB",11)
    pdf.setFillColor(C(PURPLE if short else TEAL))
    pdf.drawString(M,H-54,"GESTIÓN DE SISTEMAS E INFORMÁTICA     /     A2     /     INGRESO LIBRE")
    pdf.setFont('LatoB',31)
    pdf.setFillColor(C(INK))
    pdf.drawString(M,H-110,f"Bloque {BLOCK}    ·    "+("Repaso" if short else "Estudio"))
    pdf.setFont("LatoB",16)
    pdf.drawString(M,H-140,HEADING)
    intro=("Intenta recordar las respuestas antes de leer cada ficha. Si dudas sobre un caso, vuelve al mismo número de tema en el manual de estudio." if short else "Lee un tema y resuelve sus cuatro preguntas antes de mirar la corrección. Si dudas, vuelve a la regla que justifica cada respuesta.")
    ob=p(intro,13,1.35,SLATE)
    h=ob.wrap(WIDTH,100)[1]
    ob.drawOn(pdf,M,H-163-h)
    top=H-225 if len(items)>10 else H-237
    step=30 if len(items)>10 else 46
    offset=20 if len(items)>10 else 28
    num=2
    for i,(name,pages,repaso,links) in items.items():
        pdf.setStrokeColor(C("#C9DCD9"))
        pdf.line(M,top,W-M,top)
        pdf.setFillColor(C(PURPLE if short else TEAL))
        pdf.setFont('LatoB',13)
        pdf.drawString(M,top-offset,BLOCK+"."+str(i))
        pdf.setFillColor(C(INK))
        pdf.setFont('LatoB',min(14.3,405/pdfmetrics.stringWidth(name,'LatoB',1)))
        pdf.drawString(M+55,top-offset,name)
        pdf.setFillColor(C(SLATE))
        pdf.setFont('Lato',12)
        pdf.drawRightString(W-M,top-offset,str(num))
        pdf.linkRect("",f"t{i}-1",(M,top-step+1,W-M,top),relative=0,thickness=0)
        num+=len(repaso) if short else len(pages)
        top-=step
    pdf.setFillColor(C(TEAL))
    pdf.setFont("LatoB",11)
    pdf.drawString(M,84,"Ver el programa de ingreso libre en el BOE    /    Anexo IX, apartado 4")
    pdf.linkURL('https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24839',(M,78,W-M,95))
    pdf.setFont('Lato',10)
    pdf.setFillColor(C(SLATE))
    day = 15 if BLOCK == "I" else 16
    pdf.drawString(M,56,f"Edición de {day} de diciembre de 2026     ·     Los nombres del índice abren cada tema.")
    pdf.showPage()

def start(path,title):
    path.parent.mkdir(parents=True,exist_ok=True)
    doc=canvas.Canvas(str(path),pagesize=A4,invariant=1,pageCompression=1)
    doc.setTitle(title)
    doc.setAuthor("GSI A2 Study")
    return doc

if __name__=="__main__":
    for short in (False,True):
        version='corta' if short else 'larga'
        folder='short' if short else 'long'
        label='Repaso' if short else 'Estudio'
        for num,item in items.items():
            pdf=start(DEST/folder/f"{BLOCK}_{num:02d}_Version_{version}.pdf",f"{BLOCK}.{num} · {item[0]} · {label}")
            one(pdf,num,short,inspect=True)
            pdf.save()
        if set(items) != EXPECTED:
            print("Faltan", sorted(EXPECTED - set(items)), "para compilar el bloque", BLOCK)
            continue
        book=start(DEST/f"GSI_A2_Bloque_{BLOCK}_{label}.pdf",f"GSI A2 · Bloque {BLOCK} · {label}")
        index(book,short)
        for num in items:one(book,num,short,book=True)
        book.save()

