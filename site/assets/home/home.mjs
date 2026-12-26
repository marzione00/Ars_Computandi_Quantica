// The entry page: the language, the theme and the circuits next to the modules, drawn from their programs.
import { $, svg } from '../common/dom.mjs';
import { EN } from '../common/i18n.mjs';
import { offline } from '../common/offline.mjs';
import { themeButton } from '../common/theme-button.mjs';
import { compile } from '../circuit/compile.mjs';
import { drawCircuit } from '../circuit/drawing.mjs';

themeButton($('theme'));
if (!EN && !navigator.languages?.some(one => one.toLowerCase().startsWith('it'))) $('english').hidden = false;
for (const place of document.querySelectorAll('figure[data-program]'))
  place.append(drawCircuit(compile(place.dataset.program), { compact: true }).node);

offline();

// The part on the origins has no circuit either: the spectrum of a black body, and the law that it replaced.
const spectrum = $('spectrum');
if (spectrum) {
  const line = law =>
    Array.from({ length: 99 }, (_, i) => {
      const x = (i + 1) / 9;
      return `${i ? 'L' : 'M'}${(10 + 36 * x).toFixed(1)} ${(122 - 74 * law(x)).toFixed(1)}`;
    });
  // The abscissa is hν/kT; the classical law leaves the drawing after a short stretch.
  const planck = line(x => x ** 3 / Math.expm1(x)).join('');
  const classical = line(x => x * x)
    .slice(0, 11)
    .join('');
  spectrum.append(
    svg(
      'svg',
      { class: 'plot', viewBox: '0 0 420 132', 'aria-hidden': 'true' },
      svg('path', { class: 'axis', d: 'M10 122H410' }),
      svg('path', { class: 'curve other', d: classical }),
      svg('path', { class: 'curve', d: planck }),
    ),
  );
}

// Algebra: the unit circle, the ellipse of its images and the two eigenvectors, for a matrix with eigenvalues 1.4 and 0.5.
const ellipse = $('ellipse');
if (ellipse) {
  const [AT, UNIT, TURN] = [[210, 66], 40, Math.PI / 7];
  const [c, s] = [Math.cos(TURN), Math.sin(TURN)];
  const point = (along, across) => {
    const [x, y] = [along * c - across * s, along * s + across * c];
    return `${(AT[0] + UNIT * x).toFixed(1)} ${(AT[1] - UNIT * y).toFixed(1)}`;
  };
  const closed = (a, b) =>
    Array.from({ length: 72 }, (_, i) => {
      const angle = (i * Math.PI) / 36;
      return (i ? 'L' : 'M') + point(a * Math.cos(angle), b * Math.sin(angle));
    }).join('') + 'Z';
  const arrow = (along, across) => `M${AT.join(' ')}L${point(along, across)}`;
  ellipse.append(
    svg(
      'svg',
      { class: 'plot', viewBox: '0 0 420 132', 'aria-hidden': 'true' },
      svg('path', { class: 'axis', d: 'M110 66H310M210 4V128' }),
      svg('path', { class: 'curve faint', d: closed(1, 1) }),
      svg('path', { class: 'curve other', d: closed(1.4, 0.5) }),
      svg('path', { class: 'vector', d: arrow(1.4, 0) + arrow(0, 0.5) }),
    ),
  );
}

// Meccanica: a well with impassable walls, and the first three levels with their waves.
const well = $('well');
if (well) {
  const [LEFT, WIDE, FLOOR, FIRST] = [110, 200, 124, 11];
  const level = n => FLOOR - FIRST * n * n;
  const wave = n =>
    Array.from({ length: 81 }, (_, i) => {
      const x = i / 80;
      return `${i ? 'L' : 'M'}${(LEFT + WIDE * x).toFixed(1)} ${(level(n) - 9 * Math.sin(n * Math.PI * x)).toFixed(1)}`;
    }).join('');
  well.append(
    svg(
      'svg',
      { class: 'plot', viewBox: '0 0 420 132', 'aria-hidden': 'true' },
      svg('path', { class: 'axis', d: [1, 2, 3].map(n => `M${LEFT} ${level(n)}h${WIDE}`).join('') }),
      svg('path', { class: 'curve other', d: `M${LEFT} 6V${FLOOR}h${WIDE}V6` }),
      svg('path', { class: 'curve', d: [1, 2, 3].map(wave).join('') }),
    ),
  );
}

// The last module has no circuit: a small lattice with a target near one of its points.
const lattice = $('lattice');
if (lattice) {
  const points = [];
  for (let p = -14; p <= 14; p++)
    for (let q = -6; q <= 6; q++) {
      const [x, y] = [210 + p * 31 + q * 9, 66 - p * 6 + q * 33];
      if (x > 4 && x < 416 && y > 4 && y < 128)
        points.push(svg('circle', { class: 'site', cx: x, cy: y, r: 2.6 }));
    }
  lattice.append(
    svg(
      'svg',
      { class: 'lattice', viewBox: '0 0 420 132', 'aria-hidden': 'true' },
      points,
      svg('path', { class: 'basis', d: 'M210 66L241 60M210 66L219 99' }),
      svg('path', { class: 'good', d: 'M290 38L281 33' }),
      svg('circle', { class: 'target', cx: 290, cy: 38, r: 4 }),
    ),
  );
}
