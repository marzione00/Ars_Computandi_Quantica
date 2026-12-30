// The nine modules and the three introductory parts, which have a name and no number. Module 0 recalls the classical
// foundations; the part on the origins tells the passage from classical to quantum mechanics; Algebra and Meccanica
// expose the theory; the modules from 1 to 7 follow the slides of the course; the last one introduces post-quantum
// cryptography.
// The id is in the addresses and in the name of the folder: content/it/lessons/<id>/.
import { it } from '../common/i18n.mjs';

const SITE = 'https://marzione00.github.io/Personal_web_page/';
export const COURSE = SITE + 'corso-quantum-post-quantum-computing-2026-2027.html';
export const QUANTUM_LAB = 'https://marzione00.github.io/QuantumLab_Public/';
const PDF = SITE + 'media/docs/quantum-2026-2027/UniMI_Quantum_PostQuantum_2026-2027_';

export const MODULES = [
  {
    id: '0',
    number: 0,
    symbol: 'nastro',
    name: it`Fondamenti`,
    title: it`Teoria classica della computazione`,
    use: it`Macchine, linguaggi, complessità, informazione.`,
    about: it`Una macchina di Turing decide un problema se, per ogni ingresso, termina il calcolo con la risposta corretta. Per valutare il costo di un algoritmo si studia come varino il tempo di esecuzione e la memoria richiesta al crescere della lunghezza dell’ingresso. Le lezioni sull’informazione trattano la misura proposta da Shannon e il costo fisico della cancellazione di un bit.`,
    pdf: null,
  },
  {
    id: 'fisica',
    number: null,
    letter: 'O',
    symbol: 'moto',
    name: it`Origini`,
    title: it`Origini della meccanica quantistica`,
    use: it`Stato, campo, probabilità, quanti, interpretazioni.`,
    about: it`Per descrivere lo spettro della radiazione in equilibrio termico, Planck introdusse nel calcolo gli elementi di energia. Gli scritti dei fisici dell’epoca permettono di seguire il dibattito sulla natura della luce e, più tardi, sull’interpretazione della meccanica quantistica.`,
    pdf: null,
  },
  {
    id: 'algebra',
    number: null,
    letter: 'A',
    symbol: 'vettori',
    name: it`Algebra`,
    title: it`Algebra lineare e teoria dei gruppi`,
    use: it`Numeri complessi, operatori, prodotto tensoriale, gruppi.`,
    about: it`La decomposizione spettrale di un operatore autoaggiunto associa a ciascun autovalore un sottospazio. Nella descrizione di una misura proiettiva, la proiezione dello stato su quel sottospazio permette di calcolare la probabilità dell’esito corrispondente. Per i sistemi composti da due parti, la decomposizione di Schmidt consente di stabilire se uno stato puro sia un prodotto o presenti entanglement.`,
    pdf: null,
  },
  {
    id: 'meccanica',
    number: null,
    letter: 'M',
    symbol: 'atomo',
    name: it`Meccanica`,
    title: it`Dinamica e quantizzazione dei sistemi fisici`,
    use: it`Equazione di Schrödinger, barriere, livelli, spin.`,
    about: it`Le condizioni imposte agli estremi di una corda ne selezionano i modi di vibrazione. Un problema analogo si presenta nello studio degli stati legati in una buca di potenziale, dove le condizioni al contorno dell’equazione di Schrödinger determinano i livelli di energia. Lo spin dell’elettrone offre un esempio di sistema a due livelli con cui si può rappresentare un qubit.`,
    pdf: null,
  },
  {
    id: '1',
    number: 1,
    symbol: 'fenditure',
    name: it`Fenomeni`,
    title: it`Il qubit e i fenomeni di interferenza`,
    use: it`Onde, cammini e ambiente.`,
    about: it`Alle uscite di un interferometro si sommano le ampiezze associate ai due cammini. Al variare della fase relativa cambiano le probabilità di rivelazione. Il contrasto diminuisce quando l’interazione con l’ambiente rende distinguibili i cammini.`,
    pdf: PDF + 'M01_fondamenti-fisici-e-simulazione.pdf',
  },
  {
    id: '2',
    number: 2,
    symbol: 'matrice',
    name: it`Matematica`,
    title: it`Stati, operatori e misure`,
    use: it`Vettori, matrici, prodotto tensoriale.`,
    about: it`Per calcolare lo stato finale di un registro si applicano al vettore iniziale le matrici delle porte nell’ordine in cui agiscono sui qubit. Dai quadrati dei moduli delle ampiezze si ricavano le probabilità degli esiti nella base di calcolo, da confrontare con le frequenze osservate nelle misure simulate.`,
    pdf: PDF + 'M02_fondamenti-matematici.pdf',
  },
  {
    id: '3',
    number: 3,
    symbol: 'circuito',
    name: it`Circuiti`,
    title: it`Circuiti quantistici e calcolo reversibile`,
    use: it`Circuiti, reversibilità, Deutsch–Jozsa.`,
    about: it`Un circuito reversibile permette di calcolare i valori di una funzione su una sovrapposizione di ingressi. Negli algoritmi di Deutsch e di Deutsch–Jozsa, se si sa che la funzione è costante oppure bilanciata, basta una sola interrogazione per stabilire quale dei due casi si presenti.`,
    pdf: PDF + 'M03_circuiti-quantistici-deutsch-jozsa.pdf',
  },
  {
    id: '4',
    number: 4,
    symbol: 'nascosta',
    name: it`Stringhe nascoste`,
    title: it`Complessità degli algoritmi a oracolo`,
    use: it`Bernstein–Vazirani e Simon.`,
    about: it`Nel problema di Bernstein–Vazirani ogni interrogazione classica può fornire un bit della stringa cercata, mentre all’algoritmo quantistico basta una sola interrogazione per determinarla per intero. Il problema di Simon offre un secondo esempio in cui si confrontano i costi dei due modelli al crescere della lunghezza dell’ingresso.`,
    pdf: PDF + 'M04_algoritmi-bernstein-vazirani-simon.pdf',
  },
  {
    id: '5',
    number: 5,
    symbol: 'onda',
    name: it`Fourier e Shor`,
    title: it`Trasformata di Fourier e algoritmo di Shor`,
    use: it`Trasformata di Fourier, periodo, frazioni continue, RSA.`,
    about: it`Lo studio della trasformata di Fourier quantistica e delle frazioni continue introduce gli strumenti matematici impiegati nell’algoritmo di Shor. Gli esempi numerici riguardano il caso di RSA.`,
    pdf: PDF + 'M05_shor-aritmetica-rsa-fourier.pdf',
  },
  {
    id: '6',
    number: 6,
    symbol: 'ago',
    name: 'Grover',
    title: it`La ricerca quantistica`,
    use: it`Ricerca e amplificazione di ampiezza.`,
    about: it`Nell’algoritmo di Grover il vettore di stato descrive una rotazione in un piano. Poiché a ogni iterazione l’angolo aumenta di una quantità costante, si può calcolare dopo quante iterazioni convenga misurare il registro. La generalizzazione di questo procedimento permette di aumentare la probabilità di successo di altri algoritmi.`,
    pdf: PDF + 'M06_grover-amplificazione-ampiezza.pdf',
  },
  {
    id: '7',
    number: 7,
    symbol: 'fotone',
    name: it`Protocolli`,
    title: it`Comunicazione quantistica e correzione degli errori`,
    use: it`BB84, codifica superdensa, teletrasporto, codici.`,
    about: it`Nel teletrasporto quantistico il destinatario ricava dai due bit ricevuti dal mittente quale correzione applicare al proprio qubit. Nei codici quantistici la scelta della correzione dipende dagli esiti di un insieme di misure di controllo. Questi esiti costituiscono la sindrome e non rivelano lo stato codificato.`,
    pdf: PDF + 'M07_protocolli-qkd-codifica-errori.pdf',
  },
  {
    id: '8',
    number: 8,
    symbol: 'reticolo',
    name: 'Post-quantum',
    title: it`Crittografia post-quantistica`,
    use: it`Cifrari esposti, reticoli, equazioni con errori.`,
    about: it`La transizione agli standard post-quantistici pone esigenze diverse per lo scambio delle chiavi e per la firma digitale. Alle lezioni sulle costruzioni basate sui reticoli segue un confronto fra il calcolo quantistico e la sua simulazione su un calcolatore classico, da cui prende avvio la discussione conclusiva della tesi di Church–Turing.`,
    pdf: null,
  },
];

/** The three sections of the menu, each with the ids of its parts. */
export const SECTIONS = [
  { name: it`Premesse`, ids: ['0', 'fisica'] },
  { name: it`Teoria`, ids: ['algebra', 'meccanica'] },
  { name: it`Calcolo quantistico`, ids: ['1', '2', '3', '4', '5', '6', '7', '8'] },
];

/** How a part of the book is called: by its number, or by its name when it has none. */
export const called = ({ number, name }) => (number === null ? name : it`Modulo ${number}`);
/** What stands for it in the number of a lesson: 3.2, or O.2 for the part on the origins. */
export const mark = ({ number, letter }) => number ?? letter;
