"""Generate a self-contained browser animation with Python 3.9+."""
import json
from math import cos, sin, tau, pi
from pathlib import Path
from random import Random

HERE = Path(__file__).parent
FPS = 60
OMEGA = tau / 12


def orbit(t, speed=1, radius=1):
    angle = speed * OMEGA * t
    return radius * cos(angle), radius * sin(angle)


def flower():
    """Radial florets, each with six recurved petals and six stamens."""
    rng = Random(19)
    uniform = rng.uniform
    lines = []
    for i in range(7):
        a = tau * i / 7 + uniform(-.12, .12)
        lift = uniform(25, 87)
        base = 79 * cos(a), -lift, 79 * sin(a)
        lines.append(['stem', [0, 0, 0, *base]])
        for j in range(6):
            b = tau * j / 6 + uniform(-.24, .24)
            length = uniform(120, 175)
            twist = uniform(-2.5, 2.5)
            phase = uniform(0, tau)
            for kind in ('petal', 'stamen'):
                points = []
                for k in range(65):
                    t = k / 64
                    if kind == 'petal':
                        curl = 3.48 * t
                        reach = length * (.66 * sin(curl) + .23 * t)
                        spread = length * (.46 * (1 - cos(curl)) + .26 * t)
                        wave = sin(22 * t + phase) * t
                        spread += 12 * wave
                        width = 25 * sin(pi * t) ** .72 * (1 + .27 * wave)
                    else:
                        reach = length * (1.95 * t - .48 * t*t)
                        spread = length * (.64 * t + .32 * t*t)
                    radial = reach * .84 + spread * cos(b) * .54
                    y = -reach * .54 + spread * cos(b) * .84
                    side = spread * sin(b)
                    points.extend((base[0] + radial*cos(a) - side*sin(a),
                                   base[1] + y - (135*t*t if kind == "stamen" else 0),
                                   base[2] + radial*sin(a) + side*cos(a)))
                    if kind == 'petal':
                        roll = b + twist*t + .48*wave
                        points.extend((-width*sin(roll)*sin(a), width*cos(roll),
                                       width*sin(roll)*cos(a)))
                lines.append([kind, [round(x, 2) for x in points]])
    return lines


def render():
    cycle = [orbit(i / FPS) for i in range(round(tau / OMEGA * FPS))]
    source = Path(__file__).read_text(encoding='utf8')
    snippet = source[source.index('def orbit'):source.index('def render')].strip()
    data = dict(lines=flower(), cycle=cycle, fps=FPS, source=snippet.splitlines())
    template = (HERE / 'player.html').read_text(encoding='utf8')
    payload = json.dumps(data, separators=(',', ':')).replace('<', r'\u003c')
    return template.replace('/*DATA*/', payload)


if __name__ == '__main__':
    (HERE / 'spider-lily.html').write_text(render(), encoding='utf8')
