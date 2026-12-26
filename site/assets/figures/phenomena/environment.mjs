// Decoherence: a qubit in a superposition meets the particles around it one at a time. Each one takes a partial record
// of the state, and the contrast of the interference is multiplied by the overlap of its two states.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';

const COUNT = 8;
const OVERLAP = 0.75;
const TALL = 150;
const SHOWN = [0, 1, 2, 4, 8]; // how many have met the qubit at each moment
/** The contrast that is left after some meetings. */
export const contrast = meetings => OVERLAP ** meetings;

export function figure() {
  const scene = new Scene(it`Un qubit circondato da particelle che ne registrano in parte lo stato`);
  scene.board([420, 300]);
  const centre = [150, 150, 24];
  const around = Array.from({ length: COUNT }, (_, i) => {
    const angle = (2 * Math.PI * (i * 3)) / COUNT + 0.3;
    return [centre[0] + 108 * Math.cos(angle), centre[1] + 108 * Math.sin(angle), 10];
  });
  const links = around.map(place => scene.wire([centre, place], 'beam amber'));
  const balls = around.map(place => scene.ball(place, 11));
  scene.ball(centre, 30, 'blue');
  const arrow = scene.arrow(centre, centre, 'arrow bright bold');
  const bar = scene.column([340, 130, 0], [40, 40], 'blue');
  const value = scene.above(() => scene.text([360, 150, 0], '', 'large'));
  scene.plate([350, 170, 2], [-20, 66], it`Contrasto dell’interferenza`);
  scene.plate([centre[0] - 20, centre[1] - 20, 44], [-60, -90], 'Qubit', 'blue');
  scene.plate(around[5], [70, -60], it`Ambiente`, 'amber');
  scene.room([360, 150, TALL + 30]);
  const steps = [
    it`Il qubit è in una sovrapposizione, e le particelle circostanti non hanno ancora interagito con esso. Un’interferenza avrebbe il massimo contrasto.`,
    ...SHOWN.slice(1).map(n =>
      n === 1
        ? it`La prima particella assume due stati leggermente diversi secondo il valore del qubit. La loro sovrapposizione è ${percent(OVERLAP, 0)}, e il contrasto si riduce nella stessa misura.`
        : n < COUNT
          ? it`Dopo ${n} incontri il contrasto è il prodotto delle singole sovrapposizioni, ${percent(contrast(n), 0)}.`
          : it`Dopo ${n} incontri rimane il ${percent(contrast(n), 0)}. La diminuzione è esponenziale nel numero delle particelle, e in un corpo macroscopico esse sono innumerevoli.`,
    ),
  ];
  function show(k, t) {
    const [before, now] = [SHOWN[Math.max(0, k - 1)], SHOWN[k]];
    const n = mix(before, now, t);
    around.forEach((_, i) => {
      const share = Math.max(0, Math.min(1, n - i));
      links[i].reveal(share).fade(share ? 0.8 : 0);
      balls[i].colour(share === 1 ? 'amber' : '');
    });
    const left = contrast(n);
    arrow.aim(centre, [centre[0], centre[1], centre[2] + 70 * left + 2]);
    bar.grow(TALL * left);
    value.write(percent(left, 0)).shift([0, 0, TALL * left + 22]);
  }
  return { scene, steps, show };
}
