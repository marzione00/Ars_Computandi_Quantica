"""Draws site/assets/images/symbols.svg: python3 tools/symbols.py

Every symbol is a small isometric scene in a square of 64: x goes down to the right, y down to the left, z up.
The shapes follow the symbols of SistemiLab and of Ars Programmandi, the colours are those of this site.
"""

import re
from math import cos, pi, sin, sqrt
from pathlib import Path

DARK, LOW, MID, HIGH, AMBER, LIT = '#111b22', '#182b38', '#24506d', '#3683b1', '#c9973f', '#58c2ff'
C, S = sqrt(3) / 2, 0.5


class Scene:
    def __init__(self, scale=1.0, centre=(32, 34)):
        self.k, self.c, self.out = scale, centre, []

    def at(self, x, y, z=0):
        return (self.c[0] + (x - y) * C * self.k, self.c[1] + ((x + y) * S - z) * self.k)

    def path(self, points, close=True, fill='none', **more):
        d = (
            'M'
            + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in (self.at(*p) for p in points))
            + ('Z' if close else '')
        )
        extra = ''.join(f' {k.replace("_", "-")}="{v}"' for k, v in more.items())
        self.out.append(f'<path d="{d}"' + (f' fill="{fill}"' if fill != 'none' else '') + extra + '/>')

    def line(self, *points, **more):
        self.path(points, close=False, **more)

    def box(self, x, y, z, w, d, h, top=MID, left=DARK, right=LOW):
        self.path([(x, y + d, z), (x + w, y + d, z), (x + w, y + d, z + h), (x, y + d, z + h)], fill=left)
        self.path([(x + w, y, z), (x + w, y + d, z), (x + w, y + d, z + h), (x + w, y, z + h)], fill=right)
        self.path([(x, y, z + h), (x + w, y, z + h), (x + w, y + d, z + h), (x, y + d, z + h)], fill=top)

    def ring(self, x, y, z, r, plane='xy', fill='none', turn=(0, 1), **more):
        pts = []
        for i in range(37):
            a = 2 * pi * (turn[0] + (turn[1] - turn[0]) * i / 36)
            u, v = r * cos(a), r * sin(a)
            pts.append({'xy': (x + u, y + v, z), 'xz': (x + u, y, z + v), 'yz': (x, y + u, z + v)}[plane])
        self.path(pts, close=turn == (0, 1), fill=fill, **more)

    def ball(self, x, y, z, r, fill=DARK, **more):
        a, b = self.at(x, y, z)
        extra = ''.join(f' {k.replace("_", "-")}="{v}"' for k, v in more.items())
        self.out.append(f'<circle cx="{a:.1f}" cy="{b:.1f}" r="{r * self.k:.1f}" fill="{fill}"{extra}/>')

    def arrow(self, a, b, size=3.4, **more):
        (x0, y0), (x1, y1) = self.at(*a), self.at(*b)
        n = sqrt((x1 - x0) ** 2 + (y1 - y0) ** 2)
        u, v = (x1 - x0) / n, (y1 - y0) / n
        bx, by = x1 - u * size, y1 - v * size
        extra = ''.join(f' {k.replace("_", "-")}="{w}"' for k, w in more.items())
        self.out.append(f'<path d="M{x0:.1f} {y0:.1f}L{bx:.1f} {by:.1f}" stroke-width="2"{extra}/>')
        self.out.append(
            f'<path d="M{x1:.1f} {y1:.1f}L{bx - v * size * 0.55:.1f} {by + u * size * 0.55:.1f}'
            f'L{bx + v * size * 0.55:.1f} {by - u * size * 0.55:.1f}Z" fill="{LIT}"/>'
        )


def frame(drawn):
    """The smallest square that holds the whole drawing, never smaller than 56."""
    xs, ys = [], []
    for piece in drawn:
        if piece.startswith('<circle'):
            x, y, r = (float(v) for v in re.search(r'cx="(\S+)" cy="(\S+)" r="(\S+)"', piece).groups())
            points = [(x - r, y - r), (x + r, y + r)]
        else:
            path = re.search(r' d="([^"]*)"', piece).group(1).split('A')[0]
            points = [(float(a), float(b)) for a, b in re.findall(r'(-?[\d.]+) (-?[\d.]+)', path)]
        xs += [x for x, _ in points]
        ys += [y for _, y in points]
    side = max(max(xs) - min(xs), max(ys) - min(ys), 50) + 6
    return f'{(min(xs) + max(xs) - side) / 2:.1f} {(min(ys) + max(ys) - side) / 2:.1f} {side:.1f} {side:.1f}'


DASH = {'stroke_dasharray': '1.5 2'}


def nastro():
    s = Scene(centre=(32, 38))
    # The tape, with some cells written, and the head above one of them.
    for i, fill in enumerate((MID, LIT, MID, LIT, LIT, MID)):
        s.box(-27 + 9 * i, -5, -4, 9, 10, 4, top=fill)
    s.path([(-4, 0, 1), (0, -4, 11), (4, 0, 11)], fill=AMBER)
    s.box(-6, -6, 11, 12, 12, 9, top=AMBER)
    return s


def automa():
    s = Scene(centre=(32, 34))
    places = [(-13, -13), (13, -13), (0, 13)]
    for (x, y), (u, v) in zip(places, places[1:] + places[:1], strict=True):
        s.arrow((x, y, 0), (x + (u - x) * 0.62, y + (v - y) * 0.62, 0), size=4, stroke=AMBER)
    for (x, y), fill in zip(places, (LIT, MID, MID), strict=True):
        s.ring(x, y, 0, 8, fill=DARK)
        s.ring(x, y, 5, 8, fill=fill)
    return s


def crescita():
    s = Scene(centre=(32, 42))
    s.box(-20, -8, -3, 40, 16, 3, top=LOW)
    for i, (h, fill) in enumerate(((3, MID), (7, MID), (15, HIGH), (31, LIT))):
        s.box(-18 + 9.5 * i, -5, 0, 7.5, 10, h, top=fill)
    return s


def criostato():
    s = Scene(centre=(32, 54))
    s.box(-5, -5, -3, 10, 10, 4, top=AMBER)
    for i, (r, fill) in enumerate(((9, AMBER), (12, MID), (15, MID), (18, HIGH))):
        z = 10 + 11 * i
        for x, y in ((-0.6, 0.6), (0.6, -0.6)):
            s.line((x * r, y * r, z - 9), (x * r, y * r, z))
        s.ring(0, 0, z, r, fill=fill)
    s.line((0, 0, 43), (0, 0, 54), **DASH)
    return s


def magnete():
    s = Scene(centre=(30, 40))
    s.box(-9, -9, -8, 18, 18, 9, top=MID)
    s.arrow((-22, 0, 8), (24, -6, 16), size=4)
    s.arrow((-22, 0, 8), (24, 8, 0), size=4, stroke=AMBER)
    s.box(-9, -9, 15, 18, 18, 9, top=HIGH)
    return s


def misura():
    s = Scene(centre=(32, 42))
    s.box(-18, -14, -4, 36, 28, 4, top=LOW)
    for x, (h, fill) in zip((-15, -5, 5), ((9, MID), (26, LIT), (15, AMBER)), strict=True):
        s.box(x, -4, 0, 8, 8, h, top=fill)
    s.line((-18, 0, 20), (18, 0, 20), **DASH)
    return s


def quoziente():
    s = Scene(centre=(30, 30))
    # The rectangle 16 x 11 filled with squares, as in the figure of the lesson.
    s.box(-19, -13, 0, 25, 25, 3, top=HIGH)
    s.box(7, -13, 0, 11.5, 11.5, 3, top=AMBER)
    s.box(7, -1, 0, 11.5, 11.5, 3, top=AMBER)
    for k in range(4):
        s.box(7 + 2.9 * k, 11, 0, 2.4, 2.4, 3, top=LIT)
    return s


def fenditure():
    s = Scene(centre=(32, 40))
    # The screen with its bands, behind.
    s.path([(-14, -16, 0), (-14, 16, 0), (-14, 16, 26), (-14, -16, 26)], fill=DARK)
    for y, fill in ((-11, MID), (-4.5, HIGH), (2, LIT), (8.5, HIGH)):
        s.path([(-14, y, 2), (-14, y + 3, 2), (-14, y + 3, 24), (-14, y, 24)], fill=fill, stroke_width='.8')
    for r in (6, 11, 16):
        s.ring(8, 0, 9, r, turn=(0.36, 0.64), stroke=AMBER)
    # The plate with two slits, in front.
    s.box(6, -14, 0, 2.5, 28, 20, top=MID, left=LOW, right=DARK)
    for y in (-6, 3):
        s.path([(8.5, y, 4), (8.5, y + 3, 4), (8.5, y + 3, 16), (8.5, y, 16)], fill=AMBER)
    return s


def sfera():
    s = Scene(centre=(32, 32))
    s.ball(0, 0, 0, 24, fill=DARK)
    s.ring(0, 0, 0, 19.6, fill=LOW, stroke_opacity='.8')
    s.ring(0, 0, 0, 19.6, plane='xz', stroke_opacity='.45')
    s.ring(0, 0, 0, 19.6, plane='yz', stroke_opacity='.45')
    s.line((0, 0, -23), (0, 0, 23), **DASH)
    s.arrow((0, 0, 0), (13, -3, 15), size=5)
    s.ball(0, 0, 0, 1.6, fill=AMBER)
    return s


def ambiente():
    s = Scene(centre=(32, 33))
    s.ring(0, 0, -10, 24, fill=DARK, stroke_opacity='.6')
    s.ring(0, 0, -10, 16, fill=LOW, stroke_opacity='.7')
    for a in range(8):
        x, y = 24 * cos(a * pi / 4), 24 * sin(a * pi / 4)
        s.line((x * 0.42, y * 0.42, -4), (x * 0.9, y * 0.9, -10), **DASH)
        s.ball(x * 0.98, y * 0.98, -10, 2.2, fill=AMBER)
    s.ball(0, 0, 0, 9, fill=MID)
    s.arrow((0, 0, 0), (3, -3, 7), size=3)
    return s


def matrice():
    s = Scene(centre=(32, 32))
    s.box(-18, -18, -6, 36, 36, 4, top=LOW)
    for i, row in enumerate(((LIT, AMBER), (AMBER, HIGH))):
        for j, fill in enumerate(row):
            s.box(-14 + 15 * j, -14 + 15 * i, -2, 12, 12, 12 if i == j else 5, top=fill)
    return s


def vettori():
    s = Scene(centre=(30, 40))
    s.path([(-14, -14, 0), (18, -14, 0), (18, 18, 0), (-14, 18, 0)], fill=DARK)
    for k in range(-6, 18, 8):
        s.line((k, -14, 0), (k, 18, 0), stroke_opacity='.35')
        s.line((-14, k, 0), (18, k, 0), stroke_opacity='.35')
    s.arrow((-14, 18, 0), (12, 18, 0), size=4)
    s.arrow((-14, 18, 0), (-14, -10, 0), size=4)
    s.arrow((-14, 18, 0), (-14, 18, 28), size=4)
    s.path([(-14, 18, 0), (6, -4, 0), (6, -4, 22)], fill=AMBER, fill_opacity='.45', stroke='none')
    s.arrow((-14, 18, 0), (6, -4, 22), size=5)
    return s


def legami():
    s = Scene(centre=(32, 34))
    s.ring(0, 0, -9, 25, fill=DARK, stroke_opacity='.5')
    for k in range(3):
        s.ring(0, 0, 0, 8 + 4 * k, turn=(0.02, 0.48), stroke=AMBER)
    s.line((-15, 15, 0), (15, -15, 0), stroke_width='2.4', stroke=AMBER)
    for x, y in ((-15, 15), (15, -15)):
        s.ball(x, y, 0, 9, fill=MID)
        s.ring(x, y, 0, 7.4, stroke_opacity='.6')
        s.ball(x, y, 0, 2, fill=LIT)
    return s


def circuito():
    s = Scene(centre=(32, 35))
    s.box(-20, -16, -4, 40, 32, 3, top=LOW)
    for y in (-10, 0, 10):
        s.line((-20, y, -1), (20, y, -1))
    s.box(-15, -13.5, -1, 7, 7, 7, top=LIT)
    s.box(4, 6.5, -1, 7, 7, 7, top=AMBER)
    s.line((0, -10, -1), (0, 0, -1), stroke_width='2.2')
    s.ball(0, -10, -1, 2, fill=LIT)
    s.ball(0, 0, -1, 3.4, fill=DARK)
    s.line((-3, 0, -1), (3, 0, -1))
    s.line((0, -2.6, -1), (0, 2.6, -1))
    return s


def reversibile():
    s = Scene(centre=(32, 36))
    s.box(-8, -8, -6, 16, 16, 14, top=HIGH)
    s.arrow((-26, 3, 1), (-10, 3, 1), size=4)
    s.arrow((9, 3, 1), (25, 3, 1), size=4)
    s.arrow((25, -14, 12), (9, -14, 12), size=4)
    s.arrow((-9, -14, 12), (-25, -14, 12), size=4)
    s.ring(0, 0, 8, 4.5, fill=AMBER)
    return s


def oracolo():
    s = Scene(centre=(32, 38))
    s.box(-13, -13, -8, 26, 26, 24, top=LOW)
    s.path([(-7, 13, 3), (7, 13, 3), (7, 13, 5.5), (-7, 13, 5.5)], fill=LIT)
    s.path([(13, -7, 3), (13, 7, 3), (13, 7, 5.5), (13, -7, 5.5)], fill=AMBER)
    s.path([(13, -1.3, -2.8), (13, 1.3, -2.8), (13, 1.3, 11), (13, -1.3, 11)], fill=AMBER)
    s.ring(0, 0, 16, 7, fill=MID)
    s.ball(0, 0, 16, 2.2, fill=LIT)
    return s


def nascosta():
    s = Scene(centre=(32, 38))
    s.box(-22, -8, -6, 44, 16, 4, top=LOW)
    for k, (h, fill) in enumerate(((14, LIT), (3, MID), (14, LIT), (3, MID))):
        s.box(-20 + 10.5 * k, -4.5, -2, 8, 9, h, top=fill)
    return s


def coppie():
    s = Scene(centre=(32, 38))
    for x, fill in ((-17, LIT), (-5, AMBER), (7, LIT), (19, AMBER)):
        s.box(x - 4, 6, -4, 8, 8, 6, top=fill)
        s.box(x - 4, -14, -4, 8, 8, 6, top=fill)
    for a, b, y, h in ((-17, 7, -10, 14), (-5, 19, 10, 12)):
        pts = [(a + (b - a) * i / 24, y, 2 + h * sin(pi * i / 24)) for i in range(25)]
        s.line(*pts, stroke_width='1.8')
    return s


def onda():
    s = Scene(centre=(32, 34))
    s.path([(-22, 14, -10), (22, 14, -10), (22, -14, -10), (-22, -14, -10)], fill=DARK)
    for y, n, r, col in ((-9, 3, 5, AMBER), (0, 2, 7, HIGH)):
        s.line(
            *[(-22 + 44 * i / 60, y, r * sin(2 * pi * n * i / 60)) for i in range(61)],
            stroke=col,
            stroke_width='1.8',
        )
    wave = [(-22 + 44 * i / 60, 10, 9 * sin(2 * pi * i / 60)) for i in range(61)]
    s.path([*wave, (22, 10, -10), (-22, 10, -10)], fill=MID, fill_opacity='.75')
    return s


def periodo():
    s = Scene(centre=(32, 39))
    s.box(-24, -7, -5, 48, 14, 3, top=LOW)
    for k in range(8):
        tall = k % 2 == 0
        s.box(-22.5 + 5.8 * k, -3, -2, 3.8, 6, 22 if tall else 3, top=LIT if tall else MID)
    return s


def chiave():
    s = Scene(centre=(32, 33))
    s.ring(-12, 0, 0, 10, fill=HIGH)
    s.ring(-12, 0, 0, 5, fill=DARK)
    s.path([(-2, -2, 0), (24, -2, 0), (24, 2, 0), (-2, 2, 0)], fill=HIGH)
    s.path([(14, 2, 0), (17.5, 2, 0), (17.5, 9, 0), (14, 9, 0)], fill=LIT)
    s.path([(20.5, 2, 0), (24, 2, 0), (24, 11, 0), (20.5, 11, 0)], fill=LIT)
    s.ring(-12, 0, -9, 10, stroke_opacity='.35')
    return s


def ago():
    s = Scene(centre=(32, 40))
    for i in range(4):
        for j in range(4):
            hit = (i, j) == (2, 1)
            s.box(
                -18 + 9.4 * i,
                -18 + 9.4 * j,
                -4,
                7,
                7,
                26 if hit else 3,
                top=LIT if hit else LOW,
                left=MID if hit else DARK,
                right=HIGH if hit else LOW,
            )
    return s


def rotazione():
    s = Scene(centre=(32, 36))
    s.ring(0, 0, 0, 24, fill=DARK)
    s.line((-24, 0, 0), (24, 0, 0), **DASH)
    s.line((0, -24, 0), (0, 24, 0), **DASH)
    for a, op in ((0.02, '.45'), (-0.075, '.7')):
        s.arrow((0, 0, 0), (22 * cos(2 * pi * a), 22 * sin(2 * pi * a), 0), size=4, stroke_opacity=op)
    s.ring(0, 0, 0, 15, turn=(0.02, -0.17), stroke=AMBER, stroke_width='2')
    s.arrow((0, 0, 0), (22 * cos(2 * pi * -0.17), 22 * sin(2 * pi * -0.17), 0), size=5)
    s.box(-2, -2, 0, 4, 4, 5, top=AMBER)
    return s


def fotone():
    s = Scene(centre=(32, 36))
    s.box(-26, -5, -7, 10, 10, 12, top=MID)
    s.box(16, -5, -7, 10, 10, 12, top=MID)
    s.line(
        *[(-14 + 28 * i / 40, 0, 1 + 5 * sin(2 * pi * 3 * i / 40) * sin(pi * i / 40)) for i in range(41)],
        stroke_width='2',
    )
    s.path([(0, -11, -9), (0, 11, -9), (0, 11, 13), (0, -11, 13)], fill=AMBER, fill_opacity='.28')
    s.line((0, -7, -5), (0, 7, 9), stroke=AMBER, stroke_width='2')
    return s


def biblioteca():
    s = Scene(centre=(32, 44))
    # A shelf seen from the front corner, with books of different heights and one that comes out.
    s.box(-20, -10, -3, 40, 20, 3, top=LOW)
    books = ((-19, 7, 24, MID, DARK), (-11, 6, 30, HIGH, LOW), (-4, 7, 21, AMBER, LOW), (4, 6, 28, MID, DARK))
    for x, w, h, top, right in books:
        s.box(x, -8, 0, w, 15, h, top=top, left=HIGH if top != AMBER else AMBER, right=right)
        s.line((x + 1.4, 7, h - 5), (x + w - 1.4, 7, h - 5))
    s.box(11, -4, 0, 7, 15, 25, top=LIT, left=MID, right=LOW)
    s.line((12.4, 11, 20), (16.6, 11, 20))
    return s


def glossario():
    s = Scene(centre=(32, 40))
    # A thick book, with three markers that come out of its pages.
    s.box(-19, -15, -5, 38, 30, 3, top=MID)
    s.box(-17, -13, -2, 35, 27, 8, top=HIGH, left=LIT, right=MID)
    s.box(-19, -15, 6, 38, 30, 3, top=LOW)
    for x, fill in ((-11, AMBER), (0, LIT), (11, AMBER)):
        s.box(x - 3, 14, 0, 6, 6, 1.5, top=fill)
    s.path([(-12, -8, 9), (12, -8, 9), (12, -2, 9), (-12, -2, 9)], fill=AMBER)
    s.line((-12, 4, 9), (12, 4, 9))
    s.line((-12, 8, 9), (4, 8, 9))
    return s


def busta():
    s = Scene(centre=(32, 37))
    s.box(-18, -13, -3, 36, 26, 3, top=LOW)
    s.path([(-18, -13, 0), (0, 3, 0), (18, -13, 0)], fill=HIGH)
    s.line((-18, 13, 0), (-3, 1, 0))
    s.line((18, 13, 0), (3, 1, 0))
    for x in (-7, 7):
        s.ball(x, -2, 15, 4.6, fill=LIT if x < 0 else AMBER)
        s.line((x, -2, 9), (x, -2, 3), **DASH)
    return s


def teletrasporto():
    s = Scene(centre=(32, 37))
    for x, fill in ((-17, LOW), (17, LOW)):
        s.ring(x, 0, -9, 11, fill=DARK)
        s.ring(x, 0, -5, 11, fill=fill)
        s.ring(x, 0, 14, 11, stroke_opacity='.55')
        s.line((x - 7.8, 7.8, -5), (x - 7.8, 7.8, 14), **DASH)
        s.line((x + 7.8, -7.8, -5), (x + 7.8, -7.8, 14), **DASH)
    s.ball(-17, 0, 4, 5, fill='none', **DASH)
    s.ball(17, 0, 4, 5, fill=LIT)
    s.arrow((-8, 0, 4), (9, 0, 4), size=4, stroke=AMBER)
    return s


def scudo():
    s = Scene(centre=(32, 33))
    outline = [(-13, 14), (0, 18), (13, 14), (12, -3), (0, -18), (-12, -3)]
    back = [(x * 0.86 + 3, -3, z * 0.94) for x, z in outline]
    front = [(x * 0.86, 3, z * 0.94) for x, z in outline]
    s.path(back, fill=DARK)
    s.path(front, fill=MID)
    s.path([(x * 0.6, 3, z * 0.66) for x, z in outline], fill=LOW)
    s.line((-4.5, 3, 0), (-1, 3, -4.5), (5.5, 3, 6), stroke=AMBER, stroke_width='2.6')
    return s


def codici():
    s = Scene(centre=(32, 34))
    s.ring(0, 0, -6, 25, fill=DARK, stroke_opacity='.5')
    points = [(18 * cos(2 * pi * k / 6 + 0.3), 18 * sin(2 * pi * k / 6 + 0.3)) for k in range(6)]
    for k, (x, y) in enumerate(points):
        s.line((0, 0, 0), (x, y, 0), stroke_opacity='.7')
        s.line((x, y, 0), (*points[(k + 1) % 6], 0), stroke_opacity='.7')
    for k, (x, y) in enumerate(points):
        s.ball(x, y, 0, 4.4, fill=AMBER if k == 1 else MID)
    s.ball(0, 0, 0, 6, fill=LIT)
    return s


def reticolo():
    s = Scene(centre=(32, 34))
    s.path([(-22, -22, 0), (22, -22, 0), (22, 22, 0), (-22, 22, 0)], fill=DARK)
    for i in range(-2, 3):
        for j in range(-2, 3):
            s.ball(9 * i, 9 * j, 0, 1.9, fill=HIGH)
    s.arrow((0, 0, 0), (9, 0, 0), size=3.4)
    s.arrow((0, 0, 0), (0, -9, 0), size=3.4)
    s.line((-7, 13, 0), (-7, 13, 18), **DASH)
    s.ball(-7, 13, 18, 3.4, fill=AMBER)
    return s


def orologio():
    s = Scene(centre=(32, 33))
    s.ball(0, 0, 0, 24, fill=DARK)
    s.ball(0, 0, 0, 19, fill=LOW)
    for k in range(12):
        a = 2 * pi * k / 12
        x, y = 32 + 16 * cos(a), 33 + 16 * sin(a)
        s.out.append(
            f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{1.6 if k % 3 == 0 else 0.8}" fill="{LIT}" stroke="none"/>'
        )
    s.out.append('<path d="M32 33L32 21M32 33L41 38" stroke-width="2.6"/>')
    s.out.append(
        f'<path d="M32 33L32 17A16 16 0 0 1 45.9 41Z" fill="{AMBER}" fill-opacity=".45" stroke="none"/>'
    )
    s.out.append(f'<circle cx="32" cy="33" r="2.4" fill="{LIT}"/>')
    return s


def moto():
    s = Scene(centre=(32, 36))
    s.box(-24, -20, -3, 48, 40, 3, top=LOW)
    for r in (7, 13, 18):
        points = [(1.15 * r * cos(pi * i / 18), 0.95 * r * sin(pi * i / 18), 0) for i in range(37)]
        s.line(*points, **({'stroke': AMBER, 'stroke_width': 2} if r == 13 else {}))
    s.ball(1.15 * 13 * cos(0.6), 0.95 * 13 * sin(0.6), 2, 4, fill=LIT)
    return s


def campo():
    s = Scene(centre=(32, 38))
    s.line((-26, 0, 0), (26, 0, 0), **DASH)
    xs = [-24 + 48 * i / 60 for i in range(61)]
    s.path([(x, 11 * sin((x + 24) * pi / 24), 0) for x in xs], close=False, stroke=AMBER, stroke_width=2)
    s.path([(x, 0, 13 * sin((x + 24) * pi / 24)) for x in xs], close=False, stroke=LIT, stroke_width=2)
    for x in (-18, -12, -6, 6, 12, 18):
        s.line((x, 0, 0), (x, 0, 13 * sin((x + 24) * pi / 24)), stroke_opacity=0.6)
    return s


def gas():
    s = Scene(centre=(32, 40))
    s.box(-22, -13, -3, 44, 26, 3, top=LOW)
    s.path([(0, -13, 0), (0, 13, 0), (0, 13, 20), (0, -13, 20)], fill=AMBER, fill_opacity=0.28)
    for x, y, z in ((-15, -6, 6), (-10, 6, 14), (-17, 7, 4), (-6, -5, 17), (-12, 0, 24), (12, 3, 9)):
        s.ball(x, y, z, 3.4, fill=LIT if x < 0 else AMBER)
    return s


def spettro():
    s = Scene(centre=(32, 42))
    s.box(-24, -8, -3, 48, 16, 3, top=LOW)
    for i, h in enumerate((6, 19, 30, 25, 15, 8, 4)):
        s.box(-22 + 6.4 * i, -5, 0, 5, 10, h, top=AMBER if i == 2 else LIT if h > 10 else MID)
    return s


def atomo():
    s = Scene(centre=(32, 34))
    for r in (24, 16, 9):
        s.ring(0, 0, 0, r, fill=DARK if r == 24 else 'none')
    s.arrow((15 * cos(2.4), 23 * sin(2.4), 0), (8 * cos(2.4), 11 * sin(2.4), 0), stroke=AMBER)
    s.ball(0, 0, 0, 4.4, fill=AMBER)
    s.ball(24 * cos(0.5), 24 * sin(0.5), 0, 3.4, fill=LIT)
    s.ball(16 * cos(4.2), 16 * sin(4.2), 0, 3.4, fill=LIT)
    return s


def bivio():
    s = Scene(centre=(30, 38))
    ends = ((8, -16), (8, 12), (26, -22), (26, -9), (26, 6), (26, 19))
    for a, b in (((-20, 0), ends[0]), ((-20, 0), ends[1])):
        s.line((*a, 0), (*b, 0), stroke=AMBER, stroke_width=2)
    for i in range(4):
        s.line((*ends[i // 2], 0), (*ends[2 + i], 0), stroke=AMBER, stroke_width=2)
    s.box(-24, -4, -2, 8, 8, 18, top=LIT)
    for (x, y), h in zip(ends, (7, 12, 3, 5, 5, 9), strict=True):
        s.box(x - 3.5, y - 3.5, -2, 7, 7, h, top=HIGH)
    return s


def equazioni():
    s = Scene(centre=(32, 40))
    for k in range(4):
        z = 24 - 8.6 * k
        for j in range(4):
            s.box(-24 + 7.6 * j, 0, z - 6, 6, 5, 6, top=MID, left=LOW)
        s.box(14, 0, z - 6 + (1.8 if k % 2 else -1.2), 6, 5, 6, top=AMBER, left=AMBER)
        s.line((8.5, 5, z - 2), (11.8, 5, z - 2))
        s.line((8.5, 5, z - 4), (11.8, 5, z - 4))
    return s


NAMES = [
    'fenditure',
    'sfera',
    'ambiente',
    'matrice',
    'vettori',
    'legami',
    'circuito',
    'reversibile',
    'oracolo',
    'nascosta',
    'coppie',
    'onda',
    'periodo',
    'quoziente',
    'chiave',
    'ago',
    'rotazione',
    'fotone',
    'busta',
    'teletrasporto',
    'scudo',
    'codici',
    'nastro',
    'moto',
    'campo',
    'gas',
    'spettro',
    'atomo',
    'bivio',
    'automa',
    'crescita',
    'criostato',
    'magnete',
    'misura',
    'reticolo',
    'orologio',
    'equazioni',
    'glossario',
    'biblioteca',
]


def main():
    rows = [
        '<!-- Symbols of Ars Computandi Quantica, Marzio De Corato and Danilo Bruschi, 2026, CC BY-NC-SA 4.0. Written by tools/symbols.py. -->',
        '<svg xmlns="http://www.w3.org/2000/svg">',
    ]
    for name in NAMES:
        drawn = globals()[name]().out
        rows.append(
            f'<symbol id="{name}" viewBox="{frame(drawn)}"><g fill="none" stroke="currentColor" stroke-width="1.3" '
            f'stroke-linejoin="round" stroke-linecap="round">{"".join(drawn)}</g></symbol>'
        )
    rows.append('</svg>')
    target = Path(__file__).resolve().parents[1] / 'site/assets/images/symbols.svg'
    target.write_text('\n'.join(rows) + '\n', encoding='utf-8')
    return NAMES


if __name__ == '__main__':
    main()
