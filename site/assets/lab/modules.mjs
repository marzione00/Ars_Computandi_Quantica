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
    title: it`I fondamenti classici`,
    use: it`Macchine, linguaggi, complessità, informazione.`,
    about: it`La teoria classica del calcolo da cui muove quella quantistica: la macchina di Turing e i suoi limiti, i circuiti e il costo dell’irreversibilità, le classi di complessità, l’entropia e il segreto.`,
    pdf: null,
  },
  {
    id: 'fisica',
    number: null,
    letter: 'O',
    symbol: 'moto',
    name: it`Origini`,
    title: it`Dalla meccanica classica alla meccanica quantistica`,
    use: it`Stato, campo, probabilità, quanti, interpretazioni.`,
    about: it`Come la fisica classica è giunta a quella quantistica, dal 1687 al 1985: i problemi, gli esperimenti e le ipotesi di ogni passaggio, e le questioni epistemologiche che esso ha posto, alcune delle quali restano aperte.`,
    pdf: null,
  },
  {
    id: 'algebra',
    number: null,
    letter: 'A',
    symbol: 'vettori',
    name: it`Algebra`,
    title: it`L’algebra della teoria quantistica`,
    use: it`Numeri complessi, operatori, prodotto tensoriale, gruppi.`,
    about: it`La matematica del libro, con le dimostrazioni e la storia delle idee: numeri complessi, spazi vettoriali, analisi di Fourier, teorema spettrale, prodotto tensoriale, matrici densità, gruppi e algebra lineare sui bit.`,
    pdf: null,
  },
  {
    id: 'meccanica',
    number: null,
    letter: 'M',
    symbol: 'atomo',
    name: it`Meccanica`,
    title: it`Dalle onde ai livelli di energia`,
    use: it`Equazione di Schrödinger, barriere, livelli, spin.`,
    about: it`Dalle onde classiche ai postulati della meccanica quantistica. Il percorso passa per l’hamiltoniana, l’equazione di Schrödinger, l’indeterminazione, l’effetto tunnel, l’oscillatore e lo spin, fino ai sistemi a due stati che realizzano un qubit.`,
    pdf: null,
  },
  {
    id: '1',
    number: 1,
    symbol: 'fenditure',
    name: it`Fenomeni`,
    title: it`Dai fenomeni al qubit`,
    use: it`Onde, cammini e ambiente.`,
    about: it`L’interferenza fra due cammini, la definizione di qubit, l’effetto dell’ambiente sulle sovrapposizioni e i dispositivi con cui un qubit viene realizzato.`,
    pdf: PDF + 'M01_fondamenti-fisici-e-simulazione.pdf',
  },
  {
    id: '2',
    number: 2,
    symbol: 'matrice',
    name: it`Matematica`,
    title: it`Gli strumenti matematici`,
    use: it`Vettori, matrici, prodotto tensoriale.`,
    about: it`Gli strumenti di algebra lineare necessari al resto del percorso, ciascuno verificato con un programma: vettori, matrici unitarie, autovalori, osservabili e prodotto tensoriale.`,
    pdf: PDF + 'M02_fondamenti-matematici.pdf',
  },
  {
    id: '3',
    number: 3,
    symbol: 'circuito',
    name: it`Circuiti`,
    title: it`Dal qubit al programma`,
    use: it`Circuiti, reversibilità, Deutsch–Jozsa.`,
    about: it`La lettura e la scrittura di un circuito, la reversibilità richiesta a ogni calcolo quantistico e il primo problema risolto con una sola interrogazione.`,
    pdf: PDF + 'M03_circuiti-quantistici-deutsch-jozsa.pdf',
  },
  {
    id: '4',
    number: 4,
    symbol: 'nascosta',
    name: it`Stringhe nascoste`,
    title: it`L’informazione nascosta in una funzione`,
    use: it`Bernstein–Vazirani e Simon.`,
    about: it`La nozione di oracolo e due problemi nei quali una funzione dipende da una stringa ignota: il primo richiede una sola interrogazione, il secondo un sistema di equazioni.`,
    pdf: PDF + 'M04_algoritmi-bernstein-vazirani-simon.pdf',
  },
  {
    id: '5',
    number: 5,
    symbol: 'onda',
    name: it`Fourier e Shor`,
    title: it`Dalla periodicità a Shor`,
    use: it`Trasformata di Fourier, periodo, frazioni continue, RSA.`,
    about: it`Il circuito della trasformata di Fourier, la ricerca di un periodo, le frazioni continue che lo ricavano dalla lettura e la decifrazione di un messaggio RSA, con numeri abbastanza piccoli da seguire ogni passo.`,
    pdf: PDF + 'M05_shor-aritmetica-rsa-fourier.pdf',
  },
  {
    id: '6',
    number: 6,
    symbol: 'ago',
    name: 'Grover',
    title: it`La ricerca quantistica`,
    use: it`Ricerca e amplificazione di ampiezza.`,
    about: it`Una ricerca che impiega un numero di interrogazioni proporzionale alla radice quadrata delle possibilità, la sua interpretazione geometrica, la dimostrazione che il vantaggio è il massimo e l’estensione a un algoritmo qualsiasi.`,
    pdf: PDF + 'M06_grover-amplificazione-ampiezza.pdf',
  },
  {
    id: '7',
    number: 7,
    symbol: 'fotone',
    name: it`Protocolli`,
    title: it`Comunicare e proteggere`,
    use: it`BB84, codifica superdensa, teletrasporto, codici.`,
    about: it`La distribuzione delle chiavi e l’impossibilità di copiare, la codifica superdensa e il teletrasporto, i codici che proteggono un’informazione quantistica dagli errori.`,
    pdf: PDF + 'M07_protocolli-qkd-codifica-errori.pdf',
  },
  {
    id: '8',
    number: 8,
    symbol: 'reticolo',
    name: 'Post-quantum',
    title: it`Resistere a un calcolatore quantistico`,
    use: it`Cifrari esposti, reticoli, equazioni con errori.`,
    about: it`Gli effetti degli algoritmi quantistici sui cifrari in uso, i problemi relativi ai reticoli, sui quali si fondano i nuovi standard, e un bilancio conclusivo sulla tesi di Church–Turing.`,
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
