// The same problem solved with the readings of the quantum circuit: every reading y excludes the candidates for which
// s · y = 1, half of those that are left.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';

const label = x => x.toString(2).padStart(3, '0');
const odd = value => label(value).split('1').length % 2 === 0;
const READINGS = [0b010, 0b111];
/** The strings, except 000, that agree with all the readings. */
export const compatible = readings =>
  Array.from({ length: 7 }, (_, i) => i + 1).filter(s => readings.every(y => !odd(s & y)));

export function figure() {
  const scene = new Scene(
    it`Stringhe di tre bit compatibili con le letture successive nel problema di Simon`,
  );
  scene.board([470, 130]);
  const columns = Array.from({ length: 7 }, (_, i) => {
    const corner = [30 + 60 * i, 34, 0];
    const parts = [
      scene.column(corner, [44, 44]).grow(60),
      scene.engrave([corner[0] + 22, corner[1] + 30, 60], label(i + 1), { size: 21 }),
    ];
    return parts;
  });
  scene.plate([40, 34, 60], [-20, -60], it`Stringhe s ancora possibili`, 'blue');
  const steps = [
    it`Per ipotesi s è una stringa di tre bit diversa da 000. Prima delle misure sono quindi ammissibili sette stringhe.`,
    ...READINGS.map((y, i) => {
      const left = compatible(READINGS.slice(0, i + 1));
      const text = it`Con la lettura y = ${label(y)} l’equazione s · y = 0 modulo due impone che la cifra centrale di s sia zero. Restano le tre stringhe ${left.map(label).join(', ')}.`;
      return left.length > 1
        ? text
        : it`La seconda lettura y = ${label(y)} richiede che s contenga un numero pari di cifre uguali a 1. Fra le tre stringhe rimaste, soltanto ${label(left[0])} soddisfa anche questa condizione.`;
    }),
  ];
  function show(k, t) {
    const [now, before] = [
      compatible(READINGS.slice(0, k)),
      compatible(READINGS.slice(0, Math.max(0, k - 1))),
    ];
    columns.forEach(([column, text], i) => {
      const s = i + 1;
      const share = now.includes(s) ? 1 : before.includes(s) ? 1 - t : 0;
      column
        .grow(4 + 56 * share)
        .colour(now.length === 1 && share === 1 ? 'amber' : share > 0.5 ? 'blue' : '');
      text.shift([0, 0, -56 * (1 - share)]).colour(share > 0.5 ? '' : 'quiet');
    });
  }
  return { scene, steps, show };
}
