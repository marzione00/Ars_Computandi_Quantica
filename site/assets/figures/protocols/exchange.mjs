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
  const { scene, bond } = places(it`La codifica superdensa: due bit trasmessi inviando un solo qubit`);
  const gate = scene.box([ALICE - 60, Y - 50, 10], [50, 50, 24], 'teal');
  const name = scene.engrave([ALICE - 35, Y - 18, 34], 'ZX', { size: 24, name: 'bright' });
  const [a, b] = [scene.packet('blue').write('a'), scene.packet('amber').write('b')];
  const result = scene.plate([BOB, Y - 60, 30], [50, -80], it`Messaggio letto: 11`, 'green');
  const steps = [
    it`Una sorgente produce una coppia di Bell e ne invia una metà ad Alice, l’altra a Bob. La coppia non contiene ancora alcun messaggio.`,
    it`Alice codifica due bit applicando al solo qubit a una di quattro operazioni: per il messaggio 11 le porte X e Z.`,
    it`Alice invia a Bob il proprio qubit. È l’unico oggetto che viene trasmesso dopo la scelta del messaggio.`,
    it`Bob misura i due qubit insieme, e distingue con certezza i quattro stati possibili della coppia: ottiene entrambi i bit.`,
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
  const { scene, bond } = places(it`Il teletrasporto: uno stato trasferito con una coppia di Bell e due bit`);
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
    it`Alice possiede il qubit m in uno stato ψ che ignora. Alice e Bob condividono una coppia di Bell, formata dai qubit a e b.`,
    it`Alice misura insieme m e a. La misura ha quattro esiti equiprobabili, distrugge lo stato di m e consuma la coppia.`,
    it`Il qubit di Bob si trova ora nello stato ψ, alterato da un’operazione che dipende dall’esito. Prima di conoscerlo Bob non può ricavarne alcuna informazione.`,
    it`Alice comunica i due bit dell’esito, qui 10, su un canale ordinario.`,
    it`Bob applica la correzione indicata dai due bit, qui la porta Z, e il suo qubit assume lo stato ψ. L’originale non esiste più.`,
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
