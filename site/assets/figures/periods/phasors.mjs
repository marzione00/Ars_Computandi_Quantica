// The Fourier transform of a basis state on three qubits: eight amplitudes of the same length, whose phase turns by the
// same angle at every step. The input decides how many whole turns there are along the register.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';

const Q = 8;
const R = 24;
const INPUTS = [0, 1, 2, 3];
/** The phases of the transform of |x⟩, in turns, before they are reduced to one. */
export const phases = (x, size = Q) => Array.from({ length: size }, (_, y) => (x * y) / size);

export function figure() {
  const scene = new Scene(
    it`Fasi delle otto ampiezze della trasformata di Fourier per quattro stati della base di calcolo`,
  );
  scene.board([540, 130]);
  const centre = y => [44 + 64 * y, 50, 8];
  const arrows = Array.from({ length: Q }, (_, y) => {
    scene.disc([centre(y)[0], centre(y)[1], 0], R, 8);
    scene.engrave([centre(y)[0], 108, 0], String(y), { size: 20, name: 'quiet' });
    return scene.arrow(centre(y), centre(y), 'arrow blue bold');
  });
  scene.plate([centre(0)[0], 26, 8], [-20, -60], it`Fase dell’ampiezza`, 'blue');
  scene.plate([centre(7)[0], 116, 0], [30, 40], it`Indice y`);
  const steps = INPUTS.map(x => {
    if (!x)
      return it`Per x = 0 le otto frecce sono parallele, concordi e di uguale lunghezza perché tutte le ampiezze hanno fase nulla e modulo 1/√8.`;
    const turn = number((360 * x) / Q, 0);
    return x === 1
      ? it`Per x = 1 a ogni incremento unitario dell’indice y la fase aumenta di ${turn}°. Con il passaggio dall’ultima freccia alla prima si completa un giro.`
      : it`Per x = ${x} lo sfasamento fra frecce consecutive è di ${turn}°. Negli otto passaggi, compreso il ritorno alla prima freccia, la fase compie ${x} giri completi.`;
  });
  function show(k, t) {
    const x = mix(INPUTS[Math.max(0, k - 1)], INPUTS[k], t);
    phases(x).forEach((turns, y) => {
      const angle = 2 * Math.PI * turns;
      const [cx, cy, z] = centre(y);
      // Seen from above, the phase grows anticlockwise from the direction of x.
      arrows[y].aim(centre(y), [cx + R * Math.cos(angle), cy - R * Math.sin(angle), z]);
    });
  }
  return { scene, steps, show };
}
