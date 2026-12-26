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
  // figures/foundations/history.mjs
  'Church e Turing definiscono la calcolabilità e dimostrano che esistono problemi privi di soluzione algoritmica.':
    'Church and Turing define computability and prove that there are problems without an algorithmic solution.',
  'Shannon misura l’informazione e ne stabilisce i limiti di compressione e di trasmissione.':
    'Shannon measures information and establishes the limits of its compression and transmission.',
  'Bennett dimostra che ogni calcolo si può rendere reversibile; pochi anni prima Cook aveva individuato i problemi NP-completi.':
    'Bennett proves that every computation can be made reversible; a few years earlier Cook had identified the NP-complete problems.',
  'Deutsch definisce il calcolatore quantistico universale, tre anni dopo l’osservazione di Feynman sulla simulazione dei sistemi fisici.':
    'Deutsch defines the universal quantum computer, three years after Feynman’s observation on the simulation of physical systems.',
  'Shor fattorizza gli interi in tempo polinomiale; nel biennio seguente si aggiungono i codici di correzione e l’algoritmo di Grover.':
    'Shor factors integers in polynomial time; the correcting codes and Grover’s algorithm follow in the next two years.',
  'Regev fonda un cifrario sulle equazioni con errori, per le quali non si conosce un attacco quantistico efficiente.':
    'Regev founds a cipher on equations with errors, for which no efficient quantum attack is known.',
  'Il NIST pubblica i primi standard post-quantum, e un codice di superficie mostra errori logici che diminuiscono al crescere delle dimensioni.':
    'NIST publishes the first post-quantum standards, and a surface code shows logical errors that decrease as its size grows.',
  'Sette tappe della storia del calcolo, dal 1936 al 2024':
    'Seven stages in the history of computation, from 1936 to 2024',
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
  // figures/lattices/bases.mjs
  'Un reticolo di punti descritto da una base corta e da una base lunga':
    'A lattice of points described by a short basis and by a long basis',
  'Base corta': 'Short basis',
  'Base lunga': 'Long basis',
  'Punto disturbato': 'Disturbed point',
  'I vettori della base corta sono quasi perpendicolari. Le loro combinazioni a coefficienti interi danno tutti i punti del reticolo.':
    'The vectors of the short basis are almost perpendicular. Their combinations with integer coefficients give all the points of the lattice.',
  'Una base lunga genera gli stessi punti, con vettori quasi paralleli.':
    'A long basis generates the same points, with almost parallel vectors.',
  'Un punto del reticolo viene spostato di poco. Si chiede di ritrovare quello più vicino.':
    'A point of the lattice is moved a little. The task is to find the nearest one again.',
  'Scrivendo la posizione nelle coordinate della base corta e arrotondandole agli interi si ottiene il punto corretto.':
    'By writing the position in the coordinates of the short basis and rounding them to integers one obtains the correct point.',
  'Lo stesso procedimento con la base lunga conduce a un punto lontano: un piccolo spostamento modifica di molto le coordinate.':
    'The same procedure with the long basis leads to a distant point: a small displacement changes the coordinates a great deal.',
  // figures/lattices/clock.mjs
  'I numeri modulo 97 disposti lungo una circonferenza, con le zone dei due valori del bit':
    'The numbers modulo 97 arranged along a circle, with the zones of the two values of the bit',
  'modulo 97': 'modulo 97',
  'Zona del bit 0': 'Zone of the bit 0',
  'Zona del bit 1': 'Zone of the bit 1',
  'Per il bit 1 chi cifra aggiunge 48, la metà di 97, e il risultato cade nel punto opposto.':
    'For the bit 1 the sender adds 48, half of 97, and the result falls on the opposite point.',
  'Senza errori la sottrazione del segreto lascia 0 per il bit 0.':
    'Without errors the subtraction of the secret leaves 0 for the bit 0.',
  'Con errori piccoli, la cui somma è {0}, il risultato è {1}: si sposta di poco e resta nella zona del bit {2}.':
    'With small errors, whose sum is {0}, the result is {1}: it moves a little and stays in the zone of the bit {2}.',
  'Se gli errori sono troppo grandi la loro somma, qui {0}, supera un quarto di 97, e il bit {1} viene letto come {2}.':
    'If the errors are too large their sum, here {0}, exceeds a quarter of 97, and the bit {1} is read as {2}.',
  // figures/lattices/waiting.mjs
  'La durata del segreto e della migrazione a confronto con il tempo disponibile':
    'The duration of the secret and of the migration compared with the time available',
  'Migrazione, y': 'Migration, y',
  'Durata del segreto, x': 'Life of the secret, x',
  'Attesa della macchina, z': 'Wait for the machine, z',
  Anni: 'Years',
  'Se la migrazione è già avvenuta, con x = {0} e z = {1} il segreto dura quanto serve. Ridurre y è l’unico intervento che dipenda da chi custodisce i dati.':
    'If the migration has already taken place, with x = {0} and z = {1} the secret lasts as long as needed. Reducing y is the only action that depends on whoever keeps the data.',
  'Con x = {0}, y = {1} e z = {2} la somma supera l’attesa: gli ultimi messaggi cifrati con il vecchio sistema restano esposti per {3} anni.':
    'With x = {0}, y = {1} and z = {2} the sum exceeds the wait: the last messages encrypted with the old system remain exposed for {3} years.',
  'Con x = {0}, y = {1} e z = {2} anni anche l’ultimo messaggio cifrato con il vecchio sistema perde valore prima che la macchina esista.':
    'With x = {0}, y = {1} and z = {2} years even the last message encrypted with the old system loses its value before the machine exists.',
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
  // figures/periods/comb.mjs
  'Le ampiezze del registro degli esponenti durante la ricerca del periodo di 2ˣ modulo 15':
    'The amplitudes of the register of the exponents during the search for the period of 2ˣ modulo 15',
  'I sedici esponenti hanno la stessa ampiezza, e ciascuno è legato al resto di 2ˣ modulo 15. I quattro colori corrispondono ai resti 1, 2, 4 e 8.':
    'The sixteen exponents have the same amplitude, and each is bound to the remainder of 2ˣ modulo 15. The four colours correspond to the remainders 1, 2, 4 and 8.',
  'Se la lettura del secondo registro dà il resto 4, rimangono gli esponenti 2, 6, 10 e 14: distano fra loro quanto il periodo, ma il punto di partenza dipende dal resto letto.':
    'If the reading of the second register gives the remainder 4, the exponents 2, 6, 10 and 14 are left: they are as far apart as the period, while the starting point depends on the remainder read.',
  'La trasformata di Fourier concentra le ampiezze sui multipli di 16/4 = 4.':
    'The Fourier transform concentrates the amplitudes on the multiples of 16/4 = 4.',
  'Con il resto 8 gli esponenti rimasti sono 3, 7, 11 e 15.':
    'With the remainder 8 the exponents left are 3, 7, 11 and 15.',
  'La trasformata ha i medesimi massimi: lo spostamento della serie modifica le fasi e lascia invariati i moduli.':
    'The transform has the same maxima: the shift of the series changes the phases and leaves the moduli unchanged.',
  // figures/periods/cycle.mjs
  'Le potenze di 13 modulo 15 disposte lungo un ciclo': 'The powers of 13 modulo 15 arranged along a cycle',
  '× 13 modulo 15': '× 13 modulo 15',
  Unità: 'Unit',
  '13 elevato a {0} dà resto {1}: è il messaggio, perché 3 è l’inverso dell’esponente pubblico 3 modulo 4.':
    '13 to the power {0} gives remainder {1}: it is the message, because 3 is the inverse of the public exponent 3 modulo 4.',
  '13 elevato a {0} dà resto 1, e la successione ricomincia. Il periodo è {1}, ed è questo il numero che il circuito quantistico determina.':
    '13 to the power {0} gives remainder 1, and the sequence starts again. The period is {1}, and it is the number that the quantum circuit determines.',
  '13 elevato a {0} dà resto {1}.': '13 to the power {0} gives remainder {1}.',
  'Il cifrato intercettato è 13. Moltiplicandolo ripetutamente per sé stesso modulo 15 si percorre un ciclo.':
    'The intercepted ciphertext is 13. Multiplying it repeatedly by itself modulo 15 one goes round a cycle.',
  // figures/periods/fractions.mjs
  'Un rettangolo di lati 16 e 11 riempito con quadrati': 'A rectangle of sides 16 and 11 filled with squares',
  'Lato 11': 'Side 11',
  'La lettura 11 su 16 dà la frazione 11/16, rappresentata da un rettangolo di lati 16 e 11.':
    'The reading 11 out of 16 gives the fraction 11/16, represented by a rectangle of sides 16 and 11.',
  'Nel rettangolo entra un quadrato di lato 11: il primo termine è 1, e l’approssimazione corrispondente è 1/1.':
    'One square of side 11 fits in the rectangle: the first term is 1, and the corresponding approximation is 1/1.',
  'Nella parte rimasta, di lati 5 e 11, entrano due quadrati di lato 5. Il secondo termine è 2, e l’approssimazione 1/(1 + 1/2) = 2/3 ha denominatore 3, che è il periodo.':
    'In the part that is left, of sides 5 and 11, two squares of side 5 fit. The second term is 2, and the approximation 1/(1 + 1/2) = 2/3 has denominator 3, which is the period.',
  'Rimane una striscia di lati 5 e 1, che contiene cinque quadrati: il terzo termine è 5 e si ritrova la frazione 11/16, il cui denominatore è troppo grande per essere un periodo modulo 7.':
    'A strip of sides 5 and 1 is left, which contains five squares: the third term is 5 and the fraction 11/16 is found again, whose denominator is too large to be a period modulo 7.',
  // figures/periods/phasors.mjs
  'Le otto ampiezze della trasformata di Fourier di uno stato di base':
    'The eight amplitudes of the Fourier transform of a basis state',
  'Fase dell’ampiezza': 'Phase of the amplitude',
  'Etichetta y': 'Label y',
  'Con l’ingresso x = 0 le otto ampiezze hanno la stessa fase.':
    'With the input x = 0 the eight amplitudes have the same phase.',
  'Con l’ingresso x = 1 la fase avanza di {0}° da un’etichetta alla successiva, e compie un giro lungo il registro. I moduli sono tutti uguali.':
    'With the input x = 1 the phase advances by {0}° from one label to the next, and makes one turn along the register. The moduli are all equal.',
  'Con l’ingresso x = {0} l’avanzamento è di {1}°, e i giri sono {2}.':
    'With the input x = {0} the advance is {1}°, and the turns are {2}.',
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
  // figures/protocols/exchange.mjs
  'La codifica superdensa: due bit trasmessi inviando un solo qubit':
    'Dense coding: two bits transmitted by sending a single qubit',
  'Messaggio letto: 11': 'Message read: 11',
  'Una sorgente produce una coppia di Bell e ne invia una metà ad Alice, l’altra a Bob. La coppia non contiene ancora alcun messaggio.':
    'A source produces a Bell pair and sends one half to Alice, the other to Bob. The pair does not yet contain any message.',
  'Alice codifica due bit applicando al solo qubit a una di quattro operazioni: per il messaggio 11 le porte X e Z.':
    'Alice encodes two bits by applying one of four operations to the qubit a alone: for the message 11 the gates X and Z.',
  'Alice invia a Bob il proprio qubit. È l’unico oggetto che viene trasmesso dopo la scelta del messaggio.':
    'Alice sends her own qubit to Bob. It is the only object that is transmitted after the choice of the message.',
  'Bob misura i due qubit insieme, e distingue con certezza i quattro stati possibili della coppia: ottiene entrambi i bit.':
    'Bob measures the two qubits together, and distinguishes with certainty the four possible states of the pair: he obtains both bits.',
  'Il teletrasporto: uno stato trasferito con una coppia di Bell e due bit':
    'Teleportation: a state transferred with a Bell pair and two bits',
  'Alice possiede il qubit m in uno stato ψ che ignora. Alice e Bob condividono una coppia di Bell, formata dai qubit a e b.':
    'Alice has the qubit m in a state ψ that she does not know. Alice and Bob share a Bell pair, formed by the qubits a and b.',
  'Alice misura insieme m e a. La misura ha quattro esiti equiprobabili, distrugge lo stato di m e consuma la coppia.':
    'Alice measures m and a together. The measurement has four equally probable outcomes, destroys the state of m and consumes the pair.',
  'Il qubit di Bob si trova ora nello stato ψ, alterato da un’operazione che dipende dall’esito. Prima di conoscerlo Bob non può ricavarne alcuna informazione.':
    'Bob’s qubit is now in the state ψ, altered by an operation that depends on the outcome. Before knowing it Bob can obtain no information.',
  'Alice comunica i due bit dell’esito, qui 10, su un canale ordinario.':
    'Alice communicates the two bits of the outcome, here 10, over an ordinary channel.',
  'Bob applica la correzione indicata dai due bit, qui la porta Z, e il suo qubit assume lo stato ψ. L’originale non esiste più.':
    'Bob applies the correction indicated by the two bits, here the Z gate, and his qubit takes the state ψ. The original no longer exists.',
  // figures/protocols/photons.mjs
  'Otto trasmissioni del protocollo BB84, dai bit di Alice alla chiave comune':
    'Eight transmissions of the BB84 protocol, from the bits of Alice to the common key',
  'Bit di Alice': 'Bits of Alice',
  'Base di Alice': 'Bases of Alice',
  'Base di Bob': 'Bases of Bob',
  'Bit di Bob': 'Bits of Bob',
  'Alice estrae a caso otto bit e otto basi, e prepara un qubit per ciascuna coppia.':
    'Alice draws eight bits and eight bases at random, and prepares a qubit for each pair.',
  'I qubit raggiungono Bob, che li misura in basi scelte anch’esse a caso. Dove le basi sono diverse l’esito è casuale.':
    'The qubits reach Bob, who measures them in bases that are also chosen at random. Where the bases differ the outcome is random.',
  'Alice e Bob annunciano le basi e scartano le trasmissioni in cui sono diverse. I {0} bit rimasti coincidono e formano la chiave.':
    'Alice and Bob announce the bases and discard the transmissions in which they differ. The {0} bits left coincide and form the key.',
  'Nella seconda esecuzione Eve misura i qubit durante il tragitto e ne invia di nuovi, senza conoscere le basi.':
    'In the second run Eve measures the qubits on the way and sends new ones, without knowing the bases.',
  'Le basi annunciate sono le stesse, ma {0} dei {1} bit conservati sono ora errati, qui indicati in rosso. In media lo è un bit su quattro, e il confronto di un campione rivela l’intercettazione.':
    'The bases announced are the same, and yet {0} of the {1} bits kept are now wrong, shown here in red. On average one bit in four is, and the comparison of a sample reveals the interception.',
  // figures/protocols/steane.mjs
  'I sette qubit del codice di Steane e i tre controlli che li ricoprono':
    'The seven qubits of the Steane code and the three checks that cover them',
  'Controllo M2': 'Check M2',
  'Controllo M1': 'Check M1',
  'Controllo M0': 'Check M0',
  'Ogni controllo misura la parità dei quattro qubit di una regione. Senza errori le tre parità valgono 0.':
    'Each check measures the parity of the four qubits of a region. Without errors the three parities are 0.',
  'Un errore sul qubit {0}, comune alle tre regioni, viola tutti i controlli: la sindrome è {1}.':
    'An error on the qubit {0}, common to the three regions, violates all the checks: the syndrome is {1}.',
  'Un errore sul qubit {0} viola i due controlli delle regioni che lo contengono: la sindrome è {1}.':
    'An error on the qubit {0} violates the two checks of the regions that contain it: the syndrome is {1}.',
  'Un errore sul qubit {0} viola un solo controllo: la sindrome è {1}. I sette errori singoli danno sette sindromi diverse.':
    'An error on the qubit {0} violates a single check: the syndrome is {1}. The seven single errors give seven different syndromes.',
  // figures/protocols/syndrome.mjs
  'I tre qubit del codice a ripetizione e i due controlli di parità':
    'The three qubits of the repetition code and the two parity checks',
  'Parità di q2 e q1': 'Parity of q2 and q1',
  'Parità di q1 e q0': 'Parity of q1 and q0',
  'Senza errori le due parità valgono 0, sia nel termine 000 sia nel termine 111. La loro misura non distingue i due termini.':
    'Without errors the two parities are 0, both in the term 000 and in the term 111. Their measurement does not distinguish the two terms.',
  'Un’inversione di q{0} dà la sindrome {1}{2}, che nessun altro errore singolo produce: il recupero inverte q{3}.':
    'A flip of q{0} gives the syndrome {1}{2}, which no other single error produces: the recovery flips q{3}.',
  'Se vengono invertiti sia q0 sia q1 la sindrome è {0}{1}, uguale a quella di un errore su q{2}. Il recupero completa l’inversione dei tre qubit, e il dato risulta alterato.':
    'If both q0 and q1 are flipped the syndrome is {0}{1}, equal to that of an error on q{2}. The recovery completes the flip of the three qubits, and the datum is altered.',
  // figures/search/attempts.mjs
  'La probabilità di successo in funzione del numero delle interrogazioni':
    'The probability of success as a function of the number of queries',
  'Algoritmo di Grover': 'Grover’s algorithm',
  'Ricerca classica': 'Classical search',
  'Prima di ogni interrogazione la probabilità di indovinare la casella è 1/64.':
    'Before any query the probability of guessing the box is 1/64.',
  'Dopo tre interrogazioni l’algoritmo di Grover ha probabilità di successo {0}; una ricerca classica che apra tre caselle e scelga poi a caso fra le altre, {1}.':
    'After three queries Grover’s algorithm has a probability of success of {0}; a classical search that opens three boxes and then chooses at random among the others, {1}.',
  'Il massimo si raggiunge dopo sei iterazioni, con {0}. Il numero è vicino a (π/4)·√64 ≈ 6,3.':
    'The maximum is reached after six iterations, with {0}. The number is close to (π/4)·√64 ≈ 6.3.',
  'Proseguendo la probabilità diminuisce, e dopo dodici iterazioni è quasi nulla. La ricerca classica migliora invece a ogni tentativo, e raggiunge la certezza dopo 63.':
    'If one goes on the probability decreases, and after twelve iterations it is almost zero. The classical search improves instead at every attempt, and reaches certainty after 63.',
  // figures/search/mean.mjs
  'Le ampiezze di otto caselle durante due iterazioni dell’algoritmo di Grover':
    'The amplitudes of eight boxes during two iterations of Grover’s algorithm',
  media: 'mean',
  'Le otto ampiezze sono uguali a {0}. La linea rossa è la loro media.':
    'The eight amplitudes are equal to {0}. The red line is their mean.',
  'L’oracolo cambia il segno dell’ampiezza della soluzione, 101, e la media si abbassa a {0}.':
    'The oracle changes the sign of the amplitude of the solution, 101, and the mean falls to {0}.',
  'Il diffusore riflette ogni ampiezza rispetto alla media: la soluzione sale a {0}, le altre diminuiscono. La probabilità di successo è {1}.':
    'The diffuser reflects every amplitude about the mean: the solution rises to {0}, the others decrease. The probability of success is {1}.',
  'La seconda applicazione dell’oracolo inverte di nuovo il segno, e la media si avvicina a zero.':
    'The second application of the oracle inverts the sign again, and the mean approaches zero.',
  'Dopo la seconda riflessione la probabilità di successo è {0}. La media delle ampiezze è ora inferiore a quella iniziale, e una terza iterazione sarebbe dannosa.':
    'After the second reflection the probability of success is {0}. The mean of the amplitudes is now smaller than the initial one, and a third iteration would be harmful.',
  // figures/search/rotation.mjs
  'Lo stato dell’algoritmo di Grover nel piano dei vettori A e B':
    'The state of Grover’s algorithm in the plane of the vectors A and B',
  'Stato iniziale': 'Initial state',
  'Lo stato iniziale forma con |A⟩ un angolo θ di {0}°, il cui seno è la radice di 1/8.':
    'The initial state forms with |A⟩ an angle θ of {0}°, whose sine is the root of 1/8.',
  'L’oracolo cambia segno alla componente lungo |B⟩: è una riflessione rispetto all’asse |A⟩.':
    'The oracle changes the sign of the component along |B⟩: it is a reflection about the axis |A⟩.',
  'Il diffusore è una riflessione rispetto allo stato iniziale, e porta l’angolo a 3θ = {0}°. Le due riflessioni equivalgono a una rotazione di 2θ.':
    'The diffuser is a reflection about the initial state, and takes the angle to 3θ = {0}°. The two reflections amount to a rotation by 2θ.',
  'La seconda iterazione comincia con un’altra riflessione rispetto ad |A⟩.':
    'The second iteration begins with another reflection about |A⟩.',
  'L’angolo è ora 5θ = {0}°, vicino alla direzione delle soluzioni, e la probabilità di successo {1}. Una terza iterazione porterebbe a {2}°.':
    'The angle is now 5θ = {0}°, close to the direction of the solutions, and the probability of success {1}. A third iteration would lead to {2}°.',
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
  'Con questi valori la probabilità che un campione di {0} bit risulti privo di errori è {1}. La sola presenza degli errori non permette di stabilire se essi dipendano da un’intercettazione o dai difetti degli apparati, e per prudenza vengono attribuiti all’intercettazione.':
    'With these values the probability that a sample of {0} bits is free of errors is {1}. The mere presence of the errors does not make it possible to establish whether they depend on an interception or on the flaws of the devices, and out of prudence they are attributed to the interception.',
  'In assenza di errori e di intercettazioni i bit coincidono in tutte le posizioni in cui le basi sono uguali.':
    'In the absence of errors and interceptions the bits coincide in all the positions in which the bases are equal.',
  'L’esperimento simula il protocollo BB84. Per ciascun qubit Alice sceglie a caso un bit e una base, e Bob una base di lettura. Terminata la trasmissione i due confrontano le basi, conservano le posizioni in cui esse concordano e rendono pubblico un quarto dei bit corrispondenti, per stimare la frequenza degli errori.':
    'The experiment simulates the BB84 protocol. For each qubit Alice chooses at random a bit and a basis, and Bob a reading basis. Once the transmission is over the two compare the bases, keep the positions in which they agree and make a quarter of the corresponding bits public, to estimate the frequency of the errors.',
  'Qubit intercettati da Eve': 'Qubits intercepted by Eve',
  'Errori degli apparati': 'Errors of the devices',
  'Qubit trasmessi': 'Qubits sent',
  'Nuova trasmissione': 'New transmission',
  'Il modello presuppone sorgenti di singoli qubit, assenza di perdite e un canale classico autenticato. I bit rimasti non costituiscono ancora una chiave sicura: occorrono la correzione classica delle discordanze e la compressione che elimina l’informazione residua di Eve.':
    'The model presupposes sources of single qubits, absence of losses and an authenticated classical channel. The bits left do not yet constitute a secure key: the classical correction of the discrepancies and the compression that eliminates Eve’s residual information are needed.',
  'Probabilità di non osservare errori': 'Probability of observing no errors',
  'Probabilità di non osservare alcun errore in funzione del numero dei bit confrontati. La linea tenue corrisponde all’intercettazione di tutti i qubit, per la quale vale (3/4)ᵐ.':
    'Probability of observing no error as a function of the number of bits compared. The faint line corresponds to the interception of all the qubits, for which it is (3/4)ᵐ.',
  'La linea piena corrisponde ai valori scelti, con una frequenza di errore uguale a {0}.':
    'The full line corresponds to the values chosen, with an error frequency equal to {0}.',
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
  'In assenza di errori tutti i controlli danno 0. Premendo un qubit vi si introduce un errore, che a ogni pressione passa da I a X, Y e Z.':
    'In the absence of errors all the controls give 0. Pressing a qubit introduces an error on it, which at every press goes from I to X, Y and Z.',
  'La sindrome non corrisponde ad alcun errore singolo: il codice rileva il guasto, e non dispone di una correzione da applicare.':
    'The syndrome does not correspond to any single error: the code detects the fault, and has no correction to apply.',
  'Benché gli errori siano più di uno, il recupero ricostruisce lo stato logico: l’operazione complessiva è un prodotto di controlli, che lascia invariati gli stati del codice.':
    'Although there is more than one error, the recovery reconstructs the logical state: the overall operation is a product of controls, which leaves the states of the code unchanged.',
  'Il recupero ricostruisce lo stato logico, qualunque ne siano le ampiezze.':
    'The recovery reconstructs the logical state, whatever its amplitudes.',
  'Il codice a tre qubit controlla soltanto le parità dei bit. Un cambio di segno non modifica la sindrome, e altera il qubit logico senza essere rilevato.':
    'The three-qubit code controls only the parities of the bits. A change of sign does not modify the syndrome, and alters the logical qubit without being detected.',
  'La sindrome coincide con quella di un errore singolo diverso da quello avvenuto. Il recupero applica la correzione corrispondente, e sul qubit logico rimane un’operazione {0}.':
    'The syndrome coincides with that of a single error different from the one that occurred. The recovery applies the corresponding correction, and an operation {0} remains on the logical qubit.',
  'L’esperimento permette di scegliere un codice e di alterarne uno o più qubit. I controlli misurano parità, senza rivelare il valore del qubit logico, e la sindrome che ne risulta determina il recupero.':
    'The experiment makes it possible to choose a code and to alter one or more of its qubits. The controls measure parities, without revealing the value of the logical qubit, and the resulting syndrome determines the recovery.',
  Codice: 'Code',
  'Togli gli errori': 'Remove the errors',
  'Sono indicate in rosso le lettere che anticommutano con l’errore: un controllo dà 1 quando il loro numero è dispari. Le posizioni seguono l’indice crescente da sinistra a destra, come nelle slide.':
    'The letters that anticommute with the error are shown in red: a control gives 1 when their number is odd. The positions follow the increasing index from left to right, as in the slides.',
  // lab/experiments/lattice.mjs
  'Il punto più vicino di un reticolo': 'The nearest point of a lattice',
  'Reticolo nel piano; premendo un punto vi si sposta il bersaglio':
    'Lattice in the plane; pressing a point moves the target there',
  'Distanza del punto più vicino': 'Distance of the nearest point',
  'Distanza del punto trovato': 'Distance of the point found',
  'Successi con disturbo fino a 2,5': 'Successes with noise up to 2.5',
  'L’arrotondamento ha condotto al punto del reticolo più vicino.':
    'The rounding has led to the nearest point of the lattice.',
  'L’arrotondamento ha condotto a un punto diverso dal più vicino: in questa base uno spostamento piccolo del bersaglio modifica le coordinate più di mezza unità.':
    'The rounding has led to a point other than the nearest: in this basis a small displacement of the target changes the coordinates by more than half a unit.',
  'Le due basi generano gli stessi punti. Il bersaglio azzurro è un punto del reticolo al quale è stato aggiunto un disturbo, e il problema consiste nel ritrovare il punto di partenza arrotondando le coordinate agli interi.':
    'The two bases generate the same points. The cyan target is a point of the lattice to which a disturbance has been added, and the problem consists in finding the starting point again by rounding the coordinates to integers.',
  Base: 'Basis',
  'Base corta (segreta)': 'Short basis (secret)',
  'Base lunga (pubblica)': 'Long basis (public)',
  'Nuovo bersaglio': 'New target',
  'Il bersaglio si può trascinare nel disegno. In due dimensioni una base corta si ricava rapidamente da quella lunga con il procedimento di Lagrange e Gauss; nei cifrari la dimensione è di diverse centinaia, e con i parametri degli standard non si conosce un attacco realizzabile, neppure quantistico.':
    'The target can be dragged in the drawing. In two dimensions a short basis is quickly derived from the long one with the procedure of Lagrange and Gauss; in ciphers the dimension is of several hundreds, and with the parameters of the standards no feasible attack is known, not even a quantum one.',
  // lab/experiments/lwe.mjs
  'Equazioni con errori': 'Equations with errors',
  'Chiave pubblica': 'Public key',
  'Chiave pubblica modulo 97, con le righe sommate in evidenza':
    'Public key modulo 97, with the added rows highlighted',
  'errore (segreto)': 'error (secret)',
  'Segreto s': 'Secret s',
  'Cifrato (u, v)': 'Ciphertext (u, v)',
  'Bit decifrato': 'Bit decrypted',
  'Decifrazioni sbagliate': 'Wrong decryptions',
  'Soluzione delle prime 4 equazioni': 'Solution of the first 4 equations',
  'In assenza di errori il sistema si risolve per eliminazione, e la chiave pubblica rivela il segreto.':
    'In the absence of errors the system is solved by elimination, and the public key reveals the secret.',
  'Con errori di questa grandezza la loro somma può superare un quarto di 97, e in tal caso il bit viene decifrato in modo errato.':
    'With errors of this size their sum can exceed a quarter of 97, and in that case the bit is decrypted wrongly.',
  'Con errori di questa grandezza chi possiede s decifra sempre correttamente, mentre la soluzione del sistema approssimato fornisce un vettore diverso dal segreto.':
    'With errors of this size whoever possesses s always decrypts correctly, while the solution of the approximate system provides a vector different from the secret.',
  'Il segreto è un vettore di quattro numeri. La chiave pubblica contiene dieci equazioni lineari in quelle incognite, a ciascuna delle quali è stato aggiunto un piccolo errore. Per cifrare un bit si sommano alcune equazioni scelte a caso e, se il bit vale 1, si aggiunge 48, la metà di 97.':
    'The secret is a vector of four numbers. The public key contains ten linear equations in those unknowns, to each of which a small error has been added. To encrypt a bit some equations chosen at random are added together and, if the bit is 1, 48 is added, half of 97.',
  'Bit da cifrare': 'Bit to encrypt',
  'Bit 0': 'Bit 0',
  'Bit 1': 'Bit 1',
  'Nuove chiavi': 'New keys',
  'Errore massimo di ogni equazione': 'Largest error of each equation',
  'Con quattro incognite e modulo 97 il segreto si trova anche esaminando tutte le possibilità, e l’esperimento ha soltanto valore illustrativo. ML-KEM applica lo stesso principio a polinomi, con dimensioni da 512 a 1024 e modulo 3329.':
    'With four unknowns and modulus 97 the secret is found also by examining all the possibilities, and the experiment has an illustrative value only. ML-KEM applies the same principle to polynomials, with dimensions from 512 to 1024 and modulus 3329.',
  'Risultato {0}: bit {1}': 'Result {0}: bit {1}',
  // lab/experiments/slits.mjs
  'Schermo con i singoli arrivi': 'Screen with the single arrivals',
  Arrivi: 'Arrivals',
  'Distanza fra le frange': 'Distance between the fringes',
  'Contrasto delle frange': 'Contrast of the fringes',
  'Un arrivo alla volta': 'One arrival at a time',
  Ferma: 'Stop',
  'Ogni particella lascia un segno in un solo punto, e la distribuzione prevista diventa riconoscibile dopo molti arrivi. Un rivelatore accanto alle fenditure registra il cammino percorso: quanto più i suoi due stati sono distinguibili, tanto più le frange si attenuano.':
    'Every particle leaves a mark at a single point, and the expected distribution becomes recognisable after many arrivals. A detector next to the slits records the path followed: the more distinguishable its two states are, the more the fringes fade.',
  'Conteggi e distribuzione prevista': 'Counts and expected distribution',
  Azzera: 'Clear',
  'Il rivelatore distingue i cammini': 'The detector tells the paths apart',
  'Distanza fra le fenditure': 'Distance between the slits',
  'Larghezza di ciascuna': 'Width of each one',
  'Lunghezza d’onda': 'Wavelength',
  'Il modello descrive un’onda piana osservata a grande distanza, su uno schermo a 1 metro. A 0° il rivelatore non distingue i cammini; a 90° i suoi due stati sono ortogonali, e il cammino è registrato per intero anche se nessuno legge il risultato.':
    'The model describes a plane wave observed at a great distance, on a screen at 1 metre. At 0° the detector does not distinguish the paths; at 90° its two states are orthogonal, and the path is recorded in full even if nobody reads the result.',
  // lab/lessons/check.mjs
  'Corretto.': 'Correct.',
  'Riga {0}. ': 'Line {0}. ',
  'Le dichiarazioni dei qubit e dei bit devono rimanere quelle del testo di partenza.':
    'The declarations of the qubits and of the bits must remain those of the starting text.',
  'L’esito {0} ha probabilità {1}, mentre quella richiesta è {2}.':
    'The outcome {0} has probability {1}, while the one required is {2}.',
  'Il programma produce esiti che non sono previsti.': 'The program produces outcomes that are not expected.',
  'L’esercizio non prevede misure intermedie.':
    'The exercise does not provide for intermediate measurements.',
  'Le probabilità sono corrette, mentre le fasi sono diverse da quelle richieste.':
    'The probabilities are correct, while the phases are different from those required.',
  'Lo stato finale è diverso da quello richiesto.': 'The final state is different from the one required.',
  'L’esercizio richiede soltanto porte, senza misure.':
    'The exercise requires only gates, without measurements.',
  'Con l’ingresso |{0}⟩ il risultato è diverso da quello richiesto.':
    'With the input |{0}⟩ the result is different from the one required.',
  'La trasformazione è corretta sui singoli stati di base, mentre le fasi relative sono diverse da quelle richieste.':
    'The transformation is correct on the single basis states, while the relative phases are different from those required.',
  // lab/lessons/study.mjs
  'Il testo non è disponibile.': 'The text is not available.',
  'Probabilità dei risultati': 'Probabilities of the results',
  'LEZIONE {0}': 'LESSON {0}',
  'Modulo {0}': 'Module {0}',
  'Le lezioni seguono un ordine progressivo, e ciascuna si può leggere anche separatamente. Gli esempi si aprono nell’editor, dove è possibile eseguirli una porta alla volta.':
    'The lessons follow a progressive order, and each can also be read separately. The examples open in the editor, where they can be run one gate at a time.',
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
  'L’interferenza fra due cammini, la definizione di qubit, l’effetto dell’ambiente sulle sovrapposizioni e i dispositivi con cui un qubit viene realizzato.':
    'The interference between two paths, the definition of qubit, the effect of the environment on superpositions and the devices with which a qubit is realised.',
  Matematica: 'Mathematics',
  'Gli strumenti matematici': 'The mathematical tools',
  'Vettori, matrici, prodotto tensoriale.': 'Vectors, matrices, tensor product.',
  'Gli strumenti di algebra lineare necessari al resto del percorso, ciascuno verificato con un programma: vettori, matrici unitarie, autovalori, osservabili e prodotto tensoriale.':
    'The tools of linear algebra necessary for the rest of the course, each verified with a program: vectors, unitary matrices, eigenvalues, observables and the tensor product.',
  Circuiti: 'Circuits',
  'Dal qubit al programma': 'From the qubit to the program',
  'Circuiti, reversibilità, Deutsch–Jozsa.': 'Circuits, reversibility, Deutsch–Jozsa.',
  'La lettura e la scrittura di un circuito, la reversibilità richiesta a ogni calcolo quantistico e il primo problema risolto con una sola interrogazione.':
    'The reading and writing of a circuit, the reversibility required of every quantum computation and the first problem solved with a single query.',
  'Stringhe nascoste': 'Hidden strings',
  'L’informazione nascosta in una funzione': 'Information hidden in a function',
  'Bernstein–Vazirani e Simon.': 'Bernstein–Vazirani and Simon.',
  'La nozione di oracolo e due problemi nei quali una funzione dipende da una stringa ignota: il primo richiede una sola interrogazione, il secondo un sistema di equazioni.':
    'The notion of oracle and two problems in which a function depends on an unknown string: the first requires a single query, the second a system of equations.',
  'Fourier e Shor': 'Fourier and Shor',
  'Dalla periodicità a Shor': 'From periodicity to Shor',
  'Trasformata di Fourier, periodo, frazioni continue, RSA.':
    'Fourier transform, period, continued fractions, RSA.',
  'Il circuito della trasformata di Fourier, la ricerca di un periodo, le frazioni continue che lo ricavano dalla lettura e la decifrazione di un messaggio RSA, con numeri abbastanza piccoli da seguire ogni passo.':
    'The circuit of the Fourier transform, the search for a period, the continued fractions that derive it from the reading and the decryption of an RSA message, with numbers small enough to follow every step.',
  'La ricerca quantistica': 'Quantum search',
  'Ricerca e amplificazione di ampiezza.': 'Search and amplitude amplification.',
  'Una ricerca che impiega un numero di interrogazioni proporzionale alla radice quadrata delle possibilità, la sua interpretazione geometrica, la dimostrazione che il vantaggio è il massimo e l’estensione a un algoritmo qualsiasi.':
    'A search that employs a number of queries proportional to the square root of the possibilities, its geometric interpretation, the proof that the advantage is the greatest possible and the extension to any algorithm.',
  Protocolli: 'Protocols',
  'Comunicare e proteggere': 'Communicating and protecting',
  'BB84, codifica superdensa, teletrasporto, codici.': 'BB84, superdense coding, teleportation, codes.',
  'La distribuzione delle chiavi e l’impossibilità di copiare, la codifica superdensa e il teletrasporto, i codici che proteggono un’informazione quantistica dagli errori.':
    'The distribution of keys and the impossibility of copying, dense coding and teleportation, the codes that protect quantum information from errors.',
  'Resistere a un calcolatore quantistico': 'Resisting a quantum computer',
  'Cifrari esposti, reticoli, equazioni con errori.': 'Exposed ciphers, lattices, equations with errors.',
  'Gli effetti degli algoritmi quantistici sui cifrari in uso, i problemi sui reticoli su cui poggiano i nuovi standard e un bilancio conclusivo sulla tesi di Church–Turing.':
    'The effects of quantum algorithms on the ciphers in use, the problems on lattices on which the new standards rest and a concluding assessment of the Church–Turing thesis.',
  // lab/page/editor.mjs
  Programma: 'Program',
  // lab/page/experiment.mjs
  'Esperimento: ': 'Experiment: ',
  // lab/page/guide.mjs
  Inserisci: 'Insert',
  'Inserisci {0}': 'Insert {0}',
  Guida: 'Guide',
  'Le porte': 'The gates',
  'Nel disegno sono in azzurro le porte che modificano soltanto le fasi, e in ambra quelle che combinano o scambiano le ampiezze.':
    'In the drawing the gates that modify only the phases are in cyan, and those that combine or swap the amplitudes in amber.',
  'Altri 87 esperimenti dello stesso corso sono in ': 'Another 87 experiments of the same course are in ',
  '.': ' (in Italian).',
  // lab/page/layout.mjs
  'Mostra le lezioni': 'Show the lessons',
  'Allarga il disegno': 'Widen the drawing',
  // lab/page/main.mjs
  '// Prepara una coppia di qubit entangled e la misura; il programma si può modificare ed eseguire di nuovo.\n\n// Il registro contiene due qubit, inizialmente in 0.\nqubit[2] q;\n// Due bit conservano gli esiti.\nbit[2] c;\n\n// Porta il primo qubit in una sovrapposizione.\nh q[1];\n// Estende il valore del primo qubit al secondo, e crea l’entanglement.\ncx q[1], q[0];\n// Legge i due qubit, che danno sempre esiti uguali.\nc = measure q;\n':
    '// Prepares a pair of entangled qubits and measures it; the program can be modified and run again.\n\n// The register contains two qubits, initially in 0.\nqubit[2] q;\n// Two bits keep the outcomes.\nbit[2] c;\n\n// Takes the first qubit to a superposition.\nh q[1];\n// Extends the value of the first qubit to the second, and creates the entanglement.\ncx q[1], q[0];\n// Reads the two qubits, which always give equal outcomes.\nc = measure q;\n',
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
  'Su questo stato la porta non produce alcun effetto.': 'On this state the gate produces no effect.',
  'Cambia soltanto una fase comune a tutte le componenti, che nessuna misura può rivelare.':
    'Only a phase common to all the components changes, which no measurement can reveal.',
  'Le probabilità rimangono invariate, ed è cambiata la fase di {0} e di altri stati.':
    'The probabilities remain unchanged, and the phase of {0} and of other states has changed.',
  'Le probabilità rimangono invariate, ed è cambiata la fase di {0}.':
    'The probabilities remain unchanged, and the phase of {0} has changed.',
  'Le ampiezze diverse da zero restano {0}.': 'The amplitudes other than zero are still {0}.',
  'Le ampiezze diverse da zero passano da {0} a {1}.': 'The amplitudes other than zero go from {0} to {1}.',
  ' Ora {0} sono entangled.': ' Now {0} are entangled.',
  ' Ora anche {0} è entangled con gli altri.': ' Now {0} is entangled with the others too.',
  ' L’entanglement di {0} con gli altri qubit è cessato.':
    ' The entanglement of {0} with the other qubits has ceased.',
  'Tutti i qubit valgono 0, lo stato da cui ha inizio ogni programma.':
    'All the qubits are 0, the state from which every program begins.',
  'La condizione sui bit classici non è soddisfatta, e l’operazione viene omessa.':
    'The condition on the classical bits is not satisfied, and the operation is omitted.',
  'La misura di {0} dà {1} con certezza, e lascia lo stato invariato.':
    'The measurement of {0} gives {1} with certainty, and leaves the state unchanged.',
  'La misura di {0} dà {1}, un esito che aveva probabilità {2}. Le componenti incompatibili si annullano, e le altre vengono normalizzate.':
    'The measurement of {0} gives {1}, an outcome that had probability {2}. The incompatible components vanish, and the others are normalised.',
  '{0} viene riportato a 0.': '{0} is brought back to 0.',
  // lab/views/amplitudes.mjs
  'Ampiezze diverse da zero: {0} su {1}.': 'Amplitudes other than zero: {0} of {1}.',
  ' Sono disegnate le prime 128.': ' The first 128 are drawn.',
  'Il raggio rappresenta il modulo dell’ampiezza, la freccia e il colore la fase, misurata in senso antiorario a partire da destra. La percentuale è il quadrato del modulo.':
    'The radius represents the modulus of the amplitude, the arrow and the colour the phase, measured anticlockwise starting from the right. The percentage is the square of the modulus.',
  // lab/views/bonds.mjs
  'Questa vista funziona fino a {0} qubit.': 'This view works up to {0} qubits.',
  'Informazione condivisa fra le coppie di qubit': 'Information shared by the pairs of qubits',
  'Entropia di ogni qubit preso da solo': 'Entropy of each qubit taken by itself',
  'Lo stato dell’intero registro è puro, e un qubit con entropia maggiore di zero è quindi entangled con i rimanenti. Il numero accanto a ciascuna linea è l’informazione condivisa dai due qubit, espressa in bit: per due variabili classiche di un bit essa vale al massimo 1, per una coppia di Bell vale 2.':
    'The state of the whole register is pure, and a qubit with entropy greater than zero is therefore entangled with the remaining ones. The number beside each line is the information shared by the two qubits, expressed in bits: for two classical variables of one bit it is at most 1, for a Bell pair it is 2.',
  // lab/views/interference.mjs
  'nessun contributo': 'no contribution',
  'un solo contributo': 'a single contribution',
  'si cancellano': 'they cancel out',
  'si rinforzano': 'they reinforce each other',
  'si rinforzano in parte': 'they partly reinforce each other',
  'sono perpendicolari': 'they are perpendicular',
  'si cancellano in parte': 'they partly cancel out',
  'da ': 'from ',
  'Procedendo di un passo compaiono qui i contributi che formano ciascuna nuova ampiezza.':
    'On moving forward by one step the contributions that form each new amplitude appear here.',
  'Ogni freccia colorata rappresenta il contributo di un’ampiezza precedente, già moltiplicato per l’elemento della matrice; la freccia tratteggiata ne è la somma.':
    'Every coloured arrow represents the contribution of a previous amplitude, already multiplied by the element of the matrix; the dashed arrow is their sum.',
  ' Stati interessati: {0}; ne sono disegnati {1}.': ' States involved: {0}; {1} of them are drawn.',
  // lab/views/matrix.mjs
  'Le colonne corrispondono agli stati in ingresso, le righe agli stati in uscita, nell’ordine ':
    'The columns correspond to the input states, the rows to the output states, in the order ',
  'Procedendo di un passo compare qui la matrice della porta.':
    'On moving forward by one step the matrix of the gate appears here.',
  'Una misura non è rappresentata da una matrice unitaria. A ogni esito corrisponde un proiettore, che conserva le componenti compatibili con esso e annulla le altre.':
    'A measurement is not represented by a unitary matrix. To every outcome corresponds a projector, which keeps the components compatible with it and cancels the others.',
  'L’istruzione reset misura il qubit e lo inverte se l’esito è 1, sicché al termine il qubit vale 0.':
    'The instruction reset measures the qubit and flips it if the outcome is 1, so that at the end the qubit is 0.',
  'probabilità ': 'probability ',
  ' Con i controlli la matrice resta l’identità dove la condizione non è soddisfatta.':
    ' With the controls the matrix stays the identity where the condition is not met.',
  'La porta coinvolge più di tre qubit, e la sua matrice completa sarebbe troppo estesa per essere mostrata. Essa agisce sui soli stati per i quali tutti i controlli sono soddisfatti.':
    'The gate involves more than three qubits, and its complete matrix would be too large to be shown. It acts only on the states for which all the controls are satisfied.',
  // lab/views/outcomes.mjs
  'Ordine delle cifre: ': 'Order of the digits: ',
  'Bit letto: ': 'Bit read: ',
  Esito: 'Outcome',
  Stato: 'State',
  'Probabilità esatta': 'Exact probability',
  'Su ': 'Out of ',
  Ripetizioni: 'Repetitions',
  'Il programma non contiene misure, e vengono mostrate le probabilità che si otterrebbero leggendo alla fine tutti i qubit.':
    'The program contains no measurements, and the probabilities shown are those that would be obtained by reading all the qubits at the end.',
  'Ripetizioni ': 'Repetitions ',
  'Ripeti il campione': 'Draw again',
  'La barra rappresenta la probabilità calcolata, il segno verticale la frequenza ottenuta estraendo a caso gli esiti. Un dispositivo reale fornirebbe soltanto le frequenze.':
    'The bar represents the probability calculated, the vertical mark the frequency obtained by drawing the outcomes at random. A real device would provide only the frequencies.',
  '{0} esiti possibili': '{0} possible outcomes',
  'In orizzontale il numero scritto dai bit letti. Più probabili: ':
    'Horizontally, the number written by the bits read. Most likely: ',
  // lab/views/spheres.mjs
  'stato puro': 'pure state',
  'nessuna informazione propria': 'no information of its own',
  'stato misto, lunghezza {0}': 'mixed state, length {0}',
  'Il polo superiore corrisponde allo stato 0. La direzione + indica la sovrapposizione delle due alternative con la stessa fase, la direzione +i quella con una differenza di fase di 90°. Una freccia più corta del raggio indica che il qubit è entangled con gli altri.':
    'The upper pole corresponds to the state 0. The direction + indicates the superposition of the two alternatives with the same phase, the direction +i the one with a phase difference of 90°. An arrow shorter than the radius indicates that the qubit is entangled with the others.',
};
