// The history of the ideas of the course as a flight of steps, from the machine of Turing to the new standards.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { mixPoint } from '../engine/space.mjs';

const STAGES = [
  {
    year: 1936,
    colour: 'gold',
    text: it`Church e Turing definiscono la calcolabilità e dimostrano che esistono problemi privi di soluzione algoritmica.`,
  },
  {
    year: 1948,
    colour: 'gold',
    text: it`Shannon misura l’informazione e ne stabilisce i limiti di compressione e di trasmissione.`,
  },
  {
    year: 1973,
    colour: 'gold',
    text: it`Bennett dimostra che ogni calcolo si può rendere reversibile; pochi anni prima Cook aveva individuato i problemi NP-completi.`,
  },
  {
    year: 1985,
    colour: 'cyan',
    text: it`Deutsch definisce il calcolatore quantistico universale, tre anni dopo l’osservazione di Feynman sulla simulazione dei sistemi fisici.`,
  },
  {
    year: 1994,
    colour: 'cyan',
    text: it`Shor fattorizza gli interi in tempo polinomiale; nel biennio seguente si aggiungono i codici di correzione e l’algoritmo di Grover.`,
  },
  {
    year: 2005,
    colour: 'violet',
    text: it`Regev fonda un cifrario sulle equazioni con errori, per le quali non si conosce un attacco quantistico efficiente.`,
  },
  {
    year: 2024,
    colour: 'violet',
    text: it`Il NIST pubblica i primi standard post-quantum, e un codice di superficie mostra errori logici che diminuiscono al crescere delle dimensioni.`,
  },
];
const [RUN, RISE, DEPTH] = [74, 20, 110];

export function figure() {
  const scene = new Scene(it`Sette tappe della storia del calcolo, dal 1936 al 2024`);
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
  const packet = scene.packet('gold');
  const place = i => [110, y(i) + RUN / 2, RISE * (i + 1)];
  scene.room([...place(STAGES.length - 1).slice(0, 2), RISE * STAGES.length + 60]);
  const steps = STAGES.map(({ text }) => text);
  function show(k, t) {
    for (const { i, box } of stairs) box.colour(i < k || (i === k && t > 0.5) ? STAGES[i].colour : '');
    packet.colour(STAGES[k].colour).place(mixPoint(place(Math.max(0, k - 1)), place(k), t));
  }
  return { scene, steps, show };
}
