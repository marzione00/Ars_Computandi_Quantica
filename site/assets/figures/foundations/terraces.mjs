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
    it`Nella gerarchia di Chomsky ogni ripiano comprende tutti i linguaggi dei ripiani superiori e ne contiene altri che i modelli precedenti non riconoscono.`,
    [
      {
        name: it`Regolari`,
        plate: it`Automa finito`,
        text: it`Un automa finito conserva nello stato corrente tutta l’informazione sul prefisso letto che gli occorre per riconoscere un linguaggio regolare.`,
      },
      {
        name: it`Liberi dal contesto`,
        plate: it`Automa a pila`,
        text: it`Gli automi a pila non deterministici riconoscono i linguaggi liberi dal contesto. Nel caso delle parentesi bilanciate, la pila conserva le parentesi aperte in attesa di chiusura.`,
      },
      {
        name: it`Dipendenti dal contesto`,
        plate: it`Nastro limitato`,
        text: it`Per riconoscere i linguaggi dipendenti dal contesto basta una macchina di Turing non deterministica che disponga di un nastro di lunghezza proporzionale a quella dell’ingresso.`,
      },
      {
        name: it`Ricorsivamente enumerabili`,
        plate: it`Macchina di Turing`,
        text: it`Una macchina di Turing riconosce un linguaggio ricorsivamente enumerabile se accetta tutte e sole le parole che vi appartengono. Su una parola estranea al linguaggio il calcolo può proseguire indefinitamente.`,
      },
    ],
  );

export const classes = () =>
  terraces(
    it`Le classi di complessità P, NP, PSPACE ed EXP`,
    it`Ogni ripiano contiene la classe che lo sovrasta. Poiché P è strettamente contenuta in EXP, almeno una delle tre inclusioni è propria, anche se non si sa quale.`,
    [
      {
        name: 'P',
        plate: it`Tempo polinomiale`,
        text: it`Appartengono a P i problemi di decisione risolubili in tempo polinomiale, come stabilire se in un grafo esista un cammino fra due vertici assegnati.`,
      },
      {
        name: 'NP',
        plate: it`Soluzioni verificabili`,
        text: it`Per un problema in NP ogni risposta affermativa ammette un certificato verificabile in tempo polinomiale. Per la soddisfacibilità basta esibire un’assegnazione che renda vera la formula.`,
      },
      {
        name: 'PSPACE',
        plate: it`Memoria polinomiale`,
        text: it`Un algoritmo che decide un problema in spazio polinomiale può riutilizzare più volte le stesse celle di memoria. Il tempo impiegato può quindi superare un limite polinomiale.`,
      },
      {
        name: 'EXP',
        plate: it`Tempo esponenziale`,
        text: it`Una macchina deterministica che usa spazio polinomiale ha al più un numero esponenziale di configurazioni. Se termina, non ne ripete alcuna, da cui segue l’inclusione di PSPACE in EXP.`,
      },
    ],
  );

export const quantum = () =>
  terraces(
    it`Le classi P, BPP, BQP e PSPACE`,
    it`Le inclusioni fra P, BPP, BQP e PSPACE si leggono dall’alto verso il basso. Per ciascuna coppia di classi consecutive resta aperta la possibilità che le due classi coincidano.`,
    [
      {
        name: 'P',
        plate: it`Deterministico`,
        text: it`Per i problemi di P una macchina deterministica decide la risposta in un tempo limitato da un polinomio nella lunghezza dell’ingresso.`,
      },
      {
        name: 'BPP',
        plate: it`Probabilistico`,
        text: it`Una macchina probabilistica decide un problema di BPP in tempo polinomiale con probabilità di errore al più 1/3 su ciascun ingresso. Ogni algoritmo deterministico di P soddisfa questo vincolo.`,
      },
      {
        name: 'BQP',
        plate: it`Quantistico`,
        text: it`In BQP il calcolo quantistico soddisfa gli stessi limiti di tempo e di errore. Poiché può simulare anche le scelte casuali di una macchina probabilistica, BQP comprende BPP.`,
      },
      {
        name: 'PSPACE',
        plate: it`Memoria polinomiale`,
        text: it`Per simulare un circuito quantistico si possono sommare i contributi dei cammini riutilizzando la memoria a ogni passo. Lo spazio richiesto resta polinomiale anche quando il numero dei cammini è esponenziale.`,
      },
    ],
  );
