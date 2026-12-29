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
    it`Quando le due onde sono in fase, l’ampiezza risultante è doppia. Poiché l’intensità è proporzionale al quadrato dell’ampiezza, diventa quattro volte quella di una singola onda.`,
    it`Una differenza di fase di un quarto di periodo porta l’intensità risultante a ${number(intensity(phases[1]), 0)} volte quella di una singola onda. In questo caso le due intensità si sommano.`,
    it`In opposizione di fase, al massimo dell’una corrisponde il minimo dell’altra. Le ampiezze si cancellano in ogni punto e l’intensità risultante è nulla.`,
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
    it`Le frecce blu e quelle color ambra rappresentano il campo elettrico e il campo magnetico. Le due direzioni di oscillazione sono ortogonali fra loro e alla direzione di propagazione.`,
    it`Durante la propagazione, i massimi dei due campi avanzano insieme. In ogni punto dell’asse il campo elettrico e quello magnetico si annullano nello stesso istante.`,
    it`Nel vuoto la velocità di propagazione che si ricava dalle equazioni di Maxwell dipende dalla permittività e dalla permeabilità del vuoto e coincide con la velocità della luce.`,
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
  const scene = new Scene(
    it`Numero di ampiezze per n onde classiche a due componenti e per lo stato puro di n qubit`,
  );
  const { set } = row(scene, SIZES.map(String), { gap: 72, side: 42, tall: 150, size: 22 });
  const most = 2 ** SIZES.at(-1);
  const steps = [
    it`Per ogni onda classica si specificano le ampiezze delle due componenti. Con n onde occorrono quindi 2n ampiezze, ossia 12 per le sei onde dell’ultima colonna.`,
    it`Lo sviluppo di uno stato puro di n qubit nella base computazionale ha un’ampiezza per ciascuna delle 2ⁿ stringhe binarie. Per sei qubit le ampiezze sono ${whole(most)}.`,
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
