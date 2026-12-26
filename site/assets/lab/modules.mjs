// The nine modules. Module 0 recalls the classical foundations; those from 1 to 7 follow the slides of the course; the
// last one introduces post-quantum cryptography.
// Their lessons are listed in content/it/lessons/<number>/indice.json.
import { it } from '../common/i18n.mjs';

const SITE = 'https://marzione00.github.io/Personal_web_page/';
export const COURSE = SITE + 'corso-quantum-post-quantum-computing-2026-2027.html';
export const QUANTUM_LAB = 'https://marzione00.github.io/QuantumLab_Public/';
const PDF = SITE + 'media/docs/quantum-2026-2027/UniMI_Quantum_PostQuantum_2026-2027_';

export const MODULES = [
  {
    number: 0,
    symbol: 'nastro',
    name: it`Fondamenti`,
    title: it`I fondamenti classici`,
    use: it`Macchine, linguaggi, complessità, informazione.`,
    about: it`La teoria classica del calcolo da cui muove quella quantistica: la macchina di Turing e i suoi limiti, i circuiti e il costo dell’irreversibilità, le classi di complessità, l’entropia e il segreto.`,
    pdf: null,
  },
  {
    number: 1,
    symbol: 'fenditure',
    name: it`Fenomeni`,
    title: it`Dai fenomeni al qubit`,
    use: it`Onde, cammini e ambiente.`,
    about: it`L’interferenza fra due cammini, la definizione di qubit, l’effetto dell’ambiente sulle sovrapposizioni e i dispositivi con cui un qubit viene realizzato.`,
    pdf: PDF + 'M01_fondamenti-fisici-e-simulazione.pdf',
  },
  {
    number: 2,
    symbol: 'matrice',
    name: it`Matematica`,
    title: it`Gli strumenti matematici`,
    use: it`Vettori, matrici, prodotto tensoriale.`,
    about: it`Gli strumenti di algebra lineare necessari al resto del percorso, ciascuno verificato con un programma: vettori, matrici unitarie, autovalori, osservabili e prodotto tensoriale.`,
    pdf: PDF + 'M02_fondamenti-matematici.pdf',
  },
  {
    number: 3,
    symbol: 'circuito',
    name: it`Circuiti`,
    title: it`Dal qubit al programma`,
    use: it`Circuiti, reversibilità, Deutsch–Jozsa.`,
    about: it`La lettura e la scrittura di un circuito, la reversibilità richiesta a ogni calcolo quantistico e il primo problema risolto con una sola interrogazione.`,
    pdf: PDF + 'M03_circuiti-quantistici-deutsch-jozsa.pdf',
  },
  {
    number: 4,
    symbol: 'nascosta',
    name: it`Stringhe nascoste`,
    title: it`L’informazione nascosta in una funzione`,
    use: it`Bernstein–Vazirani e Simon.`,
    about: it`La nozione di oracolo e due problemi nei quali una funzione dipende da una stringa ignota: il primo richiede una sola interrogazione, il secondo un sistema di equazioni.`,
    pdf: PDF + 'M04_algoritmi-bernstein-vazirani-simon.pdf',
  },
  {
    number: 5,
    symbol: 'onda',
    name: it`Fourier e Shor`,
    title: it`Dalla periodicità a Shor`,
    use: it`Trasformata di Fourier, periodo, frazioni continue, RSA.`,
    about: it`Il circuito della trasformata di Fourier, la ricerca di un periodo, le frazioni continue che lo ricavano dalla lettura e la decifrazione di un messaggio RSA, con numeri abbastanza piccoli da seguire ogni passo.`,
    pdf: PDF + 'M05_shor-aritmetica-rsa-fourier.pdf',
  },
  {
    number: 6,
    symbol: 'ago',
    name: 'Grover',
    title: it`La ricerca quantistica`,
    use: it`Ricerca e amplificazione di ampiezza.`,
    about: it`Una ricerca che impiega un numero di interrogazioni proporzionale alla radice quadrata delle possibilità, la sua interpretazione geometrica, la dimostrazione che il vantaggio è il massimo e l’estensione a un algoritmo qualsiasi.`,
    pdf: PDF + 'M06_grover-amplificazione-ampiezza.pdf',
  },
  {
    number: 7,
    symbol: 'fotone',
    name: it`Protocolli`,
    title: it`Comunicare e proteggere`,
    use: it`BB84, codifica superdensa, teletrasporto, codici.`,
    about: it`La distribuzione delle chiavi e l’impossibilità di copiare, la codifica superdensa e il teletrasporto, i codici che proteggono un’informazione quantistica dagli errori.`,
    pdf: PDF + 'M07_protocolli-qkd-codifica-errori.pdf',
  },
  {
    number: 8,
    symbol: 'reticolo',
    name: 'Post-quantum',
    title: it`Resistere a un calcolatore quantistico`,
    use: it`Cifrari esposti, reticoli, equazioni con errori.`,
    about: it`Gli effetti degli algoritmi quantistici sui cifrari in uso, i problemi sui reticoli su cui poggiano i nuovi standard e un bilancio conclusivo sulla tesi di Church–Turing.`,
    pdf: null,
  },
];
