// The English of every text marked with it`…` in the code, by module: the Italian text, then the translation.
// {0}, {1}… are the values, in the order of the Italian text; the translation may move them.
// node tools/translations.mjs puts it in order and says which translations are missing.

export default {
  // circuit/compile.mjs
  'Le espressioni o i blocchi sono annidati oltre il limite consentito dal laboratorio.':
    'The expressions or blocks exceed the nesting limit of the laboratory.',
  'Il programma termina prima di «{0}».': 'The program ends before “{0}”.',
  'Manca «{0}» prima di «{1}».': 'Expected “{0}” before “{1}”.',
  'Chiudi l’istruzione con un punto e virgola.': 'A semicolon marks the end of the statement.',
  'Inserisci un nome.': 'Enter a name.',
  'L’espressione richiede un numero o un nome.': 'The expression requires a number or a name.',
  'Dopo const specifica uno dei tipi ammessi ({0}).':
    'After const, specify one of the supported types ({0}).',
  'Un’istruzione non può cominciare con «{0}».': 'An instruction cannot begin with “{0}”.',
  'Il segno ! si usa soltanto nelle condizioni.': 'The sign ! is only used in conditions.',
  'Il laboratorio non riconosce la funzione {0}.': 'The laboratory does not recognise the function {0}.',
  'A {0} non è stato assegnato alcun valore.': 'No value has been assigned to {0}.',
  'Il segno {0} si usa soltanto nelle condizioni.': 'The sign {0} is only used in conditions.',
  'Il valore {0} non è un numero intero.': 'The value {0} is not an integer.',
  'Il passo dell’intervallo deve essere diverso da zero.': 'The step of the range must be nonzero.',
  'Il programma supera il limite di {0} operazioni.': 'The program exceeds the limit of {0} operations.',
  'Riduci il numero di iterazioni dei cicli.': 'Reduce the number of loop iterations.',
  'Il nome {0} è già in uso.': 'The name {0} is already in use.',
  'Un registro deve contenere almeno un elemento.': 'A register must contain at least one element.',
  'Il laboratorio simula al massimo {0} qubit.': 'The laboratory simulates at most {0} qubits.',
  'Il laboratorio ammette al massimo 32 bit classici.': 'The laboratory supports up to 32 classical bits.',
  'Ogni qubit aggiunto raddoppia il numero di ampiezze da conservare in memoria.':
    'Each additional qubit doubles the number of amplitudes held in memory.',
  'Usa il parametro {0} senza indice, perché indica un solo qubit.':
    'The parameter {0} denotes a single qubit and takes no index.',
  'Il qubit {0} non figura fra i parametri della porta.': 'Qubit {0} is not a parameter of this gate.',
  'Nel corpo della porta usa soltanto i nomi dei qubit dichiarati come parametri.':
    'Use the qubit names from the gate definition inside its body.',
  'Il nome {0} non è stato dichiarato.': 'The name {0} has not been declared.',
  'Puoi dichiarare un singolo qubit con l’istruzione qubit {0};':
    'To declare a single qubit, write qubit {0};',
  'Puoi dichiarare un singolo bit con l’istruzione bit {0};': 'To declare a single bit, write bit {0};',
  'Il registro {0} contiene bit classici. Per questa operazione occorre un qubit.':
    '{0} contains classical bits, but this operation requires a qubit.',
  'Il registro {0} contiene qubit. Per questa operazione occorre un bit classico.':
    '{0} contains qubits, but this operation requires a classical bit.',
  'L’indice usato in {0}[{1}] è fuori dall’intervallo ammesso.':
    'The index in {0}[{1}] is outside the bounds of the register.',
  'Gli indici di {0} vanno da 0 a {1}.': 'The indices of {0} go from 0 to {1}.',
  'Gli operandi che indicano più qubit devono avere tutti la stessa lunghezza.':
    'Operands that select more than one qubit must select the same number of qubits.',
  'Lo stesso qubit compare più volte fra gli argomenti della porta.':
    'The same qubit occurs more than once among the arguments of the gate.',
  'Controlla i nomi e gli indici dei qubit passati alla porta.':
    'Check the names and indices of the qubits supplied to the gate.',
  'La porta {0} non è definita.': 'Gate {0} is undefined.',
  'Verifica il nome nell’elenco delle porte della Guida oppure definisci la porta con gate.':
    'See the list of gates in the Guide or define the gate with gate.',
  'La porta {0} richiede un solo qubit e ne riceve {1}.': 'Gate {0} requires one qubit and received {1}.',
  'La porta {0} richiede {1} qubit e ne riceve {2}.': 'Gate {0} requires {1} qubits and received {2}.',
  'La porta {0} non ammette parametri angolari.': 'Gate {0} takes no angle parameters.',
  'La porta {0} richiede un angolo e ne riceve {1}.': 'Gate {0} requires one angle and received {1}.',
  'La porta {0} richiede {1} angoli e ne riceve {2}.': 'Gate {0} requires {1} angles and received {2}.',
  'Almeno uno degli angoli ha un valore non finito.': 'At least one angle has a non-finite value.',
  'Le chiamate fra le porte definite nel programma superano il limite di annidamento del laboratorio.':
    'Calls between gates defined in the program exceed the nesting limit.',
  'Specifica nella condizione un bit o un registro classico, come in if (c == 1).':
    'The condition must refer to a classical bit or register, as in if (c == 1).',
  'Nel corpo di una porta puoi richiamare altre porte, inserire barriere e usare cicli for.':
    'A gate definition may contain only gate calls, barriers and for loops.',
  'Il nome {0} identifica già una porta.': 'The gate {0} already exists.',
  'Il laboratorio non consente di inserire una condizione all’interno di un’altra.':
    'The laboratory does not support nested conditions.',
  'Il numero di qubit da misurare ({0}) deve coincidere con quello dei bit in cui registrare gli esiti ({1}).':
    'The number of measured qubits ({0}) must equal the number of destination bits ({1}).',
  'Il programma contiene un’espressione troppo lunga.': 'The program holds an expression that is too long.',
  'Il programma non dichiara nessun qubit.': 'The program does not declare any qubit.',
  'Per dichiarare un registro di due qubit puoi scrivere qubit[2] q;':
    'To declare a two-qubit register, write qubit[2] q;',
  // circuit/drawing.mjs
  bit: 'bits',
  'un qubit': 'one qubit',
  '{0} qubit': '{0} qubits',
  'una sola operazione': 'one operation',
  '{0} operazioni': '{0} operations',
  'Il circuito comprende {0} e {1}. ': 'The circuit has {0} and {1}. ',
  // circuit/gates.mjs
  'lascia invariato lo stato': 'leaves the state unchanged',
  'scambia le ampiezze di |0⟩ e |1⟩': 'swaps the amplitudes of |0⟩ and |1⟩',
  'trasforma le ampiezze (α, β) in (−iβ, iα)': 'maps the amplitudes (α, β) to (−iβ, iα)',
  'cambia il segno dell’ampiezza di |1⟩': 'reverses the sign of the amplitude of |1⟩',
  'calcola la somma e la differenza delle due ampiezze e divide ciascun risultato per √2':
    'takes the sum and difference of the amplitudes and divides each by √2',
  'aumenta di 90° la fase della componente |1⟩': 'adds 90° to the phase of the |1⟩ component',
  'modifica di −90° la fase della componente |1⟩': 'shifts the phase of the |1⟩ component by −90°',
  'aumenta di 45° la fase della componente |1⟩': 'adds 45° to the phase of the |1⟩ component',
  'modifica di −45° la fase della componente |1⟩': 'shifts the phase of the |1⟩ component by −45°',
  'aggiunge l’angolo indicato alla fase della componente |1⟩':
    'adds the specified angle to the phase of the |1⟩ component',
  'ruota il vettore di Bloch attorno all’asse x': 'rotates the Bloch vector about the x-axis',
  'ruota il vettore di Bloch attorno all’asse y': 'rotates the Bloch vector about the y-axis',
  'ruota il vettore di Bloch attorno all’asse z': 'rotates the Bloch vector about the z-axis',
  'applica a un qubit la trasformazione unitaria definita dai tre angoli':
    'applies the single-qubit unitary transformation specified by the three angles',
  'inverte il qubit bersaglio nelle componenti in cui il controllo vale 1':
    'flips the target when the control is 1',
  'applica Y al bersaglio nelle componenti in cui il controllo vale 1': 'applies Y when the control is 1',
  'cambia il segno dell’ampiezza di |11⟩': 'reverses the sign of the amplitude of |11⟩',
  'applica H al bersaglio nelle componenti in cui il controllo vale 1': 'applies H when the control is 1',
  'aggiunge l’angolo indicato alla fase della componente |11⟩':
    'adds the specified angle to the phase of the |11⟩ component',
  'applica Ry al bersaglio nelle componenti in cui il controllo vale 1': 'applies Ry when the control is 1',
  'applica Rx al bersaglio nelle componenti in cui il controllo vale 1': 'applies Rx when the control is 1',
  'applica Rz al bersaglio nelle componenti in cui il controllo vale 1': 'applies Rz when the control is 1',
  'inverte il bersaglio nelle componenti in cui entrambi i controlli valgono 1':
    'flips the target when both controls are 1',
  'scambia gli stati dei due qubit': 'swaps the states of the two qubits',
  'scambia i due qubit bersaglio nelle componenti in cui il controllo vale 1':
    'swaps the states of the two target qubits when the control is 1',
  // circuit/lexer.mjs
  'Il carattere «{0}» non fa parte del linguaggio.': 'The character “{0}” is not part of the language.',
  // circuit/run.mjs
  'Le risorse del simulatore non bastano per calcolare le probabilità esatte di tutti gli esiti.':
    'Computing the exact probabilities exceeds the resources available for the simulation.',
  'Riduci il numero di qubit, di operazioni o di misure intermedie.':
    'Reduce the number of qubits, operations or intermediate measurements.',
  'Le misure intermedie o le operazioni di reset hanno generato più rami di quanti il laboratorio possa seguire.':
    'Intermediate measurements or resets produce more branches than the laboratory can track.',
  // common/offline.mjs
  'La copia per l’uso senza rete non è disponibile. Puoi proseguire la lettura online.':
    'The offline copy is unavailable. You can continue reading online.',
  'Il libro e il laboratorio sono pronti per l’uso senza rete.':
    'The book and the laboratory are ready for offline use.',
  'Lascia aperta la pagina finché il browser non ha completato la copia per l’uso senza rete.':
    'The offline copy is being prepared. Keep this page open until it is ready.',
  // common/theme-button.mjs
  'Tema scuro': 'Dark theme',
  'Tema chiaro': 'Light theme',
  // figures/algebra/bases.mjs
  'Una retta, un piano e lo spazio tridimensionale generati da uno, due e tre vettori linearmente indipendenti':
    'A line, a plane and three-dimensional space generated by adding one independent vector at each step',
  'Vettori indipendenti': 'Independent vectors',
  Combinazione: 'Combination',
  'I multipli del vettore azzurro, diverso da zero, formano una retta. Il vettore color ambra si ottiene moltiplicando quello azzurro per 1,5 e ne conserva quindi il verso.':
    'The multiples of the nonzero blue vector form a line. The amber vector points the same way and is one and a half times as long.',
  'I due vettori azzurri formano una base del piano che generano. Il vettore color ambra è la loro combinazione lineare con coefficienti 0,8 e 0,7, le sue coordinate in questa base.':
    'The two blue vectors form a basis for the plane they span. In this basis the amber vector has a unique pair of coordinates, 0.8 and 0.7.',
  'Con il terzo vettore, esterno al piano, si ottiene una base dello spazio tridimensionale. Le coordinate del vettore color ambra sono ora 1, 0,3 e 0,6.':
    'The third vector lies outside the plane and completes a basis of three-dimensional space. The amber vector now has coordinates 1, 0.3 and 0.6.',
  'Coordinate dello stesso vettore nella base canonica e in una base obliqua':
    'Coordinates of the same vector in the standard basis and in an oblique basis',
  Vettore: 'Vector',
  'Vettori della base': 'Vectors of the basis',
  'La griglia della base canonica permette di leggere le coordinate del vettore color ambra contando, a partire dall’origine, 4 unità lungo il primo asse e 5 lungo il secondo.':
    'In the standard basis the coordinates 4 and 5 of the amber vector are read along the grid axes from the origin.',
  'Sommando al vettore (2, 1) il doppio di (1, 2) si ottiene ancora (4, 5). Nella base obliqua lo stesso vettore ha dunque coordinate 1 e 2.':
    'Adding twice (1, 2) to (2, 1) gives (4, 5) again. The same vector therefore has coordinates 1 and 2 in the oblique basis.',
  'Interpolazione di tre punti mediante la somma di tre polinomi di secondo grado':
    'Interpolation through three points by adding three quadratic polynomials',
  'Variabile x': 'Variable x',
  'Il polinomio evidenziato vale {0} per x = {1} e si annulla nelle altre due ascisse assegnate, per cui contribuisce a una sola delle tre ordinate.':
    'The highlighted polynomial takes the value {0} at x = {1} and vanishes at the other two nodes. It therefore contributes to just one of the three prescribed values.',
  'La curva color ambra rappresenta il polinomio interpolante, somma dei tre polinomi. Le sue coordinate nella base di Lagrange coincidono con le ordinate dei punti assegnati, {0}, {1} e {2}.':
    'The amber parabola is the graph of the sum of the three polynomials. Its coordinates in the Lagrange basis are the prescribed values {0}, {1} and {2}.',
  // figures/algebra/beads.mjs
  'Moto di tre perline su un filo teso e scomposizione nei tre modi normali':
    'Motion of three beads on a taut string and its decomposition into three normal modes',
  'Lo spostamento iniziale della sola prima perlina eccita tutti e tre i modi normali. Una volta lasciata libera la perlina, la forma del filo varia nel tempo perché i tre modi oscillano con frequenze diverse.':
    'Displacing only the first bead and releasing it excites a superposition of all three normal modes. Their different frequencies make the shape of the string change over time.',
  'Nel primo modo, quello di pulsazione minima ({0} ω₀), le tre perline si muovono nello stesso verso e la perlina centrale oscilla con l’ampiezza maggiore.':
    'In the first mode all three beads move in the same direction and the middle bead has the largest amplitude. The angular frequency is the lowest of the three, {0} ω₀.',
  'Nel secondo modo, di pulsazione {0} ω₀, la perlina centrale rimane ferma e quelle esterne oscillano in opposizione di fase.':
    'In the second mode, with angular frequency {0} ω₀, the centre bead remains at rest and the outer beads oscillate in opposite phase.',
  'Nel terzo modo la perlina centrale si muove in verso opposto alle due esterne e la pulsazione è la più alta delle tre, pari a {0} ω₀.':
    'In the third mode the middle bead moves in the opposite direction to the outer two. The angular frequency reaches its highest value, {0} ω₀.',
  // figures/algebra/bits.mjs
  'Eliminazione di Gauss nella matrice completa di un sistema di quattro equazioni sul campo di due elementi':
    'Gaussian elimination on the augmented matrix of four equations over the two-element field',
  'I rilievi della figura corrispondono agli elementi della matrice completa che valgono 1. Nella prima colonna si trovano sulle righe 1, 2 e 4, perché la prima incognita compare in queste tre equazioni.':
    'Each raised block marks a 1 in the augmented matrix. The ones in the first column occupy rows 1, 2 and 4, the equations containing the first unknown.',
  'Sommando modulo 2 la prima riga alla seconda e alla quarta si elimina da entrambe la prima incognita. Dopo l’operazione la quarta riga coincide con la terza.':
    'Adding the first row to the second and fourth modulo 2 eliminates the first unknown from both. The third and fourth rows now coincide.',
  'La seconda riga si somma alla prima, alla terza e alla quarta per eliminare la seconda incognita dalle rispettive equazioni. Nelle ultime due rimane soltanto x₄.':
    'Adding the second row to each of the others eliminates the second unknown from all three. Only x₄ remains in the last two rows.',
  'Sommando la terza riga alla prima e alla quarta si ottengono x₁ + x₃ = 1, x₂ + x₃ = 1 e x₄ = 1. La quarta riga si annulla e x₃ rimane libera.':
    'Adding the third row to the first and fourth gives x₁ + x₃ = 1, x₂ + x₃ = 1 and x₄ = 1. The fourth row vanishes and x₃ is free.',
  'Un sottospazio delle stringhe di tre bit e il suo complemento ortogonale ai vertici del cubo':
    'A subspace of three-bit strings and its orthogonal complement at the vertices of a cube',
  'Sul campo di due elementi i soli multipli di 110 sono 000 e 110. I due vertici evidenziati rappresentano il sottospazio di dimensione 1 generato da 110.':
    'The only multiples of 110 over the two-element field are 000 and 110. The highlighted vertices thus form a one-dimensional subspace.',
  'Una stringa è ortogonale a 110 se e solo se le prime due cifre sono uguali. Fra le quattro stringhe che soddisfano la condizione figura 110, che risulta quindi ortogonale a sé stessa.':
    'A string is orthogonal to 110 if its first two digits agree. One of the four such strings is 110 itself, so this vector is orthogonal to itself.',
  'Le stringhe con un numero pari di 1 formano il complemento ortogonale del sottospazio generato da 111. L’unico vertice che i due sottospazi hanno in comune è ora 000.':
    'The orthogonal complement of the subspace spanned by 111 consists of strings with an even number of ones. The only vertex common to the two subspaces is now 000.',
  'Il complemento ortogonale del sottospazio nullo comprende tutti gli otto vertici. Come nei casi precedenti, moltiplicando le cardinalità dei due sottospazi si ottiene 8.':
    'The orthogonal complement of the zero subspace contains all eight vertices. As before, the two subspace sizes multiply to 8.',
  'Il codice a ripetizione di tre bit sul cubo delle stringhe':
    'The three-bit repetition code on the cube of the strings',
  'I vertici opposti 000 e 111 rappresentano le due parole del codice. Poiché differiscono in tutte e tre le posizioni, la loro distanza di Hamming è 3.':
    'Opposite vertices 000 and 111 represent the codewords. They differ in all three positions, so their Hamming distance is 3.',
  'I tre spigoli che partono da 000 conducono alle stringhe 100, 010 e 001, ciascuna delle quali differisce da 000 in una sola posizione.':
    'The three edges from 000 lead to 100, 010 and 001. Each string differs from 000 in one position.',
  'Intorno a 111 si trovano i vertici 011, 101 e 110. Poiché i due gruppi di quattro vertici sono disgiunti, da ogni stringa ricevuta si risale a un’unica parola del codice se si ammette al più un errore.':
    'The three neighbours of 111 are 011, 101 and 110. The two sets of four vertices are disjoint, so after a single error the nearest codeword is the one sent.',
  // figures/algebra/chain.mjs
  'Evoluzione delle probabilità di 0 e 1 in una catena di Markov a due stati':
    'Evolution of the probabilities of 0 and 1 in a two-state Markov chain',
  'Inizialmente si vede soltanto la colonna di sinistra perché il bit vale 0 con probabilità 1.':
    'Initially the bit is 0 with probability 1, so only the left-hand column rises above the base.',
  'Dopo un passo la probabilità che il bit valga ancora 0 è del {0} e lo scarto dal valore di equilibrio, 2/3, si riduce al 70% dello scarto iniziale.':
    'After one step the probability that the bit is still 0 is {0}. The gap from the equilibrium probability of 2/3 falls to 70% of its initial size.',
  'Poiché a ogni passo lo scarto dal valore di equilibrio si riduce del 30%, dopo tre passi la probabilità di osservare 0 è del {0}.':
    'Each step multiplies the gap by 0.7. After three steps the probability of observing 0 is {0}.',
  'Dopo dieci passi la probabilità di ottenere 0 scende al {0} e lo scarto da 2/3 è inferiore al 3% di quello iniziale.':
    'After ten steps the probability of 0 is {0}. Its distance from 2/3 is now less than 3% of the initial gap.',
  'Dopo trenta passi la probabilità di ottenere 0 è circa il {0}. Entro i limiti dell’arrotondamento, le altezze delle due colonne coincidono con le componenti dell’autovettore stazionario (2/3, 1/3).':
    'After thirty steps the probability of 0 is about {0}. To the precision shown, the two columns agree with the components of the stationary eigenvector (2/3, 1/3).',
  // figures/algebra/complex.mjs
  'Due numeri complessi e il loro prodotto': 'Two complex numbers and their product',
  'Primo fattore': 'First factor',
  'Secondo fattore': 'Second factor',
  Prodotto: 'Product',
  'asse reale': 'real axis',
  'Misurati in senso antiorario a partire dal semiasse reale positivo, gli argomenti dei due fattori sono 35° e 70°. I rispettivi moduli sono 0,9 e 1,2.':
    'Measured anticlockwise from the positive real axis, the two arguments are 35° and 70°. The moduli are 0.9 and 1.2 respectively.',
  'Ruotando il secondo vettore di 35° in senso antiorario si sommano gli argomenti dei due fattori e si ottiene l’argomento del prodotto, pari a {0}°.':
    'Rotating the second vector by 35° gives the argument of the product. The two angles add up to {0}°.',
  'La rotazione lascia invariato il modulo del secondo fattore, 1,2. Moltiplicandolo per il modulo del primo, 0,9, si ottiene il modulo del prodotto, {0}.':
    'The rotation has preserved the length 1.2 of the second vector. Multiplying it by 0.9 gives the modulus of the product, {0}.',
  'Proiezione di un vettore in rotazione uniforme sull’asse reale e andamento della parte reale nel tempo':
    'Projection of a uniformly rotating vector onto the real axis and the real part as a function of time',
  tempo: 'time',
  'Numero complesso': 'Complex number',
  'Parte reale': 'Real part',
  'All’istante iniziale la parte reale del numero complesso coincide con il modulo perché il vettore è diretto lungo il semiasse reale positivo.':
    'Initially the vector points along the positive real axis, so its real part equals its modulus.',
  'Dopo un quarto di periodo il vettore giace sull’asse immaginario e la sua proiezione sull’asse reale si annulla.':
    'After a quarter period the vector lies on the imaginary axis. Its projection onto the real axis vanishes.',
  'Al termine del primo giro la parte reale ha compiuto un’oscillazione completa ed è tornata al valore massimo.':
    'By the end of the first turn the real part has completed one oscillation and returned to its maximum.',
  'Durante il secondo giro la curva color ambra ripete il profilo del primo, poiché a ogni rotazione completa del vettore corrisponde un periodo dell’oscillazione.':
    'During the second turn the amber curve repeats its first cycle. The period of the oscillation is the time the vector takes to complete one turn.',
  'Le radici ottave dell’unità e la somma delle loro potenze':
    'The eighth roots of unity and the sum of their powers',
  potenze: 'powers',
  somma: 'sum',
  'Disposti l’uno di seguito all’altro, i vettori che rappresentano le otto radici formano i lati di un ottagono regolare. Poiché l’estremo dell’ultimo vettore coincide con l’origine del primo, la somma è nulla.':
    'Placing the eight root vectors head to tail gives a regular octagon. The last vertex coincides with the starting point, so the sum is zero.',
  'Elevando al quadrato le otto radici si ottengono due volte le quattro radici quarte dell’unità. La spezzata percorre due volte il contorno del quadrato e la somma rimane nulla.':
    'Squaring the eight roots gives each fourth root of unity twice. The path traces the square twice and the sum remains zero.',
  'Elevando al cubo le otto radici si ottengono le stesse radici in un ordine diverso. La spezzata assume la forma di una stella e si chiude di nuovo nel punto di partenza.':
    'Cubing permutes the eight roots. In the new order the vectors trace a star that closes at the starting point.',
  'Per l’esponente 0 ciascuna delle otto potenze vale 1 e la somma è 8, come per ogni altro esponente multiplo di 8.':
    'For exponent 0 all eight vectors equal 1 and their sum is 8. Any multiple of 8 as exponent would give the same result.',
  // figures/algebra/ellipse.mjs
  'Immagini di tre vettori unitari per una trasformazione che manda la circonferenza unitaria in un’ellisse':
    'Images of three unit vectors under a transformation that maps the unit circle to an ellipse',
  'primo asse': 'first axis',
  'secondo asse': 'second axis',
  Immagine: 'Image',
  'Tutte le immagini': 'All the images',
  'La trasformazione modifica sia la lunghezza sia la direzione del primo vettore della base canonica. La sua immagine ha lunghezza {0} e forma un angolo di {1} con il vettore di partenza.':
    'The image of the first standard basis vector has length {0} and makes an angle of {1} with the original vector. The transformation thus changes its direction as well.',
  'Il vettore unitario inclinato di 45° è un autovettore la cui immagine conserva il verso e ha lunghezza {0}, pari al semiasse maggiore dell’ellisse.':
    'At 45° the unit vector is an eigenvector. Its image points the same way and has length {0}, the length of the semimajor axis of the ellipse.',
  'Il vettore unitario a 135° è ortogonale al precedente ed è anch’esso un autovettore. La sua immagine ha lunghezza {0}, pari al semiasse minore.':
    'The unit vector at 135° is perpendicular to the previous one and is also an eigenvector. Its image has length {0}, the length of the semiminor axis.',
  // figures/algebra/functions.mjs
  'La densità di probabilità su 8, 16 e 64 intervalli': 'The probability density on 8, 16 and 64 intervals',
  posizione: 'position',
  'Agli otto stati di base di tre qubit si associano altrettanti intervalli. L’area di ciascuna colonna dà la probabilità di trovare la particella nell’intervallo corrispondente.':
    'The eight intervals correspond to the eight basis states of three qubits. The area of each bar gives the probability of finding the particle in that interval.',
  'Passando da 8 a 16 intervalli si dimezza la larghezza di ciascuna colonna. Il rapporto fra la probabilità e la nuova larghezza dà l’altezza della colonna, ossia la densità media sull’intervallo.':
    'With 16 intervals each bar is half as wide. Dividing the probability by the width gives the bar height, the mean density over the new interval.',
  'I sei qubit permettono di distinguere 64 intervalli, abbastanza stretti perché il profilo a gradini segua più fedelmente quello della densità continua.':
    'Six qubits distinguish 64 intervals. The narrower steps follow the continuous density profile more closely.',
  'Medie di una funzione rispetto a tre gaussiane di area unitaria e diversa larghezza':
    'Three unit-area Gaussians used as weights to average a function',
  Posizione: 'Position',
  'Con una deviazione standard di 0,2 la gaussiana attribuisce un peso apprezzabile anche ai valori della funzione lontani dal centro. La media è circa {0}.':
    'With a Gaussian of standard deviation 0.2, values of the function far from the centre still contribute to the weighted mean of about {0}.',
  'Quando la deviazione standard si dimezza a 0,1, il picco raddoppia in altezza e l’area sotto la gaussiana resta unitaria. La media scende a circa {0}.':
    'Reducing the standard deviation to 0.1 doubles the peak height while preserving its area. The weighted mean falls to about {0}.',
  'Per una deviazione standard di 0,05 la media è circa {0}. Al tendere a zero della deviazione standard, la media converge al valore della funzione nel centro comune delle tre gaussiane, pari a 0,5.':
    'With a standard deviation of 0.05 the mean is about {0}. As the width tends to zero the mean converges to 0.5, the value of the function at the common centre of the Gaussians.',
  'Una funzione d’onda prima e dopo una misura di posizione':
    'A wave function before and after a measurement of position',
  'Le linee tratteggiate alle ascisse 0,1 e 0,4 delimitano sul grafico della funzione d’onda l’intervallo in cui il rivelatore può segnalare la presenza della particella.':
    'The dashed lines on the wave function plot delimit the region covered by the detector, from 0.1 to 0.4.',
  'La curva color ambra rappresenta il quadrato del modulo della funzione d’onda. L’area sottesa fra le due linee è la probabilità di rivelazione, pari al {0}.':
    'The amber curve shows the squared modulus of the wave function. The area beneath it between the two lines gives the detection probability, {0}.',
  'Dopo la rivelazione la funzione d’onda si annulla fuori dall’intervallo. Per normalizzarla si moltiplicano i valori al suo interno per {0}, così che l’integrale del quadrato del modulo torni a valere 1.':
    'After detection the wave function vanishes outside the interval. Multiplying the remaining part by {0} restores the integral of the squared modulus to 1.',
  // figures/algebra/groups.mjs
  'I resti modulo 21 su una circonferenza e i cicli della moltiplicazione per 2':
    'The remainders modulo 21 on a circle and the cycles of multiplication by 2',
  'I dodici punti di diametro maggiore rappresentano le classi dei numeri primi con 21. Sono precisamente le classi che ammettono inverso rispetto alla moltiplicazione.':
    'The twelve larger points represent residue classes coprime to 21, precisely the classes that have multiplicative inverses.',
  'Le prime tre frecce a partire da 1 conducono nell’ordine a 2, 4 e 8. Ogni freccia rappresenta la stessa moltiplicazione per 2.':
    'The first three arrows from 1 lead to 2, 4 and 8 in turn. Each arrow represents multiplication by 2.',
  'Con le tre frecce successive si passa per 16 e 11 e si ritorna a 1. La lunghezza del ciclo coincide con l’ordine di 2 nel gruppo, pari a 6.':
    'The next three arrows pass through 16 and 11 and return to 1. The cycle length equals the order of 2 in the group, which is 6.',
  'Il ciclo che contiene 5 comprende i sei elementi rimasti. I dodici elementi del gruppo si ripartiscono così in due cicli disgiunti della stessa lunghezza.':
    'The cycle containing 5 consists of the six remaining elements. The twelve elements of the group thus form two disjoint cycles of equal length.',
  'I resti modulo 21 in una tabella di tre righe e sette colonne':
    'The remainders modulo 21 in a table of three rows and seven columns',
  'La riga indica il resto modulo 3 e la colonna il resto modulo 7. Per 0, 1 e 2 i due resti coincidono e le caselle occupate si dispongono in diagonale.':
    'The row gives the residue modulo 3 and the column the residue modulo 7. For 0, 1 and 2 the residues agree, so the occupied cells lie on a diagonal.',
  'A 3 il resto modulo 3 torna a zero. Fino a 6 la colonna avanza di un posto a ogni passo, mentre le righe si ripetono ogni tre passi.':
    'At 3 the residue modulo 3 returns to zero. Up to 6 the column advances one place at a time while the rows repeat every three steps.',
  'A 7 si torna alla prima colonna. Quando si arriva a 20, ciascuna delle 21 coppie di resti individua una sola casella occupata.':
    'At 7 the count returns to the first column. By 20 each of the 21 cells contains exactly one number.',
  'Le quattro caselle color ambra corrispondono ai resti 1 e −1 su ciascun asse. I numeri che vi compaiono, 1, 8, 13 e 20, hanno quadrato congruo a 1 modulo 21.':
    'The four amber cells correspond to residues 1 and −1 on each axis. Their entries, 1, 8, 13 and 20, all have square congruent to 1 modulo 21.',
  'Probabilità di misura nella base dei caratteri per diverse sovrapposizioni nel gruppo dei resti modulo 8':
    'Measurement probabilities in the character basis for different superpositions in the group of residues modulo 8',
  'La fila posteriore rappresenta la sovrapposizione uniforme degli elementi 0 e 4. Nella base dei caratteri si ottengono gli indici 0, 2, 4 e 6, ciascuno con probabilità del {0}.':
    'The back row shows a uniform superposition of 0 and 4. In the character basis the indices 0, 2, 4 and 6 each have probability {0}.',
  'Traslando di una posizione il sottogruppo si ottiene la classe laterale formata da 1 e 5. Nella fila anteriore le quattro probabilità rimangono invariate.':
    'Shifting the subgroup by one position gives the coset containing 1 and 5. The four probabilities in the front row remain unchanged.',
  'I quattro resti dispari formano una classe laterale del sottogruppo dei resti pari. Nella base dei caratteri i soli esiti possibili sono 0 e 4, ciascuno con probabilità del {0}.':
    'The four odd residues form a coset of the subgroup of even residues. The only possible outcomes in the character basis are 0 and 4, each with probability {0}.',
  'Se lo stato iniziale corrisponde a un solo elemento, ciascun carattere ha probabilità del {0}. Nei quattro esempi il prodotto fra la cardinalità del sottogruppo e il numero degli esiti possibili vale {1}.':
    'If the initial state corresponds to a single element, each character has probability {0}. In all four examples the subgroup size times the number of possible outcomes is {1}.',
  // figures/algebra/harmonics.mjs
  'Approssimazioni della funzione costante 1 mediante somme di una, due, tre e dieci armoniche dispari':
    'Approximations to the constant function 1 using one, two, three and ten odd harmonics',
  'Posizione fra 0 e L': 'Position between 0 and L',
  'Se si approssima la funzione costante 1 con la sola armonica fondamentale, l’errore quadratico medio è del {0}.':
    'With the fundamental alone the mean squared deviation from the constant 1 is {0}.',
  'Poiché i coefficienti delle armoniche pari si annullano, il secondo termine della somma è la terza armonica. L’errore quadratico medio scende al {0}.':
    'Since the even harmonics have zero coefficients, the second term is the third harmonic. The mean squared error falls to {0}.',
  'Con la quinta armonica la somma comprende tre termini e oscilla intorno a 1 con un errore quadratico medio del {0}.':
    'Adding the fifth harmonic gives the three-term sum. The curve oscillates about 1 with a mean squared error of {0}.',
  'Con dieci termini l’errore quadratico medio scende al {0}. In prossimità degli estremi il massimo supera ancora di circa il 18% il valore della funzione, ma l’eccesso si concentra in una regione più stretta.':
    'With ten terms the mean squared error falls to {0}. Near the endpoints the peak still overshoots 1 by about 18%, but the region of overshoot shrinks.',
  'Moduli e fasi dei coefficienti di Fourier di una successione di otto valori sottoposta a due traslazioni cicliche':
    'Magnitudes and phases of the Fourier coefficients of an eight-term sequence under two cyclic shifts',
  Successione: 'Sequence',
  Moduli: 'Moduli',
  Fasi: 'Phases',
  'Le prime tre colonne azzurre rappresentano i valori 1, 2 e 1 della successione, seguiti da cinque zeri. Le colonne color ambra indicano i moduli dei coefficienti di Fourier.':
    'The first three blue columns represent the values 1, 2 and 1, followed by five zeros. The amber columns show the magnitudes of the Fourier coefficients.',
  'Traslando la successione di un posto verso destra si conservano i moduli dei coefficienti di Fourier. Per ogni coefficiente non nullo la fase varia di un angolo proporzionale all’indice della frequenza.':
    'Shifting one place to the right preserves the magnitudes. The phase of each nonzero coefficient changes by an angle proportional to its frequency index.',
  'Una seconda traslazione di un posto fa ruotare ciascuna lancetta dello stesso angolo della prima. I moduli dei coefficienti rimangono identici per tutte e tre le successioni.':
    'On the second shift each pointer turns through the same angle as before. The magnitudes alone cannot distinguish the shifted sequence from the original.',
  'Larghezze di una distribuzione gaussiana in posizione e della corrispondente distribuzione dei numeri d’onda':
    'Widths of a Gaussian position distribution and the corresponding wave number distribution',
  'Numero d’onda': 'Wave number',
  'Le deviazioni standard delle due distribuzioni sono Δx = {0} e Δk = {1}. Ciascun segmento si estende per una deviazione standard da ogni lato del centro.':
    'The two standard deviations are Δx = {0} and Δk = {1}. Each segment extends one standard deviation on either side of the centre.',
  'Quando la deviazione standard delle posizioni si dimezza fino a Δx = {0}, quella dei numeri d’onda raddoppia fino a Δk = {1}.':
    'Halving the spread in position to Δx = {0} doubles the spread in wave number to Δk = {1}.',
  'Alla massima dispersione in posizione, Δx = {0}, corrisponde la minima dispersione in numero d’onda, Δk = {1}. Il prodotto Δx Δk vale 1/2 per tutte e tre le coppie di distribuzioni.':
    'The broadest position distribution, with Δx = {0}, corresponds to the narrowest wave number distribution, with Δk = {1}. In all three cases the product is 1/2.',
  'Due sinusoidi che coincidono negli undici punti di campionamento, estremi compresi':
    'Two sinusoids that agree at eleven sample points including the endpoints',
  'Gli undici punti di campionamento dividono l’intervallo in dieci parti uguali e giacciono tutti su un periodo della sinusoide azzurra.':
    'The sample points divide the interval into ten equal parts. The blue sinusoid passes through all of them in one complete cycle.',
  'La sinusoide color ambra compie nove oscillazioni e parte con una pendenza di segno opposto a quella della sinusoide azzurra. Poiché i valori coincidono in tutti gli undici punti di campionamento, per distinguere le due onde occorrono altre informazioni sulle frequenze presenti.':
    'The amber sinusoid completes nine cycles and starts with the opposite slope. Since the sample values coincide, distinguishing the waves requires further information about the frequencies present.',
  // figures/algebra/induction.mjs
  'Piano ortogonale a un autovettore di una matrice simmetrica e costruzione di una base di autovettori':
    'Plane orthogonal to an eigenvector of a symmetric matrix and construction of an eigenbasis',
  'primo autovettore': 'first eigenvector',
  Autovettori: 'Eigenvectors',
  'Vettore qualsiasi': 'Arbitrary vector',
  Immagini: 'Images',
  'Il primo autovettore, in azzurro, e la sua immagine, in ambra, hanno la stessa direzione e lo stesso verso. Dividendo la lunghezza dell’immagine per quella dell’autovettore si ottiene l’autovalore positivo, circa {0}.':
    'The amber image of the first eigenvector lies along the blue vector. Here the ratio of their lengths equals the positive eigenvalue, approximately {0}.',
  'La simmetria della matrice garantisce che il piano ortogonale al primo autovettore sia invariante per la trasformazione. Il piano contiene quindi sia il vettore verde sia la sua immagine.':
    'Symmetry of the matrix ensures that the image of any vector perpendicular to the first eigenvector remains perpendicular to it. The green vector and its image therefore lie in the same plane.',
  'Nel piano si possono scegliere altri due autovettori ortogonali fra loro, con autovalori rispettivamente pari a {0} e a circa {1}. Insieme al primo costituiscono una base ortogonale dello spazio.':
    'Restricting the map to the plane gives two orthogonal eigenvectors with eigenvalues {0} and approximately {1}. Together with the first they form an orthogonal basis of the space.',
  // figures/algebra/mappings.mjs
  'Rotazione di un triangolo e dilatazione orizzontale applicate in ordine inverso nelle due immagini':
    'Rotation and horizontal stretching of a triangle in opposite orders',
  'Prima la rotazione': 'Rotation first',
  'Prima la dilatazione': 'Stretch first',
  'Ai due triangoli di base 1 e altezza 0,7 si applicano le stesse trasformazioni in ordine inverso.':
    'Both initial triangles have base 1 and height 0.7. The two transformations are the same in both cases but their order differs.',
  'A sinistra si applica una rotazione di 90°, a destra una dilatazione orizzontale di fattore {0}.':
    'The left triangle rotates through 90° and the right triangle stretches horizontally by a factor of {0}.',
  'Dopo la seconda operazione il triangolo a sinistra ha larghezza {0} e altezza 1, quello a destra larghezza 0,7 e altezza {1}. Invertendo l’ordine delle trasformazioni si ottengono quindi triangoli di forma diversa e di uguale area.':
    'After the second operation the left triangle has width {0} and height 1, while the right has height {1} and width 0.7. The areas agree but the shapes differ.',
  'Immagini del quadrato unitario per tre trasformazioni con determinante positivo, negativo e nullo':
    'Images of the unit square under transformations with positive, negative and zero determinant',
  'Prima colonna': 'First column',
  'Seconda colonna': 'Second column',
  'Le colonne della prima matrice rappresentano i due lati del parallelogramma uscenti dall’origine. Poiché il determinante è positivo, il suo valore coincide con l’area, pari a {0}.':
    'The columns of the first matrix determine the sides of the parallelogram. The determinant is positive and equals the area, {0}.',
  'La seconda matrice ha determinante {0}. Il segno negativo indica che la trasformazione inverte l’orientamento, mentre il valore assoluto dà l’area del parallelogramma.':
    'The second matrix has determinant {0}. Its negative sign indicates a reversal of orientation, while its absolute value gives the area of the parallelogram.',
  'Poiché le colonne della terza matrice sono parallele, l’immagine del quadrato si riduce a un segmento. Il determinante si annulla e la trasformazione non è invertibile.':
    'The columns of the third matrix are parallel, so the square maps to a line segment. The determinant vanishes and the transformation is not invertible.',
  'Composizione di due riflessioni rispetto ad assi inclinati di 22,5° fra loro':
    'Composition of two reflections about axes 22.5° apart',
  'Prima l’asse a 0°': 'First the axis at 0°',
  'Prima l’asse a 22,5°': 'First the axis at 22.5°',
  'In entrambe le immagini il vettore iniziale forma un angolo di 50° con l’orizzontale. Le rette tratteggiate sono gli assi di riflessione.':
    'In both panels the initial vector makes an angle of 50° with the horizontal. The dashed lines are the axes of reflection.',
  'A sinistra la riflessione rispetto all’asse orizzontale porta l’angolo del vettore a {0}, mentre a destra la riflessione rispetto all’asse inclinato lo porta a {1}.':
    'Reflection in the horizontal axis takes the vector on the left to {0}. On the right, reflection in the inclined axis gives an angle of {1}.',
  'Dopo la seconda riflessione il vettore forma con l’orizzontale un angolo di {0} a sinistra e di {1} a destra. Invertendo l’ordine delle riflessioni si inverte il verso della rotazione di 45°.':
    'After the second reflection the angles to the horizontal are {0} on the left and {1} on the right. Reversing the order of the reflections reverses the direction of the 45° rotation.',
  // figures/algebra/mixtures.mjs
  'Matrice densità di un qubit e probabilità dell’esito + al diminuire delle coerenze':
    'The density matrix of a qubit and the probability of the outcome + as the coherences diminish',
  'probabilità di +': 'probability of +',
  'Per lo stato + tutti e quattro gli elementi della matrice densità valgono 1/2. Una misura nella base degli stati + e − dà quindi l’esito + con certezza.':
    'For the state + all four density matrix entries equal 1/2. A measurement in the basis of + and − therefore gives + with certainty.',
  'Quando gli elementi fuori diagonale si riducono a 1/4, la probabilità di ottenere + scende al {0}. Le probabilità di 0 e 1, date dagli elementi diagonali, restano entrambe pari a 1/2.':
    'Reducing the off-diagonal entries to 1/4 lowers the probability of + to {0}. The diagonal entries still give equal probabilities of 1/2 for 0 and 1.',
  'Quando le coerenze si annullano, la matrice descrive una miscela in parti uguali degli stati 0 e 1. La probabilità di ottenere + scende al {0} perché in questa miscela i due esiti sono equiprobabili in ogni base ortonormale.':
    'Once the coherences vanish, the matrix describes an equal mixture of states 0 and 1. The probability of + is {0}, and the two outcomes are equally likely in every orthonormal basis.',
  'Tre preparazioni di uno stesso stato misto rappresentate da corde della sfera di Bloch':
    'Three preparations of the same mixed state represented by chords of the Bloch sphere',
  'La lunghezza del vettore di Bloch è 1/2, per cui il suo estremo si trova all’interno della sfera e rappresenta uno stato misto.':
    'The Bloch vector has length 1/2. Its endpoint lies inside the sphere and therefore represents a mixed state.',
  'Gli estremi del diametro parallelo al vettore rappresentano i due autostati della matrice densità. Nella miscela i loro pesi sono rispettivamente il {0} e il {1}.':
    'The ends of the diameter parallel to the vector represent the two eigenstates of the density matrix. Their weights in the mixture are {0} and {1} respectively.',
  'La corda perpendicolare al vettore di Bloch ha il punto medio nell’estremo del vettore. Mescolando in parti uguali i due stati rappresentati dagli estremi della corda si ottiene quindi la stessa matrice densità.':
    'The vector ends at the midpoint of the perpendicular chord. Mixing the states at the endpoints in equal proportions therefore gives the same density matrix.',
  'Sulla corda verticale i pesi sono il {0} e il {1}. Le tre preparazioni danno la stessa matrice densità e quindi le stesse probabilità per ogni misura sul qubit.':
    'On the vertical chord the weights are {0} and {1}. All three preparations give the same density matrix and hence the same probabilities for every measurement on the qubit.',
  'Costruzione della matrice densità del primo qubit mediante la traccia parziale sul secondo':
    'Partial trace over the blocks of a two-qubit density matrix to obtain the state of the first qubit',
  'Nello stato considerato solo le ampiezze di 00, 01 e 10 sono diverse da zero e hanno tutte lo stesso valore. Dai loro prodotti si ottengono i nove elementi non nulli della matrice densità, ciascuno pari a 1/3.':
    'Only the amplitudes of 00, 01 and 10 are nonzero, and all three are equal. Their products give the nine density matrix entries of value 1/3.',
  'La posizione del blocco fissa gli indici di riga e di colonna del primo qubit. Per eseguire la traccia parziale si sommano gli elementi della diagonale interna al blocco, dove i due indici del secondo qubit coincidono.':
    'The block row and column fix the two indices of the first qubit. Along the diagonal within a block the second-qubit indices agree, and we sum over these indices.',
  'Le tracce dei blocchi danno 2/3 in alto a sinistra e 1/3 nelle altre tre posizioni della matrice ridotta. In uno stato puro con la stessa diagonale il modulo delle coerenze sarebbe circa {0}.':
    'The block traces give 2/3 at the top left of the reduced matrix and 1/3 in the other three positions. In a pure state with the same diagonal the coherences would have magnitude about {0}.',
  // figures/algebra/products.mjs
  'Matrici di due operatori e struttura a blocchi del loro prodotto tensoriale':
    'The matrices of two operators and that of their tensor product, in blocks',
  'Il prodotto tensoriale delle due identità sui singoli qubit è la matrice identità di ordine quattro, con 1 sulla diagonale e 0 in tutte le altre posizioni.':
    'When the identity acts on each qubit, their tensor product is the four-dimensional identity. Only the four diagonal entries are 1.',
  'Con la porta H sul primo qubit e l’identità sul secondo, ciascun blocco è la matrice identità moltiplicata per l’elemento corrispondente di H, circa 0,71 o −0,71.':
    'With H on the first qubit and the identity on the second, each block is the identity times the corresponding entry of H, approximately 0.71 or −0.71.',
  'Se la rotazione agisce soltanto sul secondo qubit, la sua matrice occupa i due blocchi diagonali e i due blocchi fuori diagonale sono nulli.':
    'Rotating only the second qubit puts the same rotation matrix in both diagonal blocks. The two off-diagonal blocks vanish.',
  'Quando agiscono entrambe le porte, ogni blocco si ottiene moltiplicando la matrice di rotazione per il corrispondente elemento di H. L’unico coefficiente negativo cambia il segno di tutti gli elementi del blocco in basso a destra.':
    'When both gates act, each block is the rotation matrix times an entry of H. The negative entry at the bottom right of H reverses every sign in that block.',
  'Ampiezze di uno stato di due qubit al variare delle basi locali fino alle basi di Schmidt':
    'Amplitudes of a two-qubit state as the local bases rotate into the Schmidt bases',
  'Nelle basi iniziali le ampiezze di 00, 01 e 10 valgono ciascuna circa {0}, mentre quella di 11 è nulla.':
    'In the initial bases the amplitudes of 00, 01 and 10 are each about {0}. The amplitude of 11 is zero.',
  'Dopo una rotazione di 15,9° di entrambe le basi, le due ampiezze fuori diagonale scendono a circa {0} e quella in alto a sinistra sale a circa {1}.':
    'After both bases rotate by 15.9°, the off-diagonal amplitudes fall to about {0} and the top left amplitude rises to about {1}.',
  'A 31,7° si annullano le ampiezze fuori diagonale e rimangono soltanto i due elementi diagonali, pari a circa {0} e {1}. I loro valori assoluti danno i coefficienti di Schmidt.':
    'At 31.7° the off-diagonal amplitudes vanish. The diagonal entries are approximately {0} and {1}. Their absolute values are the Schmidt coefficients.',
  'Ranghi di Schmidt per i sette tagli fra qubit consecutivi di un registro di otto qubit':
    'Schmidt ranks at the seven cuts between consecutive qubits of an eight-qubit register',
  'Per uno stato prodotto il rango di Schmidt vale 1 in corrispondenza di ogni taglio, per cui bastano {0} ampiezze per descrivere gli otto qubit, due per ciascuno.':
    'For a product state the Schmidt rank is 1 at every cut. The eight qubits therefore require just {0} amplitudes, two per qubit.',
  'Nella sovrapposizione delle stringhe 00000000 e 11111111 il rango di Schmidt vale 2 per ogni taglio. Le matrici degli otto qubit contengono complessivamente {0} elementi.':
    'For a superposition of the all-zero and all-one strings each cut has rank 2. The matrices for the eight qubits contain {0} entries in total.',
  'Con i ranghi indicati il totale sale a {0} elementi. Ciascuno dei quattro qubit centrali si trova fra due tagli di rango 4 e richiede due matrici di ordine quattro, ossia 32 dei 128 elementi riservati a questi qubit.':
    'With the ranks shown the entry count rises to {0}. An extra qubit with rank 4 on either side requires two four-by-four matrices, adding 32 entries.',
  'Per uno stato generico il rango raddoppia a ogni taglio procedendo da ciascuna estremità fino al centro, dove raggiunge 16. In questo caso le matrici contengono {0} elementi, più delle 256 ampiezze dello stato.':
    'For a generic state the rank doubles at successive cuts towards the centre, where it reaches 16. The matrix representation then takes {0} entries, more than the 256 state amplitudes.',
  // figures/algebra/projections.mjs
  'Distanza del punto (3, 2) da tre punti dell’asse orizzontale e proiezione ortogonale sull’asse':
    'Distances from (3, 2) to three points on the horizontal axis and the orthogonal projection onto that axis',
  Direzione: 'Direction',
  'Il segmento tratteggiato congiunge il punto (3, 2) all’estremo del vettore color ambra sull’asse orizzontale. Per l’ascissa 1,2 la sua lunghezza è circa {0}.':
    'When the amber vector ends at 1.2 on the horizontal axis, the dashed line from its tip to (3, 2) has length about {0}.',
  'All’ascissa 4,2 l’estremo del vettore ha oltrepassato il piede della perpendicolare e si trova a distanza circa {0} dal punto (3, 2).':
    'Moving to 4.2 on the axis takes the endpoint past the foot of the perpendicular. Its distance from (3, 2) is now about {0}.',
  'All’ascissa 3 il segmento tratteggiato è perpendicolare all’asse e la distanza raggiunge il minimo, pari a {0}. Il vettore color ambra è la proiezione ortogonale del vettore iniziale.':
    'At 3 the dashed segment is perpendicular to the axis and the distance reaches its minimum of {0}. The amber vector is the orthogonal projection of the original vector.',
  'Costruzione di una base ortonormale con il procedimento di Gram–Schmidt':
    'Construction of an orthonormal basis by the Gram–Schmidt process',
  'Primo vettore': 'First vector',
  'Secondo vettore': 'Second vector',
  Proiezione: 'Projection',
  'I due vettori iniziali sono linearmente indipendenti. Poiché formano un angolo acuto, il secondo ha una componente positiva lungo il primo.':
    'The initial vectors are linearly independent. Since the angle between them is acute, the second has a positive component along the first.',
  'Dividendo il primo vettore per la sua norma si ottiene un vettore unitario con la stessa direzione e lo stesso verso.':
    'Dividing the first vector by its norm gives a unit vector pointing in the same direction.',
  'La proiezione del secondo vettore sul primo, di lunghezza circa {0}, rappresenta la componente parallela al primo vettore.':
    'The projection of the second vector onto the first has length about {0}. Subtracting this component will leave a vector perpendicular to the first.',
  'Sottraendo questa proiezione dal secondo vettore si ottiene un residuo ortogonale al primo e diverso da zero, perché i due vettori iniziali sono linearmente indipendenti.':
    'After subtracting the projection the residual is perpendicular to the first vector. Independence of the original vectors ensures that it is nonzero.',
  'Per ottenere il secondo vettore della base ortonormale si divide il residuo per la sua norma, che vale circa {0}.':
    'The norm of the residual is about {0}. Dividing by this norm gives the second vector of the orthonormal basis.',
  'Scarti verticali di quattro misure da tre rette e confronto fra le somme dei quadrati degli scarti':
    'Vertical residuals for four measurements and three lines, with a comparison of the sums of squared residuals',
  'Istante della misura': 'Instant of the measurement',
  'La retta orizzontale ha per ordinata la media delle quattro misure. La somma dei quadrati degli scarti, rappresentati dai segmenti color ambra, vale {0}.':
    'The horizontal line lies at the mean of the four measurements. The amber segments represent the residuals, whose squares sum to {0}.',
  'Poiché la retta y = 1 + x passa per tre dei quattro punti, alla somma dei quadrati contribuisce soltanto lo scarto del quarto punto. Il suo quadrato vale {0}.':
    'The line y = 1 + x passes through three of the four points. The sum of squares falls to {0}, the squared residual of the one point off the line.',
  'Per la retta y = 0,9 + 0,9x la somma dei quadrati degli scarti raggiunge il minimo di {0}, benché nessuno dei quattro punti giaccia sulla retta.':
    'For the line y = 0.9 + 0.9x all four residuals are nonzero. Their sum of squares nevertheless reaches its minimum of {0}.',
  // figures/algebra/rotations.mjs
  'Evoluzione dei fattori di fase di tre autostati di energia 1, 2 e 3,5':
    'Time evolution of the phase factors of three energy eigenstates with energies 1, 2 and 3.5',
  energia: 'energy',
  'All’istante iniziale le tre frecce coincidono perché tutti i fattori di fase valgono 1. L’operatore di evoluzione è dunque l’identità.':
    'At time zero all three phase factors equal 1. The arrows coincide and the evolution operator is the identity.',
  'Al tempo 0,6 le frecce hanno percorso in senso orario angoli proporzionali alle rispettive energie. La lunghezza di ciascuna è rimasta unitaria.':
    'At time 0.6 the arrows have turned clockwise through angles proportional to their respective energies. Each still has unit length.',
  'Al tempo 2π la prima freccia ha compiuto un giro e la seconda due. La terza ha compiuto tre giri e mezzo e punta quindi in verso opposto alle altre.':
    'At time 2π the first two arrows have made one and two turns respectively. After three and a half turns the third points the other way.',
  'Al tempo 4π le tre frecce hanno compiuto rispettivamente due, quattro e sette giri. Tutti i fattori di fase valgono di nuovo 1 e l’operatore di evoluzione torna a essere l’identità.':
    'At time 4π the arrows have made two, four and seven turns respectively. All phase factors return to 1 and the evolution operator is again the identity.',
  'Rotazione del vettore di Bloch attorno alla bisettrice fra gli assi x e z':
    'Rotation of the Bloch vector about the bisector of the x and z axes',
  'Il vettore di Bloch dello stato 0 punta lungo l’asse z e forma un angolo di 45° con l’asse di rotazione, indicato in verde.':
    'The Bloch vector of state 0 points along the z axis and makes a 45° angle with the green rotation axis.',
  'L’estremo del vettore descrive una circonferenza attorno all’asse verde. Dopo un quarto di giro l’angolo con l’asse misura ancora 45°, come in ogni punto della rotazione.':
    'After a quarter turn the vector still makes a 45° angle with the green axis. Its tip traces a circle during the rotation.',
  'Dopo mezzo giro il vettore punta lungo l’asse x e rappresenta lo stato +. Sullo stato iniziale la porta H produce lo stesso risultato a meno di una fase globale.':
    'After half a turn the vector points along the x axis and represents the + state. Applying H to the initial state gives the same result up to a global phase.',
  'Dopo un giro completo la matrice di evoluzione è −I, per cui il vettore di stato cambia segno e il vettore di Bloch torna nella posizione iniziale.':
    'After a full turn the evolution matrix is −I. The state vector changes sign while the Bloch vector returns to its initial position.',
  'Approssimazione di una rotazione sulla sfera di Bloch mediante rotazioni alternate attorno agli assi z e x':
    'Approximating a Bloch sphere rotation by alternating rotations about the z and x axes',
  'Con un solo passo, la rotazione attorno a z lascia invariato il vettore iniziale. Dopo la rotazione attorno a x la probabilità di leggere 0 è del {0}, a fronte del 50% previsto dal calcolo esatto.':
    'With one step the rotation about z leaves the initial vector unchanged. The rotation about x then takes it to a point where the probability of reading 0 is {0}, compared with the exact 50%.',
  'Passando da uno a due passi si dimezza l’angolo di ogni rotazione attorno agli assi z e x e la probabilità finale di leggere 0 sale al {0}.':
    'Taking two steps halves the angle of each rotation about z and x. The final probability of reading 0 rises to {0}.',
  'Con quattro passi gli archi color ambra si avvicinano alla circonferenza verde e la probabilità di leggere 0 raggiunge il {0}.':
    'With four steps the amber arcs follow the green circle more closely. The probability of reading 0 reaches {0}.',
  'Con otto passi la probabilità di leggere 0 raggiunge il {0}, con uno scarto di circa mezzo punto percentuale dal valore esatto del 50%.':
    'With eight steps the probability of reading 0 is {0}. The gap from the exact 50% is now about half a percentage point.',
  // figures/circuits/cleaning.mjs
  Ingresso: 'Input',
  Ausiliari: 'Auxiliary',
  Risultato: 'Result',
  'Calcolo reversibile di una funzione e ripristino degli ausiliari mediante il circuito inverso':
    'Reversible evaluation of a function and restoration of the work register by the inverse circuit',
  'All’ingresso del circuito il primo registro contiene x, mentre il registro ausiliario e quello destinato al risultato contengono entrambi zero.':
    'The first register holds the input x. The work and output registers both start at zero.',
  'Il blocco C scrive nel registro ausiliario i dati g(x), che comprendono i risultati intermedi e il valore f(x) da trasferire al terzo registro.':
    'The block C writes the data g(x) into the work register, including the intermediate results and the value f(x) to be transferred to the third register.',
  'La CNOT somma f(x) modulo due al contenuto del terzo registro, inizialmente nullo. Si ottiene così f(x) nel terzo registro senza modificare i dati g(x) conservati nel registro ausiliario.':
    'The CNOT adds f(x) modulo two to the third register. Since this register started at zero, it now holds f(x), while the work register still holds g(x).',
  'Il blocco C† annulla una alla volta le operazioni di C, a partire dall’ultima. Il registro ausiliario torna così a zero e negli altri due registri rimangono x e f(x).':
    'The block C† applies the inverse gates of C in reverse order. The work register returns to zero while the first and third registers retain x and f(x).',
  // figures/circuits/deutsch.mjs
  'Ampiezze prima e dopo l’ultima porta H per le quattro funzioni dell’algoritmo di Deutsch':
    'Amplitude signs after the oracle and output of the final H gate for the four functions in Deutsch’s algorithm',
  'Dopo l’oracolo': 'After the oracle',
  'Prima della misura': 'Before the measurement',
  'Per {0} i segni delle ampiezze dopo l’oracolo sono {1} e {2}. La somma e la differenza delle due ampiezze, divise per √2, danno all’uscita di H i valori {3} e {4}.':
    'For {0} the amplitude signs after the oracle are {1} and {2}. H computes their sum and difference divided by √2, giving {3} and {4}.',
  ' Si legge quindi 0 con certezza e si conclude che f(0) = f(1).':
    ' The measurement gives 0 with certainty because f(0) = f(1).',
  ' Si legge quindi 1 con certezza e si conclude che f(0) e f(1) sono diversi.':
    ' The measurement gives 1 with certainty because f(0) and f(1) differ.',
  // figures/circuits/pair.mjs
  'Ampiezze nella base di calcolo durante la preparazione e la misura di una coppia di Bell':
    'Computational basis amplitudes during preparation and measurement of a Bell pair',
  'Nello stato iniziale |00⟩ la sola ampiezza diversa da zero è quella della prima colonna, di altezza uno.':
    'The two qubits start in |00⟩. The first column has height one and the other three amplitudes vanish.',
  'La porta H applicata al primo qubit produce una sovrapposizione di |00⟩ e |10⟩, entrambi con ampiezza 1/√2.':
    'Applying H to the first qubit produces a superposition of |00⟩ and |10⟩, each with amplitude 1/√2.',
  'La CNOT conserva il termine |00⟩ e trasforma |10⟩ in |11⟩ senza modificare le rispettive ampiezze. Nello stato di Bell così ottenuto una misura nella base di calcolo dà 00 e 11 con uguale probabilità.':
    'The CNOT leaves |00⟩ unchanged and maps |10⟩ to |11⟩. Measuring the resulting Bell state in the computational basis gives 00 or 11 with equal probability.',
  'In questa prova la misura del primo qubit ha dato 1. Poiché a questo esito corrisponde il solo termine |11⟩, la misura del secondo qubit nella stessa base dà anch’essa 1 con certezza.':
    'In this trial measuring the first qubit gave 1 and projected the pair onto |11⟩. Measuring the second qubit in the same basis will therefore give 1 with certainty.',
  // figures/concepts/computation.mjs
  'Quattro cammini di un calcolo in due passi con esiti 0 e 1':
    'Four paths in a two-step computation with outcomes 0 and 1',
  'Nel modello non deterministico basta che un solo cammino conduca a un esito perché questo sia possibile. Nella figura sono possibili entrambi gli esiti, ciascuno raggiungibile per due cammini.':
    'In the nondeterministic model an outcome is possible if at least one path reaches it. Here two paths lead to 0 and two to 1.',
  'Nel modello probabilistico i quattro cammini hanno lo stesso peso. Per ciascun esito la somma delle probabilità dei due cammini che vi conducono è quindi pari al {0}.':
    'In the probabilistic model all four paths are equally likely. Adding the probabilities of the two paths leading to each outcome gives {0} for each.',
  'Nel calcolo quantistico l’ampiezza di ciascun esito è la somma delle ampiezze dei cammini che vi conducono. Per l’esito 1 il contributo negativo, in rosso, annulla quello positivo e la misura dà quindi 0 con certezza.':
    'In a quantum computation the amplitudes add. For outcome 1 the negative amplitude, in red, cancels the positive one, so the measurement gives 0 with certainty.',
  sì: 'yes',
  'Riduzione di un problema di decisione A a un problema B':
    'Reduction of a decision problem A to a problem B',
  Traduttore: 'Translator',
  'Solutore di B': 'Solver of B',
  'istanza di A': 'instance of A',
  'istanza di B': 'instance of B',
  risposta: 'answer',
  'Il problema da risolvere è A, mentre l’algoritmo disponibile decide se una data istanza di B ammette risposta affermativa.':
    'The aim is to decide whether an instance of A has a positive answer using an algorithm that solves B.',
  'Il traduttore associa all’istanza di A un’istanza di B che ammette risposta affermativa se e solo se la ammette quella di partenza.':
    'The translator constructs an instance of B whose answer is yes if and only if the answer to the original instance of A is yes.',
  'La risposta del solutore di B vale quindi anche per l’istanza iniziale di A. Se il traduttore e il solutore operano entrambi in tempo polinomiale, la loro composizione risolve A in tempo polinomiale.':
    'The solver’s answer for B also applies to the original instance of A. If both operations take polynomial time, their composition solves A in polynomial time.',
  'Probabilità di errore del voto a maggioranza in prove indipendenti':
    'Probability of a majority error in independent trials',
  'In una singola prova l’algoritmo dà una risposta errata con probabilità 1/3, pari a circa il {0}.':
    'In a single trial the algorithm gives a wrong answer with probability 1/3, or about {0}.',
  'Su tre prove indipendenti il voto di maggioranza dà una risposta errata soltanto se l’algoritmo sbaglia due o tre volte. Sommando le probabilità dei due casi si ottiene il {0}.':
    'In three independent trials the majority is wrong if at least two answers are wrong. This reduces the error probability to {0}.',
  'Su 41 prove indipendenti la probabilità di ottenere almeno 21 risposte errate è circa l’{0}. Con una probabilità di errore di 1/3 per singola prova, l’errore del voto di maggioranza decresce esponenzialmente al crescere del numero di prove.':
    'A majority error in 41 trials requires at least 21 wrong answers. Its probability is about {0} and decreases exponentially as the number of trials increases.',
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
  'Angolo del vettore di stato e probabilità di successo durante l’amplificazione di ampiezza':
    'State vector angle and success probability during amplitude amplification',
  successo: 'success',
  'La probabilità iniziale di successo è del {0}. Nel piano della figura il vettore di stato forma un angolo di {1} con la direzione |A⟩ associata agli insuccessi.':
    'The initial success probability of {0} corresponds to an angle of {1} between the state vector and the failure direction |A⟩.',
  'La prima iterazione triplica l’angolo iniziale, portandolo a {0}. Il quadrato del seno di questo angolo dà la nuova probabilità di successo, pari al {1}.':
    'After the first iteration the angle has tripled to {0}. Its squared sine gives the new success probability of {1}.',
  'Alla seconda iterazione l’angolo raggiunge {0} e il vettore di stato supera di poco la direzione |B⟩. La probabilità di successo è ora del {1}.':
    'At the second iteration the angle reaches {0}. The state vector has moved just past the success direction |B⟩ and the probability of success is {1}.',
  'Crescita del numero di interrogazioni classiche e quantistiche nel problema di Simon':
    'Growth of classical and quantum query counts for Simon’s problem',
  Classico: 'Classical',
  Quantistico: 'Quantum',
  'Le due curve rappresentano la crescita del numero di interrogazioni a meno di fattori costanti. Per n = 4 le funzioni di confronto 2^(n/2) e n assumono entrambe il valore 4.':
    'The curves show growth rates up to constant factors. At n = 4 the two reference functions, 2^(n/2) and n, both equal 4.',
  'Per stringhe di 8 bit l’ordinata della curva classica è {0}, quella della curva quantistica è {1}.':
    'For 8-bit strings the classical curve has height {0} and the quantum curve has height {1}.',
  'Per stringhe di 12 bit le ordinate delle due curve sono rispettivamente {0} e {1}. Quando la lunghezza della stringa aumenta di due bit, l’ordinata della curva classica raddoppia e quella della curva quantistica aumenta di due unità.':
    'At 12 bits the respective values are {0} and {1}. Each additional pair of bits doubles the classical value and adds two to the quantum value.',
  // figures/concepts/protection.mjs
  'Ampiezze in uscita dalla CNOT a confronto con quelle di due copie dello stato di controllo':
    'Output amplitudes of a CNOT compared with those of two copies of the control state',
  'Con il bersaglio inizialmente in |0⟩, la CNOT riproduce sul bersaglio il valore di un controllo preparato nella base di calcolo. Per il controllo in |0⟩ lo stato dei due qubit rimane |00⟩.':
    'With the target initially in |0⟩, the CNOT copies a computational basis value from the control to the target. For a control in |0⟩ the pair remains in |00⟩.',
  'Se il controllo è in |1⟩, la CNOT inverte il bersaglio e trasforma |10⟩ in |11⟩.':
    'For a control in |1⟩ the CNOT flips the target, taking |10⟩ to |11⟩.',
  'Se il controllo è in |+⟩, la CNOT produce uno stato di Bell in cui soltanto |00⟩ e |11⟩ hanno ampiezza diversa da zero.':
    'For a control in |+⟩ the CNOT produces a Bell state in which only |00⟩ and |11⟩ have nonzero amplitudes.',
  'Nel prodotto di due copie di |+⟩ le quattro ampiezze varrebbero tutte 1/2. La fedeltà fra questo stato e lo stato di Bell prodotto dalla CNOT è del {0}. Per calcolarla si eleva al quadrato il modulo del prodotto scalare fra i due vettori di stato.':
    'Two copies of |+⟩ would give the four amplitudes of 1/2 shown here. The fidelity, the squared magnitude of the inner product between this state and the Bell state, is {0}.',
  'Le ampiezze dei quattro stati di Bell': 'The amplitudes of the four Bell states',
  'Ampiezza +1/√2': 'Amplitude +1/√2',
  'Ampiezza −1/√2': 'Amplitude −1/√2',
  'A partire da |00⟩ si ottiene Φ⁺ applicando H al primo qubit e poi la CNOT con il primo qubit come controllo. Una misura nella base di calcolo dà 00 oppure 11 con uguale probabilità.':
    'Applying H to the first qubit of |00⟩ and then a CNOT with that qubit as control gives Φ⁺. The only possible computational basis outcomes are 00 and 11, each equally likely.',
  'La porta Z applicata al primo qubit di Φ⁺ cambia il segno dell’ampiezza di |11⟩. Si ottiene così Φ⁻, ortogonale a Φ⁺ e con le stesse probabilità per gli esiti della misura nella base di calcolo.':
    'Applying Z to the first qubit of Φ⁺ reverses the sign of the |11⟩ amplitude. The state Φ⁻ is orthogonal to Φ⁺ even though the computational basis probabilities are unchanged.',
  'La porta X applicata al primo qubit di Φ⁺ trasforma |00⟩ in |10⟩ e |11⟩ in |01⟩. Per lo stato Ψ⁺ così ottenuto una misura nella base di calcolo dà sempre due cifre diverse.':
    'Applying X to the first qubit of Φ⁺ takes |00⟩ to |10⟩ and |11⟩ to |01⟩. In Ψ⁺ the two computational basis readings always differ.',
  'Applicando Z al primo qubit di Ψ⁺ si ottiene Ψ⁻. I quattro stati sono a due a due ortogonali, perciò una misura congiunta nella base di Bell li distingue con certezza.':
    'Applying Z to the first qubit of Ψ⁺ gives Ψ⁻. The four states are pairwise orthogonal, so a joint measurement in the Bell basis distinguishes them with certainty.',
  'Codice di superficie di distanza 3 con nove qubit per i dati e otto per i controlli':
    'Distance-three surface code with nine data qubits and eight check qubits',
  'Controllo di tipo X': 'Check of type X',
  'Controllo di tipo Z': 'Check of type Z',
  'Errore e controlli violati': 'Error and violated checks',
  'Ai nove qubit di dati sui vertici della griglia si affiancano otto qubit ausiliari. Ciascun ausiliario serve a misurare un controllo che coinvolge quattro qubit di dati all’interno della griglia o due lungo il bordo.':
    'Nine data qubits occupy the grid vertices. Each of the eight auxiliary qubits measures a check on four neighbours in the interior or two at the boundary.',
  'Un errore X sul qubit centrale cambia l’esito dei due controlli di tipo Z che coinvolgono quel qubit.':
    'An X error on the central qubit changes the outcomes of the two Z checks that include it.',
  'Se l’errore X interessa un qubit d’angolo, cambia l’esito di un solo controllo. Il decodificatore si serve della disposizione dei controlli violati per stimare quale errore si sia verificato.':
    'The same error at a corner changes just one check outcome. From the pattern of violated checks the decoder estimates which error occurred.',
  'Andamento dell’errore logico in funzione della distanza del codice per due valori dell’errore fisico':
    'Logical error as a function of code distance for two physical error rates',
  'Nel modello il tasso di errore fisico è pari a due terzi della soglia. Tra le distanze {0} e {1}, ogni incremento di due unità riduce l’errore logico a due terzi del valore precedente.':
    'With the physical error rate fixed at two thirds of the threshold, the model predicts that from distance {0} to {1} each increase of two reduces the logical error to two thirds of its previous value.',
  'Se il tasso di errore fisico è pari a 1,25 volte il valore di soglia, a ogni aumento di due unità della distanza l’altezza delle barre cresce del 25%. Le altezze possono superare l’unità perché esprimono valori relativi del modello.':
    'When the physical error rate is 25% above threshold, the bars grow by 25% for each increase of two in distance. The heights are relative values in the model and can exceed one.',
  'Un messaggio cifrato con la chiave pubblica di Bob e decifrato con quella privata':
    'A message encrypted with Bob’s public key and decrypted with the private one',
  'Linea intercettata': 'Intercepted line',
  'Chiave privata': 'Private key',
  'Bob genera una coppia di chiavi e mantiene segreta la chiave privata.':
    'Bob generates a pair of keys and keeps the private key to himself.',
  'Bob rende disponibile la chiave pubblica a chiunque abbia accesso al canale.':
    'Bob makes the public key available. Anyone with access to the channel can read it.',
  'Alice cifra il messaggio con la chiave pubblica di Bob. Sul canale di comunicazione transitano la chiave pubblica e il testo cifrato.':
    'Alice encrypts the message with Bob’s public key. Both the public key and the ciphertext travel over the communication channel.',
  'Con la chiave privata corrispondente Bob decifra il testo ricevuto e recupera il messaggio di Alice.':
    'Bob uses the corresponding private key to decrypt the ciphertext and recover Alice’s message.',
  'chiave pubblica': 'public key',
  cifrato: 'ciphertext',
  messaggio: 'message',
  // figures/concepts/qubits.mjs
  'Modulo e fase di un’ampiezza nel piano complesso e probabilità dell’esito corrispondente':
    'Magnitude and phase of an amplitude in the complex plane and probability of the corresponding outcome',
  reale: 'real',
  probabilità: 'probability',
  'La freccia rappresenta un’ampiezza di modulo {0} e fase {1}. Elevando al quadrato il modulo si ottiene la probabilità dell’esito corrispondente, pari al {2}.':
    'The arrow represents an amplitude of magnitude {0} and phase {1}. Squaring the magnitude gives the probability of the corresponding outcome, {2}.',
  'Nel passaggio da {0} a {1} la variazione della fase fa ruotare la freccia senza modificarne la lunghezza. La probabilità dell’esito resta quindi la stessa.':
    'As the phase changes from {0} to {1}, the arrow rotates without changing length. The probability of the outcome therefore stays the same.',
  'A parità di fase, se il modulo diminuisce fino a {0}, la probabilità scende al {1}.':
    'At the same phase, reducing the magnitude to {0} lowers the probability to {1}.',
  'Valori di un bit e stati di un qubit con ampiezze reali':
    'Bit values and qubit states with real amplitudes',
  'Ai valori 0 e 1 del bit corrispondono i due stati ortogonali |0⟩ e |1⟩ della base di calcolo. Inizialmente il bit vale 0 e il qubit si trova in |0⟩.':
    'The bit values 0 and 1 correspond to the orthogonal computational basis states |0⟩ and |1⟩. Initially the bit is 0 and the qubit is in |0⟩.',
  'Mentre il bit passa a 1, il vettore di stato ruota di un quarto di giro nel piano delle ampiezze e raggiunge |1⟩.':
    'As the bit changes to 1, the state vector makes a quarter turn in the amplitude plane to reach |1⟩.',
  'Il vettore in posizione intermedia rappresenta la sovrapposizione con ampiezze 3/5 e 4/5. Il quadrato della seconda ampiezza dà la probabilità di leggere 1, pari al {0}.':
    'The intermediate direction represents a superposition with amplitudes 3/5 and 4/5. Squaring the second amplitude gives the probability of reading 1, which is {0}.',
  'Effetto della fase relativa fra due ampiezze sulla probabilità di leggere 0 dopo la porta H':
    'Effect of the relative phase between two amplitudes on the probability of reading 0 after H',
  'esito 0 dopo H': 'outcome 0 after H',
  'Quando le due ampiezze hanno lo stesso modulo e la stessa fase, i loro contributi all’esito 0 si sommano e dopo la porta H si legge 0 con certezza.':
    'The two amplitudes have equal magnitudes and phases. H adds their contributions to outcome 0, which occurs with certainty.',
  'La rotazione simultanea delle due frecce di 90° modifica soltanto la fase globale. La differenza di fase resta nulla e dopo H si legge ancora 0 con certezza.':
    'Rotating both arrows by 90° adds a global phase. The phase difference is still zero, so a measurement after H still gives 0 with certainty.',
  'Se la seconda freccia ruota di altri 180°, le due ampiezze diventano opposte e la loro somma si annulla. Dopo H si legge quindi 1 con certezza.':
    'Turning the second arrow through a further 180° gives opposite amplitudes. Their sum vanishes, so a measurement after H always gives 1.',
  'Stato di un qubit prima e dopo due misure consecutive nella base di calcolo':
    'Qubit state before and after two consecutive measurements in the computational basis',
  'esito 0': 'outcome 0',
  'esito 1': 'outcome 1',
  'Per lo stato con ampiezze 3/5 e 4/5, i quadrati dei moduli danno le probabilità dei due esiti nella base di calcolo, {0} per 0 e {1} per 1.':
    'For a state with amplitudes 3/5 and 4/5, the squared magnitudes give the computational basis probabilities of {0} for 0 and {1} for 1.',
  'In questa prova la misura dà 1 e proietta il qubit nello stato |1⟩. Lo stesso esito è possibile per stati iniziali diversi, perciò da questa sola misura non si possono ricostruire le ampiezze di partenza.':
    'In this trial the measurement gave 1 and projected the qubit onto |1⟩. The outcome alone does not determine the initial amplitudes.',
  'Poiché il qubit si trova già in |1⟩, una seconda misura immediata nella stessa base dà 1 con certezza.':
    'Since the qubit is already in |1⟩, an immediate second measurement in the same basis gives 1 with certainty.',
  'Decadimento della popolazione del livello eccitato e del contrasto d’interferenza nel tempo':
    'Decay of the excited-state population and interference contrast over time',
  'Popolazione, T₁': 'Population, T₁',
  'Contrasto, T₂': 'Contrast, T₂',
  'Dopo {0} microsecondi la probabilità di trovare il primo qubit in |1⟩ è scesa al {1}, mentre il contrasto d’interferenza del secondo qubit si è ridotto al {2} del valore iniziale.':
    'After {0} microseconds the probability of finding the first qubit in |1⟩ is {1}. For the second qubit the interference contrast has fallen to {2} of its initial value.',
  'Del primo qubit, preparato in |1⟩, si segue il rilassamento con tempo caratteristico T₁ = {0} μs. Per il secondo, preparato in sovrapposizione, si osserva la perdita di coerenza con tempo caratteristico T₂ = {1} μs.':
    'One qubit starts in |1⟩ and another in a superposition. The first curve tracks relaxation with time constant T₁ = {0} μs and the second tracks loss of coherence with T₂ = {1} μs.',
  'Probabilità di eccitazione del qubit in funzione dell’area dell’impulso':
    'Qubit excitation probability as a function of pulse area',
  'All’inizio dell’impulso il qubit si trova nel livello inferiore |0⟩. L’ascissa Ωt indica l’area dell’impulso fino all’istante t.':
    'The qubit starts in the lower level |0⟩. The horizontal axis gives the pulse area Ωt.',
  'Per Ωt = π/2 i due livelli hanno ampiezze di uguale modulo, quindi la probabilità di trovare il qubit in |1⟩ è del {0}.':
    'At Ωt = π/2 the two amplitudes have equal magnitudes, so the probability of finding the qubit in |1⟩ is {0}.',
  'Quando l’area dell’impulso raggiunge π, il qubit passa interamente al livello eccitato |1⟩.':
    'When the pulse area reaches π, the qubit has transferred completely to the excited level |1⟩.',
  'Per Ωt = 2π si completa un’oscillazione e la probabilità di ritrovare il qubit nel livello iniziale torna al 100%.':
    'At Ωt = 2π the oscillation is complete and the probability of finding the qubit in its initial level returns to 100%.',
  'Catena di ioni fra gli elettrodi di una trappola e impulsi laser diretti su singoli ioni':
    'Ion chain between trap electrodes and laser pulses addressing individual ions',
  Elettrodo: 'Electrode',
  Laser: 'Laser',
  'Per effetto del confinamento elettrico e della repulsione reciproca, gli ioni si dispongono in fila. In ciascuno ione due livelli interni rappresentano gli stati |0⟩ e |1⟩.':
    'Electrical confinement and mutual repulsion arrange the ions in a chain. Two internal levels in each ion represent the states |0⟩ and |1⟩.',
  'Un impulso laser diretto su un singolo ione fa ruotare lo stato del qubit e realizza così una porta a un qubit.':
    'A laser pulse directed at one ion implements a single-qubit gate by rotating its state.',
  'Quando i due impulsi laser agiscono su ioni distinti, una vibrazione collettiva della catena permette di accoppiare gli stati interni dei due ioni e di realizzare una porta a due qubit.':
    'The laser pulses address two different ions. A collective vibration of the chain couples their internal states to implement a two-qubit gate.',
  // figures/concepts/vectors.mjs
  'Calcolo del prodotto scalare ⟨ψ|ψ⟩ a partire dalle due ampiezze complesse':
    'Calculation of the inner product ⟨ψ|ψ⟩ from two complex amplitudes',
  'Nella base scelta le ampiezze 3/5 e 4i/5 formano la colonna che rappresenta il ket |ψ⟩.':
    'In the chosen basis the amplitudes 3/5 and 4i/5 form the column representing the ket |ψ⟩.',
  'Per ottenere il bra ⟨ψ| si traspone la colonna e si coniuga ciascuna ampiezza. Il coefficiente reale 3/5 rimane invariato, mentre 4i/5 diventa −4i/5.':
    'To obtain the bra ⟨ψ|, transpose the column and conjugate each amplitude. The real coefficient 3/5 stays the same, while 4i/5 becomes −4i/5.',
  'I prodotti delle due ampiezze per i rispettivi complessi coniugati valgono 9/25 e 16/25. Nel secondo prodotto il fattore (−i)i vale 1.':
    'Multiplying each amplitude by its complex conjugate gives 9/25 and 16/25. In the second product the factor (−i)i equals 1.',
  'I due addendi rappresentano le probabilità degli esiti della misura nella base scelta. La loro somma, 9/25 + 16/25 = 1, conferma che il vettore |ψ⟩ è normalizzato.':
    'The sum 9/25 + 16/25 = 1 expresses the normalisation of |ψ⟩. The two terms are the outcome probabilities for a measurement in the chosen basis.',
  'Proiezioni dello stesso vettore di stato nelle basi di calcolo e di Hadamard':
    'Projections of the same state vector in the computational and Hadamard bases',
  primo: 'first',
  secondo: 'second',
  'Nella base di calcolo il vettore ha componenti 3/5 e 4/5. I quadrati dei loro moduli danno le probabilità di leggere 0 e 1, rispettivamente {0} e {1}.':
    'In the computational basis the vector has components 3/5 and 4/5. Their squared magnitudes give the probabilities of reading 0 and 1, respectively {0} and {1}.',
  'Nella base di Hadamard cambiano le componenti dello stesso vettore. I quadrati dei loro moduli danno ora una probabilità del {0} per l’esito |+⟩ e del {1} per l’esito |−⟩.':
    'Projecting the same vector onto the axes of the Hadamard basis gives probabilities of {0} for |+⟩ and {1} for |−⟩.',
  'Prodotto scalare di due stati equiprobabili e probabilità massima di distinguerli con una misura':
    'Inner product of two equally likely states and maximum probability of distinguishing them in a single measurement',
  prodotto: 'product',
  'I due stati hanno la stessa probabilità di essere preparati. Se i loro vettori sono ortogonali, il prodotto scalare è nullo e una misura nella base formata dai due vettori identifica con certezza lo stato preparato.':
    'Either state is prepared with equal probability. When the vectors are orthogonal their inner product vanishes, and measuring in the basis they form identifies the state with certainty.',
  'Quando l’angolo fra i vettori è di 45°, il prodotto scalare vale circa {0} e la misura ottimale identifica lo stato preparato con una probabilità di circa l’{1}.':
    'At an angle of 45° the inner product is about {0}. The optimal measurement identifies the prepared state with probability {1}.',
  'Quando l’angolo si riduce a 10° il prodotto scalare sale a circa {0} e la probabilità di successo scende al {1}, poco al di sopra del 50% di una scelta casuale.':
    'Reducing the angle to 10° raises the inner product to about {0} and lowers the success probability to {1}, only slightly above the 50% of a random guess.',
  'Azione della porta X su quattro vettori nel piano delle ampiezze reali':
    'Action of the X gate on four vectors in the real amplitude plane',
  Stato: 'State',
  'Immagine tramite X': 'Image under X',
  'La porta X scambia le componenti del vettore. Poiché manda |0⟩ nel vettore ortogonale |1⟩, lo stato |0⟩ non è un autovettore di X.':
    'The X gate swaps the vector components. Since it maps |0⟩ to the orthogonal vector |1⟩, the state |0⟩ is not an eigenvector of X.',
  'Nel piano delle ampiezze reali lo scambio delle componenti equivale a una riflessione rispetto alla bisettrice a 45°. L’angolo del vettore con l’asse orizzontale passa così da 20° a 70°.':
    'Swapping the components is a reflection in the 45° line. A vector initially at 20° therefore makes an angle of 70° with the horizontal after X.',
  'La porta X lascia invariato il vettore |+⟩ perché sulla bisettrice a 45° le due componenti coincidono. Il vettore è dunque un autovettore di X con autovalore +1.':
    'The two components of |+⟩, at 45°, are equal, so exchanging them leaves the vector unchanged. Its eigenvalue is +1.',
  'Scambiando le due componenti di |−⟩, uguali in modulo e opposte in segno, si ottiene il vettore opposto. L’autovalore di X associato a |−⟩ è quindi −1.':
    'The components of |−⟩ are opposite. Swapping them reverses the vector, so |−⟩ is an eigenvector of X with eigenvalue −1.',
  'I quattro contributi alla somma di Bell nella formulazione CHSH':
    'Four contributions to the sum S in the CHSH form of Bell’s inequality',
  'Limite locale, 2': 'Local bound, 2',
  'Se A, A′, B e B′ valgono tutti 1, i quattro contributi sono 1, 1, 1 e −1. La somma S = 2 raggiunge il massimo consentito da un modello locale a variabili nascoste.':
    'If A, A′, B and B′ all equal 1, the four contributions are 1, 1, 1 and −1. Their sum S = 2 reaches the upper bound for a local hidden-variable model.',
  'Per la coppia di Bell e le direzioni di misura scelte, ciascuno dei quattro termini contribuisce alla somma per circa {0}. Nel quarto termine il segno meno compensa il segno negativo della correlazione, per cui S vale circa {1}.':
    'For the Bell pair and the chosen measurement directions, each term contributes about {0} after the minus sign on the fourth correlation is taken into account. The sum S is about {1}.',
  'Lunghezza del vettore di Bloch ed entropia di un qubit': 'Bloch vector length and entropy of a qubit',
  'entropia, in bit': 'entropy, in bits',
  'Il vettore di lunghezza 1 termina sulla superficie della sfera di Bloch e rappresenta uno stato puro, la cui entropia è nulla.':
    'A unit vector ends on the surface of the Bloch sphere and represents a pure state with zero entropy.',
  'Per il vettore di Bloch di lunghezza 0,6 la matrice densità ha autovalori 0,8 e 0,2, dai quali si ricava un’entropia di circa {0} bit.':
    'A vector of length 0.6 represents a mixed state with eigenvalues 0.8 and 0.2. These give an entropy of about {0} bits.',
  'Al centro della sfera lo stato massimamente misto ha entropia di 1 bit e dà esiti equiprobabili in ogni base. È lo stato che si ottiene considerando separatamente ciascuno dei due qubit di una coppia di Bell.':
    'At the centre of the sphere lies the maximally mixed state, with entropy 1 bit. This is the state of either qubit of a Bell pair taken alone and gives equally likely outcomes in any basis.',
  // figures/engine/player.mjs
  Indietro: 'Back',
  Passo: 'Step',
  Pausa: 'Pause',
  Ricomincia: 'Start again',
  Avvia: 'Play',
  // figures/foundations/adder.mjs
  'Semisommatore a due ingressi con uscite distinte per la cifra delle unità e per il riporto':
    'Half adder with two inputs and separate outputs for the units digit and the carry',
  Somma: 'Sum',
  Riporto: 'Carry',
  'Con a = {0} e b = {1} la porta XOR restituisce {2} come cifra delle unità e la porta AND dà il riporto {3}. Scrivendo il riporto a sinistra delle unità si ottiene la somma binaria {4}{5}.':
    'For a = {0} and b = {1}, XOR gives the units digit {2} and AND gives the carry {3}. Writing the carry to the left of the units digit gives {4}{5}.',
  // figures/foundations/automaton.mjs
  'Un automa a tre stati che riconosce i multipli di 3 scritti in base due':
    'An automaton with three states that recognises the multiples of 3 written in base two',
  'Resto 0: accettazione': 'Remainder 0: accepting',
  'Parola letta': 'Word read',
  'A partire dallo stato 0 l’automa legge le cifre di 10010 da sinistra a destra. Dopo ogni lettura lo stato indica il resto della divisione per 3 del numero rappresentato dalle cifre già lette.':
    'Starting in state 0, the automaton reads 10010 from left to right. At each step the state gives the remainder on dividing the number read so far by 3.',
  'Il prefisso binario {0} rappresenta il numero {1}. Dividendo questo numero per 3 si ottiene il resto {2}, indicato dallo stato evidenziato.':
    'The binary prefix {0} represents the number {1}. The highlighted state gives the remainder on division by 3, which is {2}.',
  ' L’automa accetta dunque la parola 10010, che rappresenta un multiplo di 3.':
    ' The automaton accepts the word because the final state is 0.',
  // figures/foundations/channel.mjs
  Sorgente: 'Source',
  Codificatore: 'Encoder',
  Canale: 'Channel',
  Decodificatore: 'Decoder',
  Destinazione: 'Destination',
  'Trasmissione di un bit con un codice a ripetizione e correzione di un errore per voto di maggioranza':
    'Transmission of one bit using a repetition code and correction of a single error by majority vote',
  Rumore: 'Noise',
  'La sorgente emette il bit 1, che il destinatario deve poter riconoscere anche se il canale altera una delle cifre trasmesse.':
    'The source emits a 1. The receiver must recover this value even if the channel changes one digit in transit.',
  'Il codificatore rappresenta il bit 1 con la terna 111, impiegando tre volte il canale per trasmettere un solo bit d’informazione.':
    'The encoder transmits 111 to represent the bit 1. Each source bit therefore requires three uses of the channel.',
  'La seconda cifra passa da 1 a 0 durante la trasmissione. Il decodificatore riceve 101 senza alcuna indicazione sulla posizione dell’errore.':
    'The channel changes the second digit from 1 to 0. The decoder receives 101 with no indication of where the error occurred.',
  'Il decodificatore restituisce 1 perché due delle tre cifre di 101 valgono 1. La regola di maggioranza corregge un singolo errore in qualunque posizione, poiché le altre due cifre conservano il valore originario.':
    'Since 1 occurs twice in 101, the decoder chooses 1. The same rule corrects a single error in any position in the triple.',
  'La destinazione riceve il bit 1 prodotto dalla sorgente. Il rapporto fra bit d’informazione e bit trasmessi, detto tasso del codice, è 1/3.':
    'The destination receives the original bit 1. The ratio of information bits to transmitted bits, known as the code rate, is 1/3.',
  // figures/foundations/diagonal.mjs
  T: 'H',
  C: 'R',
  'Comportamento di cinque macchine su cinque ingressi e costruzione della riga di D a partire dalla diagonale':
    'Five machines on five inputs, with the row for D constructed from the diagonal',
  'T: la macchina termina': 'H: the machine halts',
  'C: continua per sempre': 'R: it runs for ever',
  Diagonale: 'Diagonal',
  'Macchina D': 'Machine D',
  'A ciascuna riga corrisponde una macchina, a ciascuna colonna la descrizione di una macchina da usare come ingresso. Si supponga di poter stabilire per ogni casella se il calcolo termina (T) o prosegue indefinitamente (C).':
    'Suppose we can decide for every cell whether the row machine halts (H) or runs forever (R) when given a description of the column machine.',
  'Le cinque caselle in blu appartengono alla diagonale, dove gli indici di riga e di colonna coincidono. Ciascuna riporta quindi il comportamento di una macchina quando riceve la propria descrizione.':
    'The row and column indices agree on the diagonal. The five blue cells therefore show how each machine behaves on its own description.',
  'Ricevuta la descrizione di una macchina, D consulterebbe la casella corrispondente sulla diagonale e proseguirebbe indefinitamente se vi leggesse T, mentre si arresterebbe se vi leggesse C.':
    'Given a machine description, D would consult the corresponding diagonal cell. It would run forever on H and halt on R.',
  'La riga di D differisce da quella di M1 nella prima colonna e da quella di M2 nella seconda. La stessa costruzione vale per ogni riga della tabella, anche oltre le cinque qui rappresentate.':
    'The row for D differs from M1 in the first column and from M2 in the second. The construction rules out a match with any row, including those beyond the five shown.',
  'Se esistesse il procedimento ipotizzato, anche D figurerebbe nella tabella. Applicata alla propria descrizione, D dovrebbe allora arrestarsi se e soltanto se continuasse indefinitamente.':
    'If the procedure existed, D would itself be one of the machines in the table. On its own description it would then have to halt if and only if it ran forever.',
  // figures/foundations/entropy.mjs
  'Entropia di un lancio in funzione della probabilità di ottenere testa. Il massimo si ha per una moneta equilibrata.':
    'Entropy per toss as a function of the probability of heads, with a maximum for a fair coin.',
  'Probabilità di testa': 'Probability of heads',
  'Entropia, in bit': 'Entropy, in bits',
  'Quando testa e croce hanno entrambe probabilità 1/2, l’entropia raggiunge il massimo di un bit per lancio, indicato dal punto più alto della curva.':
    'For a fair coin each outcome has probability 1/2. At the peak of the curve the entropy reaches its maximum of one bit per toss.',
  'All’estremo destro della curva si ottiene testa con probabilità 1 e l’entropia si annulla perché l’esito è certo.':
    'At the right endpoint of the curve the probability of heads is 1. The outcome is certain and the entropy is zero.',
  'Per una probabilità di testa pari a {0}, l’altezza della colonna indica il valore dell’entropia sulla curva, circa {1} bit per lancio.':
    'When the probability of heads rises to {0}, the entropy falls to about {1} bits per toss. The column reaches the same height as the point on the curve.',
  // figures/foundations/erasure.mjs
  'Cancellazione di un bit per compressione isoterma di un gas costituito da una sola particella':
    'Erasure of a bit by isothermal compression of a one-particle gas',
  Setto: 'Partition',
  Pistone: 'Piston',
  'Calore: almeno kT ln 2': 'Heat: at least kT ln 2',
  'La posizione della particella rispetto al setto determina il valore del bit, 0 a sinistra e 1 a destra. Inizialmente la particella si trova a destra.':
    'The bit is 0 when the particle is to the left of the partition and 1 when it is to the right. The initial configuration shown here represents 1.',
  'Una volta rimosso il setto, la particella può occupare l’intera scatola. All’equilibrio la sua posizione non consente più di stabilire da quale metà provenisse.':
    'Once the partition is removed, the particle can move throughout the box. At equilibrium its position no longer reveals which half it came from.',
  'Durante la compressione a temperatura costante T il pistone dimezza il volume accessibile alla particella e il gas cede all’ambiente una quantità di calore almeno pari a kT ln 2.':
    'The piston halves the volume available to the particle at constant temperature T. During compression the gas releases at least kT ln 2 of heat to the surroundings.',
  'Ripristinato il setto e ritirato il pistone, la particella rimane a sinistra. La cancellazione è logicamente irreversibile perché entrambi i valori iniziali del bit conducono a 0.':
    'After the partition is replaced and the piston withdrawn, the particle remains on the left. Erasure is logically irreversible because both initial bit values lead to 0.',
  // figures/foundations/growth.mjs
  'Numero di operazioni in funzione della lunghezza dell’ingresso per le leggi n, n² e 2ⁿ':
    'Operation counts as a function of input length for n, n² and 2ⁿ',
  'Dimensione dell’ingresso': 'Size of the input',
  'Le tre file di colonne indicano sulla stessa scala il numero di operazioni per un ingresso di lunghezza {0}. Il calcolo lineare richiede {1} operazioni, quello quadratico {2} e quello esponenziale {3}.':
    'For an input of length {0}, the linear cost is {1} operations, the quadratic cost is {2} and the exponential cost is {3}. All three rows use the same scale.',
  'Per un ingresso di 100 cifre il calcolo richiede 10⁴ operazioni nel caso quadratico e 2¹⁰⁰ nel caso esponenziale. Al ritmo di un miliardo di operazioni al secondo occorrono rispettivamente 10 microsecondi e circa quarantamila miliardi di anni.':
    'Extending the comparison from 8 to 100 digits, at a billion operations per second the calculation would take 10 microseconds for n² operations and about 40 trillion years for 2ⁿ operations.',
  // figures/foundations/history.mjs
  'Con due formulazioni equivalenti della calcolabilità, Church e Turing dimostrano che esistono problemi di decisione per i quali nessun algoritmo dà sempre una risposta corretta.':
    'Using equivalent formulations of computability, Church and Turing show that some decision problems admit no algorithm that always returns a correct answer.',
  'Shannon introduce l’entropia di una sorgente e la capacità di un canale per stabilire i limiti della compressione e della trasmissione affidabile dei dati.':
    'Shannon introduces source entropy and channel capacity to establish limits on data compression and reliable transmission.',
  'Due anni dopo il lavoro di Cook sulla completezza per NP, Bennett dimostra che ogni calcolo classico si può eseguire in modo reversibile.':
    'Two years after Cook’s work on NP-completeness, Bennett shows that any classical computation can be performed reversibly.',
  'Riprendendo il problema della simulazione dei sistemi fisici posto da Feynman nel 1981, Deutsch formula un modello di calcolatore quantistico universale.':
    'Taking up the problem of simulating physical systems raised by Feynman in 1981, Deutsch proposes a model of a universal quantum computer.',
  'Shor fattorizza gli interi in tempo polinomiale; nel biennio seguente si aggiungono i codici di correzione e l’algoritmo di Grover.':
    'Shor factors integers in polynomial time; the correcting codes and Grover’s algorithm follow in the next two years.',
  'Regev fonda un cifrario sulle equazioni con errori, per le quali non si conosce un attacco quantistico efficiente.':
    'Regev founds a cipher on equations with errors, for which no efficient quantum attack is known.',
  'Nel 2024 il NIST pubblica i primi standard post-quantistici. Nello stesso anno un esperimento con un codice di superficie documenta la diminuzione dell’errore logico al crescere della distanza del codice.':
    'In 2024 NIST publishes its first post-quantum standards. That year a surface code experiment shows the logical error rate decreasing as the code distance increases.',
  'Sette tappe della storia del calcolo, dal 1936 al 2024':
    'Seven stages in the history of computation, from 1936 to 2024',
  'Nella meccanica di Newton le equazioni del moto determinano l’evoluzione di un sistema di corpi una volta note le forze e assegnate le posizioni e le velocità iniziali.':
    'In Newtonian mechanics, given the forces and the initial positions and velocities of the bodies, the equations of motion determine their evolution.',
  'Dalle equazioni del campo Maxwell ricava per le onde elettromagnetiche una velocità di propagazione vicina a quella misurata per la luce. Su questa concordanza si fonda la sua ipotesi sulla natura elettromagnetica della luce.':
    'Maxwell derives a wave speed close to the measured speed of light from his field equations and concludes that light is electromagnetic in nature.',
  'Per ricavare la legge dello spettro del corpo nero, Planck conta i modi in cui si possono distribuire elementi di energia fra i risonatori. Il significato fisico di questa suddivisione rimane controverso.':
    'To derive the black-body spectrum, Planck counts the ways of distributing energy elements among resonators. The physical meaning of this subdivision remains a matter of debate.',
  'Nel modello di Bohr il passaggio fra due stati stazionari comporta l’emissione o l’assorbimento di radiazione di frequenza proporzionale alla differenza di energia fra i due stati.':
    'In Bohr’s model the atom emits or absorbs radiation in a transition between two stationary states. The frequency depends on the energy difference between the states.',
  'Nel 1925 Heisenberg, Born e Jordan elaborano la meccanica delle matrici. L’anno successivo Schrödinger formula la meccanica ondulatoria.':
    'In 1925 Heisenberg, Born and Jordan develop matrix mechanics. The following year Schrödinger formulates wave mechanics.',
  'Nel 1927 Heisenberg enuncia le relazioni di indeterminazione e Bohr presenta il principio di complementarità. Al convegno Solvay di Bruxelles rimangono aperte le questioni interpretative.':
    'In 1927 Heisenberg states the uncertainty relations and Bohr presents the principle of complementarity. The Solvay conference in Brussels leaves questions of interpretation open.',
  'Bell ricava un limite alle correlazioni previste dalle teorie locali a variabili nascoste. Nei casi in cui la meccanica quantistica prevede correlazioni superiori a quel limite, una misura permette di distinguere le due previsioni.':
    'Bell derives a bound on the correlations predicted by local hidden-variable theories. Since some quantum predictions exceed the bound, the difference can be tested experimentally.',
  'Deutsch estende il concetto di macchina universale alla simulazione di sistemi che obbediscono alle leggi della meccanica quantistica.':
    'Deutsch extends the concept of a universal machine to the simulation of systems governed by quantum mechanics.',
  'Otto tappe del passaggio dalla fisica classica al calcolo quantistico':
    'Eight stages of the passage from classical physics to quantum computing',
  // figures/foundations/pad.mjs
  'Messaggio, chiave e cifrato di otto bit disposti in tre righe con le cifre corrispondenti allineate':
    'An eight-bit message, key and ciphertext in three rows with corresponding digits aligned',
  Messaggio: 'Message',
  Chiave: 'Key',
  Cifrato: 'Ciphertext',
  'Nella prima riga ogni colonna contiene una delle otto cifre del messaggio 10110010.':
    'The first row contains the message 10110010, with a column for each of its eight digits.',
  'Nella seconda riga figura la chiave, che si usa una sola volta e si sceglie indipendentemente dal messaggio, con la stessa probabilità per ciascuna stringa di otto bit.':
    'The second row shows the key, chosen uniformly from all eight-bit strings independently of the message and used only once.',
  'Nella terza riga lo XOR produce 1 nelle colonne in cui le cifre superiori sono diverse. Applicando di nuovo lo XOR con la stessa chiave, il destinatario recupera il messaggio.':
    'In the third row XOR gives 1 wherever the two digits above differ. Applying XOR again with the same key recovers the message.',
  'Le prime due righe sono cambiate, mentre il cifrato è rimasto invariato. Con una chiave uniforme usata una sola volta, osservare il cifrato lascia inalterata la probabilità di ciascun messaggio.':
    'The first two rows have changed while the ciphertext remains the same. With a uniform independent key used only once, observing the ciphertext leaves the probability of each message unchanged.',
  // figures/foundations/terraces.mjs
  'I quattro livelli della gerarchia di Chomsky': 'The four levels of the Chomsky hierarchy',
  'Nella gerarchia di Chomsky la classe rappresentata su ciascun ripiano contiene propriamente tutte le classi dei ripiani superiori.':
    'In the Chomsky hierarchy each level contains all the languages on the levels above it and further languages that the preceding models cannot recognise.',
  Regolari: 'Regular',
  'Automa finito': 'Finite automaton',
  'Un automa finito conserva nello stato corrente tutta l’informazione sul prefisso letto che gli occorre per riconoscere un linguaggio regolare.':
    'A finite automaton stores in its current state all the information about the prefix read so far that it needs to recognise a regular language.',
  'Liberi dal contesto': 'Context-free',
  'Automa a pila': 'Pushdown automaton',
  'Gli automi a pila non deterministici riconoscono i linguaggi liberi dal contesto. Nel riconoscimento delle parentesi bilanciate, la pila conserva le parentesi aperte finché non si incontra la chiusura corrispondente.':
    'Nondeterministic pushdown automata recognise the context-free languages. For balanced parentheses, the stack stores the opening parentheses still awaiting a match.',
  'Dipendenti dal contesto': 'Context-sensitive',
  'Nastro limitato': 'Bounded tape',
  'Per riconoscere i linguaggi dipendenti dal contesto basta una macchina di Turing non deterministica che disponga di un nastro di lunghezza proporzionale a quella dell’ingresso.':
    'A nondeterministic Turing machine with tape length proportional to the input length suffices to recognise context-sensitive languages.',
  'Ricorsivamente enumerabili': 'Recursively enumerable',
  'Macchina di Turing': 'Turing machine',
  'Una macchina di Turing riconosce un linguaggio ricorsivamente enumerabile se accetta tutte e sole le parole che vi appartengono. Su una parola estranea al linguaggio il calcolo può proseguire indefinitamente.':
    'A Turing machine recognises a recursively enumerable language if it accepts exactly the words in the language. On a word outside it, the computation may continue indefinitely.',
  'Le classi di complessità P, NP, PSPACE ed EXP': 'The complexity classes P, NP, PSPACE and EXP',
  'Dall’alto verso il basso ogni classe è contenuta nella successiva. Poiché P è strettamente contenuta in EXP, almeno una delle tre inclusioni dev’essere propria, ma si ignora quale.':
    'Each level contains the class above it. Since P is strictly contained in EXP, at least one of the three inclusions is strict, though we do not know which.',
  'Tempo polinomiale': 'Polynomial time',
  'Appartengono a P i problemi di decisione risolubili in tempo polinomiale, come stabilire se in un grafo esista un cammino fra due vertici assegnati.':
    'P consists of decision problems solvable in polynomial time, such as deciding whether a graph contains a path between two specified vertices.',
  'Soluzioni verificabili': 'Verifiable solutions',
  'Nei problemi di NP ogni risposta affermativa ammette un certificato verificabile in tempo polinomiale. Nel caso della soddisfacibilità, il certificato è un’assegnazione che rende vera la formula.':
    'For a problem in NP every yes answer has a certificate verifiable in polynomial time. For satisfiability, an assignment that makes the formula true is such a certificate.',
  'Memoria polinomiale': 'Polynomial memory',
  'Un algoritmo può riutilizzare le stesse celle di memoria a ogni passo. Anche quando il numero di celle è limitato da un polinomio, il tempo di calcolo può superare ogni limite polinomiale.':
    'An algorithm that decides a problem in polynomial space can reuse the same memory cells many times. Its running time can therefore exceed a polynomial bound.',
  'Tempo esponenziale': 'Exponential time',
  'Una macchina deterministica che decide un problema in spazio polinomiale ha al più un numero esponenziale di configurazioni. Poiché deve terminare, non può ripetere una configurazione e impiega quindi al più un tempo esponenziale. Ne segue che PSPACE è contenuta in EXP.':
    'A deterministic machine using polynomial space has at most exponentially many configurations. A halting run never repeats a configuration, so PSPACE is contained in EXP.',
  'Le classi P, BPP, BQP e PSPACE': 'The classes P, BPP, BQP and PSPACE',
  'Dall’alto verso il basso, ciascuna delle classi P, BPP e BQP è contenuta nella classe successiva. Per nessuna delle tre inclusioni si sa se le due classi coincidano.':
    'Read the inclusions between P, BPP, BQP and PSPACE from top to bottom. For each adjacent pair it remains open whether the classes coincide.',
  Deterministico: 'Deterministic',
  'Un problema di decisione appartiene a P se una macchina deterministica lo risolve in un tempo limitato da un polinomio nella lunghezza dell’ingresso.':
    'For problems in P a deterministic machine decides the answer in time bounded by a polynomial in the input length.',
  Probabilistico: 'Probabilistic',
  'Una macchina probabilistica decide un problema di BPP in tempo polinomiale con probabilità di errore al più 1/3 su ciascun ingresso. Ogni algoritmo deterministico di P soddisfa questo vincolo.':
    'A probabilistic machine decides a problem in BPP in polynomial time with error probability at most 1/3 on each input. Every deterministic algorithm for a problem in P meets this bound.',
  'In BQP il calcolo quantistico soddisfa gli stessi limiti di tempo e di errore. Poiché può simulare anche le scelte casuali di una macchina probabilistica, BQP comprende BPP.':
    'In BQP a quantum computation meets the same time and error bounds. Since it can also simulate the random choices of a probabilistic machine, BQP contains BPP.',
  'Per simulare un circuito quantistico si possono sommare i contributi dei cammini riutilizzando la memoria a ogni passo. Lo spazio richiesto resta polinomiale anche quando il numero dei cammini è esponenziale.':
    'A simulation can sum the contributions of circuit paths while reusing the same memory. The space required remains polynomial even when there are exponentially many paths.',
  // figures/foundations/turing.mjs
  'Per aggiungere 1 al numero binario 1011, la testina percorre il nastro dalla prima cifra fino alla cella vuota che segue l’ultima.':
    'The tape holds the binary number 1011. Starting on its first digit, the head seeks the right end of the number to begin adding 1.',
  'La testina sostituisce {0} con {1} e si ferma nello stato F. Sul nastro si legge 1100, il successore binario di 1011.':
    'The head replaces {0} with {1} and stops in state F. The tape now reads 1100, the binary successor of 1011.',
  'Nella cella {0} la testina sostituisce 1 con 0 e si sposta a sinistra per propagare il riporto. La macchina resta nello stato B.':
    'To propagate the carry, the head replaces 1 with 0 in cell {0} and moves left. The machine stays in state B.',
  'Quando la testina incontra il simbolo · nella prima cella vuota dopo il numero, la macchina passa allo stato B e la testina torna sull’ultima cifra per aggiungere 1.':
    'The symbol · marks the first blank cell after the number. The machine enters state B and the head moves back to the last digit to add 1.',
  'Nello stato A la testina lascia invariata la cifra {0} della cella {1} e avanza di una posizione verso destra.':
    'In state A the head leaves the digit {0} in cell {1} unchanged and moves one place to the right.',
  'Una macchina di Turing con il nastro, la testina e la tabella delle regole':
    'A Turing machine with its tape, its head and the table of the rules',
  'Testina e stato': 'Head and state',
  Nastro: 'Tape',
  Regole: 'Rules',
  // figures/hidden/candidates.mjs
  'Stringhe di tre bit compatibili con le letture successive nel problema di Simon':
    'Three-bit strings consistent with successive measurements in Simon’s problem',
  'Stringhe s ancora possibili': 'Strings s still possible',
  'Per ipotesi s è una stringa di tre bit diversa da 000. Prima delle misure sono quindi ammissibili sette stringhe.':
    'The three-bit string s is nonzero by assumption. Seven strings are therefore possible before the first measurement.',
  'Con la lettura y = {0} l’equazione s · y = 0 modulo due impone che la cifra centrale di s sia zero. Restano le tre stringhe {1}.':
    'For the reading y = {0} the condition s · y = 0 modulo two requires the middle bit of s to be zero. The three remaining strings are {1}.',
  'La seconda lettura y = {0} richiede che s contenga un numero pari di cifre uguali a 1. Fra le tre stringhe rimaste, soltanto {1} soddisfa anche questa condizione.':
    'The second reading y = {0} requires an even number of ones in s. Of the three remaining strings only {1} also satisfies this condition.',
  // figures/hidden/collisions.mjs
  'Valori della funzione di Simon su otto ingressi nel corso di quattro interrogazioni classiche':
    'Values of Simon’s function on eight inputs during four classical queries',
  'A ciascuno dei quattro valori della funzione corrispondono due ingressi. Il procedimento classico cerca una coppia di ingressi distinti che diano la stessa risposta.':
    'Each of the four function values has two inputs. The classical procedure seeks a pair of different inputs that give the same answer.',
  'Con l’interrogazione numero {0} si ottiene f({1}) = {2}.': 'On query {0} the oracle returns f({1}) = {2}.',
  ' Un solo valore non consente ancora di confrontare due ingressi.':
    ' One answer alone gives no pair of inputs to compare.',
  ' Le prime due risposte sono diverse. Si esclude quindi 001, lo XOR dei primi due ingressi.':
    ' The first two answers differ. This rules out 001, the XOR of the first two inputs.',
  ' I tre valori distinti escludono come possibili stringhe s i risultati dello XOR fra due degli ingressi esaminati, ossia 001, 010 e 011.':
    ' The three different answers rule out 001, 010 and 011 as values of s, since each is the XOR of two inputs already examined.',
  ' Anche l’ingresso 000 aveva dato 00. Lo XOR dei due ingressi con la stessa risposta determina la stringa s = 101.':
    ' Input 000 also gave 00. Taking the XOR of the two inputs with the same answer gives the string s = 101.',
  // figures/hidden/oracle.mjs
  'Valutazione della congiunzione logica su ingressi singoli e su una sovrapposizione uniforme di ingressi':
    'Queries to a logical AND oracle on individual inputs and on a superposition',
  Oracolo: 'Oracle',
  'Il primo registro contiene l’ingresso x di due bit e il secondo è inizialmente a zero. L’oracolo lascia invariato x e scrive nel secondo registro la congiunzione logica f(x) delle due cifre.':
    'The first register holds two bits and the second starts at zero. The oracle preserves the input x and writes the logical AND of its two bits, f(x), in the other register.',
  'Alla prima interrogazione classica si ottiene f(01) = 0 perché la prima cifra dell’ingresso è zero.':
    'The first bit of input 01 is zero, so the first classical query gives f(01) = 0.',
  'La seconda interrogazione dà f(11) = 1, poiché 11 è l’unico ingresso in cui entrambe le cifre valgono uno.':
    'The second classical query uses 11, the only input with both bits equal to one, so f(11) = 1.',
  'Interrogando l’oracolo sulla sovrapposizione uniforme dei quattro ingressi si ottengono quattro termini di uguale ampiezza. Soltanto nel termine associato a 11 il secondo registro passa da zero a uno.':
    'A single query on a uniform superposition of the four inputs produces four terms of equal amplitude. The second register is one only in the term for input 11.',
  'Le quattro coppie di valori dei registri sono equiprobabili. In questa prova si legge 100, dove le prime due cifre indicano l’ingresso 10 e l’ultima il valore f(10) = 0.':
    'Measuring both registers selects one of the four equally likely pairs. In this trial the reading 100 corresponds to input 10 and the value f(10) = 0.',
  // figures/hidden/signs.mjs
  'Variazioni delle otto ampiezze del registro d’ingresso nell’algoritmo di Bernstein e Vazirani per s = 101':
    'Changes in the eight input amplitudes in the Bernstein–Vazirani algorithm for s = 101',
  'Ampiezza positiva': 'Positive amplitude',
  'Ampiezza negativa': 'Negative amplitude',
  'Le prime tre porte H preparano una sovrapposizione uniforme delle otto stringhe. Una misura a questo punto del circuito darebbe ciascuna stringa con probabilità 1/8.':
    'The first three H gates prepare a uniform superposition of the eight strings. At this stage each string has probability 1/8.',
  'Per s = 101 il prodotto s · x vale 1 modulo due quando la prima e l’ultima cifra di x sono diverse. L’oracolo cambia il segno delle quattro ampiezze corrispondenti e ne conserva il modulo.':
    'For s = 101 the product s · x is 1 modulo two when the first and last bits of x differ. The oracle reverses the signs of the four corresponding amplitudes without changing their magnitudes.',
  'La porta H sul qubit di sinistra combina le ampiezze delle stringhe che differiscono soltanto nella prima cifra. In ciascuna coppia si annulla l’ampiezza della stringa che comincia per 0.':
    'H on the leftmost qubit combines pairs of amplitudes whose strings differ in the first bit. The four amplitudes for strings beginning with 0 vanish.',
  'La porta H sul qubit centrale annulla le ampiezze delle stringhe che hanno 1 in seconda posizione. Rimangono quindi le sole ampiezze di 100 e 101.':
    'Applying H to the middle qubit also cancels the amplitudes for strings with a 1 in the second position. Only 100 and 101 still contribute.',
  'La porta H sul qubit di destra combina le due ampiezze di segno opposto, annullando quella di 100 e portando a uno quella di 101. La misura restituisce quindi 101 con certezza.':
    'H on the rightmost qubit combines the two opposite amplitudes. The amplitude of 100 vanishes and that of 101 becomes one, so the measurement gives 101 with certainty.',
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
  'Durata della migrazione e periodo di riservatezza dell’ultimo documento a confronto con il tempo disponibile':
    'Migration time and confidentiality period of the last document compared with the time available',
  'Migrazione, y': 'Migration, y',
  'Riservatezza, x': 'Confidentiality, x',
  'Tempo disponibile, z': 'Available time, z',
  Anni: 'Years',
  'A migrazione conclusa, il periodo di riservatezza di {0} anni occupa per intero i {1} anni disponibili. Gli estremi delle due fasce coincidono.':
    'If migration is complete, the {0}-year confidentiality period matches the {1} years available. Both bars end at the same point.',
  'L’ultimo documento deve rimanere riservato per {0} anni a partire dalla fine dei {1} anni di migrazione. Occorrono in tutto sedici anni, uno in più dei {2} disponibili, come indica il tratto rosso.':
    'The last document requires {0} years of confidentiality after {1} years of migration. The red segment shows the extra year needed beyond the {2} years available.',
  'Per mantenere riservato l’ultimo documento per {0} anni dopo i {1} anni di migrazione occorrono sedici anni in tutto. Rispetto ai {2} anni disponibili mancano i {3} anni indicati in rosso.':
    'With {0} years of confidentiality and {1} years of migration, the total exceeds the {2} years available. The red segment shows the {3}-year shortfall.',
  'I {0} anni di riservatezza dell’ultimo documento decorrono dalla fine dei {1} anni di migrazione. Il periodo complessivo occupa undici dei {2} anni disponibili e lascia un margine di quattro anni.':
    'The last document requires {0} years of confidentiality after the {1} years of migration. Of the {2} years available, four remain in reserve.',
  // figures/mathematics/averages.mjs
  'Media progressiva delle misure di Z e fascia di un errore standard intorno al valore atteso':
    'Running mean of Z measurements and a band of one standard error around the expected value',
  'Numero delle misure': 'Number of measurements',
  'Valore atteso': 'Expected value',
  'Errore standard': 'Standard error',
  'La prima misura di Z dà {0}. Il valore atteso, pari a {1}, si ottiene ponderando i due soli esiti possibili, +1 e −1, con le rispettive probabilità.':
    'The first result is {0}. A measurement of Z gives either +1 or −1, while the expectation {1} is their probability-weighted average.',
  'Su {0} misure la media osservata vale {1}. Le due curve delimitano una fascia simmetrica attorno al valore atteso, con una semiampiezza pari a un errore standard, qui circa {2}.':
    'Over {0} measurements the sample mean is {1}. The curves on either side of the expectation lie one standard error away, here about {2}.',
  'Dopo {0} prove la media osservata vale {1} e cade fuori dalla fascia perché la sua distanza dal valore atteso supera un errore standard, qui pari a {2}.':
    'After {0} trials the mean is {1}. Its distance from the expectation exceeds one standard error of {2}. The sample mean can therefore fall outside the band between the two curves.',
  'Con {0} misure la media, pari a {1}, rientra nella fascia. L’errore standard è sceso a circa {2} e varia in proporzione inversa alla radice quadrata del numero di prove.':
    'Over {0} measurements the mean is {1}, back inside the band. The standard error is about {2} and decreases as the inverse square root of the number of trials.',
  'Dopo {0} misure la media è {1}. Rispetto al campione di cento misure l’errore standard si è ridotto a un decimo, ossia a {2}, poiché il numero di prove è aumentato di un fattore cento.':
    'After {0} measurements the mean is {1}. The standard error has fallen to {2}, one tenth of its value for a sample of one hundred.',
  // figures/mathematics/magnets.mjs
  'Selezione dei fasci in misure successive delle componenti dello spin lungo z e lungo x':
    'Beam selection in successive measurements of the z and x spin components',
  Fascio: 'Beam',
  'Il primo magnete separa gli atomi secondo la componente dello spin lungo z. Dei due fasci di uguale intensità si lascia proseguire soltanto quello superiore.':
    'The first magnet separates the atoms by their z spin component. Only the upper of the two equally intense beams continues.',
  'Quando anche il secondo magnete è orientato lungo z, tutti gli atomi del fascio selezionato vengono deviati verso l’alto. La misura ripetuta nella stessa base conferma quindi il primo esito.':
    'A second magnet along z deflects every selected atom upwards. Repeating the measurement in the same basis confirms the first outcome.',
  'Orientando il secondo magnete lungo x si ottengono due fasci di uguale intensità perché nella base di x lo stato selezionato lungo z ha due ampiezze di uguale modulo.':
    'A second magnet along x produces two equally intense beams. The state selected along z has amplitudes of equal magnitude in the x basis.',
  'Al terzo magnete si invia soltanto il fascio superiore ottenuto nella misura lungo x. Una nuova misura lungo z dà ora i due esiti con uguale probabilità.':
    'Only the upper beam from the x measurement reaches the third magnet. For atoms prepared this way the two outcomes of the new z measurement are equally likely.',
  // figures/mathematics/product.mjs
  ' Le ampiezze in uscita sono {0} e {1}.': ' The output amplitudes are {0} and {1}.',
  'Prodotto della matrice di Hadamard per i vettori di quattro stati di ingresso':
    'Multiplication of the Hadamard matrix by four input state vectors',
  'Matrice H': 'Matrix H',
  'Ampiezze in ingresso': 'Input amplitudes',
  'Ampiezze in uscita': 'Output amplitudes',
  'Per l’ingresso |0⟩ contribuisce soltanto la prima colonna di H, che rappresenta lo stato |+⟩.':
    'For input |0⟩ only the first column of H contributes. It represents the state |+⟩.',
  'Per l’ingresso |1⟩ si ottiene la seconda colonna di H, che rappresenta lo stato |−⟩ e ha la seconda componente negativa.':
    'Input |1⟩ gives the second column of H. The negative sign of its second component identifies the state |−⟩.',
  'Per l’ingresso |+⟩ le due colonne di H hanno lo stesso peso. Nella prima riga i contributi si sommano e nella seconda si annullano, per cui si ottiene |0⟩.':
    'For input |+⟩ the two columns have equal weights. The contributions add in the first row and cancel in the second, giving |0⟩.',
  'Per l’ingresso |−⟩ i coefficienti delle due colonne hanno segno opposto. I contributi si annullano nella prima riga e si sommano nella seconda, producendo lo stato |1⟩.':
    'For input |−⟩ the second column changes sign. The contributions cancel in the first row and add in the second, giving |1⟩.',
  // figures/mathematics/squares.mjs
  'Probabilità di misura come aree dei quadrati costruiti sulle componenti reali del vettore di stato':
    'Measurement probabilities as areas of squares on the real components of the state vector',
  'Nello stato |0⟩ il vettore è diretto lungo il primo asse. Il quadrato costruito sulla prima componente ha area {0} e la proiezione sul secondo asse è nulla.':
    'In state |0⟩ the vector lies on the first axis. The square on that axis has area {0} and the projection onto the other axis is zero.',
  'A 45° le due proiezioni hanno la stessa lunghezza, 1/√2, per cui i due quadrati hanno uguale area e ciascun esito ha probabilità {0}.':
    'At 45° both projections have length 1/√2. The squares have equal areas, so each outcome has probability {0}.',
  'Le ampiezze {0} e {1} sono le proiezioni del vettore sui due assi. Le aree dei quadrati corrispondenti danno le probabilità di leggere 0 e 1, rispettivamente {2} e {3}.':
    'The amplitudes {0} and {1} are the projections onto the two axes. The areas of the corresponding squares give probabilities {2} and {3} of reading 0 and 1 respectively.',
  'Con il vettore diretto lungo il secondo asse si annulla l’area del primo quadrato e la probabilità di leggere 1 sale a {0}.':
    'When the vector lies on the second axis the first square disappears. The probability of reading 1 is now {0}.',
  'A 30° i due quadrati hanno area {0} e {1} rispettivamente. Per il teorema di Pitagora la somma delle aree vale uno per qualunque inclinazione del vettore di stato, poiché la sua lunghezza è unitaria.':
    'At 30° the squares have areas {0} and {1}. By the Pythagorean theorem their sum equals the squared length of the state vector, which is always one.',
  // figures/mathematics/tensor.mjs
  'Matrici delle ampiezze di tre stati prodotto e di uno stato di Bell':
    'Amplitude matrices of three product states and a Bell state',
  'Ampiezze di a': 'Amplitudes of a',
  'Ampiezze di b': 'Amplitudes of b',
  'Stato entangled': 'Entangled state',
  'Poiché il secondo qubit è in |+⟩ e ha due ampiezze uguali, le colonne della matrice coincidono. Le quattro ampiezze, lette per righe e arrotondate ai centesimi, sono {0}.':
    'The second qubit is in |+⟩ with equal amplitudes. Both columns are identical. In row order the rounded entries are {0}.',
  'Se entrambi i qubit sono in |+⟩, le quattro ampiezze sono uguali al prodotto (1/√2)². I valori della matrice, in ordine di riga, sono {0}.':
    'Both qubits are in |+⟩. Each amplitude equals (1/√2)², giving the matrix entries {0}.',
  'I vettori ({0}) e ({1}) rappresentano gli stati dei singoli qubit. Ogni casella contiene il prodotto delle componenti indicate ai margini della riga e della colonna. Leggendo per righe si ottengono le ampiezze {2}.':
    'The vectors ({0}) and ({1}) describe the two qubits. Multiplying each row component by each column component gives the amplitudes {2} in row order.',
  'Per lo stato di Bell le ampiezze arrotondate ai centesimi sono {0}. Con le ampiezze esatte il determinante vale 1/2, mentre per uno stato prodotto sarebbe nullo. I due qubit sono quindi entangled.':
    'The Bell state has amplitudes {0}. Its matrix has determinant 1/2, whereas any product state has zero determinant. The two qubits are therefore entangled.',
  // figures/mechanics/barrier.mjs
  'Densità di probabilità di un elettrone di energia 1 eV al variare dell’altezza di un gradino di potenziale':
    'Probability density of a 1 eV electron for four potential step heights',
  'Posizione, in nanometri': 'Position, in nanometres',
  Densità: 'Density',
  Potenziale: 'Potential',
  'La linea tratteggiata indica l’energia dell’elettrone, che rimane pari a 1 eV in tutta la sequenza. In assenza del gradino l’onda si propaga senza riflessione e la densità di probabilità è uniforme.':
    'With no step the wave travels without reflection and the probability density is uniform. The dashed line marks the electron energy of 1 eV.',
  'Per un gradino di 0,5 eV la probabilità di riflessione è circa il {0}. Le oscillazioni della densità a sinistra dell’origine sono dovute all’interferenza fra l’onda incidente e quella riflessa.':
    'For a 0.5 eV step the reflection probability is about {0}. Interference between the incident and reflected waves produces the density oscillations to the left of the origin.',
  'Quando l’altezza del gradino passa a 0,9 eV, la probabilità di riflessione sale a circa il {0} e si accentuano le oscillazioni della densità a sinistra dell’origine.':
    'Raising the step to 0.9 eV increases the reflection probability to about {0}. The difference between the density maxima and minima on the left grows.',
  'A 1,25 eV il gradino supera l’energia dell’elettrone e la riflessione è totale. A sinistra si formano nodi equidistanti, mentre a destra la densità decresce esponenzialmente, dimezzandosi ogni {0} nm circa.':
    'A 1.25 eV step gives total reflection. Equally spaced nodes form on the left, while on the right the density decays exponentially, halving roughly every {0} nm.',
  'Riflessione e trasmissione di un pacchetto elettronico attraverso una barriera di potenziale':
    'Reflection and transmission of an electron wave packet at a potential barrier',
  Barriera: 'Barrier',
  'Il pacchetto incidente ha larghezza iniziale di 1,5 nm. L’energia media dell’elettrone è prossima a 0,5 eV, circa la metà dell’altezza della barriera verso cui si muove.':
    'A packet of initial width 1.5 nm moves towards the 1 eV barrier. The mean electron energy is close to 0.5 eV.',
  'Dopo {0} femtosecondi la parte anteriore del pacchetto raggiunge la barriera e a sinistra si formano le prime frange d’interferenza fra l’onda incidente e quella riflessa.':
    'At {0} femtoseconds the leading edge of the packet has reached the barrier. Interference between the reflected and incident waves produces the first fringes on the left.',
  'A {0} femtosecondi si distingue a destra della barriera il pacchetto trasmesso. A sinistra la distanza fra due massimi consecutivi è circa la metà della lunghezza d’onda incidente.':
    'At {0} femtoseconds the fringe spacing on the left is about half the incident wavelength. The transmitted packet is visible on the right.',
  'Dopo {0} femtosecondi i pacchetti riflesso e trasmesso sono ormai separati. L’area sotto il profilo di destra dà la probabilità di trovare l’elettrone oltre la barriera, pari a circa il {1}.':
    'After {0} femtoseconds the two packets have separated. The area under the right-hand profile gives the probability of finding the electron beyond the barrier, about {1}.',
  'Corrente di tunnel in funzione della distanza dalla superficie e scansione di una fila di atomi a corrente costante':
    'Tunnelling current as a function of tip distance and a constant-current scan along a row of atoms',
  Corrente: 'Current',
  'Per confrontare le correnti alle tre distanze si assume come riferimento il valore misurato con la punta a {0} nm dalla superficie.':
    'The tunnelling current with the tip {0} nm from the surface serves as the reference for comparing the three distances.',
  'Quando la punta dista {0} nm dalla superficie, la corrente è circa {1} volte quella di riferimento.':
    'At a distance of {0} nm from the surface the current is about {1} times the reference value.',
  'A {0} nm la corrente raggiunge circa {1} volte il valore iniziale. Il contributo degli atomi vicini attenua leggermente la variazione prevista per un atomo isolato.':
    'At {0} nm the current is about {1} times its initial value. Contributions from neighbouring atoms slightly reduce the change predicted for an isolated atom.',
  'Durante la scansione il regolatore mantiene costante la corrente variando la quota della punta. Il profilo così tracciato si innalza di circa {0} nm in corrispondenza dell’atomo in rilievo.':
    'During the scan the controller adjusts the tip height to maintain a constant current. Above the raised atom the tip rises by about {0} nm.',
  // figures/mechanics/box.mjs
  'Frequenze dei primi quattro modi di una corda e livelli energetici di una particella in una buca a pareti impenetrabili':
    'Frequencies of the first four string modes and energy levels of a particle in an infinite well',
  Corda: 'String',
  Particella: 'Particle',
  'Le colonne verdi crescono a intervalli regolari perché le frequenze dei primi quattro modi della corda sono multipli interi della frequenza fondamentale.':
    'The first four string frequencies are integer multiples of the fundamental. Successive green columns therefore increase in height by a constant amount.',
  'Nella buca le stesse forme d’onda corrispondono a energie proporzionali al quadrato dell’indice del modo. L’altezza della quarta colonna blu è quindi sedici volte quella della prima.':
    'In the well the same wave shapes have energies proportional to the square of the mode number. The fourth blue column is sixteen times as high as the first.',
  'Terzo modo di una buca a pareti impenetrabili su griglie con 3, 7 e 15 punti interni':
    'Third mode of an infinite well on grids with 3, 7 and 15 interior points',
  'Con tre soli punti interni la spezzata blu si discosta sensibilmente dalle tre semionde della sinusoide. L’energia calcolata è il {0} del valore esatto.':
    'With three interior points the blue polygonal line gives a coarse approximation to the three half-waves. The computed energy is {0} of the exact value.',
  'Portando a sette il numero dei punti interni si ottiene l’{0} dell’energia esatta. La matrice delle differenze seconde coincide con quella che nella lezione A.7 descrive l’accoppiamento fra le perline.':
    'With seven interior points the energy rises to {0} of the exact value. The second-difference matrix also describes the coupling between the beads in A.7.',
  'Con quindici punti interni la spezzata segue più da vicino il profilo della sinusoide e l’energia calcolata raggiunge il {0} del valore esatto.':
    'With fifteen interior points the line closely follows the sinusoid and the computed energy reaches {0} of the exact value.',
  'Densità di probabilità e posizione media nella sovrapposizione dei due livelli più bassi di una buca':
    'Probability density and mean position for a superposition of the two lowest levels in a well',
  'Posizione nella buca': 'Position in the well',
  'Densità di probabilità': 'Probability density',
  'Posizione media': 'Mean position',
  'La sovrapposizione delle due componenti dà interferenza costruttiva a sinistra e distruttiva a destra. La posizione media dista dalla parete sinistra circa {0} volte la larghezza della buca.':
    'The two components interfere constructively on the left and destructively on the right. The mean position lies about {0} times the well width from the left wall.',
  'Dopo un quarto di periodo il termine d’interferenza si annulla e la densità si riduce alla media delle densità dei due stati stazionari. Per simmetria la posizione media coincide allora con il centro della buca.':
    'After a quarter period the interference term vanishes. The density is the average of the two stationary-state densities and the mean position lies at the centre.',
  'Dopo mezzo periodo il termine d’interferenza ha cambiato segno e la densità è maggiore nella metà destra. La distanza della posizione media dalla parete sinistra è ora circa {0} volte la larghezza della buca.':
    'After half a period the interference term has reversed sign. The mean position is now in the right half, about {0} times the well width from the left wall.',
  'Nel corso di un periodo la fase relativa fra le due componenti varia di 2π, per cui la densità e la posizione media tornano ai valori iniziali.':
    'After one period the relative phase between the two components has changed by a full turn. The density and mean position return to their initial values.',
  // figures/mechanics/oscillator.mjs
  'Potenziale armonico, primi quattro livelli di energia e relative autofunzioni':
    'Harmonic potential, first four energy levels and corresponding eigenfunctions',
  'La funzione d’onda dello stato fondamentale, di energia ħω/2, è una gaussiana priva di nodi e centrata nel minimo del potenziale.':
    'The ground state has energy ħω/2. Its wave function is a Gaussian centred at the potential minimum and has no nodes.',
  'L’operatore di creazione trasforma lo stato fondamentale nel primo stato eccitato, di energia 3ħω/2, la cui funzione d’onda ha un nodo al centro.':
    'The creation operator takes the ground state to the first excited state of energy 3ħω/2. Its wave function vanishes at the centre.',
  'Nel secondo stato eccitato, di energia 5ħω/2, la funzione d’onda presenta due nodi simmetrici rispetto al centro.':
    'The second excited state has energy 5ħω/2. Its wave function has two nodes placed symmetrically about the centre.',
  'Al livello n = 3 si contano tre nodi. Per tutti e quattro i livelli la funzione d’onda si estende oltre i punti di inversione del moto classico, segnati dagli estremi dei segmenti tratteggiati.':
    'At n = 3 there are three nodes. For all four levels the wave function extends beyond the classical turning points marked by the ends of the dashed segments.',
  'Confronto fra le larghezze di uno stato coerente e di un pacchetto gaussiano inizialmente compresso':
    'Widths of a coherent state and an initially squeezed Gaussian packet',
  'Stato coerente': 'Coherent state',
  'Stato compresso': 'Squeezed state',
  'I due pacchetti hanno inizialmente lo stesso centro e velocità media nulla. Il pacchetto color ambra è largo la metà di quello blu, che rappresenta lo stato coerente.':
    'The two packet centres start at rest at the same position. The initial width of the amber packet is half that of the coherent state in blue.',
  'Dopo un quarto di periodo i due centri attraversano insieme la posizione di equilibrio. Lo stato coerente conserva la propria larghezza, mentre quella del pacchetto color ambra è {0} volte la larghezza iniziale.':
    'After a quarter period both centres cross equilibrium. The coherent state keeps its width, while the other packet is {0} times as wide as it was initially.',
  'Dopo mezzo periodo i due centri raggiungono il punto di inversione opposto. Il pacchetto color ambra ha già riacquistato la larghezza iniziale, che si ripresenta due volte per periodo.':
    'After half a period both centres reach the opposite turning point. The amber packet has already regained its initial width, which recurs twice per period.',
  'Al termine del periodo le due densità riprendono il profilo iniziale. Poiché i livelli di energia sono equidistanti, dopo un periodo si ritrovano le fasi relative iniziali per qualunque sovrapposizione di autostati.':
    'After a full period both densities recover their original profiles. Equally spaced levels ensure that all relative phases return to their initial values for any packet.',
  'Popolazioni dei livelli durante un impulso risonante in un oscillatore armonico e in un sistema a due livelli':
    'Level populations during a resonant pulse in a harmonic oscillator and a two-level system',
  'Livelli equidistanti': 'Equidistant levels',
  'Due livelli': 'Two levels',
  'Le colonne indicano le probabilità di occupazione dei singoli livelli. In entrambi i sistemi, preparati nello stato fondamentale, tutta la probabilità è inizialmente concentrata sul livello 0.':
    'Both systems start in the ground state. The height of each column gives the probability of occupying the corresponding level.',
  'Con un impulso di area π/2 i due livelli del sistema a destra sono equiprobabili. Nell’oscillatore, a sinistra, la probabilità di occupare il livello 2 è già circa il {0}.':
    'A pulse of area π/2 gives equal populations to the two levels on the right. In the harmonic oscillator the probability of level 2 is already about {0}.',
  'Con un impulso di area π il sistema a destra raggiunge con certezza il livello 1. Nell’oscillatore lo stesso livello ha una probabilità di occupazione di circa il {0}, poiché l’impulso eccita più transizioni.':
    'A pulse of area π transfers the system on the right to level 1 with certainty. In the oscillator the probability of level 1 is about {0} because the pulse drives several transitions.',
  'Quando l’area dell’impulso raggiunge 2π, il sistema a destra torna al livello 0. Nell’oscillatore la probabilità di occupare uno dei livelli superiori al 7, esclusi dal grafico, è circa il {0}.':
    'At a pulse area of 2π the system on the right returns to level 0. In the oscillator about {0} of the probability lies in levels above 7, outside the chart.',
  // figures/mechanics/packets.mjs
  'Dispersione di due pacchetti gaussiani liberi con uguale velocità media e diverse larghezze iniziali':
    'Spreading of two free Gaussian packets with equal mean velocities and different initial widths',
  'Stretto all’inizio': 'Narrow at first',
  'Largo all’inizio': 'Wide at first',
  'I due pacchetti hanno la stessa velocità media e si distinguono per la dispersione iniziale delle posizioni. Nelle unità in cui ħ e la massa valgono uno, i rispettivi scarti quadratici medi sono {0} e {1}.':
    'The packet centres move at the same speed. In units where ħ and the mass are one, the initial standard deviations of position are {0} and {1}.',
  'Il pacchetto inizialmente più stretto si allarga più rapidamente dell’altro per la maggiore dispersione delle velocità. Al tempo 3 la sua larghezza è circa {0} e quella dell’altro è ancora prossima a {1}.':
    'The initially narrower packet has a greater spread of velocities. At time 3 its width is already about {0}, while the other width is still close to {1}.',
  'Al tempo 6 i due pacchetti hanno la stessa larghezza, circa {0}. Poiché hanno anche lo stesso centro, le densità gaussiane coincidono in ogni punto.':
    'At time 6 both widths are about {0}. Since the centres also coincide, the two Gaussian densities overlap exactly.',
  'Al tempo 12 la larghezza del pacchetto inizialmente più stretto è circa {0} e supera quella dell’altro, pari a circa {1}. I centri dei due pacchetti continuano a coincidere.':
    'At time 12 the initially narrower packet has a width of about {0}, greater than the other packet’s width of about {1}. The centres still coincide.',
  'Evoluzione dell’ellisse di un pacchetto gaussiano libero nel piano delle fasi':
    'Evolution of the phase space ellipse of a free Gaussian packet',
  'Quantità di moto': 'Momentum',
  'Gli assi dell’ellisse iniziale sono paralleli agli assi delle coordinate perché posizione e quantità di moto sono incorrelate. L’area dell’ellisse è circa {0} ħ.':
    'The initial ellipse is aligned with the coordinate axes because position and momentum are uncorrelated. Its area is about {0} ħ.',
  'A parità di tempo trascorso, lo spostamento cresce con la quantità di moto. L’ellisse si inclina e si allarga lungo l’asse delle posizioni, mentre la dispersione delle quantità di moto rimane costante.':
    'Larger momenta give larger displacements. The ellipse tilts and the spread of positions grows while the momentum spread stays constant.',
  'L’ellisse allungata racchiude ancora un’area di circa {0} ħ. La sua inclinazione indica una correlazione positiva fra posizione e quantità di moto.':
    'The elongated ellipse still encloses an area of about {0} ħ. Its tilt indicates a positive correlation between position and momentum.',
  'Profilo dell’intensità relativa della luce diffratta per tre larghezze della fenditura':
    'Relative diffraction intensity for three slit widths',
  Fenditura: 'Slit',
  'sin θ': 'sin θ',
  'Se la fenditura è larga otto lunghezze d’onda, i primi due minimi si trovano a circa {0}° dall’asse, uno per lato. La loro distanza angolare misura la larghezza del massimo centrale.':
    'For a slit eight wavelengths wide the first minimum lies about {0}° from the axis. The two symmetric minima bound the central peak.',
  'Con una fenditura larga quattro lunghezze d’onda, il massimo centrale si estende su ciascun lato dell’asse fino al primo minimo, a circa {0}°.':
    'With the slit narrowed to four wavelengths, the first minimum moves to about {0}° from the axis on each side of the central peak.',
  'Con una fenditura larga due lunghezze d’onda il primo minimo dista {0}° dall’asse. Al restringersi della fenditura aumenta dunque la dispersione delle direzioni di propagazione.':
    'For a slit two wavelengths wide the first minimum lies at {0}°. Tighter transverse localisation corresponds to a broader distribution of propagation directions.',
  // figures/mechanics/phase.mjs
  'Moto in un potenziale a due minimi e tre orbite nel piano delle fasi':
    'Motion in a potential with two minima and three orbits in the phase plane',
  'Energia potenziale': 'Potential energy',
  'La sfera rappresenta la particella che oscilla attorno al minimo di destra. Le coordinate del cubo nel piano delle fasi ne indicano in ogni istante la posizione e la quantità di moto.':
    'The sphere follows the particle as it oscillates about the right minimum. The coordinates of the cube in the phase plane give its position and momentum.',
  'Alla stessa energia è possibile anche un’oscillazione attorno al minimo di sinistra. Poiché l’energia è inferiore al massimo del potenziale fra le due buche, le due orbite sono separate da una regione classicamente inaccessibile.':
    'At the same energy, below the top of the barrier, the particle can also oscillate about the left minimum. A classically forbidden region separates the two orbits.',
  'Quando l’energia supera il massimo del potenziale fra le due buche, la particella passa dall’una all’altra rallentando presso l’origine. L’orbita racchiude ora entrambi i punti di equilibrio stabile.':
    'Above the barrier a single orbit encloses both minima. The particle slows near the origin as it crosses from one well to the other.',
  'Orbite circolari di due oscillatori armonici di uguale frequenza e diversa ampiezza':
    'Circular orbits of two harmonic oscillators with the same frequency and different amplitudes',
  'I due oscillatori partono da fermi a distanze diverse dalla posizione di equilibrio. Nelle coordinate scelte l’energia di ciascuno è proporzionale al quadrato del raggio della sua orbita.':
    'The oscillators start at rest at different distances from equilibrium. In these coordinates the energy of each is proportional to the squared radius of its orbit.',
  'In un ottavo di periodo i due vettori ruotano di 45° in senso orario e le loro proiezioni sull’asse orizzontale indicano di quanto ciascun oscillatore si discosta dall’equilibrio.':
    'In one eighth of a period both vectors turn 45° clockwise. Their projections onto the horizontal axis give the displacements from equilibrium.',
  'Dopo un quarto di periodo entrambi gli oscillatori attraversano la posizione di equilibrio. I vettori giacciono sull’asse della quantità di moto, che in quell’istante è massima in modulo.':
    'After a quarter period both oscillators pass through equilibrium. The vectors lie on the vertical axis because the displacement is zero and the magnitude of the momentum is greatest.',
  'Il periodo dell’oscillatore armonico è indipendente dall’ampiezza. I due vettori completano quindi un giro nello stesso tempo e, nelle coordinate scelte, l’intero piano delle fasi ruota rigidamente.':
    'Both vectors complete a turn in the same time. The period of a harmonic oscillator is independent of amplitude, so the entire phase plane rotates rigidly.',
  'Deformazione di una regione del piano delle fasi del pendolo a parità di area':
    'Area-preserving deformation of a region in the phase plane of a pendulum',
  Angolo: 'Angle',
  'Momento coniugato': 'Conjugate momentum',
  'Ogni punto dell’ellisse rappresenta uno stato iniziale del pendolo, individuato dall’angolo e dal momento coniugato. L’area racchiusa dal contorno è {0}.':
    'Each point in the ellipse represents an initial pendulum state specified by the angle and its conjugate momentum. The enclosed area is {0}.',
  'Il periodo cresce con l’ampiezza delle oscillazioni, per cui l’ellisse comincia ad allungarsi pur conservando un’area pari a {0}.':
    'Larger oscillations have longer periods, so the region begins to stretch while retaining an area of {0}.',
  'Sul bordo interno, dove le oscillazioni hanno ampiezza minore, i punti avanzano più rapidamente che sul bordo esterno. L’area racchiusa dal contorno rimane pari a {0}.':
    'Points on the inner boundary represent smaller oscillations and advance ahead of those on the outer boundary. The enclosed area is still {0}.',
  'L’ellisse iniziale si è deformata in una fascia ricurva di area ancora pari a {0}, come prevede il teorema di Liouville.':
    'The initial ellipse has stretched into a curved strip. Its area remains {0}, as predicted by Liouville’s theorem.',
  // figures/mechanics/postulates.mjs
  'Proiezione del vettore di stato sui due autospazi di un’osservabile, un piano e la retta a esso perpendicolare':
    'Projection of the state vector onto the two eigenspaces of an observable, a plane and its normal line',
  'Secondo autovalore': 'Second eigenvalue',
  'Primo autovalore': 'First eigenvalue',
  'Al primo autovalore è associato il piano orizzontale, al secondo la retta verticale. Nella base della figura il vettore di stato ha componenti 0,64, −0,48 e 0,60.':
    'The state vector has components 0.64, −0.48 and 0.60. The whole plane corresponds to the first eigenvalue of the observable and the vertical line to the second.',
  'Sommando i quadrati delle prime due componenti si ottiene la probabilità del primo esito, pari a {0}. Nella misura di Lüders la proiezione sul piano e la successiva normalizzazione conservano il rapporto fra le due componenti.':
    'The first outcome has probability {0}, the sum of the squares of the first two components. Normalising the Lüders projection onto the plane preserves the ratio of these components.',
  'Al secondo esito corrisponde la probabilità {0}, pari al quadrato della terza componente. La proiezione sulla retta verticale, una volta normalizzata, dà il versore di quella retta.':
    'The square of the third component gives the probability of the second outcome, {0}. In this case the state vector after the measurement is the vertical unit vector.',
  'Una misura più fine distingue anche due direzioni ortogonali nel piano. La proiezione sull’asse indicato elimina la componente lungo l’altro asse, che la misura di Lüders conservava.':
    'A finer measurement also distinguishes two orthogonal directions in the plane. The outcome shown retains only one of the two components preserved together by the coarser measurement.',
  'Probabilità di tre esiti al ruotare di una base ortonormale rispetto a un vettore di stato fisso':
    'Probabilities of three outcomes as an orthonormal basis rotates relative to a fixed state vector',
  'Le barre indicano i quadrati delle lunghezze delle proiezioni del vettore di stato sui tre assi. Le probabilità così ottenute valgono, ai centesimi, {0}, {1} e {2}.':
    'The bars show the squared projections of the state vector onto the three axes. The outcome probabilities rounded to two decimal places are {0}, {1} and {2}.',
  'Dopo la rotazione le barre indicano {0}, {1} e {2}. Poiché il primo asse è quasi perpendicolare al vettore di stato, la probabilità del primo esito è circa 0,0025 e si arrotonda a zero.':
    'After the basis rotates the readings are {0}, {1} and {2}. The first axis is nearly perpendicular to the state vector and the corresponding probability, about 0.0025, rounds to zero.',
  'Nella terza base si ottengono le probabilità {0}, {1} e {2}. Se due assi ruotano attorno al terzo, la proiezione su quest’ultimo resta invariata e con essa la probabilità corrispondente.':
    'In the third basis the probabilities are {0}, {1} and {2}. Holding one axis fixed while rotating the other two leaves the projection onto the fixed axis unchanged.',
  'La quarta terna dà {0}, {1} e {2}. Per il teorema di Gleason, se la probabilità di ciascun asse è indipendente dalla terna e la somma vale uno per ogni terna, le probabilità seguono la regola di Born.':
    'The fourth frame gives {0}, {1} and {2}. By Gleason’s theorem, probabilities that are independent of the frame containing each axis and sum to one in every frame obey the Born rule.',
  'Effetto Zenone in un sistema a due livelli e probabilità di ottenere solo zeri con una, due, quattro e sedici misure':
    'Quantum Zeno effect in a two-level system. Probability of obtaining only zeros with one, two, four and sixteen measurements',
  'Tempo in unità di T': 'Time in units of T',
  'In assenza di misure intermedie l’impulso trasferisce il sistema da |0⟩ a |1⟩ nel tempo T, per cui la probabilità di leggere zero all’istante T è nulla.':
    'With no intermediate measurements the pulse takes the system from |0⟩ to |1⟩ in time T. The probability of reading zero at T is therefore zero.',
  'A metà dell’impulso si ottiene zero con probabilità 1/2. Se si è ottenuto zero, la probabilità di leggerlo di nuovo alla fine è 1/2, per cui la sequenza 00 ha probabilità 1/4, ossia il {0}.':
    'Halfway through the pulse the probability of zero is 1/2. Given this outcome, the probability of another zero at the end is 1/2, so the probability of the sequence 00 is {0}.',
  'Con quattro misure a intervalli uguali la probabilità di ottenere sempre zero sale a circa il {0}. Dopo ciascuno zero il sistema riparte da |0⟩ e la probabilità di transizione cresce inizialmente come il quadrato del tempo.':
    'With four equally spaced measurements the probability of four zeros rises to {0}. After each zero the transition probability initially grows as the square of the elapsed time.',
  'Con sedici misure la probabilità di ottenere sempre zero è circa l’{0}. Quella di leggere zero all’ultima misura è maggiore, circa l’86,7%, perché comprende anche i ritorni a |0⟩ dopo un esito 1.':
    'With sixteen measurements the probability of obtaining only zeros is about {0}. Counting all sequences ending in zero also includes returns to |0⟩ and raises the probability to about 86.7%.',
  // figures/mechanics/rays.mjs
  'Confronto fra i tempi di percorrenza di tre raggi luminosi dall’aria all’acqua':
    'Travel times for three light paths from air into water',
  'Sorgente, nell’aria': 'Source, in the air',
  'Osservatore, nell’acqua': 'Observer, in the water',
  'Se la luce entra in acqua a 0,20 m dalla verticale della sorgente, gran parte del tragitto si svolge in acqua e il tempo di percorrenza è di {0} nanosecondi.':
    'The first path crosses the surface 0.20 m from the vertical through the source. Much of the path lies in water and the travel time is {0} nanoseconds.',
  'Il percorso più breve è il segmento che unisce la sorgente all’osservatore e attraversa la superficie a 0,75 m dalla verticale della sorgente. Il tempo di percorrenza scende a {0} nanosecondi.':
    'The straight segment joining source and observer crosses the surface 0.75 m from the vertical. It has the shortest length and takes {0} nanoseconds.',
  'Il tempo di percorrenza è minimo, {0} nanosecondi, quando il raggio entra in acqua a {1} m dalla verticale della sorgente. Il tempo risparmiato in acqua supera quello richiesto dal tratto aggiuntivo in aria.':
    'The minimum travel time of {0} nanoseconds occurs for a crossing {1} m from the vertical through the source. More of the path lies in air, where light travels faster.',
  'Inclinazione e distanza dei fronti d’onda al passaggio dall’aria all’acqua':
    'Angle and spacing of wavefronts as a wave passes from air into water',
  'Fronti nell’aria': 'Fronts in the air',
  'Fronti nell’acqua': 'Fronts in the water',
  'Nell’aria i fronti d’onda formano un angolo di 45° con la superficie dell’acqua. La direzione di propagazione è perpendicolare ai fronti.':
    'In air the wavefronts make an angle of 45° with the water surface. The propagation direction is perpendicular to the fronts.',
  'In acqua la velocità di propagazione e la distanza fra i fronti si riducono a tre quarti dei valori in aria. Per raccordarsi lungo la superficie, i fronti in acqua formano con essa un angolo di circa {0}°.':
    'In water the speed falls to three quarters of its value in air. The wavefront spacing decreases in the same proportion and the angle falls to about {0}° so the fronts meet at the surface.',
  'Le perpendicolari ai fronti individuano il raggio incidente e quello rifratto. Il raggio rifratto forma con la normale alla superficie un angolo minore di quello d’incidenza, in accordo con la legge di Snell.':
    'The normals to the wavefronts give the incident and refracted rays. The ray in water bends towards the surface normal in accordance with Snell’s law.',
  'Somma vettoriale delle ampiezze associate a 121 percorsi fra la sorgente e l’osservatore':
    'Vector sum of the amplitudes for 121 paths from the source to the observer',
  'Percorsi lontani': 'Distant paths',
  'Percorsi vicini al minimo': 'Paths close to the minimum',
  'Lontano dal minimo del tempo di percorrenza, la fase varia rapidamente fra percorsi consecutivi. I vettori disposti in successione formano una spirale e la loro somma ha modulo piccolo.':
    'Far from the path of least time the phase varies rapidly from one path to the next. The vectors placed head to tail form a spiral with a small resultant.',
  'Per i {0} percorsi evidenziati in ambra la fase differisce da quella del percorso di tempo minimo per meno di mezzo giro. La somma dei corrispondenti vettori unitari ha modulo circa {1}.':
    'For the {0} paths in amber the phase differs by less than half a turn from that of the fastest path. The sum of their unit vectors has magnitude about {1}.',
  'Con i contributi rimanenti si forma una seconda spirale. La somma dei {0} vettori ha modulo circa {1}, inferiore a quello della somma parziale rappresentata in ambra.':
    'The remaining contributions form a second spiral. The sum of all {0} vectors has magnitude about {1}, less than the magnitude of the amber contribution alone.',
  'Tempi minimi di arrivo su una griglia con due velocità di propagazione':
    'Minimum arrival times on a grid with two propagation speeds',
  Partenza: 'Start',
  Arrivo: 'Arrival',
  'Su ciascuna casella raggiunta entro {0} unità di tempo si innalza una colonna la cui altezza indica il tempo minimo per arrivarvi dalla partenza.':
    'Coloured columns mark cells reached within {0} time units. Their heights increase with travel time from the starting cell.',
  'Nella regione di destra la velocità è un terzo di quella nella regione di sinistra. Per percorrere la stessa distanza fra due caselle occorre quindi il triplo del tempo.':
    'On the right the speed falls to one third. Covering the same distance between cells takes three times as long.',
  'Dopo circa {0} unità di tempo si raggiunge l’ultima casella. Le altezze delle colonne permettono ora di confrontare i tempi minimi di arrivo su tutta la griglia.':
    'The front reaches the last cell after about {0} time units. Each column records the shortest travel time to the cell at its base.',
  'Seguendo a ritroso il tragitto più rapido a partire dall’arrivo, si osserva che nel tratto a velocità minore la direzione del moto è più vicina alla normale al confine fra le due regioni.':
    'Tracing the quickest path backwards from the destination recovers its successive steps. In the slower region the path runs closer to the normal to the boundary.',
  // figures/mechanics/schroedinger.mjs
  'Parte reale e parte immaginaria della funzione d’onda lungo l’asse della posizione e corrispondente densità di probabilità':
    'Real and imaginary parts of the wave function along the position axis and the corresponding probability density',
  'Funzione d’onda': 'Wave function',
  'Per un’onda piana la fase varia linearmente con la posizione e il modulo rimane costante. L’elica ha quindi raggio costante e il quadrato del raggio dà la densità di probabilità.':
    'For a plane wave the phase varies linearly with position. The curve forms a helix of constant radius, whose square gives the probability density.',
  'Se la quantità di moto cambia segno, l’elica si avvolge in senso opposto conservando lo stesso raggio. Rimane quindi invariata anche la densità di probabilità.':
    'Reversing the momentum reverses the winding of the helix. The probability density is unchanged because it depends only on the magnitude of the wave function.',
  'Nel pacchetto gaussiano il raggio dell’elica si riduce con la distanza dal centro. Il suo quadrato, tracciato in ambra in funzione della posizione, dà il profilo della densità di probabilità.':
    'In the Gaussian packet the radius of the helix decreases away from the centre. The amber curve shows how the squared radius varies with position.',
  'Densità e corrente di probabilità per la sovrapposizione dei due livelli più bassi di una buca a pareti impenetrabili':
    'Probability density and current for a superposition of the two lowest levels in an infinite well',
  'Posizione fra le pareti': 'Position between the walls',
  'All’istante iniziale la densità è maggiore nella metà sinistra della buca. La corrente di probabilità si annulla in ogni punto perché la funzione d’onda è reale.':
    'Initially the density is greater in the left half of the well. The probability current vanishes everywhere because the wave function is real.',
  'Dopo un quarto di periodo la corrente di probabilità è diretta verso destra e raggiunge il massimo al centro della buca. Sulle pareti impenetrabili resta nulla durante tutto il moto.':
    'After a quarter period the rightward current peaks at the centre of the well. At the walls the current remains zero throughout the motion.',
  'Dopo mezzo periodo la corrente si annulla di nuovo in tutta la buca. Il profilo della densità è il riflesso di quello iniziale rispetto al centro, con il massimo nella metà destra.':
    'After half a period the density mirrors the initial profile, with its peak in the right half. The current again vanishes throughout the well.',
  'A tre quarti del periodo la densità ha di nuovo il profilo osservato dopo un quarto di periodo. La corrente è ora diretta verso sinistra e cresce la probabilità di trovare la particella in quella metà della buca.':
    'At three quarters of a period the density has the same profile as at one quarter, but the current is reversed and the probability in the left half is increasing.',
  'Centro e larghezza di un pacchetto gaussiano soggetto a una forza uniforme, a confronto con la traiettoria classica':
    'Centre and width of a Gaussian packet under a uniform force compared with the classical trajectory',
  'Particella classica': 'Classical particle',
  Forza: 'Force',
  'Il centro del pacchetto si muove inizialmente verso sinistra, in verso opposto alla forza applicata. Nelle unità in cui ħ e la massa valgono uno, la larghezza iniziale è {0}.':
    'The centre initially moves left while the force acts to the right. In units where ħ and the mass are one, the initial packet width is {0}.',
  'Nel punto di inversione si annullano insieme la velocità della particella classica e quella del centro del pacchetto. La larghezza del pacchetto continua a crescere.':
    'At the turning point the centre and the classical particle both have zero velocity. The packet continues to spread.',
  'Dopo l’inversione del moto il centro del pacchetto e la particella classica procedono verso destra con la stessa accelerazione. La larghezza del pacchetto è salita a circa {0}.':
    'After reversing direction the centre accelerates to the right along with the classical particle. The packet width is now about {0}.',
  'La forza uniforme modifica la traiettoria del centro e lascia invariata la legge di dispersione del pacchetto. La larghezza, circa {0}, è quella che si avrebbe allo stesso istante nel moto libero.':
    'The uniform force changes the motion of the centre without affecting the spreading. The width of about {0} equals that of a freely moving packet at the same time.',
  // figures/mechanics/spin.mjs
  'Precessione del vettore dei valori medi dello spin intorno a un campo magnetico verticale':
    'Precession of the spin expectation vector about a vertical magnetic field',
  Campo: 'Field',
  'Il vettore dei valori medi dello spin forma un angolo di 60° con il campo. La probabilità di ottenere +ħ/2 è del 75% per una misura lungo il campo e di circa il {0} per una misura lungo x.':
    'The spin expectation vector makes an angle of 60° with the field. The probability of measuring +ħ/2 is 75% along the field and about {0} along x.',
  'Dopo un quarto di giro il vettore è perpendicolare all’asse x e la probabilità di ottenere +ħ/2 lungo x scende al {0}. Lungo il campo resta del 75% perché l’angolo con il campo è invariato.':
    'After a quarter turn the vector is perpendicular to the x axis. The probability of +ħ/2 along x falls to {0}, while along the field it remains 75%.',
  'Dopo mezzo giro la componente lungo x ha segno opposto a quello iniziale e la probabilità di ottenere +ħ/2 lungo questo asse è scesa a circa il {0}.':
    'After half a turn the x component has changed sign. The probability of measuring +ħ/2 along this axis is now about {0}.',
  'Dopo un giro completo il vettore dei valori medi torna nella posizione iniziale. Il cambio di segno dello spinore si manifesta nell’interferenza con un fascio di riferimento.':
    'After one turn the spin expectation vector returns to its starting point. Interference with a reference beam can reveal the sign change of the spinor.',
  'Intensità all’uscita di un interferometro per neutroni al variare dell’angolo di rotazione dello spin in un ramo':
    'Neutron interferometer output intensity as a function of spin rotation in one arm',
  'Angolo di precessione': 'Angle of precession',
  'In assenza di campo i due fasci si ricombinano in fase e l’intensità all’uscita considerata è massima.':
    'With no field the two beams recombine in phase and the intensity at the observed output is maximal.',
  'Il termine d’interferenza è proporzionale al coseno di metà dell’angolo di rotazione. Per una rotazione di 180° in un ramo il termine si annulla e l’intensità si riduce alla metà del massimo.':
    'After a 180° rotation in one arm the interference term, proportional to the cosine of half the angle, vanishes. The intensity falls to half its maximum.',
  'A 360° lo spin ha di nuovo la direzione iniziale. Il cambio di segno dello spinore rispetto al ramo di riferimento produce un’interferenza distruttiva che annulla l’intensità a questa uscita.':
    'At 360° the spin direction has returned to its original orientation, but the spinor has changed sign relative to the reference arm. Destructive interference gives zero intensity at this output.',
  'Dopo una rotazione di 720° anche lo spinore riacquista il valore iniziale e i due fasci si ricombinano in fase, riportando l’intensità al massimo.':
    'At 720° the spinor itself has returned to its original value. The two contributions are back in phase and the intensity returns to its maximum.',
  'Traiettorie del vettore di Bloch in risonanza e per due valori dello scarto dalla pulsazione di Larmor':
    'Bloch vector paths during a resonant pulse and for two detunings',
  'Uno spin preparato nel livello di energia inferiore, rappresentato dal polo nord della sfera, rimane in questo stato finché agisce il solo campo statico.':
    'The north pole of the sphere represents the lower energy level. With only the static field present, a spin prepared in this state stays there.',
  'In risonanza il campo trasversale ruota alla pulsazione di Larmor. Dopo un tempo π/(2Ω), dove Ω è la pulsazione di Rabi, il vettore raggiunge l’equatore della sfera.':
    'At resonance the transverse field rotates at the Larmor angular frequency. After a time π/(2Ω), where Ω is the Rabi angular frequency, the vector reaches the equator.',
  'Se l’impulso risonante dura π/Ω, il vettore raggiunge il polo sud e una misura dell’energia dà con certezza il valore del livello superiore.':
    'A resonant pulse of duration π/Ω brings the vector to the south pole. The probability of finding the system in the upper level is then one.',
  'Quando la pulsazione del campo si discosta di Ω da quella di risonanza, il vettore raggiunge al più l’equatore e la probabilità di transizione non supera il 50%.':
    'At a detuning of Ω the vector reaches only as far as the equator. The maximum transition probability is therefore 50%.',
  'Per uno scarto di 3Ω il vettore resta vicino al polo nord e la probabilità di transizione non supera il {0}, qualunque sia la durata dell’impulso.':
    'At a detuning of 3Ω the vector stays near the north pole. Even with the optimal pulse duration the transition probability cannot exceed {0}.',
  // figures/mechanics/waves.mjs
  'Riflessione di un impulso gaussiano all’estremo fisso di una corda':
    'Reflection of a Gaussian pulse at the fixed end of a string',
  'L’impulso si propaga verso sinistra, dove un vincolo mantiene l’estremo della corda nella posizione di equilibrio.':
    'The pulse travels to the left, where a fixed support holds the end of the string at equilibrium.',
  'Finché è lontano dal vincolo, l’impulso conserva il profilo iniziale perché tutte le sue componenti si propagano alla stessa velocità.':
    'Far from the support the pulse retains its initial shape because all its components travel at the same speed.',
  'Nell’istante in cui il centro dell’impulso raggiunge il vincolo, i profili dell’onda incidente e di quella riflessa sono opposti e lo spostamento si annulla lungo tutta la corda.':
    'When the pulse centre reaches the support, the incident and reflected profiles are opposite. At that instant the displacement vanishes along the entire string.',
  'L’impulso riflesso si propaga verso destra conservando la larghezza e l’ampiezza dell’impulso incidente. La riflessione all’estremo fisso inverte il segno dello spostamento.':
    'The reflected pulse travels to the right with the same width and amplitude as the incident pulse and the opposite sign of displacement.',
  'Quattro profili di una corda pizzicata a un terzo della lunghezza':
    'Four profiles of a string plucked one third of the way along its length',
  'Il tratteggio indica il profilo iniziale della corda, sollevata a un terzo della distanza fra i due estremi fissi e lasciata libera con velocità nulla.':
    'The string is lifted one third of the way between its fixed ends and released from rest. The dashed line marks its initial shape.',
  'Dal vertice del profilo iniziale si propagano in versi opposti due spigoli con velocità di modulo v. Il tratto di corda fra i due spigoli rimane rettilineo durante il moto.':
    'Two corners move away from the original peak at speed v. The section between them moves while remaining straight.',
  'Dopo un quarto di periodo della fondamentale, lo spigolo diretto a sinistra ha già raggiunto il vincolo e si è riflesso, mentre l’altro si avvicina all’estremo destro.':
    'After a quarter of the fundamental period the left-moving corner has already reflected at the support while the other approaches the right end.',
  'Dopo mezzo periodo il vertice si trova sotto la posizione di equilibrio, a due terzi della lunghezza della corda a partire dall’estremo sinistro. Nella seconda metà del periodo si ritrovano gli stessi profili in ordine inverso.':
    'After half a period the peak lies two thirds of the way along the string, below equilibrium. The profiles recur in reverse order during the second half of the period.',
  'Velocità di una cresta e dell’inviluppo di un gruppo di onde in acqua profonda':
    'Speeds of a crest and of the wave envelope in deep water',
  'All’istante iniziale il centro dell’inviluppo coincide con l’origine. La sfera indica una cresta dell’onda centrale che si trova due lunghezze d’onda a sinistra dell’origine.':
    'The envelope is centred at the origin. The sphere marks a crest of the central wave two wavelengths to the left of the packet centre.',
  'La cresta indicata dalla sfera ha quasi raggiunto il centro dell’inviluppo perché in acqua profonda la velocità di fase delle onde di gravità è doppia della velocità di gruppo.':
    'For deep-water gravity waves the phase velocity is twice the group velocity. The marked crest has therefore almost caught up with the centre of the envelope.',
  'Superato il centro del pacchetto, la cresta si sposta verso la parte anteriore dell’inviluppo, dove l’ampiezza diminuisce.':
    'After passing the packet centre the crest moves towards the leading edge of the envelope, where the amplitude decreases.',
  // figures/mechanics/wells.mjs
  'Energia e funzione d’onda dello stato fondamentale di un elettrone in una buca di profondità variabile':
    'Ground-state energy and wave function of an electron in a well of varying depth',
  Autofunzione: 'Eigenfunction',
  'Per una buca profonda 2 eV la linea tratteggiata indica l’energia dello stato fondamentale, circa {0} eV rispetto al fondo. Ai due lati della buca si distinguono le code della funzione d’onda.':
    'For a well 2 eV deep the dashed line marks the ground-state energy of about {0} eV above the bottom. The wave function extends beyond both walls.',
  'Quando la profondità scende a 1 eV le code esterne dell’autofunzione si allungano e l’energia fondamentale si riduce a circa {0} eV.':
    'As the depth decreases to 1 eV the outer tails of the eigenfunction lengthen and the ground-state energy falls to about {0} eV.',
  'Alla profondità di 0,25 eV la buca ammette ancora uno stato legato, di energia circa {0} eV rispetto al fondo. La probabilità di trovare l’elettrone fuori dalla buca supera il 20%.':
    'At a depth of 0.25 eV a bound state remains, with energy about {0} eV. The probability of finding the electron outside the well exceeds one fifth.',
  'Autofunzioni pari e dispari in una doppia buca e trasferimento di probabilità fra le due metà':
    'Even and odd eigenfunctions in a double well and transfer of probability between the two halves',
  'Stato pari': 'Even state',
  'Stato dispari': 'Odd state',
  'Nello stato fondamentale, di energia circa {0} eV, l’autofunzione è pari e mantiene lo stesso segno nelle due buche e nella barriera che le separa.':
    'The ground-state eigenfunction is even and has the same sign in both wells and in the barrier. Its energy is about {0} eV.',
  'L’autofunzione dispari cambia segno al centro della barriera. L’energia del primo stato eccitato, circa {0} eV, supera di circa {1} meV quella dello stato fondamentale.':
    'The odd eigenfunction changes sign at the centre of the barrier. Its energy is about {0} eV, roughly {1} meV above that of the even state.',
  'Nella sovrapposizione iniziale l’interferenza è costruttiva a sinistra. A destra le due autofunzioni quasi si cancellano e la probabilità di trovare l’elettrone è circa lo 0,38%.':
    'In the initial superposition the two eigenfunctions reinforce each other on the left and nearly cancel on the right. The right half retains a probability of about 0.38%.',
  'La differenza fra le energie dei due stati fa variare la fase relativa. Dopo una variazione di π l’interferenza è costruttiva a destra e la probabilità in questa metà sale a circa il 99,62%.':
    'The energy difference makes the relative phase vary in time. When it has changed by π, the probability of finding the electron in the right half has risen to about 99.62%.',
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
  'Fasi delle otto ampiezze della trasformata di Fourier per quattro stati della base di calcolo':
    'Phases of the eight Fourier amplitudes for four computational basis states',
  'Fase dell’ampiezza': 'Phase of the amplitude',
  'Indice y': 'Index y',
  'Per x = 0 le otto frecce sono parallele, concordi e di uguale lunghezza perché tutte le ampiezze hanno fase nulla e modulo 1/√8.':
    'For input x = 0 all eight amplitudes have zero phase and magnitude 1/√8. The arrows therefore point in the same direction.',
  'Per x = 1 a ogni incremento unitario dell’indice y la fase aumenta di {0}°. Con il passaggio dall’ultima freccia alla prima si completa un giro.':
    'For x = 1 the phase increases by {0}° whenever y increases by one. Including the step from the last arrow back to the first completes a full turn.',
  'Per x = {0} lo sfasamento fra frecce consecutive è di {1}°. Negli otto passaggi, compreso il ritorno alla prima freccia, la fase compie {2} giri completi.':
    'For x = {0} the phase difference between consecutive arrows is {1}°. Over eight steps, including the return to the first arrow, the phase completes {2} turns.',
  // figures/phenomena/bloch.mjs
  'Traiettoria del vettore di Bloch per la successione di porte H, S, S e H':
    'Evolution of a qubit’s Bloch vector under the gate sequence H, S, S and H',
  'Al polo nord della sfera di Bloch si trova lo stato |0⟩, per il quale una misura nella base di calcolo dà zero con certezza.':
    'The north pole of the Bloch sphere represents |0⟩. A measurement in the computational basis gives zero with certainty.',
  'La porta H fa ruotare il vettore di 180° intorno alla bisettrice fra gli assi x e z. Lo stato |+⟩ così ottenuto si trova sull’equatore e la probabilità di leggere zero è del {0}.':
    'H rotates the vector by 180° about the bisector of the x and z axes. The resulting state |+⟩ lies on the equator and the probability of reading zero is {0}.',
  'La porta S aumenta di 90° la fase relativa fra le ampiezze e fa ruotare il vettore lungo l’equatore. La probabilità di leggere zero rimane quindi del {0}.':
    'S increases the relative phase between the amplitudes by 90°. The vector moves along the equator, so the probability of reading zero remains {0}.',
  'La seconda applicazione di S porta la fase relativa a 180° e trasforma |+⟩ nello stato ortogonale |−⟩. Nella base di calcolo i due stati danno le stesse probabilità per entrambi gli esiti.':
    'A second S gate brings the relative phase to 180°. The state |−⟩ is orthogonal to |+⟩ even though both states give the same computational basis probabilities.',
  'L’ultima porta H trasforma |−⟩ in |1⟩ e porta il vettore al polo sud, dove la misura nella base di calcolo dà uno con certezza.':
    'The final H gate maps |−⟩ to |1⟩. The vector reaches the south pole and a computational basis measurement gives one with certainty.',
  // figures/phenomena/cryostat.mjs
  'Percorso di un impulso a microonde attraverso gli stadi di un refrigeratore a diluizione fino al processore':
    'Path of a microwave pulse through the stages of a dilution refrigerator to the processor',
  'A temperatura ambiente l’elettronica di controllo genera l’impulso a microonde con cui si realizza una porta sul qubit. L’impulso percorre il cavo verso gli stadi più freddi del refrigeratore.':
    'Control electronics at room temperature generate the microwave pulse that implements a qubit gate. A cable carries it through the colder stages of the refrigerator.',
  'Il primo stadio, a circa 50 K, intercetta gran parte del calore proveniente dall’esterno e limita il carico termico sugli stadi successivi.':
    'The first stage, at about 50 K, intercepts much of the incoming heat and reduces the thermal load on the colder stages.',
  'A 4 K l’attenuatore inserito lungo il cavo riduce l’ampiezza dell’impulso e il rumore termico proveniente dagli stadi più caldi.':
    'At the 4 K stage an attenuator in the cable reduces both the pulse amplitude and the thermal noise arriving from warmer stages.',
  'Al di sotto di 1 K il raffreddamento si deve al calore che l’elio-3 assorbe passando dalla fase concentrata a quella diluita in elio-4.':
    'Below 1 K the refrigerator uses the heat absorbed as helium-3 passes from the concentrated phase into the dilute phase in helium-4.',
  'Allo stadio di 100 mK un’ulteriore attenuazione riduce il rumore termico che raggiunge il processore attraverso il cavo.':
    'At the 100 mK stage further attenuation reduces the thermal noise reaching the processor through the cable.',
  'Il processore è collegato allo stadio a circa 15 mK. A questa temperatura il numero medio di fotoni in un modo a 5 GHz all’equilibrio è inferiore a un milionesimo e l’eccitazione termica del qubit è poco probabile.':
    'The processor is coupled to the stage at about 15 mK. At thermal equilibrium the mean photon number in a 5 GHz mode is below one millionth, so thermal excitation of the qubit is unlikely.',
  // figures/phenomena/environment.mjs
  'Riduzione del contrasto d’interferenza di un qubit durante otto interazioni successive con l’ambiente':
    'Loss of qubit interference contrast over eight successive interactions with the environment',
  'Contrasto dell’interferenza': 'Contrast of the interference',
  Ambiente: 'Environment',
  'Prima dell’interazione con l’ambiente il qubit si trova in una sovrapposizione coerente che dà il massimo contrasto delle frange, indicato dall’altezza iniziale della colonna.':
    'Before interacting with the environment the qubit is in a coherent superposition. The initial column height represents maximum fringe contrast.',
  'A ciascuna componente della sovrapposizione si associa uno stato della prima particella. Il modulo del prodotto scalare fra i due stati della particella dà la frazione di contrasto residuo, pari al {0}.':
    'The two qubit components become correlated with two states of the first particle. The magnitude of their inner product gives the fraction of contrast retained, {0}.',
  'Dopo {0} incontri indipendenti rimane circa il {1} del contrasto iniziale, poiché a ogni incontro il contrasto si riduce a tre quarti del valore precedente.':
    'After {0} independent encounters about {1} of the original contrast remains. Each new particle reduces the contrast to three quarters of its previous value.',
  'Dopo {0} interazioni il contrasto è sceso a circa il {1} del valore iniziale. La diminuzione è esponenziale nel numero di incontri perché il fattore di riduzione è sempre lo stesso.':
    'After {0} interactions the contrast is about {1} of its initial value. The decay is exponential because every encounter applies the same reduction factor.',
  // figures/phenomena/fringes.mjs
  'Distribuzione degli arrivi di singole particelle sullo schermo posto oltre due fenditure':
    'Distribution of individual particle detections on a screen beyond two slits',
  Schermo: 'Screen',
  'Due fenditure': 'Two slits',
  'La sorgente invia verso le due fenditure una particella alla volta e sullo schermo compare un punto nella posizione in cui la particella viene rivelata.':
    'The source sends one particle at a time towards the wall with two slits. Each detection on the screen is represented by a dot.',
  'I primi {0} punti sullo schermo indicano le posizioni di altrettante particelle. Con così poche rivelazioni è ancora difficile riconoscere le frange.':
    'The first {0} detections mark individual positions on the screen. There are still too few points to discern the distribution of arrivals.',
  'Dopo {0} arrivi si cominciano a distinguere sullo schermo fasce in cui i punti si addensano, separate da zone con poche rivelazioni.':
    'After {0} arrivals denser bands of dots begin to appear, separated by regions with few detections.',
  'Con {0} arrivi le frange sono ben visibili. I punti si addensano in corrispondenza dei massimi della distribuzione di probabilità da cui la simulazione estrae le posizioni.':
    'After {0} arrivals the fringes are visible. The densest bands coincide with the peaks of the probability distribution used to sample positions in the simulation.',
  // figures/phenomena/interferometer.mjs
  'Probabilità di rivelazione alle uscite di un interferometro al variare della fase relativa e alla chiusura di uno dei due cammini':
    'Detection probabilities at the two interferometer outputs as the relative phase changes and when one path is blocked',
  Divisore: 'Splitter',
  'Uscita 0': 'Exit 0',
  'Uscita 1': 'Exit 1',
  Sfasamento: 'Phase shift',
  'Il primo divisore prepara una sovrapposizione dei due cammini. Al secondo divisore le ampiezze si ricombinano e determinano le probabilità di rivelazione alle due uscite.':
    'The first beam splitter prepares a superposition of the two paths. The amplitudes recombine at the second beam splitter, setting the detection probabilities at the two outputs.',
  'A parità di cammino ottico le due ampiezze all’uscita 1 si cancellano perché hanno lo stesso modulo e segno opposto. Tutte le particelle raggiungono quindi l’uscita 0.':
    'For equal optical path lengths the amplitudes at output 1 are opposite and cancel. Every particle reaches output 0.',
  'Uno sfasamento di 90° fra i due cammini annulla il termine d’interferenza, per cui ciascun rivelatore registra in media metà delle particelle incidenti.':
    'A 90° phase difference makes the interference term vanish. Each detector records half the incident particles on average.',
  'Con uno sfasamento di 180° l’interferenza diventa distruttiva all’uscita 0 e costruttiva all’uscita 1, dove si registrano tutte le particelle.':
    'At a phase difference of 180° the interference is destructive at output 0 and constructive at output 1, where every particle is detected.',
  'Quando si chiude un cammino, metà del fascio incidente viene assorbita. Il secondo divisore ripartisce a metà il fascio residuo e a ciascuna uscita giunge quindi un quarto delle particelle incidenti.':
    'Blocking one path absorbs half the incident beam. The second beam splitter divides the rest equally, so each detector receives a quarter of the incident particles.',
  // figures/protocols/exchange.mjs
  'Trasmissione di due bit mediante codifica superdensa con una coppia di Bell condivisa':
    'Transmission of two bits by dense coding with a shared Bell pair',
  'Messaggio 11': 'Message 11',
  'Prima che Alice scelga il messaggio, la sorgente distribuisce una coppia di Bell fra Alice e Bob. Ad Alice spetta il qubit a e a Bob il qubit b.':
    'Before Alice chooses the message a source distributes a Bell pair. Alice receives qubit a and Bob receives qubit b.',
  'Alice codifica i due bit scegliendo fra quattro operazioni sul qubit a. Al messaggio 11 corrisponde il prodotto ZX, in cui si applica prima X e poi Z.':
    'Each two-bit message corresponds to one of four operations on qubit a. To encode 11 Alice applies X first and then Z.',
  'Poiché Bob possiede già il qubit b, per comunicargli i due bit del messaggio Alice invia soltanto il qubit a.':
    'Alice sends qubit a to Bob. Since Bob already has qubit b, only one qubit needs to be transmitted after encoding.',
  'Ricevuto il qubit di Alice, Bob misura la coppia nella base di Bell. La misura distingue i quattro stati ortogonali e in questa prova identifica il messaggio 11.':
    'A joint measurement in the Bell basis lets Bob distinguish the four orthogonal states of the pair. In this case the outcome identifies the message 11.',
  'Teletrasporto dello stato di un qubit mediante una coppia di Bell condivisa e due bit classici':
    'Teleportation of a qubit state using a shared Bell pair and two classical bits',
  'Alice dispone del qubit m nello stato incognito ψ e del qubit a, che forma una coppia di Bell con il qubit b di Bob.':
    'Alice holds qubit m in the unknown state ψ and qubit a, which forms a Bell pair with Bob’s qubit b.',
  'Alice misura congiuntamente m e a nella base di Bell. Ciascuno dei quattro esiti ha probabilità 1/4 e il qubit m dopo la misura non conserva più lo stato iniziale ψ.':
    'Alice measures m and a in the Bell basis. The four outcomes are equally likely and after the measurement qubit m no longer retains the state ψ.',
  'Se Alice ottiene 10, lo stato del qubit b condizionato a questo esito è Zψ. Prima di conoscere l’esito, Bob attribuisce a b lo stato massimamente misto, indipendentemente da ψ.':
    'For outcome 10 Bob’s qubit is in state Zψ. Until he learns Alice’s outcome, Bob assigns the same maximally mixed state to his qubit for every ψ.',
  'Alice comunica a Bob l’esito 10 attraverso il canale classico. I due bit ricevuti indicano a Bob quale operazione applicare al qubit b.':
    'Alice sends the two bits 10 identifying her measurement outcome over the classical channel. They tell Bob which operation to apply to qubit b.',
  'Bob applica Z al qubit b, che si trova nello stato Zψ. Poiché Z² è l’identità, si ottiene ψ, lo stato iniziale del qubit m.':
    'Bob applies Z to qubit b. Since applying Z twice gives the identity, qubit b takes on the original state ψ of m.',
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
  'Tre controlli di parità per individuare una singola inversione fra i sette qubit del codice di Steane':
    'Three parity checks locating a single bit flip among the seven qubits of the Steane code',
  'Controllo M2': 'Check M2',
  'Controllo M1': 'Check M1',
  'Controllo M0': 'Check M0',
  'Ciascuna delle tre regioni comprende quattro qubit sui quali si misura la parità. In assenza di errori gli esiti, letti nell’ordine M2, M1, M0, danno la sindrome 000.':
    'Each region contains four qubits. In the absence of errors the three parities, read in the order M2, M1, M0, give the syndrome 000.',
  'Poiché il qubit {0} al centro della figura appartiene a tutte e tre le regioni, la sua inversione modifica i tre esiti e produce la sindrome {1}.':
    'The central qubit {0} belongs to all three regions. Flipping it changes all three outcomes and produces syndrome {1}.',
  'Il qubit {0} si trova nell’intersezione di due regioni. Nella sindrome {1} prodotta dalla sua inversione, le posizioni dei due 1 identificano i controlli corrispondenti.':
    'Qubit {0} belongs to two regions. Flipping it gives syndrome {1}, whose two ones identify the affected checks.',
  'Il qubit {0}, al vertice inferiore sinistro, appartiene alla sola regione M0. La sua inversione modifica soltanto l’ultima cifra della sindrome, che diventa {1}.':
    'Qubit {0} at the lower left vertex belongs only to region M0. Flipping this qubit gives syndrome {1}.',
  // figures/protocols/syndrome.mjs
  'Sindrome di una o due inversioni nel codice a ripetizione su tre qubit':
    'Syndromes of single and double bit flips in the three-qubit repetition code',
  'Parità di q2 e q1': 'Parity of q2 and q1',
  'Parità di q1 e q0': 'Parity of q1 and q0',
  'Nei due termini |000⟩ e |111⟩ le cifre di ogni coppia adiacente coincidono. I controlli restituiscono la sindrome 00 in entrambi i casi e preservano la sovrapposizione dei due termini.':
    'In both |000⟩ and |111⟩ adjacent bits agree. The checks give the same syndrome 00 for both terms and preserve their superposition.',
  'L’inversione di q{0} cambia la parità delle coppie che lo contengono. Se si ammette una sola inversione, la sindrome {1}{2} identifica senza ambiguità il qubit q{3} da correggere.':
    'Flipping q{0} changes the parity of every pair containing it. Assuming a single flip, syndrome {1}{2} uniquely identifies q{3} as the qubit to correct.',
  'L’inversione di q0 e q1 produce la sindrome {0}{1}, identica a quella di un’inversione del solo q{2}. La correzione prevista per un errore singolo inverte quindi il terzo qubit e scambia i due stati logici.':
    'Flipping q0 and q1 gives syndrome {0}{1}, identical to that of a single flip on q{2}. The correction flips the third qubit as well and swaps the two logical basis states.',
  // figures/search/attempts.mjs
  'Probabilità di trovare una soluzione fra 64 elementi con l’algoritmo di Grover e con la ricerca classica':
    'Probability of finding one solution among 64 items with Grover’s algorithm and with classical search',
  'Algoritmo di Grover': 'Grover’s algorithm',
  'Ricerca classica': 'Classical search',
  'Prima di interrogare l’oracolo si può scegliere a caso una delle 64 caselle. Poiché la soluzione è unica, una scelta uniforme ha probabilità di successo 1/64.':
    'Before any query a uniform choice among the 64 boxes has success probability 1/64.',
  'Dopo tre interrogazioni la probabilità di successo è circa il {0} con l’algoritmo di Grover e il {1} con la ricerca classica, compresa la scelta finale fra le caselle ancora chiuse.':
    'After three queries the success probability is about {0} for Grover’s algorithm and {1} for classical search, including a final guess among unopened boxes.',
  'La probabilità di successo raggiunge il primo massimo, circa il {0}, alla sesta iterazione di Grover, in accordo con la stima (π/4)√64 ≈ 6,3.':
    'After six Grover iterations the success probability reaches its first peak at about {0}. The estimate (π/4)√64 gives about 6.3 iterations.',
  'Alla dodicesima iterazione di Grover la probabilità di successo è tornata prossima a zero. Nella ricerca classica, contando anche la scelta finale fra le caselle rimaste chiuse, dopo dodici interrogazioni si arriva a 13/64.':
    'At the twelfth Grover iteration the success probability is close to zero. Classical search gains 1/64 with each query and reaches 13/64 after twelve queries.',
  // figures/search/mean.mjs
  'Ampiezze di otto stati di base e loro media durante due iterazioni dell’algoritmo di Grover':
    'Amplitudes of eight basis states and their mean over two Grover iterations',
  media: 'mean',
  'Nella sovrapposizione uniforme le otto ampiezze valgono tutte 1/√8, circa {0}. La linea rossa della media coincide quindi con il bordo superiore delle otto colonne.':
    'In the uniform superposition every amplitude is 1/√8, about {0}. The red line marking their mean passes through the tops of all eight columns.',
  'Invertendo il segno della sola ampiezza associata alla soluzione 101, l’oracolo fa scendere la media delle otto ampiezze a circa {0}.':
    'The oracle reverses only the sign of the amplitude for the solution 101. The mean of the eight amplitudes falls to about {0}.',
  'Il diffusore riflette le ampiezze rispetto alla media e porta quella di 101 a circa {0}. Il quadrato di questo valore dà la probabilità di successo, pari al {1}.':
    'The diffuser reflects all eight amplitudes about their mean. The amplitude of 101 rises to about {0} and its square gives a success probability of {1}.',
  'Alla seconda applicazione dell’oracolo l’ampiezza di 101 diventa negativa e compensa quasi per intero la somma delle altre sette ampiezze. La media è quindi prossima a zero.':
    'The second oracle call makes the amplitude of 101 negative. Since its magnitude is now larger, the mean drops almost to zero.',
  'Dopo la seconda riflessione rispetto alla media le sette ampiezze diverse da quella di 101 sono negative. La probabilità di leggere 101 raggiunge il {0} e diminuirebbe alla successiva iterazione.':
    'After the second reflection the other seven amplitudes are negative. The probability of reading 101 rises to {0} and would fall on the next iteration.',
  // figures/search/rotation.mjs
  'Riflessioni del vettore di stato nel piano di |A⟩ e |B⟩ durante due iterazioni di Grover':
    'Reflections of the state vector in the plane of |A⟩ and |B⟩ over two Grover iterations',
  'Stato iniziale': 'Initial state',
  'Con una sola soluzione fra otto elementi, la proiezione dello stato iniziale sull’asse |B⟩ vale 1/√8. Poiché questa componente è il seno dell’angolo θ con l’asse |A⟩, si ha θ ≈ {0}°.':
    'With one solution among eight items the initial projection onto the solution direction |B⟩ is 1/√8. The angle θ with |A⟩ is therefore about {0}°.',
  'L’oracolo inverte il segno della componente lungo |B⟩ e conserva quella lungo |A⟩. La riflessione rispetto all’asse |A⟩ porta l’angolo da θ a −θ.':
    'The oracle reverses the component along |B⟩ and leaves the one along |A⟩ unchanged. This reflection about |A⟩ takes the angle from θ to −θ.',
  'Il diffusore riflette il vettore rispetto alla direzione iniziale, portando l’angolo con |A⟩ da −θ a 3θ, circa {0}°. Nel complesso le due riflessioni fanno ruotare il vettore di 2θ.':
    'The diffuser reflects the vector about its initial direction. The angle with |A⟩ changes from −θ to 3θ, about {0}°. The two reflections thus give a rotation of 2θ.',
  'Alla seconda interrogazione l’oracolo riflette di nuovo il vettore rispetto all’asse |A⟩, portando l’angolo da 3θ a −3θ.':
    'On the second query the oracle again reflects the vector about |A⟩, changing the angle from 3θ to −3θ.',
  'Dopo la seconda iterazione l’angolo misura 5θ, circa {0}°. Il vettore ha superato l’asse |B⟩ e la probabilità di successo è del {1}. Una terza iterazione porterebbe l’angolo a {2}°, allontanando il vettore dalla direzione della soluzione.':
    'At 5θ, about {0}°, the vector has passed |B⟩ and the success probability is {1}. A third iteration would increase the angle to {2}°, moving the vector away from the solution.',
  // figures/transition/atoms.mjs
  'Energia cinetica massima dei fotoelettroni in funzione della frequenza della luce incidente sul sodio e sullo zinco':
    'Maximum kinetic energy of photoelectrons as a function of the frequency of light incident on sodium and zinc',
  'Frequenza della luce, in 10¹⁵ hertz': 'Frequency of the light, in 10¹⁵ hertz',
  Sodio: 'Sodium',
  Zinco: 'Zinc',
  'Per il sodio l’emissione comincia a una frequenza di circa {0} × 10¹⁵ Hz, al di sotto della quale l’energia del fotone è inferiore al lavoro di estrazione.':
    'The emission threshold for sodium is about {0} × 10¹⁵ Hz. Below this frequency the energy of a photon is less than the work function.',
  'Oltre la soglia, l’energia cinetica massima dei fotoelettroni cresce linearmente con la frequenza. A frequenza costante, un aumento dell’intensità fa crescere il numero di elettroni emessi.':
    'Above threshold, the maximum kinetic energy of the photoelectrons increases linearly with frequency. Increasing the intensity at a fixed frequency raises the number of electrons emitted.',
  'Poiché il lavoro di estrazione dello zinco è maggiore di quello del sodio, la retta dello zinco incontra l’asse delle frequenze più a destra. La pendenza h è la stessa per i due metalli.':
    'Removing an electron from zinc requires more energy than removing one from sodium. The zinc line therefore meets the axis at a higher frequency, with the same slope h.',
  'Livelli dell’idrogeno da 2 a 6 e transizioni verso il livello 2 che producono le prime tre righe della serie di Balmer':
    'Hydrogen levels 2 to 6 and the transitions to level 2 that produce the first three Balmer lines',
  'Nella transizione dal livello {0} al livello 2 l’atomo emette un fotone di lunghezza d’onda pari a circa {1} nm.':
    'In the transition from level {0} to level 2 the atom emits a photon with a wavelength of about {1} nm.',
  'I cinque piani rappresentano i livelli di energia dell’idrogeno da n = 2 a n = 6, sempre più vicini al crescere di n. Il livello fondamentale si trova più in basso, fuori dalla figura.':
    'The planes show hydrogen energy levels 2 to 6. The spacing between successive levels decreases as n increases. The ground state lies below the range shown.',
  'La freccia più corta indica la minore differenza di energia fra i livelli. Alla riga rossa corrisponde quindi la lunghezza d’onda maggiore fra le tre.':
    'The shortest arrow corresponds to the red line, which has the longest wavelength of the three.',
  'Il fotone emesso ha energia maggiore di quello della riga rossa e lunghezza d’onda minore, nella regione azzurra dello spettro.':
    'The photon corresponding to this blue line has more energy than the photon of the red line.',
  'La riga violetta, terza della serie di Balmer, ha la lunghezza d’onda più breve fra quelle rappresentate.':
    'This violet line is the third line of the Balmer series.',
  'Diffusione di un fotone X da parte di un elettrone e aumento della lunghezza d’onda al crescere dell’angolo di diffusione':
    'Scattering of an X-ray photon by an electron and the increase in wavelength with scattering angle',
  aumento: 'increase',
  'Raggio incidente': 'Incident ray',
  'Nell’urto con un elettrone inizialmente a riposo il fotone devia di 30° rispetto alla direzione incidente e la sua lunghezza d’onda aumenta di {0} picometri.':
    'After colliding with an electron initially at rest, the photon emerges at 30° to its original direction. Its wavelength increases by {0} picometres.',
  'Per una deviazione di 90° l’aumento è di {0} picometri, indipendentemente dalla lunghezza d’onda del fotone incidente.':
    'At a scattering angle of 90° the increase is {0} picometres, regardless of the incident photon’s wavelength.',
  'A 180° il fotone torna nella direzione da cui proveniva e l’aumento della lunghezza d’onda raggiunge il massimo di {0} picometri, il doppio del valore a 90°.':
    'At 180° the photon travels in the opposite direction. The wavelength shift reaches its maximum of {0} picometres, twice the shift at 90°.',
  // figures/transition/cavity.mjs
  'Assorbimento progressivo di un raggio in una cavità e radiazione termica emessa attraverso il foro':
    'Absorption of a ray after three reflections in a cavity and thermal radiation emerging through the aperture',
  Foro: 'Hole',
  'Parete a temperatura uniforme': 'Wall at uniform temperature',
  'Per rendere visibile l’interno della cavità si è omesso dal disegno il coperchio. Le pareti sono mantenute a temperatura uniforme e il foro costituisce l’unica apertura verso l’esterno.':
    'The cavity walls are held at a uniform temperature. The small aperture is the only opening to the outside. The lid is omitted from the drawing.',
  'Alla prima riflessione la parete assorbe l’80% dell’energia del raggio entrato dal foro e ne riflette il restante {0}.':
    'At the first reflection the wall absorbs 80% of the energy of the incoming ray. The remaining {0} travels on through the cavity.',
  'La seconda parete assorbe a sua volta l’80% dell’energia che riceve, per cui al raggio riflesso rimane il {0} dell’energia iniziale.':
    'The second wall absorbs 80% of the energy reaching it. After two reflections, {0} of the original energy remains.',
  'Dopo tre riflessioni rimane lo {0} dell’energia iniziale. Poiché solo una minima parte può uscire di nuovo dal foro, l’apertura si comporta con buona approssimazione come un corpo nero.':
    'After three reflections, {0} of the original energy remains. Since very little can escape back through the aperture, the opening closely approximates a black body.',
  'Le frecce uscenti dal foro rappresentano la radiazione termica delle pareti. All’equilibrio la sua distribuzione spettrale dipende soltanto dalla temperatura della cavità.':
    'The arrows leaving the aperture represent thermal radiation from the walls. At equilibrium its spectrum depends only on the cavity temperature.',
  // figures/transition/chances.mjs
  'Distribuzione di probabilità della frazione di molecole nella metà sinistra di un recipiente, per 10 e per 100 molecole':
    'Probability distribution of the fraction of molecules in the left half of a container for 10 and 100 molecules',
  'In {0} delle {1} configurazioni equiprobabili le dieci molecole si distribuiscono in parti uguali fra le due metà del recipiente. In una sola si trovano tutte a sinistra.':
    'For ten molecules, {0} of the {1} equally likely configurations place five on the left. Only one puts all ten there.',
  'Con cento molecole le tre colonne centrate sul 40%, sul 50% e sul 60% riuniscono i casi in cui la metà sinistra del recipiente contiene da 35 a 64 molecole, con una probabilità complessiva di circa il {0}.':
    'For a hundred molecules, the bars at 40%, 50% and 60% cover the cases with 35 to 64 molecules on the left. Their combined probability is about {0}.',
  'Numero di palline nell’urna di sinistra durante le estrazioni e durante la loro ripetizione in ordine inverso':
    'Number of balls in the left urn as the draws are made and then repeated in reverse order',
  Estrazioni: 'Draws',
  Metà: 'Half',
  'Inizialmente l’urna di sinistra contiene tutte le 40 palline. A ogni estrazione si sceglie a caso un numero da 1 a 40 e si trasferisce la pallina corrispondente nell’altra urna.':
    'Initially all 40 balls are in the left urn. At each draw a number from 1 to 40 is chosen at random and the corresponding ball is moved to the other urn.',
  'Dopo {0} estrazioni si osserva per la prima volta in questa sequenza una ripartizione uniforme, con 20 palline in ciascuna urna.':
    'In this sequence the urns first contain equal numbers of balls, 20 each, after {0} draws.',
  'Il numero di palline a sinistra oscilla intorno a 20. Il tempo medio di ritorno alla configurazione con tutte le palline a sinistra è di 2⁴⁰ estrazioni.':
    'The number of balls on the left fluctuates around 20. The mean return time to the configuration with all the balls on the left is 2⁴⁰ draws.',
  'Se si ripetono le estrazioni in ordine inverso, a ogni trasferimento la pallina torna nell’urna di provenienza. Il tratto rosso del grafico riproduce così a ritroso le variazioni del tratto blu.':
    'Replaying the numbers in reverse order returns each ball to the urn it came from. The red curve thus retraces the changes in the blue curve in reverse order.',
  // figures/transition/counting.mjs
  'Ripartizioni dell’energia E fra tre risonatori quando si suddivide E in tre o in sei elementi uguali':
    'Distributions of a fixed total energy among three resonators for two different energy element sizes',
  'Dei tre elementi uguali in cui è divisa l’energia E, il primo risonatore ne riceve due, il secondo uno e il terzo nessuno. Planck chiama «complessione» una ripartizione di questo tipo.':
    'Of the three equal elements making up the energy E, the first resonator receives two, the second one and the third none. Planck calls such a distribution a “complexion”.',
  'I tre elementi sono ora assegnati al secondo risonatore. Poiché gli elementi sono indistinguibili, scambiarli fra loro lascia invariata la complessione.':
    'All three elements now belong to the second resonator. Since the elements are indistinguishable, exchanging them leaves the distribution unchanged.',
  'Nella stringa 10101 ogni 1 indica un elemento e ogni 0 separa due risonatori consecutivi. I {0} modi di scegliere tre posizioni su cinque per gli elementi corrispondono ad altrettante complessioni.':
    'In the string 10101 each 1 denotes an element and each 0 separates adjacent resonators. Choosing three of the five positions for the ones gives {0} distributions.',
  'Se si dimezza l’energia di ciascun elemento, ne occorrono sei per ottenere la stessa energia totale. Ai sei elementi si aggiungono due separatori, che si possono disporre nelle otto posizioni della stringa in {0} modi diversi.':
    'Halving the energy of each element requires six elements for the same total energy. Choosing the two separator positions in a string of eight digits gives {0} distributions.',
  // figures/transition/fields.mjs
  'Due onde di uguale ampiezza e la loro somma, per tre differenze di fase':
    'Two waves of equal amplitude and their sum, for three differences of phase',
  Prima: 'First',
  Seconda: 'Second',
  'La somma di due onde in fase ha ampiezza doppia rispetto a ciascuna delle due onde. L’intensità, proporzionale al quadrato dell’ampiezza, è quindi quattro volte quella di una singola onda.':
    'When the waves are in phase, the resultant amplitude doubles. Intensity is proportional to the square of the amplitude, so it rises to four times that of one wave.',
  'Se un’onda è in ritardo di un quarto di periodo sull’altra, le due intensità si sommano e l’intensità risultante è {0} volte quella di una singola onda.':
    'With a phase difference of a quarter cycle the resulting intensity is {0} times that of one wave. In this case the two intensities add.',
  'Quando le onde sono in opposizione di fase, al massimo dell’una corrisponde il minimo dell’altra. Poiché in ogni punto i due contributi sono uguali in modulo e opposti in segno, l’intensità risultante è nulla.':
    'When the waves are in opposite phase, a peak of one coincides with a trough of the other. The amplitudes cancel at every point and the resulting intensity is zero.',
  'Un’onda elettromagnetica, con il campo elettrico e quello magnetico perpendicolari':
    'An electromagnetic wave, with the electric and the magnetic field perpendicular',
  'Campo elettrico': 'Electric field',
  'Campo magnetico': 'Magnetic field',
  'Le frecce blu indicano il campo elettrico e quelle color ambra il campo magnetico. I due campi oscillano lungo direzioni ortogonali fra loro ed entrambe perpendicolari alla direzione di propagazione.':
    'The blue and amber arrows represent the electric and magnetic fields respectively. The two directions of oscillation are perpendicular to each other and to the direction of propagation.',
  'Durante la propagazione, i massimi dei due campi avanzano insieme. In ogni punto dell’asse il campo elettrico e quello magnetico si annullano nello stesso istante.':
    'As the wave travels, the maxima of both fields advance together. At each point along the axis the electric and magnetic fields vanish at the same instant.',
  'La velocità di propagazione dell’onda, che le equazioni di Maxwell esprimono in funzione della permittività e della permeabilità del vuoto, coincide con la velocità della luce nel vuoto.':
    'The speed of propagation derived from Maxwell’s equations in vacuum depends on the vacuum permittivity and permeability and equals the speed of light.',
  'Numero di ampiezze per n onde classiche a due componenti e per lo stato puro di n qubit':
    'Number of amplitudes for n classical waves with two components and for a pure state of n qubits',
  'Per descrivere n onde classiche occorrono 2n ampiezze, una per ciascuna delle due componenti di ogni onda. Alle sei onde dell’ultima colonna corrispondono dunque 12 ampiezze.':
    'Each classical wave requires two component amplitudes. For n waves this gives 2n amplitudes, or 12 for the six waves in the last column.',
  'Nella base computazionale lo stato puro di n qubit si esprime associando un’ampiezza a ciascuna delle 2ⁿ stringhe binarie di lunghezza n. Per sei qubit si hanno quindi {0} ampiezze.':
    'A pure state of n qubits expanded in the computational basis has one amplitude for each of the 2ⁿ binary strings. For six qubits there are {0} amplitudes.',
  // figures/transition/isochromatic.mjs
  'Le misure di Rubens e Kurlbaum a 51,2 micrometri e le previsioni di tre leggi':
    'The measurements of Rubens and Kurlbaum at 51.2 micrometres and the predictions of three laws',
  'Temperatura, °C': 'Temperature, °C',
  'Deviazione, mm': 'Deflection, mm',
  Misure: 'Measurements',
  'Alla lunghezza d’onda di 51,2 micrometri le deviazioni dello strumento misurate da Rubens e Kurlbaum crescono quasi linearmente con la temperatura fra 20 °C e 1500 °C.':
    'The points give the instrument deflections measured by Rubens and Kurlbaum at 51.2 micrometres. The trend is nearly linear from 20 °C to 1500 °C.',
  'La curva di Wien passa per il punto misurato a 1000 °C e si appiattisce alle temperature superiori. A 1500 °C la legge di Wien prevede una deviazione di {0} mm contro i {1} mm osservati.':
    'The Wien curve passes through the measurement at 1000 °C but flattens at higher temperatures. At 1500 °C the predicted deflection is {0} mm and the observed value is {1} mm.',
  'Fra 20 °C e 1000 °C la curva di Rayleigh passa al di sotto dei punti intermedi, mentre a 1500 °C la deviazione prevista di {0} mm supera quella osservata.':
    'The Rayleigh curve falls below the intermediate measurements between 20 °C and 1000 °C. At 1500 °C the predicted deflection of {0} mm exceeds the measured value.',
  'A 1500 °C la legge di Planck prevede una deviazione di circa {0} mm. Anche alle altre temperature lo scarto fra curva e misure rimane entro pochi millimetri.':
    'At 1500 °C Planck’s law predicts a deflection of about {0} mm. At the other temperatures the curve also stays within a few millimetres of the measurements.',
  // figures/transition/limits.mjs
  'Le distribuzioni della posizione e della quantità di moto di una particella':
    'The distributions of the position and of the momentum of a particle',
  'quantità di moto': 'momentum',
  'Gli scarti quadratici medi della posizione e della quantità di moto valgono rispettivamente {0} e {1}. Il loro prodotto è 0,5, il minimo consentito nelle unità adottate.':
    'The standard deviations of position and momentum are {0} and {1} respectively. In these units their product attains the minimum allowed value of 0.5.',
  'Il restringimento della gaussiana della posizione si accompagna all’allargamento di quella della quantità di moto. Lo scarto quadratico medio della prima scende a {0} e quello della seconda sale a {1}.':
    'As the standard deviation of position falls to {0}, that of momentum rises to {1}. The first Gaussian narrows and the second broadens.',
  'Se lo scarto quadratico medio della posizione aumenta fino a {0}, quello della quantità di moto si riduce a {1} e il prodotto dei due scarti rimane pari a 0,5.':
    'Broadening the position distribution to a standard deviation of {0} reduces the momentum standard deviation to {1}. Their product is still 0.5.',
  'Arco di circonferenza che lega la visibilità delle frange alla distinguibilità dei due cammini':
    'Circular arc relating fringe visibility to the distinguishability of the two paths',
  frange: 'fringes',
  Cammino: 'Path',
  cammino: 'path',
  'Per due cammini equiprobabili e indistinguibili la probabilità di individuare il cammino percorso è 1/2 e le frange hanno la massima visibilità.':
    'When the two equally likely paths are indistinguishable, fringe visibility is maximal. The probability of guessing the path correctly is 1/2.',
  'Nel punto intermedio dell’arco la distinguibilità dei cammini è circa il {0} e la visibilità delle frange circa l’{1}. La somma dei quadrati vale esattamente 1 se si usano i valori prima dell’arrotondamento.':
    'At the intermediate point on the arc, path distinguishability is about {0} and fringe visibility about {1}. Before rounding, the squares of the two quantities sum to 1.',
  'All’estremo superiore dell’arco la distinguibilità raggiunge il 100%, per cui il cammino si identifica con certezza e il contrasto delle frange si annulla.':
    'At the upper end of the arc, distinguishability reaches 100%. The path can be identified with certainty and the fringe contrast vanishes.',
  // figures/transition/mechanics.mjs
  'Elementi diagonali del commutatore qp − pq per l’oscillatore troncato a quattro, sei e otto livelli':
    'Diagonal entries of the commutator qp − pq for an oscillator truncated to four, six and eight levels',
  'Con quattro livelli, i primi tre elementi diagonali di qp − pq valgono 1 in unità di iħ e il quarto vale {0}. La loro somma è nulla perché il commutatore di due matrici di dimensione finita ha traccia nulla.':
    'With four levels, the first three diagonal entries of qp − pq are 1 in units of iħ and the fourth is {0}. Their sum vanishes, as the trace of a commutator of finite matrices must.',
  'Con sei livelli anche il quarto e il quinto elemento diagonale valgono 1. Perché la traccia rimanga nulla, il sesto deve valere {0}.':
    'With six levels the fourth and fifth columns also reach 1. The sixth column balances all five with a value of {0}.',
  'Con otto livelli l’ultimo elemento diagonale vale −7 e compensa i sette precedenti, tutti uguali a 1. Finché la dimensione delle matrici è finita, la traccia nulla impedisce che tutti gli elementi diagonali valgano 1.':
    'With eight levels there are seven entries equal to 1 and a final entry of −7. In any finite dimension the trace condition prevents all entries from being 1.',
  'Funzioni d’onda dei primi tre livelli di una buca a pareti infinite e densità di probabilità del terzo livello':
    'Wave functions of the three lowest levels in an infinite well and probability density of the third level',
  'Nello stato fondamentale la funzione d’onda descrive una sola semionda fra le pareti della buca e si annulla soltanto alle due estremità.':
    'The wave function vanishes at both walls of the well. In the ground state a single half-wave fits between them, with no interior nodes.',
  'Al secondo livello le due semionde si raccordano in un nodo al centro della buca. Il numero d’onda raddoppia e l’energia, proporzionale al suo quadrato, quadruplica.':
    'At the second level the two half-waves meet at a node in the centre of the well. The wave number doubles and the energy, proportional to its square, quadruples.',
  'Al terzo livello l’energia è nove volte quella dello stato fondamentale. La curva color ambra rappresenta la densità di probabilità, pari al quadrato del modulo della funzione d’onda in blu.':
    'At the third level the energy is nine times the ground-state energy. The amber curve shows the probability density, the squared modulus of the blue wave function.',
  // figures/transition/readings.mjs
  'Trilemma della misura e ipotesi a cui rinunciano le tre interpretazioni considerate':
    'The measurement trilemma and the assumption each of the three approaches gives up',
  'Stato completo': 'Complete state',
  'Evoluzione lineare': 'Linear evolution',
  'Esiti unici': 'Unique outcomes',
  'Per linearità, la misura di una sovrapposizione di autostati con esiti distinti conduce a una sovrapposizione di registrazioni diverse. Se il vettore di stato descrive interamente il sistema, resta da spiegare l’unicità dell’esito.':
    'If the state vector describes the system completely and its evolution is always linear, measuring a superposition of eigenstates with different outcomes poses a problem for the uniqueness of the result.',
  'Il primo riquadro si attenua perché nella teoria di de Broglie e Bohm la descrizione completa del sistema richiede, oltre alla funzione d’onda, le posizioni delle particelle.':
    'In de Broglie–Bohm theory a complete description requires the particle positions as well as the wave function. The first panel therefore fades.',
  'Nelle teorie del collasso spontaneo le localizzazioni casuali interrompono l’evoluzione di Schrödinger. Il secondo riquadro si attenua perché la linearità dell’evoluzione perde così validità universale.':
    'In spontaneous collapse theories, random localisations interrupt linear Schrödinger evolution. The second panel marks the assumption that changes.',
  'Nell’interpretazione di Everett lo stato complessivo contiene termini associati a registrazioni diverse, benché in ciascun ramo l’osservatore registri un solo esito.':
    'In Everett’s interpretation the observer in each branch records a single outcome. The full state contains terms corresponding to different records.',
  'Pesi dei rami dopo la misura di due qubit preparati indipendentemente nello stesso stato':
    'Branch weights after measuring two qubits independently prepared in the same state',
  'Prima della misura l’unica colonna, di peso 1, rappresenta lo stato iniziale dell’osservatore. Ai due possibili esiti della misura sul primo qubit corrispondono le ampiezze 3/5 e 4/5.':
    'Before the measurement the single initial state of the observer corresponds to the column of weight 1. The amplitudes of the two outcomes for the first qubit are 3/5 and 4/5.',
  'Dopo la prima misura i due rami si distinguono per l’esito registrato. Elevando al quadrato le rispettive ampiezze si ottengono i pesi 9/25 e 16/25, ossia il 36% e il 64%.':
    'After the first measurement each branch contains a different record. The squared amplitudes, 9/25 and 16/25, give weights of 36% and 64%.',
  'La seconda misura suddivide il peso di ciascun ramo nelle stesse proporzioni della prima. Le due sequenze in cui il secondo esito differisce dal primo hanno quindi lo stesso peso, 0,36 × 0,64, pari a circa il 23% del totale.':
    'The second measurement splits each branch in the same proportions. Each of the two branches with different outcomes has weight 0.36 × 0.64, about 23% of the total.',
  'Le traiettorie delle particelle dopo due fenditure, nella teoria di de Broglie e Bohm':
    'The trajectories of the particles after two slits, in the theory of de Broglie and Bohm',
  'prima fenditura': 'first slit',
  'seconda fenditura': 'second slit',
  'Nella teoria di de Broglie e Bohm ogni particella ha una posizione determinata. I punti presso le fenditure rappresentano la distribuzione delle posizioni iniziali secondo la regola di Born.':
    'The dots at the slits represent possible initial positions distributed according to the Born rule. In de Broglie–Bohm theory each particle has a definite position.',
  'La particella attraversa una sola fenditura, mentre l’onda che ne determina la velocità passa per entrambe. In corrispondenza delle frange chiare le traiettorie si addensano.':
    'Each particle passes through one slit, while the wave determining its velocity passes through both. The trajectories cluster at the bright fringes.',
  'In questa configurazione simmetrica nessuna traiettoria attraversa l’asse tratteggiato che separa le due fenditure. La distribuzione dei punti di arrivo segue la regola di Born.':
    'In this symmetric arrangement each trajectory stays on the same side of the dashed axis as its slit of origin. The distribution of arrivals follows the Born rule.',
  // figures/transition/reality.mjs
  'Nove osservabili di due qubit in una tabella, con il prodotto di ogni riga e di ogni colonna':
    'Nine observables of two qubits in a table, with the product of every row and of every column',
  'Ogni casella rappresenta un’osservabile con esiti +1 e −1. Per esempio, XI indica X sul primo qubit e ZZ il prodotto delle due Z. Le tre osservabili di una stessa riga o colonna sono compatibili.':
    'Each cell represents an observable with outcomes +1 and −1. For example, XI denotes X on the first qubit and ZZ the product of the two Z observables. The three observables in any row or column are compatible.',
  'I segni a destra indicano che, qualunque sia lo stato dei due qubit, il prodotto dei tre esiti di ogni riga vale +1.':
    'The signs on the right indicate that the product of the three outcomes in each row is +1 for any state of the two qubits.',
  'Nelle prime due colonne il prodotto degli esiti vale ancora +1. Il segno rosso indica l’ultima colonna, dove il prodotto delle tre osservabili è −I e quello degli esiti è −1.':
    'The first two columns also give +1. In the last column, marked in red, the three observables multiply to −I and their outcomes to −1.',
  'Assegnando +1 a ogni casella si viola l’ultimo vincolo. Più in generale, se i valori fossero indipendenti dal contesto, il prodotto degli stessi nove numeri dovrebbe valere +1 calcolandolo per righe e −1 calcolandolo per colonne.':
    'Assigning +1 to every cell violates the last constraint. No context-independent assignment can meet all six, since the nine values would have to multiply to +1 by rows and −1 by columns.',
  'Valori della combinazione CHSH per le sedici assegnazioni locali deterministiche e per una coppia di Bell':
    'Values of the CHSH expression for the sixteen deterministic local assignments and for a Bell pair',
  'Risposte locali': 'Local responses',
  'A ciascuno dei due osservatori si assegnano due risposte, una per direzione di misura. Poiché ogni risposta può valere +1 o −1, si hanno sedici assegnazioni, ciascuna delle quali dà S = 2 oppure S = −2.':
    'Each observer has two fixed responses, one for each measurement direction. The four responses, each +1 or −1, admit sixteen assignments, all giving S = 2 or S = −2.',
  'Se si sceglie a caso fra le sedici assegnazioni, il valore medio di S dipende dalle probabilità attribuite a ciascuna. Qualunque sia la distribuzione di probabilità, la media è compresa fra −2 e 2, i valori indicati dalle due linee tratteggiate.':
    'Randomly selecting among the sixteen assignments gives a weighted mean of the values of S. Whatever the weights, the mean lies between the dashed lines at −2 and 2.',
  'Per una coppia di Bell e le direzioni di misura scelte, la meccanica quantistica prevede S ≈ {0}. L’altezza della colonna di destra supera dunque il limite di 2 imposto dai modelli locali.':
    'For a Bell pair and the chosen measurement directions the quantum prediction is S ≈ {0}. The right-hand column exceeds the upper bound of 2 for the local theories considered.',
  // figures/transition/resonators.mjs
  'L’energia media di cinque risonatori di frequenza crescente alla stessa temperatura':
    'The mean energy of five resonators of increasing frequency at the same temperature',
  'Le cifre alla base indicano i valori iniziali di hν/kT. Secondo l’equipartizione classica l’energia media di ciascun risonatore è kT, perciò le cinque colonne hanno uguale altezza.':
    'The numbers along the base are the initial values of hν/kT. Classical equipartition gives each resonator a mean energy of kT, so the five columns have equal heights.',
  'Secondo la legge di Planck l’energia media diminuisce al crescere della frequenza, passando dal {0} di kT per hν = kT allo {1} di kT per hν = 8kT.':
    'According to Planck’s law the mean energy decreases as frequency increases. It falls from {0} of kT at hν = kT to {1} of kT at hν = 8kT.',
  'Al raddoppiare della temperatura i rapporti hν/kT si dimezzano. Per l’ultimo risonatore il rapporto passa da 8 a 4 e l’energia media raggiunge circa il 7,5% del nuovo valore di kT.':
    'Doubling the temperature halves each ratio hν/kT. For the last resonator the ratio falls from 8 to 4 and its mean energy reaches about 7.5% of the new value of kT.',
  // figures/transition/returning.mjs
  'Densità di probabilità della posizione di un oscillatore armonico e confronto con la distribuzione classica a tre diverse energie':
    'Position probability density of a harmonic oscillator compared with the classical distribution at three energies',
  'Posizione divisa per l’ampiezza': 'Position divided by amplitude',
  Quantistica: 'Quantum',
  Classica: 'Classical',
  'Nella descrizione classica l’oscillatore trascorre più tempo in prossimità dei punti di inversione, dove la densità di probabilità è maggiore. Per il primo stato eccitato la densità quantistica presenta due massimi e si annulla al centro.':
    'The classical density increases towards the turning points, where the oscillator slows down. The quantum density in the first excited state has two peaks and vanishes at the centre.',
  'Al livello n = 6 la densità quantistica oscilla più rapidamente. Per confrontarla con la densità classica si considera la media su intervalli che comprendono più oscillazioni.':
    'At n = 6 the quantum density oscillates more rapidly. Averaging over intervals that span several oscillations allows a comparison with the classical curve.',
  'Al livello n = 40 le singole oscillazioni restano visibili, ma la densità media calcolata su un intervallo che ne comprende molte è prossima alla densità classica.':
    'At n = 40 the oscillations are still visible, but the density averaged over several oscillations approaches the classical distribution.',
  // figures/transition/spectrum.mjs
  'Densità spettrale di energia del corpo nero secondo la legge di Planck, la legge di Wien e l’equipartizione classica':
    'Black-body spectral energy density according to Planck’s law, Wien’s law and classical equipartition',
  'Frequenza, come rapporto hν/kT': 'Frequency, as the ratio hν/kT',
  Equipartizione: 'Equipartition',
  'Nelle unità del grafico la curva di Planck ha la stessa forma a ogni temperatura. Il massimo si ha per hν ≈ {0} kT, quindi la frequenza del massimo cresce in proporzione alla temperatura assoluta.':
    'In the units of the plot Planck’s curve has the same shape at all temperatures. Its peak occurs at hν ≈ {0} kT, so the peak frequency is proportional to absolute temperature.',
  'Alle alte frequenze la curva di Wien si avvicina a quella di Planck. Per hν = 6kT il rapporto fra i due valori è circa il {0}, mentre per hν = kT/2 scende al {1}.':
    'At high frequencies Wien’s curve approaches Planck’s. The ratio of their values is about {0} at hν = 6kT and falls to {1} at hν = kT/2.',
  'Alle basse frequenze l’equipartizione classica fornisce una buona approssimazione della legge di Planck. L’integrale della curva classica esteso a tutte le frequenze darebbe però un’energia totale infinita.':
    'At low frequencies classical equipartition approximates Planck’s law. Extending the classical curve to all frequencies would give an infinite total energy.',
  // figures/transition/states.mjs
  'Traiettorie di un pendolo nel piano dell’angolo e del momento coniugato per quattro valori dell’energia':
    'Pendulum trajectories in the plane of angle and conjugate momentum for four energies',
  Oscillazioni: 'Oscillations',
  Rotazioni: 'Rotations',
  'Ogni punto del piano individua lo stato del pendolo mediante l’angolo e il momento coniugato. Nel punto evidenziato il pendolo raggiunge l’inclinazione massima dell’oscillazione e il momento si annulla.':
    'The angle and its conjugate momentum specify the state of the pendulum. At the highlighted point the angle has its greatest magnitude for this oscillation and the momentum vanishes.',
  'In assenza di attrito il pendolo conserva la propria energia. La traiettoria si chiude dopo un’oscillazione completa, quando l’angolo e il momento riprendono i valori iniziali.':
    'Without friction the energy is conserved. After one full oscillation the point returns to the initial angle and momentum, closing the trajectory.',
  'La seconda traiettoria chiusa corrisponde a un’energia maggiore. Le due curve non si intersecano perché a ogni coppia di valori dell’angolo e del momento corrisponde una sola energia.':
    'The second closed orbit has higher energy. The curves cannot intersect because each pair of angle and momentum values determines a single energy.',
  'Per energie superiori a quella della separatrice tratteggiata, il momento conserva il proprio segno e il pendolo compie rotazioni complete.':
    'At energies above that of the dashed separatrix the momentum keeps the same sign and the pendulum makes full rotations.',
  'Evoluzione di due numeri con dieci cifre binarie iniziali in comune per iterazione della mappa del raddoppiamento':
    'Iterates of the doubling map for two numbers whose first ten binary digits coincide',
  distanza: 'distance',
  'I due numeri coincidono nelle prime dieci cifre binarie dopo la virgola. A ogni passo si raddoppia ciascun numero e si conserva la sola parte frazionaria.':
    'The two numbers agree in the first ten digits after the binary point. Each step doubles both numbers and retains only their fractional parts.',
  'A ogni raddoppiamento le cifre binarie scorrono di un posto verso sinistra. La prima dopo la virgola scompare e a destra diventa visibile una cifra nuova, per cui dopo quattro passi restano sei delle dieci cifre iniziali.':
    'Each doubling drops the first digit after the binary point and brings in a new digit on the right. After four steps six of the original ten digits remain.',
  'Dopo otto passi, quando del prefisso comune rimangono soltanto due cifre, la distanza fra i due numeri è circa {0}.':
    'After eight steps only two digits of the common prefix remain. The numbers are now about {0} apart.',
  'Al decimo passo compaiono soltanto cifre che all’inizio si trovavano oltre la decima posizione. La conoscenza del solo prefisso comune era quindi insufficiente per prevedere i due valori attuali.':
    'After ten steps all the visible digits come from the part initially outside the comparison. The first ten digits alone were therefore insufficient to predict the current state.',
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
  // lab/experiments/barrier.mjs
  'Trasmissione di un elettrone attraverso una o due barriere di potenziale': 'An electron against a barrier',
  Trasmissione: 'Transmission',
  Riflessione: 'Reflection',
  'Densità massima': 'Greatest density',
  'Lunghezza di decadimento 1/κ': 'Decay length 1/κ',
  'Onda sulla barriera': 'Wave on the barrier',
  'Per un elettrone incidente da sinistra, il primo grafico mostra la densità di probabilità dello stato stazionario insieme al profilo del potenziale, tracciato in ambra. Ogni barriera è alta 1 eV. Nel secondo grafico si legge il coefficiente di trasmissione per energie fino a 2 eV. Scendendo di un intervallo sulla scala logaritmica si passa a un valore cento volte più piccolo.':
    'For an electron incident from the left, the first plot superimposes the probability density of the stationary state on the potential profile in amber. Each barrier is 1 eV high. The second plot gives the transmission coefficient for energies up to 2 eV. Each interval down the logarithmic scale corresponds to a decrease by a factor of one hundred.',
  'Densità di probabilità e profilo del potenziale': 'The probability density and the potential',
  'Coefficiente di trasmissione in funzione dell’energia': 'The transmission as the energy varies',
  'Numero delle barriere': 'Number of barriers',
  'Una barriera': 'One barrier',
  'Due barriere': 'Two barriers',
  'Energia dell’elettrone': 'Energy of the electron',
  'Spessore di ogni barriera': 'Thickness of each barrier',
  'Fra due barriere distanti un nanometro si forma una buca. In prossimità dei suoi livelli di energia le onde riflesse più volte fra le barriere interferiscono costruttivamente e la densità di probabilità nella buca aumenta. A queste risonanze corrispondono i picchi stretti del secondo grafico. La probabilità di attraversare entrambe le barriere può allora avvicinarsi a uno anche se la trasmissione attraverso una sola barriera è molto bassa.':
    'When the two barriers are one nanometre apart, the transmission coefficient has sharp peaks near the energy levels of the intervening well. At these energies, waves reflected repeatedly between the barriers interfere constructively. The density in the well increases and transmission through both barriers can approach unity even when transmission through either barrier alone is very low.',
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
  '{0} {1}. Premi per cambiare l’operatore sul qubit {2}.':
    '{0} {1}. Press to change the operator on qubit {2}.',
  Controllo: 'Control',
  'Bit letto': 'Bit read',
  Errore: 'Error',
  Sindrome: 'Syndrome',
  Recupero: 'Recovery',
  'Effetto sul qubit logico': 'Effect on the logical qubit',
  nessuno: 'none',
  'In assenza di errori tutti i controlli danno 0. Premendo più volte il pulsante di un qubit si selezionano nell’ordine gli errori X, Y e Z, per poi tornare all’identità I.':
    'With no errors, every check gives 0. Repeatedly pressing a qubit’s button cycles from the identity I through errors X, Y and Z and back to I.',
  'Nessun errore su un solo qubit può produrre la sindrome rilevata. Per questa sindrome la procedura di recupero non prevede alcuna correzione.':
    'The code detects the error, but the recovery procedure has no correction for this syndrome, which no single error can produce.',
  'In questo caso il recupero ripristina lo stato logico iniziale anche in presenza di più errori. La composizione degli errori con la correzione equivale infatti a un prodotto di operatori di controllo e lascia invariati tutti gli stati del codice.':
    'Recovery restores the original logical state despite multiple errors. Here the errors and the correction together act as a product of check operators, leaving all code states unchanged.',
  'Il recupero ripristina lo stato logico iniziale per qualunque valore delle sue ampiezze.':
    'Recovery restores the original logical state for any choice of amplitudes.',
  'Nel codice a tre qubit le misure di parità segnalano le inversioni di bit. La componente Z dell’errore non modifica la sindrome e il suo effetto sul qubit logico persiste dopo il recupero.':
    'In the three-qubit code, parity checks detect bit flips. The Z component of the error leaves the syndrome unchanged and acts on the logical qubit even after recovery.',
  'Per questa combinazione di errori la correzione associata alla sindrome lascia sul qubit logico l’effetto dell’operatore {0}.':
    'For this combination of errors, the syndrome does not identify the correction needed. After recovery, the operator {0} still acts on the logical qubit.',
  'Scegli un codice e introduci un errore su uno o più qubit. La sequenza degli esiti dei controlli di parità costituisce la sindrome. Da questi esiti si ricava la correzione, quando è prevista, senza misurare il qubit logico.':
    'Choose a code and introduce an error on one or more qubits. The parity check outcomes form the syndrome. The recovery procedure uses it to select a correction, if one is available, without measuring the logical qubit.',
  Codice: 'Code',
  'Togli gli errori': 'Remove the errors',
  'In ciascuna riga della tabella sono indicati in rosso gli operatori che anticommutano con l’errore sul qubit della rispettiva colonna. Se il loro numero è dispari, il controllo dà 1. Gli indici dei qubit crescono da sinistra a destra, come nelle slide.':
    'For each check, the table highlights in red the operators that anticommute with the error on the corresponding qubit. The check gives 1 if their number is odd. As in the slides, qubit indices increase from left to right.',
  // lab/experiments/congruences.mjs
  'Cicli della moltiplicazione modulare': 'The cycles of a multiplication',
  'Resti invertibili': 'Invertible remainders',
  Ordine: 'Order',
  'Classi laterali': 'Cosets',
  'Le potenze di {0} modulo {1} sono {2}.': 'The powers of {0} modulo {1} are {2}.',
  'I numeri {0} e {1} hanno il divisore comune {2}: {3} è privo di inverso, e le sue potenze non formano un gruppo con 1.':
    'The numbers {0} and {1} have the common divisor {2}: {3} is without an inverse, and its powers do not form a group with 1.',
  'I resti modulo N sono disposti su una circonferenza, e ciascuno di quelli invertibili è unito da una corda al proprio prodotto per a. In blu il ciclo che contiene 1, cioè le potenze di a; in ambra gli altri.':
    'The remainders modulo N are arranged on a circle, and each of the invertible ones is joined by a chord to its own product by a. In blue the cycle that contains 1, that is the powers of a; in amber the others.',
  'I cicli della moltiplicazione per a fra i resti modulo N':
    'The cycles of multiplication by a among the remainders modulo N',
  'Modulo N': 'Modulus N',
  'Fattore a': 'Factor a',
  'Il prodotto dell’ordine per il numero delle classi è sempre uguale al numero dei resti invertibili: è il teorema di Lagrange. Se N è primo, qualche valore di a ha per ordine N − 1, e i cicli si riducono a uno.':
    'The product of the order by the number of the cosets is always equal to the number of the invertible remainders: it is Lagrange’s theorem. If N is prime, some value of a has order N − 1, and the cycles are reduced to one.',
  // lab/experiments/eigenvectors.mjs
  'Gli autovettori di una matrice': 'The eigenvectors of a matrix',
  Autovalori: 'Eigenvalues',
  'Lunghezza dell’immagine': 'Length of the image',
  'Angolo fra vettore e immagine': 'Angle between vector and image',
  'L’immagine è il vettore nullo, perciò l’angolo con il vettore iniziale non è definito. Il vettore iniziale è un autovettore con autovalore 0.':
    'The image is the zero vector. The original vector is an eigenvector with eigenvalue 0 and the angle between the two vectors is undefined.',
  'Entro la tolleranza del grafico, l’immagine risulta proporzionale al vettore iniziale. Il fattore di proporzionalità fornisce una stima dell’autovalore, pari a circa {0}.':
    'Within the tolerance of the plot, the image is a multiple of the original vector. The scale factor gives an estimate of the corresponding eigenvalue, about {0}.',
  'Il vettore scelto non è un autovettore perché la sua immagine ha una direzione diversa. Le due rette sottili indicano le direzioni proprie della matrice.':
    'The vector and its image are not collinear. The two thin lines show the eigendirections of the matrix.',
  'Direzione del vettore': 'Direction of the vector',
  'La freccia blu rappresenta un vettore unitario e quella in ambra il risultato della moltiplicazione per la matrice. Mentre l’estremità della freccia blu percorre la circonferenza unitaria, l’altra ne traccia l’immagine. Il vettore iniziale è un autovettore se la sua immagine è un multiplo del vettore stesso, anche negativo o nullo.':
    'The blue arrow represents a unit vector and the amber arrow its image under the matrix. As the vector turns, the tip of the second arrow traces the image of the unit circle. The vector is an eigenvector when its image is a scalar multiple of it, including a negative multiple or zero.',
  'Un vettore e la sua immagine': 'A vector and its image',
  'Primo autovettore': 'First eigenvector',
  'Secondo autovettore': 'Second eigenvector',
  'Primo elemento diagonale': 'First diagonal element',
  'Secondo elemento diagonale': 'Second diagonal element',
  'Elemento fuori dalla diagonale': 'Element off the diagonal',
  'Quando gli elementi fuori diagonale sono nulli, gli assi coordinati individuano due direzioni proprie. Se inoltre i due elementi diagonali coincidono, la matrice è un multiplo dell’identità e ogni vettore non nullo è un autovettore. Al posto delle rette disegnate si potrebbe allora scegliere qualunque coppia di rette ortogonali passanti per l’origine.':
    'When the off-diagonal entries vanish, the two axes are eigendirections. If the diagonal entries are also equal, the matrix is a scalar multiple of the identity and every nonzero vector is an eigenvector. The two lines shown are then just one possible choice.',
  // lab/experiments/harmonics.mjs
  'Corda pizzicata': 'Plucked string',
  Costante: 'Constant',
  Rampa: 'Ramp',
  Impulso: 'Pulse',
  'Sintesi di un segnale mediante serie di Fourier': 'Composing a form with sinusoids',
  'Errore quadratico medio': 'Mean squared error',
  'Ultimo coefficiente': 'Last coefficient',
  'Massimo della somma': 'Maximum of the sum',
  'Nel primo grafico si confrontano il profilo scelto e la somma parziale della serie di Fourier. La curva in ambra rappresenta l’ultimo termine aggiunto. Nel secondo grafico le barre indicano i moduli dei primi quaranta coefficienti e il colore ambra distingue i termini già inclusi nella somma.':
    'The first plot compares the chosen profile with the partial sum of its Fourier series and shows the last term added in amber. The second plot gives the absolute values of the first forty coefficients, with those already included in the sum in amber.',
  Forma: 'Form',
  'Profilo del segnale e somma parziale della serie di Fourier': 'The form and the sum of the sinusoids',
  'I coefficienti': 'The coefficients',
  'Numero di sinusoidi': 'Number of sinusoids',
  'Al crescere dell’ordine n dell’armonica, i coefficienti non nulli decrescono come 1/n² per la corda pizzicata e come 1/n per la rampa e per il profilo costante. Alla ricostruzione dell’impulso, largo un decimo dell’intervallo, contribuiscono numerose armoniche dispari. I coefficienti delle armoniche pari si annullano per simmetria.':
    'For the plucked string the nonzero coefficients decay as 1/n², where n is the harmonic number. For the ramp and the constant profile they decay as 1/n. The pulse occupies a tenth of the interval. Many odd harmonics contribute to its sum, while the even coefficients vanish by symmetry.',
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
  // lab/experiments/mixture.mjs
  'Misura locale e stato ridotto': 'A choice at a distance',
  'Probabilità dei due esiti': 'Probabilities of the two outcomes',
  'Lunghezza della freccia': 'Length of the arrow',
  'Entropia del primo qubit': 'Entropy of the first qubit',
  'Entropia della coppia': 'Entropy of the pair',
  'Misurando i due qubit nella base di calcolo si ottiene 00 con probabilità p e 11 con probabilità 1 − p. Se si misura il secondo qubit lungo la direzione scelta, a ogni esito possibile corrisponde uno stato del primo. I dischi in ambra indicano questi stati e la loro area è proporzionale alla probabilità del rispettivo esito. Il vettore blu rappresenta lo stato ridotto del primo qubit, indipendente dalla scelta della direzione di misura.':
    'Measuring both qubits in the computational basis yields 00 with probability p and 11 with probability 1 − p. If only the second qubit is measured along the chosen direction, each possible outcome determines a state of the first qubit. The amber discs represent these states, with areas proportional to the outcome probabilities. The blue vector represents the reduced state of the first qubit.',
  'Sezione della sfera di Bloch con il vettore dello stato ridotto e la corda che congiunge i due stati condizionati':
    'Cross-section of the Bloch sphere showing the reduced state vector and the chord joining the two conditional states',
  'Direzione di misura sul secondo qubit': 'Measurement direction on the second qubit',
  'Probabilità di 00': 'Probability of 00',
  'Al variare della direzione di misura la corda ruota attorno all’estremità del vettore blu. Questo vettore è la media dei due vettori di Bloch associati agli esiti, ponderata con le rispettive probabilità. Per p = 1 lo stato della coppia è un prodotto e il primo qubit rimane in |0⟩ per qualunque direzione di misura sul secondo.':
    'As the measurement direction changes, the chord turns about the tip of the blue vector. The average of the two vectors, weighted by the outcome probabilities, stays fixed. At p = 1 the pair is in a product state and measuring the second qubit leaves the first in state |0⟩.',
  // lab/experiments/noise.mjs
  'Sistemi lineari binari in presenza di errori': 'A system with wrong equations',
  esatta: 'exact',
  '{0} incognite errate': '{0} wrong unknowns',
  'Equazioni errate': 'Wrong equations',
  'Probabilità di dieci equazioni esatte': 'Probability of ten exact equations',
  Eliminazione: 'Elimination',
  'Ricerca fra {0} possibilità': 'Search among {0} possibilities',
  'Ogni colonna è un’equazione in {0} incognite: le caselle blu sono i coefficienti uguali a 1, quella separata in basso è il termine noto, in ambra se vale 1 e in rosso se è errato. L’eliminazione usa le prime {1} equazioni indipendenti, la ricerca confronta con tutte le {2} ogni soluzione possibile.':
    'Every column is an equation in {0} unknowns: the blue cells are the coefficients equal to 1, the one separated at the bottom is the constant term, in amber if it is 1 and in red if it is wrong. Elimination uses the first {1} independent equations, the search compares every possible solution with all {2}.',
  'Le equazioni del sistema, una per colonna': 'The equations of the system, one for each column',
  'Nuove equazioni': 'New equations',
  'Probabilità di un errore': 'Probability of an error',
  'Con il 5% di errori l’eliminazione fallisce già in più di un terzo dei casi, mentre la ricerca riesce quasi sempre. Con duecento incognite l’eliminazione sarebbe ancora rapida e la ricerca impossibile.':
    'With 5% of errors elimination already fails in more than a third of the cases, while the search almost always succeeds. With two hundred unknowns elimination would still be rapid and the search impossible.',
  // lab/experiments/packets.mjs
  'Dispersione del pacchetto d’onda di un elettrone libero': 'A free electron',
  Tempo: 'Time',
  'Larghezza Δx': 'Width Δx',
  'Larghezza Δp': 'Width Δp',
  'Prodotto Δx Δp': 'Product Δx Δp',
  Ferma: 'Stop',
  'Nel primo grafico la curva blu rappresenta la densità di probabilità su un intervallo di 70 nm e il tratteggio la parte reale della funzione d’onda. La retta verticale indica la posizione della particella classica. Nel secondo grafico si legge la distribuzione dei numeri d’onda fra −8 e 8 nm⁻¹.':
    'In the first plot, which spans 70 nm, the blue curve represents the probability density and the dashed line the real part of the wave function. The vertical line marks the position of the classical particle. The second plot shows the distribution of wave numbers from −8 to 8 nm⁻¹.',
  'La densità di probabilità dell’elettrone': 'The probability density of the electron',
  'La distribuzione dei numeri d’onda': 'The distribution of the wave numbers',
  'Larghezza iniziale': 'Initial width',
  'Numero d’onda medio': 'Mean wave number',
  'Durante la propagazione le componenti più veloci del pacchetto precedono le altre, per cui le oscillazioni della parte reale della funzione d’onda diventano più fitte nella regione anteriore e più rade in quella posteriore. La distribuzione dei numeri d’onda resta invariata perché sulla particella non agiscono forze.':
    'As the packet propagates, its faster components move ahead of the others. The real part of the wave function therefore oscillates more rapidly in space at the front of the packet than at the back. In the absence of forces, the wave number distribution is unchanged.',
  // lab/experiments/parabola.mjs
  'Evoluzione di un pacchetto nel potenziale armonico': 'A packet in the parabola',
  periodi: 'periods',
  'Numero medio di quanti': 'Mean number of quanta',
  'Nel primo grafico la densità di probabilità è sovrapposta al profilo parabolico del potenziale e il punto indica la posizione della particella classica. Nel secondo si leggono le probabilità di occupazione dei livelli da 0 a {0}. Le lunghezze sono espresse in unità di √(ħ/mω) e le quantità di moto in unità di √(ħmω).':
    'The first plot superimposes the probability density on the parabolic potential. The dot marks the position of the classical particle. The second plot gives the probability of finding the oscillator in each level from 0 to {0}. The units of length and momentum are √(ħ/mω) and √(ħmω), respectively.',
  'La densità di probabilità del pacchetto': 'The probability density of the packet',
  'Distribuzione del numero di quanti': 'Distribution of the number of quanta',
  'Spostamento iniziale': 'Initial displacement',
  'Larghezza in unità della larghezza naturale': 'Width in units of the natural width',
  'Le probabilità di occupazione dei livelli restano costanti perché il potenziale è indipendente dal tempo. Se la larghezza iniziale coincide con quella dello stato fondamentale, il pacchetto è uno stato coerente e il numero di quanti segue la distribuzione di Poisson. Per una larghezza diversa, se il centro parte dalla posizione di equilibrio, la funzione d’onda è pari e contribuiscono soltanto i livelli pari.':
    'Since the potential is time independent, the occupation probabilities remain constant throughout the motion. If the initial width equals the ground-state width, the packet is a coherent state and the number of quanta follows a Poisson distribution. For any other width and zero initial displacement, the symmetry of the wave function excludes odd levels.',
  // lab/experiments/pendulums.mjs
  'Sensibilità del pendolo alle condizioni iniziali': 'Two almost equal pendulums',
  'Tempo trascorso': 'Time elapsed',
  'Distanza fra i due stati': 'Distance between the two states',
  'Primo istante campionato con distanza superiore a 1': 'First sample with distance above 1',
  'nessun superamento nell’intervallo simulato': 'never in the simulated interval',
  't ≈ {0}': 't ≈ {0}',
  'Due pendoli identici partono da posizioni angolari leggermente diverse e sono soggetti allo stesso smorzamento e alla stessa forza periodica. Il primo grafico riporta l’angolo in ascissa e la velocità angolare in ordinata. Il secondo mostra la distanza fra i due stati in funzione del tempo. Sulla scala logaritmica la distanza aumenta di un fattore cento fra una linea orizzontale e quella successiva più in alto.':
    'Two identical pendulums with the same damping and periodic driving force start at slightly different angles. In the phase plane the horizontal axis gives the angle and the vertical axis the angular velocity. The second plot shows how the distance between the states changes over time. Consecutive horizontal grid lines on the logarithmic scale differ by a factor of one hundred.',
  'Traiettorie dei due pendoli nel piano dell’angolo e della velocità angolare':
    'The trajectories of the two pendulums',
  'Distanza fra i due stati in funzione del tempo': 'The distance between the two states over time',
  'Ampiezza della forza': 'Amplitude of the force',
  'Differenza iniziale': 'Initial difference',
  'Con una forza debole lo smorzamento attenua la differenza iniziale e i due moti tendono a coincidere. Per un’ampiezza della forza pari a 1,2 la distanza cresce in alcuni intervalli con andamento quasi esponenziale. L’indicatore si riferisce al primo superamento della soglia 1 nell’intera simulazione, anche se in seguito la distanza torna al di sotto di 1. Riducendo di un fattore cento la differenza iniziale si può stimare di quanto si prolunghi la previsione.':
    'With weak driving, damping reduces the initial difference and the two motions tend to coincide. At a driving amplitude of 1.2 there are intervals in which the distance grows approximately exponentially. Compare the first threshold crossing times to estimate how much longer the motion remains predictable when the initial difference is reduced by a factor of one hundred.',
  // lab/experiments/radiation.mjs
  'Spettro di emissione del corpo nero': 'The spectrum of the black body',
  'Lunghezza d’onda del massimo': 'Peak wavelength',
  'Frazione di energia nel visibile': 'Fraction of energy in the visible range',
  'Wien rispetto a Planck': 'Wien compared with Planck',
  'Equipartizione rispetto a Planck': 'Equipartition compared with Planck',
  'Le tre curve descrivono lo spettro di emissione del corpo nero secondo le leggi di Planck e di Wien e il principio classico di equipartizione. Al variare della temperatura cambia anche la scala verticale, in modo che il massimo della curva di Planck rimanga alla stessa altezza sul grafico.':
    'The three curves give the blackbody emission spectrum predicted by Planck’s law, Wien’s law and the classical equipartition principle. As the temperature changes, the vertical scale adjusts to keep the peak of Planck’s curve at the same height.',
  'Spettri di emissione previsti dalle tre leggi': 'The spectrum predicted by the three laws',
  Temperatura: 'Temperature',
  'Lunghezza d’onda del confronto': 'Wavelength of the comparison',
  'La fascia chiara delimita la regione visibile dello spettro. Al tendere a zero della lunghezza d’onda, la previsione classica cresce senza limite ed esce dalla scala del grafico. Alle grandi lunghezze d’onda la curva classica si avvicina a quella di Planck, da cui si discosta invece la curva di Wien.':
    'The light band marks the visible spectrum. At short wavelengths the classical prediction grows without bound and goes off the scale. At long wavelengths the classical curve approaches Planck’s curve, while Wien’s curve departs from it.',
  // lab/experiments/ranks.mjs
  'Approssimazione di un’immagine a rango ridotto': 'An image with few terms',
  'Frazione conservata della norma al quadrato': 'Fraction of the squared norm',
  'Rango della matrice iniziale': 'Rank of the original matrix',
  'Numeri da conservare': 'Numbers to be kept',
  'Pixel dell’immagine': 'Pixels in the image',
  'L’immagine a sinistra è rappresentata da una matrice di {0} righe e {1} colonne. Le barre in basso indicano in ordine decrescente i valori singolari della matrice. Per ricostruire l’immagine a destra si sommano i termini della decomposizione associati ai valori singolari maggiori, indicati dalle barre piene.':
    'The image on the left is a matrix with {0} rows and {1} columns. The reconstruction on the right retains the terms associated with the largest singular values. The bars below show the singular values in decreasing order. Solid bars mark the terms included in the reconstruction.',
  Bande: 'Bands',
  Disco: 'Disc',
  'Punti a caso': 'Random points',
  'L’immagine di partenza e quella ricostruita': 'The starting image and the reconstructed one',
  'Valori singolari della matrice': 'Singular values of the matrix',
  'Numero dei termini': 'Number of terms',
  'La percentuale esprime la frazione della somma dei quadrati dei valori singolari che si conserva nella ricostruzione. Per ogni termine si memorizzano {0} numeri per una colonna e {1} per una riga, incorporando il valore singolare in uno dei due fattori. Con meno di {2} termini la ricostruzione richiede quindi meno numeri dell’immagine originale.':
    'The percentage gives the fraction of the sum of squared singular values retained in the reconstruction. Each term needs {0} numbers for a column and {1} for a row, with the singular value absorbed into one factor. Using fewer than {2} terms therefore requires fewer numbers than storing the original image.',
  // lab/experiments/resonance.mjs
  'Risonanza di uno spin in un campo magnetico': 'A spin in resonance',
  'Probabilità di 1': 'Probability of 1',
  'Massimo raggiungibile': 'Greatest attainable',
  'Velocità angolare': 'Angular speed',
  'Angolo percorso': 'Angle travelled',
  'Lo spin parte dal livello 0. Indicata con Ω la pulsazione di Rabi alla risonanza, il primo grafico mostra come varia fino al tempo 4π/Ω la probabilità di trovare lo spin nel livello 1. Nel secondo grafico si fissa la durata dell’impulso e si confrontano le probabilità finali al variare dello scarto dalla risonanza fra −6Ω e 6Ω.':
    'A spin initially in level 0 is driven by a pulse with resonant Rabi angular frequency Ω. The first plot follows the probability of finding the spin in level 1 up to time 4π/Ω. The second shows how the probability at the end of the pulse varies with detuning from −6Ω to 6Ω.',
  'Probabilità di occupazione del livello 1 nel tempo': 'The probability of level 1 in time',
  'Probabilità finale di occupazione del livello 1 in funzione dello scarto dalla risonanza':
    'The probability of level 1 as the frequency varies',
  'Scarto dalla risonanza': 'Detuning from resonance',
  'Durata dell’impulso': 'Pulse duration',
  'In risonanza un impulso di durata π/Ω trasferisce lo spin nel livello 1 con certezza, mentre un impulso di durata 2π/Ω lo riporta al livello 0. Nel secondo grafico, per uno scarto nullo dalla risonanza, la probabilità di occupare il livello 1 passa quindi dal 100% allo 0%.':
    'At resonance a pulse of duration π/Ω transfers the spin to level 1. Doubling the duration returns the spin to level 0. In the second plot, the probability peak at resonance for the first pulse therefore becomes a minimum for the second.',
  // lab/experiments/slits.mjs
  'Interferenza da due fenditure': 'Double-slit interference',
  'Schermo con i singoli arrivi': 'Screen with the single arrivals',
  Arrivi: 'Arrivals',
  'Distanza fra le frange': 'Distance between the fringes',
  'Contrasto delle frange': 'Contrast of the fringes',
  'Un arrivo alla volta': 'One arrival at a time',
  'All’aumentare del numero di particelle rivelate la distribuzione degli arrivi sullo schermo si avvicina al profilo teorico. Il contrasto delle frange dipende dal grado di sovrapposizione fra gli stati del rivelatore associati ai due cammini.':
    'As more particles are detected, the distribution of hits on the screen approaches the theoretical profile. Fringe contrast depends on the overlap between the detector states associated with the two paths.',
  'Distribuzione degli arrivi e profilo teorico': 'Counts and expected distribution',
  Azzera: 'Clear',
  'Angolo fra gli stati del rivelatore': 'Angle between detector states',
  'Distanza fra le fenditure': 'Distance between the slits',
  'Larghezza di ciascuna fenditura': 'Width of each slit',
  'Lunghezza d’onda': 'Wavelength',
  'Sulle fenditure incide un’onda piana e lo schermo si trova a un metro di distanza. Il profilo teorico è calcolato nell’approssimazione di campo lontano. Per un angolo di 0° gli stati del rivelatore coincidono e i due cammini sono indistinguibili. A 90° gli stati sono ortogonali e le frange scompaiono anche se nessuno legge il rivelatore.':
    'The model assumes a plane wave incident on the slits and uses the far-field approximation for a screen one metre away. At 0° the two detector states coincide and the paths are indistinguishable. At 90° the states are orthogonal and the fringes disappear even if the detector is never read out.',
  // lab/experiments/steps.mjs
  'Approssimazione di una rotazione mediante rotazioni alternate attorno a due assi': 'A rotation by steps',
  Distanza: 'Distance',
  'Limite teorico': 'Theoretical limit',
  'Probabilità di 0': 'Probability of 0',
  'Valore esatto': 'Exact value',
  'La rotazione di π attorno alla bisettrice di due assi si approssima alternando rotazioni attorno ai singoli assi. Sulla sfera di Bloch la curva in ambra descrive la traiettoria approssimata a partire da |0⟩ e il tratteggio quella esatta. Al variare del numero di passi da 1 a {0}, il secondo grafico confronta la distanza fra le due rotazioni con il limite superiore teorico, indicato dalla linea tratteggiata.':
    'A rotation by π about the bisector of two axes is approximated by alternating small rotations about each axis. Starting from |0⟩, the amber curve traces the approximate path on the Bloch sphere and the dashed line the exact path. For step counts from 1 to {0}, the second plot compares the distance between the rotations with its theoretical upper bound, shown as a dashed line.',
  'Traiettoria esatta e traiettoria approssimata sulla sfera di Bloch': 'The path of the state on the sphere',
  'Distanza dalla rotazione esatta in funzione del numero di passi':
    'Distance from the exact rotation as a function of the number of steps',
  'Numero dei passi': 'Number of steps',
  'Angolo fra i due assi': 'Angle between the two axes',
  'Se i due assi sono quasi paralleli, l’ordine delle rotazioni influisce poco sul risultato e già un solo passo dà una buona approssimazione. A parità di angolo fra gli assi, ogni volta che si raddoppia il numero dei passi si dimezza il limite superiore dell’errore.':
    'When the axes are nearly parallel, reversing the order of the rotations makes little difference and even one step gives a good approximation. For a fixed angle between the axes, doubling the number of steps halves the upper bound on the error.',
  // lab/experiments/wells.mjs
  'Dinamica di una particella in una doppia buca': 'A particle in two wells',
  'Separazione fra i livelli': 'Energy splitting',
  'Tempo fino al primo massimo': 'Time to the first maximum',
  'Probabilità a destra': 'Probability on the right',
  'Le due buche in cui si muove l’elettrone sono larghe un nanometro ciascuna e, quando i fondi sono alla stessa quota, hanno entrambe profondità di 1 eV. Nel primo grafico sono rappresentati il potenziale, i due livelli di energia più bassi e la densità di probabilità. Nel secondo si segue per due periodi la probabilità di trovare l’elettrone a destra.':
    'An electron moves in two wells, each one nanometre wide. With no offset both wells are 1 eV deep. The first plot shows the potential, the two lowest energy levels and the probability density. The second tracks the probability of finding the electron on the right over two periods.',
  'Il potenziale e la densità di probabilità': 'The potential and the probability density',
  'Probabilità di trovare l’elettrone nella metà destra in funzione del tempo':
    'The probability on the right in time',
  'Spessore della barriera': 'Thickness of the barrier',
  'Innalzamento del fondo della buca sinistra': 'Rise in the floor of the left well',
  'Fra le sovrapposizioni dei due autostati di energia più bassa, lo stato iniziale è quello che rende massima la probabilità di trovare l’elettrone a sinistra. La separazione fra i livelli determina il tempo necessario perché la probabilità a destra raggiunga il primo massimo. La durata della riproduzione rimane fissa anche quando cambia il periodo del moto. Alzando il fondo della buca sinistra si riduce la probabilità massima di passaggio.':
    'Of all superpositions of the two lowest energy eigenstates, the initial state is the one most likely to place the electron on the left. The time to the first maximum on the right depends on the energy splitting, while the animation duration stays fixed. Raising the floor of the left well reduces the maximum transfer probability.',
  // lab/lessons/check.mjs
  'Corretto.': 'Correct.',
  'Riga {0}. ': 'Line {0}. ',
  'Mantieni invariati sia il numero di qubit sia quello di bit classici del programma iniziale.':
    'Keep the same number of qubits and classical bits as in the initial program.',
  'Per l’esito {0} il programma dà una probabilità pari a {1}, mentre quella richiesta è {2}.':
    'For outcome {0} the program gives a probability of {1}, while the exercise requires {2}.',
  'Il programma assegna una probabilità positiva anche a esiti esclusi dall’esercizio.':
    'The program allows additional outcomes that the exercise rules out.',
  'Una misura intermedia o un reset ha generato più rami di esecuzione. Il correttore può confrontare gli stati finali soltanto se l’esecuzione segue un unico ramo.':
    'An intermediate measurement or a reset created several branches. To compare final states, the checker needs a single branch.',
  'Le probabilità nella base di calcolo coincidono con quelle richieste. Controlla le fasi relative fra le ampiezze.':
    'The probabilities match the requested ones, but the relative phases differ.',
  'Lo stato finale è diverso da quello richiesto.': 'The final state is different from the one required.',
  'In questo esercizio il circuito può contenere soltanto porte e barriere.':
    'For this exercise the circuit may contain only gates and optional barriers.',
  'Per l’ingresso |{0}⟩ lo stato in uscita differisce da quello richiesto.':
    'With the input |{0}⟩ the result is different from the one required.',
  'Il circuito trasforma correttamente ciascuno stato della base preso singolarmente. Applicato alla loro sovrapposizione uniforme, produce fasi relative diverse da quelle richieste.':
    'The transformation gives the required result for each basis state separately. For a superposition, the relative phases differ from the expected ones.',
  // lab/lessons/study.mjs
  'Probabilità dei risultati': 'Probabilities of the results',
  'LEZIONE {0}': 'LESSON {0}',
  'Puoi seguire le lezioni nell’ordine proposto o consultarle singolarmente. Aprendo un esempio nell’editor puoi eseguire l’intero programma oppure seguire passo per passo l’evoluzione dello stato.':
    'The lessons can be read individually or in the suggested order. Examples open in the editor, where you can run the entire program or examine each operation in turn.',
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
  'Letture consigliate per questa sezione': 'Suggested reading for this section',
  'Apri l’esperimento': 'Open the experiment',
  'Circuito {0}': 'Circuit {0}',
  Esegui: 'Run',
  'Al rallentatore': 'Slow motion',
  'Mostra lo svolgimento': 'Show the solution',
  'Nascondi lo svolgimento': 'Hide the solution',
  'Mostra una risposta commentata': 'Show an answer with comments',
  'Nascondi la risposta': 'Hide the answer',
  Esercizio: 'Exercise',
  Domanda: 'Question',
  Suggerimento: 'Hint',
  'Mostra la soluzione': 'Show the solution',
  'Nascondi la soluzione': 'Hide the solution',
  Comincia: 'Begin',
  Verifica: 'Check',
  Esempi: 'Examples',
  // lab/modules.mjs
  Fondamenti: 'Foundations',
  'Teoria classica della computazione': 'The classical foundations',
  'Macchine, linguaggi, complessità, informazione.': 'Machines, languages, complexity, information.',
  'Una macchina di Turing decide un problema se, per ogni ingresso, termina il calcolo con la risposta corretta. Per valutare il costo di un algoritmo si studia come varino il tempo di esecuzione e la memoria richiesta al crescere della lunghezza dell’ingresso. Le lezioni sull’informazione trattano la misura proposta da Shannon e il costo fisico della cancellazione di un bit.':
    'The Turing model characterises the class of decidable problems. For each algorithm that solves such a problem we can estimate the time and space it requires as a function of input length. The module also examines the physical cost of erasing a bit and Shannon’s measure of information.',
  Origini: 'Origins',
  'Origini della meccanica quantistica': 'From classical mechanics to quantum mechanics',
  'Stato, campo, probabilità, quanti, interpretazioni.':
    'State, field, probability, quanta, interpretations.',
  'Per descrivere lo spettro della radiazione in equilibrio termico, Planck introdusse nel calcolo gli elementi di energia. Gli scritti dei fisici dell’epoca permettono di seguire il dibattito sulla natura della luce e, più tardi, sull’interpretazione della meccanica quantistica.':
    'Planck introduced energy elements in his study of radiation in thermal equilibrium. Contemporary sources trace the debate over the nature of light and the competing interpretations of quantum theory.',
  Algebra: 'Algebra',
  'Algebra lineare e teoria dei gruppi': 'The algebra of quantum theory',
  'Numeri complessi, operatori, prodotto tensoriale, gruppi.':
    'Complex numbers, operators, tensor product, groups.',
  'La decomposizione spettrale di un operatore autoaggiunto associa a ciascun autovalore un sottospazio. Nella descrizione di una misura proiettiva, la proiezione dello stato su quel sottospazio permette di calcolare la probabilità dell’esito corrispondente. Per i sistemi composti da due parti, la decomposizione di Schmidt consente di stabilire se uno stato puro sia un prodotto o presenti entanglement.':
    'In a complex vector space, the spectral theorem relates the possible outcomes of a measurement to the eigenvalues of an operator. For a system with two parts, the Schmidt decomposition tells us when a pure state of the whole system can be written as a product of two states.',
  Meccanica: 'Mechanics',
  'Dinamica e quantizzazione dei sistemi fisici': 'From waves to energy levels',
  'Equazione di Schrödinger, barriere, livelli, spin.': 'Schrödinger’s equation, barriers, levels, spin.',
  'Le condizioni imposte agli estremi di una corda ne selezionano i modi di vibrazione. Un problema analogo si presenta nello studio degli stati legati in una buca di potenziale, dove le condizioni al contorno dell’equazione di Schrödinger determinano i livelli di energia. Lo spin dell’elettrone offre un esempio di sistema a due livelli con cui si può rappresentare un qubit.':
    'Boundary conditions select the modes of a vibrating string and, in the Schrödinger equation for a potential well, determine the energies of the bound states. The two components of an electron’s spin state provide a first physical example of a qubit.',
  Fenomeni: 'Phenomena',
  'Il qubit e i fenomeni di interferenza': 'From phenomena to the qubit',
  'Onde, cammini e ambiente.': 'Waves, paths and environment.',
  'Alle uscite di un interferometro si sommano le ampiezze associate ai due cammini. Al variare della fase relativa cambiano le probabilità di rivelazione. Il contrasto diminuisce quando l’interazione con l’ambiente rende distinguibili i cammini.':
    'When the paths of an interferometer meet again, the detection probabilities depend on the relative phase of the amplitudes. If the environment retains information about the path taken, the interference fringes lose contrast.',
  Matematica: 'Mathematics',
  'Stati, operatori e misure': 'The mathematical tools',
  'Vettori, matrici, prodotto tensoriale.': 'Vectors, matrices, tensor product.',
  'Per calcolare lo stato finale di un registro si applicano al vettore iniziale le matrici delle porte nell’ordine in cui agiscono sui qubit. Dai quadrati dei moduli delle ampiezze si ricavano le probabilità degli esiti nella base di calcolo, da confrontare con le frequenze osservate nelle misure simulate.':
    'The ordered product of the gate matrices determines the final amplitudes. We can compare the resulting probabilities with the frequencies observed in repeated simulated measurements, including measurements on multi-qubit registers.',
  Circuiti: 'Circuits',
  'Circuiti quantistici e calcolo reversibile': 'From the qubit to the program',
  'Circuiti, reversibilità, Deutsch–Jozsa.': 'Circuits, reversibility, Deutsch–Jozsa.',
  'Un circuito reversibile permette di calcolare i valori di una funzione su una sovrapposizione di ingressi. Negli algoritmi di Deutsch e di Deutsch–Jozsa, se si sa che la funzione è costante oppure bilanciata, basta una sola interrogazione per stabilire quale dei due casi si presenti.':
    'A network of reversible gates can evaluate a function on a superposition of inputs. In the Deutsch and Deutsch–Jozsa algorithms, a single query distinguishes constant functions from balanced ones under the promise that the function belongs to one of these two classes.',
  'Stringhe nascoste': 'Hidden strings',
  'Complessità degli algoritmi a oracolo': 'Information hidden in a function',
  'Bernstein–Vazirani e Simon.': 'Bernstein–Vazirani and Simon.',
  'Nel problema di Bernstein–Vazirani ogni interrogazione classica può fornire un bit della stringa cercata, mentre all’algoritmo quantistico basta una sola interrogazione per determinarla per intero. Il problema di Simon offre un secondo esempio in cui si confrontano i costi dei due modelli al crescere della lunghezza dell’ingresso.':
    'In the Bernstein–Vazirani problem, each classical query can supply one bit of the unknown string, whereas the quantum algorithm determines the entire string with a single query. Simon’s problem provides a second example of how the costs of the two models compare as the input length increases.',
  'Fourier e Shor': 'Fourier and Shor',
  'Trasformata di Fourier e algoritmo di Shor': 'From periodicity to Shor',
  'Trasformata di Fourier, periodo, frazioni continue, RSA.':
    'Fourier transform, period, continued fractions, RSA.',
  'Lo studio della trasformata di Fourier quantistica e delle frazioni continue introduce gli strumenti matematici impiegati nell’algoritmo di Shor. Gli esempi numerici riguardano il caso di RSA.':
    'The circuit of the Fourier transform, the search for a period, the continued fractions that derive it from the reading and the decryption of an RSA message, with numbers small enough to follow every step.',
  'La ricerca quantistica': 'Quantum search',
  'Ricerca e amplificazione di ampiezza.': 'Search and amplitude amplification.',
  'Nell’algoritmo di Grover il vettore di stato descrive una rotazione in un piano. Poiché a ogni iterazione l’angolo aumenta di una quantità costante, si può calcolare dopo quante iterazioni convenga misurare il registro. La generalizzazione di questo procedimento permette di aumentare la probabilità di successo di altri algoritmi.':
    'Each iteration of Grover’s algorithm rotates the state vector in a plane. The angle of rotation determines how many iterations to perform before measuring the register. The same geometry applies to amplifying the success probability of other algorithms.',
  Protocolli: 'Protocols',
  'Comunicazione quantistica e correzione degli errori': 'Communicating and protecting',
  'BB84, codifica superdensa, teletrasporto, codici.': 'BB84, superdense coding, teleportation, codes.',
  'Nel teletrasporto quantistico il destinatario ricava dai due bit ricevuti dal mittente quale correzione applicare al proprio qubit. Nei codici quantistici la scelta della correzione dipende dagli esiti di un insieme di misure di controllo. Questi esiti costituiscono la sindrome e non rivelano lo stato codificato.':
    'In quantum teleportation, the recipient uses two bits from the sender to choose a correction for the receiving qubit. In a quantum code, a syndrome measurement supplies the information needed to correct errors without revealing the encoded state.',
  'Crittografia post-quantistica': 'Resisting a quantum computer',
  'Cifrari esposti, reticoli, equazioni con errori.': 'Exposed ciphers, lattices, equations with errors.',
  'La transizione agli standard post-quantistici pone esigenze diverse per lo scambio delle chiavi e per la firma digitale. Alle lezioni sulle costruzioni basate sui reticoli segue un confronto fra il calcolo quantistico e la sua simulazione su un calcolatore classico, da cui prende avvio la discussione conclusiva della tesi di Church–Turing.':
    'The transition to post-quantum standards calls for a distinction between key establishment and digital signatures. The module introduces lattice-based constructions and revisits the Church–Turing thesis in the light of the comparison between classical simulation and quantum computation.',
  Premesse: 'Premises',
  Teoria: 'Theory',
  'Calcolo quantistico': 'Quantum computing',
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
  'Nel circuito le porte in ambra agiscono soltanto sulle fasi, mentre quelle in blu combinano o scambiano le ampiezze.':
    'In the circuit, amber marks gates that change only phases and blue marks gates that combine or exchange amplitudes.',
  'Il corso comprende altri 87 esperimenti, raccolti in ':
    'The course includes 87 further experiments, collected in ',
  '.': ' (in Italian).',
  // lab/page/layout.mjs
  'Mostra le lezioni': 'Show the lessons',
  'Allarga il disegno': 'Widen the drawing',
  // lab/page/main.mjs
  '// Il circuito prepara una coppia di Bell e misura entrambi i qubit.\n\n// I due qubit si trovano inizialmente nello stato |00⟩.\nqubit[2] q;\n// Il registro classico conserva gli esiti delle misure.\nbit[2] c;\n\n// H prepara q[1] in una sovrapposizione con ampiezze uguali.\nh q[1];\n// La CNOT inverte q[0] nella sola componente in cui q[1] vale 1.\ncx q[1], q[0];\n// Gli esiti 00 e 11 hanno entrambi probabilità 1/2.\nc = measure q;\n':
    '// The circuit prepares a Bell pair and measures both qubits.\n\n// The two qubits start in state |00⟩.\nqubit[2] q;\n// The classical register stores the measurement outcomes.\nbit[2] c;\n\n// H prepares q[1] in a superposition with equal amplitudes.\nh q[1];\n// CNOT flips q[0] only in the component where q[1] is 1.\ncx q[1], q[0];\n// Outcomes 00 and 11 each have probability 1/2.\nc = measure q;\n',
  'Se prosegui, perderai le modifiche al programma. Per salvarle, annulla l’operazione e scarica il file.':
    'Continuing will discard your changes to the program. To keep them, cancel this action and download the file.',
  'Apri il laboratorio in una scheda separata.': 'Open the laboratory in a separate tab.',
  'Questa pagina non consente di avviare il laboratorio al suo interno.':
    'The laboratory cannot start within this page.',
  // lab/page/run.mjs
  'Eseguito il programma su {0} in {1}. Con «Passo» puoi ripercorrerlo dall’inizio.':
    'Ran the program on {0} in {1}. Select “Step” to follow it from the start.',
  'Il circuito mostra le modifiche apportate al programma. Per calcolare i nuovi risultati, seleziona «Esegui».':
    'The circuit is up to date. Select “Run” to compute the results.',
  // lab/page/sharing.mjs
  'circuito.qasm': 'circuit.qasm',
  'Il programma è troppo lungo per essere incluso nel collegamento. Puoi conservarne una copia scaricando il file.':
    'The program is too long to share as a link. Download the file to save it.',
  'Il collegamento copiato apre il programma nell’editor.':
    'The copied link opens the program in the editor.',
  'Puoi copiare il collegamento dalla barra degli indirizzi.': 'You can copy the link from the address bar.',
  // lab/page/steps.mjs
  'Passo {0} di {1}. ': 'Step {0} of {1}. ',
  'Segui l’esito {0}': 'Follow outcome {0}',
  // lab/page/story.mjs
  ' e ': ' and ',
  'La porta lascia invariato lo stato corrente.': 'The gate leaves the current state unchanged.',
  'La porta moltiplica tutte le ampiezze per lo stesso fattore di fase. Questa fase globale lascia invariate le probabilità degli esiti di qualunque misura.':
    'All amplitudes acquire the same global phase, which leaves the probabilities of every measurement unchanged.',
  'La porta modifica la fase di più di quattro componenti, fra cui {0}, conservando i moduli delle ampiezze e quindi le probabilità nella base di calcolo.':
    'The phase changes for more than four components, including {0}. Probabilities in the computational basis stay the same.',
  'La porta modifica la fase di {0} senza alterare i moduli delle ampiezze. Le probabilità nella base di calcolo restano quindi invariate.':
    'The phase change affects {0} and leaves probabilities in the computational basis unchanged.',
  'Il numero di ampiezze non nulle rimane pari a {0}.': 'The number of nonzero amplitudes remains {0}.',
  'Il numero di ampiezze non nulle passa da {0} a {1}.':
    'The number of nonzero amplitudes changes from {0} to {1}.',
  ' Per effetto della porta, ciascuno dei qubit {0} risulta entangled con il resto del registro.':
    ' After the gate, each of the qubits {0} is entangled with the rest of the register.',
  ' Per effetto della porta, il qubit {0} risulta entangled con il resto del registro.':
    ' After the gate, qubit {0} is entangled with the rest of the register.',
  ' L’operazione elimina l’entanglement di {0} con il resto del registro.':
    ' The operation removes the entanglement of {0} with the rest of the register.',
  'All’inizio dell’esecuzione tutti i qubit del registro sono nello stato |0⟩.':
    'At the start of the run each qubit is in state |0⟩.',
  'La condizione sui bit classici non è soddisfatta, perciò il simulatore omette l’operazione.':
    'The operation is skipped because the condition on the classical bits is not satisfied.',
  'La misura di {0} dà {1} con certezza e lascia invariato lo stato.':
    'Measuring {0} gives {1} with certainty and leaves the state unchanged.',
  'La misura di {0} ha dato {1}. Prima della misura la probabilità di ottenere {2} non superava lo 0,05%.':
    'Measuring {0} gave {1}. Before the measurement, the probability of obtaining {2} was at most 0.05%.',
  'La misura di {0} ha dato {1}, esito che aveva probabilità {2} subito prima della misura. Lo stato successivo si ottiene conservando le sole componenti compatibili con l’esito e normalizzando il vettore risultante.':
    'Measuring {0} gives {1}, an outcome whose probability before measurement was {2}. To obtain the new state, keep the components compatible with the outcome and normalise the resulting vector.',
  'Il reset riporta il qubit {0} nello stato |0⟩.': 'After the reset, qubit {0} is in state |0⟩.',
  'L’istruzione {0} {1}. {2}': 'The instruction {0} {1}. {2}',
  // lab/views/amplitudes.mjs
  'Ampiezze diverse da zero: {0} su {1}.': 'Amplitudes other than zero: {0} of {1}.',
  ' La figura mostra i {0} stati di base più probabili al termine del passo. La probabilità complessiva degli stati omessi è {1}.':
    ' Showing the {0} most probable final states. Probability outside this view: {1}.',
  'Il raggio del disco indica il modulo dell’ampiezza, il cui quadrato dà la probabilità espressa in percentuale. La freccia e il colore indicano la fase dell’ampiezza, misurata in senso antiorario a partire dalla semiretta orizzontale diretta verso destra.':
    'The radius of the disc represents the magnitude of the amplitude. The arrow and colour indicate its phase, measured anticlockwise from the positive horizontal axis. The percentage gives the probability, equal to the squared magnitude.',
  // lab/views/bonds.mjs
  'Questa vista è disponibile per registri fino a {0} qubit.':
    'This view is available for registers of up to {0} qubits.',
  'Informazione mutua fra coppie di qubit': 'Mutual information between pairs of qubits',
  'Entropia dei singoli qubit': 'Single-qubit entropies',
  'Il numero accanto a ogni linea indica in bit l’informazione mutua fra i due qubit collegati. Per una coppia di Bell vale due bit, mentre per due bit classici può valere al più un bit. Poiché lo stato dell’intero registro è puro, un’entropia positiva indica che il singolo qubit è entangled con il resto del registro.':
    'Since the whole register is in a pure state, a qubit with positive entropy is entangled with the rest of the register. The number beside each line gives the mutual information in bits between the two qubits it joins. For two classical bits the mutual information is at most one bit, while for a Bell pair it is two bits.',
  // lab/views/interference.mjs
  'nessun contributo': 'no contribution',
  'un solo contributo': 'a single contribution',
  'si cancellano': 'they cancel out',
  'si rinforzano': 'they reinforce each other',
  'si rinforzano in parte': 'they partly reinforce each other',
  'sono perpendicolari': 'they are perpendicular',
  'si cancellano in parte': 'they partly cancel out',
  'da ': 'from ',
  'Seleziona «Passo» per vedere come si sommano i contributi a ciascuna ampiezza in uscita.':
    'Select “Step” to examine the contributions to each amplitude after the operation.',
  'Ogni freccia colorata rappresenta il prodotto di un’ampiezza in ingresso per il corrispondente elemento della matrice. Quando i contributi sono più di uno, la freccia tratteggiata ne indica la somma, ossia l’ampiezza in uscita.':
    'Each coloured arrow represents an input amplitude multiplied by the corresponding matrix element. The dashed arrow shows the sum of these contributions, the new amplitude.',
  ' Dei {0} stati interessati dall’operazione, la figura ne mostra {1}.':
    ' The operation affects {0} states and the plot shows {1}.',
  // lab/views/matrix.mjs
  'Le colonne corrispondono agli stati in ingresso e le righe a quelli in uscita. In entrambi i casi l’ordine è ':
    'Columns correspond to input states and rows to output states. In both cases the order is ',
  'Seleziona «Passo» per esaminare la matrice della porta o i proiettori della misura.':
    'Select “Step” to examine the gate matrix or the measurement projectors.',
  'Il proiettore associato a ciascun esito conserva le componenti del vettore di stato compatibili con quell’esito e annulla le altre. La probabilità dell’esito è il quadrato della norma del vettore proiettato.':
    'Each measurement outcome has a projector that retains the components compatible with that outcome and sets the others to zero. The squared norm of the resulting vector gives the outcome probability.',
  'Per riportare il qubit nello stato |0⟩, l’istruzione reset esegue una misura e applica la porta X soltanto se l’esito è 1.':
    'The reset instruction measures the qubit and applies X if the outcome is 1. In either case the qubit ends in state |0⟩.',
  'probabilità ': 'probability ',
  'La porta {0} {1}.': 'Gate {0} {1}.',
  ' La porta lascia invariati i vettori della base per i quali almeno un controllo non è soddisfatto.':
    ' The gate acts as the identity on basis states that do not satisfy the controls.',
  'La matrice completa è disponibile per porte che agiscono al massimo su tre qubit. La porta selezionata ne coinvolge di più.':
    'This gate acts on more than three qubits. The full matrix is shown for gates on up to three qubits.',
  // lab/views/outcomes.mjs
  'Ordine delle cifre: ': 'Order of the digits: ',
  'Bit letto: ': 'Bit read: ',
  Esito: 'Outcome',
  'Probabilità esatta': 'Exact probability',
  'Su ': 'Out of ',
  Ripetizioni: 'Repetitions',
  'Poiché il programma non registra esiti di misura, le probabilità riportate si riferiscono a una misura di tutti i qubit alla fine dell’esecuzione.':
    'The program records no measurement outcomes. The probabilities refer to measuring all qubits at the end of the run.',
  'Ripetizioni ': 'Repetitions ',
  'Ripeti il campione': 'Draw again',
  'Per ciascun esito la barra indica la probabilità calcolata e il tratto che l’accompagna la frequenza relativa nel campione. Per ricavare la frequenza relativa si divide il numero di occorrenze dell’esito per il numero di ripetizioni.':
    'The bar represents the calculated probability of each outcome. The accompanying mark shows the relative frequency in the sample, obtained by dividing the number of occurrences of the outcome by the number of repetitions.',
  '{0} esiti possibili': '{0} possible outcomes',
  'L’asse orizzontale riporta il valore intero di ciascuna sequenza binaria. Gli esiti più probabili sono ':
    'The horizontal axis gives the integer value of each binary string. The most likely outcomes are ',
  // lab/views/spheres.mjs
  'stato puro': 'pure state',
  'stato massimamente misto': 'maximally mixed state',
  'stato misto, vettore di lunghezza {0}': 'mixed state, vector length {0}',
  'Il polo nord rappresenta lo stato |0⟩. Alle direzioni + e +i corrispondono sovrapposizioni di |0⟩ e |1⟩ con ampiezze di uguale modulo e fase relativa rispettivamente di 0° e 90°. Per uno stato puro dell’intero registro, un vettore che termina all’interno della sfera indica che il qubit è entangled con il resto del registro.':
    'The north pole represents state |0⟩. The + and +i directions correspond to superpositions of |0⟩ and |1⟩ with equal amplitude magnitudes and relative phases of 0° and 90°, respectively. Since the register is in a pure state, a vector shorter than the sphere’s radius indicates entanglement between the qubit and the rest of the register.',
};
