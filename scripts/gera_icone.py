#!/usr/bin/env python3
"""
Gera app/icon.svg — o monograma SS que aparece na aba do navegador.

    python3 scripts/gera_icone.py

O contorno sai do glifo "S" do próprio Orbitron usado no site, extraído do
woff2 que o next/font baixou. Assim o ícone é a mesma marca do cabeçalho, em
vetor, e não um desenho parecido feito à mão.

Duas diferenças em relação à marca da página, ambas por causa do tamanho: o
traço amarelo é proporcionalmente mais grosso (a 16px um traço fino some) e os
dois "S" vão num único `path`, com `paint-order: stroke fill` — assim todo o
contorno é pintado antes de qualquer preenchimento e nenhum "S" cobre a borda
do outro.
"""

import glob
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont

RAIZ = Path(__file__).resolve().parent.parent
SAIDA = RAIZ / "app" / "icon.svg"

INK = "#141413"
VERMELHO = "#EB001B"
AMARELO = "#F79E1B"

# Traço mais grosso que os 0.04em da página: em 16px o contorno precisa
# sobreviver a um pixel. Em unidades de fonte (upm 1000).
TRACO = 74
# Fecha o vão entre os dois "S" do mesmo jeito que o CSS faz com margin-left.
APROXIMA = 62
MARGEM = 90


def achar_orbitron() -> Path:
    for caminho in glob.glob(str(RAIZ / ".next/static/media/*.woff2")):
        try:
            fonte = TTFont(caminho, fontNumber=0)
        except Exception:
            continue
        if "Orbitron" in (fonte["name"].getDebugName(1) or ""):
            return Path(caminho)
    raise SystemExit(
        "Orbitron não encontrado em .next/static/media — rode `npx next build` antes."
    )


def main() -> None:
    caminho = achar_orbitron()
    fonte = TTFont(caminho, fontNumber=0)
    upm = fonte["head"].unitsPerEm
    glifo = fonte.getBestCmap()[ord("S")]
    avanco = fonte["hmtx"][glifo][0]

    caneta = SVGPathPen(fonte.getGlyphSet())
    fonte.getGlyphSet()[glifo].draw(caneta)
    desenho = caneta.getCommands()

    caixa = fonte["glyf"][glifo]
    x0, x1 = caixa.xMin, caixa.xMax
    alto = caixa.yMax

    # O segundo "S" começa onde o primeiro termina, menos a aproximação, e é
    # espelhado dentro da própria caixa: translate(início + avanço) scale(-1,1).
    inicio2 = avanco - APROXIMA
    espelho = inicio2 + avanco

    tinta_x0 = x0
    tinta_x1 = inicio2 + (avanco - x0)
    largura = (tinta_x1 - tinta_x0) + TRACO + 2 * MARGEM
    altura = alto + TRACO + 2 * MARGEM
    lado = max(largura, altura)

    # Centraliza a marca num quadrado — favicon não é retangular.
    dx = (lado - largura) / 2 + MARGEM + TRACO / 2 - tinta_x0
    dy = (lado - altura) / 2 + MARGEM + TRACO / 2

    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {lado:.0f} {lado:.0f}">
  <rect width="{lado:.0f}" height="{lado:.0f}" fill="{INK}"/>
  <g transform="translate({dx:.0f} {dy + alto:.0f}) scale(1 -1)"
     fill="{VERMELHO}" stroke="{AMARELO}" stroke-width="{TRACO}"
     stroke-linejoin="round" paint-order="stroke fill">
    <path d="{desenho}"/>
    <path transform="translate({espelho} 0) scale(-1 1)" d="{desenho}"/>
  </g>
</svg>
"""
    SAIDA.write_text(svg, encoding="utf-8")
    print(f"  ✓ {SAIDA.relative_to(RAIZ)} — {lado:.0f}x{lado:.0f} unidades (upm {upm})")


if __name__ == "__main__":
    main()
