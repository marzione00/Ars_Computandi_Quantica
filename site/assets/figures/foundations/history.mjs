// The history of the ideas of the course as a flight of steps, from the machine of Turing to the new standards.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { mixPoint } from '../engine/space.mjs';

const STAGES = [
  {
    year: 1936,
    colour: 'blue',
    text: it`Con due formulazioni equivalenti della calcolabilità, Church e Turing dimostrano che esistono problemi di decisione per i quali nessun algoritmo dà sempre una risposta corretta.`,
  },
  {
    year: 1948,
    colour: 'blue',
    text: it`Shannon introduce l’entropia di una sorgente e la capacità di un canale per stabilire i limiti della compressione e della trasmissione affidabile dei dati.`,
  },
  {
    year: 1973,
    colour: 'blue',
    text: it`Due anni dopo il lavoro di Cook sulla completezza per NP, Bennett dimostra che ogni calcolo classico si può eseguire in modo reversibile.`,
  },
  {
    year: 1985,
    colour: 'amber',
    text: it`Riprendendo il problema della simulazione dei sistemi fisici posto da Feynman nel 1981, Deutsch formula un modello di calcolatore quantistico universale.`,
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
    text: it`Nel 2024 il NIST pubblica i primi standard post-quantistici. Nello stesso anno un esperimento con un codice di superficie documenta la diminuzione dell’errore logico al crescere della distanza del codice.`,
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
    text: it`Nella meccanica di Newton le equazioni del moto determinano l’evoluzione di un sistema di corpi una volta note le forze e assegnate le posizioni e le velocità iniziali.`,
  },
  {
    year: 1865,
    colour: 'teal',
    text: it`Dalle equazioni del campo Maxwell ricava per le onde elettromagnetiche una velocità di propagazione vicina a quella misurata per la luce. Su questa concordanza si fonda la sua ipotesi sulla natura elettromagnetica della luce.`,
  },
  {
    year: 1900,
    colour: 'amber',
    text: it`Per ricavare la legge dello spettro del corpo nero, Planck conta i modi in cui si possono distribuire elementi di energia fra i risonatori. Il significato fisico di questa suddivisione rimane controverso.`,
  },
  {
    year: 1913,
    colour: 'amber',
    text: it`Nel modello di Bohr il passaggio fra due stati stazionari comporta l’emissione o l’assorbimento di radiazione di frequenza proporzionale alla differenza di energia fra i due stati.`,
  },
  {
    year: 1925,
    colour: 'blue',
    text: it`Nel 1925 Heisenberg, Born e Jordan elaborano la meccanica delle matrici. L’anno successivo Schrödinger formula la meccanica ondulatoria.`,
  },
  {
    year: 1927,
    colour: 'blue',
    text: it`Nel 1927 Heisenberg enuncia le relazioni di indeterminazione e Bohr presenta il principio di complementarità. Al convegno Solvay di Bruxelles rimangono aperte le questioni interpretative.`,
  },
  {
    year: 1964,
    colour: 'blue',
    text: it`Bell ricava un limite alle correlazioni previste dalle teorie locali a variabili nascoste. Nei casi in cui la meccanica quantistica prevede correlazioni superiori a quel limite, una misura permette di distinguere le due previsioni.`,
  },
  {
    year: 1985,
    colour: 'green',
    text: it`Deutsch estende il concetto di macchina universale alla simulazione di sistemi che obbediscono alle leggi della meccanica quantistica.`,
  },
];
export const passage = () =>
  flight(it`Otto tappe del passaggio dalla fisica classica al calcolo quantistico`, PASSAGE);
