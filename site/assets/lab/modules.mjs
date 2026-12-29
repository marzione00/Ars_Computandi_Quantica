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
    about: it`Il modello di Turing delimita la classe dei problemi decidibili. Per ciascun algoritmo che risolve uno di questi problemi si possono stimare il tempo e la memoria necessari in funzione della lunghezza dell’ingresso. Il modulo affronta inoltre il costo fisico della cancellazione di un bit e la misura dell’informazione proposta da Shannon.`,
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
    about: it`Nello studio della radiazione in equilibrio termico, Planck introdusse gli elementi di energia. Le fonti dell’epoca documentano il dibattito sulla natura della luce e sulle diverse interpretazioni della teoria quantistica.`,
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
    about: it`Negli spazi vettoriali complessi il teorema spettrale lega i possibili esiti di una misura agli autovalori di un operatore. Per un sistema composto da due parti, la decomposizione di Schmidt stabilisce quando lo stato puro del sistema si possa scrivere come prodotto di due stati.`,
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
    about: it`Le condizioni al contorno selezionano i modi di vibrazione di una corda e, nell’equazione di Schrödinger per una buca di potenziale, determinano i livelli di energia degli stati legati. Le due componenti dello stato di spin di un elettrone forniscono un primo esempio fisico di qubit.`,
    pdf: null,
  },
  {
    id: '1',
    number: 1,
    symbol: 'fenditure',
    name: it`Fenomeni`,
    title: it`Il qubit e i fenomeni di interferenza`,
    use: it`Onde, cammini e ambiente.`,
    about: it`Quando i due cammini di un interferometro si ricongiungono, le probabilità di rivelazione dipendono dalla fase relativa delle ampiezze. Se l’ambiente conserva informazioni sul cammino percorso, il contrasto delle frange si attenua.`,
    pdf: PDF + 'M01_fondamenti-fisici-e-simulazione.pdf',
  },
  {
    id: '2',
    number: 2,
    symbol: 'matrice',
    name: it`Matematica`,
    title: it`Stati, operatori e misure`,
    use: it`Vettori, matrici, prodotto tensoriale.`,
    about: it`Moltiplicando le matrici delle porte nell’ordine prescritto dal circuito si ricavano le ampiezze finali. Le probabilità che se ne deducono si possono confrontare con le frequenze osservate in una serie di misure simulate, anche su registri di più qubit.`,
    pdf: PDF + 'M02_fondamenti-matematici.pdf',
  },
  {
    id: '3',
    number: 3,
    symbol: 'circuito',
    name: it`Circuiti`,
    title: it`Circuiti quantistici e calcolo reversibile`,
    use: it`Circuiti, reversibilità, Deutsch–Jozsa.`,
    about: it`Una rete di porte reversibili può valutare una funzione su una sovrapposizione di ingressi. Negli algoritmi di Deutsch e di Deutsch–Jozsa una sola interrogazione basta a distinguere, fra le funzioni ammesse, quelle costanti da quelle bilanciate.`,
    pdf: PDF + 'M03_circuiti-quantistici-deutsch-jozsa.pdf',
  },
  {
    id: '4',
    number: 4,
    symbol: 'nascosta',
    name: it`Stringhe nascoste`,
    title: it`Complessità degli algoritmi a oracolo`,
    use: it`Bernstein–Vazirani e Simon.`,
    about: it`Nei problemi di Bernstein e Vazirani e di Simon il confronto fra algoritmi classici e quantistici si fonda sul numero di interrogazioni rivolte allo stesso oracolo. Nei due casi il divario cresce in modo diverso con la lunghezza dell’ingresso.`,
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
    about: it`Ogni iterazione dell’algoritmo di Grover ruota il vettore di stato in un piano. L’angolo di rotazione determina dopo quante iterazioni convenga misurare il registro. La stessa costruzione geometrica si applica all’amplificazione della probabilità di successo di altri algoritmi.`,
    pdf: PDF + 'M06_grover-amplificazione-ampiezza.pdf',
  },
  {
    id: '7',
    number: 7,
    symbol: 'fotone',
    name: it`Protocolli`,
    title: it`Comunicazione quantistica e correzione degli errori`,
    use: it`BB84, codifica superdensa, teletrasporto, codici.`,
    about: it`Nel teletrasporto quantistico il destinatario sceglie la correzione da applicare al proprio qubit in base a due bit ricevuti dal mittente. Nei codici quantistici la misura della sindrome fornisce l’informazione necessaria per la correzione senza rivelare lo stato protetto.`,
    pdf: PDF + 'M07_protocolli-qkd-codifica-errori.pdf',
  },
  {
    id: '8',
    number: 8,
    symbol: 'reticolo',
    name: 'Post-quantum',
    title: it`Crittografia post-quantistica`,
    use: it`Cifrari esposti, reticoli, equazioni con errori.`,
    about: it`La transizione agli standard post-quantistici richiede di distinguere lo scambio delle chiavi dalla firma digitale. Il modulo introduce le costruzioni basate sui reticoli e riprende la tesi di Church–Turing alla luce del confronto fra simulazione classica e calcolo quantistico.`,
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
