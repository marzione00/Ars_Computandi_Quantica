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
  // figures/concepts/computation.mjs
  'I quattro cammini di un calcolo in due passi, che conducono a due conclusioni':
    'The four paths of a computation in two steps, which lead to two conclusions',
  'Macchina non deterministica: una conclusione è raggiunta quando esiste almeno un cammino che vi conduce, e qui lo sono entrambe.':
    'Nondeterministic machine: a conclusion is reached when at least one path leads to it, and here both are.',
  'Macchina probabilistica: ogni cammino ha probabilità 1/4, e i contributi si sommano. Le due conclusioni hanno probabilità {0} ciascuna.':
    'Probabilistic machine: every path has probability 1/4, and the contributions are added. The two conclusions have probability {0} each.',
  'Macchina quantistica: si sommano le ampiezze, e una delle quattro, in rosso, è negativa. I due contributi alla conclusione 1 si elidono, e la conclusione 0 è certa.':
    'Quantum machine: the amplitudes are added, and one of the four, in red, is negative. The two contributions to conclusion 1 cancel, and conclusion 0 is certain.',
  sì: 'yes',
  'Una riduzione: la domanda di un problema viene tradotta in una domanda di un altro':
    'A reduction: the question of one problem is translated into a question of another',
  Traduttore: 'Translator',
  'Solutore di B': 'Solver of B',
  'domanda di A': 'question of A',
  'domanda di B': 'question of B',
  risposta: 'answer',
  'Si vuole rispondere a una domanda del problema A disponendo soltanto di un procedimento per il problema B.':
    'A question of problem A must be answered, and only a procedure for problem B is available.',
  'Il traduttore trasforma la domanda in una del problema B che ha la stessa risposta.':
    'The translator transforms the question into one of problem B that has the same answer.',
  'Il solutore di B risponde, e la risposta vale anche per A. Se è noto che A non ha soluzione efficiente, e il traduttore è efficiente, non può averne neppure B.':
    'The solver of B answers, and the answer also holds for A. If A is known to have no efficient solution, and the translator is efficient, B cannot have one either.',
  'La probabilità di errore della maggioranza al crescere delle ripetizioni':
    'The error probability of the majority as the repetitions increase',
  'Un procedimento probabilistico sbaglia con probabilità 1/3, qui {0}.':
    'A probabilistic procedure is wrong with probability 1/3, here {0}.',
  'Ripetendolo tre volte e adottando la risposta più frequente l’errore scende a {0}.':
    'By repeating it three times and adopting the most frequent answer the error falls to {0}.',
  'Con 41 ripetizioni è {0}. La diminuzione è esponenziale, e il valore iniziale di 1/3 è quindi convenzionale.':
    'With 41 repetitions it is {0}. The decrease is exponential, and the initial value of 1/3 is therefore conventional.',
  'I resti delle potenze di 3 modulo 17, un esponente dopo l’altro':
    'The remainders of the powers of 3 modulo 17, one exponent after the other',
  'L’altezza di ogni colonna è il resto di 3ˣ nella divisione per 17. I resti compaiono tutti una volta, senza un ordine riconoscibile.':
    'The height of each column is the remainder of 3ˣ in the division by 17. Every remainder appears once, without a recognisable order.',
  'Nel verso diretto il calcolo è rapido: per x = {0} bastano poche moltiplicazioni e si trova {1}.':
    'In the direct sense the calculation is quick: for x = {0} a few multiplications are enough, and the result is {1}.',
  'Nel verso opposto, dato {0}, si chiede l’esponente. Qui si esaminano le potenze una dopo l’altra; con numeri di centinaia di cifre nessun procedimento classico conosciuto è efficiente.':
    'In the opposite sense, given {0}, the exponent is required. Here the powers are examined one after the other; with numbers of hundreds of digits no known classical procedure is efficient.',
  // figures/concepts/lattices.mjs
  'Il numero di prove necessarie contro una chiave simmetrica, come esponente di 2':
    'The number of trials needed against a symmetric key, as an exponent of 2',
  'Una ricerca classica esamina tutte le chiavi: con n bit occorrono fino a 2ⁿ prove.':
    'A classical search examines all the keys: with n bits up to 2ⁿ trials are needed.',
  'L’algoritmo di Grover dimezza l’esponente. Una chiave di 256 bit conserva un margine di 128, le cui prove vanno inoltre eseguite una dopo l’altra.':
    'Grover’s algorithm halves the exponent. A key of 256 bits keeps a margin of 128, whose trials must moreover be performed one after the other.',
  'Una base di un reticolo che si accorcia sottraendo multipli di un vettore dall’altro':
    'A basis of a lattice that becomes shorter as multiples of one vector are subtracted from the other',
  'I due vettori sono lunghi {0} e {1}, e quasi paralleli.':
    'The two vectors have lengths {0} and {1}, and are almost parallel.',
  'Dal più lungo si sottrae il multiplo intero dell’altro che lo accorcia di più, qui il doppio: la sua lunghezza diventa {0}, e il reticolo resta lo stesso.':
    'From the longer one the integer multiple of the other that shortens it most is subtracted, here twice the other: its length becomes {0}, and the lattice remains the same.',
  'Ora si accorcia l’altro vettore, fino a {0}. Nessuna sottrazione migliora più il risultato, e in due dimensioni la base trovata è la più corta.':
    'Now the other vector is shortened, down to {0}. No further subtraction improves the result, and in two dimensions the basis found is the shortest.',
  'La chiave di ML-KEM: una matrice pubblica, un segreto, un errore e il loro risultato':
    'The key of ML-KEM: a public matrix, a secret, an error and their result',
  'La matrice A è pubblica e casuale. Nella versione ML-KEM-768 ha tre righe e tre colonne, e ogni casella è un polinomio con 256 coefficienti modulo 3329.':
    'The matrix A is public and random. In the version ML-KEM-768 it has three rows and three columns, and each cell is a polynomial with 256 coefficients modulo 3329.',
  'Il segreto s e l’errore e contengono coefficienti molto piccoli, e restano nascosti.':
    'The secret s and the error e contain very small coefficients, and remain hidden.',
  'Il risultato b si pubblica insieme ad A. Ricavarne s è un problema di equazioni con errori, con una struttura che permette di abbreviare le chiavi.':
    'The result b is published together with A. Obtaining s from it is a problem of equations with errors, with a structure that makes the keys shorter.',
  // figures/concepts/procedures.mjs
  'I numeri modulo 15 su una circonferenza e le potenze successive di 2':
    'The numbers modulo 15 on a circle and the successive powers of 2',
  'Nell’aritmetica modulo 15 contano i soli resti, da 0 a 14: dopo il 14 si ricomincia da 0. Si parte da 1 e si moltiplica ripetutamente per 2.':
    'In arithmetic modulo 15 only the remainders count, from 0 to 14: after 14 one starts again from 0. The start is 1, which is repeatedly multiplied by 2.',
  'Le prime potenze sono 2, 4 e 8.': 'The first powers are 2, 4 and 8.',
  'Il doppio di 8 è 16, che ha resto 1: il ciclo si chiude dopo {0} moltiplicazioni, e {1} è l’ordine di 2 modulo 15.':
    'Twice 8 is 16, which has remainder 1: the cycle closes after {0} multiplications, and {1} is the order of 2 modulo 15.',
  'L’angolo dello stato e la probabilità di successo durante l’amplificazione di ampiezza':
    'The angle of the state and the probability of success during amplitude amplification',
  successo: 'success',
  'Un procedimento ha successo con probabilità {0}: lo stato forma con la direzione degli insuccessi |A⟩ un angolo di {1}.':
    'A procedure succeeds with probability {0}: the state forms an angle of {1} with the direction of the failures |A⟩.',
  'Un’iterazione triplica l’angolo, {0}, e la probabilità sale a {1}.':
    'One iteration triples the angle, {0}, and the probability rises to {1}.',
  'Una seconda lo porta a {0}, quasi sulla direzione dei successi |B⟩: la probabilità è {1}.':
    'A second one brings it to {0}, almost on the direction of the successes |B⟩: the probability is {1}.',
  'Le interrogazioni necessarie al problema di Simon, con un procedimento classico e con quello quantistico':
    'The queries needed for Simon’s problem, with a classical procedure and with the quantum one',
  Classico: 'Classical',
  Quantistico: 'Quantum',
  'Con stringhe di 4 bit i due procedimenti si equivalgono: circa 4 interrogazioni ciascuno, a meno di fattori costanti.':
    'With strings of 4 bits the two procedures are equivalent: about 4 queries each, up to constant factors.',
  'Con 8 bit il procedimento classico ne richiede circa {0}, quello quantistico circa {1}.':
    'With 8 bits the classical procedure requires about {0}, the quantum one about {1}.',
  'Con 12 bit sono circa {0} e {1}: la prima quantità raddoppia ogni due bit, la seconda cresce in proporzione.':
    'With 12 bits they are about {0} and {1}: the first quantity doubles every two bits, the second grows in proportion.',
  // figures/concepts/protection.mjs
  'Le ampiezze di due qubit dopo un tentativo di copia con la porta CNOT':
    'The amplitudes of two qubits after an attempt to copy with the gate CNOT',
  'Lo stato |0⟩ viene copiato: l’uscita è |00⟩, cioè due qubit uguali.':
    'The state |0⟩ is copied: the output is |00⟩, that is, two equal qubits.',
  'Anche |1⟩ viene copiato, e l’uscita è |11⟩.': '|1⟩ is copied as well, and the output is |11⟩.',
  'Con |+⟩ in ingresso la stessa porta produce una coppia di Bell, le cui ampiezze sono diverse da zero soltanto in 00 e in 11.':
    'With |+⟩ as input the same gate produces a Bell pair, whose amplitudes are different from zero only at 00 and at 11.',
  'Due copie di |+⟩ avrebbero invece quattro ampiezze uguali a 1/2. Lo stato ottenuto coincide con quello voluto con probabilità {0}.':
    'Two copies of |+⟩ would instead have four amplitudes equal to 1/2. The state obtained coincides with the desired one with probability {0}.',
  'Le ampiezze dei quattro stati di Bell': 'The amplitudes of the four Bell states',
  'Ampiezza +1/√2': 'Amplitude +1/√2',
  'Ampiezza −1/√2': 'Amplitude −1/√2',
  'Il primo stato si prepara con una porta H e una CNOT: i due qubit danno sempre esiti uguali.':
    'The first state is prepared with a gate H and a CNOT: the two qubits always give equal outcomes.',
  'Una porta Z sul primo qubit cambia il segno del termine 11. Le probabilità restano le stesse, lo stato è ortogonale al precedente.':
    'A gate Z on the first qubit changes the sign of the term 11. The probabilities remain the same, the state is orthogonal to the previous one.',
  'Una porta X sul primo qubit scambia i termini: gli esiti sono sempre diversi.':
    'A gate X on the first qubit exchanges the terms: the outcomes are always different.',
  'Applicandole entrambe si ottiene il quarto stato. I quattro sono ortogonali fra loro, e una misura congiunta li distingue con certezza.':
    'Applying both gives the fourth state. The four are orthogonal to each other, and a joint measurement distinguishes them with certainty.',
  'Il codice di superficie di distanza 3, con i qubit dei dati e i controlli':
    'The surface code of distance 3, with the data qubits and the checks',
  'Controllo di tipo X': 'Check of type X',
  'Controllo di tipo Z': 'Check of type Z',
  'Errore e controlli violati': 'Error and violated checks',
  'I nove qubit dei dati occupano i vertici di una griglia. Ogni controllo riguarda soltanto i qubit vicini, quattro all’interno e due sui lati.':
    'The nine data qubits occupy the vertices of a grid. Each check concerns only the neighbouring qubits, four inside and two on the sides.',
  'Un errore X sul qubit centrale viola i due controlli di tipo Z che lo contengono.':
    'An error X on the central qubit violates the two checks of type Z that contain it.',
  'Sull’angolo ne viola uno solo. Il decodificatore riceve la posizione dei controlli violati e ne deduce l’errore più probabile.':
    'On the corner it violates only one. The decoder receives the position of the violated checks and deduces the most probable error.',
  'L’errore logico al crescere della distanza del codice, sotto e sopra la soglia':
    'The logical error as the distance of the code increases, below and above the threshold',
  'L’errore di ogni porta è due terzi della soglia. Passando da distanza {0} a {1} l’errore logico si riduce a ogni aumento dello stesso fattore, 1,5.':
    'The error of each gate is two thirds of the threshold. Passing from distance {0} to {1} the logical error is reduced at each increase by the same factor, 1.5.',
  'L’errore di ogni porta supera la soglia di un quarto: aggiungere qubit peggiora il risultato. Le altezze seguono la legge approssimata p elevato a (d + 1)/2, con p misurato in soglie.':
    'The error of each gate exceeds the threshold by a quarter: adding qubits makes the result worse. The heights follow the approximate law p raised to (d + 1)/2, with p measured in thresholds.',
  'Un messaggio cifrato con la chiave pubblica di Bob e decifrato con quella privata':
    'A message encrypted with Bob’s public key and decrypted with the private one',
  'Linea intercettata': 'Intercepted line',
  'Chiave privata': 'Private key',
  'Bob genera due chiavi legate fra loro. Quella privata resta presso di lui.':
    'Bob generates two keys tied to each other. The private one stays with him.',
  'La chiave pubblica viaggia allo scoperto, e chiunque la può leggere.':
    'The public key travels in the open, and anyone can read it.',
  'Alice la usa per cifrare. Chi intercetta il cifrato e la chiave pubblica dovrebbe invertire una funzione unidirezionale.':
    'Alice uses it to encrypt. Whoever intercepts the ciphertext and the public key would have to invert a one-way function.',
  'Bob decifra con la chiave privata, che rende facile l’inversione.':
    'Bob decrypts with the private key, which makes the inversion easy.',
  'chiave pubblica': 'public key',
  cifrato: 'ciphertext',
  messaggio: 'message',
  // figures/concepts/qubits.mjs
  'Un’ampiezza come freccia nel piano complesso, con la probabilità che ne deriva':
    'An amplitude as an arrow in the complex plane, with the probability that follows from it',
  reale: 'real',
  probabilità: 'probability',
  'L’ampiezza è un numero complesso, rappresentato da una freccia di lunghezza {0} e direzione {1}. Il quadrato della lunghezza, {2}, è la probabilità.':
    'The amplitude is a complex number, represented by an arrow of length {0} and direction {1}. The square of the length, {2}, is the probability.',
  'La fase cambia da {0} a {1}: la freccia ruota, la lunghezza e la probabilità restano le stesse.':
    'The phase changes from {0} to {1}: the arrow turns, the length and the probability remain the same.',
  'Se la lunghezza si riduce a {0} la probabilità scende a {1}.':
    'If the length is reduced to {0} the probability falls to {1}.',
  'Un bit con le sue due posizioni accanto a un qubit con le sue ampiezze':
    'A bit with its two positions beside a qubit with its amplitudes',
  'Un bit occupa una di due posizioni. Il qubit possiede due stati corrispondenti, |0⟩ e |1⟩, rappresentati da due direzioni perpendicolari.':
    'A bit occupies one of two positions. The qubit has two corresponding states, |0⟩ and |1⟩, represented by two perpendicular directions.',
  'Il bit passa da 0 a 1 scambiando posizione, il qubit con una rotazione di un quarto di giro.':
    'The bit passes from 0 to 1 by changing position, the qubit by a rotation of a quarter turn.',
  'Il qubit ammette anche ogni direzione intermedia: qui le ampiezze sono 3/5 e 4/5, e una lettura restituisce 1 con probabilità {0}. Il bit non ha posizioni corrispondenti.':
    'The qubit also admits every intermediate direction: here the amplitudes are 3/5 and 4/5, and a reading returns 1 with probability {0}. The bit has no corresponding positions.',
  'Le frecce delle due ampiezze di un qubit, e la probabilità dell’esito 0 dopo la porta H':
    'The arrows of the two amplitudes of a qubit, and the probability of the outcome 0 after the gate H',
  'esito 0 dopo H': 'outcome 0 after H',
  'Le due ampiezze hanno la stessa lunghezza e la stessa fase: dopo una porta H l’esito 0 è certo.':
    'The two amplitudes have the same length and the same phase: after a gate H the outcome 0 is certain.',
  'Una fase globale ruota insieme le due frecce. Il loro angolo reciproco non cambia, e con esso nessuna probabilità.':
    'A global phase turns the two arrows together. The angle between them does not change, and with it no probability.',
  'Una fase relativa ruota una sola freccia: ora le due sono opposte, e dopo la porta H l’esito 0 è impossibile.':
    'A relative phase turns only one arrow: now the two are opposite, and after the gate H the outcome 0 is impossible.',
  'Uno stato nel piano di |0⟩ e |1⟩ prima e dopo una lettura':
    'A state in the plane of |0⟩ and |1⟩ before and after a reading',
  'esito 0': 'outcome 0',
  'esito 1': 'outcome 1',
  'Con ampiezze 3/5 e 4/5 la lettura dà 0 con probabilità {0} e 1 con probabilità {1}. Quale dei due si presenterà è impossibile da prevedere.':
    'With amplitudes 3/5 and 4/5 the reading gives 0 with probability {0} and 1 with probability {1}. Which of the two will occur is impossible to predict.',
  'La lettura ha dato 1, e lo stato è diventato |1⟩. Le ampiezze precedenti non si possono più ricavare.':
    'The reading has given 1, and the state has become |1⟩. The previous amplitudes can no longer be obtained.',
  'Una seconda lettura immediata conferma l’esito: lo stato è già |1⟩.':
    'A second immediate reading confirms the outcome: the state is already |1⟩.',
  'La perdita di energia e la perdita di fase di un qubit nel tempo':
    'The loss of energy and the loss of phase of a qubit over time',
  'Energia, T₁': 'Energy, T₁',
  'Fase, T₂': 'Phase, T₂',
  'Dopo {0} microsecondi il qubit è ancora in |1⟩ con probabilità {1}, e il contrasto dell’interferenza è {2}.':
    'After {0} microseconds the qubit is still in |1⟩ with probability {1}, and the contrast of the interference is {2}.',
  'Due qubit partono al tempo 0: uno nello stato |1⟩, l’altro in una sovrapposizione. I valori T₁ = {0} e T₂ = {1} microsecondi sono di esempio.':
    'Two qubits start at time 0: one in the state |1⟩, the other in a superposition. The values T₁ = {0} and T₂ = {1} microseconds are an example.',
  'La probabilità del livello superiore in funzione della durata di un impulso':
    'The probability of the upper level as a function of the duration of a pulse',
  'Il qubit si trova nel livello inferiore, |0⟩, e l’impulso comincia ad agire.':
    'The qubit is in the lower level, |0⟩, and the pulse begins to act.',
  'Un impulso con Ωt = π/2 porta la probabilità di |1⟩ al {0}: è una sovrapposizione con ampiezze di uguale modulo.':
    'A pulse with Ωt = π/2 brings the probability of |1⟩ to {0}: it is a superposition with amplitudes of equal modulus.',
  'Prolungato fino a π, l’impulso inverte il qubit, come la porta X.':
    'Prolonged up to π, the pulse inverts the qubit, like the gate X.',
  'Con 2π il qubit è tornato al livello inferiore: la durata dell’impulso determina quale porta venga eseguita.':
    'With 2π the qubit is back in the lower level: the duration of the pulse determines which gate is performed.',
  'Una fila di ioni sospesi fra gli elettrodi di una trappola':
    'A row of ions suspended between the electrodes of a trap',
  Elettrodo: 'Electrode',
  Laser: 'Laser',
  'I campi elettrici tengono sospesi nel vuoto alcuni ioni, che si respingono e si dispongono in fila. Due livelli interni di ciascuno rappresentano 0 e 1.':
    'The electric fields keep a few ions suspended in a vacuum; they repel each other and arrange themselves in a row. Two internal levels of each represent 0 and 1.',
  'Un impulso laser diretto su un solo ione ne ruota lo stato: è una porta su un qubit.':
    'A laser pulse aimed at a single ion turns its state: it is a gate on one qubit.',
  'Due impulsi su ioni diversi ne accoppiano gli stati attraverso la vibrazione comune della fila, e realizzano una porta su due qubit.':
    'Two pulses on different ions couple their states through the common vibration of the row, and realize a gate on two qubits.',
  // figures/concepts/vectors.mjs
  'Il bra di uno stato moltiplicato per il suo ket, componente per componente':
    'The bra of a state multiplied by its ket, component by component',
  'Il ket è la colonna delle ampiezze, qui 3/5 e 4i/5.':
    'The ket is the column of the amplitudes, here 3/5 and 4i/5.',
  'Il bra è la riga delle ampiezze coniugate: il segno della parte immaginaria si inverte.':
    'The bra is the row of the conjugate amplitudes: the sign of the imaginary part is inverted.',
  'Ogni elemento della riga si moltiplica per quello corrispondente della colonna: 9/25 e, poiché −4i per 4i è 16, 16/25.':
    'Each element of the row is multiplied by the corresponding one of the column: 9/25 and, since −4i times 4i is 16, 16/25.',
  'La somma dei due prodotti è 1. Per qualunque stato il prodotto ⟨ψ|ψ⟩ è la somma delle probabilità.':
    'The sum of the two products is 1. For any state the product ⟨ψ|ψ⟩ is the sum of the probabilities.',
  'Lo stesso stato proiettato sugli assi di due basi': 'The same state projected on the axes of two bases',
  primo: 'first',
  secondo: 'second',
  'Lo stato ha ampiezze 3/5 e 4/5. Nella base di |0⟩ e |1⟩ le sue proiezioni danno le probabilità {0} e {1}.':
    'The state has amplitudes 3/5 and 4/5. In the basis of |0⟩ and |1⟩ its projections give the probabilities {0} and {1}.',
  'Nella base di |+⟩ e |−⟩ la stessa freccia dà {0} e {1}. Lo stato è rimasto fermo, ed è cambiata la domanda.':
    'In the basis of |+⟩ and |−⟩ the same arrow gives {0} and {1}. The state has stayed still, and the question has changed.',
  'Due stati nel piano delle ampiezze, il loro prodotto scalare e la possibilità di distinguerli':
    'Two states in the plane of the amplitudes, their scalar product and the possibility of distinguishing them',
  prodotto: 'product',
  riconoscerli: 'recognising them',
  'I due stati sono perpendicolari: il prodotto scalare è 0, e una misura li distingue con certezza.':
    'The two states are perpendicular: the scalar product is 0, and a measurement distinguishes them with certainty.',
  'Con un angolo di 45° il prodotto è {0}, e la migliore misura riconosce lo stato preparato con probabilità {1}.':
    'With an angle of 45° the product is {0}, and the best measurement recognises the prepared state with probability {1}.',
  'Con un angolo di 10° il prodotto è {0}. La probabilità è {1}, vicina a quella di una risposta a caso.':
    'With an angle of 10° the product is {0}. The probability is {1}, close to that of a random answer.',
  'Quattro stati nel piano delle ampiezze e le loro immagini attraverso la porta X':
    'Four states in the plane of the amplitudes and their images through the gate X',
  Stato: 'State',
  'Immagine attraverso X': 'Image through X',
  'La porta X trasforma |0⟩ in |1⟩: l’immagine ha un’altra direzione, e |0⟩ non è un autovettore.':
    'The gate X transforms |0⟩ into |1⟩: the image has another direction, and |0⟩ is not an eigenvector.',
  'Uno stato a 20° viene portato a 70°. Per quasi tutte le direzioni l’immagine è diversa dallo stato.':
    'A state at 20° is brought to 70°. For almost all directions the image differs from the state.',
  'Lo stato |+⟩, a 45°, coincide con la propria immagine: è un autovettore, con autovalore +1.':
    'The state |+⟩, at 45°, coincides with its own image: it is an eigenvector, with eigenvalue +1.',
  'Lo stato |−⟩ viene rovesciato e conserva la propria retta: è un autovettore, con autovalore −1.':
    'The state |−⟩ is reversed and keeps its own line: it is an eigenvector, with eigenvalue −1.',
  'I quattro termini della disuguaglianza di Bell e la loro somma':
    'The four terms of Bell’s inequality and their sum',
  'Limite classico, 2': 'Classical limit, 2',
  'Se le quattro grandezze hanno valori fissati in anticipo, per esempio tutti uguali a 1, i termini sono 1, 1, 1 e −1. La somma S è 2, e nessuna scelta la supera.':
    'If the four quantities have values fixed in advance, for example all equal to 1, the terms are 1, 1, 1 and −1. The sum S is 2, and no choice exceeds it.',
  'Una coppia di Bell dà a ciascun termine il valore {0}, con il segno che compare nella somma: S raggiunge {1} e supera il limite.':
    'A Bell pair gives each term the value {0}, with the sign that appears in the sum: S reaches {1} and exceeds the limit.',
  'La freccia di un qubit nella sfera di Bloch, che si accorcia quando il qubit è legato ad altri':
    'The arrow of a qubit in the Bloch sphere, which becomes shorter when the qubit is tied to others',
  'entropia, in bit': 'entropy, in bits',
  'Una freccia di lunghezza 1 termina sulla superficie: il qubit possiede uno stato proprio, e la sua entropia è nulla.':
    'An arrow of length 1 ends on the surface: the qubit has a state of its own, and its entropy is zero.',
  'Una freccia di lunghezza 0,6 rappresenta uno stato misto. L’entropia è {0} bit.':
    'An arrow of length 0.6 represents a mixed state. The entropy is {0} bits.',
  'Al centro la freccia si annulla e ogni misura dà esiti equiprobabili: è la condizione di ciascun qubit di una coppia di Bell, con entropia 1 bit.':
    'At the centre the arrow vanishes and every measurement gives equally likely outcomes: it is the condition of each qubit of a Bell pair, with an entropy of 1 bit.',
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
  'Newton formula le leggi del moto: lo stato presente di un sistema ne determina il futuro.':
    'Newton formulates the laws of motion: the present state of a system determines its future.',
  'Maxwell descrive la luce come un campo, un ente esteso nello spazio e retto da equazioni proprie.':
    'Maxwell describes light as a field, an entity extended in space and governed by equations of its own.',
  'Planck deduce lo spettro del corpo nero contando elementi finiti di energia, e lascia aperto il loro significato.':
    'Planck deduces the spectrum of the black body by counting finite elements of energy, and leaves their meaning open.',
  'Bohr attribuisce all’atomo stati stazionari, e fra l’uno e l’altro passaggi privi di descrizione.':
    'Bohr attributes stationary states to the atom, and between one and another passages without a description.',
  'Heisenberg, Born e Jordan costruiscono la meccanica delle matrici; pochi mesi dopo Schrödinger scrive l’equazione delle onde.':
    'Heisenberg, Born and Jordan construct matrix mechanics; a few months later Schrödinger writes the equation of waves.',
  'Heisenberg formula le relazioni di indeterminazione, Bohr la complementarità; a Bruxelles l’interpretazione resta controversa.':
    'Heisenberg formulates the uncertainty relations, Bohr complementarity; in Brussels the interpretation remains controversial.',
  'Bell trasforma una discussione sulla realtà e sulla località in una disuguaglianza che si può sottoporre a esperimento.':
    'Bell turns a discussion on reality and locality into an inequality that can be submitted to experiment.',
  'Deutsch definisce il calcolatore quantistico universale: ciò che era apparso un limite diventa una risorsa.':
    'Deutsch defines the universal quantum computer: what had appeared as a limit becomes a resource.',
  'Otto tappe del passaggio dalla fisica classica al calcolo quantistico':
    'Eight stages of the passage from classical physics to quantum computing',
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
  // figures/transition/atoms.mjs
  'L’energia massima degli elettroni liberati dalla luce, in funzione della frequenza':
    'The greatest energy of the electrons freed by light, as a function of the frequency',
  'Frequenza della luce, in 10¹⁵ hertz': 'Frequency of the light, in 10¹⁵ hertz',
  Sodio: 'Sodium',
  Zinco: 'Zinc',
  'Sotto una frequenza di soglia, per il sodio circa {0}, nessun elettrone viene liberato, per quanto intensa sia la luce.':
    'Below a threshold frequency, about {0} for sodium, no electron is freed, however intense the light.',
  'Oltre la soglia l’energia massima degli elettroni cresce in proporzione alla frequenza. Una luce più intensa ne libera un numero maggiore, con la stessa energia massima.':
    'Above the threshold the greatest energy of the electrons grows in proportion to the frequency. A more intense light frees a larger number of them, with the same greatest energy.',
  'Con un altro metallo cambia la soglia, e la retta resta parallela alla prima: la pendenza è la costante di Planck, la stessa per tutti.':
    'With another metal the threshold changes, and the line remains parallel to the first: the slope is Planck’s constant, the same for all.',
  'I livelli di energia dell’idrogeno a partire dal secondo, e tre passaggi che emettono luce visibile':
    'The energy levels of hydrogen from the second one up, and three passages that emit visible light',
  'Passando dal livello {0} al livello 2 l’atomo emette luce di {1} nanometri.':
    'Passing from level {0} to level 2 the atom emits light of {1} nanometres.',
  'L’elettrone può possedere soltanto le energie indicate dai piani, che si infittiscono verso l’alto. Il livello più basso, il primo, si trova molto al di sotto ed è omesso.':
    'The electron can have only the energies shown by the planes, which become denser upwards. The lowest level, the first, lies far below and is omitted.',
  'È la riga rossa dello spettro.': 'It is the red line of the spectrum.',
  'È una riga azzurra.': 'It is a blue line.',
  'Le tre lunghezze d’onda sono quelle misurate da Ångström e riassunte da Balmer in una formula.':
    'The three wavelengths are those measured by Ångström and summarised by Balmer in a formula.',
  'Un raggio X deviato da un elettrone, e l’aumento della sua lunghezza d’onda':
    'An X-ray deflected by an electron, and the increase of its wavelength',
  aumento: 'increase',
  'Raggio incidente': 'Incident ray',
  'Il raggio colpisce un elettrone e viene deviato, qui di 30°. La sua lunghezza d’onda aumenta di {0} picometri, millesimi di miliardesimo di metro.':
    'The ray strikes an electron and is deflected, here by 30°. Its wavelength increases by {0} picometres, thousandths of a billionth of a metre.',
  'Con una deviazione di 90° l’aumento è di {0} picometri, qualunque sia la lunghezza d’onda iniziale.':
    'With a deflection of 90° the increase is {0} picometres, whatever the initial wavelength.',
  'Quando il raggio torna indietro l’aumento è massimo, {0} picometri. È il valore che si ottiene trattando l’urto come quello fra due particelle, con energia e quantità di moto conservate.':
    'When the ray comes back the increase is greatest, {0} picometres. It is the value obtained by treating the impact as one between two particles, with energy and momentum conserved.',
  // figures/transition/cavity.mjs
  'Una cavità con un piccolo foro, vista senza il coperchio, e un raggio che vi entra':
    'A cavity with a small hole, seen without its lid, and a ray that enters it',
  Foro: 'Hole',
  'Parete a temperatura uniforme': 'Wall at uniform temperature',
  'Le pareti di una cavità hanno la stessa temperatura in ogni punto. Un piccolo foro la mette in comunicazione con l’esterno; nel disegno il coperchio è omesso.':
    'The walls of a cavity have the same temperature at every point. A small hole connects it with the outside; in the drawing the lid is omitted.',
  'Un raggio entra dal foro e incontra una parete, che ne assorbe l’80% e diffonde il resto: ne rimane il {0}.':
    'A ray enters through the hole and meets a wall, which absorbs 80% of it and scatters the rest: {0} of it remains.',
  'Dopo la seconda parete ne rimane il {0}.': 'After the second wall {0} of it remains.',
  'Dopo la terza ne rimane lo {0}. Quasi nulla ritrova l’uscita: visto dall’esterno il foro assorbe ogni radiazione, e si comporta come un corpo nero.':
    'After the third {0} of it remains. Almost nothing finds the way out: seen from outside the hole absorbs all radiation, and behaves as a black body.',
  'Anche le pareti emettono. La radiazione che esce dal foro è un campione di quella in equilibrio nella cavità, e dipende dalla sola temperatura.':
    'The walls emit too. The radiation that leaves the hole is a sample of the one in equilibrium in the cavity, and depends on the temperature alone.',
  // figures/transition/chances.mjs
  'La probabilità di ogni ripartizione delle molecole fra le due metà di un recipiente':
    'The probability of every partition of the molecules between the two halves of a container',
  'Sulla base è indicata la parte di molecole che si trova a sinistra. Con dieci molecole la ripartizione in parti uguali si realizza in {0} modi su {1}, quella con tutte a sinistra in uno solo.':
    'The base shows the share of molecules on the left. With ten molecules the partition into equal parts is realised in {0} ways out of {1}, the one with all of them on the left in only one.',
  'Con cento molecole la probabilità si concentra: la parte a sinistra è compresa fra il 35% e il 65% nel {0} dei casi. Per un grammo di gas ogni scarto osservabile dalla metà è praticamente impossibile.':
    'With a hundred molecules the probability is concentrated: the share on the left is between 35% and 65% in {0} of the cases. For a gram of gas every observable deviation from one half is practically impossible.',
  'Il numero di palline a sinistra in un modello di mescolamento, e lo stesso percorso a ritroso':
    'The number of balls on the left in a model of mixing, and the same path backwards',
  Estrazioni: 'Draws',
  Metà: 'Half',
  'Quaranta palline numerate si trovano a sinistra. A ogni passo se ne estrae una a caso, che cambia lato.':
    'Forty numbered balls are on the left. At every step one is drawn at random, and changes side.',
  'Il numero di quelle a sinistra scende verso la metà, raggiunta dopo {0} estrazioni.':
    'The number of those on the left falls towards one half, reached after {0} draws.',
  'In seguito oscilla intorno alla metà. Nessuna regola vieta il ritorno alla condizione iniziale: è soltanto improbabile, una volta ogni 2⁴⁰ passi circa.':
    'It then oscillates around one half. No rule forbids the return to the initial condition: it is only improbable, about once every 2⁴⁰ steps.',
  'Ripetendo le stesse mosse nell’ordine opposto si torna all’inizio. Il percorso a ritroso è altrettanto lecito, e richiede una sequenza di estrazioni particolarissima.':
    'Repeating the same moves in the opposite order one returns to the beginning. The backward path is equally admissible, and requires a very special sequence of draws.',
  // figures/transition/counting.mjs
  'Tre risonatori che si dividono la stessa energia, composta di elementi uguali':
    'Three resonators that share the same energy, composed of equal elements',
  'Tre risonatori possiedono insieme l’energia E, divisa in tre elementi uguali: qui due al primo, uno al secondo, nessuno al terzo. Una distribuzione di questo genere si chiama complessione.':
    'Three resonators together have the energy E, divided into three equal elements: here two to the first, one to the second, none to the third. A distribution of this kind is called a complexion.',
  'Assegnando tutti gli elementi al secondo si ha un’altra complessione. Scambiare fra loro due elementi non ne produce una nuova: conta quanti ne riceve ciascuno.':
    'By assigning all the elements to the second one obtains another complexion. Exchanging two elements does not produce a new one: what counts is how many each receives.',
  'Sulla base la complessione è scritta con una stringa: 1 per ogni elemento, 0 per ogni passaggio al risonatore seguente. Tre cifre 1 si collocano in cinque posti in {0} modi.':
    'On the base the complexion is written as a string: 1 for every element, 0 for every passage to the next resonator. Three digits 1 are placed in five positions in {0} ways.',
  'Dimezzando gli elementi, a parità di energia, le complessioni diventano {0}. Il loro numero cresce senza limite quando gli elementi si riducono.':
    'By halving the elements, at equal energy, the complexions become {0}. Their number grows without limit as the elements shrink.',
  // figures/transition/fields.mjs
  'Due onde di uguale ampiezza e la loro somma, per tre differenze di fase':
    'Two waves of equal amplitude and their sum, for three differences of phase',
  Prima: 'First',
  Seconda: 'Second',
  'Due onde con la stessa fase si sommano cresta con cresta: l’ampiezza raddoppia, e l’intensità, che ne è il quadrato, è quattro volte quella di una sola.':
    'Two waves with the same phase are added crest to crest: the amplitude doubles, and the intensity, which is its square, is four times that of a single one.',
  'Con uno sfasamento di un quarto di lunghezza d’onda l’intensità è {0} volte quella di una sola onda, la semplice somma delle due.':
    'With a phase difference of a quarter of a wavelength the intensity is {0} times that of a single wave, the simple sum of the two.',
  'Con uno sfasamento di mezza lunghezza d’onda le creste coincidono con i ventri, e le due onde si annullano. Luce aggiunta a luce produce oscurità.':
    'With a phase difference of half a wavelength the crests coincide with the troughs, and the two waves cancel out. Light added to light produces darkness.',
  'Un’onda elettromagnetica, con il campo elettrico e quello magnetico perpendicolari':
    'An electromagnetic wave, with the electric and the magnetic field perpendicular',
  'Campo elettrico': 'Electric field',
  'Campo magnetico': 'Magnetic field',
  'Il campo elettrico e quello magnetico sono perpendicolari fra loro e alla direzione di propagazione. In ogni punto dello spazio una coppia di frecce ne dà il valore.':
    'The electric field and the magnetic one are perpendicular to each other and to the direction of propagation. At every point of space a pair of arrows gives their value.',
  'Un campo elettrico che varia genera un campo magnetico, e questo, variando, genera un campo elettrico: la configurazione avanza senza che alcun corpo si sposti.':
    'A varying electric field generates a magnetic field, and this, by varying, generates an electric field: the configuration advances without any body moving.',
  'La velocità dell’avanzamento dipende da due costanti che si misurano con cariche e correnti, e coincide con quella della luce.':
    'The velocity of the advance depends on two constants measured with charges and currents, and coincides with that of light.',
  'Quante ampiezze descrivono un numero crescente di onde, e altrettanti qubit':
    'How many amplitudes describe a growing number of waves, and as many qubits',
  'Sulla base è indicato il numero dei sistemi. Per descrivere n onde classiche, ciascuna con due componenti, bastano 2n ampiezze: ogni onda ha le proprie.':
    'The base shows the number of systems. To describe n classical waves, each with two components, 2n amplitudes suffice: every wave has its own.',
  'Per n qubit ne occorrono 2ⁿ, una per ogni combinazione dei valori: con sei qubit sono già {0}. L’interferenza è comune ai due casi, il numero delle ampiezze li distingue.':
    'For n qubits 2ⁿ of them are needed, one for every combination of the values: with six qubits they are already {0}. Interference is common to the two cases, the number of amplitudes distinguishes them.',
  // figures/transition/isochromatic.mjs
  'Le misure di Rubens e Kurlbaum a 51,2 micrometri e le previsioni di tre leggi':
    'The measurements of Rubens and Kurlbaum at 51.2 micrometres and the predictions of three laws',
  'Temperatura, °C': 'Temperature, °C',
  'Deviazione, mm': 'Deflection, mm',
  Misure: 'Measurements',
  'Le deviazioni dello strumento, in millimetri, sono quelle pubblicate nel 1900. Fra 20 °C e 1500 °C l’intensità cresce quasi in proporzione alla temperatura.':
    'The deflections of the instrument, in millimetres, are those published in 1900. Between 20 °C and 1500 °C the intensity grows almost in proportion to the temperature.',
  'La legge di Wien, adattata alla misura di 1000 °C, prevede una saturazione: a 1500 °C dà {0}, contro {1} osservato.':
    'Wien’s law, fitted to the measurement at 1000 °C, predicts a saturation: at 1500 °C it gives {0}, against {1} observed.',
  'La legge di Rayleigh segue l’andamento, con uno scarto sistematico: {0} a 1500 °C, e un valore troppo basso alle temperature inferiori.':
    'Rayleigh’s law follows the trend, with a systematic deviation: {0} at 1500 °C, and too low a value at the lower temperatures.',
  'La formula di Planck resta entro pochi millimetri da ogni misura; a 1500 °C dà {0}.':
    'Planck’s formula remains within a few millimetres of every measurement; at 1500 °C it gives {0}.',
  // figures/transition/limits.mjs
  'Le distribuzioni della posizione e della quantità di moto di una particella':
    'The distributions of the position and of the momentum of a particle',
  posizione: 'position',
  'quantità di moto': 'momentum',
  'Uno stato di minima indeterminazione: le due curve sono le distribuzioni degli esiti di molte misure. Le larghezze sono {0} e {1}, in unità scelte in modo che il loro prodotto non possa scendere sotto 0,5.':
    'A state of minimum uncertainty: the two curves are the distributions of the outcomes of many measurements. The widths are {0} and {1}, in units chosen so that their product cannot fall below 0.5.',
  'Uno stato nel quale la posizione è meglio definita, {0}, ha una quantità di moto più dispersa, {1}.':
    'A state in which the position is better defined, {0}, has a more dispersed momentum, {1}.',
  'Nel caso opposto, con una posizione larga {0}, la quantità di moto è concentrata: {1}. Il prodotto è lo stesso nei tre casi.':
    'In the opposite case, with a position of width {0}, the momentum is concentrated: {1}. The product is the same in the three cases.',
  'Il contrasto delle frange e la conoscenza del cammino, legati da una circonferenza':
    'The contrast of the fringes and the knowledge of the path, linked by a circle',
  frange: 'fringes',
  Cammino: 'Path',
  cammino: 'path',
  'Se nulla distingue i due cammini le frange hanno contrasto massimo, e sul cammino percorso si può soltanto tirare a indovinare.':
    'If nothing distinguishes the two paths the fringes have the greatest contrast, and the path travelled can only be guessed.',
  'Una traccia parziale offre una conoscenza parziale: qui il {0} di quella possibile, con frange ancora visibili al {1}. I quadrati delle due quantità sommano a 1.':
    'A partial trace offers partial knowledge: here {0} of what is possible, with fringes still visible at {1}. The squares of the two quantities add up to 1.',
  'Quando la traccia identifica il cammino con certezza le frange scompaiono. Fra i due estremi il passaggio è continuo.':
    'When the trace identifies the path with certainty the fringes disappear. Between the two extremes the passage is continuous.',
  // figures/transition/mechanics.mjs
  'La differenza fra i due prodotti di posizione e quantità di moto, livello per livello':
    'The difference between the two products of position and momentum, level by level',
  'Troncando le tabelle ai primi quattro livelli, la differenza fra i prodotti nei due ordini vale 1 sui primi tre e {0} sull’ultimo: la somma degli elementi è sempre zero.':
    'By cutting the tables at the first four levels, the difference between the products in the two orders is 1 on the first three and {0} on the last: the sum of the elements is always zero.',
  'Con sei livelli il valore anomalo si sposta all’ultimo posto, e vale {0}.':
    'With six levels the anomalous value moves to the last place, and is {0}.',
  'Con otto livelli accade lo stesso. La regola, che richiede il valore 1 ovunque, è soddisfatta soltanto da tabelle infinite: nessun sistema con un numero finito di stati possiede una posizione e una quantità di moto di questo genere.':
    'With eight levels the same happens. The rule, which requires the value 1 everywhere, is satisfied only by infinite tables: no system with a finite number of states has a position and a momentum of this kind.',
  'Le prime tre onde stazionarie di una particella chiusa in una scatola':
    'The first three standing waves of a particle enclosed in a box',
  energia: 'energy',
  Onda: 'Wave',
  Probabilità: 'Probability',
  'Un’onda chiusa fra due pareti deve annullarsi agli estremi, come quella di una corda. La più semplice compie mezza oscillazione.':
    'A wave enclosed between two walls must vanish at the ends, like that of a string. The simplest one completes half an oscillation.',
  'La seconda ne compie due mezze, e la sua energia è quattro volte quella della prima. I valori intermedi sono esclusi dalla condizione agli estremi.':
    'The second completes two halves, and its energy is four times that of the first. The intermediate values are excluded by the condition at the ends.',
  'La terza ha energia nove volte maggiore. Il quadrato dell’onda, in ambra, è la probabilità di trovare la particella in ciascun punto.':
    'The third has an energy nine times as large. The square of the wave, in amber, is the probability of finding the particle at each point.',
  // figures/transition/readings.mjs
  'Tre affermazioni sulla teoria quantistica, che non possono essere vere insieme':
    'Three statements on quantum theory, which cannot be true together',
  'Stato completo': 'Complete state',
  'Evoluzione lineare': 'Linear evolution',
  'Esiti unici': 'Unique outcomes',
  'La prima affermazione dice che il vettore di stato descrive il sistema per intero, la seconda che evolve sempre secondo un’equazione lineare, la terza che ogni misura ha un solo esito. Insieme si contraddicono.':
    'The first statement says that the state vector describes the system entirely, the second that it always evolves according to a linear equation, the third that every measurement has a single outcome. Together they contradict one another.',
  'La teoria di de Broglie e Bohm rinuncia alla completezza: oltre allo stato esistono le posizioni delle particelle.':
    'The theory of de Broglie and Bohm gives up completeness: besides the state there exist the positions of the particles.',
  'Le teorie del collasso modificano l’equazione: lo stato di un corpo macroscopico si riduce spontaneamente a una sola alternativa.':
    'The collapse theories modify the equation: the state of a macroscopic body is spontaneously reduced to a single alternative.',
  'L’interpretazione di Everett rinuncia all’unicità degli esiti: tutti si realizzano, ciascuno rispetto a un diverso stato dell’osservatore.':
    'Everett’s interpretation gives up the uniqueness of outcomes: all of them occur, each relative to a different state of the observer.',
  'Le alternative che si formano con due misure successive, e il loro peso':
    'The alternatives formed by two successive measurements, and their weight',
  'Un qubit ha ampiezze 3/5 e 4/5. Prima della misura l’osservatore si trova in un solo stato, qui rappresentato dalla colonna di peso 1.':
    'A qubit has amplitudes 3/5 and 4/5. Before the measurement the observer is in a single state, represented here by the column of weight 1.',
  'Trattando la misura come un’interazione ordinaria si ottengono due termini, in ciascuno dei quali l’osservatore ha registrato un esito. I pesi sono i quadrati delle ampiezze.':
    'By treating the measurement as an ordinary interaction one obtains two terms, in each of which the observer has recorded an outcome. The weights are the squares of the amplitudes.',
  'La misura di un secondo qubit preparato allo stesso modo divide di nuovo ogni termine. I termini non interferiscono più fra loro, e i pesi continuano a sommare a 1.':
    'The measurement of a second qubit prepared in the same way divides every term again. The terms no longer interfere with one another, and the weights still add up to 1.',
  'Le traiettorie delle particelle dopo due fenditure, nella teoria di de Broglie e Bohm':
    'The trajectories of the particles after two slits, in the theory of de Broglie and Bohm',
  'prima fenditura': 'first slit',
  'seconda fenditura': 'second slit',
  'Ogni particella parte da un punto preciso di una delle due fenditure. La posizione iniziale è ignota, e le possibili posizioni sono distribuite secondo la regola di Born.':
    'Every particle starts from a precise point of one of the two slits. The initial position is unknown, and the possible positions are distributed according to Born’s rule.',
  'La velocità in ogni punto è determinata dall’onda, che ha attraversato entrambe le fenditure. Le traiettorie si addensano nelle direzioni delle frange chiare.':
    'The velocity at every point is determined by the wave, which has passed through both slits. The trajectories gather in the directions of the bright fringes.',
  'Le traiettorie delle due fenditure non attraversano mai l’asse centrale: dalla posizione dell’arrivo si risale alla fenditura. Le previsioni sull’insieme degli arrivi sono quelle della teoria ordinaria.':
    'The trajectories of the two slits never cross the central axis: from the position of the arrival one goes back to the slit. The predictions on the set of the arrivals are those of the ordinary theory.',
  // figures/transition/reality.mjs
  'Nove osservabili di due qubit in una tabella, con il prodotto di ogni riga e di ogni colonna':
    'Nine observables of two qubits in a table, with the product of every row and of every column',
  'Ogni casella è un’osservabile di due qubit, con i soli valori +1 e −1: XI misura X sul primo, ZZ il prodotto delle due Z. Le tre caselle di una riga, o di una colonna, si possono misurare insieme.':
    'Every cell is an observable of two qubits, with only the values +1 and −1: XI measures X on the first, ZZ the product of the two Z. The three cells of a row, or of a column, can be measured together.',
  'Il prodotto dei tre esiti di una riga vale sempre +1.':
    'The product of the three outcomes of a row is always +1.',
  'Il prodotto dei tre esiti vale +1 anche nelle prime due colonne, e −1 nella terza.':
    'The product of the three outcomes is +1 also in the first two columns, and −1 in the third.',
  'Si supponga che ogni casella possieda un valore prima della misura. Il prodotto dei nove valori sarebbe +1 calcolato per righe e −1 calcolato per colonne: qualunque assegnazione, come questa, viola almeno una condizione.':
    'Suppose that every cell has a value before the measurement. The product of the nine values would be +1 computed by rows and −1 computed by columns: any assignment, like this one, violates at least one condition.',
  'La somma S per ognuno dei sedici piani possibili, e il valore quantistico':
    'The sum S for each of the sixteen possible plans, and the quantum value',
  'I sedici piani': 'The sixteen plans',
  'Se i risultati sono fissati in anticipo, ciascuno dei due osservatori dispone di due risposte, una per ogni domanda. I piani possibili sono sedici, e la somma S vale sempre 2 oppure −2.':
    'If the results are fixed in advance, each of the two observers has two answers, one for every question. The possible plans are sixteen, and the sum S is always 2 or −2.',
  'Una teoria che scelga il piano a caso ottiene una media dei sedici valori, compresa quindi fra −2 e 2.':
    'A theory that chooses the plan at random obtains a mean of the sixteen values, which therefore lies between −2 and 2.',
  'Una coppia di Bell dà {0}. Nessuna mescolanza di piani la può imitare, comunque sia costruita.':
    'A Bell pair gives {0}. No mixture of plans can imitate it, however it is constructed.',
  // figures/transition/resonators.mjs
  'L’energia media di cinque risonatori di frequenza crescente alla stessa temperatura':
    'The mean energy of five resonators of increasing frequency at the same temperature',
  'Sulla base sono indicati i valori di hν/kT. Secondo la fisica classica ogni risonatore possiede in media la stessa energia kT, qualunque sia la sua frequenza.':
    'The base shows the values of hν/kT. According to classical physics every resonator has on average the same energy kT, whatever its frequency.',
  'Secondo la formula di Planck l’energia media diminuisce al crescere della frequenza: è il {0} di kT quando hν = kT, e lo {1} quando hν = 8kT.':
    'According to Planck’s formula the mean energy decreases as the frequency grows: it is {0} of kT when hν = kT, and {1} when hν = 8kT.',
  'Raddoppiando la temperatura ogni rapporto si dimezza, e le frequenze più alte cominciano a partecipare. Le altezze sono riferite al nuovo valore di kT.':
    'When the temperature is doubled every ratio is halved, and the higher frequencies begin to take part. The heights refer to the new value of kT.',
  // figures/transition/returning.mjs
  'La probabilità di trovare un oscillatore in ogni punto, a tre livelli di energia':
    'The probability of finding an oscillator at every point, at three levels of energy',
  'Posizione, come parte dell’ampiezza': 'Position, as a part of the amplitude',
  Quantistica: 'Quantum',
  Classica: 'Classical',
  'Un oscillatore classico si trova più spesso vicino agli estremi, dove rallenta. Al primo livello eccitato la distribuzione quantistica non le somiglia affatto, ed è nulla al centro.':
    'A classical oscillator is found more often near the ends, where it slows down. At the first excited level the quantum distribution does not resemble it at all, and is zero at the centre.',
  'Al sesto livello le oscillazioni si infittiscono, e la loro media si avvicina alla curva classica.':
    'At the sixth level the oscillations become denser, and their mean approaches the classical curve.',
  'Al quarantesimo uno strumento di risoluzione limitata vedrebbe soltanto la media, che coincide con la distribuzione classica. Le oscillazioni restano, e una misura abbastanza fine le rivelerebbe.':
    'At the fortieth an instrument of limited resolution would see only the mean, which coincides with the classical distribution. The oscillations remain, and a sufficiently fine measurement would reveal them.',
  // figures/transition/spectrum.mjs
  'La densità di energia della radiazione secondo tre leggi, in funzione della frequenza':
    'The energy density of the radiation according to three laws, as a function of the frequency',
  'Frequenza, come rapporto hν/kT': 'Frequency, as the ratio hν/kT',
  Equipartizione: 'Equipartition',
  'La formula di Planck, espressa in funzione di hν/kT, è una sola curva per tutte le temperature. Il massimo si trova a hν = {0} kT, e si sposta quindi in proporzione alla temperatura.':
    'Planck’s formula, expressed as a function of hν/kT, is a single curve for all temperatures. The maximum is at hν = {0} kT, and therefore moves in proportion to the temperature.',
  'La legge di Wien ne riproduce il ramo di destra: a hν = 6kT vale il {0} di quella di Planck, a hν = kT/2 soltanto il {1}.':
    'Wien’s law reproduces its right-hand branch: at hν = 6kT it is {0} of Planck’s, at hν = kT/2 only {1}.',
  'L’equipartizione dell’energia ne riproduce l’inizio, e cresce poi senza limite: attribuirebbe alla radiazione un’energia totale infinita.':
    'The equipartition of energy reproduces its beginning, and then grows without limit: it would attribute an infinite total energy to the radiation.',
  // figures/transition/states.mjs
  'Lo spazio delle fasi di un pendolo, con quattro traiettorie':
    'The phase space of a pendulum, with four trajectories',
  Angolo: 'Angle',
  'Quantità di moto': 'Momentum',
  Oscillazioni: 'Oscillations',
  Rotazioni: 'Rotations',
  'Un punto del piano è uno stato: indica insieme l’angolo e la quantità di moto. Qui il pendolo è fermo nel punto di massima inclinazione.':
    'A point of the plane is a state: it indicates together the angle and the momentum. Here the pendulum is at rest at the point of greatest inclination.',
  'La legge del moto assegna a ogni punto il successivo. Il pendolo che oscilla percorre una linea chiusa, sulla quale l’energia resta costante.':
    'The law of motion assigns to every point the next one. The pendulum that oscillates travels along a closed line, on which the energy remains constant.',
  'Con un’energia maggiore la linea chiusa è più ampia. Per ogni punto passa una sola traiettoria, e due traiettorie non si incontrano mai.':
    'With a larger energy the closed line is wider. A single trajectory passes through every point, and two trajectories never meet.',
  'Oltre la linea tratteggiata il pendolo compie giri completi, e la traiettoria attraversa tutto il diagramma.':
    'Beyond the dashed line the pendulum makes complete turns, and the trajectory crosses the whole diagram.',
  'Due stati iniziali quasi uguali, scritti in base due, e la loro distanza dopo alcuni passi':
    'Two almost equal initial states, written in base two, and their distance after some steps',
  distanza: 'distance',
  'Ogni passo raddoppia un numero compreso fra 0 e 1 e ne toglie la parte intera. I due stati iniziali hanno le prime dieci cifre uguali: con dieci cifre di precisione sono lo stesso stato.':
    'Every step doubles a number between 0 and 1 and removes its whole part. The two initial states have the first ten digits equal: with ten digits of precision they are the same state.',
  'In base due un passo elimina la prima cifra e ne porta alla luce una nuova. Dopo quattro passi le cifre che distinguono i due stati, in ambra, sono entrate nella finestra.':
    'In base two a step eliminates the first digit and brings a new one to light. After four steps the digits that distinguish the two states, in amber, have entered the window.',
  'Dopo otto passi le cifre comuni sono due, e la distanza è {0}.':
    'After eight steps the common digits are two, and the distance is {0}.',
  'Dopo dieci passi delle cifre note all’inizio non ne rimane alcuna. La legge ha determinato ogni passaggio, e la previsione è diventata impossibile.':
    'After ten steps none of the digits known at the beginning remains. The law has determined every passage, and the forecast has become impossible.',
  // glossary/entry.mjs
  'Esegui nel laboratorio': 'Run in the laboratory',
  Lezioni: 'Lessons',
  'Vedi anche': 'See also',
  // glossary/glossary.mjs
  'Il testo non è disponibile.': 'The text is not available.',
  'Nessun risultato.': 'No result.',
  '1 voce': '1 entry',
  '{0} voci': '{0} entries',
  'Lettera {0}': 'Letter {0}',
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
  'Le due basi generano gli stessi punti. Il bersaglio in ambra è un punto del reticolo al quale è stato aggiunto un disturbo, e il problema consiste nel ritrovare il punto di partenza arrotondando le coordinate agli interi.':
    'The two bases generate the same points. The amber target is a point of the lattice to which a disturbance has been added, and the problem consists in finding the starting point again by rounding the coordinates to integers.',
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
  // lab/experiments/pendulums.mjs
  'Due pendoli quasi uguali': 'Two almost equal pendulums',
  'Tempo trascorso': 'Time elapsed',
  'Distanza fra i due stati': 'Distance between the two states',
  'Distanza maggiore di 1': 'Distance greater than 1',
  mai: 'never',
  'dal tempo {0}': 'from time {0}',
  Ferma: 'Stop',
  'Due pendoli identici, smorzati e sospinti da una stessa forza periodica, partono da angoli che differiscono pochissimo. Il primo diagramma mostra i due stati, con l’angolo in orizzontale e la velocità in verticale; il secondo la distanza fra di essi al passare del tempo, su una scala in cui ogni tacca vale cento volte la precedente.':
    'Two identical pendulums, damped and driven by the same periodic force, start from angles that differ very slightly. The first diagram shows the two states, with the angle horizontally and the velocity vertically; the second the distance between them as time passes, on a scale in which every notch is a hundred times the previous one.',
  'Le traiettorie dei due pendoli': 'The trajectories of the two pendulums',
  'La distanza fra i due stati nel tempo': 'The distance between the two states over time',
  'Ampiezza della forza': 'Amplitude of the force',
  'Differenza iniziale': 'Initial difference',
  'Con una forza debole l’attrito cancella la differenza iniziale, e i due moti finiscono per coincidere. Con ampiezza 1,2 la distanza cresce in media in modo esponenziale: rendere cento volte più precisa la conoscenza dello stato iniziale prolunga la previsione di un intervallo di tempo limitato.':
    'With a weak force friction erases the initial difference, and the two motions end up coinciding. With amplitude 1.2 the distance grows on average exponentially: making the knowledge of the initial state a hundred times more precise extends the forecast by a limited interval of time.',
  // lab/experiments/radiation.mjs
  'Lo spettro del corpo nero': 'The spectrum of the black body',
  'Massimo dell’emissione': 'Maximum of the emission',
  'Energia nella luce visibile': 'Energy in visible light',
  'Wien rispetto a Planck': 'Wien compared with Planck',
  'Equipartizione rispetto a Planck': 'Equipartition compared with Planck',
  'L’energia emessa da un corpo nero a ogni lunghezza d’onda, secondo la legge di Planck, secondo quella di Wien e secondo l’equipartizione della fisica classica. La scala verticale si adatta alla temperatura, così che il massimo della curva di Planck conservi la stessa altezza.':
    'The energy emitted by a black body at every wavelength, according to Planck’s law, to Wien’s and to the equipartition of classical physics. The vertical scale adapts to the temperature, so that the maximum of Planck’s curve keeps the same height.',
  'Lo spettro previsto dalle tre leggi': 'The spectrum predicted by the three laws',
  Temperatura: 'Temperature',
  'Lunghezza d’onda del confronto': 'Wavelength of the comparison',
  'La banda chiara indica la luce visibile. La curva dell’equipartizione cresce senza limite verso le lunghezze d’onda minori ed esce dal diagramma; alle maggiori si avvicina a quella di Planck, dalla quale invece la legge di Wien si allontana.':
    'The light band indicates visible light. The curve of equipartition grows without limit towards the shorter wavelengths and leaves the diagram; at the longer ones it approaches Planck’s, from which Wien’s law instead moves away.',
  // lab/experiments/slits.mjs
  'Schermo con i singoli arrivi': 'Screen with the single arrivals',
  Arrivi: 'Arrivals',
  'Distanza fra le frange': 'Distance between the fringes',
  'Contrasto delle frange': 'Contrast of the fringes',
  'Un arrivo alla volta': 'One arrival at a time',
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
  'Probabilità dei risultati': 'Probabilities of the results',
  'LEZIONE {0}': 'LESSON {0}',
  'Le lezioni seguono un ordine progressivo, e ciascuna si può leggere anche separatamente. Gli esempi si aprono nell’editor, dove è possibile eseguirli una porta alla volta.':
    'The lessons follow a progressive order, and each can also be read separately. The examples open in the editor, where they can be run one gate at a time.',
  'Glossario e indici': 'Glossary and indexes',
  'Slide del modulo (PDF)': 'Slides of the module (PDF, in Italian)',
  'Pagina del corso': 'Page of the course',
  '← Percorso': '← Path',
  'Lezione {0}': 'Lesson {0}',
  Precedente: 'Previous',
  Successiva: 'Next',
  'Termini nel glossario': 'Terms in the glossary',
  'Torna al laboratorio': 'Back to the laboratory',
  'Modalità di lettura': 'Reading mode',
  'Lezione successiva: {0}': 'Next lesson: {0}',
  'Prosegui con {0}: {1}': 'Continue with {0}: {1}',
  'Slide del modulo {0}, da pagina {1}': 'Slides of module {0}, from page {1} (in Italian)',
  Fonti: 'Sources',
  'Apri l’esperimento': 'Open the experiment',
  'Circuito {0}': 'Circuit {0}',
  Esegui: 'Run',
  'Al rallentatore': 'Slow motion',
  'Mostra una risposta commentata': 'Show an answer with comments',
  'Nascondi la risposta': 'Hide the answer',
  Domanda: 'Question',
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
  Origini: 'Origins',
  'Dalla meccanica classica alla meccanica quantistica': 'From classical mechanics to quantum mechanics',
  'Stato, campo, probabilità, quanti, interpretazioni.':
    'State, field, probability, quanta, interpretations.',
  'Come la fisica classica è giunta a quella quantistica, dal 1687 al 1985: i problemi, gli esperimenti e le ipotesi di ogni passaggio, e le questioni epistemologiche che esso ha posto, alcune delle quali restano aperte.':
    'How classical physics arrived at quantum physics, from 1687 to 1985: the problems, the experiments and the hypotheses of every passage, and the epistemological questions that it raised, some of which remain open.',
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
  'Modulo {0}': 'Module {0}',
  // lab/page/editor.mjs
  Programma: 'Program',
  // lab/page/experiment.mjs
  'Esperimento: ': 'Experiment: ',
  // lab/page/guide.mjs
  Inserisci: 'Insert',
  'Inserisci {0}': 'Insert {0}',
  Guida: 'Guide',
  'Le porte': 'The gates',
  'Nel disegno sono in ambra le porte che modificano soltanto le fasi, e in blu quelle che combinano o scambiano le ampiezze.':
    'In the drawing the gates that modify only the phases are in amber, and those that combine or swap the amplitudes in blue.',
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
