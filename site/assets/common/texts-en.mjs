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
  // figures/circuits/cleaning.mjs
  Ingresso: 'Input',
  Ausiliari: 'Auxiliary',
  Risultato: 'Result',
  'Un calcolo reversibile che riporta a zero i qubit ausiliari':
    'A reversible computation that brings the auxiliary qubits back to zero',
  'L’ingresso contiene x; i qubit ausiliari e quello del risultato valgono 0.':
    'The input contains x; the auxiliary qubits and that of the result are 0.',
  'Il blocco C calcola f(x) e lascia negli ausiliari, insieme al risultato, tutti i valori intermedi, indicati con g(x).':
    'The block C computes f(x) and leaves in the auxiliary qubits, together with the result, all the intermediate values, denoted by g(x).',
  'Una porta CNOT somma il risultato al registro di destinazione. Gli ausiliari sono ancora correlati con l’ingresso, e impedirebbero l’interferenza.':
    'A CNOT gate adds the result to the target register. The auxiliary qubits are still correlated with the input, and would prevent interference.',
  'Le porte inverse di C, eseguite nell’ordine opposto, riportano gli ausiliari a 0. Rimangono l’ingresso e il risultato.':
    'The inverse gates of C, performed in the opposite order, bring the auxiliary qubits back to 0. The input and the result remain.',
  // figures/circuits/deutsch.mjs
  'I segni prodotti dall’oracolo di Deutsch e le ampiezze dopo l’ultima porta':
    'The signs produced by Deutsch’s oracle and the amplitudes after the last gate',
  'Dopo l’oracolo': 'After the oracle',
  'Prima della misura': 'Before the measurement',
  '{0}: i segni sono {1} e {2}, e le ampiezze finali {3} e {4}.':
    '{0}: the signs are {1} and {2}, and the final amplitudes {3} and {4}.',
  ' L’esito 0 indica che la funzione è costante.': ' The outcome 0 indicates that the function is constant.',
  ' L’esito 1 indica che i due valori sono diversi.':
    ' The outcome 1 indicates that the two values are different.',
  // figures/circuits/pair.mjs
  'Le ampiezze dei quattro stati di base durante la preparazione di una coppia di Bell':
    'The amplitudes of the four basis states during the preparation of a Bell pair',
  'All’inizio entrambi i qubit valgono 0, e tutta l’ampiezza si trova nello stato 00.':
    'At the beginning both qubits are 0, and the whole amplitude is in the state 00.',
  'La porta H sul primo qubit ripartisce l’ampiezza fra 00 e 10.':
    'The H gate on the first qubit divides the amplitude between 00 and 10.',
  'La porta CNOT inverte il secondo qubit nel solo termine in cui il primo vale 1: l’ampiezza di 10 passa a 11. I due qubit sono ora entangled.':
    'The CNOT gate flips the second qubit only in the term in which the first is 1: the amplitude of 10 passes to 11. The two qubits are now entangled.',
  'La misura del primo qubit estrae un esito, qui 1, e lascia il solo termine 11: il valore del secondo qubit è determinato.':
    'The measurement of the first qubit draws an outcome, here 1, and leaves only the term 11: the value of the second qubit is determined.',
  // figures/engine/player.mjs
  Indietro: 'Back',
  Passo: 'Step',
  Pausa: 'Pause',
  Ricomincia: 'Start again',
  Avvia: 'Play',
  // figures/foundations/adder.mjs
  'Un semisommatore composto da una porta XOR e da una porta AND':
    'A half adder made of an XOR gate and an AND gate',
  Somma: 'Sum',
  Riporto: 'Carry',
  'Con a = {0} e b = {1} la porta XOR dà la cifra {2} e la porta AND dà il riporto {3}: la somma in base due è {4}{5}.':
    'With a = {0} and b = {1} the XOR gate gives the digit {2} and the AND gate gives the carry {3}: the sum in base two is {4}{5}.',
  // figures/foundations/automaton.mjs
  'Un automa a tre stati che riconosce i multipli di 3 scritti in base due':
    'An automaton with three states that recognizes the multiples of 3 written in base two',
  'Resto 0: accettazione': 'Remainder 0: accepting',
  'Parola letta': 'Word read',
  'L’automa parte dallo stato 0 e legge la parola 10010, cioè 18, una cifra alla volta.':
    'The automaton starts from the state 0 and reads the word 10010, that is 18, one digit at a time.',
  'Letta la cifra {0}, il numero diventa {1} e lo stato è {2}, il resto della divisione per 3.':
    'After the digit {0} the number becomes {1} and the state is {2}, the remainder of the division by 3.',
  ' La parola è accettata: 18 è un multiplo di 3.': ' The word is accepted: 18 is a multiple of 3.',
  // figures/foundations/channel.mjs
  Sorgente: 'Source',
  Codificatore: 'Encoder',
  Canale: 'Channel',
  Decodificatore: 'Decoder',
  Destinazione: 'Destination',
  'Lo schema di una comunicazione, dalla sorgente alla destinazione attraverso un canale disturbato':
    'The scheme of a communication, from the source to the destination through a noisy channel',
  Rumore: 'Noise',
  'La sorgente produce un bit, di valore 1.': 'The source produces a bit, whose value is 1.',
  'Il codificatore aggiunge ridondanza: ripete il bit tre volte.':
    'The encoder adds redundancy: it repeats the bit three times.',
  'Il canale altera una delle copie. Il destinatario ignora se sia accaduto e quale copia sia stata colpita.':
    'The channel alters one of the copies. The receiver does not know whether this has happened, nor which copy was hit.',
  'Il decodificatore riceve 101 e decide a maggioranza: un solo errore su tre copie viene corretto.':
    'The decoder receives 101 and decides by majority: a single error in three copies is corrected.',
  'La destinazione riceve il valore originario. Il prezzo è la velocità, ridotta a un terzo; Shannon dimostrò che esistono codici molto più economici.':
    'The destination receives the original value. The price is the rate, reduced to one third; Shannon proved that far more economical codes exist.',
  // figures/foundations/diagonal.mjs
  T: 'H',
  C: 'R',
  'Una tabella delle macchine e la riga ottenuta invertendo la diagonale':
    'A table of the machines and the row obtained by inverting the diagonal',
  'T: la macchina termina': 'H: the machine halts',
  'C: continua per sempre': 'R: it runs for ever',
  Diagonale: 'Diagonal',
  'Macchina D': 'Machine D',
  'Si supponga che un procedimento sappia riempire la tabella: la casella in riga i e colonna j dice se la macchina Mi termina quando riceve la descrizione di Mj.':
    'Suppose that a procedure can fill the table: the cell in row i and column j says whether the machine Mi halts when it is given the description of Mj.',
  'La diagonale raccoglie il comportamento di ciascuna macchina sulla propria descrizione.':
    'The diagonal collects the behaviour of each machine on its own description.',
  'Con quel procedimento si potrebbe costruire una macchina D che, ricevuta la descrizione di Mi, faccia l’opposto di ciò che fa Mi.':
    'With that procedure one could build a machine D that, given the description of Mi, does the opposite of what Mi does.',
  'La riga di D differisce dalla prima riga nella prima casella, dalla seconda nella seconda, e così di seguito: D non compare nella tabella.':
    'The row of D differs from the first row in the first cell, from the second in the second, and so on: D does not appear in the table.',
  'Poiché la tabella comprende per ipotesi tutte le macchine, D non può esistere, e con essa non può esistere il procedimento supposto.':
    'Since by hypothesis the table contains all the machines, D cannot exist, and neither can the procedure that was supposed.',
  // figures/foundations/entropy.mjs
  'L’entropia di una moneta in funzione della probabilità di testa':
    'The entropy of a coin as a function of the probability of heads',
  'Probabilità di testa': 'Probability of heads',
  'Entropia, in bit': 'Entropy, in bits',
  'Con una moneta equa ogni lancio fornisce un bit di informazione, il massimo possibile per due risultati.':
    'With a fair coin every toss gives one bit of information, the greatest amount that two results allow.',
  'Quando il risultato è certo l’entropia è nulla: l’esito non comunica niente che non si sapesse già.':
    'When the result is certain the entropy is zero: the outcome says nothing that was not already known.',
  'Se testa ha probabilità {0} l’entropia scende a {1} bit: una lunga serie di lanci si può descrivere con altrettanti bit per lancio.':
    'If heads has probability {0} the entropy falls to {1} bits: a long series of tosses can be described with that many bits per toss.',
  // figures/foundations/erasure.mjs
  'Una particella in una scatola, un setto e un pistone che la riporta a sinistra':
    'A particle in a box, a partition and a piston that brings it back to the left',
  Setto: 'Partition',
  Pistone: 'Piston',
  'Calore: almeno kT ln 2': 'Heat: at least kT ln 2',
  'La particella si trova a sinistra o a destra del setto, e la sua posizione rappresenta un bit, di valore 0 oppure 1. Qui vale 1.':
    'The particle lies on the left or on the right of the partition, and its position represents a bit, of value 0 or 1. Here it is 1.',
  'Rimosso il setto, la particella può muoversi in tutta la scatola: il valore precedente è perduto.':
    'Once the partition is removed, the particle can move in the whole box: the previous value is lost.',
  'Il pistone comprime il volume fino alla metà sinistra. Il lavoro compiuto, che a temperatura costante è almeno kT ln 2, viene ceduto all’ambiente come calore.':
    'The piston compresses the volume into the left half. The work done, which at constant temperature is at least kT ln 2, is given to the environment as heat.',
  'Rimesso il setto e ritirato il pistone, il bit vale 0 qualunque fosse il valore iniziale: due stati diversi hanno avuto lo stesso esito, e l’operazione è irreversibile.':
    'With the partition back in place and the piston withdrawn, the bit is 0 whatever its initial value was: two different states have had the same outcome, and the operation is irreversible.',
  // figures/foundations/growth.mjs
  'Il numero delle operazioni al crescere dell’ingresso, per tre leggi di crescita':
    'The number of operations as the input grows, for three laws of growth',
  'Dimensione dell’ingresso': 'Size of the input',
  'Con un ingresso di dimensione {0} i tre costi valgono {1}, {2} e {3} operazioni.':
    'With an input of size {0} the three costs are {1}, {2} and {3} operations.',
  'A un miliardo di operazioni al secondo, un ingresso di dimensione 100 richiede 10 microsecondi con la legge n² e circa quaranta mila miliardi di anni con la legge 2ⁿ.':
    'At a billion operations per second, an input of size 100 takes 10 microseconds with the law n² and about forty trillion years with the law 2ⁿ.',
  // figures/foundations/pad.mjs
  'Messaggio, chiave e cifrato come tre righe di bit': 'Message, key and ciphertext as three rows of bits',
  Messaggio: 'Message',
  Chiave: 'Key',
  Cifrato: 'Ciphertext',
  'Il messaggio è una stringa di otto bit.': 'The message is a string of eight bits.',
  'La chiave è una stringa della stessa lunghezza, scelta a caso e usata una volta sola.':
    'The key is a string of the same length, chosen at random and used only once.',
  'Il cifrato è lo XOR delle due righe, bit per bit. Chi possiede la chiave lo somma di nuovo e ritrova il messaggio.':
    'The ciphertext is the XOR of the two rows, bit by bit. Whoever has the key adds it again and recovers the message.',
  'Chi intercetta il solo cifrato può immaginare una chiave diversa, altrettanto probabile, che lo trasforma in un altro messaggio: il cifrato è compatibile con tutti i messaggi di quella lunghezza.':
    'Whoever intercepts the ciphertext alone can imagine a different key, equally likely, that turns it into another message: the ciphertext is compatible with every message of that length.',
  // figures/foundations/terraces.mjs
  'I quattro livelli della gerarchia di Chomsky': 'The four levels of the Chomsky hierarchy',
  'Ogni livello contiene quelli superiori: una macchina più potente riconosce tutti i linguaggi delle macchine più semplici.':
    'Every level contains those above it: a more powerful machine recognizes all the languages of the simpler ones.',
  Regolari: 'Regular',
  'Automa finito': 'Finite automaton',
  'I linguaggi regolari sono riconosciuti da un automa finito, la cui memoria si riduce allo stato in cui si trova.':
    'The regular languages are recognized by a finite automaton, whose only memory is the state in which it is.',
  'Liberi dal contesto': 'Context-free',
  'Automa a pila': 'Pushdown automaton',
  'Aggiungendo una pila si riconoscono i linguaggi liberi dal contesto, come quello delle parentesi bilanciate.':
    'By adding a stack one recognizes the context-free languages, such as that of balanced brackets.',
  'Dipendenti dal contesto': 'Context-sensitive',
  'Nastro limitato': 'Bounded tape',
  'I linguaggi dipendenti dal contesto richiedono un nastro di lunghezza proporzionale a quella dell’ingresso.':
    'The context-sensitive languages require a tape whose length is proportional to that of the input.',
  'Ricorsivamente enumerabili': 'Recursively enumerable',
  'Macchina di Turing': 'Turing machine',
  'Una macchina di Turing, con un nastro illimitato, riconosce i linguaggi ricorsivamente enumerabili. Oltre questo livello non si conosce alcun procedimento effettivo.':
    'A Turing machine, with an unlimited tape, recognizes the recursively enumerable languages. Beyond this level no effective procedure is known.',
  'Le classi di complessità P, NP, PSPACE ed EXP': 'The complexity classes P, NP, PSPACE and EXP',
  'Le quattro classi sono contenute l’una nell’altra. È dimostrato che P è diversa da EXP, sicché almeno una delle inclusioni è propria, ma non si sa quale.':
    'The four classes are contained in one another. P is known to be different from EXP, so that at least one of the inclusions is proper; which one is unknown.',
  'Tempo polinomiale': 'Polynomial time',
  'P raccoglie i problemi risolubili in tempo polinomiale, come la ricerca di un cammino in un grafo o il test di primalità.':
    'P collects the problems that can be solved in polynomial time, such as finding a path in a graph or testing whether a number is prime.',
  'Soluzioni verificabili': 'Verifiable solutions',
  'In NP una soluzione proposta si verifica in tempo polinomiale: vi appartengono la soddisfacibilità delle formule e la fattorizzazione.':
    'In NP a proposed solution is verified in polynomial time: the satisfiability of formulas and factoring belong to it.',
  'Memoria polinomiale': 'Polynomial memory',
  'PSPACE limita la memoria e lascia libero il tempo: comprende la ricerca di una strategia vincente in molti giochi.':
    'PSPACE bounds the memory and leaves the time free: it includes the search for a winning strategy in many games.',
  'Tempo esponenziale': 'Exponential time',
  'EXP ammette un tempo esponenziale, sufficiente a esaminare tutte le configurazioni di una memoria polinomiale.':
    'EXP allows exponential time, enough to examine all the configurations of a polynomial memory.',
  'Le classi P, BPP, BQP e PSPACE': 'The classes P, BPP, BQP and PSPACE',
  'Le quattro classi della relazione (1), dalla più ristretta alla più ampia. Di nessuna inclusione si sa dimostrare che sia propria.':
    'The four classes of relation (1), from the narrowest to the widest. None of the inclusions has been proved to be proper.',
  Deterministico: 'Deterministic',
  'P: tempo polinomiale, senza ricorso al caso.': 'P: polynomial time, without any use of chance.',
  Probabilistico: 'Probabilistic',
  'BPP: la macchina può estrarre bit a caso e sbagliare con probabilità limitata. Si congettura che coincida con P.':
    'BPP: the machine can draw random bits and be wrong with bounded probability. It is conjectured to coincide with P.',
  Quantistico: 'Quantum',
  'BQP: un calcolatore quantistico simula ogni calcolo probabilistico e, secondo le congetture correnti, risolve problemi che un calcolatore classico non può affrontare.':
    'BQP: a quantum computer simulates every probabilistic computation and, according to current conjectures, solves problems that are out of reach for a classical one.',
  'PSPACE: le probabilità di un circuito quantistico si calcolano sommando un cammino alla volta, con poca memoria e molto tempo.':
    'PSPACE: the probabilities of a quantum circuit are calculated by adding one path at a time, with little memory and much time.',
  // figures/foundations/turing.mjs
  'si sposta a sinistra': 'moves left',
  'resta ferma': 'stays where it is',
  'si sposta a destra': 'moves right',
  'Il nastro contiene il numero 1011. La testina si trova sulla prima cifra e la macchina è nello stato A.':
    'The tape contains the number 1011. The head is on the first digit and the machine is in the state A.',
  'Nello stato {0} la macchina legge {1}, scrive {2}, {3} e passa allo stato {4}.':
    'In the state {0} the machine reads {1}, writes {2}, {3} and goes to the state {4}.',
  ' Il nastro contiene ora 1100, il successore di 1011, e il calcolo termina.':
    ' The tape now contains 1100, the successor of 1011, and the computation ends.',
  'Una macchina di Turing con il nastro, la testina e la tabella delle regole':
    'A Turing machine with its tape, its head and the table of the rules',
  'Testina e stato': 'Head and state',
  Nastro: 'Tape',
  Regole: 'Rules',
  // figures/hidden/candidates.mjs
  'Le sette stringhe possibili e quelle escluse da ciascuna lettura':
    'The seven possible strings and those that each reading excludes',
  'Stringhe s ancora possibili': 'Strings s still possible',
  'Prima delle letture sono possibili sette stringhe, tutte tranne quella nulla.':
    'Before the readings seven strings are possible, all of them except the null one.',
  'La lettura y = {0} impone s · y = 0: restano {1}.':
    'The reading y = {0} requires s · y = 0: the strings left are {1}.',
  'La lettura y = {0} impone s · y = 0: resta soltanto {1}, che è la stringa cercata.':
    'The reading y = {0} requires s · y = 0: only {1} is left, and it is the string we are looking for.',
  // figures/hidden/collisions.mjs
  'Gli otto ingressi della funzione e i valori scoperti con una interrogazione alla volta':
    'The eight inputs of the function and the values found with one query at a time',
  'Gli otto ingressi sono ripartiti in quattro coppie, ma chi interroga la funzione ignora quali siano.':
    'The eight inputs are divided into four pairs, which are unknown to whoever queries the function.',
  'Interrogazione {0}: f({1}) = {2}.': 'Query {0}: f({1}) = {2}.',
  ' Nessun valore si è ancora ripetuto, e si può soltanto escludere che s sia la differenza fra due degli ingressi esaminati.':
    ' No value has been repeated yet, and all that can be excluded is that s is the difference of two of the inputs examined.',
  ' Il valore era già comparso per l’ingresso 000: la collisione rivela la stringa.':
    ' The value had already appeared for the input 000: the collision reveals the string.',
  // figures/hidden/oracle.mjs
  'Un oracolo interrogato con un ingresso alla volta e con una sovrapposizione':
    'An oracle queried with one input at a time and with a superposition',
  Oracolo: 'Oracle',
  'L’oracolo riceve un ingresso x e restituisce la coppia formata da x e da f(x), qui la congiunzione delle due cifre.':
    'The oracle receives an input x and returns the pair formed by x and f(x), here the conjunction of the two digits.',
  'Un procedimento classico lo interroga con un ingresso per volta: per x = 01 ottiene f(x) = 0.':
    'A classical procedure queries it with one input at a time: for x = 01 it obtains f(x) = 0.',
  'Un’altra interrogazione, con x = 11, dà f(x) = 1. Ogni valore richiede una consultazione.':
    'Another query, with x = 11, gives f(x) = 1. Every value requires a query.',
  'Un procedimento quantistico può interrogarlo con la sovrapposizione dei quattro ingressi: lo stato in uscita contiene le quattro coppie.':
    'A quantum procedure can query it with the superposition of the four inputs: the state that comes out contains the four pairs.',
  'La misura ne conserva una sola, estratta a caso. L’informazione su tutti i valori si perde, se prima non si fanno interferire i termini.':
    'The measurement keeps only one of them, drawn at random. The information about all the values is lost, unless the terms are first made to interfere.',
  // figures/hidden/signs.mjs
  'Le otto ampiezze del registro durante l’algoritmo di Bernstein e Vazirani':
    'The eight amplitudes of the register during the algorithm of Bernstein and Vazirani',
  'Ampiezza positiva': 'Positive amplitude',
  'Ampiezza negativa': 'Negative amplitude',
  'Dopo le prime porte di Hadamard le otto ampiezze sono uguali, e una misura darebbe ogni stringa con la stessa probabilità.':
    'After the first Hadamard gates the eight amplitudes are equal, and a measurement would give every string with the same probability.',
  'L’oracolo cambia il segno delle ampiezze per le quali s · x = 1. I moduli restano uguali, e con essi le probabilità.':
    'The oracle changes the sign of the amplitudes for which s · x = 1. The moduli stay the same, and so do the probabilities.',
  'La porta di Hadamard sul primo qubit somma e sottrae le ampiezze delle etichette che differiscono per la prima cifra: metà di esse si annulla.':
    'The Hadamard gate on the first qubit adds and subtracts the amplitudes of the labels that differ in the first digit: half of them vanish.',
  'La porta sul secondo qubit compie la stessa operazione sulla cifra centrale e concentra lo stato su due etichette.':
    'The gate on the second qubit does the same with the middle digit and concentrates the state on two labels.',
  'La terza porta lascia una sola ampiezza diversa da zero, uguale a 1: la misura restituisce la stringa 101 con certezza.':
    'The third gate leaves a single amplitude different from zero, equal to 1: the measurement returns the string 101 with certainty.',
  // figures/mathematics/averages.mjs
  'La media dei risultati al crescere del numero delle misure':
    'The mean of the results as the number of measurements grows',
  'Numero delle misure': 'Number of measurements',
  'Valore atteso': 'Expected value',
  'Deviazione standard della media': 'Standard deviation of the mean',
  'La prima misura fornisce uno dei due valori possibili, qui {0}. Il valore atteso è {1}, che nessuna singola misura può restituire.':
    'The first measurement gives one of the two possible values, here {0}. The expected value is {1}, which no single measurement can return.',
  'Dopo {0} misure la media è {1}, e la sua deviazione standard {2}.':
    'After {0} measurements the mean is {1}, and its standard deviation {2}.',
  // figures/mathematics/magnets.mjs
  'Una successione di magneti che dividono un fascio di particelle':
    'A sequence of magnets that divide a beam of particles',
  Fascio: 'Beam',
  'Il primo magnete divide il fascio in due parti uguali secondo la componente z. Quella inferiore viene fermata.':
    'The first magnet divides the beam into two equal parts according to the z component. The lower one is stopped.',
  'Un secondo magnete con la stessa orientazione devia verso l’alto tutte le particelle: la misura ripetuta conferma il risultato della prima.':
    'A second magnet with the same orientation deflects all the particles upwards: the repeated measurement confirms the result of the first.',
  'Un magnete orientato secondo x divide di nuovo il fascio a metà, perché lo stato di componente z definita è una sovrapposizione dei due stati di componente x.':
    'A magnet oriented along x divides the beam in half again, because the state with a definite z component is a superposition of the two states with a definite x component.',
  'Un terzo magnete, orientato ancora secondo z, trova entrambi i risultati con uguale frequenza: la misura della componente x ha cancellato quanto si sapeva della componente z.':
    'A third magnet, again oriented along z, finds both results with equal frequency: the measurement of the x component has erased what was known of the z component.',
  // figures/mathematics/product.mjs
  ' Le ampiezze in uscita sono {0} e {1}.': ' The output amplitudes are {0} and {1}.',
  'La matrice della porta H applicata a uno stato, colonna per colonna':
    'The matrix of the H gate applied to a state, column by column',
  'Matrice H': 'Matrix H',
  'Ampiezze in ingresso': 'Input amplitudes',
  'Ampiezze in uscita': 'Output amplitudes',
  'L’ingresso |0⟩ seleziona la prima colonna della matrice, che compare in uscita: le due ampiezze valgono 1/√2.':
    'The input |0⟩ selects the first column of the matrix, which appears at the output: the two amplitudes are 1/√2.',
  'L’ingresso |1⟩ seleziona la seconda colonna, il cui ultimo elemento è negativo.':
    'The input |1⟩ selects the second column, whose last element is negative.',
  'Con entrambe le ampiezze in ingresso le colonne si combinano: nella prima riga i contributi si sommano, nella seconda si elidono, e il risultato è |0⟩.':
    'With both amplitudes at the input the columns combine: in the first row the contributions add up, in the second they cancel, and the result is |0⟩.',
  'Cambiando segno alla seconda ampiezza i ruoli delle righe si scambiano, e il risultato è |1⟩.':
    'When the second amplitude changes sign the rows exchange their roles, and the result is |1⟩.',
  // figures/mathematics/squares.mjs
  'Uno stato nel piano delle ampiezze, con i quadrati costruiti sulle due proiezioni':
    'A state in the plane of the amplitudes, with the squares built on the two projections',
  'Ampiezze {0} e {1}. Le aree dei quadrati, {2} e {3}, sono le probabilità dei due esiti, e la loro somma è uguale a 1 per il teorema di Pitagora.':
    'Amplitudes {0} and {1}. The areas of the squares, {2} and {3}, are the probabilities of the two outcomes, and their sum is equal to 1 by the theorem of Pythagoras.',
  // figures/mathematics/tensor.mjs
  'Le quattro ampiezze di due qubit disposte in una tabella':
    'The four amplitudes of two qubits arranged in a table',
  'Ampiezze di a': 'Amplitudes of a',
  'Ampiezze di b': 'Amplitudes of b',
  'Nessun fattore': 'No factors',
  'I qubit sono indipendenti, con ampiezze ({0}) e ({1}). Ogni casella è il prodotto della riga per la colonna: {2}.':
    'The qubits are independent, with amplitudes ({0}) and ({1}). Every cell is the product of the row and the column: {2}.',
  'Nella coppia di Bell le ampiezze sono {0}. Il prodotto delle caselle sulla diagonale è 1/2, quello delle altre due è nullo, e non esistono due fattori che diano la tabella.':
    'In the Bell pair the amplitudes are {0}. The product of the cells on the diagonal is 1/2, that of the other two is zero, and there are no two factors that give the table.',
  // figures/phenomena/bloch.mjs
  'La sfera di Bloch con lo stato di un qubit rappresentato da una freccia':
    'The Bloch sphere with the state of a qubit represented by an arrow',
  'Lo stato |0⟩ è il polo superiore della sfera. La lettura restituisce 0 con certezza.':
    'The state |0⟩ is the upper pole of the sphere. The reading returns 0 with certainty.',
  'La porta H ruota la freccia di mezzo giro attorno a un asse obliquo e la porta sull’equatore, nel punto |+⟩: la lettura darebbe 0 con probabilità {0}.':
    'The H gate rotates the arrow by half a turn around an oblique axis and takes it to the equator, at the point |+⟩: the reading would give 0 with probability {0}.',
  'La porta S ruota la freccia di un quarto di giro attorno all’asse verticale. L’altezza rimane la stessa, e con essa la probabilità {0}; è cambiata la fase relativa.':
    'The S gate rotates the arrow by a quarter of a turn around the vertical axis. The height stays the same, and with it the probability {0}; the relative phase has changed.',
  'Una seconda porta S conduce al punto |−⟩, opposto a |+⟩. Una lettura diretta non distinguerebbe i due stati.':
    'A second S gate leads to the point |−⟩, opposite to |+⟩. A direct reading would not distinguish the two states.',
  'Un’altra porta H trasforma la differenza di fase in una differenza di altezza: dal punto |−⟩ la freccia giunge a |1⟩, e la lettura restituisce 1 con certezza.':
    'Another H gate turns the difference of phase into a difference of height: from the point |−⟩ the arrow reaches |1⟩, and the reading returns 1 with certainty.',
  // figures/phenomena/cryostat.mjs
  'I piani di un refrigeratore a diluizione, con il processore appeso all’ultimo':
    'The plates of a dilution refrigerator, with the processor hanging from the last one',
  'L’impulso a microonde che comanda una porta parte dall’elettronica a temperatura ambiente e scende lungo un cavo.':
    'The microwave pulse that drives a gate leaves the electronics at room temperature and goes down along a cable.',
  'Il primo piano, a circa 50 kelvin, intercetta la maggior parte del calore che proviene dall’esterno.':
    'The first plate, at about 50 kelvin, intercepts most of the heat that comes from outside.',
  'Il secondo è alla temperatura dell’elio liquido, 4 kelvin. Il cavo contiene attenuatori che riducono, insieme al segnale, il rumore termico che lo accompagna.':
    'The second is at the temperature of liquid helium, 4 kelvin. The cable contains attenuators that reduce, together with the signal, the thermal noise that comes with it.',
  'Sotto 1 kelvin il freddo è prodotto facendo passare l’elio-3 da una fase liquida ricca a una diluita in elio-4.':
    'Below 1 kelvin the cold is produced by making helium-3 pass from a rich liquid phase to one diluted in helium-4.',
  'A 100 millikelvin il segnale viene attenuato un’altra volta.':
    'At 100 millikelvin the signal is attenuated once more.',
  'Il processore si trova a circa 15 millikelvin. A 5 gigahertz, la frequenza tipica di un qubit superconduttore, il numero medio di fotoni termici è inferiore a uno su un milione, e il qubit rimane nello stato fondamentale finché un impulso non lo modifica.':
    'The processor is at about 15 millikelvin. At 5 gigahertz, the typical frequency of a superconducting qubit, the mean number of thermal photons is less than one in a million, and the qubit stays in the ground state until a pulse changes it.',
  // figures/phenomena/environment.mjs
  'Un qubit circondato da particelle che ne registrano in parte lo stato':
    'A qubit surrounded by particles that record part of its state',
  'Contrasto dell’interferenza': 'Contrast of the interference',
  Ambiente: 'Environment',
  'Il qubit è in una sovrapposizione, e le particelle circostanti non hanno ancora interagito con esso. Un’interferenza avrebbe il massimo contrasto.':
    'The qubit is in a superposition, and the surrounding particles have not yet interacted with it. An interference would have the greatest contrast.',
  'La prima particella assume due stati leggermente diversi secondo il valore del qubit. La loro sovrapposizione è {0}, e il contrasto si riduce nella stessa misura.':
    'The first particle takes two slightly different states according to the value of the qubit. Their overlap is {0}, and the contrast is reduced to the same extent.',
  'Dopo {0} incontri il contrasto è il prodotto delle singole sovrapposizioni, {1}.':
    'After {0} meetings the contrast is the product of the single overlaps, {1}.',
  'Dopo {0} incontri rimane il {1}. La diminuzione è esponenziale nel numero delle particelle, e in un corpo macroscopico esse sono innumerevoli.':
    'After {0} meetings {1} is left. The decrease is exponential in the number of particles, and in a macroscopic body they are countless.',
  // figures/phenomena/fringes.mjs
  'Uno schermo dietro due fenditure, con i punti di arrivo delle particelle':
    'A screen behind two slits, with the points of arrival of the particles',
  Schermo: 'Screen',
  'Due fenditure': 'Two slits',
  'Una sorgente molto debole invia una particella per volta verso una parete con due fenditure. Lo schermo registra il punto in cui ciascuna arriva.':
    'A very weak source sends one particle at a time towards a wall with two slits. The screen records the point at which each one arrives.',
  'Dopo {0} arrivi i punti sembrano disposti a caso. Ogni particella lascia una traccia localizzata e indivisa.':
    'After {0} arrivals the points seem to be placed at random. Every particle leaves a localized and undivided trace.',
  'Dopo {0} arrivi alcune zone risultano più popolate di altre.':
    'After {0} arrivals some areas are more populated than others.',
  'Dopo {0} arrivi si riconoscono le frange. La curva è la distribuzione prevista: descrive l’insieme degli arrivi, e il punto in cui cadrà la prossima particella rimane imprevedibile.':
    'After {0} arrivals the fringes can be recognized. The curve is the expected distribution: it describes the arrivals as a whole, and the point where the next particle will fall remains unpredictable.',
  // figures/phenomena/interferometer.mjs
  'Un interferometro con due divisori, due specchi e due rivelatori':
    'An interferometer with two splitters, two mirrors and two detectors',
  Divisore: 'Splitter',
  'Uscita 0': 'Exit 0',
  'Uscita 1': 'Exit 1',
  Ritardo: 'Delay',
  'Il primo divisore ripartisce la particella fra due cammini, il secondo li ricongiunge. Due rivelatori registrano l’uscita.':
    'The first splitter divides the particle between two paths, the second brings them together. Two detectors record the exit.',
  'Con i cammini di uguale lunghezza la particella esce sempre dall’uscita 0: i due contributi all’uscita 1 hanno segno opposto e si elidono.':
    'With paths of equal length the particle always leaves by exit 0: the two contributions to exit 1 have opposite signs and cancel.',
  'Un ritardo di 90° su uno dei cammini rende le due uscite equiprobabili.':
    'A delay of 90° on one of the paths makes the two exits equally probable.',
  'Con un ritardo di 180° i ruoli si scambiano e la particella esce sempre dall’uscita 1, benché il ritardo non abbia modificato la probabilità di alcun cammino.':
    'With a delay of 180° the roles are exchanged and the particle always leaves by exit 1, although the delay has not changed the probability of any path.',
  'Se un cammino viene chiuso, metà delle particelle è assorbita e le altre si dividono in parti uguali. L’uscita 1, prima irraggiungibile a cammini uguali, riceve ora un quarto delle particelle.':
    'If a path is closed, half of the particles are absorbed and the others divide into equal parts. Exit 1, which could not be reached with equal paths, now receives a quarter of the particles.',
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
  Fondamenti: 'Foundations',
  'I fondamenti classici': 'The classical foundations',
  'Macchine, linguaggi, complessità, informazione.': 'Machines, languages, complexity, information.',
  'La teoria classica del calcolo da cui muove quella quantistica: la macchina di Turing e i suoi limiti, i circuiti e il costo dell’irreversibilità, le classi di complessità, l’entropia e il segreto.':
    'The classical theory of computation, from which the quantum one moves: the Turing machine and its limits, circuits and the cost of irreversibility, complexity classes, entropy and secrecy.',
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
