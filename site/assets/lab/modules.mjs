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
    about: it`Il modello di Turing delimita la classe dei problemi decidibili. Lo studio dei circuiti e della complessità consente di valutare il costo del calcolo, mentre la teoria di Shannon quantifica l’informazione trasmessa.`,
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
    about: it`Le controversie sulla natura della luce e sull’equilibrio termico della radiazione chiariscono l’origine dell’ipotesi dei quanti. Le fonti storiche documentano la formazione della teoria e il dibattito sulla sua interpretazione.`,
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
    about: it`Gli spazi vettoriali complessi forniscono il linguaggio per descrivere gli stati quantistici. Le dimostrazioni del teorema spettrale e della decomposizione di Schmidt ne illustrano le applicazioni alle misure e ai sistemi composti.`,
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
    about: it`Il confronto fra le onde classiche e le soluzioni dell’equazione di Schrödinger chiarisce l’origine dei livelli discreti di energia. Lo studio dello spin introduce il modello fisico di un qubit.`,
    pdf: null,
  },
  {
    id: '1',
    number: 1,
    symbol: 'fenditure',
    name: it`Fenomeni`,
    title: it`Il qubit e i fenomeni di interferenza`,
    use: it`Onde, cammini e ambiente.`,
    about: it`In un interferometro a due cammini la probabilità di ciascun esito dipende dalla fase relativa delle ampiezze. Il modello permette di studiare gli effetti dell’interazione di un qubit con l’ambiente.`,
    pdf: PDF + 'M01_fondamenti-fisici-e-simulazione.pdf',
  },
  {
    id: '2',
    number: 2,
    symbol: 'matrice',
    name: it`Matematica`,
    title: it`Stati, operatori e misure`,
    use: it`Vettori, matrici, prodotto tensoriale.`,
    about: it`La rappresentazione matriciale delle porte permette di calcolare le probabilità di misura e di confrontarle con i risultati simulati. Il prodotto tensoriale estende la descrizione ai sistemi di più qubit.`,
    pdf: PDF + 'M02_fondamenti-matematici.pdf',
  },
  {
    id: '3',
    number: 3,
    symbol: 'circuito',
    name: it`Circuiti`,
    title: it`Circuiti quantistici e calcolo reversibile`,
    use: it`Circuiti, reversibilità, Deutsch–Jozsa.`,
    about: it`Per valutare una funzione su una sovrapposizione di ingressi occorre realizzarla con porte reversibili. Gli algoritmi di Deutsch e di Deutsch–Jozsa mostrano come ricavarne una proprietà con una sola interrogazione.`,
    pdf: PDF + 'M03_circuiti-quantistici-deutsch-jozsa.pdf',
  },
  {
    id: '4',
    number: 4,
    symbol: 'nascosta',
    name: it`Stringhe nascoste`,
    title: it`Complessità degli algoritmi a oracolo`,
    use: it`Bernstein–Vazirani e Simon.`,
    about: it`Il numero di interrogazioni a un oracolo fornisce un criterio per confrontare algoritmi classici e quantistici. I problemi di Bernstein e Vazirani e di Simon illustrano due forme di vantaggio quantistico.`,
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
    about: it`L’interpretazione geometrica dell’algoritmo di Grover permette di determinare il numero di iterazioni che massimizza la probabilità di successo e di estendere il procedimento ad altri algoritmi.`,
    pdf: PDF + 'M06_grover-amplificazione-ampiezza.pdf',
  },
  {
    id: '7',
    number: 7,
    symbol: 'fotone',
    name: it`Protocolli`,
    title: it`Comunicazione quantistica e correzione degli errori`,
    use: it`BB84, codifica superdensa, teletrasporto, codici.`,
    about: it`I protocolli di comunicazione mostrano il ruolo delle misure e dell’entanglement nella trasmissione dell’informazione. I codici quantistici permettono di rilevare e correggere errori senza misurare direttamente lo stato protetto.`,
    pdf: PDF + 'M07_protocolli-qkd-codifica-errori.pdf',
  },
  {
    id: '8',
    number: 8,
    symbol: 'reticolo',
    name: 'Post-quantum',
    title: it`Crittografia post-quantistica`,
    use: it`Cifrari esposti, reticoli, equazioni con errori.`,
    about: it`La transizione agli standard post-quantistici richiede di distinguere gli impieghi dei diversi sistemi crittografici. Il modulo introduce le costruzioni basate sui reticoli e riprende la discussione sulla tesi di Church–Turing.`,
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
