#!/usr/bin/env python3
"""
Prepara as imagens que a página carrega.

    python3 scripts/prep_imagens.py

Lê os originais de public/images/ e escreve as derivadas em
public/images/web/. Os originais nunca são alterados — eles são a fonte, e
`web/` é o que o site serve.

Duas coisas acontecem aqui:

1. **Recorte de fundo** (kits de fabricante). As artes vêm em fundo chapado —
   branco no kit de motor, verde Intelbras no de CFTV. Sobre o creme do sistema
   antigo o branco passava despercebido; sobre o #070A0F de agora os dois viram
   um retângulo aceso no meio do card.

   Por que balde a partir da borda, e não troca global de cor: o kit de CFTV
   tem selos claros e o de motor tem trilhos prateados. Chavear "todo pixel
   branco" comeria o produto junto com o fundo. O balde só alcança o que está
   ligado à moldura da imagem, então o miolo fica intacto.

   Limite conhecido: produto branco encostando no fundo branco é
   indistinguível para o balde. É o caso de `kit_Cerca_eletrica.png`, cuja
   central é branca e contínua com o fundo. Por isso a cerca não é recortada:
   na página ela entra pela foto de campo do parallax, que já vem com alfa e é
   melhor editorialmente.

2. **Peso.** As camadas do parallax somam ~4 MB em PNG. Não é só conta de
   visitante no 4G: cada frame do hero rasteriza essas camadas com blur,
   grayscale e drop-shadow por cima, e em PNG cru a primeira pintura passa de
   dez segundos — a auditoria do Playwright estourava o timeout da captura por
   causa disso. Em WebP, com o lado maior limitado, a mesma cena pinta em
   fração do tempo e sem diferença visível depois dos filtros.
"""

from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

RAIZ = Path(__file__).resolve().parent.parent
ORIGEM = RAIZ / "public" / "images"
DESTINO = ORIGEM / "web"

# Sentinela: cor que não existe em nenhuma das artes, usada só como marcador
# entre o balde e a máscara de alfa.
SENTINELA = (255, 0, 255)

# Tolerância do balde. 60 atravessa o degradê suave do fundo verde da arte de
# CFTV sem vazar para dentro do produto (o salto para a carcaça branca da
# câmera é muito maior que isso).
TOLERANCIA = 60

# Lado maior de cada derivada. O fundo do parallax cobre a tela inteira e a
# camada tem 112% dela, então precisa de mais pixels que um produto recortado.
LARGO = 1920
MEDIO = 1400
PRODUTO = 900

QUALIDADE = 82


def recortar_fundo(im: Image.Image) -> Image.Image:
    """Derruba o fundo chapado que encosta na borda, preservando o miolo."""
    base = im.convert("RGB")
    largura, altura = base.size

    # Balde a partir dos quatro cantos e do meio de cada lado: fundo com
    # vinheta, ou com um objeto encostado na borda, não é alcançável de um
    # canto só.
    partidas = [
        (0, 0),
        (largura - 1, 0),
        (0, altura - 1),
        (largura - 1, altura - 1),
        (largura // 2, 0),
        (largura // 2, altura - 1),
        (0, altura // 2),
        (largura - 1, altura // 2),
    ]
    for ponto in partidas:
        if base.getpixel(ponto) == SENTINELA:
            continue
        ImageDraw.floodfill(base, ponto, SENTINELA, thresh=TOLERANCIA)

    marcado = np.asarray(base).astype(int)
    fundo = (
        (marcado[:, :, 0] == 255)
        & (marcado[:, :, 1] == 0)
        & (marcado[:, :, 2] == 255)
    )

    saida = im.convert("RGBA")
    alfa = np.asarray(saida)[:, :, 3].copy()
    alfa[fundo] = 0

    # O balde para no primeiro pixel misturado, então sobra uma orla de um ou
    # dois pixels com a cor do fundo. Descontar o alfa da vizinhança apaga essa
    # franja — sem isso o kit fica com contorno branco recortado a tesoura.
    borda = np.pad(fundo, 1, constant_values=False)
    vizinhos = (
        borda[:-2, 1:-1].astype(np.uint8)
        + borda[2:, 1:-1]
        + borda[1:-1, :-2]
        + borda[1:-1, 2:]
    )
    orla = (~fundo) & (vizinhos > 0)
    alfa[orla] = (alfa[orla] * 0.45).astype(np.uint8)

    dados = np.asarray(saida).copy()
    dados[:, :, 3] = alfa
    return Image.fromarray(dados, "RGBA")


def aparar(im: Image.Image) -> Image.Image:
    """Corta a moldura vazia: o enquadramento passa a ser o do produto."""
    caixa = im.getchannel("A").getbbox()
    return im.crop(caixa) if caixa else im


def gravar(im: Image.Image, nome: str, lado: int) -> None:
    im.thumbnail((lado, lado), Image.LANCZOS)
    destino = DESTINO / f"{nome}.webp"
    im.save(destino, "WEBP", quality=QUALIDADE, method=6)
    kb = destino.stat().st_size / 1024
    print(f"  ✓ {destino.name}: {im.width}x{im.height}, {kb:.0f} kB")


def copiar(origem: str, nome: str, lado: int, apara: bool = False) -> None:
    """Só reduz e converte: a imagem já vem pronta para uso.

    `apara` corta a moldura transparente em volta do produto. Sem isso, uma
    arte quadrada com um objeto estreito no meio obriga o CSS a dimensionar a
    caixa contando o vazio, e o mesmo `width` rende objetos de tamanhos bem
    diferentes conforme a folga de cada arquivo.
    """
    im = Image.open(ORIGEM / origem)
    if apara:
        im = aparar(im.convert("RGBA"))
    gravar(im, nome, lado)


def recortar(
    origem: str, nome: str, lado: int, faixa: tuple[int, int, int, int] | None = None
) -> None:
    im = Image.open(ORIGEM / origem)
    if faixa:
        im = im.crop(faixa)
    gravar(aparar(recortar_fundo(im)), nome, lado)


def main() -> None:
    DESTINO.mkdir(parents=True, exist_ok=True)

    print("camadas do parallax:")
    copiar("paralax/casa.png", "casa", LARGO)
    copiar("paralax/camera.png", "camera", MEDIO)
    copiar("paralax/cerca.png", "cerca", MEDIO)
    copiar("paralax/sensor.png", "sensor", PRODUTO, apara=True)
    copiar("paralax/alarme.png", "alarme", PRODUTO)

    print("fotos de seção:")
    copiar("camera_install.png", "camera_install", MEDIO)
    copiar("alarme_grande.png", "alarme_grande", MEDIO)
    # Sem recorte de propósito: o fundo é cena fotográfica, não chapado — o
    # balde comeria a mesa e deixaria farrapos da planta desfocada.
    copiar("kit_alarme.png", "kit_alarme", MEDIO)

    print("kits, com o fundo do fabricante removido:")
    # Faixa medida na própria arte: o produto vive entre y=480 e y=875, com o
    # título acima e o logo do fabricante abaixo — nenhum dos dois entra.
    recortar("kit_cameras_drv.png", "kit_cameras_drv", PRODUTO, (125, 480, 960, 875))
    recortar("kit_motor.png", "kit_motor", PRODUTO)

    print(f"\nDerivadas em {DESTINO.relative_to(RAIZ)}/ — originais intactos.")


if __name__ == "__main__":
    main()
