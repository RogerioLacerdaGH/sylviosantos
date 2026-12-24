#!/usr/bin/env python3
"""
Prepara as fotos de banco (Unsplash, licença livre para uso comercial).

    python3 scripts/prep_banco.py        # precisa de opencv, numpy e pillow

- mao_celular: https://unsplash.com/photos (id 1717390758666-97dc77ef7a8c).
  Endireita o aparelho, recorta a mão e fura a tela: o site põe as câmeras por
  trás do furo, então a imagem da tela é HTML de verdade.
  Rode depois do prep_imagens.py, uma vez: a limpeza do kit de câmeras parte
  da derivada que ele gera.
- instalador: imagem feita no Gemini pelo Rogério (não é foto do Unsplash). Só reduz.
"""
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

IMG = Path(__file__).resolve().parent.parent / "public" / "images"

foto = cv2.imread(str(IMG / "banco" / "mao_celular.jpg"))
h, w = foto.shape[:2]
giro = cv2.getRotationMatrix2D((w / 2, h / 2), 27, 1)
c, s = abs(giro[0, 0]), abs(giro[0, 1])
W, H = int(h * s + w * c), int(h * c + w * s)
giro[:, 2] += ((W - w) / 2, (H - h) / 2)
reta = cv2.warpAffine(foto, giro, (W, H), flags=cv2.INTER_CUBIC, borderValue=(242, 242, 242))

# cantos da tela, medidos numa prévia de 1000 px de largura
k = W / 1000
tela = np.float32([(349, 209), (546, 208), (537, 624), (329, 623)]) * k
TW, TH, X, Y = 420, 872, 330, 40
alvo = np.float32([(X, Y), (X + TW, Y), (X + TW, Y + TH), (X, Y + TH)])
saida = (990, 950)
m = cv2.getPerspectiveTransform(tela, alvo)
img = cv2.warpPerspective(reta, m, saida, flags=cv2.INTER_AREA, borderValue=(242, 242, 242))

hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
certo = (hsv[..., 1] > 62) | (hsv[..., 2] < 90)
fundo = (hsv[..., 1] < 14) & (hsv[..., 2] > 215)
gc = np.full(img.shape[:2], cv2.GC_PR_BGD, np.uint8)
gc[certo] = cv2.GC_FGD
gc[fundo] = cv2.GC_BGD
gc[690:935, 75:235] = cv2.GC_FGD  # o brilho da palma tem a cor do fundo
cv2.rectangle(gc, (X + 14, Y + 14), (X + TW - 14, Y + TH - 14), int(cv2.GC_FGD), -1)
cv2.grabCut(img, gc, None, np.zeros((1, 65)), np.zeros((1, 65)), 5, cv2.GC_INIT_WITH_MASK)
alfa = np.where((gc == 1) | (gc == 3), 255, 0).astype(np.uint8)
n, rot, st, _ = cv2.connectedComponentsWithStats(alfa)
alfa = np.where(rot == 1 + st[1:, 4].argmax(), 255, 0).astype(np.uint8)
# tapa só os furinhos da palma; o vão entre o polegar e o aparelho continua vão
_, rot, st, _ = cv2.connectedComponentsWithStats(255 - alfa)
for r in range(1, len(st)):
    if st[r, 4] < 900:
        alfa[rot == r] = 255
alfa = cv2.GaussianBlur(cv2.erode(alfa, np.ones((3, 3))), (0, 0), 1.0)

# fura a tela: retângulo de canto redondo, menos o recorte da câmera (escuro)
R = 46
furo = np.zeros_like(alfa)
cv2.rectangle(furo, (X + 2 + R, Y + 2), (X + TW - 4 - R, Y + TH - 2), 255, -1)
cv2.rectangle(furo, (X + 2, Y + 2 + R), (X + TW - 4, Y + TH - 2 - R), 255, -1)
for cx in (X + 2 + R, X + TW - 4 - R):
    for cy in (Y + 2 + R, Y + TH - 2 - R):
        cv2.circle(furo, (cx, cy), R, 255, -1)
topo = np.zeros_like(alfa)
topo[Y : Y + 50, X + 90 : X + TW - 90] = 255
furo[(topo > 0) & (hsv[..., 2] < 120)] = 0
furo = cv2.GaussianBlur(furo, (0, 0), 0.8)
# filete claro que sobra na borda da tela: vira a cor da moldura
moldura = cv2.dilate(furo, np.ones((23, 23))) > 0
moldura[:, X + TW + 12 :] = False
sobra = moldura & (hsv[..., 2] > 70) & (hsv[..., 1] < 70)
img[sobra] = (14, 11, 9)
alfa = cv2.subtract(alfa, furo)

rgba = np.dstack([img[..., ::-1], alfa])
Image.fromarray(rgba).save(IMG / "web" / "mao_celular.webp", quality=88, method=6)
print("mao_celular.webp", saida, "tela em", [round(v, 2) for v in (100 * X / saida[0], 100 * Y / saida[1], 100 * TW / saida[0], 100 * TH / saida[1])])

i = Image.open(IMG / "banco" / "instalador.jpg").convert("RGB")
i.thumbnail((1500, 1500), Image.LANCZOS)
i.save(IMG / "web" / "instalador.webp", quality=80, method=6)
casa = Image.open(IMG / "paralax" / "casa.png").convert("RGB")
casa.resize((1600, 900), Image.LANCZOS).save(IMG / "web" / "casa.webp", quality=84, method=6)

# kit de câmeras: o recorte de origem trouxe borda verde e sujeira solta
kit = np.asarray(Image.open(IMG / "web" / "kit_cameras_drv.webp").convert("RGBA")).copy()
r, g, b, al = [kit[..., n].astype(int) for n in range(4)]
kit[..., 1] = np.minimum(g, np.maximum(r, b))
_, rot, st, _ = cv2.connectedComponentsWithStats((al > 40).astype(np.uint8))
al = np.where(rot == 1 + st[1:, 4].argmax(), al, 0).astype(np.uint8)
kit[..., 3] = cv2.min(al, cv2.GaussianBlur(cv2.erode(al, np.ones((3, 3))), (0, 0), 0.8))
Image.fromarray(kit).save(IMG / "web" / "kit_cameras_drv.webp", quality=88, method=6)
