"""
Script para generar las gráficas estadísticas oficiales del Documento Técnico
de la aplicación móvil Nao's Lab (n = 23 estudiantes universitarios).

Salida (300 DPI):
  - docs/graficas/grafica_promedios_rubros.png
  - docs/graficas/grafica_distribucion_likert.png
  - docs/graficas/grafica_indicadores_categoricos.png
"""

from pathlib import Path
import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
import numpy as np

# Configuración global de estilo académico (impresión clara + paleta coherente con Nao's Lab)
plt.rcParams.update(
    {
        "font.family": "DejaVu Sans",
        "font.size": 10,
        "axes.titlesize": 13,
        "axes.titleweight": "bold",
        "axes.labelsize": 10.5,
        "axes.edgecolor": "#CBD5E1",
        "axes.linewidth": 0.9,
        "figure.facecolor": "#FFFFFF",
        "axes.facecolor": "#FFFFFF",
        "savefig.facecolor": "#FFFFFF",
        "savefig.dpi": 300,
    }
)

OUT_DIR = Path(__file__).resolve().parent / "graficas"
OUT_DIR.mkdir(parents=True, exist_ok=True)

# Paleta coherente con el tema smartsword de Nao's Lab adaptada a fondo blanco académico
COLOR_PURPLE_DARK = "#2B1463"
COLOR_PURPLE_MID = "#5B21B6"
COLOR_CYAN = "#0891B2"
COLOR_AMBER = "#F59E0B"
COLOR_ORANGE = "#EA580C"
COLOR_RED = "#DC2626"
COLOR_EMERALD = "#059669"
COLOR_SLATE = "#475569"
COLOR_GRID = "#E2E8F0"


def generar_grafica_promedios() -> None:
    """Gráfica 1: Barras horizontales con promedios Likert (1-5) y referencia global (4.63)."""
    rubros = [
        "Facilidad de uso\ny navegación",
        "Velocidad y\nrendimiento",
        "Comprensión de\nlas leyes",
        "Diseño de\ninterfaz visual",
        "Utilidad\nacadémica",
    ]
    promedios = [4.52, 4.61, 4.61, 4.65, 4.78]
    desviaciones = [1.04, 0.78, 0.58, 0.88, 0.67]
    colores = ["#6D28D9", "#4F46E5", "#0891B2", "#3B1E8A", "#2B1463"]

    fig, ax = plt.subplots(figsize=(9.2, 5.2))
    y_pos = np.arange(len(rubros))

    bars = ax.barh(
        y_pos,
        promedios,
        height=0.56,
        color=colores,
        edgecolor="#1E1B4B",
        linewidth=0.6,
        zorder=3,
    )

    # Línea de referencia del promedio global combinado (4.63)
    promedio_global = 4.63
    ax.axvline(
        promedio_global,
        color=COLOR_AMBER,
        linestyle="--",
        linewidth=2.0,
        zorder=4,
    )
    ax.annotate(
        f"Promedio global: {promedio_global:.2f} / 5.00 (92.70 %)",
        xy=(promedio_global, len(rubros) - 0.42),
        xytext=(2.05, len(rubros) - 0.08),
        fontsize=9.5,
        fontweight="bold",
        color="#92400E",
        bbox=dict(
            boxstyle="round,pad=0.35",
            facecolor="#FEF3C7",
            edgecolor=COLOR_AMBER,
            linewidth=1.1,
        ),
        arrowprops=dict(arrowstyle="->", color=COLOR_AMBER, lw=1.5),
        zorder=7,
    )

    # Etiquetas numéricas con media y DE al final de cada barra
    for bar, media, de in zip(bars, promedios, desviaciones):
        ax.text(
            bar.get_width() + 0.08,
            bar.get_y() + bar.get_height() / 2,
            f"{media:.2f}  (DE = {de:.2f})",
            va="center",
            ha="left",
            fontsize=9.5,
            fontweight="bold",
            color="#1E293B",
            bbox=dict(
                boxstyle="square,pad=0.12",
                facecolor="#FFFFFF",
                edgecolor="none",
                alpha=0.94,
            ),
            zorder=6,
        )

    ax.set_yticks(y_pos)
    ax.set_yticklabels(rubros, fontsize=10, color="#1E293B", fontweight="normal")
    ax.set_xlim(0, 5.85)
    ax.set_ylim(-0.6, len(rubros) + 0.25)
    ax.set_xticks([0, 1, 2, 3, 4, 5])
    ax.set_xlabel("Calificación promedio (escala Likert de 1 a 5)", labelpad=8, color="#1E293B")
    ax.set_title(
        "Evaluación cuantitativa de Nao's Lab por rubro (n = 23)",
        pad=14,
        color=COLOR_PURPLE_DARK,
    )

    ax.xaxis.grid(True, linestyle=":", color=COLOR_GRID, zorder=0)
    ax.set_axisbelow(True)
    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)

    fig.tight_layout()
    fig.savefig(OUT_DIR / "grafica_promedios_rubros.png", bbox_inches="tight")
    plt.close(fig)


def generar_grafica_distribucion_likert() -> None:
    """Gráfica 2: Barras apiladas al 100 % con la distribución exacta (1 a 5) por rubro."""
    rubros = [
        "Facilidad de uso\ny navegación",
        "Velocidad y\nrendimiento",
        "Comprensión de\nlas leyes",
        "Diseño de\ninterfaz visual",
        "Utilidad\nacadémica",
    ]
    n = 23

    # Conteos exactos verificados [1, 2, 3, 4, 5] para cada rubro
    conteos = np.array(
        [
            [1, 1, 0, 4, 17],  # Facilidad de uso
            [0, 1, 1, 4, 17],  # Velocidad y rendimiento
            [0, 0, 1, 7, 15],  # Comprensión
            [1, 0, 0, 4, 18],  # Diseño visual
            [0, 1, 0, 2, 20],  # Utilidad académica
        ],
        dtype=float,
    )
    porcentajes = (conteos / n) * 100.0
    aceptacion = ((conteos[:, 3] + conteos[:, 4]) / n) * 100.0

    # Orden de apilado de izquierda a derecha: 5 -> 4 -> 3 -> 2 -> 1 para destacar satisfacción
    orden_indices = [4, 3, 2, 1, 0]
    etiquetas_escala = [
        "5 (Excelente)",
        "4 (Bueno)",
        "3 (Regular)",
        "2 (Deficiente)",
        "1 (Muy deficiente)",
    ]
    colores_escala = [
        COLOR_PURPLE_DARK,
        COLOR_CYAN,
        COLOR_AMBER,
        COLOR_ORANGE,
        COLOR_RED,
    ]

    fig, ax = plt.subplots(figsize=(10.2, 5.4))
    y_pos = np.arange(len(rubros))
    acumulado = np.zeros(len(rubros))

    for idx_col, etiq, color in zip(orden_indices, etiquetas_escala, colores_escala):
        vals = porcentajes[:, idx_col]
        bars = ax.barh(
            y_pos,
            vals,
            left=acumulado,
            height=0.56,
            label=etiq,
            color=color,
            edgecolor="#FFFFFF",
            linewidth=1.0,
            zorder=3,
        )
        for bar, pct, cnt in zip(bars, vals, conteos[:, idx_col]):
            if pct >= 8.0:
                text_color = "#FFFFFF" if idx_col in (4, 3, 1, 0) else "#1E293B"
                ax.text(
                    bar.get_x() + bar.get_width() / 2,
                    bar.get_y() + bar.get_height() / 2,
                    f"{pct:.1f}%\n({int(cnt)})",
                    va="center",
                    ha="center",
                    fontsize=8.2,
                    fontweight="bold",
                    color=text_color,
                    zorder=4,
                )
        acumulado += vals

    # Columna de resumen de aceptación (4 y 5) a la derecha
    for y, acc in zip(y_pos, aceptacion):
        ax.text(
            102.0,
            y,
            f"Aceptación (4–5):\n{acc:.2f} %",
            va="center",
            ha="left",
            fontsize=8.8,
            fontweight="bold",
            color=COLOR_PURPLE_DARK,
        )

    ax.set_yticks(y_pos)
    ax.set_yticklabels(rubros, fontsize=10, color="#1E293B", fontweight="normal")
    ax.set_xlim(0, 124)
    ax.set_xticks([0, 20, 40, 60, 80, 100])
    ax.set_xticklabels(["0%", "20%", "40%", "60%", "80%", "100%"])
    ax.set_xlabel("Distribución porcentual de calificaciones (n = 23)", labelpad=8, color="#1E293B")
    ax.set_title(
        "Distribución porcentual de respuestas en escala Likert (1 a 5)",
        pad=38,
        color=COLOR_PURPLE_DARK,
    )

    ax.legend(
        loc="upper center",
        bbox_to_anchor=(0.44, 1.11),
        ncol=5,
        frameon=False,
        fontsize=8.8,
        handlelength=1.4,
        columnspacing=1.0,
    )

    ax.xaxis.grid(True, linestyle=":", color=COLOR_GRID, zorder=0)
    ax.set_axisbelow(True)
    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)

    fig.tight_layout()
    fig.savefig(OUT_DIR / "grafica_distribucion_likert.png", bbox_inches="tight")
    plt.close(fig)


def generar_grafica_indicadores_categoricos() -> None:
    """Gráfica 3: Comparativa de los 4 indicadores categóricos clave de calidad."""
    indicadores = [
        "Adaptación a\npantalla móvil",
        "Nivel de\nrecomendación",
        "Claridad de guía\ny validaciones",
        "Exactitud de cálculos\ny conversiones",
    ]

    # Respuesta óptima vs respuesta parcial (0 % negativas en los 4 indicadores)
    optima_pct = np.array([82.61, 95.65, 100.00, 100.00])
    optima_cnt = [19, 22, 23, 23]
    optima_txt = [
        "Sí, se vio perfecto",
        "Sí, totalmente",
        "Sí, todo muy claro",
        "Sí, todo calculó bien",
    ]

    parcial_pct = np.array([17.39, 4.35, 0.00, 0.00])
    parcial_cnt = [4, 1, 0, 0]
    parcial_txt = ["Detalle pequeño (4)", "Tal vez (1)", "", ""]

    fig, ax = plt.subplots(figsize=(9.8, 4.9))
    y_pos = np.arange(len(indicadores))

    bars_opt = ax.barh(
        y_pos,
        optima_pct,
        height=0.54,
        color=COLOR_CYAN,
        edgecolor="#0E7490",
        linewidth=0.7,
        label="Evaluación plenamente favorable (óptima)",
        zorder=3,
    )
    mask_par = parcial_pct > 0
    ax.barh(
        y_pos[mask_par],
        parcial_pct[mask_par],
        left=optima_pct[mask_par],
        height=0.54,
        color=COLOR_AMBER,
        edgecolor="#B45309",
        linewidth=0.7,
        label="Evaluación favorable con observación menor / neutral (0 % respuestas negativas)",
        zorder=3,
    )

    for bar, pct, cnt, desc in zip(bars_opt, optima_pct, optima_cnt, optima_txt):
        ax.text(
            bar.get_width() / 2,
            bar.get_y() + bar.get_height() / 2,
            f"{desc}: {pct:.2f}% ({cnt}/23)",
            va="center",
            ha="center",
            fontsize=9.0,
            fontweight="bold",
            color="#FFFFFF",
            zorder=4,
        )

    for y, pct, label_p in zip(y_pos, parcial_pct, parcial_txt):
        if pct > 0:
            ax.text(
                101.5,
                y,
                f"{label_p}: {pct:.2f}%",
                va="center",
                ha="left",
                fontsize=8.6,
                fontweight="bold",
                color="#92400E",
                zorder=4,
            )

    ax.set_yticks(y_pos)
    ax.set_yticklabels(indicadores, fontsize=10, color="#1E293B", fontweight="normal")
    ax.set_xlim(0, 128)
    ax.set_xticks([0, 20, 40, 60, 80, 100])
    ax.set_xticklabels(["0%", "20%", "40%", "60%", "80%", "100%"])
    ax.set_xlabel("Porcentaje de participantes (n = 23)", labelpad=8, color="#1E293B")
    ax.set_title(
        "Indicadores categóricos de calidad funcional, responsividad y recomendación",
        pad=36,
        color=COLOR_PURPLE_DARK,
    )

    patch_opt = mpatches.Patch(color=COLOR_CYAN, label="Respuesta óptima")
    patch_par = mpatches.Patch(color=COLOR_AMBER, label="Observación menor / Tal vez (0 % negativas)")
    ax.legend(
        handles=[patch_opt, patch_par],
        loc="upper center",
        bbox_to_anchor=(0.44, 1.11),
        ncol=2,
        frameon=False,
        fontsize=9.0,
    )

    ax.xaxis.grid(True, linestyle=":", color=COLOR_GRID, zorder=0)
    ax.set_axisbelow(True)
    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)

    fig.tight_layout()
    fig.savefig(OUT_DIR / "grafica_indicadores_categoricos.png", bbox_inches="tight")
    plt.close(fig)


if __name__ == "__main__":
    generar_grafica_promedios()
    generar_grafica_distribucion_likert()
    generar_grafica_indicadores_categoricos()
    print("Gráficas generadas correctamente en:", OUT_DIR)
