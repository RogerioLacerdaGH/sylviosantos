#!/usr/bin/env python3
"""
Anoitece a casa do topo do site.

    python3 scripts/prep_noite.py

Lê public/images/web/casa.webp (render de dia) e escreve casa_noite.webp. O céu
sai transparente, para a página pôr o dela; a fachada é reiluminada: luz de lua
fraca e azulada mais as luminárias da própria arquitetura (arandela, spots do
beiral, janela e garagem acesas). Multiplicar a foto pela luz, em vez de pintar
por cima, é o que preserva pedra, reboco e ripado.

As coordenadas são da foto em 1600x900, a mesma medida do SVG da cerca
(app/components/cerca.tsx): mudou a foto, mudam os dois.
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

WEB = Path(__file__).resolve().parent.parent / "public" / "images" / "web"
L, A = 1600, 900

SILHUETA = [
    (0, 455), (36, 455), (36, 434), (48, 434), (48, 335), (352, 335), (352, 299),
    (322, 290), (291, 281), (291, 240), (833, 52), (833, 96), (827, 168),
    (1114, 272), (1547, 272), (1547, 332), (1522, 335), (1522, 434), (1533, 434),
    (1533, 455), (1600, 455), (1600, 900), (0, 900),
]
JANELA = [(372, 297), (755, 163), (755, 297)]


def mascara(pontos, borrao=0.0):
    m = Image.new("L", (L * 2, A * 2), 0)
    ImageDraw.Draw(m).polygon([(x * 2, y * 2) for x, y in pontos], fill=255)
    m = m.resize((L, A), Image.LANCZOS)
    if borrao:
        m = m.filter(ImageFilter.GaussianBlur(borrao))
    return np.asarray(m, np.float32) / 255


def caixa(x0, y0, x1, y1, borrao=0.0):
    return mascara([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], borrao)


foto = Image.open(WEB / "casa.webp").convert("RGB").resize((L, A), Image.LANCZOS)
cor = (np.asarray(foto, np.float32) / 255) ** 2.2
yy, xx = np.mgrid[0:A, 0:L].astype(np.float32)
quente = np.array([1.0, 0.62, 0.30], np.float32)
frio = np.array([0.34, 0.52, 1.0], np.float32)

# lua: mais clara no alto, some na rua
luz = frio * (0.085 * np.clip(1.25 - yy / A, 0.35, 1))[..., None]


def spot(x, y, forca, abre=0.42, alcance=230, sobe=False):
    """Facho de luminária: cone que abre e enfraquece com a distância."""
    d = (y - yy) if sobe else (yy - y)
    perto = np.clip(d, 0, None)
    largura = 16 + perto * abre
    f = np.exp(-(((xx - x) / largura) ** 2)) * np.exp(-perto / alcance)
    return (f * (d > 0) * forca * np.clip(d / 6, 0, 1))[..., None] * quente


muro = caixa(112, 391, 762, 742, 1)
garagem = caixa(764, 335, 1522, 742, 1)
for x in (890, 1147, 1402):
    luz += spot(x, 336, 1.15) * garagem[..., None]
for x in (640,):
    luz += spot(x, 392, 1.0, 0.4, 200) * muro[..., None]
luz += spot(180, 392, 0.8, 0.4, 200) * muro[..., None]
luz += spot(476, 520, 1.3, 0.5, 90, sobe=True) * muro[..., None]
luz += spot(476, 545, 1.3, 0.5, 90) * muro[..., None]
# luz que escorre pela calçada
chao = np.clip((yy - 738) / 8, 0, 1) * np.exp(-np.clip(yy - 738, 0, None) / 70)
for x, l, f in ((1147, 330, 0.42), (640, 120, 0.3), (330, 230, 0.12)):
    luz += (chao * f * np.exp(-(((xx - x) / l) ** 2)))[..., None] * quente

cena = cor * luz

# por dentro, a casa está acesa: o que na foto era vão escuro vira luz
claro = cor.mean(axis=2)
vao = np.clip((0.20 - claro) / 0.16, 0, 1)
for (x0, y0, x1, y1), f in (
    ((832, 435, 1449, 491), 0.62), ((832, 667, 1449, 723), 0.30),
    ((597, 435, 693, 491), 0.55), ((597, 661, 693, 715), 0.30),
    ((250, 393, 371, 640), 0.34),
):
    cena += (caixa(x0, y0, x1, y1) * vao * f)[..., None] * quente
janela = mascara(JANELA, 0.6)
dentro = 0.34 + 0.75 * np.clip(claro * 1.3, 0, 1)
quadro = (np.abs((xx - 372) % 128 - 0) > 2.2).astype(np.float32)
grad = np.clip(0.55 + (yy - 160) / 260, 0, 1.1)
cena = cena * (1 - janela[..., None]) + (janela * dentro * grad * quadro * 0.95)[..., None] * quente

# halo das luzes
nitida = np.clip(cena, 0, 1)
halo = Image.fromarray((np.clip(nitida, 0, 1) ** (1 / 2.2) * 255).astype(np.uint8))
halo = (np.asarray(halo.filter(ImageFilter.GaussianBlur(22)), np.float32) / 255) ** 2.2
final = np.clip(nitida + halo * 0.35, 0, 1) ** (1 / 2.2)

alfa = mascara(SILHUETA, 0.4)
rgba = np.dstack([final, alfa])
saida = Image.fromarray((rgba * 255).astype(np.uint8), "RGBA")
saida.save(WEB / "casa_noite.webp", quality=86, method=6)
print("casa_noite.webp", saida.size, (WEB / "casa_noite.webp").stat().st_size // 1024, "KB")
