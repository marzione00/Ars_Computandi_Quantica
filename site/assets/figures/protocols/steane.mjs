// The code of Steane as a triangle: seven qubits and three regions, each with four of them. The regions that light up
// point to one qubit only.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';

/** The qubits of each check, in the order of the digits of the syndrome: M2, M1, M0. */
export const CHECKS = [
  [2, 3, 4, 6],
  [1, 3, 5, 6],
  [0, 4, 5, 6],
];
const COLOURS = ['blue', 'amber', 'teal'];
// Three corners, the middles of the three sides, the centre.
const CORNERS = { 2: [200, 40], 1: [370, 330], 0: [30, 330] };
const middle = (...points) => [0, 1].map(k => points.reduce((sum, p) => sum + p[k], 0) / points.length);
const PLACES = {
  ...CORNERS,
  3: middle(CORNERS[2], CORNERS[1]),
  4: middle(CORNERS[2], CORNERS[0]),
  5: middle(CORNERS[1], CORNERS[0]),
  6: middle(CORNERS[0], CORNERS[1], CORNERS[2]),
};
// The corners of each region, in order around it.
const REGIONS = [
  [2, 3, 6, 4],
  [1, 3, 6, 5],
  [0, 4, 6, 5],
];
export const syndrome = qubit => CHECKS.map(check => Number(check.includes(qubit)));
const ERRORS = [null, 6, 4, 0, 5];

export function figure() {
  const scene = new Scene(
    it`Tre controlli di parità per individuare una singola inversione fra i sette qubit del codice di Steane`,
  );
  scene.board([400, 370]);
  const regions = REGIONS.map(corners => scene.tile(corners.map(i => [...PLACES[i], 1])));
  const discs = Object.entries(PLACES).map(([i, [x, y]]) => {
    const disc = scene.disc([x, y, 1], 21, 12);
    scene.engrave([x, y + 7, 13], i, { size: 20, name: 'bright' });
    return { i: Number(i), disc };
  });
  scene.plate(
    [...middle(PLACES[2], PLACES[3], PLACES[6], PLACES[4]), 1],
    [140, -40],
    it`Controllo M2`,
    'blue',
  );
  scene.plate(
    [...middle(PLACES[1], PLACES[3], PLACES[6], PLACES[5]), 1],
    [130, 20],
    it`Controllo M1`,
    'amber',
  );
  scene.plate(
    [...middle(PLACES[0], PLACES[4], PLACES[6], PLACES[5]), 1],
    [-150, 60],
    it`Controllo M0`,
    'teal',
  );
  const steps = ERRORS.map(qubit => {
    if (qubit === null)
      return it`Ciascuna delle tre regioni comprende quattro qubit sui quali si misura la parità. In assenza di errori gli esiti, letti nell’ordine M2, M1, M0, danno la sindrome 000.`;
    const found = syndrome(qubit);
    const count = found.filter(Boolean).length;
    const digits = found.join('');
    if (count === 3)
      return it`Poiché il qubit ${qubit} al centro della figura appartiene a tutte e tre le regioni, la sua inversione modifica i tre esiti e produce la sindrome ${digits}.`;
    return count === 2
      ? it`Il qubit ${qubit} si trova nell’intersezione di due regioni. Nella sindrome ${digits} prodotta dalla sua inversione, le posizioni dei due 1 identificano i controlli corrispondenti.`
      : it`Il qubit ${qubit}, al vertice inferiore sinistro, appartiene alla sola regione M0. La sua inversione modifica soltanto l’ultima cifra della sindrome, che diventa ${digits}.`;
  });
  function show(k, t) {
    const found = ERRORS[k] === null ? [0, 0, 0] : syndrome(ERRORS[k]);
    regions.forEach((region, c) => region.colour(found[c] && t > 0.5 ? COLOURS[c] : ''));
    for (const { i, disc } of discs) disc.colour(i === ERRORS[k] ? 'red' : 'green');
  }
  return { scene, steps, show };
}
