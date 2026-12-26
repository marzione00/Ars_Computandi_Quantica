// Families contained one in the other, drawn as terraces: the widest is the lowest. Three figures use them: the
// hierarchy of the languages, the classes of complexity, the classical and the quantum classes.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';

const STEP = 38; // width of the border that a terrace leaves in sight
const HEIGHT = 30;

/** list: from the innermost family to the widest, each with its name, a word for the plate and a sentence. */
function terraces(label, intro, list) {
  const scene = new Scene(label);
  const n = list.length;
  const wide = 150 + 2 * STEP * (n - 1);
  scene.board([wide + 80, wide + 80]);
  const blocks = [...list].reverse().map(({ name, plate }, k) => {
    const side = wide - 2 * STEP * k;
    const corner = [40 + STEP * k, 40 + STEP * k, HEIGHT * k];
    const block = scene.box(corner, [side, side, HEIGHT]);
    scene.engrave([corner[0] + side / 2, corner[1] + side, corner[2] + 9], name, { side: 'left', size: 18 });
    scene.plate([corner[0] + side, corner[1] + 12, corner[2] + HEIGHT / 2], [62, -34 - 14 * k], plate);
    return block;
  });
  blocks.reverse();
  const steps = [intro, ...list.map(({ text }) => text)];
  const show = k =>
    blocks.forEach((block, i) => block.colour(i === k - 1 ? 'blue' : k && i < k - 1 ? 'amber' : ''));
  return { scene, steps, show };
}

export const languages = () =>
  terraces(
    it`I quattro livelli della gerarchia di Chomsky`,
    it`Ogni livello contiene quelli superiori: una macchina più potente riconosce tutti i linguaggi delle macchine più semplici.`,
    [
      {
        name: it`Regolari`,
        plate: it`Automa finito`,
        text: it`I linguaggi regolari sono riconosciuti da un automa finito, la cui memoria si riduce allo stato in cui si trova.`,
      },
      {
        name: it`Liberi dal contesto`,
        plate: it`Automa a pila`,
        text: it`Aggiungendo una pila si riconoscono i linguaggi liberi dal contesto, come quello delle parentesi bilanciate.`,
      },
      {
        name: it`Dipendenti dal contesto`,
        plate: it`Nastro limitato`,
        text: it`I linguaggi dipendenti dal contesto richiedono un nastro di lunghezza proporzionale a quella dell’ingresso.`,
      },
      {
        name: it`Ricorsivamente enumerabili`,
        plate: it`Macchina di Turing`,
        text: it`Una macchina di Turing, con un nastro illimitato, riconosce i linguaggi ricorsivamente enumerabili. Oltre questo livello non si conosce alcun procedimento effettivo.`,
      },
    ],
  );

export const classes = () =>
  terraces(
    it`Le classi di complessità P, NP, PSPACE ed EXP`,
    it`Le quattro classi sono contenute l’una nell’altra. È dimostrato che P è diversa da EXP, sicché almeno una delle inclusioni è propria, ma non si sa quale.`,
    [
      {
        name: 'P',
        plate: it`Tempo polinomiale`,
        text: it`P raccoglie i problemi risolubili in tempo polinomiale, come la ricerca di un cammino in un grafo o il test di primalità.`,
      },
      {
        name: 'NP',
        plate: it`Soluzioni verificabili`,
        text: it`In NP una soluzione proposta si verifica in tempo polinomiale: vi appartengono la soddisfacibilità delle formule e la fattorizzazione.`,
      },
      {
        name: 'PSPACE',
        plate: it`Memoria polinomiale`,
        text: it`PSPACE limita la memoria e lascia libero il tempo: comprende la ricerca di una strategia vincente in molti giochi.`,
      },
      {
        name: 'EXP',
        plate: it`Tempo esponenziale`,
        text: it`EXP ammette un tempo esponenziale, sufficiente a esaminare tutte le configurazioni di una memoria polinomiale.`,
      },
    ],
  );

export const quantum = () =>
  terraces(
    it`Le classi P, BPP, BQP e PSPACE`,
    it`Le quattro classi della relazione (1), dalla più ristretta alla più ampia. Di nessuna inclusione si sa dimostrare che sia propria.`,
    [
      { name: 'P', plate: it`Deterministico`, text: it`P: tempo polinomiale, senza ricorso al caso.` },
      {
        name: 'BPP',
        plate: it`Probabilistico`,
        text: it`BPP: la macchina può estrarre bit a caso e sbagliare con probabilità limitata. Si congettura che coincida con P.`,
      },
      {
        name: 'BQP',
        plate: it`Quantistico`,
        text: it`BQP: un calcolatore quantistico simula ogni calcolo probabilistico e, secondo le congetture correnti, risolve problemi che un calcolatore classico non può affrontare.`,
      },
      {
        name: 'PSPACE',
        plate: it`Memoria polinomiale`,
        text: it`PSPACE: le probabilità di un circuito quantistico si calcolano sommando un cammino alla volta, con poca memoria e molto tempo.`,
      },
    ],
  );
