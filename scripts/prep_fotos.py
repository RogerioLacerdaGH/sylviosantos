#!/usr/bin/env python3
"""
Prepara as fotos de kit para o recorte circular dos portraits.

    python3 scripts/prep_fotos.py

Lê os originais de public/images/ e escreve derivadas em public/images/circulo/.
Os originais nunca são alterados.

O problema que isto resolve: as artes vêm quadradas, e o portrait é um círculo
inscrito nesse quadrado. Como fonte e container têm a mesma proporção, nenhum
`object-fit` do CSS ajuda — a imagem preenche o quadrado e o círculo corta os
quatro cantos. Duas consequências reais nas artes atuais:

  * o banner do CFTV perde as pontas do texto e do logo (fatiados no meio da
    palavra, o que parece defeito);
  * o kit de cerca elétrica ocupa só 55% do quadrado, então dentro do círculo
    ele aparece pequeno e cercado de branco.

A correção é no arquivo: recortar o que interessa e reposicionar o conteúdo
para caber inteiro dentro do círculo — calculando o raio real ocupado pelos
pixels, não a diagonal da caixa (layouts com cantos vazios, como o do motor,
ganham escala com isso).
"""

from pathlib import Path

import numpy as np
from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
ORIGEM = RAIZ / "public" / "images"
DESTINO = ORIGEM / "circulo"

LADO = 1080
# Fração do raio que o conteúdo pode ocupar. 0.97 deixa uma folga mínima para
# o antialiasing da borda do círculo não encostar no produto.
OCUPACAO = 0.97


def fundo_de(a: np.ndarray) -> np.ndarray:
    """Cor de fundo, amostrada no canto."""
    return a[5, 5].copy()


def mascara_conteudo(a: np.ndarray, fundo: np.ndarray, tol: int = 40) -> np.ndarray:
    return np.abs(a - fundo).sum(axis=2) > tol


def raio_maximo(mascara: np.ndarray) -> float:
    """Maior distância entre o centro da caixa de conteúdo e um pixel dela."""
    ys, xs = np.where(mascara)
    cy = (ys.min() + ys.max()) / 2
    cx = (xs.min() + xs.max()) / 2
    return float(np.sqrt((ys - cy) ** 2 + (xs - cx) ** 2).max())


def montar(conteudo: Image.Image, fundo: tuple[int, int, int], escala: float) -> Image.Image:
    largura = max(1, round(conteudo.width * escala))
    altura = max(1, round(conteudo.height * escala))
    conteudo = conteudo.resize((largura, altura), Image.LANCZOS)

    tela = Image.new("RGB", (LADO, LADO), fundo)
    tela.paste(conteudo, ((LADO - largura) // 2, (LADO - altura) // 2))
    return tela


def preparar_fundo_liso(nome: str) -> None:
    """Product shot em fundo branco: apara a margem e amplia até o limite."""
    im = Image.open(ORIGEM / nome).convert("RGB")
    a = np.asarray(im).astype(int)
    fundo = fundo_de(a)
    mascara = mascara_conteudo(a, fundo)

    ys, xs = np.where(mascara)
    caixa = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
    recorte = im.crop(caixa)

    escala = (LADO / 2 * OCUPACAO) / raio_maximo(mascara[caixa[1] : caixa[3], caixa[0] : caixa[2]])
    saida = montar(recorte, tuple(fundo), escala)
    saida.save(DESTINO / nome, optimize=True)
    print(f"  ✓ {nome}: conteúdo {recorte.width}x{recorte.height} → escala {escala:.2f}")


def preparar_banner(nome: str, faixa: tuple[int, int, int, int]) -> None:
    """Arte com texto: fica só a faixa do produto, o resto sai fora."""
    im = Image.open(ORIGEM / nome).convert("RGB")
    fundo = tuple(np.asarray(im).astype(int)[5, 5])
    recorte = im.crop(faixa)

    # A faixa é um retângulo cheio: aqui o limite é a diagonal dela mesma.
    diagonal = np.hypot(recorte.width, recorte.height) / 2
    escala = (LADO / 2 * OCUPACAO) / diagonal
    saida = montar(recorte, fundo, escala)
    saida.save(DESTINO / nome, optimize=True)
    print(f"  ✓ {nome}: faixa {recorte.width}x{recorte.height} → escala {escala:.2f}")


def main() -> None:
    DESTINO.mkdir(parents=True, exist_ok=True)

    preparar_fundo_liso("kit_Cerca_eletrica.png")
    preparar_fundo_liso("kit_motor.png")
    # Faixa medida na própria arte: o produto vive entre y=502 e y=852, com o
    # título acima e o logo do fabricante abaixo.
    preparar_banner("kit_cameras_drv.png", (125, 480, 960, 875))

    print(f"\nDerivadas em {DESTINO.relative_to(RAIZ)}/ — originais intactos.")


if __name__ == "__main__":
    main()
