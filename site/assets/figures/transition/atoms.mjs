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
    it`Energia cinetica massima dei fotoelettroni in funzione della frequenza della luce incidente sul sodio e sullo zinco`,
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
    it`Per il sodio l’emissione comincia a una frequenza di circa ${number(SODIUM / H, 2)} × 10¹⁵ Hz, al di sotto della quale l’energia del fotone è inferiore al lavoro di estrazione.`,
    it`Oltre la soglia, l’energia cinetica massima dei fotoelettroni cresce linearmente con la frequenza. A frequenza costante, un aumento dell’intensità fa crescere il numero di elettroni emessi.`,
    it`Poiché il lavoro di estrazione dello zinco è maggiore di quello del sodio, la retta dello zinco incontra l’asse delle frequenze più a destra. La pendenza h è la stessa per i due metalli.`,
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
    it`Livelli dell’idrogeno da 2 a 6 e transizioni verso il livello 2 che producono le prime tre righe della serie di Balmer`,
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
    it`Nella transizione dal livello ${n} al livello 2 l’atomo emette un fotone di lunghezza d’onda pari a circa ${number(emitted(n, 2), 0)} nm.`;
  const steps = [
    it`I cinque piani rappresentano i livelli di energia dell’idrogeno da n = 2 a n = 6, sempre più vicini al crescere di n. Il livello fondamentale si trova più in basso, fuori dalla figura.`,
    say(3) +
      ' ' +
      it`La freccia più corta indica la minore differenza di energia fra i livelli. Alla riga rossa corrisponde quindi la lunghezza d’onda maggiore fra le tre.`,
    say(4) +
      ' ' +
      it`Il fotone emesso ha energia maggiore di quello della riga rossa e lunghezza d’onda minore, nella regione azzurra dello spettro.`,
    say(5) +
      ' ' +
      it`La riga violetta, terza della serie di Balmer, ha la lunghezza d’onda più breve fra quelle rappresentate.`,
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
  const scene = new Scene(
    it`Diffusione di un fotone X da parte di un elettrone e aumento della lunghezza d’onda al crescere dell’angolo di diffusione`,
  );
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
    it`Nell’urto con un elettrone inizialmente a riposo il fotone devia di 30° rispetto alla direzione incidente e la sua lunghezza d’onda aumenta di ${say(angles[0])} picometri.`,
    it`Per una deviazione di 90° l’aumento è di ${say(angles[1])} picometri, indipendentemente dalla lunghezza d’onda del fotone incidente.`,
    it`A 180° il fotone torna nella direzione da cui proveniva e l’aumento della lunghezza d’onda raggiunge il massimo di ${say(angles[2])} picometri, il doppio del valore a 90°.`,
  ];
  function show(k, t) {
    const angle = between(angles, k, t);
    out.turn(angle);
    shift(longer(angle) / (2 * STEP), `+${number(longer(angle), 1)}`, 'amber');
  }
  return { scene, steps, show };
}
