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
  // common/offline.mjs
  'La copia per l’uso senza rete non è disponibile. Puoi continuare a leggere online.':
    'The offline copy is unavailable. You can continue reading online.',
  'Il libro e il laboratorio sono pronti per l’uso senza rete.':
    'The book and the laboratory are ready for offline use.',
  'Preparazione della copia per l’uso senza rete. Lascia aperta la pagina fino al termine.':
    'Preparing the offline copy. Keep this page open until it is ready.',
  // common/theme-button.mjs
  'Tema scuro': 'Dark theme',
  'Tema chiaro': 'Light theme',
  // figures/algebra/bases.mjs
  'Una retta, un piano e lo spazio tridimensionale generati aggiungendo un vettore indipendente a ogni passo':
    'A line, a plane and three-dimensional space generated by adding one independent vector at each step',
  'Vettori indipendenti': 'Independent vectors',
  Combinazione: 'Combination',
  'I multipli del vettore azzurro, che è diverso da zero, formano una retta. Il vettore color ambra ha lo stesso verso e lunghezza pari a una volta e mezzo quella del primo.':
    'The multiples of the nonzero blue vector form a line. The amber vector points the same way and is one and a half times as long.',
  'I due vettori azzurri formano una base del piano che generano. Il vettore color ambra ha in questa base un’unica coppia di coordinate, 0,8 e 0,7.':
    'The two blue vectors form a basis for the plane they span. In this basis the amber vector has a unique pair of coordinates, 0.8 and 0.7.',
  'Con il terzo vettore, esterno al piano, si ottiene una base dello spazio tridimensionale. Le coordinate del vettore color ambra sono ora 1, 0,3 e 0,6.':
    'The third vector lies outside the plane and completes a basis of three-dimensional space. The amber vector now has coordinates 1, 0.3 and 0.6.',
  'Coordinate dello stesso vettore nella base canonica e in una base obliqua':
    'Coordinates of the same vector in the standard basis and in an oblique basis',
  Vettore: 'Vector',
  'Vettori della base': 'Vectors of the basis',
  'Nella base canonica le coordinate 4 e 5 del vettore color ambra si leggono lungo gli assi della griglia, a partire dall’origine.':
    'In the standard basis the coordinates 4 and 5 of the amber vector are read along the grid axes from the origin.',
  'Sommando al vettore (2, 1) il doppio di (1, 2) si ottiene ancora (4, 5). Nella base obliqua lo stesso vettore ha dunque coordinate 1 e 2.':
    'Adding twice (1, 2) to (2, 1) gives (4, 5) again. The same vector therefore has coordinates 1 and 2 in the oblique basis.',
  'Interpolazione di tre punti mediante la somma di tre polinomi di secondo grado':
    'Interpolation through three points by adding three quadratic polynomials',
  'Variabile x': 'Variable x',
  'Il polinomio evidenziato assume il valore {0} per x = {1} e si annulla nelle altre due ascisse assegnate. Il suo contributo modifica quindi una sola delle tre ordinate.':
    'The highlighted polynomial takes the value {0} at x = {1} and vanishes at the other two nodes. It therefore contributes to just one of the three prescribed values.',
  'La parabola color ambra è il grafico della somma dei tre polinomi. Nella base di Lagrange le sue coordinate coincidono con le ordinate assegnate, {0}, {1} e {2}.':
    'The amber parabola is the graph of the sum of the three polynomials. Its coordinates in the Lagrange basis are the prescribed values {0}, {1} and {2}.',
  // figures/algebra/beads.mjs
  'Moto di tre perline su un filo teso e scomposizione nei tre modi normali':
    'Motion of three beads on a taut string and its decomposition into three normal modes',
  'Se si sposta soltanto la prima perlina e la si lascia libera, il moto che ne segue è la sovrapposizione dei tre modi normali. Poiché le frequenze sono diverse, la forma del filo varia nel tempo.':
    'Displacing only the first bead and releasing it excites a superposition of all three normal modes. Their different frequencies make the shape of the string change over time.',
  'Nel primo modo le tre perline si muovono nello stesso verso e quella centrale ha l’ampiezza maggiore. La pulsazione è la più bassa delle tre, pari a {0} ω₀.':
    'In the first mode all three beads move in the same direction and the middle bead has the largest amplitude. The angular frequency is the lowest of the three, {0} ω₀.',
  'Nel secondo modo, di pulsazione {0} ω₀, la perlina centrale rimane ferma e quelle esterne oscillano in opposizione di fase.':
    'In the second mode, with angular frequency {0} ω₀, the centre bead remains at rest and the outer beads oscillate in opposite phase.',
  'Nel terzo modo la perlina centrale si muove in verso opposto alle due esterne. La pulsazione raggiunge il valore più alto, {0} ω₀.':
    'In the third mode the middle bead moves in the opposite direction to the outer two. The angular frequency reaches its highest value, {0} ω₀.',
  // figures/algebra/bits.mjs
  'Eliminazione di Gauss nella matrice completa di un sistema di quattro equazioni sul campo di due elementi':
    'Gaussian elimination on the augmented matrix of four equations over the two-element field',
  'Ogni colonna in rilievo indica un 1 nella matrice completa. Nella prima colonna gli 1 occupano le righe 1, 2 e 4, che corrispondono alle equazioni in cui compare la prima incognita.':
    'Each raised block marks a 1 in the augmented matrix. The ones in the first column occupy rows 1, 2 and 4, the equations containing the first unknown.',
  'Sommando la prima riga alla seconda e alla quarta, modulo 2, si elimina da entrambe la prima incognita. La terza e la quarta riga ora coincidono.':
    'Adding the first row to the second and fourth modulo 2 eliminates the first unknown from both. The third and fourth rows now coincide.',
  'La somma della seconda riga con ciascuna delle altre elimina la seconda incognita da tutte e tre. Nelle ultime due righe rimane soltanto x₄.':
    'Adding the second row to each of the others eliminates the second unknown from all three. Only x₄ remains in the last two rows.',
  'Sommando la terza riga alla prima e alla quarta si ottengono x₁ + x₃ = 1, x₂ + x₃ = 1 e x₄ = 1. La quarta riga si annulla e x₃ rimane libera.':
    'Adding the third row to the first and fourth gives x₁ + x₃ = 1, x₂ + x₃ = 1 and x₄ = 1. The fourth row vanishes and x₃ is free.',
  'Un sottospazio delle stringhe di tre bit e il suo complemento ortogonale ai vertici del cubo':
    'A subspace of three-bit strings and its orthogonal complement at the vertices of a cube',
  'I soli multipli di 110 nel campo di due elementi sono 000 e 110. I due vertici evidenziati formano quindi un sottospazio di dimensione 1.':
    'The only multiples of 110 over the two-element field are 000 and 110. The highlighted vertices thus form a one-dimensional subspace.',
  'Per essere ortogonale a 110 una stringa deve avere le prime due cifre uguali. Fra le quattro stringhe che soddisfano la condizione compare 110, che è dunque ortogonale a sé stessa.':
    'A string is orthogonal to 110 if its first two digits agree. One of the four such strings is 110 itself, so this vector is orthogonal to itself.',
  'Il complemento ortogonale del sottospazio generato da 111 comprende le stringhe con un numero pari di 1. L’unico vertice comune ai due sottospazi è ora 000.':
    'The orthogonal complement of the subspace spanned by 111 consists of strings with an even number of ones. The only vertex common to the two subspaces is now 000.',
  'Il complemento ortogonale del sottospazio nullo comprende tutti gli otto vertici. Come nei casi precedenti, moltiplicando le cardinalità dei due sottospazi si ottiene 8.':
    'The orthogonal complement of the zero subspace contains all eight vertices. As before, the two subspace sizes multiply to 8.',
  'Il codice a ripetizione di tre bit sul cubo delle stringhe':
    'The three-bit repetition code on the cube of the strings',
  'I vertici opposti 000 e 111 rappresentano le due parole del codice. Poiché differiscono in tutte e tre le posizioni, la loro distanza di Hamming è 3.':
    'Opposite vertices 000 and 111 represent the codewords. They differ in all three positions, so their Hamming distance is 3.',
  'I tre spigoli che partono da 000 conducono alle stringhe 100, 010 e 001, ciascuna delle quali differisce da 000 in una sola posizione.':
    'The three edges from 000 lead to 100, 010 and 001. Each string differs from 000 in one position.',
  'I tre vertici adiacenti a 111 sono 011, 101 e 110. I due gruppi di quattro vertici sono disgiunti, perciò in presenza di un solo errore la parola più vicina è quella trasmessa.':
    'The three neighbours of 111 are 011, 101 and 110. The two sets of four vertices are disjoint, so after a single error the nearest codeword is the one sent.',
  // figures/algebra/chain.mjs
  'Evoluzione delle probabilità di 0 e 1 in una catena di Markov a due stati':
    'Evolution of the probabilities of 0 and 1 in a two-state Markov chain',
  'Il bit ha inizialmente valore 0 con probabilità 1. Per questo motivo la sola colonna in rilievo è quella di sinistra.':
    'Initially the bit is 0 with probability 1, so only the left-hand column rises above the base.',
  'Dopo un passo la probabilità che il bit valga ancora 0 è del {0}. Lo scarto rispetto alla probabilità di equilibrio di 2/3 si riduce al 70% di quello iniziale.':
    'After one step the probability that the bit is still 0 is {0}. The gap from the equilibrium probability of 2/3 falls to 70% of its initial size.',
  'A ogni passo lo scarto si moltiplica per 0,7. Dopo tre passi la probabilità di osservare 0 è del {0}.':
    'Each step multiplies the gap by 0.7. After three steps the probability of observing 0 is {0}.',
  'Dopo dieci passi la probabilità di ottenere 0 scende al {0}. Lo scarto da 2/3 è ormai inferiore al 3% di quello iniziale.':
    'After ten steps the probability of 0 is {0}. Its distance from 2/3 is now less than 3% of the initial gap.',
  'Dopo trenta passi la probabilità di 0 è circa il {0}. Alla precisione indicata, le due colonne coincidono con le componenti dell’autovettore stazionario (2/3, 1/3).':
    'After thirty steps the probability of 0 is about {0}. To the precision shown, the two columns agree with the components of the stationary eigenvector (2/3, 1/3).',
  // figures/algebra/complex.mjs
  'Due numeri complessi e il loro prodotto': 'Two complex numbers and their product',
  'Primo fattore': 'First factor',
  'Secondo fattore': 'Second factor',
  Prodotto: 'Product',
  'asse reale': 'real axis',
  'A partire dal semiasse reale positivo, gli argomenti dei due fattori misurano 35° e 70° in senso antiorario. I moduli sono rispettivamente 0,9 e 1,2.':
    'Measured anticlockwise from the positive real axis, the two arguments are 35° and 70°. The moduli are 0.9 and 1.2 respectively.',
  'Per ottenere l’argomento del prodotto si ruota di 35° il secondo vettore. Sommando i due angoli si ottiene {0}°.':
    'Rotating the second vector by 35° gives the argument of the product. The two angles add up to {0}°.',
  'La rotazione ha conservato la lunghezza 1,2 del secondo vettore. Moltiplicandola per 0,9 si ottiene il modulo del prodotto, pari a {0}.':
    'The rotation has preserved the length 1.2 of the second vector. Multiplying it by 0.9 gives the modulus of the product, {0}.',
  'Proiezione di un vettore in rotazione uniforme sull’asse reale e andamento della parte reale nel tempo':
    'Projection of a uniformly rotating vector onto the real axis and the real part as a function of time',
  tempo: 'time',
  'Numero complesso': 'Complex number',
  'Parte reale': 'Real part',
  'All’istante iniziale il vettore è diretto lungo il semiasse reale positivo. La parte reale coincide quindi con il modulo.':
    'Initially the vector points along the positive real axis, so its real part equals its modulus.',
  'Dopo un quarto di periodo il vettore giace sull’asse immaginario. La sua proiezione sull’asse reale si annulla.':
    'After a quarter period the vector lies on the imaginary axis. Its projection onto the real axis vanishes.',
  'Al termine del primo giro la parte reale ha compiuto un’oscillazione completa ed è tornata al valore massimo.':
    'By the end of the first turn the real part has completed one oscillation and returned to its maximum.',
  'Durante il secondo giro la curva color ambra ripete il profilo del primo. Il periodo dell’oscillazione coincide con il tempo che il vettore impiega a compiere una rotazione completa.':
    'During the second turn the amber curve repeats its first cycle. The period of the oscillation is the time the vector takes to complete one turn.',
  'Le radici ottave dell’unità e la somma delle loro potenze':
    'The eighth roots of unity and the sum of their powers',
  potenze: 'powers',
  somma: 'sum',
  'Disponendo in successione i vettori delle otto radici si ottiene un ottagono regolare. L’ultimo vertice coincide con il punto di partenza, quindi la somma è nulla.':
    'Placing the eight root vectors head to tail gives a regular octagon. The last vertex coincides with the starting point, so the sum is zero.',
  'Elevando al quadrato le otto radici si ottengono due volte le quattro radici quarte dell’unità. La spezzata percorre due volte il contorno del quadrato e la somma rimane nulla.':
    'Squaring the eight roots gives each fourth root of unity twice. The path traces the square twice and the sum remains zero.',
  'L’elevamento al cubo permuta le otto radici. Il nuovo ordine produce una spezzata a stella che si chiude ancora nel punto di partenza.':
    'Cubing permutes the eight roots. In the new order the vectors trace a star that closes at the starting point.',
  'Per l’esponente 0 gli otto vettori sono tutti uguali a 1 e la somma vale 8. Si avrebbe lo stesso risultato scegliendo come esponente un multiplo di 8.':
    'For exponent 0 all eight vectors equal 1 and their sum is 8. Any multiple of 8 as exponent would give the same result.',
  // figures/algebra/ellipse.mjs
  'Immagini di tre vettori unitari per una trasformazione che manda la circonferenza unitaria in un’ellisse':
    'Images of three unit vectors under a transformation that maps the unit circle to an ellipse',
  'primo asse': 'first axis',
  'secondo asse': 'second axis',
  Immagine: 'Image',
  'Tutte le immagini': 'All the images',
  'L’immagine del primo vettore della base canonica ha lunghezza {0} e forma un angolo di {1} con il vettore iniziale. La trasformazione ne modifica quindi anche la direzione.':
    'The image of the first standard basis vector has length {0} and makes an angle of {1} with the original vector. The transformation thus changes its direction as well.',
  'A 45° il vettore unitario è un autovettore. La sua immagine ha lo stesso verso e lunghezza {0}, pari al semiasse maggiore dell’ellisse.':
    'At 45° the unit vector is an eigenvector. Its image points the same way and has length {0}, the length of the semimajor axis of the ellipse.',
  'Il vettore unitario a 135° è ortogonale al precedente ed è anch’esso un autovettore. La sua immagine ha lunghezza {0}, pari al semiasse minore.':
    'The unit vector at 135° is perpendicular to the previous one and is also an eigenvector. Its image has length {0}, the length of the semiminor axis.',
  // figures/algebra/functions.mjs
  'La densità di probabilità su 8, 16 e 64 intervalli': 'The probability density on 8, 16 and 64 intervals',
  posizione: 'position',
  'Gli otto intervalli corrispondono agli otto stati di base di tre qubit. L’area di ogni colonna è la probabilità di trovare la particella nell’intervallo corrispondente.':
    'The eight intervals correspond to the eight basis states of three qubits. The area of each bar gives the probability of finding the particle in that interval.',
  'Con 16 intervalli la larghezza di ciascuna colonna si dimezza. La sua altezza, ottenuta dividendo la probabilità per la larghezza, rappresenta la densità media sul nuovo intervallo.':
    'With 16 intervals each bar is half as wide. Dividing the probability by the width gives the bar height, the mean density over the new interval.',
  'Con sei qubit si distinguono 64 intervalli. I gradini più stretti riproducono con maggiore precisione il profilo della densità continua.':
    'Six qubits distinguish 64 intervals. The narrower steps follow the continuous density profile more closely.',
  'Tre gaussiane di area unitaria e medie di una funzione calcolate usando ciascuna gaussiana come peso':
    'Three unit-area Gaussians used as weights to average a function',
  Posizione: 'Position',
  'Con la gaussiana di deviazione standard 0,2 contribuiscono alla media anche valori della funzione lontani dal centro. La media pesata vale circa {0}.':
    'With a Gaussian of standard deviation 0.2, values of the function far from the centre still contribute to the weighted mean of about {0}.',
  'Riducendo la deviazione standard a 0,1 si raddoppia l’altezza del picco senza modificarne l’area. La media pesata scende a circa {0}.':
    'Reducing the standard deviation to 0.1 doubles the peak height while preserving its area. The weighted mean falls to about {0}.',
  'Con una deviazione standard di 0,05 la media vale circa {0}. Al tendere a zero della larghezza, la media converge a 0,5, il valore della funzione nel centro comune delle gaussiane.':
    'With a standard deviation of 0.05 the mean is about {0}. As the width tends to zero the mean converges to 0.5, the value of the function at the common centre of the Gaussians.',
  'Una funzione d’onda prima e dopo una misura di posizione':
    'A wave function before and after a measurement of position',
  'Sulla curva della funzione d’onda le linee tratteggiate delimitano la regione controllata dal rivelatore, fra le ascisse 0,1 e 0,4.':
    'The dashed lines on the wave function plot delimit the region covered by the detector, from 0.1 to 0.4.',
  'La curva color ambra rappresenta il quadrato del modulo della funzione d’onda. L’area sottesa fra le due linee è la probabilità di rivelazione, pari al {0}.':
    'The amber curve shows the squared modulus of the wave function. The area beneath it between the two lines gives the detection probability, {0}.',
  'Dopo la rivelazione la funzione d’onda si annulla fuori dall’intervallo. Moltiplicando la parte rimasta per {0} si riporta a 1 l’integrale del quadrato del modulo.':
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
  'Con la sola armonica fondamentale, la media del quadrato dello scarto dalla costante 1 è pari al {0}.':
    'With the fundamental alone the mean squared deviation from the constant 1 is {0}.',
  'Poiché i coefficienti delle armoniche pari si annullano, il secondo termine della somma è la terza armonica. L’errore quadratico medio scende al {0}.':
    'Since the even harmonics have zero coefficients, the second term is the third harmonic. The mean squared error falls to {0}.',
  'Aggiungendo la quinta armonica si ottiene la somma di tre termini. La curva oscilla intorno a 1 con un errore quadratico medio del {0}.':
    'Adding the fifth harmonic gives the three-term sum. The curve oscillates about 1 with a mean squared error of {0}.',
  'Con dieci termini l’errore quadratico medio scende al {0}. Vicino agli estremi il massimo supera ancora 1 di circa il 18%, ma la regione in cui si osserva questo eccesso si restringe.':
    'With ten terms the mean squared error falls to {0}. Near the endpoints the peak still overshoots 1 by about 18%, but the region of overshoot shrinks.',
  'Moduli e fasi dei coefficienti di Fourier di una successione di otto valori sottoposta a due traslazioni cicliche':
    'Magnitudes and phases of the Fourier coefficients of an eight-term sequence under two cyclic shifts',
  Successione: 'Sequence',
  Moduli: 'Moduli',
  Fasi: 'Phases',
  'Le prime tre colonne azzurre rappresentano i valori 1, 2 e 1 della successione, seguiti da cinque zeri. Le colonne color ambra indicano i moduli dei coefficienti di Fourier.':
    'The first three blue columns represent the values 1, 2 and 1, followed by five zeros. The amber columns show the magnitudes of the Fourier coefficients.',
  'La traslazione di un posto verso destra lascia invariati i moduli. Per ciascun coefficiente non nullo la fase varia di un angolo proporzionale all’indice della frequenza.':
    'Shifting one place to the right preserves the magnitudes. The phase of each nonzero coefficient changes by an angle proportional to its frequency index.',
  'Al secondo spostamento ciascuna lancetta ruota dello stesso angolo del passo precedente. Dai soli moduli dei coefficienti non si può distinguere la successione traslata da quella iniziale.':
    'On the second shift each pointer turns through the same angle as before. The magnitudes alone cannot distinguish the shifted sequence from the original.',
  'Larghezze di una distribuzione gaussiana in posizione e della corrispondente distribuzione dei numeri d’onda':
    'Widths of a Gaussian position distribution and the corresponding wave number distribution',
  'Numero d’onda': 'Wave number',
  'Le deviazioni standard delle due distribuzioni sono Δx = {0} e Δk = {1}. Ciascun segmento si estende per una deviazione standard da ogni lato del centro.':
    'The two standard deviations are Δx = {0} and Δk = {1}. Each segment extends one standard deviation on either side of the centre.',
  'Dimezzando la dispersione delle posizioni fino a Δx = {0}, raddoppia quella dei numeri d’onda, che raggiunge Δk = {1}.':
    'Halving the spread in position to Δx = {0} doubles the spread in wave number to Δk = {1}.',
  'Alla distribuzione più larga in posizione, con Δx = {0}, corrisponde la più stretta in numero d’onda, con Δk = {1}. In tutti e tre i casi il prodotto vale 1/2.':
    'The broadest position distribution, with Δx = {0}, corresponds to the narrowest wave number distribution, with Δk = {1}. In all three cases the product is 1/2.',
  'Due sinusoidi che coincidono negli undici punti di campionamento, estremi compresi':
    'Two sinusoids that agree at eleven sample points including the endpoints',
  'I punti suddividono l’intervallo in dieci parti uguali. La sinusoide azzurra li attraversa tutti nel corso di un’oscillazione completa.':
    'The sample points divide the interval into ten equal parts. The blue sinusoid passes through all of them in one complete cycle.',
  'La sinusoide color ambra compie nove oscillazioni e parte con pendenza opposta. Poiché i valori campionati coincidono, per distinguere le due onde occorrono altre informazioni sulle frequenze presenti.':
    'The amber sinusoid completes nine cycles and starts with the opposite slope. Since the sample values coincide, distinguishing the waves requires further information about the frequencies present.',
  // figures/algebra/induction.mjs
  'Piano ortogonale a un autovettore di una matrice simmetrica e costruzione di una base di autovettori':
    'Plane orthogonal to an eigenvector of a symmetric matrix and construction of an eigenbasis',
  'primo autovettore': 'first eigenvector',
  Autovettori: 'Eigenvectors',
  'Vettore qualsiasi': 'Arbitrary vector',
  Immagini: 'Images',
  'L’immagine color ambra del primo autovettore è allineata con il vettore azzurro. Il rapporto fra le lunghezze è qui pari all’autovalore positivo, circa {0}.':
    'The amber image of the first eigenvector lies along the blue vector. Here the ratio of their lengths equals the positive eigenvalue, approximately {0}.',
  'Per la simmetria della matrice, l’immagine di ogni vettore ortogonale al primo autovettore rimane ortogonale a esso. Il vettore verde e la sua immagine giacciono perciò nello stesso piano.':
    'Symmetry of the matrix ensures that the image of any vector perpendicular to the first eigenvector remains perpendicular to it. The green vector and its image therefore lie in the same plane.',
  'Restringendo la trasformazione al piano si trovano due autovettori ortogonali, di autovalori {0} e circa {1}. Insieme al primo formano una base ortogonale dello spazio.':
    'Restricting the map to the plane gives two orthogonal eigenvectors with eigenvalues {0} and approximately {1}. Together with the first they form an orthogonal basis of the space.',
  // figures/algebra/mappings.mjs
  'Rotazione di un triangolo e dilatazione orizzontale applicate in ordine inverso nelle due immagini':
    'Rotation and horizontal stretching of a triangle in opposite orders',
  'Prima la rotazione': 'Rotation first',
  'Prima la dilatazione': 'Stretch first',
  'I due triangoli iniziali hanno entrambi base 1 e altezza 0,7. Le trasformazioni sono le stesse nei due casi, ma cambia l’ordine di applicazione.':
    'Both initial triangles have base 1 and height 0.7. The two transformations are the same in both cases but their order differs.',
  'A sinistra si applica una rotazione di 90°, a destra una dilatazione orizzontale di fattore {0}.':
    'The left triangle rotates through 90° and the right triangle stretches horizontally by a factor of {0}.',
  'Dopo la seconda operazione il triangolo a sinistra ha larghezza {0} e altezza 1, quello a destra ha altezza {1} e larghezza 0,7. Le aree coincidono, le forme sono diverse.':
    'After the second operation the left triangle has width {0} and height 1, while the right has height {1} and width 0.7. The areas agree but the shapes differ.',
  'Immagini del quadrato unitario per tre trasformazioni con determinante positivo, negativo e nullo':
    'Images of the unit square under transformations with positive, negative and zero determinant',
  'Prima colonna': 'First column',
  'Seconda colonna': 'Second column',
  'Le due colonne della prima matrice determinano i lati del parallelogramma. Il determinante è positivo e coincide con l’area, pari a {0}.':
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
  'La riflessione rispetto all’asse orizzontale porta il vettore di sinistra a {0}. A destra si riflette rispetto all’asse inclinato e si ottiene l’angolo {1}.':
    'Reflection in the horizontal axis takes the vector on the left to {0}. On the right, reflection in the inclined axis gives an angle of {1}.',
  'Dopo la seconda riflessione il vettore forma con l’orizzontale un angolo di {0} a sinistra e di {1} a destra. Invertendo l’ordine delle riflessioni si inverte il verso della rotazione di 45°.':
    'After the second reflection the angles to the horizontal are {0} on the left and {1} on the right. Reversing the order of the reflections reverses the direction of the 45° rotation.',
  // figures/algebra/mixtures.mjs
  'La matrice densità di un qubit e la probabilità dell’esito + quando le coerenze si riducono':
    'The density matrix of a qubit and the probability of the outcome + as the coherences diminish',
  'probabilità di +': 'probability of +',
  'Per lo stato + tutti e quattro gli elementi della matrice densità valgono 1/2. Una misura nella base degli stati + e − dà quindi l’esito + con certezza.':
    'For the state + all four density matrix entries equal 1/2. A measurement in the basis of + and − therefore gives + with certainty.',
  'Quando gli elementi fuori diagonale si riducono a 1/4, la probabilità di ottenere + scende al {0}. Le probabilità di 0 e 1, date dagli elementi diagonali, restano entrambe pari a 1/2.':
    'Reducing the off-diagonal entries to 1/4 lowers the probability of + to {0}. The diagonal entries still give equal probabilities of 1/2 for 0 and 1.',
  'Quando le coerenze si annullano, la matrice descrive una miscela in parti uguali degli stati 0 e 1. La probabilità di ottenere + è del {0} e in ogni base ortonormale i due esiti sono equiprobabili.':
    'Once the coherences vanish, the matrix describes an equal mixture of states 0 and 1. The probability of + is {0}, and the two outcomes are equally likely in every orthonormal basis.',
  'Tre preparazioni di uno stesso stato misto rappresentate da corde della sfera di Bloch':
    'Three preparations of the same mixed state represented by chords of the Bloch sphere',
  'Il vettore di Bloch ha lunghezza 1/2. Il suo estremo cade all’interno della sfera e rappresenta dunque uno stato misto.':
    'The Bloch vector has length 1/2. Its endpoint lies inside the sphere and therefore represents a mixed state.',
  'Gli estremi del diametro parallelo al vettore rappresentano i due autostati della matrice densità. Nella miscela i loro pesi sono rispettivamente il {0} e il {1}.':
    'The ends of the diameter parallel to the vector represent the two eigenstates of the density matrix. Their weights in the mixture are {0} and {1} respectively.',
  'Il vettore termina nel punto medio della corda perpendicolare. Una miscela in parti uguali degli stati ai due estremi dà quindi la stessa matrice densità.':
    'The vector ends at the midpoint of the perpendicular chord. Mixing the states at the endpoints in equal proportions therefore gives the same density matrix.',
  'Sulla corda verticale i pesi sono il {0} e il {1}. Le tre preparazioni danno la stessa matrice densità e quindi le stesse probabilità per ogni misura sul qubit.':
    'On the vertical chord the weights are {0} and {1}. All three preparations give the same density matrix and hence the same probabilities for every measurement on the qubit.',
  'Traccia parziale sui blocchi della matrice densità di due qubit per ricavare lo stato del primo':
    'Partial trace over the blocks of a two-qubit density matrix to obtain the state of the first qubit',
  'Le sole ampiezze non nulle sono quelle di 00, 01 e 10, tutte uguali. I loro prodotti danno i nove elementi della matrice densità di valore 1/3.':
    'Only the amplitudes of 00, 01 and 10 are nonzero, and all three are equal. Their products give the nine density matrix entries of value 1/3.',
  'La riga e la colonna di ciascun blocco fissano i due indici del primo qubit. Sulla diagonale interna al blocco coincidono gli indici del secondo, sui quali si esegue la somma.':
    'The block row and column fix the two indices of the first qubit. Along the diagonal within a block the second-qubit indices agree, and we sum over these indices.',
  'Le tracce dei blocchi danno 2/3 in alto a sinistra e 1/3 nelle altre tre posizioni della matrice ridotta. In uno stato puro con la stessa diagonale il modulo delle coerenze sarebbe circa {0}.':
    'The block traces give 2/3 at the top left of the reduced matrix and 1/3 in the other three positions. In a pure state with the same diagonal the coherences would have magnitude about {0}.',
  // figures/algebra/products.mjs
  'Le matrici di due operatori e quella del loro prodotto tensoriale, a blocchi':
    'The matrices of two operators and that of their tensor product, in blocks',
  'Se su ciascun qubit agisce l’identità, il prodotto tensoriale è l’identità di ordine quattro. Solo i quattro elementi diagonali valgono 1.':
    'When the identity acts on each qubit, their tensor product is the four-dimensional identity. Only the four diagonal entries are 1.',
  'Con la porta H sul primo qubit e l’identità sul secondo, ciascun blocco è la matrice identità moltiplicata per l’elemento corrispondente di H, circa 0,71 o −0,71.':
    'With H on the first qubit and the identity on the second, each block is the identity times the corresponding entry of H, approximately 0.71 or −0.71.',
  'Se si ruota soltanto il secondo qubit, la matrice di rotazione compare nei due blocchi diagonali. Gli altri due blocchi sono nulli.':
    'Rotating only the second qubit puts the same rotation matrix in both diagonal blocks. The two off-diagonal blocks vanish.',
  'Quando agiscono entrambe le porte, ogni blocco è la matrice di rotazione moltiplicata per un elemento di H. Il segno negativo in basso a destra inverte i segni dell’intero blocco.':
    'When both gates act, each block is the rotation matrix times an entry of H. The negative entry at the bottom right of H reverses every sign in that block.',
  'Ampiezze di uno stato di due qubit al variare delle basi locali fino alle basi di Schmidt':
    'Amplitudes of a two-qubit state as the local bases rotate into the Schmidt bases',
  'Nelle basi iniziali le ampiezze di 00, 01 e 10 valgono circa {0} ciascuna. L’ampiezza di 11 è nulla.':
    'In the initial bases the amplitudes of 00, 01 and 10 are each about {0}. The amplitude of 11 is zero.',
  'Dopo una rotazione di 15,9° di entrambe le basi, le due ampiezze fuori diagonale scendono a circa {0} e quella in alto a sinistra sale a circa {1}.':
    'After both bases rotate by 15.9°, the off-diagonal amplitudes fall to about {0} and the top left amplitude rises to about {1}.',
  'A 31,7° si annullano le ampiezze fuori diagonale. I due elementi diagonali valgono circa {0} e {1}. I loro valori assoluti sono i coefficienti di Schmidt.':
    'At 31.7° the off-diagonal amplitudes vanish. The diagonal entries are approximately {0} and {1}. Their absolute values are the Schmidt coefficients.',
  'Ranghi di Schmidt per i sette tagli fra qubit consecutivi di un registro di otto qubit':
    'Schmidt ranks at the seven cuts between consecutive qubits of an eight-qubit register',
  'In uno stato prodotto il rango di Schmidt è 1 per ogni taglio. Per gli otto qubit bastano quindi {0} ampiezze, due per qubit.':
    'For a product state the Schmidt rank is 1 at every cut. The eight qubits therefore require just {0} amplitudes, two per qubit.',
  'Per la sovrapposizione delle due stringhe di tutti 0 e di tutti 1, ciascun taglio ha rango 2. Le matrici associate agli otto qubit contengono in totale {0} elementi.':
    'For a superposition of the all-zero and all-one strings each cut has rank 2. The matrices for the eight qubits contain {0} entries in total.',
  'Con i ranghi indicati, il numero di elementi sale a {0}. Un qubit inserito fra due tagli di rango 4 richiede due matrici di ordine quattro, ossia altri 32 elementi.':
    'With the ranks shown the entry count rises to {0}. An extra qubit with rank 4 on either side requires two four-by-four matrices, adding 32 entries.',
  'Per uno stato generico il rango raddoppia a ogni taglio fino a raggiungere 16 al centro. La rappresentazione matriciale richiede allora {0} elementi, più delle 256 ampiezze dello stato.':
    'For a generic state the rank doubles at successive cuts towards the centre, where it reaches 16. The matrix representation then takes {0} entries, more than the 256 state amplitudes.',
  // figures/algebra/projections.mjs
  'Distanza del punto (3, 2) da tre punti dell’asse orizzontale e proiezione ortogonale sull’asse':
    'Distances from (3, 2) to three points on the horizontal axis and the orthogonal projection onto that axis',
  Direzione: 'Direction',
  'Quando il vettore color ambra termina all’ascissa 1,2, il segmento tratteggiato che ne congiunge l’estremo al punto (3, 2) ha lunghezza circa {0}.':
    'When the amber vector ends at 1.2 on the horizontal axis, the dashed line from its tip to (3, 2) has length about {0}.',
  'Portando l’ascissa a 4,2 si supera il piede della perpendicolare. La distanza dal punto (3, 2) è ora circa {0}.':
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
  'La proiezione del secondo vettore sul primo ha lunghezza circa {0}. È la componente da sottrarre per ottenere un vettore ortogonale al primo.':
    'The projection of the second vector onto the first has length about {0}. Subtracting this component will leave a vector perpendicular to the first.',
  'Sottratta la proiezione, il residuo è ortogonale al primo vettore. L’indipendenza dei due vettori iniziali garantisce che il residuo sia diverso da zero.':
    'After subtracting the projection the residual is perpendicular to the first vector. Independence of the original vectors ensures that it is nonzero.',
  'La norma del residuo vale circa {0}. Dividendo il residuo per questa norma si ottiene il secondo vettore della base ortonormale.':
    'The norm of the residual is about {0}. Dividing by this norm gives the second vector of the orthonormal basis.',
  'Scarti verticali di quattro misure da tre rette e confronto fra le somme dei quadrati degli scarti':
    'Vertical residuals for four measurements and three lines, with a comparison of the sums of squared residuals',
  'Istante della misura': 'Instant of the measurement',
  'La retta orizzontale ha per ordinata la media delle quattro misure. La somma dei quadrati degli scarti, rappresentati dai segmenti color ambra, vale {0}.':
    'The horizontal line lies at the mean of the four measurements. The amber segments represent the residuals, whose squares sum to {0}.',
  'La retta y = 1 + x passa per tre dei quattro punti. La somma dei quadrati si riduce a {0}, il quadrato dello scarto dell’unico punto esterno alla retta.':
    'The line y = 1 + x passes through three of the four points. The sum of squares falls to {0}, the squared residual of the one point off the line.',
  'Per la retta y = 0,9 + 0,9x tutti gli scarti sono diversi da zero. La somma dei loro quadrati raggiunge tuttavia il minimo di {0}.':
    'For the line y = 0.9 + 0.9x all four residuals are nonzero. Their sum of squares nevertheless reaches its minimum of {0}.',
  // figures/algebra/rotations.mjs
  'Evoluzione dei fattori di fase di tre autostati di energia 1, 2 e 3,5':
    'Time evolution of the phase factors of three energy eigenstates with energies 1, 2 and 3.5',
  energia: 'energy',
  'Al tempo iniziale i tre fattori di fase valgono 1. Le frecce si sovrappongono e l’operatore di evoluzione coincide con l’identità.':
    'At time zero all three phase factors equal 1. The arrows coincide and the evolution operator is the identity.',
  'Al tempo 0,6 le frecce hanno percorso in senso orario angoli proporzionali alle rispettive energie. La lunghezza di ciascuna è rimasta unitaria.':
    'At time 0.6 the arrows have turned clockwise through angles proportional to their respective energies. Each still has unit length.',
  'Al tempo 2π le prime due frecce hanno compiuto uno e due giri rispettivamente. La terza, dopo tre giri e mezzo, punta in verso opposto.':
    'At time 2π the first two arrows have made one and two turns respectively. After three and a half turns the third points the other way.',
  'Al tempo 4π le tre frecce hanno compiuto rispettivamente due, quattro e sette giri. Tutti i fattori di fase valgono di nuovo 1 e l’operatore di evoluzione torna a essere l’identità.':
    'At time 4π the arrows have made two, four and seven turns respectively. All phase factors return to 1 and the evolution operator is again the identity.',
  'Rotazione del vettore di Bloch attorno alla bisettrice fra gli assi x e z':
    'Rotation of the Bloch vector about the bisector of the x and z axes',
  'Il vettore di Bloch dello stato 0 punta lungo l’asse z e forma un angolo di 45° con l’asse di rotazione, indicato in verde.':
    'The Bloch vector of state 0 points along the z axis and makes a 45° angle with the green rotation axis.',
  'Dopo un quarto di giro il vettore forma ancora un angolo di 45° con l’asse verde. Durante la rotazione il suo estremo descrive una circonferenza.':
    'After a quarter turn the vector still makes a 45° angle with the green axis. Its tip traces a circle during the rotation.',
  'Dopo mezzo giro il vettore punta lungo l’asse x e rappresenta lo stato +. Sullo stato iniziale la porta H produce lo stesso risultato a meno di una fase globale.':
    'After half a turn the vector points along the x axis and represents the + state. Applying H to the initial state gives the same result up to a global phase.',
  'Dopo un giro completo la matrice di evoluzione è −I. Il vettore di stato cambia segno, mentre il vettore di Bloch torna nella posizione iniziale.':
    'After a full turn the evolution matrix is −I. The state vector changes sign while the Bloch vector returns to its initial position.',
  'Approssimazione di una rotazione sulla sfera di Bloch mediante rotazioni alternate attorno agli assi z e x':
    'Approximating a Bloch sphere rotation by alternating rotations about the z and x axes',
  'Con un solo passo, la rotazione attorno a z lascia invariato il vettore iniziale. Dopo la rotazione attorno a x la probabilità di leggere 0 è del {0}, a fronte del 50% previsto dal calcolo esatto.':
    'With one step the rotation about z leaves the initial vector unchanged. The rotation about x then takes it to a point where the probability of reading 0 is {0}, compared with the exact 50%.',
  'Con due passi si dimezza l’angolo di ciascuna rotazione attorno a z e a x. La probabilità finale di leggere 0 sale al {0}.':
    'Taking two steps halves the angle of each rotation about z and x. The final probability of reading 0 rises to {0}.',
  'Con quattro passi gli archi color ambra seguono più da vicino la circonferenza verde. La probabilità di leggere 0 raggiunge il {0}.':
    'With four steps the amber arcs follow the green circle more closely. The probability of reading 0 reaches {0}.',
  'Con otto passi la probabilità di leggere 0 è il {0}. Lo scarto dal valore esatto del 50% è ormai di circa mezzo punto percentuale.':
    'With eight steps the probability of reading 0 is {0}. The gap from the exact 50% is now about half a percentage point.',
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
  'Quattro cammini di un calcolo in due passi con esiti 0 e 1':
    'Four paths in a two-step computation with outcomes 0 and 1',
  'Nel modello non deterministico un esito è possibile se almeno un cammino lo raggiunge. Qui due cammini conducono a 0 e due a 1.':
    'In the nondeterministic model an outcome is possible if at least one path reaches it. Here two paths lead to 0 and two to 1.',
  'Nel modello probabilistico i quattro cammini sono equiprobabili. Sommando le probabilità dei due cammini che conducono allo stesso esito si ottiene il {0} per ciascun esito.':
    'In the probabilistic model all four paths are equally likely. Adding the probabilities of the two paths leading to each outcome gives {0} for each.',
  'Nel calcolo quantistico si sommano le ampiezze. Per l’esito 1 l’ampiezza negativa, in rosso, annulla quella positiva, per cui la misura dà 0 con certezza.':
    'In a quantum computation the amplitudes add. For outcome 1 the negative amplitude, in red, cancels the positive one, so the measurement gives 0 with certainty.',
  sì: 'yes',
  'Riduzione di un problema di decisione A a un problema B':
    'Reduction of a decision problem A to a problem B',
  Traduttore: 'Translator',
  'Solutore di B': 'Solver of B',
  'istanza di A': 'instance of A',
  'istanza di B': 'instance of B',
  risposta: 'answer',
  'Per decidere se un’istanza di A ammetta risposta affermativa si dispone di un algoritmo che risolve B.':
    'The aim is to decide whether an instance of A has a positive answer using an algorithm that solves B.',
  'Il traduttore costruisce un’istanza di B che ammette risposta affermativa se e solo se la ammette l’istanza di A.':
    'The translator constructs an instance of B whose answer is yes if and only if the answer to the original instance of A is yes.',
  'La risposta del solutore di B vale anche per l’istanza di A. Se entrambe le operazioni richiedono tempo polinomiale, la loro composizione risolve A in tempo polinomiale.':
    'The solver’s answer for B also applies to the original instance of A. If both operations take polynomial time, their composition solves A in polynomial time.',
  'Probabilità di errore del voto a maggioranza in prove indipendenti':
    'Probability of a majority error in independent trials',
  'In una singola prova l’algoritmo dà una risposta errata con probabilità 1/3, pari a circa il {0}.':
    'In a single trial the algorithm gives a wrong answer with probability 1/3, or about {0}.',
  'Su tre prove indipendenti la maggioranza sbaglia se almeno due risposte sono errate. La probabilità di errore scende così al {0}.':
    'In three independent trials the majority is wrong if at least two answers are wrong. This reduces the error probability to {0}.',
  'Su 41 prove occorrono almeno 21 risposte errate perché la maggioranza sbagli. La probabilità di questo evento è circa l’{0} e decresce esponenzialmente al crescere del numero di prove.':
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
  'Alla probabilità iniziale di successo del {0} corrisponde un angolo di {1} fra il vettore di stato e la direzione |A⟩ degli insuccessi.':
    'The initial success probability of {0} corresponds to an angle of {1} between the state vector and the failure direction |A⟩.',
  'Dopo la prima iterazione l’angolo è il triplo di quello iniziale e misura {0}. Il quadrato del suo seno dà la nuova probabilità di successo, pari al {1}.':
    'After the first iteration the angle has tripled to {0}. Its squared sine gives the new success probability of {1}.',
  'Alla seconda iterazione l’angolo raggiunge {0}. Il vettore di stato ha appena superato la direzione |B⟩ dei successi e la probabilità di successo è del {1}.':
    'At the second iteration the angle reaches {0}. The state vector has moved just past the success direction |B⟩ and the probability of success is {1}.',
  'Crescita del numero di interrogazioni classiche e quantistiche nel problema di Simon':
    'Growth of classical and quantum query counts for Simon’s problem',
  Classico: 'Classical',
  Quantistico: 'Quantum',
  'Le curve descrivono gli ordini di crescita a meno di fattori costanti. Per n = 4 le due funzioni di confronto, 2^(n/2) e n, valgono entrambe 4.':
    'The curves show growth rates up to constant factors. At n = 4 the two reference functions, 2^(n/2) and n, both equal 4.',
  'Per stringhe di 8 bit l’ordinata della curva classica è {0}, quella della curva quantistica è {1}.':
    'For 8-bit strings the classical curve has height {0} and the quantum curve has height {1}.',
  'A 12 bit le ordinate sono rispettivamente {0} e {1}. A ogni aumento di due bit il valore sulla curva classica raddoppia, mentre quello sulla curva quantistica aumenta di due.':
    'At 12 bits the respective values are {0} and {1}. Each additional pair of bits doubles the classical value and adds two to the quantum value.',
  // figures/concepts/protection.mjs
  'Ampiezze in uscita dalla CNOT a confronto con quelle di due copie dello stato di controllo':
    'Output amplitudes of a CNOT compared with those of two copies of the control state',
  'Con il bersaglio inizialmente in |0⟩, la CNOT riproduce sul bersaglio il valore del controllo nella base di calcolo. Se il controllo è in |0⟩, la coppia rimane in |00⟩.':
    'With the target initially in |0⟩, the CNOT copies a computational basis value from the control to the target. For a control in |0⟩ the pair remains in |00⟩.',
  'Se il controllo è in |1⟩, la CNOT inverte il bersaglio e trasforma |10⟩ in |11⟩.':
    'For a control in |1⟩ the CNOT flips the target, taking |10⟩ to |11⟩.',
  'Se il controllo è in |+⟩, la CNOT produce uno stato di Bell in cui soltanto |00⟩ e |11⟩ hanno ampiezza diversa da zero.':
    'For a control in |+⟩ the CNOT produces a Bell state in which only |00⟩ and |11⟩ have nonzero amplitudes.',
  'Con due copie di |+⟩ le quattro ampiezze sarebbero tutte pari a 1/2. La fedeltà fra questo stato e lo stato di Bell è del {0} e si calcola come quadrato del modulo del loro prodotto scalare.':
    'Two copies of |+⟩ would give the four amplitudes of 1/2 shown here. The fidelity, the squared magnitude of the inner product between this state and the Bell state, is {0}.',
  'Le ampiezze dei quattro stati di Bell': 'The amplitudes of the four Bell states',
  'Ampiezza +1/√2': 'Amplitude +1/√2',
  'Ampiezza −1/√2': 'Amplitude −1/√2',
  'Applicando H al primo qubit di |00⟩ e poi la CNOT con quel qubit come controllo si ottiene Φ⁺. Nella base di calcolo i soli esiti possibili sono 00 e 11, equiprobabili.':
    'Applying H to the first qubit of |00⟩ and then a CNOT with that qubit as control gives Φ⁺. The only possible computational basis outcomes are 00 and 11, each equally likely.',
  'La porta Z sul primo qubit di Φ⁺ cambia il segno dell’ampiezza di |11⟩. Lo stato Φ⁻ è ortogonale a Φ⁺, benché le probabilità nella base di calcolo rimangano invariate.':
    'Applying Z to the first qubit of Φ⁺ reverses the sign of the |11⟩ amplitude. The state Φ⁻ is orthogonal to Φ⁺ even though the computational basis probabilities are unchanged.',
  'La porta X sul primo qubit di Φ⁺ trasforma |00⟩ in |10⟩ e |11⟩ in |01⟩. Nello stato Ψ⁺ le misure nella base di calcolo danno sempre due cifre diverse.':
    'Applying X to the first qubit of Φ⁺ takes |00⟩ to |10⟩ and |11⟩ to |01⟩. In Ψ⁺ the two computational basis readings always differ.',
  'Applicando Z al primo qubit di Ψ⁺ si ottiene Ψ⁻. I quattro stati sono a due a due ortogonali, perciò una misura congiunta nella base di Bell li distingue con certezza.':
    'Applying Z to the first qubit of Ψ⁺ gives Ψ⁻. The four states are pairwise orthogonal, so a joint measurement in the Bell basis distinguishes them with certainty.',
  'Codice di superficie di distanza 3 con nove qubit per i dati e otto per i controlli':
    'Distance-three surface code with nine data qubits and eight check qubits',
  'Controllo di tipo X': 'Check of type X',
  'Controllo di tipo Z': 'Check of type Z',
  'Errore e controlli violati': 'Error and violated checks',
  'Ai nove qubit disposti sui vertici della griglia si affiancano otto qubit ausiliari. Ciascuno misura un controllo su quattro vicini all’interno della griglia o su due lungo il bordo.':
    'Nine data qubits occupy the grid vertices. Each of the eight auxiliary qubits measures a check on four neighbours in the interior or two at the boundary.',
  'Un errore X sul qubit centrale cambia l’esito dei due controlli di tipo Z che coinvolgono quel qubit.':
    'An X error on the central qubit changes the outcomes of the two Z checks that include it.',
  'Lo stesso errore su un angolo cambia l’esito di un solo controllo. Dalla distribuzione dei controlli violati il decodificatore stima quale errore si sia verificato.':
    'The same error at a corner changes just one check outcome. From the pattern of violated checks the decoder estimates which error occurred.',
  'Andamento dell’errore logico in funzione della distanza del codice per due valori dell’errore fisico':
    'Logical error as a function of code distance for two physical error rates',
  'Nel modello il tasso di errore fisico è pari a due terzi della soglia. Tra le distanze {0} e {1}, ogni incremento di due unità riduce l’errore logico a due terzi del valore precedente.':
    'With the physical error rate fixed at two thirds of the threshold, the model predicts that from distance {0} to {1} each increase of two reduces the logical error to two thirds of its previous value.',
  'Se il tasso di errore fisico supera la soglia del 25%, le barre crescono del 25% ogni due unità di distanza. Le altezze sono valori relativi del modello e possono superare l’unità.':
    'When the physical error rate is 25% above threshold, the bars grow by 25% for each increase of two in distance. The heights are relative values in the model and can exceed one.',
  'Un messaggio cifrato con la chiave pubblica di Bob e decifrato con quella privata':
    'A message encrypted with Bob’s public key and decrypted with the private one',
  'Linea intercettata': 'Intercepted line',
  'Chiave privata': 'Private key',
  'Bob genera una coppia di chiavi e conserva presso di sé la chiave privata.':
    'Bob generates a pair of keys and keeps the private key to himself.',
  'Bob rende disponibile la chiave pubblica. Chiunque abbia accesso al canale può leggerla.':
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
  'Quando la fase passa da {0} a {1}, la freccia ruota conservando la propria lunghezza. La probabilità dell’esito rimane quindi invariata.':
    'As the phase changes from {0} to {1}, the arrow rotates without changing length. The probability of the outcome therefore stays the same.',
  'A parità di fase, se il modulo diminuisce fino a {0}, la probabilità scende al {1}.':
    'At the same phase, reducing the magnitude to {0} lowers the probability to {1}.',
  'Valori di un bit e stati di un qubit con ampiezze reali':
    'Bit values and qubit states with real amplitudes',
  'Ai valori 0 e 1 del bit corrispondono i due stati ortogonali |0⟩ e |1⟩ della base di calcolo. Inizialmente il bit vale 0 e il qubit si trova in |0⟩.':
    'The bit values 0 and 1 correspond to the orthogonal computational basis states |0⟩ and |1⟩. Initially the bit is 0 and the qubit is in |0⟩.',
  'Mentre il bit passa a 1, il vettore di stato ruota di un quarto di giro nel piano delle ampiezze e raggiunge |1⟩.':
    'As the bit changes to 1, the state vector makes a quarter turn in the amplitude plane to reach |1⟩.',
  'La direzione intermedia rappresenta la sovrapposizione con ampiezze 3/5 e 4/5. Per ottenere la probabilità di leggere 1, pari al {0}, si eleva al quadrato la seconda ampiezza.':
    'The intermediate direction represents a superposition with amplitudes 3/5 and 4/5. Squaring the second amplitude gives the probability of reading 1, which is {0}.',
  'Effetto della fase relativa fra due ampiezze sulla probabilità di leggere 0 dopo la porta H':
    'Effect of the relative phase between two amplitudes on the probability of reading 0 after H',
  'esito 0 dopo H': 'outcome 0 after H',
  'Le due ampiezze hanno lo stesso modulo e la stessa fase. La porta H ne somma i contributi all’esito 0, che si ottiene con certezza.':
    'The two amplitudes have equal magnitudes and phases. H adds their contributions to outcome 0, which occurs with certainty.',
  'La rotazione di entrambe le frecce di 90° aggiunge una fase globale. Poiché la differenza di fase rimane nulla, dopo H si legge ancora 0 con certezza.':
    'Rotating both arrows by 90° adds a global phase. The phase difference is still zero, so a measurement after H still gives 0 with certainty.',
  'Ruotando la seconda freccia di altri 180° si ottengono due ampiezze opposte. La loro somma è nulla, perciò dopo H si legge sempre 1.':
    'Turning the second arrow through a further 180° gives opposite amplitudes. Their sum vanishes, so a measurement after H always gives 1.',
  'Stato di un qubit prima e dopo due misure consecutive nella base di calcolo':
    'Qubit state before and after two consecutive measurements in the computational basis',
  'esito 0': 'outcome 0',
  'esito 1': 'outcome 1',
  'Per lo stato con ampiezze 3/5 e 4/5, i quadrati dei moduli danno le probabilità dei due esiti nella base di calcolo, {0} per 0 e {1} per 1.':
    'For a state with amplitudes 3/5 and 4/5, the squared magnitudes give the computational basis probabilities of {0} for 0 and {1} for 1.',
  'In questa prova la misura ha dato 1 e ha proiettato il qubit sullo stato |1⟩. Il solo esito della misura non consente di ricostruire le ampiezze iniziali.':
    'In this trial the measurement gave 1 and projected the qubit onto |1⟩. The outcome alone does not determine the initial amplitudes.',
  'Poiché il qubit si trova già in |1⟩, una seconda misura immediata nella stessa base dà 1 con certezza.':
    'Since the qubit is already in |1⟩, an immediate second measurement in the same basis gives 1 with certainty.',
  'Decadimento della popolazione del livello eccitato e del contrasto d’interferenza nel tempo':
    'Decay of the excited-state population and interference contrast over time',
  'Popolazione, T₁': 'Population, T₁',
  'Contrasto, T₂': 'Contrast, T₂',
  'Dopo {0} microsecondi la probabilità di trovare il primo qubit in |1⟩ è del {1}. Per il secondo qubit il contrasto d’interferenza si è ridotto al {2} del valore iniziale.':
    'After {0} microseconds the probability of finding the first qubit in |1⟩ is {1}. For the second qubit the interference contrast has fallen to {2} of its initial value.',
  'Si prepara un qubit in |1⟩ e un secondo qubit in sovrapposizione. Per il primo si segue il rilassamento con tempo T₁ = {0} μs, per il secondo la perdita di coerenza con tempo T₂ = {1} μs.':
    'One qubit starts in |1⟩ and another in a superposition. The first curve tracks relaxation with time constant T₁ = {0} μs and the second tracks loss of coherence with T₂ = {1} μs.',
  'Probabilità di eccitazione del qubit in funzione dell’area dell’impulso':
    'Qubit excitation probability as a function of pulse area',
  'All’inizio dell’impulso il qubit si trova nel livello inferiore |0⟩. Lungo l’asse orizzontale si legge l’area Ωt dell’impulso.':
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
  'Un impulso laser diretto su un singolo ione realizza una porta a un qubit mediante una rotazione del suo stato.':
    'A laser pulse directed at one ion implements a single-qubit gate by rotating its state.',
  'I due impulsi laser agiscono su ioni distinti. Una vibrazione collettiva della catena permette di accoppiarne gli stati interni e di realizzare una porta a due qubit.':
    'The laser pulses address two different ions. A collective vibration of the chain couples their internal states to implement a two-qubit gate.',
  // figures/concepts/vectors.mjs
  'Calcolo del prodotto scalare ⟨ψ|ψ⟩ a partire dalle due ampiezze complesse':
    'Calculation of the inner product ⟨ψ|ψ⟩ from two complex amplitudes',
  'Nella base scelta le ampiezze 3/5 e 4i/5 formano la colonna che rappresenta il ket |ψ⟩.':
    'In the chosen basis the amplitudes 3/5 and 4i/5 form the column representing the ket |ψ⟩.',
  'Per ottenere il bra ⟨ψ| si traspone la colonna e si coniuga ciascuna ampiezza. Il coefficiente reale 3/5 rimane invariato, mentre 4i/5 diventa −4i/5.':
    'To obtain the bra ⟨ψ|, transpose the column and conjugate each amplitude. The real coefficient 3/5 stays the same, while 4i/5 becomes −4i/5.',
  'Moltiplicando ciascuna ampiezza per la sua complessa coniugata si ottengono 9/25 e 16/25. Nel secondo prodotto il fattore (−i)i vale 1.':
    'Multiplying each amplitude by its complex conjugate gives 9/25 and 16/25. In the second product the factor (−i)i equals 1.',
  'La somma 9/25 + 16/25 = 1 esprime la normalizzazione di |ψ⟩. I due addendi sono le probabilità dei possibili esiti di una misura nella base scelta.':
    'The sum 9/25 + 16/25 = 1 expresses the normalisation of |ψ⟩. The two terms are the outcome probabilities for a measurement in the chosen basis.',
  'Proiezioni dello stesso vettore di stato nelle basi di calcolo e di Hadamard':
    'Projections of the same state vector in the computational and Hadamard bases',
  primo: 'first',
  secondo: 'second',
  'Nella base di calcolo il vettore ha componenti 3/5 e 4/5. I quadrati dei loro moduli danno le probabilità di leggere 0 e 1, rispettivamente {0} e {1}.':
    'In the computational basis the vector has components 3/5 and 4/5. Their squared magnitudes give the probabilities of reading 0 and 1, respectively {0} and {1}.',
  'Proiettando lo stesso vettore sugli assi della base di Hadamard si ottengono probabilità del {0} per |+⟩ e del {1} per |−⟩.':
    'Projecting the same vector onto the axes of the Hadamard basis gives probabilities of {0} for |+⟩ and {1} for |−⟩.',
  'Prodotto scalare di due stati equiprobabili e probabilità massima di distinguerli con una misura':
    'Inner product of two equally likely states and maximum probability of distinguishing them in a single measurement',
  prodotto: 'product',
  'Si prepara con uguale probabilità uno dei due stati. Quando i vettori sono ortogonali, il prodotto scalare si annulla e una misura nella base che formano identifica lo stato con certezza.':
    'Either state is prepared with equal probability. When the vectors are orthogonal their inner product vanishes, and measuring in the basis they form identifies the state with certainty.',
  'Per un angolo di 45° il prodotto scalare vale circa {0}. La misura ottimale identifica lo stato preparato con una probabilità di successo dell’{1}.':
    'At an angle of 45° the inner product is about {0}. The optimal measurement identifies the prepared state with probability {1}.',
  'Quando l’angolo si riduce a 10° il prodotto scalare sale a circa {0} e la probabilità di successo scende al {1}, poco al di sopra del 50% di una scelta casuale.':
    'Reducing the angle to 10° raises the inner product to about {0} and lowers the success probability to {1}, only slightly above the 50% of a random guess.',
  'Azione della porta X su quattro vettori nel piano delle ampiezze reali':
    'Action of the X gate on four vectors in the real amplitude plane',
  Stato: 'State',
  'Immagine tramite X': 'Image under X',
  'La porta X scambia le componenti del vettore. Poiché manda |0⟩ nel vettore ortogonale |1⟩, lo stato |0⟩ non è un autovettore di X.':
    'The X gate swaps the vector components. Since it maps |0⟩ to the orthogonal vector |1⟩, the state |0⟩ is not an eigenvector of X.',
  'Scambiare le componenti equivale a riflettere il vettore rispetto alla bisettrice a 45°. Il vettore che formava un angolo di 20° con l’asse orizzontale ne forma ora uno di 70°.':
    'Swapping the components is a reflection in the 45° line. A vector initially at 20° therefore makes an angle of 70° with the horizontal after X.',
  'Le componenti di |+⟩, inclinato di 45°, sono uguali. Il loro scambio lascia invariato il vettore, che è quindi un autovettore di X con autovalore +1.':
    'The two components of |+⟩, at 45°, are equal, so exchanging them leaves the vector unchanged. Its eigenvalue is +1.',
  'Le componenti di |−⟩ sono opposte. Scambiandole si ottiene il vettore di verso contrario, perciò |−⟩ è un autovettore di X con autovalore −1.':
    'The components of |−⟩ are opposite. Swapping them reverses the vector, so |−⟩ is an eigenvector of X with eigenvalue −1.',
  'I quattro contributi alla somma di Bell nella formulazione CHSH':
    'Four contributions to the sum S in the CHSH form of Bell’s inequality',
  'Limite locale, 2': 'Local bound, 2',
  'Se A, A′, B e B′ valgono tutti 1, i quattro contributi sono 1, 1, 1 e −1. La somma S = 2 raggiunge il massimo consentito da un modello locale a variabili nascoste.':
    'If A, A′, B and B′ all equal 1, the four contributions are 1, 1, 1 and −1. Their sum S = 2 reaches the upper bound for a local hidden-variable model.',
  'Per la coppia di Bell e le direzioni di misura scelte, tenuto conto del segno meno davanti alla quarta correlazione, ogni termine contribuisce per circa {0}. La somma S vale quindi circa {1}.':
    'For the Bell pair and the chosen measurement directions, each term contributes about {0} after the minus sign on the fourth correlation is taken into account. The sum S is about {1}.',
  'Lunghezza del vettore di Bloch ed entropia di un qubit': 'Bloch vector length and entropy of a qubit',
  'entropia, in bit': 'entropy, in bits',
  'Il vettore di lunghezza 1 termina sulla superficie della sfera di Bloch e rappresenta uno stato puro, la cui entropia è nulla.':
    'A unit vector ends on the surface of the Bloch sphere and represents a pure state with zero entropy.',
  'Al vettore di lunghezza 0,6 corrisponde uno stato misto con autovalori 0,8 e 0,2. Da questi si ricava un’entropia di circa {0} bit.':
    'A vector of length 0.6 represents a mixed state with eigenvalues 0.8 and 0.2. These give an entropy of about {0} bits.',
  'Al centro della sfera si trova lo stato massimamente misto, di entropia 1 bit. È lo stato di ciascun qubit di una coppia di Bell preso separatamente e dà esiti equiprobabili in ogni base.':
    'At the centre of the sphere lies the maximally mixed state, with entropy 1 bit. This is the state of either qubit of a Bell pair taken alone and gives equally likely outcomes in any basis.',
  // figures/engine/player.mjs
  Indietro: 'Back',
  Passo: 'Step',
  Pausa: 'Pause',
  Ricomincia: 'Start again',
  Avvia: 'Play',
  // figures/foundations/adder.mjs
  'Semisommatore con due ingressi e due uscite, una per la cifra delle unità e una per il riporto':
    'Half adder with two inputs and separate outputs for the units digit and the carry',
  Somma: 'Sum',
  Riporto: 'Carry',
  'Per a = {0} e b = {1}, la porta XOR restituisce {2} come cifra delle unità e la porta AND produce il riporto {3}. Scrivendo il riporto a sinistra delle unità si ottiene {4}{5}.':
    'For a = {0} and b = {1}, XOR gives the units digit {2} and AND gives the carry {3}. Writing the carry to the left of the units digit gives {4}{5}.',
  // figures/foundations/automaton.mjs
  'Un automa a tre stati che riconosce i multipli di 3 scritti in base due':
    'An automaton with three states that recognises the multiples of 3 written in base two',
  'Resto 0: accettazione': 'Remainder 0: accepting',
  'Parola letta': 'Word read',
  'Dallo stato iniziale 0 l’automa legge da sinistra a destra le cifre di 10010. A ogni passo lo stato indica il resto della divisione per 3 del numero letto fino a quel punto.':
    'Starting in state 0, the automaton reads 10010 from left to right. At each step the state gives the remainder on dividing the number read so far by 3.',
  'Il prefisso binario {0} rappresenta il numero {1}. Lo stato evidenziato indica il resto della divisione per 3, pari a {2}.':
    'The binary prefix {0} represents the number {1}. The highlighted state gives the remainder on division by 3, which is {2}.',
  ' Il ritorno allo stato 0 alla fine della lettura indica che l’automa accetta la parola.':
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
  'Il bit prodotto dalla sorgente vale 1. Il suo valore deve giungere a destinazione anche se il canale altera una cifra durante la trasmissione.':
    'The source emits a 1. The receiver must recover this value even if the channel changes one digit in transit.',
  'Per rappresentare il bit 1, il codificatore trasmette la sequenza 111. Ogni bit della sorgente richiede quindi tre usi del canale.':
    'The encoder transmits 111 to represent the bit 1. Each source bit therefore requires three uses of the channel.',
  'Nel canale la seconda cifra passa da 1 a 0. Al decodificatore giunge la sequenza 101, senza alcuna indicazione della posizione dell’errore.':
    'The channel changes the second digit from 1 to 0. The decoder receives 101 with no indication of where the error occurred.',
  'Poiché in 101 il valore 1 compare due volte, il decodificatore sceglie 1. La stessa regola corregge un errore in qualunque posizione della terna.':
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
  'Si supponga di poter stabilire per ogni casella se la macchina della riga termina (T) o continua indefinitamente (C) quando riceve la descrizione della macchina della colonna.':
    'Suppose we can decide for every cell whether the row machine halts (H) or runs forever (R) when given a description of the column machine.',
  'Sulla diagonale gli indici di riga e di colonna coincidono. Le cinque caselle in blu indicano quindi come si comporta ciascuna macchina sulla propria descrizione.':
    'The row and column indices agree on the diagonal. The five blue cells therefore show how each machine behaves on its own description.',
  'Ricevuta la descrizione di una macchina, D consulterebbe la relativa casella diagonale. Se vi trovasse T continuerebbe indefinitamente, mentre se vi trovasse C si arresterebbe.':
    'Given a machine description, D would consult the corresponding diagonal cell. It would run forever on H and halt on R.',
  'Nella prima colonna la riga di D differisce da quella di M1, nella seconda da quella di M2. La stessa costruzione esclude la coincidenza con qualunque riga, anche oltre le cinque qui rappresentate.':
    'The row for D differs from M1 in the first column and from M2 in the second. The construction rules out a match with any row, including those beyond the five shown.',
  'Se esistesse il procedimento ipotizzato, anche D figurerebbe nella tabella. Applicata alla propria descrizione, D dovrebbe allora arrestarsi se e soltanto se continuasse indefinitamente.':
    'If the procedure existed, D would itself be one of the machines in the table. On its own description it would then have to halt if and only if it ran forever.',
  // figures/foundations/entropy.mjs
  'Entropia di un lancio in funzione della probabilità di ottenere testa. Il massimo si ha per una moneta equilibrata.':
    'Entropy per toss as a function of the probability of heads, with a maximum for a fair coin.',
  'Probabilità di testa': 'Probability of heads',
  'Entropia, in bit': 'Entropy, in bits',
  'Per una moneta equilibrata i due esiti hanno probabilità 1/2. Al vertice della curva l’entropia raggiunge il massimo di un bit per lancio.':
    'For a fair coin each outcome has probability 1/2. At the peak of the curve the entropy reaches its maximum of one bit per toss.',
  'All’estremo destro della curva la probabilità di ottenere testa è 1. L’esito è certo e l’entropia si annulla.':
    'At the right endpoint of the curve the probability of heads is 1. The outcome is certain and the entropy is zero.',
  'Quando la probabilità di ottenere testa sale a {0}, l’entropia scende a circa {1} bit per lancio. La colonna ha la stessa altezza del punto sulla curva.':
    'When the probability of heads rises to {0}, the entropy falls to about {1} bits per toss. The column reaches the same height as the point on the curve.',
  // figures/foundations/erasure.mjs
  'Cancellazione di un bit mediante la compressione isoterma di un gas di una particella':
    'Erasure of a bit by isothermal compression of a one-particle gas',
  Setto: 'Partition',
  Pistone: 'Piston',
  'Calore: almeno kT ln 2': 'Heat: at least kT ln 2',
  'Il bit vale 0 se la particella si trova a sinistra del setto e 1 se si trova a destra. Nella configurazione iniziale qui rappresentata il bit vale 1.':
    'The bit is 0 when the particle is to the left of the partition and 1 when it is to the right. The initial configuration shown here represents 1.',
  'Una volta rimosso il setto, la particella può occupare l’intera scatola. All’equilibrio la sua posizione non consente più di stabilire da quale metà provenisse.':
    'Once the partition is removed, the particle can move throughout the box. At equilibrium its position no longer reveals which half it came from.',
  'Il pistone dimezza il volume accessibile alla particella mantenendo costante la temperatura T. Nella compressione il gas cede all’ambiente almeno kT ln 2 di calore.':
    'The piston halves the volume available to the particle at constant temperature T. During compression the gas releases at least kT ln 2 of heat to the surroundings.',
  'Ripristinato il setto e ritirato il pistone, la particella rimane a sinistra. La cancellazione è logicamente irreversibile perché entrambi i valori iniziali del bit conducono a 0.':
    'After the partition is replaced and the piston withdrawn, the particle remains on the left. Erasure is logically irreversible because both initial bit values lead to 0.',
  // figures/foundations/growth.mjs
  'Numero di operazioni in funzione della lunghezza dell’ingresso per le leggi n, n² e 2ⁿ':
    'Operation counts as a function of input length for n, n² and 2ⁿ',
  'Dimensione dell’ingresso': 'Size of the input',
  'Per un ingresso di lunghezza {0} il costo lineare è di {1} operazioni, quello quadratico di {2} e quello esponenziale di {3}. Le tre file di colonne hanno la stessa scala.':
    'For an input of length {0}, the linear cost is {1} operations, the quadratic cost is {2} and the exponential cost is {3}. All three rows use the same scale.',
  'Estendendo il confronto da 8 a 100 cifre, a un miliardo di operazioni al secondo il calcolo richiederebbe 10 microsecondi per n² operazioni e circa quarantamila miliardi di anni per 2ⁿ operazioni.':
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
  'Nella meccanica di Newton, note le forze e assegnate le posizioni e le velocità iniziali dei corpi, le equazioni del moto ne determinano l’evoluzione.':
    'In Newtonian mechanics, given the forces and the initial positions and velocities of the bodies, the equations of motion determine their evolution.',
  'Dalle equazioni del campo elettromagnetico Maxwell ricava una velocità di propagazione delle onde vicina a quella misurata per la luce e ne deduce la natura elettromagnetica.':
    'Maxwell derives a wave speed close to the measured speed of light from his field equations and concludes that light is electromagnetic in nature.',
  'Per ricavare la legge dello spettro del corpo nero, Planck conta i modi in cui si possono distribuire elementi di energia fra i risonatori. Il significato fisico di questa suddivisione rimane controverso.':
    'To derive the black-body spectrum, Planck counts the ways of distributing energy elements among resonators. The physical meaning of this subdivision remains a matter of debate.',
  'Nel modello di Bohr l’atomo emette o assorbe radiazione nel passaggio fra due stati stazionari. La frequenza dipende dalla differenza fra le energie dei due stati.':
    'In Bohr’s model the atom emits or absorbs radiation in a transition between two stationary states. The frequency depends on the energy difference between the states.',
  'Nel 1925 Heisenberg, Born e Jordan elaborano la meccanica delle matrici. L’anno successivo Schrödinger formula la meccanica ondulatoria.':
    'In 1925 Heisenberg, Born and Jordan develop matrix mechanics. The following year Schrödinger formulates wave mechanics.',
  'Nel 1927 Heisenberg enuncia le relazioni di indeterminazione e Bohr presenta il principio di complementarità. Al convegno Solvay di Bruxelles rimangono aperte le questioni interpretative.':
    'In 1927 Heisenberg states the uncertainty relations and Bohr presents the principle of complementarity. The Solvay conference in Brussels leaves questions of interpretation open.',
  'Bell ricava un limite alle correlazioni previste dalle teorie locali a variabili nascoste. Poiché alcune previsioni quantistiche superano tale limite, il confronto ammette una verifica sperimentale.':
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
  'La prima riga contiene il messaggio 10110010. A ciascuna delle otto cifre corrisponde una colonna.':
    'The first row contains the message 10110010, with a column for each of its eight digits.',
  'Nella seconda riga compare la chiave, scelta con probabilità uniforme fra le stringhe di otto bit, indipendentemente dal messaggio, e utilizzata una sola volta.':
    'The second row shows the key, chosen uniformly from all eight-bit strings independently of the message and used only once.',
  'Nella terza riga lo XOR produce 1 nelle colonne in cui le cifre superiori sono diverse. Applicando di nuovo lo XOR con la stessa chiave, il destinatario recupera il messaggio.':
    'In the third row XOR gives 1 wherever the two digits above differ. Applying XOR again with the same key recovers the message.',
  'Le prime due righe sono cambiate, mentre il cifrato è rimasto invariato. Con una chiave uniforme usata una sola volta, osservare il cifrato lascia inalterata la probabilità di ciascun messaggio.':
    'The first two rows have changed while the ciphertext remains the same. With a uniform independent key used only once, observing the ciphertext leaves the probability of each message unchanged.',
  // figures/foundations/terraces.mjs
  'I quattro livelli della gerarchia di Chomsky': 'The four levels of the Chomsky hierarchy',
  'Nella gerarchia di Chomsky ogni ripiano comprende tutti i linguaggi dei ripiani superiori e ne contiene altri che i modelli precedenti non riconoscono.':
    'In the Chomsky hierarchy each level contains all the languages on the levels above it and further languages that the preceding models cannot recognise.',
  Regolari: 'Regular',
  'Automa finito': 'Finite automaton',
  'Un automa finito conserva nello stato corrente tutta l’informazione sul prefisso letto che gli occorre per riconoscere un linguaggio regolare.':
    'A finite automaton stores in its current state all the information about the prefix read so far that it needs to recognise a regular language.',
  'Liberi dal contesto': 'Context-free',
  'Automa a pila': 'Pushdown automaton',
  'Gli automi a pila non deterministici riconoscono i linguaggi liberi dal contesto. Nel caso delle parentesi bilanciate, la pila conserva le parentesi aperte in attesa di chiusura.':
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
  'Ogni ripiano contiene la classe che lo sovrasta. Poiché P è strettamente contenuta in EXP, almeno una delle tre inclusioni è propria, anche se non si sa quale.':
    'Each level contains the class above it. Since P is strictly contained in EXP, at least one of the three inclusions is strict, though we do not know which.',
  'Tempo polinomiale': 'Polynomial time',
  'Appartengono a P i problemi di decisione risolubili in tempo polinomiale, come stabilire se in un grafo esista un cammino fra due vertici assegnati.':
    'P consists of decision problems solvable in polynomial time, such as deciding whether a graph contains a path between two specified vertices.',
  'Soluzioni verificabili': 'Verifiable solutions',
  'Per un problema in NP ogni risposta affermativa ammette un certificato verificabile in tempo polinomiale. Per la soddisfacibilità basta esibire un’assegnazione che renda vera la formula.':
    'For a problem in NP every yes answer has a certificate verifiable in polynomial time. For satisfiability, an assignment that makes the formula true is such a certificate.',
  'Memoria polinomiale': 'Polynomial memory',
  'Un algoritmo che decide un problema in spazio polinomiale può riutilizzare più volte le stesse celle di memoria. Il tempo impiegato può quindi superare un limite polinomiale.':
    'An algorithm that decides a problem in polynomial space can reuse the same memory cells many times. Its running time can therefore exceed a polynomial bound.',
  'Tempo esponenziale': 'Exponential time',
  'Una macchina deterministica che usa spazio polinomiale ha al più un numero esponenziale di configurazioni. Se termina, non ne ripete alcuna, da cui segue l’inclusione di PSPACE in EXP.':
    'A deterministic machine using polynomial space has at most exponentially many configurations. A halting run never repeats a configuration, so PSPACE is contained in EXP.',
  'Le classi P, BPP, BQP e PSPACE': 'The classes P, BPP, BQP and PSPACE',
  'Le inclusioni fra P, BPP, BQP e PSPACE si leggono dall’alto verso il basso. Per ciascuna coppia di classi consecutive resta aperta la possibilità che le due classi coincidano.':
    'Read the inclusions between P, BPP, BQP and PSPACE from top to bottom. For each adjacent pair it remains open whether the classes coincide.',
  Deterministico: 'Deterministic',
  'Per i problemi di P una macchina deterministica decide la risposta in un tempo limitato da un polinomio nella lunghezza dell’ingresso.':
    'For problems in P a deterministic machine decides the answer in time bounded by a polynomial in the input length.',
  Probabilistico: 'Probabilistic',
  'Una macchina probabilistica decide un problema di BPP in tempo polinomiale con probabilità di errore al più 1/3 su ciascun ingresso. Ogni algoritmo deterministico di P soddisfa questo vincolo.':
    'A probabilistic machine decides a problem in BPP in polynomial time with error probability at most 1/3 on each input. Every deterministic algorithm for a problem in P meets this bound.',
  'In BQP il calcolo quantistico soddisfa gli stessi limiti di tempo e di errore. Poiché può simulare anche le scelte casuali di una macchina probabilistica, BQP comprende BPP.':
    'In BQP a quantum computation meets the same time and error bounds. Since it can also simulate the random choices of a probabilistic machine, BQP contains BPP.',
  'Per simulare un circuito quantistico si possono sommare i contributi dei cammini riutilizzando la memoria a ogni passo. Lo spazio richiesto resta polinomiale anche quando il numero dei cammini è esponenziale.':
    'A simulation can sum the contributions of circuit paths while reusing the same memory. The space required remains polynomial even when there are exponentially many paths.',
  // figures/foundations/turing.mjs
  'Sul nastro è scritto 1011 in base due. A partire dalla prima cifra, la testina cerca l’estremità destra del numero per avviare l’addizione di 1.':
    'The tape holds the binary number 1011. Starting on its first digit, the head seeks the right end of the number to begin adding 1.',
  'La testina sostituisce {0} con {1} e si ferma nello stato F. Sul nastro si legge 1100, il successore binario di 1011.':
    'The head replaces {0} with {1} and stops in state F. The tape now reads 1100, the binary successor of 1011.',
  'Per propagare il riporto, la testina sostituisce 1 con 0 nella cella {0} e si sposta a sinistra. La macchina rimane nello stato B.':
    'To propagate the carry, the head replaces 1 with 0 in cell {0} and moves left. The machine stays in state B.',
  'Il simbolo · indica la prima cella vuota dopo il numero. La macchina passa allo stato B e la testina torna sull’ultima cifra per aggiungere 1.':
    'The symbol · marks the first blank cell after the number. The machine enters state B and the head moves back to the last digit to add 1.',
  'Nello stato A la testina lascia invariata la cifra {0} della cella {1} e avanza di una posizione verso destra.':
    'In state A the head leaves the digit {0} in cell {1} unchanged and moves one place to the right.',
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
  // figures/mechanics/barrier.mjs
  'La densità di probabilità di un elettrone davanti a un gradino di quattro altezze':
    'The probability density of an electron in front of a step of four heights',
  'Posizione, in nanometri': 'Position, in nanometres',
  Densità: 'Density',
  Potenziale: 'Potential',
  'Senza gradino la densità è uniforme. La linea tratteggiata indica l’energia dell’elettrone.':
    'Without a step the density is uniform. The dashed line indicates the energy of the electron.',
  'Gradino di mezzo elettronvolt: l’onda riflessa, il {0}, interferisce con quella incidente. Oltre il gradino l’elettrone è più lento e la densità è maggiore.':
    'Step of half an electronvolt: the reflected wave, {0}, interferes with the incident one. Beyond the step the electron is slower and the density is greater.',
  'Gradino di 0,9 elettronvolt: la riflessione è il {0}, e l’ondulazione più profonda.':
    'Step of 0.9 electronvolts: the reflection is {0}, and the undulation deeper.',
  'Gradino di 1,25 elettronvolt: la riflessione è totale e la densità si annulla in punti equidistanti. Nella regione vietata resta una coda che si dimezza ogni {0} nanometri.':
    'Step of 1.25 electronvolts: the reflection is total and the density vanishes at equidistant points. In the forbidden region there remains a tail that is halved every {0} nanometres.',
  'Un pacchetto d’onda che incontra una barriera e si divide in due':
    'A wave packet that meets a barrier and divides into two',
  Barriera: 'Barrier',
  'Il pacchetto è largo 1,5 nanometri e si muove verso destra. L’energia media è la metà dell’altezza della barriera.':
    'The packet is 1.5 nanometres wide and moves to the right. The mean energy is half the height of the barrier.',
  'Dopo {0} femtosecondi la parte anteriore raggiunge la barriera, e l’onda riflessa comincia a interferire con quella incidente.':
    'After {0} femtoseconds the front part reaches the barrier, and the reflected wave begins to interfere with the incident one.',
  'Dopo {0} femtosecondi il centro è sulla barriera. A sinistra le frange distano circa mezza lunghezza d’onda, a destra l’onda trasmessa ne è priva.':
    'After {0} femtoseconds the centre is on the barrier. On the left the fringes are about half a wavelength apart, on the right the transmitted wave has none.',
  'Dopo {0} femtosecondi vi sono due pacchetti, uno per ciascun verso. La probabilità di trovare l’elettrone oltre la barriera è {1}.':
    'After {0} femtoseconds there are two packets, one for each direction. The probability of finding the electron beyond the barrier is {1}.',
  'Una punta che si avvicina a una fila di atomi e poi la percorre':
    'A tip that approaches a row of atoms and then travels along it',
  Corrente: 'Current',
  'La punta si trova a {0} nanometri dalla superficie. La corrente è debole, e serve da unità di misura.':
    'The tip is {0} nanometres from the surface. The current is weak, and serves as the unit of measurement.',
  'A {0} nanometri la corrente è {1} volte maggiore.': 'At {0} nanometres the current is {1} times greater.',
  'A {0} nanometri è {1} volte quella iniziale. Il fattore è di poco inferiore a 8,8 per ogni decimo di nanometro, perché contribuiscono anche gli atomi vicini, più distanti dalla punta.':
    'At {0} nanometres it is {1} times the initial one. The factor is slightly less than 8.8 for every tenth of a nanometre, because the neighbouring atoms, farther from the tip, contribute too.',
  'La punta si sposta lungo la fila, e un regolatore ne cambia l’altezza in modo da tenere costante la corrente. L’atomo isolato la solleva di {0} nanometri, e la linea disegna il profilo della superficie.':
    'The tip moves along the row, and a regulator changes its height so as to keep the current constant. The isolated atom raises it by {0} nanometres, and the line draws the profile of the surface.',
  // figures/mechanics/box.mjs
  'Le prime quattro frequenze di una corda e le prime quattro energie di una particella chiusa fra due pareti':
    'The first four frequencies of a string and the first four energies of a particle enclosed between two walls',
  Corda: 'String',
  Particella: 'Particle',
  'Le frequenze della corda sono in progressione aritmetica: ogni modo aggiunge la stessa quantità, e i suoni corrispondenti sono gli armonici di una nota.':
    'The frequencies of the string are in arithmetic progression: every mode adds the same quantity, and the corresponding sounds are the harmonics of a note.',
  'Le energie della particella crescono come i quadrati, e la distanza fra un livello e il successivo aumenta. Le forme delle onde sono le stesse nei due casi.':
    'The energies of the particle grow as the squares, and the distance between one level and the next increases. The forms of the waves are the same in the two cases.',
  'Il terzo livello di una buca calcolato su 3, 7 e 15 punti':
    'The third level of a well computed on 3, 7 and 15 points',
  'Con tre soli punti la spezzata segue a stento le tre semionde, e l’energia calcolata è il {0} di quella esatta.':
    'With only three points the broken line hardly follows the three half-waves, and the computed energy is {0} of the exact one.',
  'Con sette punti si arriva al {0}. Le perline della lezione 7 di Algebra e i punti della griglia sono descritti dalla stessa matrice.':
    'With seven points one arrives at {0}. The beads of lesson 7 of Algebra and the points of the grid are described by the same matrix.',
  'Con quindici punti il risultato è il {0} del valore esatto, e la spezzata si distingue appena dalla sinusoide.':
    'With fifteen points the result is {0} of the exact value, and the broken line is hardly distinguishable from the sinusoid.',
  'La densità di probabilità di una particella che oscilla fra due pareti':
    'The probability density of a particle that oscillates between two walls',
  'Posizione nella buca': 'Position in the well',
  'Densità di probabilità': 'Probability density',
  'Posizione media': 'Mean position',
  'All’inizio i due livelli si rinforzano a sinistra e si annullano in parte a destra. La posizione media è a {0} della larghezza.':
    'At the beginning the two levels reinforce each other on the left and partly cancel on the right. The mean position is at {0} of the width.',
  'Dopo un quarto di periodo il termine di interferenza è nullo: la densità è la media delle due, e la posizione media è al centro.':
    'After a quarter of a period the interference term is zero: the density is the mean of the two, and the mean position is at the centre.',
  'Dopo mezzo periodo l’interferenza ha cambiato segno, e la particella si trova più probabilmente a destra, in media a {0}.':
    'After half a period the interference has changed sign, and the particle is more probably on the right, on average at {0}.',
  'Dopo un periodo intero la densità è quella di partenza, e il ciclo ricomincia.':
    'After a whole period the density is the starting one, and the cycle begins again.',
  // figures/mechanics/oscillator.mjs
  'La parabola dell’oscillatore con i primi quattro livelli e le loro onde':
    'The parabola of the oscillator with the first four levels and their waves',
  'Il livello inferiore ha energia ħω/2, e la sua onda è una gaussiana priva di nodi.':
    'The lowest level has energy ħω/2, and its wave is a Gaussian without nodes.',
  'L’operatore di creazione aggiunge un quanto: l’energia è 3ħω/2, e l’onda ha un nodo al centro.':
    'The creation operator adds a quantum: the energy is 3ħω/2, and the wave has a node at the centre.',
  'Un secondo quanto porta l’energia a 5ħω/2 e i nodi a due.':
    'A second quantum takes the energy to 5ħω/2 and the nodes to two.',
  'Al livello 3 i nodi sono tre. Le distanze fra i livelli sono uguali, e ogni onda oltrepassa di poco i punti in cui la particella classica si arresta.':
    'At level 3 the nodes are three. The distances between the levels are equal, and every wave extends a little beyond the points at which the classical particle stops.',
  'Due pacchetti che oscillano nella stessa parabola': 'Two packets that oscillate in the same parabola',
  'Stato coerente': 'Coherent state',
  'Pacchetto più stretto': 'Narrower packet',
  'I due pacchetti sono fermi a sinistra, alla stessa distanza dal centro.':
    'The two packets are at rest on the left, at the same distance from the centre.',
  'Dopo un quarto di periodo passano per il centro. Lo stato coerente ha conservato la propria forma, l’altro è diventato {0} volte più largo.':
    'After a quarter of a period they pass through the centre. The coherent state has kept its own form, the other has become {0} times wider.',
  'Dopo mezzo periodo sono dalla parte opposta, e il secondo è tornato alla larghezza iniziale: si restringe e si allarga due volte in ogni oscillazione.':
    'After half a period they are on the opposite side, and the second has returned to its initial width: it narrows and widens twice in every oscillation.',
  'Dopo un periodo tutto è come all’inizio, qualunque sia la forma del pacchetto, perché i livelli sono equidistanti.':
    'After a period everything is as at the beginning, whatever the form of the packet, because the levels are equidistant.',
  'I livelli occupati durante un segnale, in due circuiti':
    'The levels occupied during a signal, in two circuits',
  'Livelli equidistanti': 'Equidistant levels',
  'Livelli diversi': 'Different levels',
  'All’inizio i due circuiti sono al livello 0.': 'At the beginning the two circuits are at level 0.',
  'Il segnale trasferisce la probabilità verso l’alto. Nel primo circuito il livello 2 contiene già il {0}.':
    'The signal transfers the probability upwards. In the first circuit level 2 already contains {0}.',
  'A destra tutta la probabilità è al livello 1: il segnale ha invertito il qubit. A sinistra i livelli occupati sono molti, e il livello 1 contiene il {0}.':
    'On the right all the probability is at level 1: the signal has inverted the qubit. On the left many levels are occupied, and level 1 contains {0}.',
  'Prolungando il segnale, il circuito di destra torna al livello 0. In quello di sinistra l’energia continua ad aumentare, e il {0} della probabilità si trova oltre il livello 7.':
    'When the signal is prolonged, the circuit on the right returns to level 0. In the one on the left the energy continues to increase, and {0} of the probability is beyond level 7.',
  // figures/mechanics/packets.mjs
  'Due pacchetti che si muovono con la stessa velocità e si allargano':
    'Two packets that move with the same velocity and widen',
  'Stretto all’inizio': 'Narrow at first',
  'Largo all’inizio': 'Wide at first',
  'I due pacchetti hanno larghezze {0} e {1}, in unità nelle quali ħ e la massa valgono 1, e la stessa velocità media.':
    'The two packets have widths {0} and {1}, in units in which ħ and the mass are 1, and the same mean velocity.',
  'Il più stretto contiene velocità più diverse fra loro, e si allarga rapidamente: la sua larghezza è {0}, quella dell’altro è ancora {1}.':
    'The narrower one contains velocities that differ more from one another, and widens rapidly: its width is {0}, that of the other is still {1}.',
  'Al tempo 6 le larghezze sono uguali, {0}.': 'At time 6 the widths are equal, {0}.',
  'In seguito il pacchetto che era più stretto è il più largo: {0} contro {1}. I centri hanno percorso la stessa distanza.':
    'Afterwards the packet that was narrower is the wider: {0} against {1}. The centres have travelled the same distance.',
  'La regione del piano delle fasi occupata da un pacchetto libero':
    'The region of the phase plane occupied by a free packet',
  'Quantità di moto': 'Momentum',
  'All’inizio posizione e quantità di moto sono indipendenti. La regione è un’ellisse con area {0}, in unità di ħ.':
    'At the beginning position and momentum are independent. The region is an ellipse with area {0}, in units of ħ.',
  'Gli stati con quantità di moto maggiore avanzano di più, e la regione si inclina. L’altezza è costante, la larghezza cresce.':
    'The states with greater momentum advance farther, and the region leans over. The height is constant, the width grows.',
  'L’ellisse è lunga e sottile, con area {0}. Chi trova la particella più avanti sa che la sua quantità di moto è maggiore: le due grandezze sono diventate correlate.':
    'The ellipse is long and thin, with area {0}. Whoever finds the particle farther ahead knows that its momentum is greater: the two quantities have become correlated.',
  'L’onda diffratta da una fenditura di tre larghezze': 'The wave diffracted by a slit of three widths',
  Fenditura: 'Slit',
  'Con una fenditura larga 8 lunghezze d’onda il primo zero si trova a {0}°, e quasi tutta l’intensità è concentrata in avanti.':
    'With a slit 8 wavelengths wide the first zero is at {0}°, and almost all the intensity is concentrated forwards.',
  'Dimezzando la larghezza il massimo centrale si allarga, fino a {0}°.':
    'When the width is halved the central maximum widens, up to {0}°.',
  'Con 2 lunghezze d’onda il primo zero è a {0}°. Localizzare meglio la particella ha reso più incerta la sua quantità di moto trasversale.':
    'With 2 wavelengths the first zero is at {0}°. To localise the particle better has made its transverse momentum more uncertain.',
  // figures/mechanics/phase.mjs
  'Un potenziale con due minimi e tre traiettorie nel piano delle fasi':
    'A potential with two minima and three trajectories in the phase plane',
  'Energia potenziale': 'Potential energy',
  'Con un’energia negativa la particella oscilla intorno al minimo di destra. La sfera ne mostra la posizione, il cubo anche la quantità di moto.':
    'With a negative energy the particle oscillates around the right-hand minimum. The sphere shows its position, the cube its momentum too.',
  'Con la stessa energia esiste un secondo moto, intorno al minimo di sinistra. Nessuna traiettoria collega i due.':
    'With the same energy there exists a second motion, around the left-hand minimum. No trajectory connects the two.',
  'Con un’energia superiore al rilievo la particella attraversa entrambe le regioni, e rallenta passando sopra l’origine.':
    'With an energy higher than the hill the particle crosses both regions, and slows down when passing over the origin.',
  'Due oscillatori nel piano della variabile complessa':
    'Two oscillators in the plane of the complex variable',
  'I due oscillatori partono da fermi, con spostamenti diversi. L’energia è proporzionale al quadrato del raggio.':
    'The two oscillators start from rest, with different displacements. The energy is proportional to the square of the radius.',
  'Dopo un ottavo di periodo entrambi hanno ruotato di 45° in verso orario. La perpendicolare sull’asse orizzontale dà la posizione.':
    'After an eighth of a period both have rotated by 45° clockwise. The perpendicular to the horizontal axis gives the position.',
  'Dopo un quarto di periodo passano insieme per l’origine, e la quantità di moto è massima in valore assoluto.':
    'After a quarter of a period they pass through the origin together, and the momentum is greatest in absolute value.',
  'Il periodo è lo stesso per le due ampiezze. Tutti i punti del piano ruotano come un disco rigido.':
    'The period is the same for the two amplitudes. All the points of the plane rotate like a rigid disc.',
  'Un insieme di stati di un pendolo che si deforma conservando l’area':
    'A set of states of a pendulum that is deformed while preserving its area',
  Angolo: 'Angle',
  'L’insieme degli stati possibili ha la forma di un’ellisse, e un’area di {0}.':
    'The set of the possible states has the form of an ellipse, and an area of {0}.',
  'Le oscillazioni più ampie sono più lente, e la regione comincia ad allungarsi. L’area è {0}.':
    'The wider oscillations are slower, and the region begins to lengthen. The area is {0}.',
  'Gli stati interni precedono quelli esterni. L’area è ancora {0}.':
    'The inner states precede the outer ones. The area is still {0}.',
  'Dopo un tempo maggiore la regione è una striscia ricurva, e la sua area è {0}.':
    'After a longer time the region is a curved strip, and its area is {0}.',
  // figures/mechanics/postulates.mjs
  'Un vettore proiettato su un piano e su una retta perpendicolare':
    'A vector projected onto a plane and onto a perpendicular line',
  'Secondo valore': 'Second value',
  'Primo valore': 'First value',
  'Lo stato ha componenti 0,64, −0,48 e 0,60. La grandezza vale lo stesso su tutto il piano, e ha un altro valore sulla retta verticale.':
    'The state has components 0.64, −0.48 and 0.60. The quantity has the same value on the whole plane, and another value on the vertical line.',
  'Se la misura dà il primo valore, con probabilità {0}, lo stato si proietta sul piano e poi riprende lunghezza 1. Le due componenti nel piano conservano il loro rapporto, e la sovrapposizione rimane.':
    'If the measurement gives the first value, with probability {0}, the state is projected onto the plane and then regains length 1. The two components in the plane keep their ratio, and the superposition remains.',
  'Se dà il secondo, con probabilità {0}, lo stato diventa verticale.':
    'If it gives the second, with probability {0}, the state becomes vertical.',
  'Nella versione di von Neumann il primo valore ridurrebbe lo stato a un solo asse del piano, per esempio questo. Il rapporto fra le due componenti andrebbe perduto senza che il risultato lo richieda.':
    'In von Neumann’s version the first value would reduce the state to a single axis of the plane, for example this one. The ratio between the two components would be lost without the result requiring it.',
  'Un vettore fisso, tre assi perpendicolari che ruotano e i quadrati delle proiezioni':
    'A fixed vector, three rotating perpendicular axes and the squares of the projections',
  'I quadrati delle tre proiezioni sono {0}, {1} e {2}, e la loro somma è 1.':
    'The squares of the three projections are {0}, {1} and {2}, and their sum is 1.',
  'La terna è ruotata, e le probabilità sono diventate {0}, {1} e {2}. La somma è ancora 1.':
    'The triple has rotated, and the probabilities have become {0}, {1} and {2}. The sum is still 1.',
  'Per una terza terna si trova {0}, {1} e {2}. Ogni asse appartiene a infinite terne, e in tutte riceve la stessa probabilità.':
    'For a third triple one finds {0}, {1} and {2}. Every axis belongs to infinitely many triples, and in all of them it receives the same probability.',
  'Con {0}, {1} e {2} la somma è di nuovo 1. Il teorema esclude che un’altra regola abbia questa proprietà per tutte le terne.':
    'With {0}, {1} and {2} the sum is again 1. The theorem excludes that another rule may have this property for all the triples.',
  'La probabilità di restare nello stato iniziale con un numero crescente di misure':
    'The probability of remaining in the initial state with an increasing number of measurements',
  'Tempo, rispetto alla durata del passaggio': 'Time, relative to the duration of the passage',
  'Con la sola misura finale la probabilità scende a zero: il passaggio si compie.':
    'With the final measurement alone the probability falls to zero: the passage is completed.',
  'Una misura a metà del tempo riporta il sistema all’inizio, e la probabilità finale è {0}.':
    'A measurement at half the time brings the system back to the beginning, and the final probability is {0}.',
  'Con quattro misure è {0}. Dopo ciascuna la discesa ricomincia lentamente, perché per tempi brevi dipende dal quadrato del tempo.':
    'With four measurements it is {0}. After each the descent begins again slowly, because for short times it depends on the square of the time.',
  'Con sedici misure la probabilità finale è {0}.': 'With sixteen measurements the final probability is {0}.',
  // figures/mechanics/rays.mjs
  'Tre percorsi della luce dall’aria all’acqua': 'Three paths of light from air to water',
  'Sorgente, nell’aria': 'Source, in the air',
  'Osservatore, nell’acqua': 'Observer, in the water',
  'Un percorso che entra subito nell’acqua richiede {0} nanosecondi.':
    'A path that enters the water at once requires {0} nanoseconds.',
  'Il segmento rettilineo, che è il percorso più breve, ne richiede {0}.':
    'The straight segment, which is the shortest path, requires {0}.',
  'Il tempo minimo, {0} nanosecondi, si ha attraversando la superficie a {1} metri dalla verticale della sorgente.':
    'The least time, {0} nanoseconds, is obtained by crossing the surface {1} metres from the vertical of the source.',
  'I fronti di un’onda che si rifrange': 'The fronts of a wave that is refracted',
  'Fronti nell’aria': 'Fronts in the air',
  'Fronti nell’acqua': 'Fronts in the water',
  'Nell’aria i fronti avanzano inclinati di 45° rispetto alla superficie.':
    'In the air the fronts advance inclined by 45° with respect to the surface.',
  'Nell’acqua l’onda è più lenta e i fronti sono più vicini. Sulla superficie le due serie devono coincidere, e l’inclinazione scende a {0}°.':
    'In the water the wave is slower and the fronts are closer together. On the surface the two series must coincide, and the inclination falls to {0}°.',
  'I raggi, perpendicolari ai fronti, cambiano direzione secondo la legge della rifrazione.':
    'The rays, perpendicular to the fronts, change direction according to the law of refraction.',
  'Le ampiezze di molti percorsi, disposte una di seguito all’altra':
    'The amplitudes of many paths, placed one after the other',
  'Percorsi lontani': 'Distant paths',
  'Percorsi vicini al minimo': 'Paths close to the minimum',
  'I percorsi lontani da quello di tempo minimo hanno fasi che variano rapidamente. Le loro frecce si avvolgono in una spirale e avanzano di poco.':
    'The paths far from that of least time have phases that vary rapidly. Their arrows wind into a spiral and advance little.',
  'I {0} percorsi che differiscono dal minimo per meno di mezza oscillazione hanno direzioni simili, e la loro somma è lunga {1}.':
    'The {0} paths that differ from the minimum by less than half an oscillation have similar directions, and their sum has length {1}.',
  'Gli altri percorsi formano una seconda spirale. La somma di tutte le {0} frecce è lunga {1}.':
    'The other paths form a second spiral. The sum of all the {0} arrows has length {1}.',
  'I tempi di arrivo a partire da una casella di una griglia':
    'The times of arrival starting from one cell of a grid',
  Partenza: 'Start',
  Arrivo: 'Arrival',
  'Il fronte avanza a partire dalla casella iniziale. L’altezza di ogni colonna è il tempo di arrivo, e finora è inferiore a {0}.':
    'The front advances starting from the initial cell. The height of every column is the time of arrival, and so far it is less than {0}.',
  'Nella zona lenta, a destra, le altezze crescono più rapidamente. Il fronte vi avanza di una casella mentre altrove ne percorre tre.':
    'In the slow zone, on the right, the heights grow more rapidly. The front advances there by one cell while elsewhere it travels three.',
  'Tutte le caselle sono state raggiunte. La più lontana richiede un tempo di {0}.':
    'All the cells have been reached. The farthest requires a time of {0}.',
  'Risalendo dalla casella di arrivo si trova il percorso minimo: più lungo nella zona veloce, quasi diritto in quella lenta.':
    'Going back from the cell of arrival one finds the least path: longer in the fast zone, almost straight in the slow one.',
  // figures/mechanics/schroedinger.mjs
  'Una funzione d’onda disegnata come una curva nello spazio': 'A wave function drawn as a curve in space',
  'Funzione d’onda': 'Wave function',
  'Un’onda con quantità di moto definita è un’elica. La distanza dall’asse, e quindi la densità, è la stessa in ogni punto, e l’elica ruota su sé stessa.':
    'A wave with definite momentum is a helix. The distance from the axis, and hence the density, is the same at every point, and the helix rotates about itself.',
  'Con la quantità di moto opposta l’elica è avvolta nell’altro verso. La sola parte reale non permetterebbe di distinguere i due casi.':
    'With the opposite momentum the helix is wound in the other sense. The real part alone would not make it possible to distinguish the two cases.',
  'Un pacchetto è un’elica limitata a una regione. La densità è diversa da zero soltanto dove la curva si allontana dall’asse.':
    'A packet is a helix limited to a region. The density is different from zero only where the curve moves away from the axis.',
  'La densità di probabilità e la corrente di una particella fra due pareti':
    'The probability density and the current of a particle between two walls',
  'Posizione fra le pareti': 'Position between the walls',
  'All’inizio la probabilità è concentrata a sinistra, e la corrente è nulla in ogni punto.':
    'At the beginning the probability is concentrated on the left, and the current is zero at every point.',
  'Dopo un quarto di periodo la corrente verso destra è massima al centro. Alle pareti è sempre nulla, perché nessuna probabilità le attraversa.':
    'After a quarter of a period the current to the right is greatest at the centre. At the walls it is always zero, because no probability crosses them.',
  'Dopo mezzo periodo la probabilità è a destra, e la corrente è di nuovo nulla.':
    'After half a period the probability is on the right, and the current is again zero.',
  'Nella seconda metà del periodo la corrente è diretta verso sinistra, e la distribuzione ritorna alla forma iniziale.':
    'In the second half of the period the current is directed to the left, and the distribution returns to its initial form.',
  'Un pacchetto d’onda in presenza di una forza uniforme': 'A wave packet in the presence of a uniform force',
  'Particella classica': 'Classical particle',
  Forza: 'Force',
  'Il pacchetto parte con una velocità diretta verso sinistra, mentre la forza agisce verso destra. La larghezza è {0}, in unità nelle quali ħ e la massa valgono 1.':
    'The packet starts with a velocity directed to the left, while the force acts to the right. The width is {0}, in units in which ħ and the mass are 1.',
  'Il centro si arresta e torna indietro nello stesso istante della particella classica.':
    'The centre stops and turns back at the same instant as the classical particle.',
  'Il moto è uniformemente accelerato. La larghezza è cresciuta a {0}.':
    'The motion is uniformly accelerated. The width has grown to {0}.',
  'Il centro coincide ancora con la posizione classica. La larghezza, {0}, è quella che il pacchetto avrebbe senza alcuna forza.':
    'The centre still coincides with the classical position. The width, {0}, is the one that the packet would have without any force.',
  // figures/mechanics/spin.mjs
  'Uno spin che descrive un cono attorno a un campo verticale':
    'A spin that describes a cone around a vertical field',
  Campo: 'Field',
  'Lo spin forma con il campo un angolo di 60 gradi. Una misura lungo il campo lo trova verso l’alto con probabilità 75%, una lungo x con probabilità {0}.':
    'The spin forms an angle of 60 degrees with the field. A measurement along the field finds it upwards with probability 75%, one along x with probability {0}.',
  'Dopo un quarto di giro la probabilità lungo il campo è la stessa, quella lungo x è scesa a {0}.':
    'After a quarter of a turn the probability along the field is the same, that along x has fallen to {0}.',
  'Dopo mezzo giro lo spin è inclinato dalla parte opposta, e la probabilità lungo x è {0}.':
    'After half a turn the spin is inclined to the opposite side, and the probability along x is {0}.',
  'Dopo un giro i valori medi sono tornati quelli iniziali. L’ampiezza ha cambiato segno, e la figura non può mostrarlo.':
    'After a turn the mean values have returned to the initial ones. The amplitude has changed sign, and the figure cannot show it.',
  'L’intensità di un interferometro per neutroni durante due giri dello spin':
    'The intensity of a neutron interferometer during two turns of the spin',
  'Angolo di precessione': 'Angle of precession',
  'Senza campo le due metà del fascio sono in fase, e l’intensità è massima.':
    'Without the field the two halves of the beam are in phase, and the intensity is greatest.',
  'Dopo mezzo giro lo spin ha la direzione opposta. L’intensità è la metà.':
    'After half a turn the spin has the opposite direction. The intensity is one half.',
  'Dopo un giro lo spin punta di nuovo nella direzione iniziale, e tuttavia le due metà si cancellano: l’ampiezza ha cambiato segno.':
    'After a turn the spin points again in the initial direction, and nevertheless the two halves cancel: the amplitude has changed sign.',
  'Dopo un secondo giro anche l’ampiezza è quella iniziale, e l’intensità torna al massimo.':
    'After a second turn the amplitude too is the initial one, and the intensity returns to its maximum.',
  'Il percorso di uno spin fra i due poli della sfera durante un segnale':
    'The path of a spin between the two poles of the sphere during a signal',
  'Lo spin è nel livello inferiore, al polo superiore della sfera. Il campo principale, da solo, lo lascerebbe fermo.':
    'The spin is in the lower level, at the upper pole of the sphere. The principal field alone would leave it still.',
  'Un campo debole che ruota alla frequenza giusta lo allontana dal polo un poco a ogni giro. Dopo il tempo π/2Ω è sull’orizzonte.':
    'A weak field that rotates at the right frequency moves it away from the pole a little at every turn. After the time π/2Ω it is on the horizon.',
  'Continuando il segnale, dopo il tempo π/Ω lo spin è rovesciato.':
    'If the signal continues, after the time π/Ω the spin is reversed.',
  'Se le due frequenze differiscono di una quantità pari a Ω, lo spin arriva a metà strada e poi torna indietro.':
    'If the two frequencies differ by an amount equal to Ω, the spin arrives halfway and then turns back.',
  'Con una differenza di 3Ω si scosta appena, e la probabilità di trovarlo rovesciato non supera {0}.':
    'With a difference of 3Ω it hardly moves away, and the probability of finding it reversed does not exceed {0}.',
  // figures/mechanics/waves.mjs
  'Un impulso che si riflette all’estremo fisso di una corda':
    'A pulse that is reflected at the fixed end of a string',
  'L’impulso si trova al centro della corda e si muove verso l’estremo fisso, a sinistra.':
    'The pulse is at the centre of the string and moves towards the fixed end, on the left.',
  'Avanza senza deformarsi, perché tutte le onde che lo compongono hanno la stessa velocità.':
    'It advances without being deformed, because all the waves that compose it have the same velocity.',
  'Nell’istante in cui raggiunge l’estremo, l’onda incidente e quella riflessa si annullano quasi dovunque.':
    'At the instant in which it reaches the end, the incident wave and the reflected one cancel almost everywhere.',
  'L’impulso torna indietro rovesciato, con la stessa altezza e la stessa larghezza.':
    'The pulse comes back inverted, with the same height and the same width.',
  'Una corda pizzicata in cinque istanti': 'A plucked string at five instants',
  'La corda viene tirata a un terzo della lunghezza e lasciata andare da ferma.':
    'The string is pulled at a third of its length and released from rest.',
  'La punta si divide in due spigoli che si allontanano con velocità v. Fra di essi la corda è un segmento rettilineo che trasla.':
    'The tip divides into two corners that move apart with velocity v. Between them the string is a straight segment that shifts parallel to itself.',
  'Dopo un quarto di periodo uno spigolo si è già riflesso a un estremo, e la forma è diversa da quella di partenza.':
    'After a quarter of a period one corner has already been reflected at one end, and the form is different from the starting one.',
  'Dopo mezzo periodo la corda ha la forma iniziale, rovesciata nei due sensi. Nell’altra metà del periodo ripercorre il moto all’indietro.':
    'After half a period the string has its initial form, inverted in both directions. In the other half of the period it runs through the motion backwards.',
  'Un gruppo di onde sull’acqua e una delle sue creste': 'A group of waves on water and one of its crests',
  'Il gruppo è centrato nell’origine, e la cresta segnata si trova due lunghezze d’onda dietro il centro.':
    'The group is centred at the origin, and the marked crest is two wavelengths behind the centre.',
  'La cresta avanza con velocità doppia, e ha quasi raggiunto il centro del gruppo.':
    'The crest advances with twice the velocity, and has almost reached the centre of the group.',
  'La cresta ha superato il centro e si abbassa. Quando uscirà dal gruppo sarà scomparsa.':
    'The crest has passed the centre and is sinking. When it leaves the group it will have disappeared.',
  // figures/mechanics/wells.mjs
  'L’onda di un elettrone in una buca di profondità decrescente, e il suo livello':
    'The wave of an electron in a well of decreasing depth, and its level',
  Onda: 'Wave',
  'Pareti di 2 elettronvolt: l’onda oltrepassa di poco i bordi della buca, e il livello, tratteggiato, è a {0} elettronvolt.':
    'Walls of 2 electronvolts: the wave extends a little beyond the edges of the well, and the level, dashed, is at {0} electronvolts.',
  'Pareti di 1 elettronvolt: le code si allungano, l’onda è meno curva e l’energia scende a {0} elettronvolt.':
    'Walls of 1 electronvolt: the tails lengthen, the wave is less curved and the energy falls to {0} electronvolts.',
  'Pareti di un quarto di elettronvolt: la probabilità di trovare l’elettrone fuori della buca supera un quinto, e il livello, a {0} elettronvolt, esiste ancora.':
    'Walls of a quarter of an electronvolt: the probability of finding the electron outside the well exceeds one fifth, and the level, at {0} electronvolts, still exists.',
  'I due stati inferiori di una doppia buca e il passaggio dall’una all’altra':
    'The two lowest states of a double well and the passage from one well to the other',
  'Stato pari': 'Even state',
  'Stato dispari': 'Odd state',
  'Densità della somma': 'Density of the sum',
  'Lo stato pari occupa le due buche con lo stesso segno, e non si annulla nella barriera. La sua energia è {0} elettronvolt.':
    'The even state occupies the two wells with the same sign, and does not vanish in the barrier. Its energy is {0} electronvolts.',
  'Lo stato dispari cambia segno al centro. L’energia è {0} elettronvolt, di poco superiore: la distanza è {1} millielettronvolt.':
    'The odd state changes sign at the centre. The energy is {0} electronvolts, slightly higher: the distance is {1} millielectronvolts.',
  'Sommando i due stati le onde si annullano a destra e si rinforzano a sinistra: la particella è nella prima buca.':
    'When the two states are added the waves cancel on the right and reinforce each other on the left: the particle is in the first well.',
  'Le due fasi avanzano a velocità diverse. Quando differiscono di mezzo giro la somma è diventata una differenza, e la particella è nella seconda buca, senza che la sua energia abbia mai raggiunto l’altezza della barriera.':
    'The two phases advance at different speeds. When they differ by half a turn the sum has become a difference, and the particle is in the second well, without its energy ever having reached the height of the barrier.',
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
    'After {0} arrivals the points seem to be placed at random. Every particle leaves a localised and undivided trace.',
  'Dopo {0} arrivi alcune zone risultano più popolate di altre.':
    'After {0} arrivals some areas are more populated than others.',
  'Dopo {0} arrivi si riconoscono le frange. La curva è la distribuzione prevista: descrive l’insieme degli arrivi, e il punto in cui cadrà la prossima particella rimane imprevedibile.':
    'After {0} arrivals the fringes can be recognised. The curve is the expected distribution: it describes the arrivals as a whole, and the point where the next particle will fall remains unpredictable.',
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
  'Energia cinetica massima dei fotoelettroni in funzione della frequenza della luce incidente sul sodio e sullo zinco':
    'Maximum kinetic energy of photoelectrons as a function of the frequency of light incident on sodium and zinc',
  'Frequenza della luce, in 10¹⁵ hertz': 'Frequency of the light, in 10¹⁵ hertz',
  Sodio: 'Sodium',
  Zinco: 'Zinc',
  'Per il sodio la soglia di emissione è circa {0} × 10¹⁵ Hz. Al di sotto di questa frequenza l’energia di un fotone è inferiore al lavoro di estrazione.':
    'The emission threshold for sodium is about {0} × 10¹⁵ Hz. Below this frequency the energy of a photon is less than the work function.',
  'Oltre la soglia, l’energia cinetica massima dei fotoelettroni cresce linearmente con la frequenza. A frequenza costante, un aumento dell’intensità fa crescere il numero di elettroni emessi.':
    'Above threshold, the maximum kinetic energy of the photoelectrons increases linearly with frequency. Increasing the intensity at a fixed frequency raises the number of electrons emitted.',
  'Per estrarre un elettrone dallo zinco occorre più energia che dal sodio. La retta dello zinco incontra perciò l’asse a una frequenza maggiore, con la stessa pendenza h.':
    'Removing an electron from zinc requires more energy than removing one from sodium. The zinc line therefore meets the axis at a higher frequency, with the same slope h.',
  'Livelli dell’idrogeno da 2 a 6 e transizioni verso il livello 2 che producono le prime tre righe della serie di Balmer':
    'Hydrogen levels 2 to 6 and the transitions to level 2 that produce the first three Balmer lines',
  'Nella transizione dal livello {0} al livello 2 l’atomo emette un fotone di lunghezza d’onda pari a circa {1} nm.':
    'In the transition from level {0} to level 2 the atom emits a photon with a wavelength of about {1} nm.',
  'I piani rappresentano i livelli di energia dell’idrogeno da 2 a 6. La distanza fra livelli consecutivi si riduce al crescere di n. Il livello fondamentale si trova al di sotto della porzione rappresentata.':
    'The planes show hydrogen energy levels 2 to 6. The spacing between successive levels decreases as n increases. The ground state lies below the range shown.',
  'Alla freccia più corta corrisponde la riga rossa, di lunghezza d’onda maggiore fra le tre.':
    'The shortest arrow corresponds to the red line, which has the longest wavelength of the three.',
  'Rispetto alla riga rossa, questa riga azzurra corrisponde a un fotone di energia maggiore.':
    'The photon corresponding to this blue line has more energy than the photon of the red line.',
  'La riga violetta completa il gruppo delle prime tre righe della serie di Balmer.':
    'This violet line is the third line of the Balmer series.',
  'Diffusione di un fotone X da parte di un elettrone e aumento della lunghezza d’onda al crescere dell’angolo di diffusione':
    'Scattering of an X-ray photon by an electron and the increase in wavelength with scattering angle',
  aumento: 'increase',
  'Raggio incidente': 'Incident ray',
  'Dopo l’urto con un elettrone inizialmente a riposo, il fotone emerge a 30° rispetto alla direzione incidente. La lunghezza d’onda aumenta di {0} picometri.':
    'After colliding with an electron initially at rest, the photon emerges at 30° to its original direction. Its wavelength increases by {0} picometres.',
  'Per una deviazione di 90° l’aumento è di {0} picometri, indipendentemente dalla lunghezza d’onda del fotone incidente.':
    'At a scattering angle of 90° the increase is {0} picometres, regardless of the incident photon’s wavelength.',
  'A 180° il fotone si propaga in verso opposto a quello iniziale. L’aumento della lunghezza d’onda raggiunge il massimo di {0} picometri, il doppio del valore a 90°.':
    'At 180° the photon travels in the opposite direction. The wavelength shift reaches its maximum of {0} picometres, twice the shift at 90°.',
  // figures/transition/cavity.mjs
  'Assorbimento di un raggio dopo tre riflessioni in una cavità e radiazione termica uscente dal foro':
    'Absorption of a ray after three reflections in a cavity and thermal radiation emerging through the aperture',
  Foro: 'Hole',
  'Parete a temperatura uniforme': 'Wall at uniform temperature',
  'Le pareti della cavità sono mantenute a temperatura uniforme. Il foro è l’unica apertura verso l’esterno, poiché il coperchio è stato omesso solo nel disegno.':
    'The cavity walls are held at a uniform temperature. The small aperture is the only opening to the outside. The lid is omitted from the drawing.',
  'Alla prima riflessione la parete assorbe l’80% dell’energia del raggio entrato dal foro. Prosegue nella cavità il restante {0}.':
    'At the first reflection the wall absorbs 80% of the energy of the incoming ray. The remaining {0} travels on through the cavity.',
  'La seconda parete assorbe l’80% dell’energia che le arriva. Dopo due riflessioni rimane quindi il {0} dell’energia iniziale.':
    'The second wall absorbs 80% of the energy reaching it. After two reflections, {0} of the original energy remains.',
  'Dopo tre riflessioni rimane lo {0} dell’energia iniziale. Poiché solo una minima parte può uscire di nuovo dal foro, l’apertura si comporta con buona approssimazione come un corpo nero.':
    'After three reflections, {0} of the original energy remains. Since very little can escape back through the aperture, the opening closely approximates a black body.',
  'Le frecce uscenti dal foro rappresentano la radiazione termica delle pareti. All’equilibrio la sua distribuzione spettrale dipende soltanto dalla temperatura della cavità.':
    'The arrows leaving the aperture represent thermal radiation from the walls. At equilibrium its spectrum depends only on the cavity temperature.',
  // figures/transition/chances.mjs
  'Distribuzione di probabilità della frazione di molecole nella metà sinistra di un recipiente, per 10 e per 100 molecole':
    'Probability distribution of the fraction of molecules in the left half of a container for 10 and 100 molecules',
  'Con dieci molecole, {0} delle {1} configurazioni equiprobabili ne collocano cinque a sinistra. Una sola configurazione le colloca tutte a sinistra.':
    'For ten molecules, {0} of the {1} equally likely configurations place five on the left. Only one puts all ten there.',
  'Con cento molecole le tre colonne del 40%, 50% e 60% comprendono i casi in cui a sinistra si trovano da 35 a 64 molecole. La loro probabilità complessiva è circa il {0}.':
    'For a hundred molecules, the bars at 40%, 50% and 60% cover the cases with 35 to 64 molecules on the left. Their combined probability is about {0}.',
  'Numero di palline nell’urna di sinistra durante le estrazioni e durante la loro ripetizione in ordine inverso':
    'Number of balls in the left urn as the draws are made and then repeated in reverse order',
  Estrazioni: 'Draws',
  Metà: 'Half',
  'Inizialmente l’urna di sinistra contiene tutte le 40 palline. A ogni estrazione si sceglie a caso un numero da 1 a 40 e si trasferisce la pallina corrispondente nell’altra urna.':
    'Initially all 40 balls are in the left urn. At each draw a number from 1 to 40 is chosen at random and the corresponding ball is moved to the other urn.',
  'In questa sequenza, dopo {0} estrazioni le due urne contengono per la prima volta lo stesso numero di palline, 20 ciascuna.':
    'In this sequence the urns first contain equal numbers of balls, 20 each, after {0} draws.',
  'Il numero di palline a sinistra oscilla intorno a 20. Il tempo medio di ritorno alla configurazione con tutte le palline a sinistra è di 2⁴⁰ estrazioni.':
    'The number of balls on the left fluctuates around 20. The mean return time to the configuration with all the balls on the left is 2⁴⁰ draws.',
  'Ripercorrendo in ordine inverso la sequenza dei numeri estratti, ogni pallina torna nell’urna da cui proveniva. Il tratto rosso riproduce così a ritroso tutte le variazioni del tratto blu.':
    'Replaying the numbers in reverse order returns each ball to the urn it came from. The red curve thus retraces the changes in the blue curve in reverse order.',
  // figures/transition/counting.mjs
  'Ripartizioni di una stessa energia totale fra tre risonatori con elementi di energia di due diverse grandezze':
    'Distributions of a fixed total energy among three resonators for two different energy element sizes',
  'Dei tre elementi uguali in cui è divisa l’energia E, il primo risonatore ne riceve due, il secondo uno e il terzo nessuno. Planck chiama «complessione» una ripartizione di questo tipo.':
    'Of the three equal elements making up the energy E, the first resonator receives two, the second one and the third none. Planck calls such a distribution a “complexion”.',
  'I tre elementi sono ora assegnati al secondo risonatore. Poiché gli elementi sono indistinguibili, scambiarli fra loro lascia invariata la complessione.':
    'All three elements now belong to the second resonator. Since the elements are indistinguishable, exchanging them leaves the distribution unchanged.',
  'Nella stringa 10101 ogni 1 indica un elemento e ogni 0 separa due risonatori consecutivi. Scegliendo le tre posizioni degli 1 fra le cinque disponibili si ottengono {0} complessioni.':
    'In the string 10101 each 1 denotes an element and each 0 separates adjacent resonators. Choosing three of the five positions for the ones gives {0} distributions.',
  'Dimezzando l’energia di ciascun elemento, per rappresentare la stessa energia totale occorrono sei elementi. Le posizioni possibili per i due separatori in una stringa di otto cifre danno {0} complessioni.':
    'Halving the energy of each element requires six elements for the same total energy. Choosing the two separator positions in a string of eight digits gives {0} distributions.',
  // figures/transition/fields.mjs
  'Due onde di uguale ampiezza e la loro somma, per tre differenze di fase':
    'Two waves of equal amplitude and their sum, for three differences of phase',
  Prima: 'First',
  Seconda: 'Second',
  'Quando le due onde sono in fase, l’ampiezza risultante è doppia. Poiché l’intensità è proporzionale al quadrato dell’ampiezza, diventa quattro volte quella di una singola onda.':
    'When the waves are in phase, the resultant amplitude doubles. Intensity is proportional to the square of the amplitude, so it rises to four times that of one wave.',
  'Una differenza di fase di un quarto di periodo porta l’intensità risultante a {0} volte quella di una singola onda. In questo caso le due intensità si sommano.':
    'With a phase difference of a quarter cycle the resulting intensity is {0} times that of one wave. In this case the two intensities add.',
  'In opposizione di fase, al massimo dell’una corrisponde il minimo dell’altra. Le ampiezze si cancellano in ogni punto e l’intensità risultante è nulla.':
    'When the waves are in opposite phase, a peak of one coincides with a trough of the other. The amplitudes cancel at every point and the resulting intensity is zero.',
  'Un’onda elettromagnetica, con il campo elettrico e quello magnetico perpendicolari':
    'An electromagnetic wave, with the electric and the magnetic field perpendicular',
  'Campo elettrico': 'Electric field',
  'Campo magnetico': 'Magnetic field',
  'Le frecce blu e quelle color ambra rappresentano il campo elettrico e il campo magnetico. Le due direzioni di oscillazione sono ortogonali fra loro e alla direzione di propagazione.':
    'The blue and amber arrows represent the electric and magnetic fields respectively. The two directions of oscillation are perpendicular to each other and to the direction of propagation.',
  'Durante la propagazione, i massimi dei due campi avanzano insieme. In ogni punto dell’asse il campo elettrico e quello magnetico si annullano nello stesso istante.':
    'As the wave travels, the maxima of both fields advance together. At each point along the axis the electric and magnetic fields vanish at the same instant.',
  'Nel vuoto la velocità di propagazione che si ricava dalle equazioni di Maxwell dipende dalla permittività e dalla permeabilità del vuoto e coincide con la velocità della luce.':
    'The speed of propagation derived from Maxwell’s equations in vacuum depends on the vacuum permittivity and permeability and equals the speed of light.',
  'Numero di ampiezze per n onde classiche a due componenti e per lo stato puro di n qubit':
    'Number of amplitudes for n classical waves with two components and for a pure state of n qubits',
  'Per ogni onda classica si specificano le ampiezze delle due componenti. Con n onde occorrono quindi 2n ampiezze, ossia 12 per le sei onde dell’ultima colonna.':
    'Each classical wave requires two component amplitudes. For n waves this gives 2n amplitudes, or 12 for the six waves in the last column.',
  'Lo sviluppo di uno stato puro di n qubit nella base computazionale ha un’ampiezza per ciascuna delle 2ⁿ stringhe binarie. Per sei qubit le ampiezze sono {0}.':
    'A pure state of n qubits expanded in the computational basis has one amplitude for each of the 2ⁿ binary strings. For six qubits there are {0} amplitudes.',
  // figures/transition/isochromatic.mjs
  'Le misure di Rubens e Kurlbaum a 51,2 micrometri e le previsioni di tre leggi':
    'The measurements of Rubens and Kurlbaum at 51.2 micrometres and the predictions of three laws',
  'Temperatura, °C': 'Temperature, °C',
  'Deviazione, mm': 'Deflection, mm',
  Misure: 'Measurements',
  'I punti riportano le deviazioni dello strumento misurate da Rubens e Kurlbaum a 51,2 micrometri. Fra 20 °C e 1500 °C l’andamento è quasi lineare.':
    'The points give the instrument deflections measured by Rubens and Kurlbaum at 51.2 micrometres. The trend is nearly linear from 20 °C to 1500 °C.',
  'La curva di Wien passa per il punto misurato a 1000 °C, ma alle temperature superiori si appiattisce. A 1500 °C la deviazione prevista è di {0} mm, quella osservata di {1} mm.':
    'The Wien curve passes through the measurement at 1000 °C but flattens at higher temperatures. At 1500 °C the predicted deflection is {0} mm and the observed value is {1} mm.',
  'La curva di Rayleigh passa al di sotto delle misure intermedie fra 20 °C e 1000 °C. A 1500 °C la deviazione prevista, {0} mm, supera quella osservata.':
    'The Rayleigh curve falls below the intermediate measurements between 20 °C and 1000 °C. At 1500 °C the predicted deflection of {0} mm exceeds the measured value.',
  'A 1500 °C la legge di Planck prevede una deviazione di circa {0} mm. Anche alle altre temperature lo scarto fra curva e misure rimane entro pochi millimetri.':
    'At 1500 °C Planck’s law predicts a deflection of about {0} mm. At the other temperatures the curve also stays within a few millimetres of the measurements.',
  // figures/transition/limits.mjs
  'Le distribuzioni della posizione e della quantità di moto di una particella':
    'The distributions of the position and of the momentum of a particle',
  'quantità di moto': 'momentum',
  'Gli scarti quadratici medi della posizione e della quantità di moto valgono rispettivamente {0} e {1}. Nelle unità scelte il loro prodotto raggiunge il minimo consentito, pari a 0,5.':
    'The standard deviations of position and momentum are {0} and {1} respectively. In these units their product attains the minimum allowed value of 0.5.',
  'Quando lo scarto quadratico medio della posizione si riduce a {0}, quello della quantità di moto sale a {1}. La prima gaussiana si restringe e la seconda si allarga.':
    'As the standard deviation of position falls to {0}, that of momentum rises to {1}. The first Gaussian narrows and the second broadens.',
  'Allargando la distribuzione della posizione fino a uno scarto quadratico medio di {0}, si riduce a {1} quello della quantità di moto. Il prodotto dei due scarti vale ancora 0,5.':
    'Broadening the position distribution to a standard deviation of {0} reduces the momentum standard deviation to {1}. Their product is still 0.5.',
  'Arco di circonferenza che lega la visibilità delle frange alla distinguibilità dei due cammini':
    'Circular arc relating fringe visibility to the distinguishability of the two paths',
  frange: 'fringes',
  Cammino: 'Path',
  cammino: 'path',
  'Quando i due cammini equiprobabili sono indistinguibili, la visibilità delle frange è massima. La probabilità di indovinare il cammino è 1/2.':
    'When the two equally likely paths are indistinguishable, fringe visibility is maximal. The probability of guessing the path correctly is 1/2.',
  'Nel punto intermedio dell’arco la distinguibilità dei cammini è circa il {0} e la visibilità delle frange circa l’{1}. Prima dell’arrotondamento, la somma dei quadrati delle due grandezze vale 1.':
    'At the intermediate point on the arc, path distinguishability is about {0} and fringe visibility about {1}. Before rounding, the squares of the two quantities sum to 1.',
  'All’estremo superiore dell’arco la distinguibilità raggiunge il 100%. Si può identificare con certezza il cammino e il contrasto delle frange si annulla.':
    'At the upper end of the arc, distinguishability reaches 100%. The path can be identified with certainty and the fringe contrast vanishes.',
  // figures/transition/mechanics.mjs
  'Elementi diagonali del commutatore qp − pq per l’oscillatore troncato a quattro, sei e otto livelli':
    'Diagonal entries of the commutator qp − pq for an oscillator truncated to four, six and eight levels',
  'Con quattro livelli, i primi tre elementi diagonali di qp − pq valgono 1 in unità di iħ e il quarto vale {0}. La somma si annulla, come richiede la traccia di un commutatore di matrici finite.':
    'With four levels, the first three diagonal entries of qp − pq are 1 in units of iħ and the fourth is {0}. Their sum vanishes, as the trace of a commutator of finite matrices must.',
  'Portando il numero di livelli a sei, anche la quarta e la quinta colonna raggiungono il valore 1. La sesta le compensa tutte con un valore di {0}.':
    'With six levels the fourth and fifth columns also reach 1. The sixth column balances all five with a value of {0}.',
  'Con otto livelli si hanno sette valori uguali a 1 e un ultimo valore pari a −7. Qualunque sia la dimensione finita delle matrici, il vincolo sulla traccia impedisce che tutti i valori siano 1.':
    'With eight levels there are seven entries equal to 1 and a final entry of −7. In any finite dimension the trace condition prevents all entries from being 1.',
  'Funzioni d’onda dei primi tre livelli di una buca a pareti infinite e densità di probabilità del terzo livello':
    'Wave functions of the three lowest levels in an infinite well and probability density of the third level',
  'La funzione d’onda si annulla sulle due pareti della buca. Nello stato fondamentale fra le pareti è compresa una semionda, priva di nodi interni.':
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
  'Se il vettore di stato descrive interamente il sistema e la sua evoluzione è sempre lineare, una misura su una sovrapposizione di autostati con esiti diversi pone un problema per l’unicità dell’esito.':
    'If the state vector describes the system completely and its evolution is always linear, measuring a superposition of eigenstates with different outcomes poses a problem for the uniqueness of the result.',
  'Nella teoria di de Broglie e Bohm una descrizione completa del sistema richiede, oltre alla funzione d’onda, le posizioni delle particelle. Si attenua quindi il primo riquadro.':
    'In de Broglie–Bohm theory a complete description requires the particle positions as well as the wave function. The first panel therefore fades.',
  'Nelle teorie del collasso spontaneo, le localizzazioni casuali interrompono l’evoluzione lineare di Schrödinger. Il secondo riquadro indica l’ipotesi che si modifica.':
    'In spontaneous collapse theories, random localisations interrupt linear Schrödinger evolution. The second panel marks the assumption that changes.',
  'Nell’interpretazione di Everett l’unicità dell’esito vale per l’osservatore in ciascun ramo. Lo stato complessivo contiene termini associati a registrazioni diverse.':
    'In Everett’s interpretation the observer in each branch records a single outcome. The full state contains terms corresponding to different records.',
  'Pesi dei rami dopo la misura di due qubit preparati indipendentemente nello stesso stato':
    'Branch weights after measuring two qubits independently prepared in the same state',
  'Prima della misura, al solo stato iniziale dell’osservatore corrisponde la colonna di peso 1. Le ampiezze dei due esiti per il primo qubit sono 3/5 e 4/5.':
    'Before the measurement the single initial state of the observer corresponds to the column of weight 1. The amplitudes of the two outcomes for the first qubit are 3/5 and 4/5.',
  'Dopo la prima misura ciascun ramo contiene una diversa registrazione dell’esito. I quadrati delle ampiezze, 9/25 e 16/25, danno i pesi del 36% e del 64%.':
    'After the first measurement each branch contains a different record. The squared amplitudes, 9/25 and 16/25, give weights of 36% and 64%.',
  'La seconda misura divide ciascun ramo nelle stesse proporzioni. I due rami con esiti diversi hanno entrambi peso 0,36 × 0,64, circa il 23% del totale.':
    'The second measurement splits each branch in the same proportions. Each of the two branches with different outcomes has weight 0.36 × 0.64, about 23% of the total.',
  'Le traiettorie delle particelle dopo due fenditure, nella teoria di de Broglie e Bohm':
    'The trajectories of the particles after two slits, in the theory of de Broglie and Bohm',
  'prima fenditura': 'first slit',
  'seconda fenditura': 'second slit',
  'I punti presso le fenditure rappresentano possibili posizioni iniziali, distribuite secondo la regola di Born. Nella teoria di de Broglie e Bohm ogni particella ha una posizione determinata.':
    'The dots at the slits represent possible initial positions distributed according to the Born rule. In de Broglie–Bohm theory each particle has a definite position.',
  'La particella attraversa una sola fenditura, mentre l’onda che ne determina la velocità passa per entrambe. In corrispondenza delle frange chiare le traiettorie si addensano.':
    'Each particle passes through one slit, while the wave determining its velocity passes through both. The trajectories cluster at the bright fringes.',
  'Nella figura, simmetrica rispetto all’asse tratteggiato, le traiettorie rimangono dalla parte della fenditura di provenienza. La distribuzione degli arrivi segue la regola di Born.':
    'In this symmetric arrangement each trajectory stays on the same side of the dashed axis as its slit of origin. The distribution of arrivals follows the Born rule.',
  // figures/transition/reality.mjs
  'Nove osservabili di due qubit in una tabella, con il prodotto di ogni riga e di ogni colonna':
    'Nine observables of two qubits in a table, with the product of every row and of every column',
  'Ogni casella rappresenta un’osservabile con esiti +1 e −1. Per esempio, XI indica X sul primo qubit e ZZ il prodotto delle due Z. Le tre osservabili di una stessa riga o colonna sono compatibili.':
    'Each cell represents an observable with outcomes +1 and −1. For example, XI denotes X on the first qubit and ZZ the product of the two Z observables. The three observables in any row or column are compatible.',
  'I segni a destra indicano che, qualunque sia lo stato dei due qubit, il prodotto dei tre esiti di ogni riga vale +1.':
    'The signs on the right indicate that the product of the three outcomes in each row is +1 for any state of the two qubits.',
  'Nelle prime due colonne il prodotto vale ancora +1. Nell’ultima, indicata dal segno rosso, le tre osservabili hanno prodotto −I e i loro esiti danno −1.':
    'The first two columns also give +1. In the last column, marked in red, the three observables multiply to −I and their outcomes to −1.',
  'Assegnando +1 a ogni casella si viola l’ultimo vincolo. Nessuna assegnazione indipendente dal contesto soddisfa tutti e sei i vincoli, poiché il prodotto dei nove valori dovrebbe dare +1 per righe e −1 per colonne.':
    'Assigning +1 to every cell violates the last constraint. No context-independent assignment can meet all six, since the nine values would have to multiply to +1 by rows and −1 by columns.',
  'Valori della combinazione CHSH per le sedici assegnazioni locali deterministiche e per una coppia di Bell':
    'Values of the CHSH expression for the sixteen deterministic local assignments and for a Bell pair',
  'Risposte locali': 'Local responses',
  'Per ciascuno dei due osservatori si fissano due risposte, una per ogni direzione di misura. Le quattro risposte, ciascuna pari a +1 o −1, ammettono sedici assegnazioni e danno sempre S = 2 oppure S = −2.':
    'Each observer has two fixed responses, one for each measurement direction. The four responses, each +1 or −1, admit sixteen assignments, all giving S = 2 or S = −2.',
  'Scegliendo a caso fra le sedici assegnazioni si ottiene una media ponderata dei valori di S. Quali che siano i pesi, la media rimane fra le due linee tratteggiate, a −2 e a 2.':
    'Randomly selecting among the sixteen assignments gives a weighted mean of the values of S. Whatever the weights, the mean lies between the dashed lines at −2 and 2.',
  'Per una coppia di Bell e le direzioni di misura scelte, la meccanica quantistica prevede S ≈ {0}. L’altezza della colonna di destra supera dunque il limite di 2 imposto dai modelli locali.':
    'For a Bell pair and the chosen measurement directions the quantum prediction is S ≈ {0}. The right-hand column exceeds the upper bound of 2 for the local theories considered.',
  // figures/transition/resonators.mjs
  'L’energia media di cinque risonatori di frequenza crescente alla stessa temperatura':
    'The mean energy of five resonators of increasing frequency at the same temperature',
  'Le cifre alla base indicano i valori iniziali di hν/kT. Secondo l’equipartizione classica l’energia media di ciascun risonatore è kT, perciò le cinque colonne hanno uguale altezza.':
    'The numbers along the base are the initial values of hν/kT. Classical equipartition gives each resonator a mean energy of kT, so the five columns have equal heights.',
  'Secondo la legge di Planck l’energia media diminuisce al crescere della frequenza. Passa dal {0} di kT per hν = kT allo {1} di kT per hν = 8kT.':
    'According to Planck’s law the mean energy decreases as frequency increases. It falls from {0} of kT at hν = kT to {1} of kT at hν = 8kT.',
  'Al raddoppiare della temperatura i rapporti hν/kT si dimezzano. Per l’ultimo risonatore il rapporto passa da 8 a 4 e l’energia media raggiunge circa il 7,5% del nuovo valore di kT.':
    'Doubling the temperature halves each ratio hν/kT. For the last resonator the ratio falls from 8 to 4 and its mean energy reaches about 7.5% of the new value of kT.',
  // figures/transition/returning.mjs
  'Densità di probabilità della posizione di un oscillatore armonico e confronto con la distribuzione classica a tre diverse energie':
    'Position probability density of a harmonic oscillator compared with the classical distribution at three energies',
  'Posizione divisa per l’ampiezza': 'Position divided by amplitude',
  Quantistica: 'Quantum',
  Classica: 'Classical',
  'La densità classica aumenta verso i punti di inversione, dove l’oscillatore rallenta. La densità quantistica del primo stato eccitato presenta due massimi e si annulla al centro.':
    'The classical density increases towards the turning points, where the oscillator slows down. The quantum density in the first excited state has two peaks and vanishes at the centre.',
  'Al livello n = 6 la densità quantistica oscilla più rapidamente. Per confrontarla con la curva classica si può calcolarne la media su intervalli che comprendono più oscillazioni.':
    'At n = 6 the quantum density oscillates more rapidly. Averaging over intervals that span several oscillations allows a comparison with the classical curve.',
  'Al livello n = 40 le oscillazioni sono ancora visibili, ma la densità media su intervalli che ne comprendono parecchie si avvicina alla distribuzione classica.':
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
  'Alle basse frequenze l’equipartizione classica approssima la legge di Planck. Prolungando la curva classica a tutte le frequenze si otterrebbe un’energia totale infinita.':
    'At low frequencies classical equipartition approximates Planck’s law. Extending the classical curve to all frequencies would give an infinite total energy.',
  // figures/transition/states.mjs
  'Traiettorie di un pendolo nel piano dell’angolo e del momento coniugato per quattro valori dell’energia':
    'Pendulum trajectories in the plane of angle and conjugate momentum for four energies',
  'Momento coniugato': 'Conjugate momentum',
  Oscillazioni: 'Oscillations',
  Rotazioni: 'Rotations',
  'L’angolo e il momento coniugato individuano lo stato del pendolo. Nel punto evidenziato l’inclinazione è massima per questa oscillazione e il momento si annulla.':
    'The angle and its conjugate momentum specify the state of the pendulum. At the highlighted point the angle has its greatest magnitude for this oscillation and the momentum vanishes.',
  'In assenza di attrito l’energia si conserva. Dopo un’oscillazione completa il punto torna ai valori iniziali dell’angolo e del momento, chiudendo la traiettoria.':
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
  'A ogni raddoppiamento la prima cifra dopo la virgola scompare e una nuova cifra entra da destra. Dopo quattro passi restano sei delle dieci cifre iniziali.':
    'Each doubling drops the first digit after the binary point and brings in a new digit on the right. After four steps six of the original ten digits remain.',
  'Dopo otto passi restano soltanto due cifre del prefisso comune. I due numeri distano ora circa {0}.':
    'After eight steps only two digits of the common prefix remain. The numbers are now about {0} apart.',
  'Dopo dieci passi tutte le cifre visibili provengono dalla parte inizialmente esclusa dal confronto. Le prime dieci cifre, da sole, non consentivano quindi di prevedere lo stato attuale.':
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
  'Trasmissione attraverso una barriera di potenziale': 'An electron against a barrier',
  Trasmissione: 'Transmission',
  Riflessione: 'Reflection',
  'Densità massima': 'Greatest density',
  'Distanza 1/κ': 'Distance 1/κ',
  'Onda sulla barriera': 'Wave on the barrier',
  'Per un elettrone incidente da sinistra, il primo grafico confronta la densità di probabilità dello stato stazionario con il profilo della barriera di potenziale, alta un elettronvolt e indicata in ambra. Il secondo riporta il coefficiente di trasmissione per energie fino a due elettronvolt. Sulla scala logaritmica, a ogni intervallo verso il basso corrisponde una riduzione di un fattore cento.':
    'The first diagram shows the density of the stationary state, with the electron coming from the left, and the potential in amber; the barrier is one electronvolt high. The second shows the transmission for all the energies up to two electronvolts, on a logarithmic scale: every horizontal line is a hundredth of the preceding one.',
  'La densità di probabilità e il potenziale': 'The probability density and the potential',
  'La trasmissione al variare dell’energia': 'The transmission as the energy varies',
  'Numero delle barriere': 'Number of barriers',
  'Una barriera': 'One barrier',
  'Due barriere': 'Two barriers',
  'Energia dell’elettrone': 'Energy of the electron',
  'Spessore di ogni barriera': 'Thickness of each barrier',
  'Con due barriere, separate da un nanometro, la trasmissione ha massimi molto stretti per energie vicine ai livelli della buca compresa fra esse. Le onde che vi rimbalzano si sommano in fase, la densità all’interno diventa molto grande, e un elettrone che verrebbe quasi sempre respinto da ciascuna barriera le attraversa entrambe.':
    'With two barriers, one nanometre apart, the transmission has very narrow maxima for energies close to the levels of the well comprised between them. The waves that bounce there add up in phase, the density inside becomes very large, and an electron that would almost always be turned back by each barrier passes through both.',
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
  'Scelto il codice, si possono introdurre errori su uno o più qubit. Le misure di parità forniscono la sindrome necessaria a individuare l’operazione di recupero senza rivelare il valore del qubit logico.':
    'The experiment makes it possible to choose a code and to alter one or more of its qubits. The controls measure parities, without revealing the value of the logical qubit, and the resulting syndrome determines the recovery.',
  Codice: 'Code',
  'Togli gli errori': 'Remove the errors',
  'Sono indicate in rosso le lettere che anticommutano con l’errore: un controllo dà 1 quando il loro numero è dispari. Le posizioni seguono l’indice crescente da sinistra a destra, come nelle slide.':
    'The letters that anticommute with the error are shown in red: a control gives 1 when their number is odd. The positions follow the increasing index from left to right, as in the slides.',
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
  'Il vettore e la sua immagine stanno sulla stessa retta: è un autovettore, con autovalore {0}.':
    'The vector and its image lie on the same line: it is an eigenvector, with eigenvalue {0}.',
  'Il vettore e la sua immagine hanno direzioni diverse. Le due rette sottili sono quelle degli autovettori.':
    'The vector and its image have different directions. The two thin lines are those of the eigenvectors.',
  'Direzione del vettore': 'Direction of the vector',
  'La freccia blu rappresenta un vettore unitario e quella in ambra la sua immagine mediante la matrice. La curva è l’immagine della circonferenza unitaria. Ruotando il vettore fino ad allineare le due frecce si individua una direzione propria.':
    'The blue arrow is a vector of length 1, the amber one its image. The curve gathers the images of all the vectors of the circle. Rotate the vector until the two arrows lie on the same line.',
  'Un vettore e la sua immagine': 'A vector and its image',
  'Primo autovettore': 'First eigenvector',
  'Secondo autovettore': 'Second eigenvector',
  'Primo elemento diagonale': 'First diagonal element',
  'Secondo elemento diagonale': 'Second diagonal element',
  'Elemento fuori dalla diagonale': 'Element off the diagonal',
  'Con l’elemento fuori dalla diagonale uguale a zero gli autovettori sono gli assi. Se inoltre i due elementi diagonali sono uguali, ogni vettore è un autovettore, e la direzione delle due rette è arbitraria.':
    'With the element off the diagonal equal to zero the eigenvectors are the axes. If moreover the two diagonal elements are equal, every vector is an eigenvector, and the direction of the two lines is arbitrary.',
  // lab/experiments/harmonics.mjs
  'Corda pizzicata': 'Plucked string',
  Costante: 'Constant',
  Rampa: 'Ramp',
  Impulso: 'Pulse',
  'Sintesi di un segnale mediante serie di Fourier': 'Composing a form with sinusoids',
  'Quadrato medio dell’errore': 'Mean square of the error',
  'Ultimo coefficiente': 'Last coefficient',
  'Massimo della somma': 'Maximum of the sum',
  'Il primo diagramma mostra la forma da riprodurre, la somma delle prime sinusoidi e, in ambra, l’ultima aggiunta. Il secondo mostra i valori assoluti dei primi quaranta coefficienti; quelli già impiegati sono in ambra.':
    'The first diagram shows the form to be reproduced, the sum of the first sinusoids and, in amber, the last one added. The second shows the absolute values of the first forty coefficients; those already employed are in amber.',
  Forma: 'Form',
  'La forma e la somma delle sinusoidi': 'The form and the sum of the sinusoids',
  'I coefficienti': 'The coefficients',
  'Numero di sinusoidi': 'Number of sinusoids',
  'I coefficienti della corda pizzicata, che è continua, diminuiscono come l’inverso del quadrato del numero d’ordine; quelli delle forme con un salto come l’inverso. L’impulso stretto è il caso estremo: i suoi coefficienti restano rilevanti fino in prossimità della ventesima armonica, in accordo con la disuguaglianza fra le larghezze.':
    'The coefficients of the plucked string, which is continuous, decrease as the inverse of the square of the ordinal number; those of the forms with a jump as the inverse. The narrow pulse is the extreme case: its coefficients remain considerable until near the twentieth harmonic, in agreement with the inequality between the widths.',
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
  'La misura dei due qubit nella base computazionale dà 00 con probabilità p e 11 con probabilità 1 − p. Se si misura il secondo qubit lungo la direzione scelta, i punti in ambra rappresentano gli stati del primo condizionati ai due esiti. Le aree sono proporzionali alle rispettive probabilità e il vettore blu rappresenta lo stato ridotto del primo qubit.':
    'Two qubits are in the state that contains 00 with probability p and 11 with probability 1 − p. The second is measured along a direction that can be chosen. The two amber points are the states in which the first is after the two outcomes, with an area proportional to the probability; the blue arrow is its density matrix.',
  'Una sezione della sfera, con la freccia della matrice densità e la corda dei due esiti':
    'A section of the sphere, with the arrow of the density matrix and the chord of the two outcomes',
  'Direzione della misura sul secondo': 'Direction of the measurement on the second',
  'Probabilità di 00': 'Probability of 00',
  'Cambiando la direzione della misura la corda ruota attorno alla punta della freccia, che resta immobile. Con p = 1 lo stato è un prodotto, e la misura sul secondo qubit è senza effetto sul primo.':
    'When the direction of the measurement is changed the chord rotates around the tip of the arrow, which remains motionless. With p = 1 the state is a product, and the measurement on the second qubit has no effect on the first.',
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
  Ferma: 'Stop',
  'Nel primo grafico, esteso su settanta nanometri, la curva blu rappresenta la densità di probabilità e quella tratteggiata la parte reale della funzione d’onda. La linea verticale segue la posizione della particella classica. Il secondo grafico riporta la distribuzione dei numeri d’onda fra −8 e 8 per nanometro.':
    'The first diagram shows seventy nanometres of the line, with the probability density in blue and the real part of the wave function dashed; the vertical line follows the classical particle. The second shows the distribution of the wave numbers between −8 and 8 per nanometre.',
  'La densità di probabilità dell’elettrone': 'The probability density of the electron',
  'La distribuzione dei numeri d’onda': 'The distribution of the wave numbers',
  'Larghezza iniziale': 'Initial width',
  'Numero d’onda medio': 'Mean wave number',
  'Durante il moto la parte reale presenta oscillazioni più fitte davanti e più rade dietro: le componenti veloci hanno preceduto le altre. La distribuzione dei numeri d’onda resta identica, perché nessuna forza agisce sull’elettrone.':
    'During the motion the real part has closer oscillations in front and more widely spaced ones behind: the fast components have preceded the others. The distribution of the wave numbers remains identical, because no force acts on the electron.',
  // lab/experiments/parabola.mjs
  'Evoluzione di un pacchetto nel potenziale armonico': 'A packet in the parabola',
  periodi: 'periods',
  'Quanti in media': 'Mean number of quanta',
  'Il primo diagramma mostra la densità di probabilità e la parabola; il punto segue la particella classica. Il secondo mostra la probabilità di trovare 0, 1, 2 e più quanti, fino a {0}. Le lunghezze sono misurate in unità di √(ħ/mω), le quantità di moto in unità di √(ħmω).':
    'The first diagram shows the probability density and the parabola; the point follows the classical particle. The second shows the probability of finding 0, 1, 2 and more quanta, up to {0}. Lengths are measured in units of √(ħ/mω), momenta in units of √(ħmω).',
  'La densità di probabilità del pacchetto': 'The probability density of the packet',
  'La distribuzione del numero dei quanti': 'The distribution of the number of quanta',
  'Spostamento iniziale': 'Initial displacement',
  'Larghezza, rispetto a quella naturale': 'Width, relative to the natural one',
  'Durante il moto la distribuzione dei quanti resta identica, perché l’energia si conserva. Con la larghezza naturale lo stato è coerente, e la distribuzione è quella di Poisson. Con una larghezza diversa e spostamento nullo compaiono soltanto i numeri pari, poiché la funzione d’onda è simmetrica.':
    'During the motion the distribution of the quanta remains identical, because the energy is conserved. With the natural width the state is coherent, and the distribution is Poisson’s. With a different width and zero displacement only the even numbers appear, since the wave function is symmetric.',
  // lab/experiments/pendulums.mjs
  'Sensibilità del pendolo alle condizioni iniziali': 'Two almost equal pendulums',
  'Tempo trascorso': 'Time elapsed',
  'Distanza fra i due stati': 'Distance between the two states',
  'Distanza maggiore di 1': 'Distance greater than 1',
  mai: 'never',
  'dal tempo {0}': 'from time {0}',
  'Due pendoli identici, soggetti allo stesso smorzamento e alla stessa forza periodica, partono da posizioni angolari leggermente diverse. Nel piano delle fasi l’ascissa indica l’angolo e l’ordinata la velocità angolare. Il secondo grafico riporta la distanza fra i due stati nel tempo su una scala logaritmica in cui ogni intervallo corrisponde a un fattore cento.':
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
  'Le tre curve confrontano lo spettro di emissione del corpo nero previsto dalla legge di Planck con quelli ricavati dalla legge di Wien e dal principio classico di equipartizione. Al variare della temperatura la scala verticale si adatta in modo da mantenere il massimo della curva di Planck alla stessa altezza.':
    'The energy emitted by a black body at every wavelength, according to Planck’s law, to Wien’s and to the equipartition of classical physics. The vertical scale adapts to the temperature, so that the maximum of Planck’s curve keeps the same height.',
  'Lo spettro previsto dalle tre leggi': 'The spectrum predicted by the three laws',
  Temperatura: 'Temperature',
  'Lunghezza d’onda del confronto': 'Wavelength of the comparison',
  'La banda chiara indica la luce visibile. La curva dell’equipartizione cresce senza limite verso le lunghezze d’onda minori ed esce dal diagramma; alle maggiori si avvicina a quella di Planck, dalla quale invece la legge di Wien si allontana.':
    'The light band indicates visible light. The curve of equipartition grows without limit towards the shorter wavelengths and leaves the diagram; at the longer ones it approaches Planck’s, from which Wien’s law instead moves away.',
  // lab/experiments/ranks.mjs
  'Approssimazione di un’immagine a rango ridotto': 'An image with few terms',
  'Probabilità conservata': 'Probability preserved',
  'Rango dell’immagine': 'Rank of the image',
  'Numeri da conservare': 'Numbers to be kept',
  'Punti dell’immagine': 'Points of the image',
  'A sinistra un’immagine di {0} righe e {1} colonne, a destra quella ricostruita con i termini più grandi della sua decomposizione. Le colonne in basso sono i coefficienti in ordine decrescente, e quelle piene i termini usati.':
    'On the left an image of {0} rows and {1} columns, on the right the one reconstructed with the greatest terms of its decomposition. The columns at the bottom are the coefficients in decreasing order, and the solid ones the terms used.',
  Bande: 'Bands',
  Disco: 'Disc',
  'Punti a caso': 'Random points',
  'L’immagine di partenza e quella ricostruita': 'The starting image and the reconstructed one',
  'I coefficienti della decomposizione': 'The coefficients of the decomposition',
  'Numero dei termini': 'Number of terms',
  'Ogni termine richiede i {0} valori di una colonna e i {1} di una riga. La rappresentazione conviene quando i termini necessari sono meno di {2}.':
    'Every term requires the {0} values of a column and the {1} of a row. The representation is convenient when the necessary terms are fewer than {2}.',
  // lab/experiments/resonance.mjs
  'Risonanza di uno spin in un campo magnetico': 'A spin in resonance',
  'Probabilità di 1': 'Probability of 1',
  'Massimo raggiungibile': 'Greatest attainable',
  'Velocità della rotazione': 'Speed of the rotation',
  'Angolo percorso': 'Angle travelled',
  'Uno spin preparato nel livello 0 è sottoposto a un impulso di intensità Ω. Il primo grafico mostra la probabilità di occupazione del livello 1 fino all’istante 4π/Ω. Il secondo riporta la stessa probabilità al termine dell’impulso per scarti di frequenza compresi fra −6Ω e 6Ω.':
    'A spin starts from level 0 and receives a signal of intensity Ω. The first diagram shows the probability of finding it in level 1 as time passes, up to 4π/Ω; the second shows it at the end of the chosen signal, for all the differences of frequency between −6Ω and 6Ω.',
  'La probabilità del livello 1 nel tempo': 'The probability of level 1 in time',
  'La probabilità del livello 1 al variare della frequenza':
    'The probability of level 1 as the frequency varies',
  'Differenza di frequenza': 'Difference of frequency',
  'Durata del segnale': 'Duration of the signal',
  'Alla risonanza una durata di π/Ω rovescia lo spin, una di 2π/Ω lo riporta al livello iniziale. Allungando il segnale il massimo centrale del secondo diagramma si restringe, e la frequenza dello spin viene determinata con maggiore precisione.':
    'At resonance a duration of π/Ω reverses the spin, one of 2π/Ω brings it back to the initial level. When the signal is lengthened the central maximum of the second diagram narrows, and the frequency of the spin is determined with greater precision.',
  // lab/experiments/slits.mjs
  'Interferenza da due fenditure': 'Double-slit interference',
  'Schermo con i singoli arrivi': 'Screen with the single arrivals',
  Arrivi: 'Arrivals',
  'Distanza fra le frange': 'Distance between the fringes',
  'Contrasto delle frange': 'Contrast of the fringes',
  'Un arrivo alla volta': 'One arrival at a time',
  'I singoli punti di arrivo delle particelle formano progressivamente la distribuzione prevista dalla teoria. Il contrasto delle frange diminuisce al crescere della distinguibilità degli stati del rivelatore che registra il passaggio attraverso le due fenditure.':
    'Every particle leaves a mark at a single point, and the expected distribution becomes recognisable after many arrivals. A detector next to the slits records the path followed: the more distinguishable its two states are, the more the fringes fade.',
  'Conteggi e distribuzione prevista': 'Counts and expected distribution',
  Azzera: 'Clear',
  'Il rivelatore distingue i cammini': 'The detector tells the paths apart',
  'Distanza fra le fenditure': 'Distance between the slits',
  'Larghezza di ciascuna': 'Width of each one',
  'Lunghezza d’onda': 'Wavelength',
  'Il modello descrive un’onda piana osservata a grande distanza, su uno schermo a 1 metro. A 0° il rivelatore non distingue i cammini; a 90° i suoi due stati sono ortogonali, e il cammino è registrato per intero anche se nessuno legge il risultato.':
    'The model describes a plane wave observed at a great distance, on a screen at 1 metre. At 0° the detector does not distinguish the paths; at 90° its two states are orthogonal, and the path is recorded in full even if nobody reads the result.',
  // lab/experiments/steps.mjs
  'Approssimazione di una rotazione per passi successivi': 'A rotation by steps',
  Distanza: 'Distance',
  'Limite teorico': 'Theoretical limit',
  'Probabilità di 0': 'Probability of 0',
  'Valore esatto': 'Exact value',
  'Una rotazione di mezzo giro attorno alla bisettrice di due assi viene sostituita da piccole rotazioni alternate attorno all’uno e all’altro. Il primo diagramma mostra il percorso dello stato 0 sulla sfera, in ambra, e quello esatto tratteggiato. Il secondo mostra la distanza fra le due rotazioni per un numero di passi da 1 a {0}, e il limite teorico tratteggiato.':
    'A rotation of half a turn about the bisector of two axes is replaced by small alternate rotations about the one and the other. The first diagram shows the path of the state 0 on the sphere, in amber, and the exact one dashed. The second shows the distance between the two rotations for a number of steps from 1 to {0}, and the theoretical limit dashed.',
  'Il percorso dello stato sulla sfera': 'The path of the state on the sphere',
  'La distanza dalla rotazione esatta al crescere dei passi':
    'The distance from the exact rotation as the steps increase',
  'Numero dei passi': 'Number of steps',
  'Angolo fra i due assi': 'Angle between the two axes',
  'Quando i due assi sono quasi paralleli le rotazioni quasi commutano, e un solo passo è già accurato. La distanza decresce in ogni caso come l’inverso del numero dei passi.':
    'When the two axes are almost parallel the rotations almost commute, and a single step is already accurate. The distance decreases in every case as the inverse of the number of steps.',
  // lab/experiments/wells.mjs
  'Dinamica di una particella in una doppia buca': 'A particle in two wells',
  'Distanza fra i due livelli': 'Distance between the two levels',
  'Tempo di passaggio': 'Time of passage',
  'Probabilità a destra': 'Probability on the right',
  'Un elettrone in due buche larghe un nanometro e profonde un elettronvolt. Il primo diagramma mostra il potenziale, i due livelli inferiori e la densità di probabilità; il secondo la probabilità di trovare l’elettrone a destra nel corso di due oscillazioni complete.':
    'An electron in two wells one nanometre wide and one electronvolt deep. The first diagram shows the potential, the two lowest levels and the probability density; the second the probability of finding the electron on the right in the course of two complete oscillations.',
  'Il potenziale e la densità di probabilità': 'The potential and the probability density',
  'La probabilità a destra nel tempo': 'The probability on the right in time',
  'Spessore della barriera': 'Thickness of the barrier',
  'Rialzo della buca di sinistra': 'Raising of the left-hand well',
  'Lo stato iniziale è la combinazione dei due livelli inferiori che si trova il più possibile a sinistra. L’animazione ha sempre la stessa durata, e il tempo reale è quello indicato. Basta una differenza fra le buche pari a poche volte la distanza dei livelli perché il passaggio resti incompleto.':
    'The initial state is the combination of the two lowest levels that is as far as possible on the left. The animation always has the same duration, and the real time is the one indicated. A difference between the wells equal to a few times the distance of the levels is enough for the passage to remain incomplete.',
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
  'Le opere da leggere per questa parte': 'The works to read for this part',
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
  'Il modello di Turing delimita la classe dei problemi decidibili. Per ciascun algoritmo che risolve uno di questi problemi si possono stimare il tempo e la memoria necessari in funzione della lunghezza dell’ingresso. Il modulo affronta inoltre il costo fisico della cancellazione di un bit e la misura dell’informazione proposta da Shannon.':
    'The Turing model characterises the class of decidable problems. For each algorithm that solves such a problem we can estimate the time and space it requires as a function of input length. The module also examines the physical cost of erasing a bit and Shannon’s measure of information.',
  Origini: 'Origins',
  'Origini della meccanica quantistica': 'From classical mechanics to quantum mechanics',
  'Stato, campo, probabilità, quanti, interpretazioni.':
    'State, field, probability, quanta, interpretations.',
  'Nello studio della radiazione in equilibrio termico, Planck introdusse gli elementi di energia. Le fonti dell’epoca documentano il dibattito sulla natura della luce e sulle diverse interpretazioni della teoria quantistica.':
    'Planck introduced energy elements in his study of radiation in thermal equilibrium. Contemporary sources trace the debate over the nature of light and the competing interpretations of quantum theory.',
  Algebra: 'Algebra',
  'Algebra lineare e teoria dei gruppi': 'The algebra of quantum theory',
  'Numeri complessi, operatori, prodotto tensoriale, gruppi.':
    'Complex numbers, operators, tensor product, groups.',
  'Negli spazi vettoriali complessi il teorema spettrale lega i possibili esiti di una misura agli autovalori di un operatore. Per un sistema composto da due parti, la decomposizione di Schmidt stabilisce quando lo stato puro del sistema si possa scrivere come prodotto di due stati.':
    'In a complex vector space, the spectral theorem relates the possible outcomes of a measurement to the eigenvalues of an operator. For a system with two parts, the Schmidt decomposition tells us when a pure state of the whole system can be written as a product of two states.',
  Meccanica: 'Mechanics',
  'Dinamica e quantizzazione dei sistemi fisici': 'From waves to energy levels',
  'Equazione di Schrödinger, barriere, livelli, spin.': 'Schrödinger’s equation, barriers, levels, spin.',
  'Le condizioni al contorno selezionano i modi di vibrazione di una corda e, nell’equazione di Schrödinger per una buca di potenziale, determinano i livelli di energia degli stati legati. Le due componenti dello stato di spin di un elettrone forniscono un primo esempio fisico di qubit.':
    'Boundary conditions select the modes of a vibrating string and, in the Schrödinger equation for a potential well, determine the energies of the bound states. The two components of an electron’s spin state provide a first physical example of a qubit.',
  Fenomeni: 'Phenomena',
  'Il qubit e i fenomeni di interferenza': 'From phenomena to the qubit',
  'Onde, cammini e ambiente.': 'Waves, paths and environment.',
  'Quando i due cammini di un interferometro si ricongiungono, le probabilità di rivelazione dipendono dalla fase relativa delle ampiezze. Se l’ambiente conserva informazioni sul cammino percorso, il contrasto delle frange si attenua.':
    'When the paths of an interferometer meet again, the detection probabilities depend on the relative phase of the amplitudes. If the environment retains information about the path taken, the interference fringes lose contrast.',
  Matematica: 'Mathematics',
  'Stati, operatori e misure': 'The mathematical tools',
  'Vettori, matrici, prodotto tensoriale.': 'Vectors, matrices, tensor product.',
  'Moltiplicando le matrici delle porte nell’ordine prescritto dal circuito si ricavano le ampiezze finali. Le probabilità che se ne deducono si possono confrontare con le frequenze osservate in una serie di misure simulate, anche su registri di più qubit.':
    'The ordered product of the gate matrices determines the final amplitudes. We can compare the resulting probabilities with the frequencies observed in repeated simulated measurements, including measurements on multi-qubit registers.',
  Circuiti: 'Circuits',
  'Circuiti quantistici e calcolo reversibile': 'From the qubit to the program',
  'Circuiti, reversibilità, Deutsch–Jozsa.': 'Circuits, reversibility, Deutsch–Jozsa.',
  'Una rete di porte reversibili può valutare una funzione su una sovrapposizione di ingressi. Negli algoritmi di Deutsch e di Deutsch–Jozsa una sola interrogazione basta a distinguere, fra le funzioni ammesse, quelle costanti da quelle bilanciate.':
    'A network of reversible gates can evaluate a function on a superposition of inputs. In the Deutsch and Deutsch–Jozsa algorithms, a single query distinguishes constant functions from balanced ones under the promise that the function belongs to one of these two classes.',
  'Stringhe nascoste': 'Hidden strings',
  'Complessità degli algoritmi a oracolo': 'Information hidden in a function',
  'Bernstein–Vazirani e Simon.': 'Bernstein–Vazirani and Simon.',
  'Nei problemi di Bernstein e Vazirani e di Simon il confronto fra algoritmi classici e quantistici si fonda sul numero di interrogazioni rivolte allo stesso oracolo. Nei due casi il divario cresce in modo diverso con la lunghezza dell’ingresso.':
    'In the Bernstein–Vazirani and Simon problems, we compare classical and quantum algorithms by counting queries to the same oracle. The gap grows at different rates with the input length in the two problems.',
  'Fourier e Shor': 'Fourier and Shor',
  'Trasformata di Fourier e algoritmo di Shor': 'From periodicity to Shor',
  'Trasformata di Fourier, periodo, frazioni continue, RSA.':
    'Fourier transform, period, continued fractions, RSA.',
  'Lo studio della trasformata di Fourier quantistica e delle frazioni continue introduce gli strumenti matematici impiegati nell’algoritmo di Shor. Gli esempi numerici riguardano il caso di RSA.':
    'The circuit of the Fourier transform, the search for a period, the continued fractions that derive it from the reading and the decryption of an RSA message, with numbers small enough to follow every step.',
  'La ricerca quantistica': 'Quantum search',
  'Ricerca e amplificazione di ampiezza.': 'Search and amplitude amplification.',
  'Ogni iterazione dell’algoritmo di Grover ruota il vettore di stato in un piano. L’angolo di rotazione determina dopo quante iterazioni convenga misurare il registro. La stessa costruzione geometrica si applica all’amplificazione della probabilità di successo di altri algoritmi.':
    'Each iteration of Grover’s algorithm rotates the state vector in a plane. The angle of rotation determines how many iterations to perform before measuring the register. The same geometry applies to amplifying the success probability of other algorithms.',
  Protocolli: 'Protocols',
  'Comunicazione quantistica e correzione degli errori': 'Communicating and protecting',
  'BB84, codifica superdensa, teletrasporto, codici.': 'BB84, superdense coding, teleportation, codes.',
  'Nel teletrasporto quantistico il destinatario sceglie la correzione da applicare al proprio qubit in base a due bit ricevuti dal mittente. Nei codici quantistici la misura della sindrome fornisce l’informazione necessaria per la correzione senza rivelare lo stato protetto.':
    'In quantum teleportation, the recipient uses two bits from the sender to choose a correction for the receiving qubit. In a quantum code, a syndrome measurement supplies the information needed to correct errors without revealing the encoded state.',
  'Crittografia post-quantistica': 'Resisting a quantum computer',
  'Cifrari esposti, reticoli, equazioni con errori.': 'Exposed ciphers, lattices, equations with errors.',
  'La transizione agli standard post-quantistici richiede di distinguere lo scambio delle chiavi dalla firma digitale. Il modulo introduce le costruzioni basate sui reticoli e riprende la tesi di Church–Turing alla luce del confronto fra simulazione classica e calcolo quantistico.':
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
  'Il programma contiene modifiche. Vuoi abbandonarle? Per conservarle, annulla e scarica il file.':
    'The program has unsaved changes. Discard them? To keep your changes, cancel and download the file.',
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
  ' Sono mostrati i {0} stati finali più probabili. Probabilità esclusa dalla vista: {1}.':
    ' Showing the {0} most probable final states. Probability outside this view: {1}.',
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
