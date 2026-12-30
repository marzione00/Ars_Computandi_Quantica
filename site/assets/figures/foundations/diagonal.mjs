// The argument of the diagonal: a table says which machines stop on which inputs, and a row built by changing the
// diagonal cannot be one of the table.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { during } from '../engine/space.mjs';

const CELL = 44;
// 1: the machine of the row stops when it receives the description of the machine of the column.
const TABLE = [
  [1, 0, 1, 1, 0],
  [0, 0, 1, 0, 1],
  [1, 1, 1, 0, 0],
  [0, 1, 0, 0, 1],
  [1, 1, 0, 1, 1],
];
/** The row of the machine D: on each input it does the opposite of the machine that has that number. */
export const opposite = table => table.map((row, i) => 1 - row[i]);
const letter = stops => (stops ? it`T` : it`C`);

export function figure() {
  const size = TABLE.length;
  const scene = new Scene(
    it`Comportamento di cinque macchine su cinque ingressi e costruzione della riga di D a partire dalla diagonale`,
  );
  scene.board([size * CELL + 90, size * CELL + 130]);
  const tiles = TABLE.map((row, i) => {
    scene.engrave([32, 62 + CELL * i, 0], `M${i + 1}`, { size: 18 });
    return row.map((stops, j) => {
      const corner = [60 + CELL * j, 36 + CELL * i, 0];
      const box = scene.box(corner, [CELL - 5, CELL - 5, 8]);
      scene.engrave([corner[0] + 19, corner[1] + 27, 8], letter(stops), { size: 18, name: 'quiet' });
      return box;
    });
  });
  const y = 60 + CELL * size;
  const name = scene.engrave([32, y + 26, 0], 'D', { size: 20, name: 'amber' });
  const row = opposite(TABLE).map((stops, j) => {
    const corner = [60 + CELL * j, y, 0];
    return {
      box: scene.box(corner, [CELL - 5, CELL - 5, 8], 'amber'),
      text: scene.engrave([corner[0] + 19, corner[1] + 27, 8], letter(stops), { size: 18, name: 'amber' }),
    };
  });
  scene.key(
    [320, 0, 60],
    [
      ['', it`T: la macchina termina`],
      ['', it`C: continua per sempre`],
      ['blue', it`Diagonale`],
      ['amber', it`Macchina D`],
    ],
  );
  const steps = [
    it`A ciascuna riga corrisponde una macchina, a ciascuna colonna la descrizione di una macchina da usare come ingresso. Si supponga di poter stabilire per ogni casella se il calcolo termina (T) o prosegue indefinitamente (C).`,
    it`Le cinque caselle in blu appartengono alla diagonale, dove gli indici di riga e di colonna coincidono. Ciascuna riporta quindi il comportamento di una macchina quando riceve la propria descrizione.`,
    it`Ricevuta la descrizione di una macchina, D consulterebbe la casella corrispondente sulla diagonale e proseguirebbe indefinitamente se vi leggesse T, mentre si arresterebbe se vi leggesse C.`,
    it`La riga di D differisce da quella di M1 nella prima colonna e da quella di M2 nella seconda. La stessa costruzione vale per ogni riga della tabella, anche oltre le cinque qui rappresentate.`,
    it`Se esistesse il procedimento ipotizzato, anche D figurerebbe nella tabella. Applicata alla propria descrizione, D dovrebbe allora arrestarsi se e soltanto se continuasse indefinitamente.`,
  ];
  function show(k, t) {
    tiles.forEach((line, i) =>
      line.forEach((tile, j) =>
        tile.colour(i === j && k > 0 && (k > 1 || during(t, i / size, 1) > 0) ? 'blue' : ''),
      ),
    );
    const shown = k < 2 ? 0 : k === 2 ? t : 1;
    name.fade(shown);
    row.forEach(({ box, text }, j) => {
      const own = during(shown, j / size, (j + 1) / size);
      for (const part of [box, text]) part.shift([0, -(1 - own) * (y - 36 - CELL * j), 0]).fade(own ? 1 : 0);
      box.colour(k === 4 ? 'red' : 'amber');
    });
  }
  return { scene, steps, show };
}
