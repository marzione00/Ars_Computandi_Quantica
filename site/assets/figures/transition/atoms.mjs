// Quanta and atoms: the electrons that light frees from a metal, the levels of hydrogen, the collision of Compton.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mixPoint } from '../engine/space.mjs';
import { dial, gauge } from '../concepts/parts.mjs';
import { arrived, between, wall } from './plot.mjs';

const H = 4.1357; // the constant of Planck, in electronvolts by 10⁻¹⁵ seconds
const HC = 1239.84; // hc, in electronvolts by nanometres
/** The greatest energy of the freed electrons, in electronvolts; the frequency is in 10¹⁵ hertz. */
export const freed = (frequency, work) => Math.max(0, H * frequency - work);
const [SODIUM, ZINC] = [2.3, 4.3];

export function photoelectric() {
  const scene = new Scene(
    it`L’energia massima degli elettroni liberati dalla luce, in funzione della frequenza`,
  );
  const { at, marks, title } = wall(scene, { to: 2, top: 6, tall: 150, rising: true });
  marks([0, 0.5, 1, 1.5, 2], x => number(x, 1));
  title(it`Frequenza della luce, in 10¹⁵ hertz`);
  const line = work => [at(0), at(work / H), at(2, freed(2, work))];
  const [first, second] = [line(SODIUM), line(ZINC)];
  const flat = scene.wire(first.slice(0, 2), 'curve red');
  const rise = scene.wire(first.slice(1), 'curve blue');
  const other = scene.wire(second.slice(1), 'curve amber');
  scene.key(
    [40, 560, 300],
    [
      ['blue', it`Sodio`],
      ['amber', it`Zinco`],
    ],
  );
  const steps = [
    it`Sotto una frequenza di soglia, per il sodio circa ${number(SODIUM / H, 2)}, nessun elettrone viene liberato, per quanto intensa sia la luce.`,
    it`Oltre la soglia l’energia massima degli elettroni cresce in proporzione alla frequenza. Una luce più intensa ne libera un numero maggiore, con la stessa energia massima.`,
    it`Con un altro metallo cambia la soglia, e la retta resta parallela alla prima: la pendenza è la costante di Planck, la stessa per tutti.`,
  ];
  function show(k, t) {
    flat.reveal(k ? 1 : t);
    rise.reveal(arrived(1, k, t)).fade(arrived(1, k, t) ? 1 : 0);
    other.reveal(arrived(2, k, t)).fade(arrived(2, k, t) ? 1 : 0);
  }
  return { scene, steps, show };
}

const RYDBERG = 13.598; // the energy that frees the electron of hydrogen, in electronvolts
/** The wavelength, in nanometres, of the light emitted in the passage between two levels of hydrogen. */
export const emitted = (from, to) => HC / (RYDBERG * (1 / to ** 2 - 1 / from ** 2));
export function levels() {
  const scene = new Scene(
    it`I livelli di energia dell’idrogeno a partire dal secondo, e tre passaggi che emettono luce visibile`,
  );
  scene.board([400, 200]);
  const height = n => 190 * (1 - 4 / n ** 2);
  const slabs = [2, 3, 4, 5, 6].map(n => {
    const slab = scene.tile(
      [
        [40, 40, height(n)],
        [330, 40, height(n)],
        [330, 120, height(n)],
        [40, 120, height(n)],
      ],
      n === 2 ? 'teal' : '',
    );
    if (n < 5) scene.plate([330, 60, height(n)], [40, -8 - 4 * n], `n = ${n}`);
    return slab;
  });
  const passages = [3, 4, 5];
  const colours = ['red', 'blue', 'blue'];
  const falls = scene.above(() =>
    passages.map((n, i) =>
      scene.arrow([90 + 80 * i, 80, height(n)], [90 + 80 * i, 80, 4], `arrow ${colours[i]} bold`),
    ),
  );
  const packet = scene.packet('red');
  const say = n =>
    it`Passando dal livello ${n} al livello 2 l’atomo emette luce di ${number(emitted(n, 2), 0)} nanometri.`;
  const steps = [
    it`L’elettrone può possedere soltanto le energie indicate dai piani, che si infittiscono verso l’alto. Il livello più basso, il primo, si trova molto al di sotto ed è omesso.`,
    say(3) + ' ' + it`È la riga rossa dello spettro.`,
    say(4) + ' ' + it`È una riga azzurra.`,
    say(5) +
      ' ' +
      it`Le tre lunghezze d’onda sono quelle misurate da Ångström e riassunte da Balmer in una formula.`,
  ];
  function show(k, t) {
    falls.forEach((fall, i) => fall.fade(arrived(i + 1, k, t)));
    slabs.forEach((slab, i) => slab.colour(i === 0 ? 'teal' : i === k ? 'amber' : ''));
    if (!k) {
      packet.fade(0);
      return;
    }
    const x = 90 + 80 * (k - 1);
    packet.colour(colours[k - 1]).write(`${number(emitted(k + 2, 2), 0)} nm`);
    packet.place(mixPoint([x, 90, 10], [x + 10, 190, 10], t), t);
  }
  return { scene, steps, show };
}

const STEP = 2.4263; // h/(mc), in picometres
/** How much longer the wave becomes when it is turned by an angle. */
export const longer = angle => STEP * (1 - Math.cos(angle));
export function collision() {
  const scene = new Scene(it`Un raggio X deviato da un elettrone, e l’aumento della sua lunghezza d’onda`);
  scene.board([460, 270]);
  const { at, arrow } = dial(scene, [140, 140], 100);
  scene.arrow([25, 128, 0], [128, 128, 0], 'arrow blue bold');
  const out = arrow('amber');
  scene.ball([140, 140, 0], 9, 'teal');
  const shift = gauge(scene, [340, 100], it`aumento`, { tall: 140 });
  scene.plate(at(Math.PI, 0.7), [-30, -50], it`Raggio incidente`, 'blue');
  const angles = [Math.PI / 6, Math.PI / 2, Math.PI];
  const say = angle => number(longer(angle), 2);
  const steps = [
    it`Il raggio colpisce un elettrone e viene deviato, qui di 30°. La sua lunghezza d’onda aumenta di ${say(angles[0])} picometri, millesimi di miliardesimo di metro.`,
    it`Con una deviazione di 90° l’aumento è di ${say(angles[1])} picometri, qualunque sia la lunghezza d’onda iniziale.`,
    it`Quando il raggio torna indietro l’aumento è massimo, ${say(angles[2])} picometri. È il valore che si ottiene trattando l’urto come quello fra due particelle, con energia e quantità di moto conservate.`,
  ];
  function show(k, t) {
    const angle = between(angles, k, t);
    out.turn(angle);
    shift(longer(angle) / (2 * STEP), `+${number(longer(angle), 1)}`, 'amber');
  }
  return { scene, steps, show };
}
