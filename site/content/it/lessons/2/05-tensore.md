---
titolo: Prodotto tensoriale ed entanglement
obiettivo: Riconoscere gli stati prodotto di due qubit e calcolare le correlazioni di una coppia di Bell per diverse direzioni di misura.
simbolo: legami
slide: 449
fonti: A. Einstein, B. Podolsky, N. Rosen, Can Quantum-Mechanical Description of Physical Reality Be Considered Complete?, 1935 | E. Schrödinger, Discussion of Probability Relations between Separated Systems, 1935 | J. S. Bell, On the Einstein Podolsky Rosen Paradox, 1964 | A. Aspect, J. Dalibard, G. Roger, Experimental Test of Bell’s Inequalities Using Time-Varying Analyzers, 1982 | Mermin, §1.5 | Haroche, Raimond, §2.4 | Wilde, §3.6
---
Nel circuito della lezione 2.4 si misurava Z su un qubit e X su un altro. Poiché i due qubit erano stati preparati indipendentemente, la probabilità di ciascuna coppia di esiti era il prodotto delle probabilità individuali. Se i qubit hanno interagito, può invece accadere che ciascun esito sia di per sé imprevedibile e che, noto il primo, si possa prevedere il secondo con certezza.

Nel 1935 Einstein, Podolsky e Rosen considerarono due sistemi ormai lontani fra loro. Scegliendo quale grandezza misurare sul primo, si poteva prevedere con certezza il valore dell’una o dell’altra di due grandezze incompatibili del secondo. Per il criterio di realtà proposto dagli autori, a una grandezza di cui si possa prevedere il valore con certezza senza perturbare il sistema corrisponde un elemento di realtà fisica. In virtù dell’ipotesi di località, la scelta a distanza non perturbava il secondo sistema e gli autori potevano applicare il criterio a entrambe le grandezze. Poiché la teoria quantistica non assegnava loro valori simultaneamente definiti, gli autori ne conclusero che la descrizione era incompleta. Nel discutere il loro argomento, Schrödinger introdusse il termine *Verschränkung*, da lui tradotto in inglese con **entanglement**, per gli stati puri del sistema composto che non si possono scrivere come prodotti.

## Prodotto tensoriale di due stati puri {#prodotto}

I quattro vettori $\ket{00}$, $\ket{01}$, $\ket{10}$ e $\ket{11}$ formano la base di calcolo di due qubit. Se si preparano indipendentemente i due qubit in stati puri, l’ampiezza di ciascuna coppia di cifre è il prodotto delle ampiezze associate alle singole cifre. Disponendo i prodotti in colonna nell’ordine della base si ottiene il **prodotto tensoriale** dei due vettori

$$\pmatrix{a_0 \\ a_1} \otimes \pmatrix{b_0 \\ b_1} = \pmatrix{a_0 b_0 \\ a_0 b_1 \\ a_1 b_0 \\ a_1 b_1}.$$

Per $n$ qubit la tabella completa contiene $2^n$ ampiezze, così come per una distribuzione su $n$ bit occorrono $2^n$ probabilità se si elencano tutte le configurazioni. Per simulare una singola esecuzione di un processo classico si può estrarre a ogni passo una transizione secondo la sua probabilità. Nel caso quantistico, i contributi di cammini diversi alla stessa ampiezza possono interferire, per cui in generale non basta seguire un solo cammino. Il costo della simulazione dipende anche dalla struttura dello stato. Per uno stato prodotto, ad esempio, è sufficiente conservare due ampiezze per qubit.

Nel programma la porta S moltiplica per l’unità immaginaria le ampiezze delle stringhe che terminano in uno. Nella scheda **Ampiezze** si osserva che la fase cambia mentre le probabilità rimangono invariate.

```esempio vista=amplitudes
// Il circuito prepara separatamente i due fattori del prodotto tensoriale.

// Il primo qubit corrisponde alla cifra di sinistra.
qubit a;
// Il secondo qubit corrisponde alla cifra di destra.
qubit b;
// La rotazione assegna al primo qubit le ampiezze 3/5 e 4/5.
ry(2 * arccos(0.6)) a;
// La porta H prepara il secondo qubit nello stato più.
h b;
// La porta S moltiplica per l’unità immaginaria le ampiezze di 01 e 11.
s b;
```
```uscita
00 9/50
01 9/50
10 16/50
11 16/50
```

## Criterio di separabilità per uno stato puro di due qubit {#criterio}

Si dispongano le ampiezze in una matrice $\psi_{ij}$, nella quale $i$ indica la cifra di sinistra e $j$ quella di destra. Se lo stato è un prodotto, per la (1) gli elementi sono della forma $a_i b_j$ e per il determinante si ottiene

$$\psi_{00}\,\psi_{11} - \psi_{01}\,\psi_{10} = a_0 b_0 a_1 b_1 - a_0 b_1 a_1 b_0 = 0.$$

Viceversa, una matrice $2 \times 2$ di determinante nullo ha rango uno se si esclude la matrice nulla, come impone la normalizzazione. Scelta una riga non nulla, ogni riga è un suo multiplo. I coefficienti di proporzionalità e gli elementi della riga scelta forniscono i due fattori, che si possono normalizzare senza alterarne il prodotto.

Gli stati puri per i quali la matrice ha rango superiore a uno si dicono **entangled**. Ne è un esempio la coppia di Bell

$$\ket{\Phi^+} = \frac{\ket{00} + \ket{11}}{\sqrt{2}},$$

la cui matrice delle ampiezze ha determinante 1/2. Per la decomposizione di Schmidt della lezione A.9, il modulo del determinante è il prodotto di due coefficienti non negativi i cui quadrati hanno somma uno. Poiché il quadrato della loro differenza è non negativo, il doppio del prodotto non supera uno. La coppia di Bell raggiunge il massimo perché i coefficienti sono uguali.

```figura nome=tensore
Nei primi tre esempi le righe della matrice sono multiple di una stessa riga non nulla. Per la coppia di Bell le due righe sono linearmente indipendenti.
```

Per preparare la (3) si applica H al primo qubit della coppia inizialmente nello stato 00. Si ottiene una sovrapposizione di 00 e 10, nella quale la successiva porta CNOT trasforma soltanto 10 in 11.

```esempio vista=bonds
// Il circuito prepara la coppia di Bell della (3).

// Il qubit a funge da controllo della porta CNOT.
qubit a;
// Il qubit b è il bersaglio della stessa porta.
qubit b;
// Dopo la porta H il secondo qubit è ancora nello stato 0 in entrambi i termini.
h a;
// La porta CNOT trasforma 10 in 11 e lascia invariato 00.
cx a, b;
```
```uscita
00 1/2
11 1/2
```

Nella scheda **Legami**, dopo la CNOT, l’entropia dello stato ridotto di ciascun qubit vale un bit, mentre quella della coppia vale zero perché lo stato complessivo è puro. L’informazione mutua, pari alla somma delle due entropie individuali diminuita di quella congiunta, vale quindi due bit. Per due bit classici può valere al più un bit, poiché l’entropia congiunta è almeno pari a ciascuna delle entropie individuali.

## Correlazioni della coppia di Bell nelle basi di Z e di X {#correlazione}

Misurando Z su entrambi i qubit si ottengono 00 e 11 con uguale probabilità. Si osserverebbe la stessa distribuzione se una sorgente preparasse a caso, in parti uguali, lo stato 00 oppure lo stato 11. Per confrontare le due preparazioni si misuri X su entrambi i qubit. Quando si applica H a ciascun qubit della coppia (3), i contributi alle ampiezze di 01 e 10 si cancellano e si ritrova lo stato iniziale.

```esempio vista=interference
// Il circuito misura X su ciascun qubit della coppia di Bell.

// Il qubit a corrisponde alla cifra di sinistra.
qubit a;
// Il qubit b corrisponde alla cifra di destra.
qubit b;
// Il registro conserva nell’ordine gli esiti di a e di b.
bit[2] c;
// La porta H prepara una sovrapposizione di 00 e 10.
h a;
// La porta CNOT trasforma la sovrapposizione nello stato di Bell.
cx a, b;
// Il cambio di base su a permette di misurare X.
h a;
// Dopo il cambio di base anche su b le ampiezze di 01 e 10 si annullano.
h b;
// La lettura di a dà 0 e 1 con uguale probabilità.
c[1] = measure a;
// La lettura di b dà lo stesso esito di a.
c[0] = measure b;
```
```uscita
00 1/2
11 1/2
```

Per la miscela di 00 e 11, ciascuna preparazione darebbe invece i quattro esiti con probabilità 1/4 nella base di X. Questo confronto esclude la miscela considerata, ma la concordanza in due basi comuni si spiegherebbe anche attribuendo a entrambi i qubit una risposta identica per ciascuna base. Per mettere alla prova l’intera classe dei modelli locali a variabili nascoste occorre confrontare le correlazioni per direzioni di misura diverse sui due lati.

## Disuguaglianza di Bell nella forma CHSH {#bell}

Nel 1964 John Bell ricavò un vincolo sulle correlazioni previste dai modelli locali. Nella versione proposta nel 1969 da Clauser, Horne, Shimony e Holt (CHSH), ciascun osservatore sceglie fra due misure, indipendentemente dall’altro e dalle variabili condivise alla sorgente. Fissate queste variabili e le eventuali scelte casuali locali, si indichino con $A$ e $A'$ le risposte del primo osservatore alle sue due misure e con $B$ e $B'$ quelle del secondo. Ogni risposta vale $\pm 1$ e dipende soltanto dai dati fissati e dalla scelta locale.

La quantità $A(B + B') + A'(B - B')$ vale $+2$ oppure $-2$, poiché una delle due parentesi si annulla e l’altra vale $\pm 2$. Per ciascuna coppia di misure si chiama *correlazione* il valore medio del prodotto delle risposte. Poiché le scelte delle misure sono indipendenti dalle variabili del modello, le quattro medie si calcolano rispetto alla stessa distribuzione. Si ottiene quindi

$$|\langle AB \rangle + \langle AB' \rangle + \langle A'B \rangle - \langle A'B' \rangle| \leq 2.$$

Per la coppia di Bell si scelgano $A = Z$ e $A' = X$. Nel piano xz si orientino gli assi del secondo osservatore a 45° dal semiasse positivo delle z, inclinando il primo verso il semiasse positivo delle x e il secondo verso quello negativo. La prima osservabile del secondo qubit è quindi la somma di Z e X divisa per la radice quadrata di due, la seconda è la loro differenza divisa per lo stesso fattore.

Quando si misura la stessa componente, Z oppure X, sui due qubit, la correlazione vale uno. Misurando Z su un qubit e X sull’altro i quattro esiti sono equiprobabili e la correlazione è nulla. Per linearità, i primi tre prodotti nella (4) hanno quindi valore medio $\cos 45° = 1/\sqrt{2}$ e il quarto $-1/\sqrt{2}$. Il primo membro della (4) vale pertanto

$$\frac{4}{\sqrt{2}} = 2\sqrt{2} \approx 2{,}83.$$

Il programma riproduce la prima coppia di misure. Poiché il prodotto degli esiti vale +1 quando concordano e −1 quando discordano, la probabilità di concordanza è $(1 + 1/\sqrt{2})/2 \approx 0{,}854$.

```esempio vista=results
// Il circuito misura la coppia di Bell lungo due direzioni che formano un angolo di 45°.

// Il registro contiene i due qubit della coppia.
qubit[2] q;
// I bit conservano gli esiti nello stesso ordine dei qubit.
bit[2] c;
// La porta H prepara il qubit di controllo nello stato più.
h q[1];
// La porta CNOT prepara la coppia di Bell.
cx q[1], q[0];
// La rotazione di −45° attorno a y permette di misurare lungo l’asse inclinato di 45° da z verso x.
ry(-pi/4) q[0];
// La lettura restituisce due bit uguali con probabilità complessiva di circa 0,854.
c = measure q;
```
```uscita
00 0.426777
01 0.073223
10 0.073223
11 0.426777
```

Gli esperimenti di John Clauser e quelli condotti nel 1982 da Alain Aspect e collaboratori hanno messo in evidenza violazioni delle disuguaglianze di Bell. Per le ricerche sui fotoni entangled, nel 2022 Clauser, Aspect e Anton Zeilinger hanno ricevuto il premio Nobel per la fisica.

Le correlazioni emergono dal confronto dei dati dei due laboratori. In ciascuno dei due, considerato separatamente, gli esiti rimangono equiprobabili qualunque sia la misura scelta nell’altro. Dalla sola successione dei risultati locali è quindi impossibile risalire alle scelte dell’altro osservatore e ricevere in questo modo un segnale.

## Probabilità di vittoria nel gioco CHSH {#classico}

Un arbitro estrae due bit indipendenti ed equiprobabili, $x$ e $y$, e ne invia uno a ciascuno di due giocatori che da quel momento non possono comunicare. I giocatori vincono se le loro risposte $a$ e $b$ soddisfano $a \oplus b = x \wedge y$. Le risposte devono dunque coincidere per i primi tre ingressi, 00, 01 e 10, e differire per 11.

Se ciascun giocatore stabilisce in anticipo la risposta da dare a ciascuno dei propri ingressi, sommando modulo due le quattro condizioni si ottiene zero a sinistra, perché ogni risposta compare due volte, e uno a destra. Si possono quindi soddisfare al più tre condizioni, come accade rispondendo sempre zero. Anche una scelta casuale fra strategie prestabilite dà una probabilità di vittoria al più pari a 3/4.

Se i giocatori condividono la coppia (3), ciascuno sceglie la prima misura per il bit zero e la seconda per il bit uno, traducendo +1 in zero e −1 in uno. Il segno della quarta correlazione favorisce la discordanza richiesta per 11. Per ogni coppia di ingressi la probabilità di vittoria è $\cos^2(\pi/8) \approx 0{,}854$.

## Esercizio: Preparazione di uno stato di Bell a parità dispari {#parita}

Si prepari lo stato $(\ket{01} + \ket{10})/\sqrt{2}$, per il quale una misura di entrambi i qubit nella base di calcolo dà sempre due cifre diverse.

```inizio
qubit a;
qubit b;
// Si inseriscano le porte che preparano la sovrapposizione richiesta.

```
```soluzione confronta=stato
qubit a;
qubit b;
// Le porte H e CNOT preparano la coppia di Bell della (3).
h a;
cx a, b;
// La porta X scambia i valori del secondo qubit nei due termini della sovrapposizione.
x b;
```
```sbagliata
qubit a;
qubit b;
h a;
z a;
cx a, b;
x b;
```
```suggerimento
Si parta dalla coppia di Bell della (3) e si individui la porta che, agendo soltanto sul secondo qubit, trasforma 00 in 01 e 11 in 10 senza introdurre una fase relativa.
```
