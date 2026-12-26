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
