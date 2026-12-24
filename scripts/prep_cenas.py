#!/usr/bin/env python3
"""
Fotos das cenas dos serviços.

    python3 scripts/prep_cenas.py        # precisa de opencv, numpy e pillow

- porta: Unsplash, id 1643695211836-1b721438f9e6. Só reduz.
- garagem: Unsplash, id 1694889649834-91ff242d1763. Recorta o vão da garagem na
  proporção do portão da casa (655x317), apaga a marca do carro e esquenta a luz
  para casar com a fachada.
- muro: reboco gerado aqui (ruído + luz de arandela vinda de baixo), porque a
  faixa da cerca é mais larga que qualquer foto de muro que caiba nela.
"""
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

IMG = Path(__file__).resolve().parent.parent / "public" / "images"
WEB = IMG / "web"

p = Image.open(IMG / "banco" / "porta.jpg").convert("RGB")
p.resize((1800, round(1800 * p.height / p.width)), Image.LANCZOS).save(WEB / "porta.webp", quality=84, method=6)

g = cv2.imread(str(IMG / "banco" / "garagem.jpg"))
marca = np.zeros(g.shape[:2], np.uint8)
cv2.ellipse(marca, (855, 1257), (30, 20), 0, 0, 360, 255, -1)
g = cv2.inpaint(g, marca, 7, cv2.INPAINT_TELEA)
x0, x1 = 226, 1814
alt = round((x1 - x0) * 317 / 655)
g = g[1575 - alt : 1575, x0:x1].astype(np.float32) / 255
h, w = g.shape[:2]
yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
luz = np.array([0.76, 0.89, 1.04], np.float32)  # BGR: quente, como as arandelas
g = np.power(g, 0.86) * luz
# a lâmpada do teto abre um lume morno; as bordas do vão ficam na sombra
g += (0.10 * np.exp(-(((xx - w * 0.55) / (w * 0.5)) ** 2 + ((yy - h * 0.05) / (h * 0.6)) ** 2)))[..., None] * np.array([0.35, 0.62, 1.0])
borda = np.minimum.reduce([xx / 90, (w - xx) / 90, yy / 110 + 0.1, np.ones_like(xx)])
g *= (0.35 + 0.65 * np.clip(borda, 0, 1))[..., None]
cv2.imwrite(str(WEB / "garagem.webp"), (np.clip(g, 0, 1) * 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 84])

rng = np.random.default_rng(7)
W, H, TOPO = 1920, 200, 22
def ruido(s):
    n = cv2.GaussianBlur(rng.standard_normal((H, W)).astype(np.float32), (0, 0), s)
    return n / n.std()
relevo = ruido(0.9) * 0.45 + ruido(2.2) * 0.5 + ruido(7) * 0.35
gx = cv2.Sobel(relevo, cv2.CV_32F, 0, 1)
gx = gx / gx.std()
mancha = ruido(38) * 0.5 + ruido(90)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
quente = np.zeros((H, W), np.float32)
for cx in range(160, W, 400):
    quente += np.exp(-(((xx - cx) / (70 + (H - yy) * 0.75)) ** 2)) * np.exp(-((H + 10 - yy) / 125) ** 2)
tom = np.array([[70, 62, 51]], np.float32)  # BGR
m = tom * (0.62 + 0.05 * mancha + 0.055 * gx)[..., None]
m += (quente * (1 + 0.10 * gx + 0.06 * mancha))[..., None] * np.array([62, 118, 176], np.float32) * 0.95
# pingadeira de concreto em cima do muro
m[:TOPO] = np.array([84, 78, 70]) * (0.78 + 0.05 * gx[:TOPO] + 0.05 * mancha[:TOPO])[..., None]
m[:2] *= 1.35
m[TOPO : TOPO + 12] *= np.linspace(0.38, 0.95, 12)[:, None, None]
cv2.imwrite(str(WEB / "muro.webp"), np.clip(m, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 82])
