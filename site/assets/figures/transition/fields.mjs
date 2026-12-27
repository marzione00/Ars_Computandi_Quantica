// Fields and waves: two waves that add up, an electromagnetic wave that advances, how many numbers describe a system.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';
import { row } from '../concepts/parts.mjs';
import { between } from './plot.mjs';

const TURN = 2 * Math.PI;
/** The intensity of two equal waves with a difference of phase, where one alone has intensity 1. */
export const intensity = phase => 2 + 2 * Math.cos(phase);

const [WIDE, HIGH] = [400, 24];
const wave = (y, base, law) =>
  Array.from({ length: 121 }, (_, i) => [40 + (WIDE * i) / 120, y, base + HIGH * law((3 * TURN * i) / 120)]);
export function waves() {
  const scene = new Scene(it`Due onde di uguale ampiezza e la loro somma, per tre differenze di fase`);
  scene.board([480, 250]);
  const lines = [46, 116, 206].map(y => {
    scene.wire(
      [
        [40, y, 40],
        [440, y, 40],
      ],
      'axis',
    );
    return y;
  });
  const first = scene.wire(wave(lines[0], 40, Math.sin), 'curve blue');
  const second = scene.wire(wave(lines[1], 40, Math.sin), 'curve teal');
  const sum = scene.wire(wave(lines[2], 40, Math.sin), 'curve amber');
  first.reveal(1);
  scene.plate([440, lines[0], 40], [16, -30], it`Prima`, 'blue');
  scene.plate([440, lines[1], 40], [24, -6], it`Seconda`, 'teal');
  scene.plate([440, lines[2], 40], [20, 30], it`Somma`, 'amber');
  scene.room([40, 46, 110]);
  const phases = [0, TURN / 4, TURN / 2];
  const steps = [
    it`Due onde con la stessa fase si sommano cresta con cresta: l’ampiezza raddoppia, e l’intensità, che ne è il quadrato, è quattro volte quella di una sola.`,
    it`Con uno sfasamento di un quarto di lunghezza d’onda l’intensità è ${number(intensity(phases[1]), 0)} volte quella di una sola onda, la semplice somma delle due.`,
    it`Con uno sfasamento di mezza lunghezza d’onda le creste coincidono con i ventri, e le due onde si annullano. In quei punti l’intensità è nulla, benché vi giungano entrambe.`,
  ];
  function show(k, t) {
    const phase = between(phases, k, t);
    second.draw(wave(lines[1], 40, x => Math.sin(x - phase)));
    sum.draw(wave(lines[2], 40, x => Math.sin(x) + Math.sin(x - phase)));
  }
  return { scene, steps, show };
}

export function radiation() {
  const scene = new Scene(
    it`Un’onda elettromagnetica, con il campo elettrico e quello magnetico perpendicolari`,
  );
  scene.board([500, 220]);
  const [y, z, size] = [110, 78, 56];
  scene.wire(
    [
      [20, y, z],
      [480, y, z],
    ],
    'axis',
  );
  const parts = 25;
  const place = i => 40 + (420 * i) / (parts - 1);
  const [electric, magnetic] = ['arrow blue', 'arrow amber'].map(name =>
    Array.from({ length: parts }, (_, i) => scene.arrow([place(i), y, z], [place(i), y, z + 1], name)),
  );
  const [crest, side] = ['curve blue', 'curve amber'].map(name => scene.wire([[40, y, z]], name));
  scene.key(
    [300, 0, 150],
    [
      ['blue', it`Campo elettrico`],
      ['amber', it`Campo magnetico`],
    ],
  );
  scene.room([20, y, z + size + 10], [480, y + size, z]);
  const steps = [
    it`Il campo elettrico e quello magnetico sono perpendicolari fra loro e alla direzione di propagazione. In ogni punto dello spazio una coppia di frecce ne dà il valore.`,
    it`Un campo elettrico che varia genera un campo magnetico, e questo, variando, genera un campo elettrico: la configurazione avanza senza che alcun corpo si sposti.`,
    it`La velocità dell’avanzamento dipende da due costanti che si misurano con cariche e correnti, e coincide con quella della luce.`,
  ];
  function show(k, t) {
    const moved = between([0, 0.5, 1], k, t);
    const value = x => Math.sin(TURN * ((x - 40) / 210 - moved));
    const list = Array.from({ length: 85 }, (_, i) => 40 + 5 * i);
    crest.draw(list.map(x => [x, y, z + size * value(x)]));
    side.draw(list.map(x => [x, y + size * value(x), z]));
    for (let i = 0; i < parts; i++) {
      const v = value(place(i));
      electric[i].aim([place(i), y, z], [place(i), y, z + size * v]);
      magnetic[i].aim([place(i), y, z], [place(i), y + size * v, z]);
    }
  }
  return { scene, steps, show };
}

const SIZES = [1, 2, 3, 4, 5, 6];
/** How many amplitudes describe n waves that do not touch each other, and n qubits. */
export const amplitudes = n => ({ waves: 2 * n, qubits: 2 ** n });
export function modes() {
  const scene = new Scene(it`Quante ampiezze descrivono un numero crescente di onde, e altrettanti qubit`);
  const { set } = row(scene, SIZES.map(String), { gap: 72, side: 42, tall: 150, size: 22 });
  const most = 2 ** SIZES.at(-1);
  const steps = [
    it`Sulla base è indicato il numero dei sistemi. Per descrivere n onde classiche, ciascuna con due componenti, bastano 2n ampiezze: ogni onda ha le proprie.`,
    it`Per n qubit ne occorrono 2ⁿ, una per ogni combinazione dei valori: con sei qubit sono già ${whole(most)}. L’interferenza è comune ai due casi, il numero delle ampiezze li distingue.`,
  ];
  function show(k, t) {
    SIZES.forEach((n, i) => {
      const { waves: few, qubits: many } = amplitudes(n);
      const value = k ? mix(few, many, t) : few;
      set(i, value / most, String(Math.round(value)), k ? 'blue' : 'teal');
    });
  }
  return { scene, steps, show };
}
