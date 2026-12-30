// Dense coding and teleportation: two distant places that share a Bell pair. The same places, and the same objects, in
// the two protocols; what travels in one is what is delivered by the other.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { bow, along, mix } from '../engine/space.mjs';

const [ALICE, BOB] = [110, 510];
const Y = 120;

/** Two platforms with a name, and the pair of qubits produced between them. */
function places(label) {
  const scene = new Scene(label);
  scene.board([620, 240]);
  scene.wire([
    [ALICE, Y, 0],
    [BOB, Y, 0],
  ]);
  for (const [x, name, colour] of [
    [ALICE, 'Alice', 'blue'],
    [BOB, 'Bob', 'amber'],
  ]) {
    scene.box([x - 70, Y - 80, 0], [140, 160, 10]);
    scene.engrave([x, Y + 68, 10], name, { size: 24, name: colour });
  }
  const bond = scene.above(() =>
    scene.wire(
      [
        [ALICE, Y, 20],
        [BOB, Y, 20],
      ],
      'beam teal',
    ),
  );
  scene.room([310, Y - 40, 110]);
  return { scene, bond };
}
/** The bond between two points, as an arc above the ground. */
const arch = ([x0, y0], [x1, y1], height = 70) =>
  Array.from({ length: 33 }, (_, i) => {
    const t = i / 32;
    return [mix(x0, x1, t), mix(y0, y1, t), 24 + 4 * height * t * (1 - t)];
  });
const HOME = { a: [ALICE + 30, Y - 20], b: [BOB - 20, Y - 20] };
const MIDDLE = [310, Y - 20];
const between = (from, to, t) => [mix(from[0], to[0], t), mix(from[1], to[1], t)];

export function dense() {
  const { scene, bond } = places(
    it`Trasmissione di due bit mediante codifica superdensa con una coppia di Bell condivisa`,
  );
  const gate = scene.box([ALICE - 60, Y - 50, 10], [50, 50, 24], 'teal');
  const name = scene.engrave([ALICE - 35, Y - 18, 34], 'ZX', { size: 24, name: 'bright' });
  const [a, b] = [scene.packet('blue').write('a'), scene.packet('amber').write('b')];
  const result = scene.plate([BOB, Y - 60, 30], [50, -80], it`Messaggio 11`, 'green');
  const steps = [
    it`Prima che Alice scelga il messaggio, la sorgente distribuisce una coppia di Bell fra Alice e Bob. Ad Alice spetta il qubit a e a Bob il qubit b.`,
    it`Alice codifica i due bit scegliendo fra quattro operazioni sul qubit a. Al messaggio 11 corrisponde il prodotto ZX, in cui si applica prima X e poi Z.`,
    it`Poiché Bob possiede già il qubit b, per comunicargli i due bit del messaggio Alice invia soltanto il qubit a.`,
    it`Ricevuto il qubit di Alice, Bob misura la coppia nella base di Bell. La misura distingue i quattro stati ortogonali e in questa prova identifica il messaggio 11.`,
  ];
  function show(k, t) {
    const place = {
      a: k === 0 ? between(MIDDLE, HOME.a, t) : k === 2 ? between(HOME.a, [BOB - 50, Y + 10], t) : null,
      b: k === 0 ? between(MIDDLE, HOME.b, t) : HOME.b,
    };
    if (k === 1) place.a = between(HOME.a, [ALICE - 35, Y - 25], Math.sin(Math.PI * t));
    if (k === 3) place.a = [BOB - 50, Y + 10];
    const lift = k === 1 ? 24 * Math.sin(Math.PI * t) : 0;
    a.place([...place.a, 10 + lift]);
    b.place([...place.b, 10]);
    bond.draw(arch(place.a, place.b)).fade(k === 3 ? 1 - t : 0.8);
    gate.fade(k >= 1 ? 1 : 0.2);
    name.fade(k >= 1 ? 1 : 0);
    result.fade(k === 3 ? t : 0);
  }
  return { scene, steps, show };
}

export function teleport() {
  const { scene, bond } = places(
    it`Teletrasporto dello stato di un qubit mediante una coppia di Bell condivisa e due bit classici`,
  );
  const start = [ALICE - 35, Y - 20];
  const [a, b] = [scene.packet('amber').write('a'), scene.packet('amber').write('b')];
  const m = scene.packet('blue').write('m: ψ');
  const bits = scene.packet('green').write('10');
  const measured = scene.above(() =>
    scene.wire(
      [
        [...start, 20],
        [...HOME.a, 20],
      ],
      'beam green',
    ),
  );
  const steps = [
    it`Alice dispone del qubit m nello stato incognito ψ e del qubit a, che forma una coppia di Bell con il qubit b di Bob.`,
    it`Alice misura congiuntamente m e a nella base di Bell. Ciascuno dei quattro esiti ha probabilità 1/4 e il qubit m dopo la misura non conserva più lo stato iniziale ψ.`,
    it`Se Alice ottiene 10, lo stato del qubit b condizionato a questo esito è Zψ. Prima di conoscere l’esito, Bob attribuisce a b lo stato massimamente misto, indipendentemente da ψ.`,
    it`Alice comunica a Bob l’esito 10 attraverso il canale classico. I due bit ricevuti indicano a Bob quale operazione applicare al qubit b.`,
    it`Bob applica Z al qubit b, che si trova nello stato Zψ. Poiché Z² è l’identità, si ottiene ψ, lo stato iniziale del qubit m.`,
  ];
  function show(k, t) {
    const apart = k === 0 ? t : 1;
    const placeA = between(MIDDLE, HOME.a, apart);
    const placeB = between(MIDDLE, HOME.b, apart);
    const done = k > 1 || (k === 1 && t === 1);
    m.colour(done ? '' : 'blue')
      .write(done ? 'm' : 'm: ψ')
      .place([...start, 10], done ? 0.45 : 1);
    a.colour(done ? '' : 'amber').place([...placeA, 10], done ? 0.45 : 1);
    bond.draw(arch(placeA, placeB)).fade(k === 0 ? 0.8 : k === 1 ? 0.8 * (1 - t) : 0);
    measured.reveal(k === 1 ? t : 1).fade(k === 1 ? 1 : 0);
    const state = k < 2 ? 'b' : k === 4 && t === 1 ? 'b: ψ' : 'b: Zψ';
    b.colour(k === 4 && t === 1 ? 'blue' : 'amber')
      .write(state)
      .place([...placeB, 10]);
    const road = bow([ALICE, Y + 30, 12], [BOB, Y + 30], -0.12);
    bits.place(along(road, k === 3 ? t : k > 3 ? 1 : 0), k === 3 ? 1 : k === 4 ? 1 - t : 0);
  }
  return { scene, steps, show };
}
