// The English of every text marked with it`…` in the code, by module: the Italian text, then the translation.
// {0}, {1}… are the values, in the order of the Italian text; the translation may move them.
// node tools/translations.mjs puts it in order and says which translations are missing.

export default {
  // circuit/compile.mjs
  'Troppe parentesi o troppi blocchi uno dentro l’altro.':
    'Too many parentheses or blocks one inside the other.',
  'la fine del programma': 'the end of the program',
  'Manca «{0}»: al suo posto c’è {1}.': '“{0}” is missing: {1} is there instead.',
  'Ogni istruzione finisce con un punto e virgola.': 'Every instruction ends with a semicolon.',
  'Qui serve un nome.': 'A name is needed here.',
  'Qui serve un numero o un nome.': 'A number or a name is needed here.',
  'Dopo const serve un tipo: int, float o angle.': 'After const a type is needed: int, float or angle.',
  'Un’istruzione non può cominciare con «{0}».': 'An instruction cannot begin with “{0}”.',
  'Il segno ! si usa soltanto nelle condizioni.': 'The sign ! is only used in conditions.',
  'La funzione {0} non esiste.': 'The function {0} does not exist.',
  'Il nome {0} non ha un valore.': 'The name {0} has no value.',
  'Il segno {0} si usa soltanto nelle condizioni.': 'The sign {0} is only used in conditions.',
  'Qui serve un numero intero: {0} non lo è.': 'A whole number is needed here: {0} is not one.',
  'Il passo non può essere zero.': 'The step cannot be zero.',
  'Il programma supera {0} operazioni.': 'The program has more than {0} operations.',
  'Riduci le ripetizioni dei cicli.': 'Reduce the repetitions of the loops.',
  'Il nome {0} è già usato.': 'The name {0} is already in use.',
  'Un registro contiene almeno un elemento.': 'A register has at least one element.',
  'Il laboratorio simula al massimo {0} qubit.': 'The laboratory simulates at most {0} qubits.',
  'Al massimo 32 bit.': 'At most 32 bits.',
  'Ogni qubit in più raddoppia il numero delle ampiezze da conservare.':
    'Each further qubit doubles the number of amplitudes to be kept.',
  '{0} è un solo qubit: non ha indici.': '{0} is a single qubit: it has no indices.',
  'Il nome {0} non è stato dichiarato.': 'The name {0} has not been declared.',
  'Per crearlo: qubit {0};': 'To create it: qubit {0};',
  'Per crearlo: bit {0};': 'To create it: bit {0};',
  '{0} contiene bit classici: qui serve un qubit.': '{0} holds classical bits: a qubit is needed here.',
  '{0} contiene qubit: qui serve un bit.': '{0} holds qubits: a bit is needed here.',
  '{0}[{1}] non esiste.': '{0}[{1}] does not exist.',
  'Gli indici di {0} vanno da 0 a {1}.': 'The indices of {0} go from 0 to {1}.',
  'I registri hanno lunghezze diverse.': 'The registers have different lengths.',
  'La stessa porta usa due volte lo stesso qubit.': 'The same gate uses the same qubit twice.',
  'Controllo e bersaglio devono essere qubit diversi.': 'Control and target must be different qubits.',
  'La porta {0} non esiste.': 'The gate {0} does not exist.',
  'L’elenco delle porte è nella Guida. Una porta nuova si definisce con gate.':
    'The list of the gates is in the Guide. A new gate is defined with gate.',
  '{0}: numero di qubit richiesto {1}, scritto {2}.': '{0}: number of qubits needed {1}, given {2}.',
  '{0}: numero di angoli richiesto {1}, scritto {2}.': '{0}: number of angles needed {1}, given {2}.',
  'Un angolo non è un numero finito.': 'An angle is not a finite number.',
  'Una porta richiama sé stessa.': 'A gate calls itself.',
  'Una condizione confronta un bit o un registro classico con un numero: if (c == 1).':
    'A condition compares a bit or a classical register with a number: if (c == 1).',
  'Dentro gate possono stare soltanto altre porte.': 'Only other gates can stand inside gate.',
  'La porta {0} esiste già.': 'The gate {0} already exists.',
  'Una condizione dentro un’altra non è prevista.': 'A condition inside another is not supported.',
  'La misura legge {0} qubit e scrive {1} bit.': 'The measurement reads {0} qubits and writes {1} bits.',
  'Il programma contiene un’espressione troppo lunga.': 'The program holds an expression that is too long.',
  'Il programma non dichiara nessun qubit.': 'The program does not declare any qubit.',
  'Comincia con una riga come: qubit[2] q;': 'Begin with a line such as: qubit[2] q;',
  // circuit/drawing.mjs
  bit: 'bits',
  'Circuito di {0} qubit e {1} operazioni: ': 'Circuit of {0} qubits and {1} operations: ',
  // circuit/gates.mjs
  'lascia lo stato com’è': 'leaves the state as it is',
  'scambia le ampiezze di 0 e 1': 'swaps the amplitudes of 0 and 1',
  'scambia le ampiezze e le moltiplica per ±i': 'swaps the amplitudes and multiplies them by ±i',
  'cambia il segno dell’ampiezza di 1': 'flips the sign of the amplitude of 1',
  'forma somma e differenza delle due ampiezze, divise per √2':
    'forms the sum and the difference of the two amplitudes, divided by √2',
  'ruota di 90° la fase di 1': 'turns the phase of 1 by 90°',
  'ruota di −90° la fase di 1': 'turns the phase of 1 by −90°',
  'ruota di 45° la fase di 1': 'turns the phase of 1 by 45°',
  'ruota di −45° la fase di 1': 'turns the phase of 1 by −45°',
  'ruota la fase di 1 dell’angolo indicato': 'turns the phase of 1 by the given angle',
  'ruota la sfera attorno all’asse x': 'rotates the sphere about the x axis',
  'ruota la sfera attorno all’asse y, con ampiezze reali':
    'rotates the sphere about the y axis, with real amplitudes',
  'ruota la sfera attorno all’asse z': 'rotates the sphere about the z axis',
  'porta generale su un qubit, con tre angoli': 'general one-qubit gate, with three angles',
  'inverte il bersaglio quando il controllo vale 1': 'flips the target when the control is 1',
  'applica Y quando il controllo vale 1': 'applies Y when the control is 1',
  'cambia segno quando entrambi valgono 1': 'flips the sign when both are 1',
  'applica H quando il controllo vale 1': 'applies H when the control is 1',
  'ruota la fase quando entrambi valgono 1': 'turns the phase when both are 1',
  'applica Ry quando il controllo vale 1': 'applies Ry when the control is 1',
  'applica Rx quando il controllo vale 1': 'applies Rx when the control is 1',
  'applica Rz quando il controllo vale 1': 'applies Rz when the control is 1',
  'inverte il bersaglio quando i due controlli valgono 1': 'flips the target when both controls are 1',
  'scambia due qubit': 'swaps two qubits',
  'scambia due qubit quando il controllo vale 1': 'swaps two qubits when the control is 1',
  // circuit/lexer.mjs
  'Il carattere «{0}» non fa parte del linguaggio.': 'The character “{0}” is not part of the language.',
  // circuit/run.mjs
  'Le misure intermedie dividono il programma in troppi casi.':
    'The measurements along the way split the program into too many cases.',
  'Riduci i qubit misurati prima della fine.': 'Reduce the qubits measured before the end.',
  // common/theme-button.mjs
  'Tema scuro': 'Dark theme',
  'Tema chiaro': 'Light theme',
  // lab/experiments/bb84.mjs
  'Prime trasmissioni': 'First transmissions',
  'Le prime sedici trasmissioni': 'The first sixteen transmissions',
  'Alice: bit': 'Alice: bit',
  'Alice: base': 'Alice: basis',
  'Stato inviato': 'State sent',
  'Eve: base': 'Eve: basis',
  'Bob: base': 'Bob: basis',
  'Bob: esito': 'Bob: outcome',
  'Si conserva': 'Kept',
  sì: 'yes',
  errore: 'error',
  Trasmessi: 'Sent',
  'Basi uguali': 'Equal bases',
  'Campione pubblico': 'Public sample',
  'Errori nel campione': 'Errors in the sample',
  'Errore atteso': 'Expected error',
  'Bit rimasti': 'Bits left',
  'inferiore a 0,01%': 'below 0.01%',
  'Con questi valori un campione di {0} bit risulta privo di errori con probabilità {1}. Gli errori da soli non dicono se la causa è un intercettatore o un difetto degli apparati.':
    'With these values a sample of {0} bits shows no errors with probability {1}. The errors alone do not tell whether the cause is an eavesdropper or a flaw in the devices.',
  'Collegamento ideale: dove le basi coincidono i bit sono uguali.':
    'Ideal link: where the bases are equal the bits are the same.',
  'Alice sceglie a caso un bit e una base; Bob sceglie a caso una base di lettura. Dopo la trasmissione confrontano le basi, conservano i casi concordi e rendono pubblico un quarto di quei bit per contare gli errori.':
    'Alice chooses a bit and a basis at random; Bob chooses a reading basis at random. After the transmission they compare the bases, keep the cases that agree and make a quarter of those bits public to count the errors.',
  'Qubit intercettati da Eve': 'Qubits intercepted by Eve',
  'Errori degli apparati': 'Errors of the devices',
  'Qubit trasmessi': 'Qubits sent',
  'Nuova trasmissione': 'New transmission',
  'Modello: sorgenti di singoli qubit, nessuna perdita, canale classico autenticato. Le sequenze rimaste non sono ancora una chiave sicura: mancano la correzione degli errori classica, l’amplificazione della riservatezza e un’analisi di sicurezza.':
    'Model: single-qubit sources, no losses, authenticated classical channel. The sequences left are not yet a secure key: classical error correction, privacy amplification and a security analysis are missing.',
  'Probabilità di non vedere errori': 'Probability of seeing no errors',
  'Probabilità di non vedere alcun errore, al crescere dei bit confrontati. Linea tenue: intercettazione totale, (3/4)ᵐ.':
    'Probability of seeing no error, as the compared bits increase. Faint line: total interception, (3/4)ᵐ.',
  'Linea piena: valori scelti, tasso {0}.': 'Full line: chosen values, rate {0}.',
  // lab/experiments/codes.mjs
  'Codici di correzione': 'Error-correcting codes',
  '3 qubit': '3 qubits',
  '5 qubit': '5 qubits',
  '7 qubit, Steane': '7 qubits, Steane',
  '9 qubit, Shor': '9 qubits, Shor',
  'Errore su ciascun qubit': 'Error on each qubit',
  'Controlli del codice': 'Controls of the code',
  '{0} {1}: errore sul qubit {2}. Premi per cambiarlo': '{0} {1}: error on qubit {2}. Press to change it',
  Controllo: 'Control',
  'Bit letto': 'Bit read',
  Errore: 'Error',
  Sindrome: 'Syndrome',
  Recupero: 'Recovery',
  'Effetto sul qubit logico': 'Effect on the logical qubit',
  nessuno: 'none',
  'Nessun errore: tutti i controlli leggono 0. Premi un qubit per alterarlo: ogni pressione passa da I a X, Y, Z.':
    'No error: all the controls read 0. Press a qubit to alter it: each press goes from I to X, Y, Z.',
  'Questa sindrome non corrisponde a nessun errore previsto: il codice segnala il guasto, ma non sa ripararlo.':
    'This syndrome does not correspond to any expected error: the code reports the fault, but cannot repair it.',
  'Gli errori sono più di uno, eppure il recupero riporta lo stato logico: ciò che resta è un prodotto di controlli, che non altera il codice.':
    'There is more than one error, and yet the recovery restores the logical state: what is left is a product of controls, which does not alter the code.',
  'Il recupero riporta lo stato logico, qualunque siano le sue ampiezze.':
    'The recovery restores the logical state, whatever its amplitudes.',
  'Il codice a tre qubit controlla soltanto le parità dei bit: un cambio di fase non lascia traccia nella sindrome e altera il qubit logico.':
    'The three-qubit code only checks the parities of the bits: a phase flip leaves no trace in the syndrome and alters the logical qubit.',
  'La sindrome è quella di un errore singolo diverso. Il recupero la obbedisce e sul qubit logico resta un’operazione {0}.':
    'The syndrome is that of a different single error. The recovery obeys it and an operation {0} is left on the logical qubit.',
  'Scegli un codice e altera uno o più qubit. I controlli misurano parità, mai il valore del qubit logico; la sindrome che ne risulta decide il recupero.':
    'Choose a code and alter one or more qubits. The controls measure parities, never the value of the logical qubit; the resulting syndrome decides the recovery.',
  Codice: 'Code',
  'Togli gli errori': 'Remove the errors',
  'In rosso le lettere che anticommutano con l’errore. Un controllo legge 1 quando sono in numero dispari. Le posizioni seguono l’indice crescente da sinistra a destra, come nelle griglie delle slide.':
    'In red the letters that anticommute with the error. A control reads 1 when their number is odd. The positions follow the increasing index from left to right, as in the grids of the slides.',
  // lab/experiments/lattice.mjs
  'Il punto più vicino di un reticolo': 'The nearest point of a lattice',
  'Reticolo nel piano: premi per spostare il bersaglio': 'Lattice in the plane: press to move the target',
  'Distanza del punto più vicino': 'Distance of the nearest point',
  'Distanza del punto trovato': 'Distance of the point found',
  'Successi con disturbo fino a 2,5': 'Successes with noise up to 2.5',
  'L’arrotondamento ha trovato il punto più vicino.': 'The rounding has found the nearest point.',
  'L’arrotondamento ha scelto un punto lontano: le coordinate in questa base sono vicine a numeri interi, il punto non lo è.':
    'The rounding has chosen a distant point: the coordinates in this basis are close to whole numbers, the point is not close.',
  'I punti sono gli stessi per le due basi. Il bersaglio azzurro è un punto del reticolo spostato da un disturbo: bisogna ritrovare il punto di partenza arrotondando le coordinate.':
    'The points are the same for the two bases. The cyan target is a point of the lattice moved by some noise: the starting point must be found by rounding the coordinates.',
  Base: 'Basis',
  'Base corta (segreta)': 'Short basis (secret)',
  'Base lunga (pubblica)': 'Long basis (public)',
  'Nuovo bersaglio': 'New target',
  'Trascina il bersaglio nel disegno. In due dimensioni una base corta si ricava in un istante da quella lunga; nei sistemi reali le dimensioni sono centinaia e nessun procedimento efficiente è noto, neppure quantistico.':
    'Drag the target in the drawing. In two dimensions a short basis is obtained at once from the long one; in real systems the dimensions are hundreds and no efficient procedure is known, not even a quantum one.',
  // lab/experiments/lwe.mjs
  'Equazioni con errori': 'Equations with errors',
  'Chiave pubblica': 'Public key',
  'Chiave pubblica: dieci equazioni modulo 97. Le righe accese sono quelle sommate per cifrare':
    'Public key: ten equations modulo 97. The lit rows are those added to encrypt',
  'errore (segreto)': 'error (secret)',
  'Segreto s': 'Secret s',
  'Cifrato (u, v)': 'Ciphertext (u, v)',
  'Bit decifrato': 'Bit decrypted',
  'Decifrazioni sbagliate': 'Wrong decryptions',
  'Soluzione delle prime 4 equazioni': 'Solution of the first 4 equations',
  'Senza errori le equazioni si risolvono per eliminazione e il segreto è pubblico.':
    'Without errors the equations are solved by elimination and the secret is public.',
  'La somma di dieci errori così può superare un quarto di 97: quando accade, il bit viene letto al contrario.':
    'The sum of ten such errors can exceed a quarter of 97: when it happens, the bit is read the wrong way round.',
  'Errori piccoli: chi conosce s legge il bit senza sbagliare; chi non lo conosce, risolvendo il sistema, ottiene un vettore che non è il segreto.':
    'Small errors: those who know s read the bit without mistakes; those who do not, by solving the system, get a vector that is not the secret.',
  'Il segreto è un vettore di quattro numeri. La chiave pubblica contiene equazioni nel segreto, ciascuna corretta a meno di un piccolo errore. Per cifrare un bit si sommano alcune equazioni scelte a caso e, se il bit vale 1, si aggiunge 48.':
    'The secret is a vector of four numbers. The public key holds equations in the secret, each one right except for a small error. To encrypt a bit some equations chosen at random are added and, if the bit is 1, 48 is added.',
  'Bit da cifrare': 'Bit to encrypt',
  'Bit 0': 'Bit 0',
  'Bit 1': 'Bit 1',
  'Nuove chiavi': 'New keys',
  'Errore massimo di ogni equazione': 'Largest error of each equation',
  'Con quattro incognite e modulo 97 il segreto si trova anche per tentativi: è un modello per capire, non una protezione. ML-KEM usa lo stesso principio con polinomi, in dimensione da 512 a 1024 e modulo 3329.':
    'With four unknowns and modulo 97 the secret can also be found by trying: it is a model for understanding, not a protection. ML-KEM uses the same principle with polynomials, in dimension 512 to 1024 and modulo 3329.',
  'Risultato {0}: bit {1}': 'Result {0}: bit {1}',
  // lab/experiments/slits.mjs
  'Due fenditure': 'Two slits',
  'Schermo con i singoli arrivi': 'Screen with the single arrivals',
  Arrivi: 'Arrivals',
  'Distanza fra le frange': 'Distance between the fringes',
  'Contrasto delle frange': 'Contrast of the fringes',
  'Un arrivo alla volta': 'One arrival at a time',
  Ferma: 'Stop',
  'Ogni particella arriva in un punto solo. Soltanto dopo molti arrivi si riconosce la distribuzione prevista. Il rivelatore accanto alle fenditure registra il cammino: più i suoi due stati sono distinguibili, più le frange si attenuano.':
    'Each particle arrives at a single point. Only after many arrivals can the expected distribution be recognised. The detector next to the slits records the path: the more its two states can be told apart, the weaker the fringes become.',
  'Conteggi e distribuzione prevista': 'Counts and expected distribution',
  Azzera: 'Clear',
  'Il rivelatore distingue i cammini': 'The detector tells the paths apart',
  'Distanza fra le fenditure': 'Distance between the slits',
  'Larghezza di ciascuna': 'Width of each one',
  'Lunghezza d’onda': 'Wavelength',
  'Modello: campo lontano, onda piana, schermo a 1 metro. A 0° il rivelatore non distingue nulla; a 90° i suoi due stati sono ortogonali e il cammino è registrato per intero, anche se nessuno legge il risultato.':
    'Model: far field, plane wave, screen at 1 metre. At 0° the detector tells nothing apart; at 90° its two states are orthogonal and the path is fully recorded, even if nobody reads the result.',
  // lab/lessons/check.mjs
  'Corretto.': 'Correct.',
  'Riga {0}. ': 'Line {0}. ',
  'Lascia come sono le dichiarazioni dei qubit e dei bit.':
    'Leave the declarations of the qubits and of the bits as they are.',
  'L’esito {0} ha probabilità {1}; dovrebbe averla {2}.':
    'Outcome {0} has probability {1}; it should be {2}.',
  'Compaiono esiti che non dovrebbero esserci.': 'Some outcomes appear that should not be there.',
  'Qui non servono misure intermedie.': 'No measurements along the way are needed here.',
  'Le probabilità sono giuste, ma le fasi no.': 'The probabilities are right, but the phases are not.',
  'Lo stato finale è diverso da quello richiesto.': 'The final state is different from the one required.',
  'Qui servono soltanto porte, senza misure.': 'Only gates are needed here, without measurements.',
  'Con l’ingresso |{0}⟩ il risultato è diverso da quello richiesto.':
    'With the input |{0}⟩ the result is different from the one required.',
  'Sui singoli stati di base va bene, ma le fasi relative sono sbagliate.':
    'It works on the single basis states, but the relative phases are wrong.',
  // lab/lessons/study.mjs
  'Il testo non è disponibile.': 'The text is not available.',
  'Probabilità dei risultati': 'Probabilities of the results',
  'LEZIONE {0}': 'LESSON {0}',
  'Modulo {0}': 'Module {0}',
  'Puoi cominciare da qualunque lezione. Gli esempi si aprono nell’editor e si seguono una porta alla volta.':
    'You can start from any lesson. The examples open in the editor and are followed one gate at a time.',
  'Slide del modulo (PDF)': 'Slides of the module (PDF, in Italian)',
  'Pagina del corso': 'Page of the course',
  '← Percorso': '← Path',
  'Modulo {0} · Lezione {1}': 'Module {0} · Lesson {1}',
  Lezioni: 'Lessons',
  Precedente: 'Previous',
  Successiva: 'Next',
  'Torna al laboratorio': 'Back to the laboratory',
  'Modalità di lettura': 'Reading mode',
  'Lezione successiva: {0}': 'Next lesson: {0}',
  'Modulo successivo: {0}': 'Next module: {0}',
  'Slide del modulo {0}, da pagina {1}': 'Slides of module {0}, from page {1} (in Italian)',
  Fonti: 'Sources',
  'Apri l’esperimento': 'Open the experiment',
  'Circuito {0}': 'Circuit {0}',
  Esegui: 'Run',
  'Al rallentatore': 'Slow motion',
  Suggerimento: 'Hint',
  'Mostra la soluzione': 'Show the solution',
  'Nascondi la soluzione': 'Hide the solution',
  Esercizio: 'Exercise',
  Comincia: 'Begin',
  Verifica: 'Check',
  Esempi: 'Examples',
  // lab/modules.mjs
  Fenomeni: 'Phenomena',
  'Dai fenomeni al qubit': 'From phenomena to the qubit',
  'Onde, cammini e ambiente.': 'Waves, paths and environment.',
  'Perché due possibilità possono cancellarsi, che cosa sia un qubit, e in che modo un ambiente che prende nota spegne l’interferenza.':
    'Why two possibilities can cancel out, what a qubit is, and how an environment that takes note puts out the interference.',
  Matematica: 'Mathematics',
  'La matematica prende forma': 'Mathematics takes shape',
  'Vettori, matrici, prodotto tensoriale.': 'Vectors, matrices, tensor product.',
  'Gli strumenti di algebra lineare che servono al resto del percorso, ciascuno verificato con un programma: vettori, porte come matrici, stati di più qubit.':
    'The tools of linear algebra needed by the rest of the course, each one checked with a program: vectors, gates as matrices, states of several qubits.',
  Circuiti: 'Circuits',
  'Dal qubit al programma': 'From the qubit to the program',
  'Circuiti, reversibilità, Deutsch–Jozsa.': 'Circuits, reversibility, Deutsch–Jozsa.',
  'Come si legge e si scrive un circuito, perché un calcolo quantistico deve essere reversibile, e il primo problema risolto con una sola interrogazione.':
    'How a circuit is read and written, why a quantum computation must be reversible, and the first problem solved with a single query.',
  'Stringhe nascoste': 'Hidden strings',
  'Informazione nascosta': 'Hidden information',
  'Bernstein–Vazirani e Simon.': 'Bernstein–Vazirani and Simon.',
  'Due problemi in cui una funzione nasconde una stringa: nel primo una lettura basta, nel secondo ogni lettura dà un’equazione.':
    'Two problems in which a function hides a string: in the first one reading is enough, in the second each reading gives an equation.',
  'Fourier e Shor': 'Fourier and Shor',
  'Dalla periodicità a Shor': 'From periodicity to Shor',
  'Trasformata di Fourier, periodo, RSA.': 'Fourier transform, period, RSA.',
  'Il circuito della trasformata di Fourier, la ricerca di un periodo e un messaggio RSA ritrovato dal suo cifrato, con numeri abbastanza piccoli da seguire ogni passo.':
    'The circuit of the Fourier transform, the search for a period and an RSA message recovered from its ciphertext, with numbers small enough to follow every step.',
  'Amplificare una possibilità': 'Amplifying a possibility',
  'Ricerca e amplificazione di ampiezza.': 'Search and amplitude amplification.',
  'Due riflessioni che spostano ampiezza verso le soluzioni, il numero giusto di ripetizioni e ciò che accade quando si va oltre.':
    'Two reflections that move amplitude towards the solutions, the right number of repetitions and what happens when one goes too far.',
  Protocolli: 'Protocols',
  'Comunicare e proteggere': 'Communicating and protecting',
  'BB84, codifica superdensa, teletrasporto, codici.': 'BB84, superdense coding, teleportation, codes.',
  'Una chiave costruita con basi scelte a caso, due bit in un qubit, uno stato che cambia luogo, un errore riparato senza guardare il dato.':
    'A key built with bases chosen at random, two bits in one qubit, a state that changes place, an error repaired without looking at the data.',
  'Resistere a un calcolatore quantistico': 'Resisting a quantum computer',
  'Che cosa cade, che cosa resta, i reticoli.': 'What falls, what remains, lattices.',
  'Quali cifrari perdono la loro protezione, perché la migrazione comincia prima che la macchina esista, e i problemi sui reticoli su cui poggiano i nuovi standard.':
    'Which ciphers lose their protection, why the migration begins before the machine exists, and the lattice problems on which the new standards rest.',
  // lab/page/editor.mjs
  Programma: 'Program',
  // lab/page/experiment.mjs
  'Esperimento: ': 'Experiment: ',
  // lab/page/guide.mjs
  Inserisci: 'Insert',
  'Inserisci {0}': 'Insert {0}',
  Guida: 'Guide',
  'Le porte': 'The gates',
  'Nel disegno le porte azzurre cambiano soltanto le fasi, quelle color ambra mescolano o scambiano le ampiezze.':
    'In the drawing the cyan gates only change the phases, the amber ones mix or exchange the amplitudes.',
  'Altri 87 esperimenti dello stesso corso sono in ': 'Another 87 experiments of the same course are in ',
  '.': ' (in Italian).',
  // lab/page/layout.mjs
  'Mostra le lezioni': 'Show the lessons',
  'Allarga il disegno': 'Widen the drawing',
  // lab/page/main.mjs
  '// Prepara due qubit legati e li legge. Cambia il programma e premi Esegui.\n\n// Due qubit, che partono da 0.\nqubit[2] q;\n// Due bit per i risultati.\nbit[2] c;\n\n// Mette q[1] in una sovrapposizione.\nh q[1];\n// Lega q[0] a q[1].\ncx q[1], q[0];\n// Legge entrambi.\nc = measure q;\n':
    '// Prepares two linked qubits and reads them. Change the program and press Run.\n\n// Two qubits, which start from 0.\nqubit[2] q;\n// Two bits for the results.\nbit[2] c;\n\n// Puts q[1] in a superposition.\nh q[1];\n// Links q[0] to q[1].\ncx q[1], q[0];\n// Reads both.\nc = measure q;\n',
  'Apri il laboratorio in una scheda propria.': 'Open the laboratory in a tab of its own.',
  'Il laboratorio non si apre dentro un’altra pagina.': 'The laboratory does not open inside another page.',
  // lab/page/run.mjs
  'Eseguito: {0} qubit, {1} operazioni. Con «Passo» il programma si segue dall’inizio.':
    'Done: {0} qubits, {1} operations. With “Step” the program is followed from the beginning.',
  'Circuito aggiornato. Premi Esegui per i risultati.': 'Circuit updated. Press Run for the results.',
  // lab/page/sharing.mjs
  'circuito.qasm': 'circuit.qasm',
  'Il programma è troppo lungo per un collegamento: scarica il file.':
    'The program is too long for a link: download the file.',
  'Collegamento copiato: apre questo programma.': 'Link copied: it opens this program.',
  'Il collegamento è nella barra degli indirizzi.': 'The link is in the address bar.',
  // lab/page/steps.mjs
  Pausa: 'Pause',
  'Passo {0} di {1}. ': 'Step {0} of {1}. ',
  'Segui l’esito {0}': 'Follow outcome {0}',
  // lab/page/story.mjs
  ' e ': ' and ',
  'Su questo stato la porta non ha effetto.': 'On this state the gate has no effect.',
  'Cambia soltanto una fase comune a tutto lo stato, che nessuna misura può rivelare.':
    'Only a phase common to the whole state changes, and no measurement can reveal it.',
  'Le probabilità restano le stesse: è cambiata la fase di {0} e di altri stati.':
    'The probabilities stay the same: the phase of {0} and of other states has changed.',
  'Le probabilità restano le stesse: è cambiata la fase di {0}.':
    'The probabilities stay the same: the phase of {0} has changed.',
  'Le ampiezze diverse da zero restano {0}.': 'The amplitudes other than zero are still {0}.',
  'Le ampiezze diverse da zero passano da {0} a {1}.': 'The amplitudes other than zero go from {0} to {1}.',
  ' Ora {0} sono entangled.': ' Now {0} are entangled.',
  ' Ora anche {0} è entangled con gli altri.': ' Now {0} is entangled with the others too.',
  ' {0}: di nuovo uno stato proprio, separato dal resto.':
    ' {0}: again a state of its own, separate from the rest.',
  'Tutti i qubit valgono 0. È lo stato da cui parte ogni programma.':
    'All the qubits are 0. This is the state every program starts from.',
  'La condizione sui bit classici non è soddisfatta: l’operazione viene saltata.':
    'The condition on the classical bits is not met: the operation is skipped.',
  'La misura di {0} legge {1} con certezza: lo stato resta com’è.':
    'The measurement of {0} reads {1} with certainty: the state stays as it is.',
  'La misura di {0} legge {1}, un esito di probabilità {2}. Spariscono le componenti incompatibili e le altre vengono normalizzate.':
    'The measurement of {0} reads {1}, an outcome of probability {2}. The incompatible components vanish and the others are normalised.',
  '{0} viene riportato a 0.': '{0} is brought back to 0.',
  // lab/views/amplitudes.mjs
  'Ampiezze diverse da zero: {0} su {1}.': 'Amplitudes other than zero: {0} of {1}.',
  ' Sono disegnate le prime 128.': ' The first 128 are drawn.',
  'Raggio: modulo dell’ampiezza. Freccia e colore: fase, da 0° verso destra in senso antiorario. La percentuale è il quadrato del modulo.':
    'Radius: modulus of the amplitude. Arrow and colour: phase, from 0° on the right, anticlockwise. The percentage is the square of the modulus.',
  // lab/views/bonds.mjs
  'Questa vista funziona fino a {0} qubit.': 'This view works up to {0} qubits.',
  'Informazione condivisa fra le coppie di qubit': 'Information shared by the pairs of qubits',
  'Entropia di ogni qubit preso da solo': 'Entropy of each qubit taken by itself',
  'Lo stato dell’intero registro è puro: un qubit con entropia maggiore di zero è entangled con il resto. Il numero su una linea è l’informazione condivisa dai due qubit, in bit. Due variabili classiche di un bit ne condividono al massimo 1; una coppia di Bell ne condivide 2.':
    'The state of the whole register is pure: a qubit whose entropy is above zero is entangled with the rest. The number on a line is the information shared by the two qubits, in bits. Two classical one-bit variables share at most 1; a Bell pair shares 2.',
  // lab/views/interference.mjs
  'nessun contributo': 'no contribution',
  'un solo contributo': 'a single contribution',
  'si cancellano': 'they cancel out',
  'si rinforzano': 'they reinforce each other',
  'si rinforzano in parte': 'they partly reinforce each other',
  'sono perpendicolari': 'they are perpendicular',
  'si cancellano in parte': 'they partly cancel out',
  'da ': 'from ',
  'Fai un passo: qui compaiono i contributi che formano ogni nuova ampiezza.':
    'Take a step: the contributions that form each new amplitude appear here.',
  'Ogni freccia colorata è il contributo di un’ampiezza precedente, già moltiplicato per l’elemento della matrice. La freccia tratteggiata è la somma.':
    'Each coloured arrow is the contribution of an earlier amplitude, already multiplied by the element of the matrix. The dashed arrow is the sum.',
  ' Stati interessati: {0}; ne sono disegnati {1}.': ' States involved: {0}; {1} of them are drawn.',
  // lab/views/matrix.mjs
  'Colonna: stato in ingresso. Riga: stato in uscita. Ordine: ':
    'Column: input state. Row: output state. Order: ',
  'Fai un passo: qui compare la matrice della porta.': 'Take a step: the matrix of the gate appears here.',
  'Una misura non è una matrice unitaria. A ogni esito corrisponde un proiettore, che conserva le componenti compatibili con quell’esito.':
    'A measurement is not a unitary matrix. Each outcome has a projector, which keeps the components compatible with that outcome.',
  'reset misura il qubit e, se legge 1, lo inverte: alla fine il qubit vale 0.':
    'reset measures the qubit and, if it reads 1, flips it: at the end the qubit is 0.',
  'probabilità ': 'probability ',
  ' Con i controlli la matrice resta l’identità dove la condizione non è soddisfatta.':
    ' With the controls the matrix stays the identity where the condition is not met.',
  'La porta coinvolge più di tre qubit: la matrice completa sarebbe troppo grande per essere letta. Agisce soltanto dove tutti i controlli sono soddisfatti.':
    'The gate involves more than three qubits: the whole matrix would be too large to be read. It acts only where all the controls are met.',
  // lab/views/outcomes.mjs
  'Ordine delle cifre: ': 'Order of the digits: ',
  'Bit letto: ': 'Bit read: ',
  Esito: 'Outcome',
  Stato: 'State',
  'Probabilità esatta': 'Exact probability',
  'Su ': 'Out of ',
  Ripetizioni: 'Repetitions',
  'Il programma non contiene misure: queste sono le probabilità che si avrebbero leggendo tutti i qubit alla fine.':
    'The program contains no measurements: these are the probabilities of reading all the qubits at the end.',
  'Ripetizioni ': 'Repetitions ',
  'Ripeti il campione': 'Draw again',
  'La barra è la probabilità calcolata, il segno verticale la frequenza ottenuta estraendo a caso gli esiti. Un dispositivo reale mostrerebbe soltanto frequenze.':
    'The bar is the calculated probability, the vertical mark the frequency obtained by drawing the outcomes at random. A real device would only show frequencies.',
  '{0} esiti possibili': '{0} possible outcomes',
  'In orizzontale il numero scritto dai bit letti. Più probabili: ':
    'Horizontally, the number written by the bits read. Most likely: ',
  // lab/views/spheres.mjs
  'stato puro': 'pure state',
  'nessuna informazione propria': 'no information of its own',
  'stato misto, lunghezza {0}': 'mixed state, length {0}',
  'Il polo 0 è in alto. La direzione + è la somma delle due alternative, +i la somma con una fase di 90°. Una freccia corta dice che il qubit è legato agli altri.':
    'The pole 0 is at the top. The direction + is the sum of the two alternatives, +i the sum with a phase of 90°. A short arrow says that the qubit is bound to the others.',
};
