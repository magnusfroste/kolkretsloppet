#!/usr/bin/env python3
"""Ikoner för Kolkretsloppet: en kolatom med fyra bindningar i en ring av kretslopp.
Kör: python3 gor_ikon.py"""
import os
from PIL import Image, ImageDraw

INK = (63, 122, 74)       # appens accent (grön)
PAPER = (247, 242, 230)
GOLD = (232, 181, 58)
KOL = (47, 52, 54)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), INK)
    d = ImageDraw.Draw(im)
    m = int(S * 0.20) if maskable else int(S * 0.13)
    r = (S - 2 * m) // 2
    cx = cy = S // 2
    w = max(3, int(S * 0.045))
    # kretsloppsring
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=PAPER, width=w)
    # fyra bindningar ut från mitten
    kr = int(r * 0.30)
    for dx, dy in ((0, -1), (0, 1), (-1, 0), (1, 0)):
        d.line([cx + dx * kr, cy + dy * kr, cx + dx * int(r * 0.72), cy + dy * int(r * 0.72)],
               fill=PAPER, width=w)
    # kolatomen
    d.ellipse([cx - kr, cy - kr, cx + kr, cy + kr], fill=KOL)
    d.ellipse([cx - int(kr * .45), cy - int(kr * .45), cx + int(kr * .45), cy + int(kr * .45)], fill=GOLD)
    if not maskable:
        rq = int(S * 0.05)
        d.ellipse([S * .82 - rq, S * .18 - rq, S * .82 + rq, S * .18 + rq], fill=GOLD)
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(512, maskable=True).save(os.path.join(PUB, "icon-maskable-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    print("ikoner klara")


main()
