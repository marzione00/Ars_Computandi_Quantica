---
titolo: Prodotto tensoriale ed entanglement
obiettivo: Riconoscere gli stati prodotto di due qubit e calcolare le correlazioni di una coppia di Bell per diverse direzioni di misura.
simbolo: legami
slide: 449
fonti: A. Einstein, B. Podolsky, N. Rosen, Can Quantum-Mechanical Description of Physical Reality Be Considered Complete?, 1935 | E. Schrödinger, Discussion of Probability Relations between Separated Systems, 1935 | J. S. Bell, On the Einstein Podolsky Rosen Paradox, 1964 | A. Aspect, J. Dalibard, G. Roger, Experimental Test of Bell’s Inequalities Using Time-Varying Analyzers, 1982 | Mermin, §1.5 | Haroche, Raimond, §2.4 | Wilde, §3.6
---
Per i due qubit preparati indipendentemente nella lezione 2.4, la probabilità di ogni coppia di esiti era il prodotto delle probabilità individuali. Si supponga ora che la misura di Z su entrambi dia soltanto 00 e 11 con uguale probabilità. Su ciascun qubit preso separatamente i due esiti sono equiprobabili, mentre la lettura del primo permette di prevedere con certezza quella del secondo.

Nel 1935 Einstein, Podolsky e Rosen considerarono due sistemi che avevano interagito e si trovavano ormai lontani l’uno dall’altro. Scegliendo quale grandezza misurare sul primo, si poteva prevedere con certezza il valore dell’una o dell’altra di due grandezze incompatibili del secondo.

Secondo il criterio di realtà proposto dagli autori, a una grandezza di cui si possa prevedere il valore con certezza senza perturbare il sistema corrisponde un elemento di realtà fisica. Poiché per l’ipotesi di località la scelta a distanza non perturbava il secondo sistema, il criterio si applicava a entrambe le grandezze. Gli autori giudicarono quindi incompleta la descrizione quantistica, che non assegnava loro valori simultaneamente definiti.

Nel discutere l’argomento Schrödinger introdusse il termine *Verschränkung*, da lui tradotto in inglese con **entanglement**, per gli stati puri del sistema composto che non si possono scrivere come prodotti.

## Prodotto tensoriale di due stati puri {#prodotto}

I vettori $\ket{00}$, $\ket{01}$, $\ket{10}$ e $\ket{11}$ formano la base di calcolo di due qubit. Quando si preparano indipendentemente i qubit in due stati puri, l’ampiezza di ciascuna coppia di cifre è il prodotto delle ampiezze associate alle singole cifre. Disponendo i quattro prodotti in colonna nell’ordine della base si ottiene il **prodotto tensoriale** dei due vettori

$$\pmatrix{a_0 \\ a_1} \otimes \pmatrix{b_0 \\ b_1} = \pmatrix{a_0 b_0 \\ a_0 b_1 \\ a_1 b_0 \\ a_1 b_1}.$$

Uno stato prodotto di $n$ qubit è determinato da due ampiezze per qubit, mentre l’elenco completo ne contiene $2^n$, tante quante sono le probabilità nella distribuzione congiunta di $n$ bit su $2^n$ configurazioni.

Per simulare una singola esecuzione di un processo classico basta estrarre a ogni passo una transizione secondo la sua probabilità. Quando si conserva la coerenza, invece, seguire un solo cammino non basta in generale a prevedere gli esiti possibili, perché le ampiezze associate a cammini diversi possono cancellarsi, come nell’interferometro di 1.1.

Nel primo programma H prepara il secondo qubit nello stato più, sicché la probabilità di leggere zero sul primo qubit si ripartisce in parti uguali fra 00 e 01, quella di leggere uno fra 10 e 11. Confrontando il secondo e il terzo passo nella scheda **Ampiezze** si osserva che la porta S moltiplica per l’unità immaginaria le ampiezze di 01 e 11 senza alterare le probabilità.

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

## Determinante della matrice delle ampiezze e separabilità {#criterio}

Si dispongano le ampiezze in una matrice $\psi_{ij}$, nella quale $i$ indica la cifra di sinistra e $j$ quella di destra. Se lo stato è un prodotto, per la (1) gli elementi sono della forma $a_i b_j$ e per il determinante si ottiene

$$\psi_{00}\,\psi_{11} - \psi_{01}\,\psi_{10} = a_0 b_0 a_1 b_1 - a_0 b_1 a_1 b_0 = 0.$$

Viceversa, se il determinante si annulla, la matrice $2 \times 2$ ha rango uno perché la normalizzazione esclude la matrice nulla. Si divida una riga non nulla per la sua norma, ottenendo così il vettore unitario del secondo qubit. Entrambe le righe della matrice iniziale sono multipli di questo vettore, per cui i moduli dei due coefficienti di proporzionalità coincidono con le norme delle rispettive righe. La somma dei loro quadrati vale uno e i due coefficienti formano il vettore normalizzato del primo qubit.

Gli stati puri di due qubit la cui matrice delle ampiezze ha determinante diverso da zero si dicono **entangled**. Ne è un esempio la coppia di Bell

$$\ket{\Phi^+} = \frac{\ket{00} + \ket{11}}{\sqrt{2}},$$

la cui matrice delle ampiezze ha determinante 1/2. Per la decomposizione di Schmidt di A.9, il modulo del determinante è il prodotto di due coefficienti non negativi i cui quadrati hanno somma uno. Poiché uno meno il doppio del prodotto è il quadrato della loro differenza, il prodotto non supera 1/2 e raggiunge tale valore per coefficienti uguali, come nella (3).

```figura nome=tensore
Nei primi tre esempi si possono ricostruire le quattro ampiezze moltiplicando le componenti dei due vettori indicati ai margini della matrice. Nell’ultimo esempio, relativo alla coppia di Bell, le righe sono linearmente indipendenti e il determinante vale 1/2.
```

Per preparare la (3) si applica H al primo qubit della coppia inizialmente nello stato 00. Nella sovrapposizione di 00 e 10 così ottenuta, la porta CNOT lascia invariato il termine 00 e trasforma 10 in 11, conservando entrambe le ampiezze.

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

Nella scheda **Legami** si osserva che con la CNOT l’entropia dello stato ridotto di ciascun qubit passa da zero a un bit, mentre quella della coppia resta nulla perché lo stato complessivo rimane puro. Sottraendo dalla somma delle due entropie individuali quella della coppia si ottengono due bit di informazione mutua. Per due bit classici l’entropia congiunta è almeno pari alla maggiore delle due entropie individuali. L’informazione mutua è quindi al più pari alla minore, che non supera un bit.

## Coppia di Bell e miscela statistica nelle basi di Z e X {#correlazione}

Misurando Z su entrambi i qubit della coppia di Bell si ottengono 00 e 11 con uguale probabilità, come per una miscela in parti uguali di questi due stati. Si misuri ora X su entrambi i qubit applicando H a ciascuno prima della lettura.

Il termine 00 della (3) contribuisce con lo stesso segno a tutte le ampiezze, mentre il termine 11 dà un contributo negativo per 01 e 10 e positivo per 00 e 11. Le ampiezze di 01 e 10 si annullano e si ritrova lo stato di Bell iniziale.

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

Per la miscela, ciascuna delle preparazioni 00 e 11 darebbe i quattro esiti con probabilità 1/4 nella base di X. La concordanza sistematica degli esiti di X esclude quindi questa miscela, ma si potrebbe ancora spiegare assegnando ai due qubit le stesse risposte prestabilite per Z e per X. Per mettere alla prova l’intera classe dei modelli locali a variabili nascoste occorre confrontare anche le correlazioni fra misure lungo assi diversi.

## Disuguaglianza di Bell nella forma CHSH {#bell}

Nel 1964 John Bell ricavò un vincolo sulle correlazioni previste dai modelli locali. Nella formulazione proposta nel 1969 da Clauser, Horne, Shimony e Holt (CHSH), ciascun osservatore sceglie fra due misure, indipendentemente dall’altro e dalle variabili condivise alla sorgente.

Fissate queste variabili e le eventuali scelte casuali locali, si indichino con $A$ e $A'$ le risposte del primo osservatore alle sue due possibili misure e con $B$ e $B'$ quelle del secondo. Ogni risposta vale $\pm 1$ e, per l’ipotesi di località, rimane la stessa per entrambe le scelte dell’altro osservatore.

Nell’espressione $A(B + B') + A'(B - B')$ si annulla la seconda parentesi se le risposte del secondo osservatore coincidono, la prima se sono opposte. L’espressione vale quindi $+2$ oppure $-2$, poiché la parentesi che rimane vale $\pm 2$.

Per ciascuna coppia di misure si chiama *correlazione* il valore medio del prodotto delle risposte. L’indipendenza fra le scelte delle misure e le variabili del modello permette di calcolare le quattro medie rispetto alla stessa distribuzione. Prendendo la media dell’intera espressione si ottiene pertanto

$$|\langle AB \rangle + \langle AB' \rangle + \langle A'B \rangle - \langle A'B' \rangle| \leq 2.$$

Per la coppia di Bell della (3) il primo osservatore scelga fra $A = Z$ e $A' = X$. Nel piano xz il secondo disponga i due assi a 45° dal semiasse positivo delle z, inclinando il primo verso il semiasse positivo delle x e il secondo verso quello negativo. Le due osservabili sono rispettivamente la somma e la differenza di Z e X, entrambe divise per la radice quadrata di due.

Per misure della stessa componente, Z oppure X, gli esiti concordano e la correlazione vale uno. Misurando Z su un qubit e X sull’altro, i quattro esiti sono equiprobabili e la correlazione è nulla.

Per linearità, se il primo osservatore misura Z, alla correlazione contribuisce soltanto la componente lungo z dell’asse scelto dal secondo, uguale per entrambe le direzioni. Se misura X, contribuisce la componente lungo x, che cambia segno. Le prime tre correlazioni valgono quindi $\cos 45° = 1/\sqrt{2}$ e la quarta $-1/\sqrt{2}$. Poiché nella (4) si sottrae proprio la quarta correlazione, il primo membro vale

$$\frac{4}{\sqrt{2}} = 2\sqrt{2} \approx 2{,}83.$$

Il programma riproduce la prima coppia di misure. Il prodotto vale +1 quando gli esiti concordano e −1 quando discordano, per cui la correlazione è la differenza fra le probabilità di concordanza e di discordanza. Poiché la loro somma vale uno, la probabilità di concordanza è $(1 + 1/\sqrt{2})/2 \approx 0{,}854$, come si verifica sommando nella tabella le probabilità di 00 e 11.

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

Le correlazioni si possono misurare confrontando i dati dei due laboratori. Nel singolo laboratorio, qualunque sia la misura scelta nell’altro, gli esiti rimangono equiprobabili. La scelta a distanza non si può quindi dedurre dai risultati locali né usare per trasmettere un segnale.

## Probabilità di vittoria nel gioco CHSH {#classico}

Un arbitro estrae due bit indipendenti ed equiprobabili, $x$ e $y$, e ne invia uno a ciascuno di due giocatori che da quel momento non possono comunicare. I giocatori vincono se le loro risposte $a$ e $b$ soddisfano $a \oplus b = x \wedge y$. Le risposte devono dunque coincidere per i primi tre ingressi, 00, 01 e 10, e differire per 11.

Se i giocatori fissano in anticipo le risposte, sommando modulo due le quattro condizioni di vittoria si ottiene zero a sinistra, perché ogni risposta compare due volte, e uno a destra. Si possono dunque soddisfare al più tre condizioni, come accade rispondendo sempre zero. Scegliendo a caso fra strategie deterministiche si ottiene una media ponderata delle rispettive probabilità di vittoria, anch’essa al più pari a 3/4.

Se i giocatori condividono la coppia (3), ciascuno esegue la prima misura per il bit zero e la seconda per il bit uno, traducendo +1 in zero e −1 in uno. Per 00, 01 e 10 si vince quando gli esiti concordano, mentre per 11 si richiede che discordino. Poiché proprio in quest’ultimo caso la correlazione cambia segno, per ciascuno dei quattro ingressi la probabilità di vittoria è $\cos^2(\pi/8) \approx 0{,}854$.

## Esercizio: Preparazione di uno stato di Bell a parità dispari {#parita}

Si prepari lo stato $(\ket{01} + \ket{10})/\sqrt{2}$ verificando che nella base di calcolo i soli esiti possibili siano 01 e 10, ciascuno con probabilità 1/2. Si controlli anche che le due ampiezze abbiano la stessa fase, poiché le sole probabilità nella base di calcolo non determinano lo stato richiesto.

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
