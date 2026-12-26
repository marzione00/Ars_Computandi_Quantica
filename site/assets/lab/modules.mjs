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
    about: it`Perché due possibilità possono cancellarsi, che cosa sia un qubit, e in che modo un ambiente che prende nota spegne l’interferenza.`,
    pdf: PDF + 'M01_fondamenti-fisici-e-simulazione.pdf',
  },
  {
    number: 2,
    symbol: 'matrice',
    name: it`Matematica`,
    title: it`La matematica prende forma`,
    use: it`Vettori, matrici, prodotto tensoriale.`,
    about: it`Gli strumenti di algebra lineare che servono al resto del percorso, ciascuno verificato con un programma: vettori, porte come matrici, stati di più qubit.`,
    pdf: PDF + 'M02_fondamenti-matematici.pdf',
  },
  {
    number: 3,
    symbol: 'circuito',
    name: it`Circuiti`,
    title: it`Dal qubit al programma`,
    use: it`Circuiti, reversibilità, Deutsch–Jozsa.`,
    about: it`Come si legge e si scrive un circuito, perché un calcolo quantistico deve essere reversibile, e il primo problema risolto con una sola interrogazione.`,
    pdf: PDF + 'M03_circuiti-quantistici-deutsch-jozsa.pdf',
  },
  {
    number: 4,
    symbol: 'nascosta',
    name: it`Stringhe nascoste`,
    title: it`Informazione nascosta`,
    use: it`Bernstein–Vazirani e Simon.`,
    about: it`Due problemi in cui una funzione nasconde una stringa: nel primo una lettura basta, nel secondo ogni lettura dà un’equazione.`,
    pdf: PDF + 'M04_algoritmi-bernstein-vazirani-simon.pdf',
  },
  {
    number: 5,
    symbol: 'onda',
    name: it`Fourier e Shor`,
    title: it`Dalla periodicità a Shor`,
    use: it`Trasformata di Fourier, periodo, RSA.`,
    about: it`Il circuito della trasformata di Fourier, la ricerca di un periodo e un messaggio RSA ritrovato dal suo cifrato, con numeri abbastanza piccoli da seguire ogni passo.`,
    pdf: PDF + 'M05_shor-aritmetica-rsa-fourier.pdf',
  },
  {
    number: 6,
    symbol: 'ago',
    name: 'Grover',
    title: it`Amplificare una possibilità`,
    use: it`Ricerca e amplificazione di ampiezza.`,
    about: it`Due riflessioni che spostano ampiezza verso le soluzioni, il numero giusto di ripetizioni e ciò che accade quando si va oltre.`,
    pdf: PDF + 'M06_grover-amplificazione-ampiezza.pdf',
  },
  {
    number: 7,
    symbol: 'fotone',
    name: it`Protocolli`,
    title: it`Comunicare e proteggere`,
    use: it`BB84, codifica superdensa, teletrasporto, codici.`,
    about: it`Una chiave costruita con basi scelte a caso, due bit in un qubit, uno stato che cambia luogo, un errore riparato senza guardare il dato.`,
    pdf: PDF + 'M07_protocolli-qkd-codifica-errori.pdf',
  },
  {
    number: 8,
    symbol: 'reticolo',
    name: 'Post-quantum',
    title: it`Resistere a un calcolatore quantistico`,
    use: it`Che cosa cade, che cosa resta, i reticoli.`,
    about: it`Quali cifrari perdono la loro protezione, perché la migrazione comincia prima che la macchina esista, e i problemi sui reticoli su cui poggiano i nuovi standard.`,
    pdf: null,
  },
];
