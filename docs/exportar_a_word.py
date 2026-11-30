"""
Script profesional para exportar el Documento Técnico de Nao's Lab
desde docs/Documento_Tecnico_Naos_Lab.md a docs/Documento_Tecnico_Naos_Lab.docx.

Características aplicadas:
  - Hoja tamaño Carta (21.59 x 27.94 cm), márgenes de 2.5 cm, Calibri 11 pt, 1.15.
  - Portada (Página 1) sin encabezado/pie con logo de Nao's Lab centrado.
  - Tabla de contenido nativa de Word (Página 2, TOC \\o "1-3" \\h \\z \\u).
  - Encabezados y pies de página automáticos ("Página X de Y") desde la Página 3.
  - Ecuaciones en bloque renderizadas a 300 DPI con matplotlib.mathtext y ecuaciones
    en línea formateadas con subíndices/superíndices nativos de python-docx.
  - Diagrama de flujo (Mermaid) renderizado a imagen de alta resolución (300 DPI).
  - Tablas profesionales (#2E1065, filas alternadas #F5F3FF, tblHeader y cantSplit).
  - Bloques de código/árbol en Consolas 9 pt dentro de recuadro sombreado (#F8FAFC).
  - Gráficas incrustadas (~14.5 cm) y recuadros visibles para capturas de pantalla.
"""

from __future__ import annotations

import hashlib
import io
import re
from pathlib import Path
from typing import Optional

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, Polygon
from PIL import Image, ImageDraw

from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.table import WD_ALIGN_VERTICAL, WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn
from docx.shared import Cm, Inches, Pt, RGBColor


# ---------------------------------------------------------------------------
# Rutas del proyecto
# ---------------------------------------------------------------------------
DOCS_DIR = Path(__file__).resolve().parent
REPO_ROOT = DOCS_DIR.parent
MD_PATH = DOCS_DIR / "Documento_Tecnico_Naos_Lab.md"
OUT_DOCX = DOCS_DIR / "Documento_Tecnico_Naos_Lab.docx"
GRAFICAS_DIR = DOCS_DIR / "graficas"
EQ_CACHE_DIR = GRAFICAS_DIR / "_ecuaciones"
FLOWCHART_PATH = GRAFICAS_DIR / "diagrama_flujo_calculo.png"

LOGO_CANDIDATES = [
    REPO_ROOT / "src" / "assets" / "icon" / "icon-512.png",
    REPO_ROOT / "src" / "assets" / "icon" / "icon-192.png",
    REPO_ROOT / "src" / "assets" / "img" / "splash-screen.png",
]

# ---------------------------------------------------------------------------
# Paleta de colores corporativa (Nao's Lab)
# ---------------------------------------------------------------------------
HEX_H1 = "2E1065"       # Violeta oscuro
HEX_H2 = "4C1D95"       # Violeta medio
HEX_H3 = "0E7490"       # Cian oscuro
HEX_TEXT = "1E293B"     # Gris pizarra oscuro
HEX_MUTED = "64748B"    # Gris secundario
HEX_ALT_ROW = "F5F3FF"  # Lavanda muy claro
HEX_CODE_BG = "F8FAFC"  # Fondo recuadro código
HEX_BORDER = "CBD5E1"   # Borde sutil
HEX_ACCENT = "7C3AED"   # Borde punteado capturas

RGB_H1 = RGBColor(0x2E, 0x10, 0x65)
RGB_H2 = RGBColor(0x4C, 0x1D, 0x95)
RGB_H3 = RGBColor(0x0E, 0x74, 0x90)
RGB_TEXT = RGBColor(0x1E, 0x29, 0x3B)
RGB_MUTED = RGBColor(0x64, 0x74, 0x8B)
RGB_WHITE = RGBColor(0xFF, 0xFF, 0xFF)

FONT_BODY = "Calibri"
FONT_MONO = "Consolas"
CONTENT_WIDTH_CM = 16.59  # Carta (21.59 cm) - 2 * 2.5 cm


# ---------------------------------------------------------------------------
# Utilidades XML de bajo nivel para python-docx
# ---------------------------------------------------------------------------
def set_cell_shading(cell, fill_hex: str) -> None:
    tcPr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:val="clear" w:color="auto" w:fill="{fill_hex}"/>')
    tcPr.append(shd)


def set_cell_margins(cell, top: int = 75, bottom: int = 75, left: int = 110, right: int = 110) -> None:
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = OxmlElement("w:tcMar")
    for side, val in (("top", top), ("bottom", bottom), ("left", left), ("right", right)):
        node = OxmlElement(f"w:{side}")
        node.set(qn("w:w"), str(val))
        node.set(qn("w:type"), "dxa")
        tcMar.append(node)
    tcPr.append(tcMar)


def set_cell_borders(cell, **kwargs) -> None:
    """kwargs: top/bottom/left/right = dict(val='single', sz='4', color='CBD5E1')"""
    tcPr = cell._tc.get_or_add_tcPr()
    tcBorders = tcPr.first_child_found_in("w:tcBorders")
    if tcBorders is None:
        tcBorders = OxmlElement("w:tcBorders")
        tcPr.append(tcBorders)
    for edge, spec in kwargs.items():
        tag = f"w:{edge}"
        existing = tcBorders.find(qn(tag))
        if existing is not None:
            tcBorders.remove(existing)
        el = OxmlElement(tag)
        el.set(qn("w:val"), spec.get("val", "single"))
        el.set(qn("w:sz"), str(spec.get("sz", "4")))
        el.set(qn("w:space"), "0")
        el.set(qn("w:color"), spec.get("color", HEX_BORDER))
        tcBorders.append(el)


def set_table_borders(table, color: str = HEX_BORDER, sz: str = "4") -> None:
    tblPr = table._tbl.tblPr
    borders = parse_xml(
        f'<w:tblBorders {nsdecls("w")}>'
        f'  <w:top w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'  <w:bottom w:val="single" w:sz="6" w:space="0" w:color="{HEX_H1}"/>'
        f'  <w:left w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'  <w:right w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'  <w:insideH w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'  <w:insideV w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'</w:tblBorders>'
    )
    tblPr.append(borders)


def set_table_fixed_width(table, width_cm: float) -> None:
    tblPr = table._tbl.tblPr
    tblW = tblPr.find(qn("w:tblW"))
    if tblW is not None:
        tblPr.remove(tblW)
    dxa = int(round(width_cm / 2.54 * 1440))
    el = OxmlElement("w:tblW")
    el.set(qn("w:w"), str(dxa))
    el.set(qn("w:type"), "dxa")
    tblPr.append(el)

    tblLayout = OxmlElement("w:tblLayout")
    tblLayout.set(qn("w:type"), "fixed")
    tblPr.append(tblLayout)


def set_row_cant_split(row) -> None:
    trPr = row._tr.get_or_add_trPr()
    trPr.append(OxmlElement("w:cantSplit"))


def set_row_header(row) -> None:
    trPr = row._tr.get_or_add_trPr()
    trPr.append(OxmlElement("w:tblHeader"))


def set_paragraph_bottom_border(paragraph, color: str = HEX_H1, sz: str = "8") -> None:
    pPr = paragraph._p.get_or_add_pPr()
    pBdr = parse_xml(
        f'<w:pBdr {nsdecls("w")}>'
        f'  <w:bottom w:val="single" w:sz="{sz}" w:space="4" w:color="{color}"/>'
        f'</w:pBdr>'
    )
    pPr.append(pBdr)


def set_paragraph_top_border(paragraph, color: str = HEX_BORDER, sz: str = "4") -> None:
    pPr = paragraph._p.get_or_add_pPr()
    pBdr = parse_xml(
        f'<w:pBdr {nsdecls("w")}>'
        f'  <w:top w:val="single" w:sz="{sz}" w:space="4" w:color="{color}"/>'
        f'</w:pBdr>'
    )
    pPr.append(pBdr)


def add_field(paragraph, instruction: str, placeholder_text: str = "", font_size: Optional[float] = None,
              font_color: Optional[RGBColor] = None, italic: bool = False) -> None:
    """Inserta un campo complejo nativo de Word (TOC, PAGE, NUMPAGES)."""
    run_begin = paragraph.add_run()
    fld_begin = OxmlElement("w:fldChar")
    fld_begin.set(qn("w:fldCharType"), "begin")
    fld_begin.set(qn("w:dirty"), "true")
    run_begin._r.append(fld_begin)

    run_instr = paragraph.add_run()
    instr = OxmlElement("w:instrText")
    instr.set(qn("xml:space"), "preserve")
    instr.text = f" {instruction} "
    run_instr._r.append(instr)

    run_sep = paragraph.add_run()
    fld_sep = OxmlElement("w:fldChar")
    fld_sep.set(qn("w:fldCharType"), "separate")
    run_sep._r.append(fld_sep)

    if placeholder_text:
        r_ph = paragraph.add_run(placeholder_text)
        r_ph.font.name = FONT_BODY
        if font_size:
            r_ph.font.size = Pt(font_size)
        if font_color:
            r_ph.font.color.rgb = font_color
        r_ph.italic = italic

    run_end = paragraph.add_run()
    fld_end = OxmlElement("w:fldChar")
    fld_end.set(qn("w:fldCharType"), "end")
    run_end._r.append(fld_end)


def enable_update_fields_on_open(doc: Document) -> None:
    settings_el = doc.settings.element
    if settings_el.find(qn("w:updateFields")) is None:
        uf = OxmlElement("w:updateFields")
        uf.set(qn("w:val"), "true")
        settings_el.append(uf)


# ---------------------------------------------------------------------------
# Renderizado de logo con esquinas redondeadas para Portada
# ---------------------------------------------------------------------------
def build_rounded_logo_stream(logo_path: Path, radius_ratio: float = 0.16) -> io.BytesIO:
    img = Image.open(logo_path).convert("RGBA")
    w, h = img.size
    radius = int(min(w, h) * radius_ratio)
    mask = Image.new("L", (w, h), 0)
    draw = ImageDraw.Draw(mask)
    draw.rounded_rectangle([(0, 0), (w, h)], radius=radius, fill=255)
    out = Image.new("RGBA", (w, h), (255, 255, 255, 0))
    out.paste(img, (0, 0), mask)
    buf = io.BytesIO()
    out.save(buf, format="PNG")
    buf.seek(0)
    return buf


# ---------------------------------------------------------------------------
# Renderizado de ecuaciones en bloque ($$...$$) a 300 DPI con matplotlib.mathtext
# ---------------------------------------------------------------------------
def sanitize_latex_for_mathtext(expr: str) -> str:
    """Convierte LaTeX estándar de display a sintaxis 100 % compatible con matplotlib mathtext."""
    s = expr.strip()
    # Reemplazar \text{...} por \mathrm{...}
    s = re.sub(r"\\text\{([^}]*)\}", lambda m: r"\mathrm{" + m.group(1).replace(" ", r"\ ") + "}", s)
    # Reemplazar \Longrightarrow por \Rightarrow
    s = s.replace(r"\Longrightarrow", r"\Rightarrow")
    s = s.replace(r"\longrightarrow", r"\rightarrow")
    # Reemplazar \% por % escapado compatible con mathtext
    s = s.replace(r"\%", r"\%")
    return s


def render_display_equation_png(latex_expr: str) -> tuple[Path, float]:
    """Renderiza una ecuación display a 300 DPI y retorna (ruta_png, ancho_cm_recomendado)."""
    EQ_CACHE_DIR.mkdir(parents=True, exist_ok=True)
    sanitized = sanitize_latex_for_mathtext(latex_expr)
    digest = hashlib.sha1(sanitized.encode("utf-8")).hexdigest()[:12]
    out_path = EQ_CACHE_DIR / f"eq_{digest}.png"

    dpi = 300
    plt.rcParams["mathtext.fontset"] = "stix"
    fig = plt.figure(figsize=(0.1, 0.1), dpi=dpi)
    fig.patch.set_facecolor("white")
    fig.text(0.5, 0.5, f"${sanitized}$", fontsize=12.5, color="#1E293B", ha="center", va="center")
    fig.savefig(out_path, dpi=dpi, bbox_inches="tight", pad_inches=0.07, facecolor="white")
    plt.close(fig)

    with Image.open(out_path) as im:
        px_w, _ = im.size
    # Ancho natural basado en 300 DPI, limitado al ancho útil de la hoja (15.4 cm)
    natural_cm = (px_w / dpi) * 2.54 * 0.96
    width_cm = min(natural_cm, 15.4)
    return out_path, width_cm


# ---------------------------------------------------------------------------
# Renderizado del diagrama de flujo (Mermaid -> PNG vectorial 300 DPI)
# ---------------------------------------------------------------------------
def render_flowchart_png(out_path: Path) -> Path:
    """Genera el diagrama de flujo de validación, cálculo y simulación a 300 DPI."""
    out_path.parent.mkdir(parents=True, exist_ok=True)

    fig, ax = plt.subplots(figsize=(9.6, 11.4), dpi=300)
    fig.patch.set_facecolor("#FFFFFF")
    ax.set_facecolor("#FFFFFF")
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 14.2)
    ax.axis("off")

    def draw_box(cx, cy, w, h, text, fc, ec, tc="#FFFFFF", lw=1.3, fs=8.7, bold=False):
        box = FancyBboxPatch(
            (cx - w / 2, cy - h / 2),
            w,
            h,
            boxstyle="round,pad=0.08,rounding_size=0.18",
            facecolor=fc,
            edgecolor=ec,
            linewidth=lw,
            zorder=3,
        )
        ax.add_patch(box)
        ax.text(
            cx,
            cy,
            text,
            ha="center",
            va="center",
            fontsize=fs,
            fontweight="bold" if bold else "normal",
            color=tc,
            family="DejaVu Sans",
            linespacing=1.22,
            zorder=4,
        )

    def draw_diamond(cx, cy, w, h, text, fc="#FEF3C7", ec="#D97706", tc="#78350F", fs=8.3):
        pts = [(cx, cy + h / 2), (cx + w / 2, cy), (cx, cy - h / 2), (cx - w / 2, cy)]
        poly = Polygon(pts, closed=True, facecolor=fc, edgecolor=ec, linewidth=1.4, zorder=3)
        ax.add_patch(poly)
        ax.text(
            cx,
            cy,
            text,
            ha="center",
            va="center",
            fontsize=fs,
            fontweight="bold",
            color=tc,
            family="DejaVu Sans",
            linespacing=1.18,
            zorder=4,
        )

    def draw_arrow(x1, y1, x2, y2, label=None, lx=None, ly=None, color="#475569"):
        ax.annotate(
            "",
            xy=(x2, y2),
            xytext=(x1, y1),
            arrowprops=dict(arrowstyle="-|>,head_width=0.22,head_length=0.32", color=color, lw=1.35),
            zorder=2,
        )
        if label:
            tx = (x1 + x2) / 2 if lx is None else lx
            ty = (y1 + y2) / 2 if ly is None else ly
            ax.text(
                tx,
                ty,
                label,
                ha="center",
                va="center",
                fontsize=8.2,
                fontweight="bold",
                color=color,
                bbox=dict(boxstyle="round,pad=0.16", facecolor="#FFFFFF", edgecolor="none", alpha=0.92),
                zorder=5,
            )

    # Título interno sutil
    ax.text(
        5.0,
        13.85,
        "Flujo general de validación, cálculo y simulación en Nao's Lab",
        ha="center",
        va="center",
        fontsize=11.5,
        fontweight="bold",
        color="#2E1065",
        family="DejaVu Sans",
    )

    # Columna principal (x = 3.25) y rama de error (x = 7.75)
    draw_box(3.25, 13.0, 5.2, 0.72, "1. Usuario selecciona incógnita e ingresa datos + unidades", "#2E1065", "#1E1B4B", bold=True)
    draw_box(3.25, 11.85, 3.6, 0.56, "2. Pulsar botón «Calcular»", "#4C1D95", "#2E1065", bold=True)
    draw_box(3.25, 10.65, 5.4, 0.72, "3. validateAndConvert() recorre todas las variables conocidas\ny las transforma al sistema base (atm, L, K, mol)", "#EDE9FE", "#5B21B6", tc="#1E1B4B")

    # Decisión 1
    draw_diamond(3.25, 9.05, 4.9, 1.38, "¿Todos los datos son finitos,\nT > 0 K y P, V, n > 0?")

    # Rama No (Validación interactiva)
    draw_box(7.85, 9.05, 3.55, 0.88, "Recopila TODOS los errorFields\ny genera mensaje descriptivo", "#FEE2E2", "#DC2626", tc="#7F1D1D", fs=8.3)
    draw_box(7.85, 7.65, 3.55, 0.90, "Muestra ErrorAlert modal y marca\ncampos en rojo (FALTANTE / REVISAR)", "#FEE2E2", "#DC2626", tc="#7F1D1D", fs=8.3)
    draw_box(7.85, 6.25, 3.55, 0.90, "Usuario pulsa «Ir al campo» →\nfocusFieldById() enfoca y centra scroll", "#FFF1F2", "#E11D48", tc="#881337", fs=8.2)

    # Decisión 2 (Van der Waals numérico)
    draw_diamond(3.25, 6.95, 4.9, 1.38, "¿Ecuación de Van der Waals\ncon incógnita V o n?")

    # Ramas de cálculo
    draw_box(1.75, 5.05, 3.15, 0.95, "Despeje algebraico exacto\n(valida V > nb y P > 0\nen Van der Waals)", "#E0F2FE", "#0284C7", tc="#0C4A6E", fs=8.3)
    draw_box(5.35, 5.05, 3.25, 0.95, "Newton-Raphson con respaldo\nhíbrido por bisección\n(|f(V)| < 10⁻¹⁰, V > nb)", "#CFFAFE", "#0E7490", tc="#164E63", fs=8.3, bold=True)

    # Convergencia y salida
    draw_box(3.55, 3.55, 5.6, 0.72, "Convierte el resultado desde la unidad base\na la unidad de salida elegida por el usuario", "#EDE9FE", "#5B21B6", tc="#1E1B4B")
    draw_box(3.55, 2.35, 5.6, 0.72, "Construye CalculationStep (3 pasos + notas termodinámicas)\ny SimulationData (Estado 1/2 o Real vs. Ideal con factor Z)", "#EDE9FE", "#5B21B6", tc="#1E1B4B")
    draw_box(3.55, 1.05, 5.8, 0.80, "Renderiza tarjeta de resultado, procedimiento paso a paso\ny simulador SVG interactivo (pistón, partículas, manómetro y termómetro)", "#2E1065", "#1E1B4B", bold=True, fs=8.5)

    # Flechas principales
    draw_arrow(3.25, 12.60, 3.25, 12.18)
    draw_arrow(3.25, 11.52, 3.25, 11.06)
    draw_arrow(3.25, 10.24, 3.25, 9.78)

    # Decisión 1 -> No / Sí
    draw_arrow(5.72, 9.05, 6.02, 9.05, label="No", lx=5.85, ly=9.30, color="#DC2626")
    draw_arrow(7.85, 8.56, 7.85, 8.15, color="#DC2626")
    draw_arrow(7.85, 7.15, 7.85, 6.75, color="#DC2626")
    draw_arrow(3.25, 8.32, 3.25, 7.68, label="Sí", lx=2.92, ly=8.00, color="#059669")

    # Decisión 2 -> No / Sí
    ax.plot([3.25, 1.75], [6.25, 6.25], color="#475569", lw=1.35, zorder=2)
    draw_arrow(1.75, 6.25, 1.75, 5.58, label="No", lx=2.22, ly=6.02, color="#0284C7")
    ax.plot([3.25, 5.35], [6.25, 6.25], color="#475569", lw=1.35, zorder=2)
    draw_arrow(5.35, 6.25, 5.35, 5.58, label="Sí", lx=4.68, ly=6.02, color="#0E7490")

    # Unión de ambas ramas hacia conversión
    ax.plot([1.75, 1.75, 3.55], [4.52, 4.18, 4.18], color="#475569", lw=1.35, zorder=2)
    ax.plot([5.35, 5.35, 3.55], [4.52, 4.18, 4.18], color="#475569", lw=1.35, zorder=2)
    draw_arrow(3.55, 4.18, 3.55, 3.96)
    draw_arrow(3.55, 3.14, 3.55, 2.76)
    draw_arrow(3.55, 1.94, 3.55, 1.50)

    fig.tight_layout(pad=0.2)
    fig.savefig(out_path, dpi=300, bbox_inches="tight", facecolor="#FFFFFF")
    plt.close(fig)
    return out_path


# ---------------------------------------------------------------------------
# Formateo rico en línea (negrita, cursiva, código, matemáticas con sub/super)
# ---------------------------------------------------------------------------
LATEX_SIMPLE_REPLACEMENTS = [
    (r"\Longrightarrow", "⇒"),
    (r"\longrightarrow", "→"),
    (r"\rightarrow", "→"),
    (r"\le", "≤"),
    (r"\ge", "≥"),
    (r"\times", "×"),
    (r"\cdot", "·"),
    (r"\varepsilon", "ε"),
    (r"\pm", "±"),
    (r"\infty", "∞"),
    (r"^\circ", "°"),
    (r"\circ", "°"),
    (r"\%", "%"),
    (r"\,", " "),
    (r"\ ", " "),
    (r"{}", ""),
]

ITALIC_MATH_VARS = set("PVTnRabZfgXxyzijmk")


def _expand_inline_fractions(expr: str) -> str:
    """Convierte \\frac{num}{den} en texto limpio num/den preservando sub/superíndices."""
    pattern = re.compile(r"\\frac\{([^{}]+)\}\{([^{}]+)\}")
    while pattern.search(expr):
        def _repl(m):
            num, den = m.group(1).strip(), m.group(2).strip()
            # Si numerador o denominador tienen suma/resta, envolver en paréntesis
            if any(op in num for op in (" + ", " - ")):
                num = f"({num})"
            if any(op in den for op in (" + ", " - ")):
                den = f"({den})"
            return f"{num}/{den}"
        expr = pattern.sub(_repl, expr)
    return expr


def _find_matching_brace(s: str, open_idx: int) -> int:
    """Encuentra la llave de cierre '}' correspondiente a s[open_idx] == '{'."""
    depth = 0
    for idx in range(open_idx, len(s)):
        if s[idx] == "{":
            depth += 1
        elif s[idx] == "}":
            depth -= 1
            if depth == 0:
                return idx
    return -1


def add_inline_math_runs(
    paragraph,
    latex: str,
    bold: bool = False,
    font_size: Optional[float] = None,
    color: Optional[RGBColor] = None,
) -> None:
    """Renderiza una expresión LaTeX en línea usando runs nativos de Word (subíndice/superíndice)."""
    s = latex.strip()
    s = _expand_inline_fractions(s)
    for k, v in LATEX_SIMPLE_REPLACEMENTS:
        s = s.replace(k, v)

    # Tokenizar \text{...}, _{...}, ^{...}, _x, ^x y texto normal
    i = 0
    n = len(s)

    def emit(txt: str, italic: bool = False, sub: bool = False, sup: bool = False):
        if not txt:
            return
        r = paragraph.add_run(txt)
        r.font.name = FONT_BODY
        r.bold = bold
        r.italic = italic
        if sub:
            r.font.subscript = True
        if sup:
            r.font.superscript = True
        if font_size:
            r.font.size = Pt(font_size)
        if color:
            r.font.color.rgb = color

    while i < n:
        # \text{...} -> texto recto
        if s.startswith(r"\text{", i):
            end = _find_matching_brace(s, i + 5)
            if end != -1:
                emit(s[i + 6 : end], italic=False)
                i = end + 1
                continue
        # Subíndice / superíndice con soporte para llaves anidadas (p. ej. _{\text{atm}})
        if s[i] in ("_", "^") and i + 1 < n:
            is_sub = s[i] == "_"
            i += 1
            if s[i] == "{":
                end = _find_matching_brace(s, i)
                if end != -1:
                    inner = s[i + 1 : end]
                    inner = re.sub(r"\\text\{([^}]*)\}", r"\1", inner)
                    inner = inner.replace("{", "").replace("}", "")
                    emit(inner, italic=False, sub=is_sub, sup=not is_sub)
                    i = end + 1
                    continue
            else:
                ch = s[i]
                emit(ch, italic=False, sub=is_sub, sup=not is_sub)
                i += 1
                continue

        # Caracteres literales / letras matemáticas
        ch = s[i]
        if ch in ("{", "}"):
            i += 1
            continue
        if ch.isalpha():
            # Verificar si es parte de una palabra larga (como nb, atm, mol, real) o variable suelta
            j = i
            while j < n and s[j].isalpha():
                j += 1
            word = s[i:j]
            if word in ("atm", "mol", "mmol", "kPa", "Pa", "mmHg", "bar", "psi", "mL", "real", "ideal"):
                emit(word, italic=False)
            elif len(word) <= 3 and all(c in ITALIC_MATH_VARS for c in word):
                emit(word, italic=True)
            else:
                emit(word, italic=(len(word) == 1 and word in ITALIC_MATH_VARS))
            i = j
        else:
            emit(ch, italic=False)
            i += 1


INLINE_TOKEN_RE = re.compile(
    r"(\*\*(?:(?!\*\*).)+?\*\*|\*[^*\n]+?\*|`[^`\n]+?`|\$[^$\n]+?\$)"
)


def add_formatted_text(
    paragraph,
    text: str,
    base_bold: bool = False,
    base_italic: bool = False,
    font_size: Optional[float] = None,
    color: Optional[RGBColor] = None,
) -> None:
    """Parsea negritas (**), cursivas (*), código (`) y matemáticas en línea ($) sin dejar sintaxis cruda."""
    pos = 0
    for m in INLINE_TOKEN_RE.finditer(text):
        if m.start() > pos:
            plain = text[pos : m.start()]
            r = paragraph.add_run(plain)
            r.font.name = FONT_BODY
            r.bold = base_bold
            r.italic = base_italic
            if font_size:
                r.font.size = Pt(font_size)
            if color:
                r.font.color.rgb = color

        tok = m.group(0)
        if tok.startswith("**") and tok.endswith("**"):
            inner = tok[2:-2]
            # Permitir sub-tokens ($...$ o `...`) dentro de negritas
            add_formatted_text(
                paragraph,
                inner,
                base_bold=True,
                base_italic=base_italic,
                font_size=font_size,
                color=color,
            )
        elif tok.startswith("*") and tok.endswith("*"):
            inner = tok[1:-1]
            add_formatted_text(
                paragraph,
                inner,
                base_bold=base_bold,
                base_italic=True,
                font_size=font_size,
                color=color,
            )
        elif tok.startswith("`") and tok.endswith("`"):
            code_txt = tok[1:-1]
            r = paragraph.add_run(code_txt)
            r.font.name = FONT_MONO
            r.bold = base_bold
            r.font.size = Pt((font_size or 11) - 1.0)
            r.font.color.rgb = color if color == RGB_WHITE else RGB_H2
        elif tok.startswith("$") and tok.endswith("$"):
            add_inline_math_runs(
                paragraph,
                tok[1:-1],
                bold=base_bold,
                font_size=font_size,
                color=color,
            )
        pos = m.end()

    if pos < len(text):
        r = paragraph.add_run(text[pos:])
        r.font.name = FONT_BODY
        r.bold = base_bold
        r.italic = base_italic
        if font_size:
            r.font.size = Pt(font_size)
        if color:
            r.font.color.rgb = color


# ---------------------------------------------------------------------------
# Constructores de bloques en Word
# ---------------------------------------------------------------------------
def configure_styles(doc: Document) -> None:
    normal = doc.styles["Normal"]
    normal.font.name = FONT_BODY
    normal.font.size = Pt(11)
    normal.font.color.rgb = RGB_TEXT
    normal.paragraph_format.line_spacing = 1.15
    normal.paragraph_format.space_after = Pt(5)
    normal.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY

    for lvl, size, rgb, before, after in (
        ("Heading 1", 15, RGB_H1, 14, 6),
        ("Heading 2", 12.5, RGB_H2, 11, 4),
        ("Heading 3", 11, RGB_H3, 8, 3),
    ):
        st = doc.styles[lvl]
        st.font.name = FONT_BODY
        st.font.size = Pt(size)
        st.font.bold = True
        st.font.color.rgb = rgb
        st.paragraph_format.space_before = Pt(before)
        st.paragraph_format.space_after = Pt(after)
        st.paragraph_format.keep_with_next = True
        st.paragraph_format.line_spacing = 1.15
        st.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.LEFT


def configure_section_geometry(section) -> None:
    # Tamaño Carta: 21.59 x 27.94 cm (8.5 x 11 in)
    section.page_width = Inches(8.5)
    section.page_height = Inches(11.0)
    section.top_margin = Cm(2.5)
    section.bottom_margin = Cm(2.5)
    section.left_margin = Cm(2.5)
    section.right_margin = Cm(2.5)
    section.header_distance = Cm(1.25)
    section.footer_distance = Cm(1.25)


def build_cover_page(doc: Document) -> None:
    """Página 1: Portada académica institucional con logo de Nao's Lab centrado."""
    logo_path = next((p for p in LOGO_CANDIDATES if p.exists()), None)

    p_logo = doc.add_paragraph()
    p_logo.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_logo.paragraph_format.space_before = Pt(10)
    p_logo.paragraph_format.space_after = Pt(14)
    if logo_path is not None:
        stream = build_rounded_logo_stream(logo_path)
        p_logo.add_run().add_picture(stream, width=Cm(3.6))
    else:
        # Recuadro estilizado si no existiera logo
        tbl = doc.add_table(rows=1, cols=1)
        tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
        cell = tbl.cell(0, 0)
        set_cell_shading(cell, HEX_ALT_ROW)
        set_cell_borders(
            cell,
            top={"val": "dashed", "sz": "8", "color": HEX_ACCENT},
            bottom={"val": "dashed", "sz": "8", "color": HEX_ACCENT},
            left={"val": "dashed", "sz": "8", "color": HEX_ACCENT},
            right={"val": "dashed", "sz": "8", "color": HEX_ACCENT},
        )
        p = cell.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = p.add_run("[INSERTAR LOGO DE NAO'S LAB]")
        r.bold = True
        r.font.color.rgb = RGB_H1

    # Datos institucionales
    for txt, sz, rgb, bold, sp_after in (
        ("[NOMBRE DE LA UNIVERSIDAD / FACULTAD]", 14.5, RGB_H1, True, 4),
        ("[CARRERA]", 12, RGB_H2, True, 2),
        ("[MATERIA]", 11.5, RGB_H3, False, 16),
    ):
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.paragraph_format.space_after = Pt(sp_after)
        r = p.add_run(txt)
        r.font.name = FONT_BODY
        r.font.size = Pt(sz)
        r.bold = bold
        r.font.color.rgb = rgb

    # Línea divisoria superior
    p_div1 = doc.add_paragraph()
    p_div1.paragraph_format.space_before = Pt(4)
    p_div1.paragraph_format.space_after = Pt(22)
    set_paragraph_bottom_border(p_div1, color=HEX_H1, sz="12")

    # Bloque de título del proyecto
    p_kicker = doc.add_paragraph()
    p_kicker.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_kicker.paragraph_format.space_after = Pt(8)
    r_k = p_kicker.add_run("DOCUMENTO TÉCNICO")
    r_k.font.name = FONT_BODY
    r_k.font.size = Pt(22)
    r_k.bold = True
    r_k.font.color.rgb = RGB_H1

    p_title = doc.add_paragraph()
    p_title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_title.paragraph_format.space_after = Pt(10)
    r_t1 = p_title.add_run("Desarrollo de una aplicación móvil sobre leyes de los gases: ")
    r_t1.font.name = FONT_BODY
    r_t1.font.size = Pt(16)
    r_t1.bold = True
    r_t1.font.color.rgb = RGB_H2
    r_t2 = p_title.add_run("Nao's Lab")
    r_t2.font.name = FONT_BODY
    r_t2.font.size = Pt(16)
    r_t2.bold = True
    r_t2.italic = True
    r_t2.font.color.rgb = RGB_H3

    p_sub = doc.add_paragraph()
    p_sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_sub.paragraph_format.space_after = Pt(24)
    r_s = p_sub.add_run(
        "Calculadora, guía interactiva y simulador móvil de gases ideales y gases reales "
        "(Ecuación de Van der Waals)"
    )
    r_s.font.name = FONT_BODY
    r_s.font.size = Pt(11.5)
    r_s.italic = True
    r_s.font.color.rgb = RGB_MUTED

    # Línea divisoria inferior
    p_div2 = doc.add_paragraph()
    p_div2.paragraph_format.space_before = Pt(4)
    p_div2.paragraph_format.space_after = Pt(28)
    set_paragraph_bottom_border(p_div2, color=HEX_H3, sz="8")

    # Tarjeta estructurada de datos del equipo
    tbl = doc.add_table(rows=3, cols=2)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_fixed_width(tbl, 13.8)

    meta_rows = [
        ("Integrantes del equipo:", "[INTEGRANTES DEL EQUIPO]"),
        ("Docente:", "[DOCENTE]"),
        ("Lugar y fecha:", "[LUGAR Y FECHA]"),
    ]
    col_widths = [Cm(5.0), Cm(8.8)]
    for idx, (label, val) in enumerate(meta_rows):
        row = tbl.rows[idx]
        set_row_cant_split(row)
        c0, c1 = row.cells[0], row.cells[1]
        c0.width, c1.width = col_widths[0], col_widths[1]
        set_cell_shading(c0, HEX_ALT_ROW)
        set_cell_shading(c1, HEX_ALT_ROW)
        set_cell_margins(c0, top=110, bottom=110, left=160, right=100)
        set_cell_margins(c1, top=110, bottom=110, left=100, right=160)
        border_bottom = {"val": "single", "sz": "4", "color": "DDD6FE"} if idx < 2 else {"val": "none", "sz": "0", "color": "FFFFFF"}
        set_cell_borders(
            c0,
            left={"val": "single", "sz": "24", "color": HEX_H1},
            right={"val": "none", "sz": "0", "color": "FFFFFF"},
            top={"val": "none", "sz": "0", "color": "FFFFFF"},
            bottom=border_bottom,
        )
        set_cell_borders(
            c1,
            left={"val": "none", "sz": "0", "color": "FFFFFF"},
            right={"val": "none", "sz": "0", "color": "FFFFFF"},
            top={"val": "none", "sz": "0", "color": "FFFFFF"},
            bottom=border_bottom,
        )
        p0 = c0.paragraphs[0]
        p0.alignment = WD_ALIGN_PARAGRAPH.LEFT
        p0.paragraph_format.space_after = Pt(0)
        r0 = p0.add_run(label)
        r0.font.name = FONT_BODY
        r0.font.size = Pt(11)
        r0.bold = True
        r0.font.color.rgb = RGB_H1

        p1 = c1.paragraphs[0]
        p1.alignment = WD_ALIGN_PARAGRAPH.LEFT
        p1.paragraph_format.space_after = Pt(0)
        r1 = p1.add_run(val)
        r1.font.name = FONT_BODY
        r1.font.size = Pt(11)
        r1.font.color.rgb = RGB_TEXT

    doc.add_page_break()


def build_toc_page(doc: Document) -> None:
    """Página 2: Tabla de contenido nativa de Word seguida de salto de sección."""
    p_title = doc.add_paragraph()
    p_title.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p_title.paragraph_format.space_before = Pt(4)
    p_title.paragraph_format.space_after = Pt(10)
    r = p_title.add_run("Tabla de contenido")
    r.font.name = FONT_BODY
    r.font.size = Pt(16)
    r.bold = True
    r.font.color.rgb = RGB_H1
    set_paragraph_bottom_border(p_title, color=HEX_H1, sz="8")

    p_toc = doc.add_paragraph()
    p_toc.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p_toc.paragraph_format.space_after = Pt(8)
    add_field(
        p_toc,
        r'TOC \o "1-3" \h \z \u',
        placeholder_text=(
            "Tabla de contenido automática de Word. Al abrir el documento, acepte "
            "«Actualizar campos» o presione clic derecho → «Actualizar campos» (F9)."
        ),
        font_size=10,
        font_color=RGB_MUTED,
        italic=True,
    )

    # Nueva sección a partir de la Página 3 para activar encabezados y pies
    sec2 = doc.add_section(WD_SECTION.NEW_PAGE)
    configure_section_geometry(sec2)
    sec2.different_first_page_header_footer = False
    sec2.header.is_linked_to_previous = False
    sec2.footer.is_linked_to_previous = False

    # Encabezado discreto (desde página 3)
    hdr_p = sec2.header.paragraphs[0]
    hdr_p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    hdr_p.paragraph_format.space_after = Pt(2)
    r_h = hdr_p.add_run("Documento Técnico — Nao's Lab")
    r_h.font.name = FONT_BODY
    r_h.font.size = Pt(9)
    r_h.italic = True
    r_h.font.color.rgb = RGB_MUTED
    set_paragraph_bottom_border(hdr_p, color="DDD6FE", sz="6")

    # Pie de página con numeración automática "Página X de Y" (desde página 3)
    ftr_p = sec2.footer.paragraphs[0]
    ftr_p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    ftr_p.paragraph_format.space_before = Pt(2)
    set_paragraph_top_border(ftr_p, color=HEX_BORDER, sz="4")

    r_f1 = ftr_p.add_run("Página ")
    r_f1.font.name = FONT_BODY
    r_f1.font.size = Pt(9)
    r_f1.font.color.rgb = RGB_MUTED
    add_field(ftr_p, "PAGE", placeholder_text="3", font_size=9, font_color=RGB_MUTED)
    r_f2 = ftr_p.add_run(" de ")
    r_f2.font.name = FONT_BODY
    r_f2.font.size = Pt(9)
    r_f2.font.color.rgb = RGB_MUTED
    add_field(ftr_p, "NUMPAGES", placeholder_text="1", font_size=9, font_color=RGB_MUTED)


def add_code_box(doc: Document, lines: list[str]) -> None:
    """Recuadro sombreado (#F8FAFC) con Consolas 9 pt para árbol de directorios o pseudocódigo."""
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_fixed_width(tbl, CONTENT_WIDTH_CM)
    row = tbl.rows[0]
    set_row_cant_split(row)
    cell = row.cells[0]
    cell.width = Cm(CONTENT_WIDTH_CM)
    set_cell_shading(cell, HEX_CODE_BG)
    set_cell_margins(cell, top=110, bottom=110, left=150, right=120)
    set_cell_borders(
        cell,
        top={"val": "single", "sz": "4", "color": HEX_BORDER},
        bottom={"val": "single", "sz": "4", "color": HEX_BORDER},
        right={"val": "single", "sz": "4", "color": HEX_BORDER},
        left={"val": "single", "sz": "18", "color": HEX_H2},
    )

    max_len = max((len(ln) for ln in lines), default=0)
    font_sz = 8.0 if max_len > 92 else 9.0

    p = cell.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p.paragraph_format.line_spacing = 1.08
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(0)
    for idx, ln in enumerate(lines):
        if idx > 0:
            p.add_run("\n")
        r = p.add_run(ln)
        r.font.name = FONT_MONO
        r.font.size = Pt(font_sz)
        r.font.color.rgb = RGB_TEXT

    spacer = doc.add_paragraph()
    spacer.paragraph_format.space_before = Pt(0)
    spacer.paragraph_format.space_after = Pt(4)


def add_capture_placeholder_box(doc: Document, text: str) -> None:
    """Convierte [INSERTAR CAPTURA...] en un recuadro sombreado con borde visible."""
    clean = text.strip().lstrip(">").strip()
    clean = re.sub(r"^\*\*(.+)\*\*$", r"\1", clean).strip()

    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_fixed_width(tbl, 15.2)
    row = tbl.rows[0]
    set_row_cant_split(row)
    cell = row.cells[0]
    cell.width = Cm(15.2)
    cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
    set_cell_shading(cell, HEX_ALT_ROW)
    set_cell_margins(cell, top=220, bottom=220, left=180, right=180)
    set_cell_borders(
        cell,
        top={"val": "dashed", "sz": "10", "color": HEX_ACCENT},
        bottom={"val": "dashed", "sz": "10", "color": HEX_ACCENT},
        left={"val": "dashed", "sz": "10", "color": HEX_ACCENT},
        right={"val": "dashed", "sz": "10", "color": HEX_ACCENT},
    )

    p1 = cell.paragraphs[0]
    p1.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p1.paragraph_format.space_before = Pt(0)
    p1.paragraph_format.space_after = Pt(4)
    add_formatted_text(p1, clean, base_bold=True, font_size=10, color=RGB_H1)

    p2 = cell.add_paragraph()
    p2.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p2.paragraph_format.space_before = Pt(0)
    p2.paragraph_format.space_after = Pt(0)
    r2 = p2.add_run("Espacio reservado para pegar la captura de pantalla correspondiente")
    r2.font.name = FONT_BODY
    r2.font.size = Pt(8.8)
    r2.italic = True
    r2.font.color.rgb = RGB_MUTED

    spacer = doc.add_paragraph()
    spacer.paragraph_format.space_before = Pt(0)
    spacer.paragraph_format.space_after = Pt(6)


def add_display_equation(doc: Document, expr: str) -> None:
    png_path, width_cm = render_display_equation_png(expr)
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_before = Pt(5)
    p.paragraph_format.space_after = Pt(6)
    p.add_run().add_picture(str(png_path), width=Cm(width_cm))


def add_figure_image(doc: Document, img_path: Path, width_cm: float = 14.5) -> None:
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_before = Pt(6)
    p.paragraph_format.space_after = Pt(3)
    p.paragraph_format.keep_with_next = True
    p.add_run().add_picture(str(img_path), width=Cm(width_cm))


def _compute_table_col_widths(headers: list[str]) -> tuple[list[float], float, int]:
    """Devuelve (anchos_cm, font_size_pt, horiz_padding_dxa) optimizados por tabla."""
    ncols = len(headers)
    if ncols == 3:
        # Tabla 1: Herramienta / Versión / Función
        return [4.4, 2.7, CONTENT_WIDTH_CM - 7.1], 9.2, 95
    if ncols == 4 and "Frecuencia" in headers[2]:
        # Tabla 5: Indicadores categóricos
        return [4.5, 6.4, 2.6, CONTENT_WIDTH_CM - 13.5], 9.2, 90
    if ncols == 4:
        # Tabla 2: Catálogo de gases Van der Waals
        return [4.6, 2.3, 4.9, CONTENT_WIDTH_CM - 11.8], 9.5, 95
    if ncols == 5:
        # Tabla 3: Conversiones de unidades
        return [2.7, 1.8, 2.0, 5.05, CONTENT_WIDTH_CM - 11.55], 9.0, 80
    if ncols == 12:
        # Tabla 4: Resultados cuantitativos Likert (12 columnas compactas)
        widths = [3.15, 0.92, 1.02, 0.85, 0.72, 0.72, 1.48, 1.42, 1.24, 1.24, 1.24, 2.59]
        scale = CONTENT_WIDTH_CM / sum(widths)
        return [w * scale for w in widths], 7.4, 42
    # Fallback uniforme
    return [CONTENT_WIDTH_CM / ncols] * ncols, 9.0, 85


def add_markdown_table(doc: Document, table_lines: list[str]) -> None:
    rows_raw = []
    aligns: list[WD_ALIGN_PARAGRAPH] = []

    for idx, line in enumerate(table_lines):
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if idx == 1 and all(re.fullmatch(r":?-{2,}:?", c.replace(" ", "")) for c in cells):
            for c in cells:
                c_clean = c.replace(" ", "")
                if c_clean.startswith(":") and c_clean.endswith(":"):
                    aligns.append(WD_ALIGN_PARAGRAPH.CENTER)
                elif c_clean.endswith(":"):
                    aligns.append(WD_ALIGN_PARAGRAPH.RIGHT)
                else:
                    aligns.append(WD_ALIGN_PARAGRAPH.LEFT)
            continue
        rows_raw.append(cells)

    if not rows_raw:
        return

    headers = rows_raw[0]
    ncols = len(headers)
    while len(aligns) < ncols:
        aligns.append(WD_ALIGN_PARAGRAPH.LEFT)

    col_widths, font_sz, pad_x = _compute_table_col_widths(headers)

    tbl = doc.add_table(rows=len(rows_raw), cols=ncols)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_fixed_width(tbl, CONTENT_WIDTH_CM)
    set_table_borders(tbl, color=HEX_BORDER, sz="4")

    for r_idx, row_vals in enumerate(rows_raw):
        row = tbl.rows[r_idx]
        set_row_cant_split(row)
        is_header = r_idx == 0
        if is_header:
            set_row_header(row)

        for c_idx in range(ncols):
            val = row_vals[c_idx] if c_idx < len(row_vals) else ""
            cell = row.cells[c_idx]
            cell.width = Cm(col_widths[c_idx])
            cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
            set_cell_margins(cell, top=65, bottom=65, left=pad_x, right=pad_x)

            if is_header:
                set_cell_shading(cell, HEX_H1)
            elif r_idx % 2 == 0:
                set_cell_shading(cell, HEX_ALT_ROW)

            p = cell.paragraphs[0]
            p.alignment = aligns[c_idx] if not is_header else (
                WD_ALIGN_PARAGRAPH.CENTER if c_idx > 0 else WD_ALIGN_PARAGRAPH.LEFT
            )
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.line_spacing = 1.08

            add_formatted_text(
                p,
                val,
                base_bold=is_header,
                font_size=font_sz,
                color=RGB_WHITE if is_header else RGB_TEXT,
            )

    spacer = doc.add_paragraph()
    spacer.paragraph_format.space_before = Pt(0)
    spacer.paragraph_format.space_after = Pt(5)


# ---------------------------------------------------------------------------
# Parser principal del Markdown del cuerpo (desde ## 2. Introducción)
# ---------------------------------------------------------------------------
def parse_and_append_body(doc: Document, md_text: str) -> None:
    lines = md_text.splitlines()

    # Saltar Portada y Tabla de contenido estática del Markdown (ya generadas nativamente)
    start_idx = 0
    for idx, ln in enumerate(lines):
        if ln.strip().startswith("## 2. Introducción"):
            start_idx = idx
            break

    i = start_idx
    n = len(lines)

    while i < n:
        line = lines[i]
        stripped = line.strip()

        # Ignorar líneas vacías y separadores horizontales ---
        if not stripped or stripped == "---":
            i += 1
            continue

        # Encabezados ##, ###, ####
        if stripped.startswith("## "):
            p = doc.add_paragraph(style="Heading 1")
            add_formatted_text(p, stripped[3:].strip(), base_bold=True, font_size=15, color=RGB_H1)
            set_paragraph_bottom_border(p, color="E9D5FF", sz="6")
            i += 1
            continue

        if stripped.startswith("### "):
            p = doc.add_paragraph(style="Heading 2")
            add_formatted_text(p, stripped[4:].strip(), base_bold=True, font_size=12.5, color=RGB_H2)
            i += 1
            continue

        if stripped.startswith("#### "):
            p = doc.add_paragraph(style="Heading 3")
            add_formatted_text(p, stripped[5:].strip(), base_bold=True, font_size=11, color=RGB_H3)
            i += 1
            continue

        # Bloques de código cercados (```mermaid, ```text, etc.)
        if stripped.startswith("```"):
            lang = stripped[3:].strip().lower()
            block_lines = []
            i += 1
            while i < n and not lines[i].strip().startswith("```"):
                block_lines.append(lines[i])
                i += 1
            i += 1  # saltar cierre ```

            if lang == "mermaid":
                render_flowchart_png(FLOWCHART_PATH)
                add_figure_image(doc, FLOWCHART_PATH, width_cm=13.2)
                p_cap = doc.add_paragraph()
                p_cap.alignment = WD_ALIGN_PARAGRAPH.CENTER
                p_cap.paragraph_format.space_after = Pt(8)
                r_cap = p_cap.add_run(
                    "Diagrama de flujo del proceso de validación, cálculo algebraico/numérico "
                    "y simulación visual en Nao's Lab."
                )
                r_cap.font.name = FONT_BODY
                r_cap.font.size = Pt(9.5)
                r_cap.italic = True
                r_cap.font.color.rgb = RGB_MUTED
            else:
                add_code_box(doc, block_lines)
            continue

        # Ecuaciones en bloque $$...$$
        if stripped.startswith("$$") and stripped.endswith("$$") and len(stripped) > 4:
            add_display_equation(doc, stripped[2:-2].strip())
            i += 1
            continue

        # Marcadores de capturas de pantalla (> **[INSERTAR CAPTURA...])
        if stripped.startswith(">") and "INSERTAR CAPTURA" in stripped:
            add_capture_placeholder_box(doc, stripped)
            i += 1
            continue

        # Imágenes Markdown ![alt](ruta)
        m_img = re.match(r"^!\[([^\]]*)\]\(([^)]+)\)$", stripped)
        if m_img:
            rel_path = m_img.group(2).strip()
            img_path = (DOCS_DIR / rel_path).resolve()
            if img_path.exists():
                add_figure_image(doc, img_path, width_cm=14.5)
            i += 1
            continue

        # Tablas Markdown
        if stripped.startswith("|") and i + 1 < n and lines[i + 1].strip().startswith("|"):
            table_lines = []
            while i < n and lines[i].strip().startswith("|"):
                table_lines.append(lines[i])
                i += 1
            add_markdown_table(doc, table_lines)
            continue

        # Listas numeradas (1. ...) y viñetas (* ... / - ..., incluyendo anidadas con 2-4 espacios)
        m_num = re.match(r"^(\s*)(\d+)\.\s+(.*)$", line)
        m_bul = re.match(r"^(\s*)[*-]\s+(.*)$", line)
        if m_num or m_bul:
            if m_num:
                indent_spaces = len(m_num.group(1))
                num_label = m_num.group(2)
                content = m_num.group(3).strip()
                p = doc.add_paragraph()
                p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
                left_cm = 0.75 + (0.65 if indent_spaces >= 2 else 0.0)
                p.paragraph_format.left_indent = Cm(left_cm)
                p.paragraph_format.first_line_indent = Cm(-0.50)
                p.paragraph_format.space_before = Pt(1)
                p.paragraph_format.space_after = Pt(3.5)
                r_num = p.add_run(f"{num_label}. ")
                r_num.font.name = FONT_BODY
                r_num.font.size = Pt(11)
                r_num.bold = True
                r_num.font.color.rgb = RGB_H2
                add_formatted_text(p, content)
            else:
                indent_spaces = len(m_bul.group(1))
                content = m_bul.group(2).strip()
                p = doc.add_paragraph()
                p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
                is_nested = indent_spaces >= 2
                left_cm = 1.35 if is_nested else 0.75
                bullet_char = "◦ " if is_nested else "• "
                p.paragraph_format.left_indent = Cm(left_cm)
                p.paragraph_format.first_line_indent = Cm(-0.42)
                p.paragraph_format.space_before = Pt(1)
                p.paragraph_format.space_after = Pt(3)
                r_b = p.add_run(bullet_char)
                r_b.font.name = FONT_BODY
                r_b.font.size = Pt(11)
                r_b.bold = not is_nested
                r_b.font.color.rgb = RGB_H3 if is_nested else RGB_H2
                add_formatted_text(p, content)
            i += 1
            continue

        # Pies de figura (*Figura X. ...*)
        if re.match(r"^\*Figura\s+\d+\.", stripped) and stripped.endswith("*"):
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            p.paragraph_format.space_before = Pt(2)
            p.paragraph_format.space_after = Pt(10)
            add_formatted_text(p, stripped, font_size=9.5, color=RGB_MUTED)
            i += 1
            continue

        # Títulos de tabla (**Tabla X.** *...*)
        if stripped.startswith("**Tabla "):
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.LEFT
            p.paragraph_format.space_before = Pt(8)
            p.paragraph_format.space_after = Pt(4)
            p.paragraph_format.keep_with_next = True
            add_formatted_text(p, stripped, font_size=10, color=RGB_H1)
            i += 1
            continue

        # Párrafo normal
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        p.paragraph_format.space_after = Pt(5.5)
        add_formatted_text(p, stripped)
        i += 1


def main() -> None:
    if not MD_PATH.exists():
        raise FileNotFoundError(f"No se encontró el archivo fuente: {MD_PATH}")

    md_text = MD_PATH.read_text(encoding="utf-8")

    doc = Document()
    configure_styles(doc)
    enable_update_fields_on_open(doc)

    # Sección 1: Portada (Página 1) y TOC (Página 2) sin encabezado ni pie
    sec1 = doc.sections[0]
    configure_section_geometry(sec1)
    sec1.different_first_page_header_footer = True

    build_cover_page(doc)
    build_toc_page(doc)
    parse_and_append_body(doc, md_text)

    doc.save(OUT_DOCX)
    print(f"Documento Word generado exitosamente: {OUT_DOCX}")


if __name__ == "__main__":
    main()
