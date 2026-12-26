// Eight transmissions of BB84: the bits and the bases of Alice, those of Bob, and the comparison of the bases that
// leaves the common key. In the last moments somebody measures the qubits on the way.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { during } from '../engine/space.mjs';

const CELL = 46;
const ALICE = { bits: [1, 0, 1, 1, 0, 0, 1, 0], bases: '1HH1H1H1' };
const BOB = { bases: '1H1HH1HH', noise: [0, 0, 0, 1, 0, 0, 0, 1] };
const EVE = { bases: 'H1HH1111', noise: [0, 0, 1, 0, 1, 0, 0, 1] };
/** A measurement: the same bit in the same basis, a random one in the other. */
const read = (bit, basis, with_, chance) => (basis === with_ ? bit : chance);
/** What Bob reads: without anybody in between, or after the measurements of Eve. */
export function received(listened) {
  return ALICE.bits.map((bit, i) => {
    if (!listened) return read(bit, ALICE.bases[i], BOB.bases[i], BOB.noise[i]);
    const taken = read(bit, ALICE.bases[i], EVE.bases[i], EVE.noise[i]);
    return read(taken, EVE.bases[i], BOB.bases[i], BOB.noise[i]);
  });
}
export const kept = ALICE.bits.map((_, i) => i).filter(i => ALICE.bases[i] === BOB.bases[i]);

export function figure() {
  const scene = new Scene(it`Otto trasmissioni del protocollo BB84, dai bit di Alice alla chiave comune`);
  scene.board([170 + CELL * 8, 300]);
  const row = (name, y, colour) => {
    scene.engrave([70, y + 26, 0], name, { size: 16, name: colour });
    return ALICE.bits.map((_, i) => {
      const x = 148 + CELL * i;
      return {
        box: scene.box([x, y, 0], [CELL - 6, CELL - 8, 10]),
        text: scene.engrave([x + 20, y + 27, 10], '', { size: 21, name: 'bright' }),
      };
    });
  };
  const rows = {
    bits: row(it`Bit di Alice`, 20, 'gold'),
    sent: row(it`Base di Alice`, 64, 'gold'),
    used: row(it`Base di Bob`, 190, 'cyan'),
    seen: row(it`Bit di Bob`, 234, 'cyan'),
  };
  const packets = ALICE.bits.map(() => scene.packet('gold'));
  const spy = [
    scene.box([140, 130, 0], [CELL * 8 + 8, 28, 26], 'glass'),
    scene.engrave([70, 150, 0], 'Eve', { size: 18, name: 'red' }),
  ];
  scene.room([148, 20, 60]);
  const put = ({ box, text }, value, colour, strength) => {
    box.colour(colour).fade(strength);
    text.write(String(value)).fade(strength);
  };
  const clean = received(false);
  const heard = received(true);
  const wrong = kept.filter(i => heard[i] !== ALICE.bits[i]);
  const steps = [
    it`Alice estrae a caso otto bit e otto basi, e prepara un qubit per ciascuna coppia.`,
    it`I qubit raggiungono Bob, che li misura in basi scelte anch’esse a caso. Dove le basi sono diverse l’esito è casuale.`,
    it`Alice e Bob annunciano le basi e scartano le trasmissioni in cui sono diverse. I ${kept.length} bit rimasti coincidono e formano la chiave.`,
    it`Nella seconda esecuzione Eve misura i qubit durante il tragitto e ne invia di nuovi, senza conoscere le basi.`,
    it`Le basi annunciate sono le stesse, ma ${wrong.length} dei ${kept.length} bit conservati sono ora errati, qui indicati in rosso. In media lo è un bit su quattro, e il confronto di un campione rivela l’intercettazione.`,
  ];
  function show(k, t) {
    const listened = k >= 3;
    const flying = k === 1 || k === 3;
    const arrived = k === 0 ? 0 : flying ? during(t, 0.7, 1) : 1;
    const sifted = k === 2 || k === 4 ? t : 0;
    const values = listened ? heard : clean;
    ALICE.bits.forEach((bit, i) => {
      const drop = k === 0 ? during(t, i / 14, (i + 6) / 14) : 1;
      const same = kept.includes(i);
      const pale = same ? 1 : 1 - 0.75 * sifted;
      const bad = listened && same && values[i] !== bit && sifted === 1;
      put(rows.bits[i], bit, bit ? 'gold' : '', drop * pale);
      put(rows.sent[i], ALICE.bases[i], 'violet', drop * pale);
      put(rows.used[i], BOB.bases[i], 'violet', arrived * pale);
      put(rows.seen[i], values[i], bad ? 'red' : values[i] ? 'cyan' : '', arrived * pale);
      const y = 88 + 110 * during(t, 0, 0.7);
      packets[i].colour(listened && y > 150 ? 'red' : 'gold');
      packets[i].place([148 + CELL * i + 20, y, 14], flying && t < 0.75 ? 1 : 0);
    });
    for (const part of spy) part.fade(listened ? 1 : 0);
  }
  return { scene, steps, show };
}
