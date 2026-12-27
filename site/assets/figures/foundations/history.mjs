// The history of the ideas of the course as a flight of steps, from the machine of Turing to the new standards.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { mixPoint } from '../engine/space.mjs';

const STAGES = [
  {
    year: 1936,
    colour: 'blue',
    text: it`Church e Turing definiscono la calcolabilità e dimostrano che esistono problemi privi di soluzione algoritmica.`,
  },
  {
    year: 1948,
    colour: 'blue',
    text: it`Shannon misura l’informazione e ne stabilisce i limiti di compressione e di trasmissione.`,
  },
  {
    year: 1973,
    colour: 'blue',
    text: it`Bennett dimostra che ogni calcolo si può rendere reversibile; pochi anni prima Cook aveva individuato i problemi NP-completi.`,
  },
  {
    year: 1985,
    colour: 'amber',
    text: it`Deutsch definisce il calcolatore quantistico universale, quattro anni dopo l’osservazione di Feynman sulla simulazione dei sistemi fisici.`,
  },
  {
    year: 1994,
    colour: 'amber',
    text: it`Shor fattorizza gli interi in tempo polinomiale; nel biennio seguente si aggiungono i codici di correzione e l’algoritmo di Grover.`,
  },
  {
    year: 2005,
    colour: 'teal',
    text: it`Regev fonda un cifrario sulle equazioni con errori, per le quali non si conosce un attacco quantistico efficiente.`,
  },
  {
    year: 2024,
    colour: 'teal',
    text: it`Il NIST pubblica i primi standard post-quantum, e un codice di superficie mostra errori logici che diminuiscono al crescere delle dimensioni.`,
  },
];
const [RUN, RISE, DEPTH] = [74, 20, 110];

/** A flight of steps, one for each stage: { year, colour, text }. */
function flight(label, STAGES) {
  const scene = new Scene(label);
  const width = RUN * STAGES.length;
  scene.board([DEPTH + 40, width + 40]);
  // The highest step is the farthest: the flight goes up towards the right of the drawing.
  const y = i => 20 + RUN * (STAGES.length - 1 - i);
  const stairs = STAGES.map((_, i) => i)
    .toReversed()
    .map(i => {
      const h = RISE * (i + 1);
      const box = scene.box([20, y(i), 0], [DEPTH, RUN, h]);
      scene.engrave([62, y(i) + RUN / 2 + 8, h], String(STAGES[i].year), { size: 26, name: 'bright' });
      return { i, box };
    });
  const packet = scene.packet('blue');
  const place = i => [110, y(i) + RUN / 2, RISE * (i + 1)];
  scene.room([...place(STAGES.length - 1).slice(0, 2), RISE * STAGES.length + 60]);
  const steps = STAGES.map(({ text }) => text);
  function show(k, t) {
    for (const { i, box } of stairs) box.colour(i < k || (i === k && t > 0.5) ? STAGES[i].colour : '');
    packet.colour(STAGES[k].colour).place(mixPoint(place(Math.max(0, k - 1)), place(k), t));
  }
  return { scene, steps, show };
}
export const figure = () => flight(it`Sette tappe della storia del calcolo, dal 1936 al 2024`, STAGES);

const PASSAGE = [
  {
    year: 1687,
    colour: 'teal',
    text: it`Newton formula le leggi del moto: lo stato presente di un sistema ne determina il futuro.`,
  },
  {
    year: 1865,
    colour: 'teal',
    text: it`Maxwell descrive la luce come un campo, un ente esteso nello spazio e retto da equazioni proprie.`,
  },
  {
    year: 1900,
    colour: 'amber',
    text: it`Planck deduce lo spettro del corpo nero contando elementi finiti di energia, e lascia aperto il loro significato.`,
  },
  {
    year: 1913,
    colour: 'amber',
    text: it`Bohr attribuisce all’atomo stati stazionari, e fra l’uno e l’altro passaggi privi di descrizione.`,
  },
  {
    year: 1925,
    colour: 'blue',
    text: it`Heisenberg, Born e Jordan costruiscono la meccanica delle matrici; pochi mesi dopo Schrödinger scrive l’equazione delle onde.`,
  },
  {
    year: 1927,
    colour: 'blue',
    text: it`Heisenberg formula le relazioni di indeterminazione, Bohr la complementarità; a Bruxelles l’interpretazione resta controversa.`,
  },
  {
    year: 1964,
    colour: 'blue',
    text: it`Bell trasforma una discussione sulla realtà e sulla località in una disuguaglianza che si può sottoporre a esperimento.`,
  },
  {
    year: 1985,
    colour: 'green',
    text: it`Deutsch definisce il calcolatore quantistico universale, fondato sulle stesse proprietà che erano apparse come limiti della teoria.`,
  },
];
export const passage = () =>
  flight(it`Otto tappe del passaggio dalla fisica classica al calcolo quantistico`, PASSAGE);
