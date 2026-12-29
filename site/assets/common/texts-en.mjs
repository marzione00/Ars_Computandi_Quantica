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
  'Lo spazio generato da uno, due e tre vettori': 'The space spanned by one, two and three vectors',
  'Vettori indipendenti': 'Independent vectors',
  Combinazione: 'Combination',
  'I multipli di un solo vettore formano una retta, di dimensione 1.':
    'The multiples of a single vector form a line, of dimension 1.',
  'Due vettori con direzioni diverse generano un piano. Ogni suo punto si raggiunge con una sola coppia di coefficienti, che qui sono 0,8 e 0,7.':
    'Two vectors with different directions span a plane. Each of its points is reached with a single pair of coefficients, which here are 0.8 and 0.7.',
  'Un terzo vettore, esterno al piano, permette di raggiungere ogni punto dello spazio. Un quarto sarebbe una combinazione dei primi tre.':
    'A third vector, outside the plane, makes it possible to reach every point of space. A fourth would be a combination of the first three.',
  'Un vettore in due sistemi di coordinate': 'One vector in two systems of coordinates',
  Vettore: 'Vector',
  'Vettori della base': 'Vectors of the basis',
  'Nella base ordinaria il vettore ha coordinate 4 e 5: quattro passi lungo il primo asse e cinque lungo il secondo.':
    'In the ordinary basis the vector has coordinates 4 and 5: four steps along the first axis and five along the second.',
  'Nella base formata da (2, 1) e (1, 2) bastano un passo lungo il primo vettore e due lungo il secondo. La freccia in ambra è rimasta la stessa.':
    'In the basis formed by (2, 1) and (1, 2) one step along the first vector and two along the second are enough. The amber arrow has remained the same.',
  'Una parabola come somma di tre polinomi': 'A parabola as the sum of three polynomials',
  'Variabile x': 'Variable x',
  'Il polinomio che si annulla negli altri due punti, moltiplicato per {0}, assume questo valore per x = {1}.':
    'The polynomial that vanishes at the other two points, multiplied by {0}, takes this value at x = {1}.',
  'La somma dei tre passa per tutti i punti. I valori {0}, {1} e {2} sono le sue coordinate in questa base.':
    'The sum of the three passes through all the points. The values {0}, {1} and {2} are its coordinates in this basis.',
  // figures/algebra/beads.mjs
  'Tre perline su un filo teso, in un moto qualsiasi e nei tre modi di oscillazione':
    'Three beads on a stretched thread, in an arbitrary motion and in the three modes of oscillation',
  'La sola prima perlina è stata spostata e lasciata andare. Il movimento si trasmette alle altre, e la forma del filo cambia di continuo senza una regola apparente.':
    'Only the first bead has been displaced and released. The movement is transmitted to the others, and the form of the thread changes continually without an apparent rule.',
  'Primo modo: le tre perline oscillano nello stesso verso, con la frequenza più bassa, {0} volte ω₀. La forma si conserva, e ne varia soltanto l’ampiezza.':
    'First mode: the three beads oscillate in the same direction, with the lowest frequency, {0} times ω₀. The form is preserved, and only its amplitude varies.',
  'Secondo modo: la perlina centrale resta ferma e le altre due si muovono in versi opposti. La frequenza è {0} volte ω₀.':
    'Second mode: the central bead stays still and the other two move in opposite directions. The frequency is {0} times ω₀.',
  'Terzo modo: ogni perlina si muove in verso opposto alle vicine. I tratti di filo sono i più inclinati, il richiamo è il più intenso, e la frequenza sale a {0} volte ω₀.':
    'Third mode: every bead moves in the direction opposite to its neighbours. The stretches of thread are the most inclined, the restoring force is the strongest, and the frequency rises to {0} times ω₀.',
  // figures/algebra/bits.mjs
  'Un sistema di quattro equazioni sui bit durante l’eliminazione':
    'A system of four equations on bits during elimination',
  'Le colonne alte sono i coefficienti uguali a 1. La prima incognita compare in tre equazioni.':
    'The tall columns are the coefficients equal to 1. The first unknown appears in three equations.',
  'La prima equazione viene sommata alla seconda e alla quarta, e la prima incognita vi scompare. La terza e la quarta sono ora uguali.':
    'The first equation is added to the second and to the fourth, and the first unknown disappears from them. The third and the fourth are now equal.',
  'La seconda equazione viene sommata alle altre tre. Nella terza e nella quarta rimane una sola incognita.':
    'The second equation is added to the other three. In the third and in the fourth a single unknown remains.',
  'La terza equazione viene sommata alla prima e alla quarta, che si annulla. Restano x₁ + x₃ = 1, x₂ + x₃ = 1 e x₄ = 1.':
    'The third equation is added to the first and to the fourth, which vanishes. There remain x₁ + x₃ = 1, x₂ + x₃ = 1 and x₄ = 1.',
  'Le stringhe di tre bit ai vertici di un cubo, con un sottospazio e quello ortogonale':
    'The strings of three bits at the vertices of a cube, with a subspace and the orthogonal one',
  'Le stringhe 000 e 110 formano un sottospazio di dimensione 1.':
    'The strings 000 and 110 form a subspace of dimension 1.',
  'Le stringhe ortogonali a 110 hanno le prime due cifre uguali: sono 000, 001, 110 e 111. Anche 110 vi appartiene.':
    'The strings orthogonal to 110 have their first two digits equal: they are 000, 001, 110 and 111. The string 110 belongs to them too.',
  'Il sottospazio formato da 000 e 111 ha per ortogonale quello delle stringhe con un numero pari di 1. In comune resta la sola stringa 000.':
    'The subspace formed by 000 and 111 has as its orthogonal that of the strings with an even number of 1s. Only the string 000 remains in common.',
  'Il sottospazio nullo è ortogonale a tutte le stringhe. In ogni caso il prodotto dei due numeri di elementi è 8.':
    'The null subspace is orthogonal to all the strings. In every case the product of the two numbers of elements is 8.',
  'Il codice a ripetizione di tre bit sul cubo delle stringhe':
    'The three-bit repetition code on the cube of the strings',
  'Le parole del codice sono 000 e 111, e distano tre bit.':
    'The codewords are 000 and 111, and they are three bits apart.',
  'Alterando un bit di 000 si raggiungono 100, 010 e 001.':
    'Altering one bit of 000 one reaches 100, 010 and 001.',
  'Alterando un bit di 111 si raggiungono 011, 101 e 110. Gli otto vertici sono divisi in due gruppi di quattro, e un errore singolo si corregge tornando al centro del proprio gruppo.':
    'Altering one bit of 111 one reaches 011, 101 and 110. The eight vertices are divided into two groups of four, and a single error is corrected by returning to the centre of its own group.',
  // figures/algebra/chain.mjs
  'Le probabilità dei due valori di un bit che cambia a caso, dopo un numero crescente di passi':
    'The probabilities of the two values of a bit that changes at random, after an increasing number of steps',
  'All’inizio il bit vale 0 con certezza.': 'At the beginning the bit is 0 with certainty.',
  'Dopo un passo la probabilità di trovarlo ancora a 0 è {0}. La distanza dalla distribuzione stazionaria si è ridotta al 70%.':
    'After one step the probability of finding it still at 0 is {0}. The distance from the stationary distribution is reduced to 70%.',
  'Dopo tre passi la probabilità è {0}, e la distanza è stata moltiplicata per 0,7 tre volte.':
    'After three steps the probability is {0}, and the distance has been multiplied by 0.7 three times.',
  'Dopo dieci passi è {0}: la distanza è scesa a meno del 3% di quella iniziale.':
    'After ten steps it is {0}: the distance has fallen to less than 3% of the initial one.',
  'Dopo trenta passi è {0}, il valore dell’autovettore con autovalore 1. La stessa distribuzione si sarebbe raggiunta partendo dal valore 1.':
    'After thirty steps it is {0}, the value of the eigenvector with eigenvalue 1. The same distribution would have been reached starting from the value 1.',
  // figures/algebra/complex.mjs
  'Due numeri complessi e il loro prodotto': 'Two complex numbers and their product',
  'Primo fattore': 'First factor',
  'Secondo fattore': 'Second factor',
  Prodotto: 'Product',
  'asse reale': 'real axis',
  'I due fattori hanno moduli 0,9 e 1,2 e fasi 35° e 70°, misurate dall’asse reale in senso antiorario.':
    'The two factors have moduli 0.9 and 1.2 and phases 35° and 70°, measured from the real axis anticlockwise.',
  'La moltiplicazione ruota il secondo fattore di un angolo uguale alla fase del primo, e lo porta a {0}°.':
    'Multiplication rotates the second factor by an angle equal to the phase of the first, and takes it to {0}°.',
  'La lunghezza viene moltiplicata per 0,9 e diventa {0}, prodotto dei due moduli.':
    'The length is multiplied by 0.9 and becomes {0}, the product of the two moduli.',
  'Un numero complesso che ruota e la sua parte reale nel tempo':
    'A rotating complex number and its real part in time',
  tempo: 'time',
  'Numero complesso': 'Complex number',
  'Parte reale': 'Real part',
  'All’istante iniziale la fase è nulla, e la parte reale è uguale al modulo.':
    'At the initial instant the phase is zero, and the real part is equal to the modulus.',
  'Dopo un quarto di periodo il numero è puramente immaginario, e la parte reale vale zero.':
    'After a quarter of a period the number is purely imaginary, and the real part is zero.',
  'In un periodo la fase compie un giro, e la parte reale descrive un’oscillazione completa.':
    'In one period the phase completes a turn, and the real part describes a complete oscillation.',
  'Il moto si ripete. Una rotazione uniforme e un’oscillazione sono la stessa legge, vista per intero o in proiezione.':
    'The motion is repeated. A uniform rotation and an oscillation are the same law, seen whole or in projection.',
  'Le radici ottave dell’unità e la somma delle loro potenze':
    'The eighth roots of unity and the sum of their powers',
  potenze: 'powers',
  somma: 'sum',
  'Le otto radici, disposte una di seguito all’altra, formano un ottagono regolare. La spezzata si chiude, e la somma è zero.':
    'The eight roots, placed one after the other, form a regular octagon. The broken line closes, and the sum is zero.',
  'I quadrati percorrono due volte le radici quarte: la spezzata è un quadrato descritto due volte, e la somma è ancora zero.':
    'The squares run twice through the fourth roots: the broken line is a square described twice, and the sum is again zero.',
  'Le terze potenze sono di nuovo le otto radici, in un altro ordine. La spezzata è una stella chiusa.':
    'The third powers are once more the eight roots, in another order. The broken line is a closed star.',
  'Con l’esponente 0, oppure 8, tutti gli addendi valgono 1. Le frecce sono allineate, e la somma è 8.':
    'With the exponent 0, or 8, all the addends are 1. The arrows are aligned, and the sum is 8.',
  // figures/algebra/ellipse.mjs
  'Un vettore di lunghezza 1 e la sua immagine, per tre direzioni':
    'A vector of length 1 and its image, for three directions',
  'primo asse': 'first axis',
  'secondo asse': 'second axis',
  Immagine: 'Image',
  'Tutte le immagini': 'All the images',
  'Il vettore è diretto lungo il primo asse delle coordinate. L’immagine ha lunghezza {0} e forma con esso un angolo di {1}: la matrice cambia sia la lunghezza sia la direzione.':
    'The vector is directed along the first coordinate axis. The image has length {0} and forms with it an angle of {1}: the matrix changes both the length and the direction.',
  'A 45° l’immagine ha la stessa direzione del vettore e lunghezza {0}. È il primo autovettore, e coincide con l’asse maggiore dell’ellisse.':
    'At 45° the image has the same direction as the vector and length {0}. It is the first eigenvector, and coincides with the major axis of the ellipse.',
  'A 135°, in direzione perpendicolare alla precedente, le due frecce sono di nuovo allineate, e l’immagine è lunga {0}. È il secondo autovettore, sull’asse minore.':
    'At 135°, in the direction perpendicular to the preceding one, the two arrows are again aligned, and the image has length {0}. It is the second eigenvector, on the minor axis.',
  // figures/algebra/functions.mjs
  'La densità di probabilità su 8, 16 e 64 intervalli': 'The probability density on 8, 16 and 64 intervals',
  posizione: 'position',
  'Con 8 intervalli lo stato è una lista di 8 ampiezze, e bastano 3 qubit.':
    'With 8 intervals the state is a list of 8 amplitudes, and 3 qubits are enough.',
  'Raddoppiando gli intervalli ogni probabilità si dimezza all’incirca, e le altezze, che sono probabilità per unità di lunghezza, restano confrontabili.':
    'When the intervals are doubled every probability is roughly halved, and the heights, which are probabilities per unit of length, remain comparable.',
  'Con 64 intervalli, cioè 6 qubit, il profilo si distingue appena da quello di una funzione continua.':
    'With 64 intervals, that is 6 qubits, the profile is hardly distinguishable from that of a continuous function.',
  'Tre curve a campana con area 1 e una funzione della quale danno la media':
    'Three bell-shaped curves of area 1 and a function whose mean they give',
  Posizione: 'Position',
  'La curva più larga pesa i valori della funzione in un ampio intervallo. La media è {0}, lontana dal valore nel centro.':
    'The widest curve weights the values of the function over a broad interval. The mean is {0}, far from the value at the centre.',
  'Dimezzando la larghezza e raddoppiando l’altezza l’area resta 1, e la media scende a {0}.':
    'When the width is halved and the height doubled the area remains 1, and the mean falls to {0}.',
  'Con una curva ancora più stretta la media è {0}. Al limite si ottiene il valore nel punto, 0,5, e nessuna funzione raggiunge quel limite.':
    'With a still narrower curve the mean is {0}. In the limit one obtains the value at the point, 0.5, and no function reaches that limit.',
  'Una funzione d’onda prima e dopo una misura di posizione':
    'A wave function before and after a measurement of position',
  'La funzione d’onda di una particella fra due pareti. Le linee tratteggiate delimitano l’intervallo controllato dal rivelatore.':
    'The wave function of a particle between two walls. The dashed lines delimit the interval watched by the detector.',
  'In ambra il quadrato del modulo. L’area compresa nell’intervallo è la probabilità che il rivelatore segnali la particella, {0}.':
    'In amber the squared modulus. The area comprised in the interval is the probability that the detector signals the particle, {0}.',
  'Se la particella è stata rivelata, lo stato è la parte interna della funzione, moltiplicata per {0} affinché l’area complessiva del quadrato torni a 1.':
    'If the particle has been detected, the state is the inner part of the function, multiplied by {0} so that the overall area of the square returns to 1.',
  // figures/algebra/groups.mjs
  'I resti modulo 21 su una circonferenza e i cicli della moltiplicazione per 2':
    'The remainders modulo 21 on a circle and the cycles of multiplication by 2',
  'I dodici punti più grandi sono i resti privi di divisori comuni con 21, che hanno un inverso.':
    'The twelve larger points are the remainders without common divisors with 21, which have an inverse.',
  'Partendo da 1 e moltiplicando per 2 si incontrano 2, 4 e 8.':
    'Starting from 1 and multiplying by 2 one meets 2, 4 and 8.',
  'Seguono 16 e 11, perché 32 diviso per 21 dà resto 11, e poi di nuovo 1. L’ordine di 2 è 6.':
    'There follow 16 and 11, because 32 divided by 21 gives remainder 11, and then 1 again. The order of 2 is 6.',
  'Partendo da 5, che non è fra le potenze di 2, si percorre un secondo ciclo di sei resti. I due insiemi esauriscono i dodici resti invertibili.':
    'Starting from 5, which is not among the powers of 2, one runs through a second cycle of six remainders. The two sets exhaust the twelve invertible remainders.',
  'I resti modulo 21 in una tabella di tre righe e sette colonne':
    'The remainders modulo 21 in a table of three rows and seven columns',
  'La riga indica il resto per 3, la colonna quello per 7. I numeri 0, 1 e 2 scendono in diagonale.':
    'The row gives the remainder by 3, the column that by 7. The numbers 0, 1 and 2 go down the diagonal.',
  'Il numero 3 torna alla prima riga e prosegue verso destra, fino a 6.':
    'The number 3 returns to the first row and continues to the right, up to 6.',
  'Il numero 7 torna alla prima colonna, e così di seguito. Al termine ogni casella contiene un solo numero.':
    'The number 7 returns to the first column, and so on. At the end every cell contains a single number.',
  'Le radici quadrate di 1 hanno resti 1 o −1 nelle due direzioni: sono 1, 8, 13 e 20.':
    'The square roots of 1 have remainders 1 or −1 in the two directions: they are 1, 8, 13 and 20.',
  'Gli elementi sovrapposti di un gruppo e le probabilità dei suoi caratteri':
    'The superposed elements of a group and the probabilities of its characters',
  'Nella fila posteriore sono sovrapposti gli elementi 0 e 4, che formano un sottogruppo. In quella anteriore compaiono i caratteri 0, 2, 4 e 6, ciascuno con probabilità {0}.':
    'In the back row the elements 0 and 4, which form a subgroup, are superposed. In the front row there appear the characters 0, 2, 4 and 6, each with probability {0}.',
  'Con la classe laterale formata da 1 e 5 le probabilità dei caratteri restano le stesse.':
    'With the coset formed by 1 and 5 the probabilities of the characters remain the same.',
  'Con i quattro numeri dispari, classe del sottogruppo dei pari, restano due caratteri, 0 e 4, con probabilità {0}.':
    'With the four odd numbers, a coset of the subgroup of the even ones, two characters remain, 0 and 4, with probability {0}.',
  'Con un solo elemento i caratteri sono tutti possibili, con probabilità {0}. Più grande è il sottogruppo, meno sono i caratteri: il prodotto dei due numeri è sempre {1}.':
    'With a single element all the characters are possible, with probability {0}. The larger the subgroup, the fewer the characters: the product of the two numbers is always {1}.',
  // figures/algebra/harmonics.mjs
  'Le somme di 1, 2, 3 e 10 sinusoidi e la funzione costante':
    'The sums of 1, 2, 3 and 10 sinusoids and the constant function',
  'Posizione fra 0 e L': 'Position between 0 and L',
  'Una sola sinusoide si avvicina alla funzione costante soltanto in media. Il quadrato medio dell’errore è il {0}.':
    'A single sinusoid approaches the constant function only on average. The mean square of the error is {0}.',
  'Con la terza armonica il centro si appiattisce, e l’errore scende al {0}. Le armoniche pari hanno coefficiente nullo.':
    'With the third harmonic the centre flattens, and the error falls to {0}. The even harmonics have zero coefficient.',
  'Con tre termini l’errore è il {0}. La somma oscilla intorno al valore corretto.':
    'With three terms the error is {0}. The sum oscillates around the correct value.',
  'Con dieci termini è il {0}. Vicino agli estremi la somma supera ancora 1 di circa il 18%, in una zona più stretta.':
    'With ten terms it is {0}. Near the ends the sum still exceeds 1 by about 18%, in a narrower zone.',
  'Una successione di otto valori che si sposta, e la sua trasformata':
    'A sequence of eight values that is shifted, and its transform',
  Successione: 'Sequence',
  Moduli: 'Moduli',
  Fasi: 'Phases',
  'La successione è concentrata nei primi tre posti. Nella base delle onde le coordinate con frequenza bassa sono le maggiori.':
    'The sequence is concentrated in the first three places. In the basis of waves the coordinates with low frequency are the greatest.',
  'Spostandola di un posto i moduli restano identici, e ogni fase ruota di un angolo proporzionale alla frequenza.':
    'When it is shifted by one place the moduli remain identical, and every phase rotates by an angle proportional to the frequency.',
  'Un secondo spostamento ruota ancora le fasi della stessa quantità. La misura, che dipende dai moduli, non lo rivela.':
    'A second shift rotates the phases again by the same amount. The measurement, which depends on the moduli, does not reveal it.',
  'Una gaussiana e la sua trasformata, con tre larghezze': 'A Gaussian and its transform, with three widths',
  'Numero d’onda': 'Wave number',
  'Con Δx = {0} si ha Δk = {1}. Le due curve sono i quadrati dei moduli, e i segmenti hanno lunghezza doppia della deviazione standard.':
    'With Δx = {0} one has Δk = {1}. The two curves are the squares of the moduli, and the segments are twice as long as the standard deviation.',
  'Dimezzando la larghezza della forma d’onda, quella della trasformata raddoppia: Δx = {0} e Δk = {1}.':
    'When the width of the waveform is halved, that of the transform is doubled: Δx = {0} and Δk = {1}.',
  'Una forma d’onda larga, con Δx = {0}, richiede un intervallo ristretto di numeri d’onda, Δk = {1}. Il prodotto è sempre 1/2.':
    'A wide waveform, with Δx = {0}, requires a narrow interval of wave numbers, Δk = {1}. The product is always 1/2.',
  'Due onde che coincidono in dieci punti': 'Two waves that coincide at ten points',
  'Un programma conosce soltanto i valori nei punti. Una sinusoide che compie un’oscillazione li attraversa tutti.':
    'A program knows only the values at the points. A sinusoid that completes one oscillation passes through them all.',
  'Anche una sinusoide con nove oscillazioni passa per gli stessi punti. Senza un’ulteriore ipotesi le due sono indistinguibili.':
    'A sinusoid with nine oscillations passes through the same points too. Without a further hypothesis the two are indistinguishable.',
  // figures/algebra/induction.mjs
  'Un autovettore, il piano a esso perpendicolare e i due autovettori trovati nel piano':
    'An eigenvector, the plane perpendicular to it and the two eigenvectors found in the plane',
  'primo autovettore': 'first eigenvector',
  Autovettori: 'Eigenvectors',
  'Vettore qualsiasi': 'Arbitrary vector',
  Immagini: 'Images',
  'Il teorema fondamentale dell’algebra fornisce un primo autovettore, in blu. La matrice lo moltiplica per {0}, e l’immagine, in ambra, resta sulla stessa retta.':
    'The fundamental theorem of algebra provides a first eigenvector, in blue. The matrix multiplies it by {0}, and the image, in amber, remains on the same line.',
  'I vettori perpendicolari al primo formano un piano. Quello verde, preso nel piano, viene trasformato in un altro vettore del piano, e il problema si è ridotto di una dimensione.':
    'The vectors perpendicular to the first form a plane. The green one, taken in the plane, is transformed into another vector of the plane, and the problem has been reduced by one dimension.',
  'Lo stesso ragionamento, ripetuto nel piano, dà altri due autovettori perpendicolari fra loro, con autovalori {0} e {1}. Insieme al primo formano la base cercata.':
    'The same reasoning, repeated in the plane, gives two more eigenvectors perpendicular to each other, with eigenvalues {0} and {1}. Together with the first they form the basis sought.',
  // figures/algebra/mappings.mjs
  'Un triangolo ruotato e allungato nei due ordini': 'A triangle rotated and stretched in the two orders',
  'Prima ruota': 'Rotates first',
  'Prima allunga': 'Stretches first',
  'Le due copie dello stesso triangolo si trovano nella posizione di partenza.':
    'The two copies of the same triangle are in the starting position.',
  'La prima viene ruotata di 90°, la seconda viene allungata in orizzontale nel rapporto {0}.':
    'The first is rotated by 90°, the second is stretched horizontally in the ratio {0}.',
  'Si esegue l’altra operazione. La prima copia è alta 1 e larga {0}, la seconda è alta {1} e larga 0,7.':
    'The other operation is carried out. The first copy is 1 high and {0} wide, the second is {1} high and 0.7 wide.',
  'Un quadrato e le sue immagini per tre matrici': 'A square and its images under three matrices',
  'Prima colonna': 'First column',
  'Seconda colonna': 'Second column',
  'Le colonne della prima matrice sono i lati di un parallelogramma di area {0}. Tutte le figure del piano vengono ingrandite in questa proporzione.':
    'The columns of the first matrix are the sides of a parallelogram of area {0}. All the figures of the plane are enlarged in this proportion.',
  'Con la seconda matrice i due lati si sono scambiati di posto. Il determinante è {0}: il segno indica che l’orientamento è rovesciato.':
    'With the second matrix the two sides have changed places. The determinant is {0}: the sign indicates that the orientation is reversed.',
  'Le colonne della terza matrice sono parallele. Il parallelogramma si riduce a un segmento, il determinante è zero e la trasformazione non si può invertire.':
    'The columns of the third matrix are parallel. The parallelogram is reduced to a segment, the determinant is zero and the transformation cannot be inverted.',
  'Un vettore riflesso rispetto a due rette, nei due ordini':
    'A vector reflected in two lines, in the two orders',
  'Prima l’asse a 0°': 'First the axis at 0°',
  'Prima l’asse a 22,5°': 'First the axis at 22.5°',
  'Il vettore di partenza forma un angolo di 50° con il primo asse. Le linee tratteggiate sono gli assi delle due riflessioni.':
    'The starting vector forms an angle of 50° with the first axis. The dashed lines are the axes of the two reflections.',
  'La prima riflessione lo porta a {0} in un caso e a {1} nell’altro.':
    'The first reflection takes it to {0} in one case and to {1} in the other.',
  'Dopo la seconda gli angoli sono {0} e {1}. Rispetto alla partenza il vettore ha ruotato di 45° in versi opposti.':
    'After the second the angles are {0} and {1}. With respect to the start the vector has rotated by 45° in opposite directions.',
  // figures/algebra/mixtures.mjs
  'La matrice densità di un qubit e la probabilità dell’esito + quando le coerenze si riducono':
    'The density matrix of a qubit and the probability of the outcome + as the coherences diminish',
  'probabilità di +': 'probability of +',
  'Lo stato è la sovrapposizione +. Le quattro colonne valgono 1/2, e una lettura nella base di + e − dà + con certezza.':
    'The state is the superposition +. The four columns are 1/2, and a reading in the basis of + and − gives + with certainty.',
  'Metà dei qubit ha perso la fase. Le coerenze scendono a 1/4, le probabilità sulla diagonale restano invariate, e l’esito + ha probabilità {0}.':
    'Half of the qubits have lost their phase. The coherences fall to 1/4, the probabilities on the diagonal remain unchanged, and the outcome + has probability {0}.',
  'Le coerenze sono nulle: è la miscela di 0 e 1 in parti uguali. L’esito + ha probabilità {0}, e nessuna base dà un risultato prevedibile.':
    'The coherences are zero: it is the mixture of 0 and 1 in equal parts. The outcome + has probability {0}, and no basis gives a predictable result.',
  'Un punto all’interno di una sfera e tre corde che lo attraversano':
    'A point inside a sphere and three chords that pass through it',
  'La freccia ha lunghezza 1/2 e termina all’interno della sfera: lo stato è misto.':
    'The arrow has length 1/2 and ends inside the sphere: the state is mixed.',
  'Il prolungamento della freccia incontra la superficie nei due autovettori della matrice densità, che compaiono nella miscela con pesi {0} e {1}.':
    'The prolongation of the arrow meets the surface at the two eigenvectors of the density matrix, which appear in the mixture with weights {0} and {1}.',
  'La corda perpendicolare alla freccia dà una seconda preparazione dello stesso stato, con due stati di uguale frequenza.':
    'The chord perpendicular to the arrow gives a second preparation of the same state, with two states of equal frequency.',
  'La corda verticale ne dà una terza, con pesi {0} e {1}. Nessuna misura distingue le tre.':
    'The vertical chord gives a third, with weights {0} and {1}. No measurement distinguishes the three.',
  'La matrice densità di due qubit divisa in blocchi e quella ridotta del primo':
    'The density matrix of two qubits divided into blocks and the reduced one of the first',
  'Lo stato contiene 00, 01 e 10 con ampiezze uguali. Nove elementi della matrice valgono 1/3, gli altri sono nulli.':
    'The state contains 00, 01 and 10 with equal amplitudes. Nine elements of the matrix are 1/3, the others are zero.',
  'La matrice si divide in quattro blocchi, uno per ogni coppia di valori del primo qubit. Di ciascuno contano i due elementi sulla diagonale, nei quali il secondo qubit ha lo stesso valore.':
    'The matrix is divided into four blocks, one for every pair of values of the first qubit. Of each there count the two elements on the diagonal, in which the second qubit has the same value.',
  'La somma dei due elementi di ogni blocco è un elemento della matrice ridotta: 2/3 per il primo, 1/3 per gli altri. Le coerenze sono minori di quelle di uno stato puro con le stesse probabilità, che sarebbero {0}.':
    'The sum of the two elements of every block is an element of the reduced matrix: 2/3 for the first, 1/3 for the others. The coherences are smaller than those of a pure state with the same probabilities, which would be {0}.',
  // figures/algebra/products.mjs
  'Le matrici di due operatori e quella del loro prodotto tensoriale, a blocchi':
    'The matrices of two operators and that of their tensor product, in blocks',
  'I due operatori sono identici a I, e il prodotto è l’identità dei due qubit.':
    'The two operators are identical to I, and the product is the identity of the two qubits.',
  'Una porta H agisce sul primo qubit. Ogni suo elemento, 0,71 o −0,71, moltiplica un blocco uguale all’identità.':
    'An H gate acts on the first qubit. Each of its elements, 0.71 or −0.71, multiplies a block equal to the identity.',
  'Una rotazione agisce sul secondo. La sua matrice compare due volte, nei blocchi sulla diagonale, e gli altri due sono nulli.':
    'A rotation acts on the second. Its matrix appears twice, in the blocks on the diagonal, and the other two are zero.',
  'Agiscono entrambe. Ogni blocco contiene la rotazione moltiplicata per un elemento di H, e nell’ultimo tutti i segni sono invertiti.':
    'Both act. Every block contains the rotation multiplied by an element of H, and in the last all the signs are reversed.',
  'I quattro coefficienti di uno stato di due qubit in basi che ruotano':
    'The four coefficients of a state of two qubits in rotating bases',
  'Nella base di partenza tre coefficienti sono uguali a {0} e il quarto è nullo.':
    'In the starting basis three coefficients are equal to {0} and the fourth is zero.',
  'Le due basi sono ruotate di 15,9 gradi. I coefficienti fuori dalla diagonale scendono a {0}, e il primo sale a {1}.':
    'The two bases have rotated by 15.9 degrees. The coefficients off the diagonal fall to {0}, and the first rises to {1}.',
  'A 31,7 gradi i coefficienti fuori dalla diagonale si annullano. Rimangono due termini, {0} e {1}: in valore assoluto, i coefficienti di Schmidt.':
    'At 31.7 degrees the coefficients off the diagonal vanish. Two terms remain, {0} and {1}: in absolute value, the Schmidt coefficients.',
  'Otto qubit in fila e il rango di Schmidt di ciascun taglio':
    'Eight qubits in a row and the Schmidt rank of every cut',
  'Se i qubit sono indipendenti il rango di ogni taglio è 1, e {0} numeri descrivono lo stato.':
    'If the qubits are independent the rank of every cut is 1, and {0} numbers describe the state.',
  'La sovrapposizione di tutti 0 e tutti 1 ha rango 2 in ogni taglio, per quanto lunga sia la fila. Occorrono {0} numeri.':
    'The superposition of all 0s and all 1s has rank 2 at every cut, however long the row may be. {0} numbers are needed.',
  'Con ranghi non superiori a 4 ne occorrono {0}, e aggiungendo un qubit se ne aggiungono sempre 32.':
    'With ranks not greater than 4 one needs {0} of them, and every qubit added always adds 32.',
  'In uno stato generico il rango raddoppia a ogni posto fino al centro, dove vale 16. Occorrerebbero {0} numeri, più delle 256 ampiezze: la rappresentazione non conviene.':
    'In a generic state the rank doubles at every place up to the centre, where it is 16. {0} numbers would be needed, more than the 256 amplitudes: the representation is not convenient.',
  // figures/algebra/projections.mjs
  'Un vettore e i punti di una retta a diverse distanze da esso':
    'A vector and the points of a line at different distances from it',
  Direzione: 'Direction',
  'Un multiplo troppo corto della direzione dista dal vettore {0}. Il segmento tratteggiato è la differenza.':
    'A multiple of the direction that is too short is {0} away from the vector. The dashed segment is the difference.',
  'Un multiplo troppo lungo dista {0}.': 'A multiple that is too long is {0} away.',
  'La distanza minima, {0}, si ha quando la differenza è perpendicolare alla direzione. La freccia in ambra è la proiezione.':
    'The smallest distance, {0}, occurs when the difference is perpendicular to the direction. The amber arrow is the projection.',
  'Due vettori resi perpendicolari e di lunghezza 1': 'Two vectors made perpendicular and of length 1',
  'Primo vettore': 'First vector',
  'Secondo vettore': 'Second vector',
  Proiezione: 'Projection',
  'I due vettori di partenza sono indipendenti, e formano un angolo minore di 90°.':
    'The two starting vectors are independent, and form an angle smaller than 90°.',
  'Il primo viene diviso per la propria lunghezza, e fissa la prima direzione.':
    'The first is divided by its own length, and fixes the first direction.',
  'Si proietta il secondo sulla prima direzione: la proiezione è lunga {0}.':
    'The second is projected on the first direction: the projection has length {0}.',
  'Sottraendo la proiezione, il secondo vettore diventa perpendicolare al primo.':
    'When the projection is subtracted, the second vector becomes perpendicular to the first.',
  'Diviso per la propria lunghezza, {0}, completa la base ortonormale.':
    'Divided by its own length, {0}, it completes the orthonormal basis.',
  'Quattro misure e tre rette': 'Four measurements and three lines',
  'Istante della misura': 'Instant of the measurement',
  'Una retta orizzontale all’altezza della media: la somma dei quadrati degli scarti, i segmenti in ambra, è {0}.':
    'A horizontal line at the height of the mean: the sum of the squares of the deviations, the amber segments, is {0}.',
  'La retta 1 + x passa per tre delle quattro misure, e la somma scende a {0}.':
    'The line 1 + x passes through three of the four measurements, and the sum falls to {0}.',
  'La retta 0,9 + 0,9x non passa per alcuna misura, e la somma è {0}, la minima possibile.':
    'The line 0.9 + 0.9x passes through none of the measurements, and the sum is {0}, the smallest possible.',
  // figures/algebra/rotations.mjs
  'Tre energie su una retta e le fasi corrispondenti su un cerchio':
    'Three energies on a line and the corresponding phases on a circle',
  energia: 'energy',
  'All’inizio le tre fasi sono uguali, e l’evoluzione è la matrice identica.':
    'At the beginning the three phases are equal, and the evolution is the identity matrix.',
  'Trascorso un tempo di 0,6 ogni freccia è ruotata in senso orario di un angolo proporzionale all’energia. Nessuna ha cambiato lunghezza.':
    'After a time of 0.6 every arrow has rotated clockwise by an angle proportional to the energy. None has changed length.',
  'Al tempo 2π le prime due hanno compiuto uno e due giri, e la terza tre e mezzo: ha la fase opposta alle altre.':
    'At time 2π the first two have completed one and two turns, and the third three and a half: it has the phase opposite to the others.',
  'Al tempo 4π anche la terza ha compiuto un numero intero di giri, e l’evoluzione è di nuovo la matrice identica.':
    'At time 4π the third too has completed a whole number of turns, and the evolution is again the identity matrix.',
  'Una freccia che ruota attorno a un asse obliquo su una sfera':
    'An arrow that rotates about an oblique axis on a sphere',
  'Lo stato 0 è rappresentato dalla freccia verticale. L’asse di rotazione si trova a 45 gradi, fra x e z.':
    'The state 0 is represented by the vertical arrow. The axis of rotation is at 45 degrees, between x and z.',
  'Dopo un quarto di giro la freccia ha percorso un arco attorno all’asse, conservando l’angolo che forma con esso.':
    'After a quarter of a turn the arrow has travelled along an arc around the axis, keeping the angle that it forms with it.',
  'Dopo mezzo giro si trova lungo x: è lo stato +, il risultato della porta H.':
    'After half a turn it is along x: it is the state +, the result of the H gate.',
  'Dopo un giro completo la freccia è tornata al principio. La matrice corrispondente è l’opposto dell’identità.':
    'After a complete turn the arrow has returned to the beginning. The corresponding matrix is the opposite of the identity.',
  'Il percorso di uno stato sulla sfera, ottenuto con un numero crescente di passi':
    'The path of a state on the sphere, obtained with an increasing number of steps',
  'Un solo passo: una rotazione attorno a z, che lascia fermo lo stato 0, e una attorno a x. Il punto d’arrivo è lontano da quello esatto, e la probabilità di leggere 0 è {0} in luogo del 50%.':
    'A single step: a rotation about z, which leaves the state 0 still, and one about x. The point of arrival is far from the exact one, and the probability of reading 0 is {0} in place of 50%.',
  'Due passi: il percorso è una spezzata di archi, e la probabilità diventa {0}.':
    'Two steps: the path is a broken line of arcs, and the probability becomes {0}.',
  'Quattro passi: la spezzata si avvicina all’arco esatto, e la probabilità è {0}.':
    'Four steps: the broken line approaches the exact arc, and the probability is {0}.',
  'Otto passi: {0}. Raddoppiando il numero dei passi la distanza fra le due rotazioni si dimezza all’incirca.':
    'Eight steps: {0}. When the number of steps is doubled the distance between the two rotations is roughly halved.',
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
    'Two pulses on different ions couple their states through the common vibration of the row, and realise a gate on two qubits.',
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
  'Nella base di |+⟩ e |−⟩ la stessa freccia dà {0} e {1}. Lo stato è lo stesso, e cambia soltanto la base nella quale viene misurato.':
    'In the basis of |+⟩ and |−⟩ the same arrow gives {0} and {1}. The state is the same, and only the basis in which it is measured changes.',
  'Due stati nel piano delle ampiezze, il loro prodotto scalare e la possibilità di distinguerli':
    'Two states in the plane of the amplitudes, their inner product and the possibility of distinguishing them',
  prodotto: 'product',
  riconoscerli: 'recognising them',
  'I due stati sono perpendicolari: il prodotto scalare è 0, e una misura li distingue con certezza.':
    'The two states are perpendicular: the inner product is 0, and a measurement distinguishes them with certainty.',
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
    'An automaton with three states that recognises the multiples of 3 written in base two',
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
  'La destinazione riceve il valore originario. La velocità di trasmissione si riduce però a un terzo; Shannon dimostrò che esistono codici molto più economici.':
    'The destination receives the original value. The rate of transmission, however, is reduced to one third; Shannon proved that far more economical codes exist.',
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
  'A un miliardo di operazioni al secondo, un ingresso di dimensione 100 richiede 10 microsecondi con la legge n² e circa quarantamila miliardi di anni con la legge 2ⁿ.':
    'At a billion operations per second, an input of size 100 takes 10 microseconds with the law n² and about forty trillion years with the law 2ⁿ.',
  // figures/foundations/history.mjs
  'Church e Turing definiscono la calcolabilità e dimostrano che esistono problemi privi di soluzione algoritmica.':
    'Church and Turing define computability and prove that there are problems without an algorithmic solution.',
  'Shannon misura l’informazione e ne stabilisce i limiti di compressione e di trasmissione.':
    'Shannon measures information and establishes the limits of its compression and transmission.',
  'Bennett dimostra che ogni calcolo si può rendere reversibile; pochi anni prima Cook aveva individuato i problemi NP-completi.':
    'Bennett proves that every computation can be made reversible; a few years earlier Cook had identified the NP-complete problems.',
  'Deutsch definisce il calcolatore quantistico universale, quattro anni dopo l’osservazione di Feynman sulla simulazione dei sistemi fisici.':
    'Deutsch defines the universal quantum computer, four years after Feynman’s observation on the simulation of physical systems.',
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
  'Deutsch definisce il calcolatore quantistico universale, fondato sulle stesse proprietà che erano apparse come limiti della teoria.':
    'Deutsch defines the universal quantum computer, founded on the same properties that had appeared as limits of the theory.',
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
    'Every level contains those above it: a more powerful machine recognises all the languages of the simpler ones.',
  Regolari: 'Regular',
  'Automa finito': 'Finite automaton',
  'I linguaggi regolari sono riconosciuti da un automa finito, la cui memoria si riduce allo stato in cui si trova.':
    'The regular languages are recognised by a finite automaton, whose only memory is the state in which it is.',
  'Liberi dal contesto': 'Context-free',
  'Automa a pila': 'Pushdown automaton',
  'Aggiungendo una pila si riconoscono i linguaggi liberi dal contesto, come quello delle parentesi bilanciate.':
    'By adding a stack one recognises the context-free languages, such as that of balanced brackets.',
  'Dipendenti dal contesto': 'Context-sensitive',
  'Nastro limitato': 'Bounded tape',
  'I linguaggi dipendenti dal contesto richiedono un nastro di lunghezza proporzionale a quella dell’ingresso.':
    'The context-sensitive languages require a tape whose length is proportional to that of the input.',
  'Ricorsivamente enumerabili': 'Recursively enumerable',
  'Macchina di Turing': 'Turing machine',
  'Una macchina di Turing, con un nastro illimitato, riconosce i linguaggi ricorsivamente enumerabili. Oltre questo livello non si conosce alcun procedimento effettivo.':
    'A Turing machine, with an unlimited tape, recognises the recursively enumerable languages. Beyond this level no effective procedure is known.',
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
  'L’energia massima degli elettroni liberati dalla luce, in funzione della frequenza':
    'The greatest energy of the electrons freed by light, as a function of the frequency',
  'Frequenza della luce, in 10¹⁵ hertz': 'Frequency of the light, in 10¹⁵ hertz',
  Sodio: 'Sodium',
  Zinco: 'Zinc',
  'Sotto una frequenza di soglia, per il sodio circa {0}, nessun elettrone viene liberato, per quanto intensa sia la luce.':
    'Below a threshold frequency, about {0} for sodium, no electron is freed, however intense the light.',
  'Oltre la soglia l’energia massima degli elettroni cresce linearmente con la frequenza. Una luce più intensa ne libera un numero maggiore, con la stessa energia massima.':
    'Above the threshold the greatest energy of the electrons grows linearly with the frequency. A more intense light frees a larger number of them, with the same greatest energy.',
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
  'Con uno sfasamento di mezza lunghezza d’onda le creste coincidono con i ventri, e le due onde si annullano. In quei punti l’intensità è nulla, benché vi giungano entrambe.':
    'With a phase difference of half a wavelength the crests coincide with the troughs, and the two waves cancel out. At those points the intensity is zero, although both of them arrive there.',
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
  'Se nulla distingue i due cammini le frange hanno contrasto massimo, e un’ipotesi sul cammino percorso è corretta in metà dei casi.':
    'If nothing distinguishes the two paths the fringes have the greatest contrast, and a guess at the path travelled is correct in half of the cases.',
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
  'In base due un passo elimina la prima cifra e ne fa comparire una nuova. Dopo quattro passi le cifre che distinguono i due stati, in ambra, sono entrate nella finestra.':
    'In base two a step eliminates the first digit and makes a new one appear. After four steps the digits that distinguish the two states, in amber, have entered the window.',
  'Dopo otto passi le cifre comuni sono due, e la distanza è {0}.':
    'After eight steps the common digits are two, and the distance is {0}.',
  'Dopo dieci passi delle cifre note all’inizio non ne rimane alcuna. Ogni passaggio è stato determinato dalla legge, e tuttavia lo stato non è più prevedibile.':
    'After ten steps none of the digits known at the beginning remains. Every step has been determined by the law, and yet the state can no longer be predicted.',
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
