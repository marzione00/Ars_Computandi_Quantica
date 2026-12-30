---
titolo: Algebra lineare sui bit
obiettivo: Risolvere sistemi lineari sul campo a due elementi e applicare l’ortogonalità fra stringhe binarie allo studio dei codici correttori e dei circuiti quantistici.
simbolo: codici
fonti: G. Boole, An Investigation of the Laws of Thought, 1854 | C. E. Shannon, A Symbolic Analysis of Relay and Switching Circuits, 1938 | R. W. Hamming, Error Detecting and Error Correcting Codes, 1950 | E. R. Berlekamp, R. J. McEliece, H. C. A. van Tilborg, On the Inherent Intractability of Certain Coding Problems, 1978 | D. Gottesman, The Heisenberg Representation of Quantum Computers, 1998 | A. Blum, A. Kalai, H. Wasserman, Noise-Tolerant Learning, the Parity Problem, and the Statistical Query Model, 2003 | K. N. Patel, I. L. Markov, J. P. Hayes, Efficient Synthesis of Linear Reversible Circuits, 2003 | S. Aaronson, D. Gottesman, Improved Simulation of Stabilizer Circuits, 2004 | J. F. Grcar, How Ordinary Elimination Became Gaussian Elimination, 2011 | Lay, §§1.1, 1.2, 1.5, 4.2, 4.6 | Mermin, §§2.5, 5.6
---
Il procedimento di eliminazione per risolvere sistemi lineari compare già nei *Nove capitoli sull’arte matematica*, un testo cinese compilato circa duemila anni fa. In Europa Isaac Newton espose un metodo di eliminazione per equazioni simultanee e, più tardi, Carl Friedrich Gauss introdusse una notazione adatta ai calcoli astronomici.

Lo studio delle operazioni sui valori 0 e 1 si sviluppò anche nell’ambito della logica, in particolare con l’opera di George Boole sulle leggi del pensiero del 1854. Nella tesi del 1937, pubblicata in forma di articolo l’anno successivo, Claude Shannon mostrò come applicare l’algebra della logica all’analisi dei circuiti a relè.

Nei codici lineari studiati da Richard Hamming nel 1950, la correzione degli errori di trasmissione richiede di risolvere equazioni nelle quali ogni incognita può assumere soltanto i valori 0 e 1. Le parole del codice sono le soluzioni di un sistema lineare. Sostituendo nelle equazioni i bit ricevuti, il destinatario può verificare se la stringa appartenga al codice e, sotto opportune ipotesi sugli errori, individuare il bit da correggere.

Nei circuiti quantistici la stessa algebra interviene in operazioni diverse. Nell’algoritmo di Simon si risolve un sistema di equazioni ottenute dalle misure, mentre in un circuito di porte CNOT ciascuna porta realizza un’operazione elementare dell’eliminazione. Per i circuiti di Clifford si può inoltre esprimere in termini di matrici binarie l’evoluzione di un’intera famiglia di stati.

## Il campo a due elementi e gli spazi di stringhe binarie {#campo}

Sull’insieme $\{0, 1\}$ la somma e il prodotto modulo due coincidono rispettivamente con le operazioni logiche XOR e AND. Poiché l’unico elemento non nullo è inverso di sé stesso, ogni divisione per uno scalare non nullo è definita. Si ottiene così il **campo a due elementi**, indicato con $\mathbb{F}_2$. Dall’uguaglianza $1 + 1 = 0$ segue che ciascun elemento coincide con il proprio opposto e quindi la sottrazione coincide con la somma.

Con la somma coordinata per coordinata, le stringhe di $n$ bit formano uno spazio vettoriale di dimensione $n$ sul campo a due elementi. Per verificare che un sottoinsieme non vuoto sia un sottospazio basta controllare che sia chiuso rispetto alla somma. Sommando una stringa a sé stessa si ottiene infatti la stringa nulla. Sono così compresi nel sottoinsieme entrambi i multipli scalari di ogni sua stringa, la stringa nulla e la stringa stessa.

Se una base del sottospazio ha $k$ vettori, ogni stringa del sottospazio è specificata in modo univoco dai $k$ bit delle sue coordinate nella base. A un sottospazio di dimensione $k$ corrispondono quindi esattamente $2^k$ stringhe.

La dimensione di un sottospazio si può pertanto ricavare dal numero dei suoi elementi. Quando il sottospazio è descritto da un sistema di equazioni, conviene determinarne la dimensione per eliminazione. Sui bit le operazioni sono esatte e il calcolo del rango non risente degli errori di arrotondamento.

## Eliminazione di Gauss e rango di una matrice binaria {#eliminazione}

In un sistema di $m$ equazioni in $n$ incognite, scritto nella forma $Ax = b$, si può sostituire una riga della matrice completa con la sua somma con un’altra riga. L’operazione conserva le soluzioni ed è reversibile, poiché ripetendola si ripristina la riga iniziale.

Si esaminano le colonne dei coefficienti da sinistra a destra. In ciascuna colonna si cerca un 1 fra le righe che non sono ancora servite per l’eliminazione. Se lo si trova, lo si sceglie come *pivot* e si somma la riga che lo contiene a tutte le altre nelle quali la stessa colonna ha valore 1. Rimane così un solo 1 nella colonna. Se nessuna delle righe disponibili contiene un 1, si passa direttamente alla colonna successiva. Si applichi il procedimento al sistema

$$\pmatrix{1 & 1 & 0 & 1 \\ 1 & 0 & 1 & 1 \\ 0 & 1 & 1 & 1 \\ 1 & 0 & 1 & 0}x = \pmatrix{1 \\ 0 \\ 0 \\ 1}.$$

```figura nome=eliminazione
Le prime quattro colonne contengono i coefficienti delle incognite e la quinta i termini noti della (1). I pivot, in ambra, occupano la prima, la seconda e la quarta colonna. La terza incognita rimane libera.
```

Al termine dell’eliminazione l’ultima riga è interamente nulla, compreso il termine noto. Il numero $r$ dei pivot, detto **rango** della matrice dei coefficienti, è tre. La quarta incognita vale 1, mentre la terza è libera. Assegnando alla terza il valore 0 si ricava 1 per entrambe le prime due incognite e si ottiene la soluzione 1101. Assegnandole il valore 1, le prime due si annullano e si ottiene 0011.

In generale, se a una riga di coefficienti nulli corrisponde il termine noto 1, il sistema è incompatibile. Altrimenti ogni scelta delle incognite libere determina un’unica soluzione e le soluzioni sono $2^{n-r}$.

Per un sistema quadrato di $n$ equazioni il numero delle operazioni elementari sui bit è al più dell’ordine di $n^3$. Una singola istruzione XOR su parole di 64 bit può eseguire 64 somme in parallelo. Per mille incognite, dividendo la stima cubica per 64 si ottiene un ordine di grandezza di sedici milioni di operazioni su parole, senza contare la ricerca dei pivot e gli accessi alla memoria.

Si consideri una matrice casuale le cui $m$ righe siano estratte indipendentemente e con distribuzione uniforme fra le stringhe di $n$ bit. Il rango è inferiore al numero delle colonne se e solo se il sistema omogeneo ammette una soluzione non nulla. Si fissi una delle $2^n - 1$ stringhe non nulle e si scelga una posizione in cui la stringa vale uno. Invertendo il bit di una riga in quella posizione, la somma modulo due dei prodotti delle coordinate passa da zero a uno o viceversa. Esattamente metà delle righe possibili soddisfa dunque l’equazione per la stringa fissata.

Per l’indipendenza delle estrazioni, la probabilità che tutte le $m$ righe soddisfino l’equazione è $2^{-m}$. La probabilità che almeno una delle stringhe non nulle sia soluzione non supera la somma delle singole probabilità, per cui

$$P(\text{rango} < n) < 2^{n - m}.$$

Con dieci righe in più delle $n$ necessarie per raggiungere il rango pieno, la probabilità di non raggiungerlo è quindi inferiore a un millesimo, indipendentemente da $n$.

## Forma bilineare e complemento ortogonale {#ortogonalita}

Il prodotto $x \cdot y = x_1y_1 + \ldots + x_ny_n$, calcolato modulo due, è una forma bilineare simmetrica. Due stringhe si dicono ortogonali se il prodotto vale zero, ossia se le posizioni in cui entrambe hanno un 1 sono in numero pari. Una stringa non nulla con un numero pari di 1 è quindi ortogonale a sé stessa.

In questo spazio può accadere che un sottospazio e il suo complemento ortogonale abbiano in comune un vettore non nullo. Si perde così la possibilità di scomporre ogni vettore in modo univoco nella somma di una componente nel sottospazio e di una ortogonale, come si è fatto nella lezione A.3.

Sia $S$ un sottospazio di dimensione $k$. Per appartenere al suo complemento ortogonale $S^\perp$ basta essere ortogonali a ciascun vettore di una base, poiché il prodotto è lineare in entrambi gli argomenti. Disponendo i vettori della base come righe di una matrice si ottiene un sistema omogeneo di $k$ equazioni indipendenti. Dal numero delle incognite libere si ricava la prima delle due identità

$$\dim S^\perp = n - k, \quad (S^\perp)^\perp = S.$$

Per dimostrare la seconda identità si osservi che, per la simmetria della forma bilineare, $S$ è contenuto in $(S^\perp)^\perp$. Applicando due volte la prima identità si trova che il doppio complemento ortogonale ha dimensione $n - (n - k) = k$. L’inclusione fra due sottospazi della stessa dimensione finita implica che essi coincidano.

```figura nome=cubo
Ai vertici del cubo corrispondono le otto stringhe di tre bit. Il sottospazio in blu e il suo complemento ortogonale in ambra hanno in comune i vertici verdi. Quando il sottospazio è generato da 110, entrambi i suoi elementi appartengono anche al complemento ortogonale.
```

Nello spazio complesso degli stati le stringhe binarie indicizzano i vettori della base di calcolo. Applicando una porta H a ciascun qubit, la sovrapposizione uniforme delle stringhe di un sottospazio si trasforma nella sovrapposizione uniforme delle stringhe del suo complemento ortogonale. Infatti, $S$ è un sottogruppo per lo XOR e i caratteri del gruppo delle stringhe sono $(-1)^{x \cdot y}$. Dalla (7) della lezione precedente, per la classe che contiene la stringa nulla, si ottiene

$$H^{\otimes n}\,\frac{1}{\sqrt{|S|}}\sum_{x \in S} \ket{x} = \frac{1}{\sqrt{|S^\perp|}}\sum_{y \in S^\perp} \ket{y}.$$

```esempio vista=amplitudes
// Il circuito trasforma la sovrapposizione di 000 e 110 in quella delle quattro stringhe ortogonali a 110.

// Il qubit a rappresenta la cifra di sinistra.
qubit a;
// Il qubit b rappresenta la cifra centrale.
qubit b;
// Il qubit c rappresenta la cifra di destra.
qubit c;
// La porta H assegna la stessa ampiezza ai due valori della prima cifra.
h a;
// La porta CNOT prepara la sovrapposizione uniforme di 000 e 110.
cx a, b;
// La prima delle tre porte H agisce sul qubit a.
h a;
// Dopo la porta H sul qubit b le prime due cifre sono uguali in tutti i termini non nulli.
h b;
// La porta H sul qubit c assegna uguale probabilità ai due valori dell’ultima cifra.
h c;
```
```uscita
000 1/4
001 1/4
110 1/4
111 1/4
```

Perché una stringa sia ortogonale a 110, le sue prime due cifre devono avere somma nulla modulo due e quindi essere uguali. La terza cifra può assumere entrambi i valori. Fra le quattro stringhe della tabella compare perciò anche 110, che è ortogonale a sé stessa.

## Codici lineari, sindrome e distanza minima {#codici}

Un **codice lineare** è un sottospazio $C$ di $\mathbb{F}_2^n$. Se il codice ha dimensione k, lo si può descrivere mediante le equazioni $Hx = 0$, dove la matrice di controllo ha $n - k$ righe indipendenti che formano una base del complemento ortogonale del codice. Le $2^k$ parole del codice permettono di rappresentare tutti i messaggi di $k$ bit.

Se la parola trasmessa $x$ viene alterata dalla somma di una stringa di errore $e$, il prodotto della matrice di controllo per la stringa ricevuta dà

$$H(x + e) = He,$$

una stringa detta **sindrome**. Per un dato errore essa è la stessa qualunque sia la parola trasmessa. Nel codice di Hamming con $n = 7$ le colonne della matrice di controllo $H$ sono le rappresentazioni binarie su tre bit degli interi da 1 a 7. Un errore che interessi la sola posizione $j$ produce come sindrome la colonna $j$, che indica direttamente la posizione da correggere.

La **distanza di Hamming** fra due stringhe è il numero di posizioni in cui differiscono. Si supponga che la distanza minima fra parole distinte del codice sia tre e che durante la trasmissione si inverta un solo bit. Se dalla stringa ricevuta si potesse raggiungere un’altra parola del codice cambiando al più un bit, le due parole differirebbero in non più di due posizioni. Si identifica dunque univocamente la parola trasmessa cercando la parola del codice più vicina alla stringa ricevuta.

```figura nome=intorni
Nel codice di ripetizione le parole 000 e 111 occupano due vertici opposti del cubo. Ciascuna parola e le tre stringhe che se ne ottengono invertendo un bit formano un insieme di quattro vertici. I due insiemi sono disgiunti e ricoprono l’intero cubo.
```

La somma di due parole di un codice lineare è ancora una parola e ha un 1 precisamente nelle posizioni in cui le due parole differiscono. La distanza minima coincide quindi con il minimo numero di 1 in una parola non nulla, ossia con la cardinalità minima di un insieme non vuoto di colonne di $H$ la cui somma sia nulla. Nel codice quantistico a sette qubit del modulo 7 si impiegano gli stessi controlli per le inversioni di bit e per i cambiamenti di fase. La compatibilità dei due gruppi di controlli richiede che $C^\perp$ sia contenuto in $C$.

## Trasformazioni lineari reversibili e porte CNOT {#cnot}

Sui vettori della base di calcolo una porta CNOT somma il bit di controllo al bit bersaglio, lasciando invariato il primo. Un circuito composto di sole porte CNOT trasforma quindi $\ket{x}$ in $\ket{Ax}$, dove $A$ è una matrice binaria invertibile.

Viceversa, si può ridurre $A$ all’identità mediante somme di righe, poiché l’unico pivot non nullo è uno e anche lo scambio di due righe si realizza con tre somme, come si dimostra nell’ultimo problema. Ogni somma è inversa di sé stessa, per cui eseguendo le operazioni in ordine inverso si ottiene un circuito per la trasformazione assegnata. Il numero di porte richieste dall’eliminazione è al più dell’ordine di $n^2$.

Un limite inferiore per la lunghezza dei circuiti nel caso peggiore si ricava contando le trasformazioni da realizzare. Per il primo problema, il numero delle matrici binarie invertibili di ordine $n$ è almeno $0{,}28 \cdot 2^{n^2}$. In un circuito di lunghezza al più $g$, per ogni posizione si può scegliere una delle $n(n - 1)$ coppie ordinate di qubit distinti oppure lasciare la posizione vuota. Per un registro di almeno due qubit il numero delle sequenze è quindi al più $n^{2g}$. Per rappresentare tutte le matrici occorrono almeno altrettante sequenze. Confrontando i due conteggi e passando ai logaritmi si ottiene

$$g \geq \frac{n^2 - 2}{2\log_2 n}.$$

Nel 2003 Ketan Patel, Igor Markov e John Hayes proposero un procedimento di eliminazione per gruppi di colonne che raggiunge, a meno di un fattore costante, l’ordine di grandezza di questo limite.

## Simulazione dei circuiti di Clifford e sistemi lineari {#classico}

Le porte H, S e CNOT trasformano per coniugazione ogni prodotto tensoriale di identità e matrici di Pauli $X$, $Y$ e $Z$ in un prodotto dello stesso tipo, a meno di un segno. Per specificare i fattori di un prodotto su $n$ qubit occorrono $2n$ bit, due per ogni posizione, ai quali si aggiunge un bit per il segno.

Lo stato iniziale con tutti i qubit a zero è l’unico stato, a meno di una fase globale, lasciato invariato dai singoli operatori Z applicati a ciascun qubit. Dopo ogni porta si aggiornano per coniugazione questi $n$ operatori, detti generatori dello stabilizzatore dello stato. Il teorema di Gottesman e Knill garantisce che anche le misure nella base di calcolo si possono simulare efficientemente in questa rappresentazione, qualunque sia l’entanglement prodotto dal circuito.

Nel 2004 Scott Aaronson e Daniel Gottesman mostrarono che il problema di decidere se la misura finale di un qubit in un circuito di Clifford con tutti i qubit inizialmente nello stato zero dia con certezza un esito assegnato è equivalente, mediante riduzioni in spazio logaritmico, alla valutazione di circuiti classici di porte NOT e CNOT. Con la stessa preparazione e le stesse misure, un vantaggio quantistico esponenziale richiederebbe quindi almeno un’operazione esterna al gruppo di Clifford, come la porta T.

Una modifica in apparenza lieve del problema lo rende intrattabile: si chieda la soluzione che viola il minor numero di equazioni, oppure, dato un codice, l’errore con meno bit che produca una sindrome assegnata. Elwyn Berlekamp, Robert McEliece e Henk van Tilborg dimostrarono nel 1978 che la decisione corrispondente è un problema NP-completo. Se le equazioni sono casuali e ciascuna ha una piccola probabilità costante di essere errata, il miglior metodo noto per ritrovare le $n$ incognite, dovuto ad Avrim Blum, Adam Kalai e Hal Wasserman, richiede un tempo dell’ordine di $2^{cn/\log n}$.

```esperimento nome=disturbo
```

L’eliminazione somma le equazioni fra loro, e con esse gli errori: un solo termine noto sbagliato altera molte incognite. La ricerca esaustiva è insensibile al disturbo, ma ha un costo esponenziale. Nessun algoritmo quantistico efficiente è noto per questo problema, benché Bernstein e Vazirani, nel modulo 4, ne risolvano con una sola interrogazione una versione priva di errori, nella quale la funzione si può valutare su una sovrapposizione. Dai sistemi disturbati modulo un numero maggiore di 2 derivano i cifrari del modulo 8, e dai codici un secondo gruppo di candidati, fra cui quello scelto dal NIST nel 2025 come alternativa ai reticoli.

## Problema: Rango di una matrice binaria casuale {#quante}

Si estraggano indipendentemente e con distribuzione uniforme $n$ righe di $n$ bit. Si calcoli la probabilità che siano linearmente indipendenti e se ne determini il limite al crescere di $n$. Si determini inoltre quante righe occorra estrarre in media per raggiungere il rango $n$.

```svolgimento
Se le prime $k$ righe sono indipendenti, il sottospazio che generano contiene $2^k$ stringhe. La probabilità condizionata che la riga successiva cada fuori dal sottospazio e faccia quindi aumentare il rango è $1 - 2^{k-n}$. Moltiplicando queste probabilità per $k = 0, \ldots, n - 1$ e cambiando indice mediante la sostituzione $j = n - k$ si ricava

$$P_n = \prod_{j=1}^{n}\left(1 - 2^{-j}\right).$$

Per le prime tre dimensioni si ottengono rispettivamente 0,5, 0,375 e circa 0,328. Il prodotto decresce e ha limite positivo, poiché la somma dei termini sottratti all’unità converge. Il limite vale circa 0,289. Per confronto, se le righe reali fossero estratte indipendentemente da una distribuzione con densità, la probabilità di ottenere rango pieno sarebbe uno, perché ogni sottospazio proprio ha misura nulla.

Finché il rango rimane invariato, ogni estrazione ha la stessa probabilità di farlo crescere di un’unità. Il numero di estrazioni necessarie per passare dal rango $k$ al rango $k + 1$ ha quindi distribuzione geometrica, con media pari al reciproco della probabilità di successo. Sommando le medie si ottiene

$$\sum_{j=1}^{n} \frac{1}{1 - 2^{-j}} = n + \sum_{j=1}^{n} \frac{1}{2^j - 1} < n + 1{,}607.$$

Per ogni $n$ occorrono quindi in media meno di due righe oltre il minimo indispensabile. L’attesa maggiore si ha per l’ultimo incremento del rango, quando il sottospazio già generato contiene metà delle stringhe e sono necessarie in media due estrazioni. Nel caso dell’algoritmo di Simon con stringa nascosta $s$ non nulla, le righe sono uniformi nel suo complemento ortogonale, di dimensione $n - 1$. Il calcolo si applica quindi sostituendo $n - 1$ a $n$.
```

## Problema: Distanza e perfezione del codice di Hamming a sette bit {#hamming}

Per il codice di Hamming con $n = 7$ si determinino il numero di parole e la distanza minima. Si dimostri che ogni stringa di sette bit appartiene al codice oppure dista un bit da una sola delle sue parole. Si verifichi infine che $C^\perp$ è contenuto in $C$.

```svolgimento
Disponendo in colonna le rappresentazioni binarie degli interi da 1 a 7 si ottiene la matrice di controllo

$$H = \pmatrix{0 & 0 & 0 & 1 & 1 & 1 & 1 \\ 0 & 1 & 1 & 0 & 0 & 1 & 1 \\ 1 & 0 & 1 & 0 & 1 & 0 & 1}.$$

Le colonne 1, 2 e 4 sono i tre vettori della base canonica in ordine inverso, per cui la matrice ha rango tre. La dimensione del nucleo $C$ è dunque $7 - 3 = 4$ e il codice contiene 16 parole.

Una parola con un unico 1 richiederebbe una colonna nulla, mentre una parola con due 1 richiederebbe due colonne uguali. Poiché le colonne di $H$ sono non nulle e distinte, ogni parola non nulla contiene almeno tre 1. Le colonne 1, 2 e 3 hanno somma nulla, quindi la parola 1110000 appartiene al codice e mostra che la distanza minima è tre.

La sfera di raggio uno nella distanza di Hamming comprende la parola che ne è il centro e le sette stringhe ottenute invertendone un bit. Le sedici sfere con centro nelle parole del codice sono disgiunte per la distanza minima appena calcolata e contengono in tutto $16 \cdot 8 = 128 = 2^7$ stringhe. Il codice si dice *perfetto* perché queste sfere ricoprono l’intero spazio senza sovrapporsi.

Il complemento ortogonale $C^\perp$ è generato dalle righe della matrice di controllo $H$. Ogni riga contiene quattro 1 e due righe distinte hanno esattamente due 1 nelle stesse posizioni. Le righe sono dunque ortogonali sia a sé stesse sia fra loro. Ciascuna soddisfa pertanto le equazioni $Hx = 0$, il che dimostra che l’intero spazio delle righe è contenuto in $C$.
```

## Problema: Sintesi di un circuito lineare e scambio di due bit {#circuito}

Si realizzi con sole porte CNOT la trasformazione che associa ai tre bit $x_1, x_2, x_3$ le somme $x_1 + x_2$, $x_2 + x_3$ e $x_1 + x_2 + x_3$, nell’ordine indicato. Si determini inoltre il numero minimo di porte CNOT necessarie per scambiare due bit senza bit ausiliari.

```svolgimento
La matrice della trasformazione ha per righe 110, 011 e 111. Sommando la prima riga alla terza si sostituisce 111 con 001. Si somma poi la nuova terza riga alla seconda, che diventa 010, e infine la seconda alla prima, che diventa 100. Se si numerano le tre operazioni elementari nell’ordine in cui si sono eseguite, si ha

$$E_3E_2E_1A = I, \quad A = E_1E_2E_3,$$

poiché ogni matrice elementare coincide con la propria inversa. Nel prodotto che rappresenta la trasformazione richiesta agisce per prima la matrice a destra, dunque nel circuito si eseguono le tre operazioni in ordine inverso. Partendo da $x_1, x_2, x_3$ e sommando prima il secondo bit al primo e poi il terzo al secondo si ottiene

$$x_1 + x_2,\ x_2,\ x_3 \quad \to \quad x_1 + x_2,\ x_2 + x_3,\ x_3,$$

e la terza porta somma al terzo bit il valore aggiornato del primo, $x_1 + x_2$, completando la trasformazione.

Su due bit la scelta del controllo determina anche il bersaglio. Una sola porta lascia invariato il bit di controllo e due porte identiche si annullano. Se le due porte hanno verso opposto, la coppia $x_1, x_2$ si trasforma in $x_1 + x_2, x_1$ oppure in $x_2, x_1 + x_2$. In entrambi i casi una delle uscite contiene la somma dei bit iniziali. Per realizzare lo scambio occorrono quindi almeno tre porte e tre bastano, come mostra la successione

$$x_1 + x_2,\ x_2 \quad \to \quad x_1 + x_2,\ x_1 \quad \to \quad x_2,\ x_1.$$

Questa scomposizione permette di realizzare lo scambio anche su un dispositivo che disponga soltanto della porta CNOT come operazione a due qubit.
```
