// The scheme of a communication (Shannon, 1948): a bit is repeated three times, the channel changes one copy, the
// decoder decides by majority.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';

const BLOCKS = [
  { x: 30, name: it`Sorgente` },
  { x: 150, name: it`Codificatore` },
  { x: 290, name: it`Canale`, colour: 'teal' },
  { x: 430, name: it`Decodificatore` },
  { x: 550, name: it`Destinazione` },
];
const Y = 90;
const SIZE = 76;
// For each moment: the block where the bits are, and their values.
const MOMENTS = [
  { block: 0, bits: [1] },
  { block: 1, bits: [1, 1, 1] },
  { block: 2, bits: [1, 0, 1] },
  { block: 3, bits: [1, 0, 1] },
  { block: 4, bits: [1] },
];
export const majority = bits => Number(bits.reduce((sum, bit) => sum + bit, 0) * 2 > bits.length);

export function figure() {
  const scene = new Scene(
    it`Trasmissione di un bit con un codice a ripetizione e correzione di un errore per voto di maggioranza`,
  );
  scene.board([660, 230]);
  scene.wire([
    [68, Y + 38, 0],
    [588, Y + 38, 0],
  ]);
  const boxes = BLOCKS.map(({ x, name }, i) => {
    const box = scene.box([x, Y, 0], [SIZE, SIZE, 26]);
    scene.plate([x + 38, Y + (i % 2 ? SIZE : 0), i % 2 ? 0 : 26], [i % 2 ? -46 : 24, i % 2 ? 74 : -96], name);
    return box;
  });
  const noise = scene.wire(
    Array.from({ length: 13 }, (_, i) => [328 + (i % 2 ? 9 : -9), 6 + 7 * i, 26]),
    'beam red',
  );
  const name = scene.plate([328, 20, 26], [70, -60], it`Rumore`, 'red');
  const packets = [0, 1, 2].map(() => scene.packet('blue'));
  scene.room([68, Y, 120]);
  const steps = [
    it`La sorgente emette il bit 1, che il destinatario deve poter riconoscere anche se il canale altera una delle cifre trasmesse.`,
    it`Il codificatore rappresenta il bit 1 con la terna 111, impiegando tre volte il canale per trasmettere un solo bit d’informazione.`,
    it`La seconda cifra passa da 1 a 0 durante la trasmissione. Il decodificatore riceve 101 senza alcuna indicazione sulla posizione dell’errore.`,
    it`Il decodificatore restituisce 1 perché due delle tre cifre di 101 valgono 1. La regola di maggioranza corregge un singolo errore in qualunque posizione, poiché le altre due cifre conservano il valore originario.`,
    it`La destinazione riceve il bit 1 prodotto dalla sorgente. Il rapporto fra bit d’informazione e bit trasmessi, detto tasso del codice, è 1/3.`,
  ];
  function show(k, t) {
    const [now, before] = [MOMENTS[k], MOMENTS[Math.max(0, k - 1)]];
    const x = mix(BLOCKS[before.block].x, BLOCKS[now.block].x, t) + SIZE / 2;
    const bits = t < 0.6 ? before.bits : now.bits;
    packets.forEach((packet, i) => {
      const bit = bits[i];
      const wrong = bits.length === 3 && bit === 0;
      const spread = bits.length === 1 ? 0 : (i - 1) * 34;
      packet.colour(wrong ? 'red' : 'blue').write(bit === undefined ? '' : String(bit));
      packet.place([x, Y + 38 + spread, 28], bit === undefined ? 0 : 1);
    });
    boxes.forEach((box, i) => box.colour(i === now.block && t === 1 ? (BLOCKS[i].colour ?? 'amber') : ''));
    const storm = k === 2 ? 1 : 0;
    noise.reveal(storm ? Math.max(0.05, t) : 1).fade(storm);
    name.fade(storm);
  }
  return { scene, steps, show };
}
