// The proof of the spectral theorem in three dimensions, for the matrix of the beads: one eigenvector, the plane
// perpendicular to it, which the matrix carries into itself, and the two eigenvectors found in that plane.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { MODES } from './beads.mjs';
import { arrived } from '../transition/plot.mjs';

const VALUES = MODES.map(({ square }) => square);
/** What the matrix makes of a vector of the plane, given by its parts along the second and the third eigenvector. */
export const within = ([a, b]) => [VALUES[1] * a, VALUES[2] * b];

export function figure() {
  const scene = new Scene(
    it`Un autovettore, il piano a esso perpendicolare e i due autovettori trovati nel piano`,
  );
  scene.board([420, 320]);
  const [centre, unit, up] = [[190, 145], 62, 130];
  const flat = ([a, b]) => [centre[0] + unit * a, centre[1] + unit * b, 0];
  const plane = scene.tile(
    [
      [-2.6, -2],
      [3.2, -2],
      [3.2, 2.45],
      [-2.6, 2.45],
    ].map(flat),
    'blue',
  );
  const top = [...centre, up];
  scene.arrow([...centre, 0], top, 'arrow blue bold');
  const shorter = scene.arrow([...centre, 0], [...centre, up * VALUES[0]], 'arrow amber bold');
  scene.plate(top, [24, -14], it`primo autovettore`, 'blue');
  const w = [0.75, 0.55];
  const vector = scene.arrow(flat([0, 0]), flat(w), 'arrow teal bold');
  const moved = scene.arrow(flat([0, 0]), flat(within(w)), 'arrow amber bold');
  const pair = [
    [1, 0],
    [0, 1],
  ].map((v, i) => [
    scene.arrow(flat([0, 0]), flat(v.map(x => x * VALUES[i + 1] * 0.6)), 'arrow amber'),
    scene.arrow(flat([0, 0]), flat(v.map(x => x * 0.6)), 'arrow blue bold'),
    scene.engrave(flat(v.map((x, j) => x * VALUES[i + 1] * 0.6 + (j === i ? 0.35 : 0))), i ? 'v₃' : 'v₂', {
      size: 22,
    }),
  ]);
  scene.key(
    [370, 40, 120],
    [
      ['blue', it`Autovettori`],
      ['teal', it`Vettore qualsiasi`],
      ['amber', it`Immagini`],
    ],
  );
  const steps = [
    it`Il teorema fondamentale dell’algebra fornisce un primo autovettore, in blu. La matrice lo moltiplica per ${number(VALUES[0], 2)}, e l’immagine, in ambra, resta sulla stessa retta.`,
    it`I vettori perpendicolari al primo formano un piano. Quello verde, preso nel piano, viene trasformato in un altro vettore del piano, e il problema si è ridotto di una dimensione.`,
    it`Lo stesso ragionamento, ripetuto nel piano, dà altri due autovettori perpendicolari fra loro, con autovalori ${number(VALUES[1], 0)} e ${number(VALUES[2], 2)}. Insieme al primo formano la base cercata.`,
  ];
  function show(k, t) {
    plane.fade(0.2 + 0.35 * arrived(1, k, t));
    shorter.fade(1);
    const between = k === 1 ? t : k === 2 ? 1 - t : 0;
    vector.fade(between);
    moved.fade(between);
    pair.flat().forEach(part => part.fade(arrived(2, k, t)));
  }
  return { scene, steps, show };
}
