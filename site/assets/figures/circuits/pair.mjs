// The preparation of a Bell pair followed on the four basis states: H divides the amplitude, the CNOT moves the terms in
// which the control is 1, a measurement keeps one of them.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { bow, along, mix } from '../engine/space.mjs';

const TALL = 130;
const S = Math.SQRT1_2;
const LABELS = ['00', '01', '10', '11'];
// For each moment the amplitudes, and the terms that move on arriving: [from, to].
const MOMENTS = [
  { amplitudes: [1, 0, 0, 0] },
  { amplitudes: [S, 0, S, 0], copies: [[0, 2]] },
  { amplitudes: [S, 0, 0, S], moves: [[2, 3]] },
  { amplitudes: [0, 0, 0, 1] },
];

export function figure() {
  const scene = new Scene(
    it`Ampiezze nella base di calcolo durante la preparazione e la misura di una coppia di Bell`,
  );
  scene.board([430, 190]);
  const corner = i => [40 + 96 * i, 60, 0];
  const columns = LABELS.map((label, i) => {
    const [x, y] = corner(i);
    scene.engrave([x + 25, y + 88, 0], label, { size: 24 });
    return scene.column([x, y, 0], [50, 50]);
  });
  const centre = i => [corner(i)[0] + 25, 85, 0];
  const path = scene.above(() => scene.wire([centre(0), centre(1)], 'beam amber'));
  const packet = scene.packet('amber');
  scene.room([corner(0)[0], 60, TALL], [corner(3)[0] + 25, 60, TALL]);
  const steps = [
    it`Nello stato iniziale |00⟩ la sola ampiezza diversa da zero è quella della prima colonna, di altezza uno.`,
    it`La porta H applicata al primo qubit produce una sovrapposizione di |00⟩ e |10⟩, entrambi con ampiezza 1/√2.`,
    it`La CNOT conserva il termine |00⟩ e trasforma |10⟩ in |11⟩ senza modificare le rispettive ampiezze. Nello stato di Bell così ottenuto una misura nella base di calcolo dà 00 e 11 con uguale probabilità.`,
    it`In questa prova la misura del primo qubit ha dato 1. Poiché a questo esito corrisponde il solo termine |11⟩, la misura del secondo qubit nella stessa base dà anch’essa 1 con certezza.`,
  ];
  function show(k, t) {
    const now = MOMENTS[k];
    const before = MOMENTS[Math.max(0, k - 1)];
    const [travel] = [...(now.copies ?? []), ...(now.moves ?? [])];
    columns.forEach((column, i) => {
      const value = mix(before.amplitudes[i], now.amplitudes[i], t);
      column.grow(value * TALL).colour(value > 0.01 ? (k === 3 && t === 1 ? 'green' : 'blue') : '');
    });
    path.fade(travel ? 1 : 0);
    packet.fade(0);
    if (!travel) return;
    const arc = bow(centre(travel[0]), centre(travel[1]), 0.22);
    path.draw(arc).reveal(t);
    packet.place(along(arc, t), t < 1 ? 1 : 0);
  }
  return { scene, steps, show };
}
