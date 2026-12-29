---
titolo: Il calcolo come problema matematico
obiettivo: Definire la nozione di procedimento effettivo e dimostrare l’indecidibilità del problema dell’arresto.
simbolo: nastro
fonti: D. Hilbert, W. Ackermann, Grundzüge der theoretischen Logik, 1928 | K. Gödel, Über formal unentscheidbare Sätze, 1931 | J. B. Rosser, Extensions of Some Theorems of Gödel and Church, 1936 | A. Church, An Unsolvable Problem of Elementary Number Theory, 1936 | A. Church, A Note on the Entscheidungsproblem, 1936 | A. M. Turing, On Computable Numbers, 1936
---
Per dimostrare che un problema è decidibile basta esibire un algoritmo che, per ogni ingresso ammesso, termini e dia la risposta corretta. La dimostrazione di indecidibilità deve invece valere per tutti gli algoritmi possibili, il che richiede una definizione matematica della nozione intuitiva di procedimento effettivo.

## Il problema della decisione nella logica del primo ordine {#decisione}

Nel Seicento Gottfried Wilhelm Leibniz aveva concepito il progetto di tradurre il ragionamento in un calcolo simbolico. La ricerca di un metodo generale per accertare la validità delle inferenze acquistò particolare rilievo nel programma di David Hilbert, che si proponeva di fondare la matematica su un sistema di assiomi e di dimostrarne la coerenza.

Nel trattato del 1928 Hilbert e Wilhelm Ackermann formularono l’**Entscheidungsproblem**, o problema della decisione. Si trattava di trovare un procedimento che, data una formula qualunque della logica del primo ordine, stabilisse in un numero finito di passi se fosse valida in ogni interpretazione.

Nel 1931 Kurt Gödel studiò i sistemi formali che consentono di sviluppare una parte sufficiente dell’aritmetica e i cui assiomi si possono riconoscere per via effettiva. Sotto un’ipotesi di coerenza più forte di quella ordinaria, dimostrò che in ciascuno di questi sistemi esistono proposizioni che il sistema non può né dimostrare né confutare. Nel 1936 Barkley Rosser ottenne lo stesso risultato assumendo la sola coerenza ordinaria.

Nel teorema di incompletezza si fissa dunque una teoria e si considerano le proposizioni dimostrabili a partire dai suoi assiomi. Restava aperto il problema di Hilbert e Ackermann, che riguardava l’esistenza di un metodo generale per riconoscere le formule valide in tutte le interpretazioni.

## La macchina di Turing {#macchina}

Nel 1936 Alonzo Church e Alan Turing dimostrarono, indipendentemente l’uno dall’altro, che il problema della decisione è insolubile. Church, che aveva proposto di identificare le funzioni effettivamente calcolabili con quelle definibili nel suo $\lambda$-calcolo, stabilì dapprima un risultato di indecidibilità per l’aritmetica. In una breve nota dello stesso anno ne ricavò la risposta al problema di Hilbert e Ackermann.

Turing esaminò le operazioni di una persona che esegue un calcolo con carta e matita. A ogni passo la scelta dell’operazione dipende da un numero limitato di simboli e dalla fase del calcolo a cui la persona è giunta. Supponendo che le fasi siano in numero finito, le si può rappresentare mediante gli stati di una macchina.

Nella macchina di Turing i simboli sono scritti nelle celle di un nastro illimitato, sul quale si muove una testina che legge e scrive un simbolo alla volta. Le istruzioni della macchina formano una tabella finita, descritta dalla funzione di transizione

$$\delta : Q \times \Gamma \to \Gamma \times \{\leftarrow, \cdot, \rightarrow\} \times Q,$$

dove $Q$ è l’insieme finito degli stati e $\Gamma$ è l’alfabeto del nastro. In base allo stato corrente e al simbolo letto, la funzione determina quale simbolo scrivere, come spostare la testina e in quale stato passare.

```figura nome=macchina
Dopo aver percorso da sinistra a destra le cifre di 1011 nello stato A, la macchina passa allo stato B e propaga il riporto verso sinistra. Sul nastro rimane il successore 1100 e la macchina si arresta nello stato F.
```

Fissato il numero di cifre, si può calcolare il successore anche con un circuito. Nell’addizione di un’unità la cifra meno significativa cambia sempre, mentre ciascuna delle altre cambia se e soltanto se tutte le cifre alla sua destra valgono 1. Per calcolare il successore di 011 si comincia quindi dalla cifra di peso maggiore, così da stabilire se vi sia riporto prima di modificare le due cifre da cui esso dipende.

```esempio vista=results
// Il successore di 011 è 100.

// La cifra più significativa occupa q[2] e quella delle unità q[0].
qubit[3] q;
// Tre bit conservano il risultato.
bit[3] c;
// La cifra di peso 2 vale 1.
x q[1];
// Anche la cifra delle unità vale 1.
x q[0];
// La cifra di peso 4 cambia se le altre due valgono 1.
ccx q[1], q[0], q[2];
// La cifra di peso 2 cambia se quella delle unità vale 1.
cx q[0], q[1];
// La cifra delle unità cambia sempre.
x q[0];
// La misura trasferisce il risultato nel registro c.
c = measure q;
```
```uscita
100 1
```

Poiché la tabella delle istruzioni è finita, la si può codificare come una sequenza di simboli e scriverla sul nastro di un’altra macchina. Turing descrisse così una macchina $U$, detta **universale**, che interpreta la descrizione $\langle M \rangle$ di una macchina ed esegue le istruzioni corrispondenti sull’ingresso $x$. I due calcoli sono legati dalla relazione

$$U(\langle M \rangle, x) = M(x).$$

La macchina universale si arresta se e soltanto se si arresta la macchina descritta sul nastro, della quale riproduce in tal caso il risultato. Per cambiare programma basta sostituire la descrizione sul nastro, lasciando invariata la tabella delle istruzioni.

## L’indecidibilità del problema dell’arresto {#arresto}

Finché la macchina universale continua a eseguire le istruzioni del programma, la sola osservazione dei passi già compiuti non consente in generale di distinguere un calcolo molto lungo da uno che proseguirà indefinitamente.

Nella formulazione oggi consueta, posteriore all’articolo di Turing, il **problema dell’arresto** consiste nello stabilire in tempo finito, dati una macchina $M$ e un ingresso $x$, se $M$ si arresti su $x$.

Si supponga per assurdo che una macchina $H$ decida il problema dell’arresto. Si costruisca allora una macchina $D$ che, ricevuta la descrizione $\langle M \rangle$, ne trasmetta due copie a $H$. La prima copia identifica la macchina $M$ da esaminare e la seconda ne costituisce l’ingresso.

La nuova macchina entra in un ciclo infinito se la risposta è affermativa e si arresta subito se è negativa. Per costruzione vale quindi la relazione

$$D(\langle M \rangle) \;\text{termina} \quad \Leftrightarrow \quad M(\langle M \rangle) \;\text{non termina}.$$

Poiché anche la macchina appena costruita ha una descrizione, la relazione deve valere per $M = D$. Ne seguirebbe che $D$ si arresta sulla propria descrizione se e soltanto se non si arresta. La contraddizione esclude l’esistenza di $H$.

Per riconoscere in questa dimostrazione il procedimento diagonale di Georg Cantor, si dispongano in una tabella le macchine per riga e le loro descrizioni per colonna, nello stesso ordine. Ogni casella indica se la macchina della riga si arresta sull’ingresso indicato dalla colonna. Sulla diagonale si legge quindi come si comporta ciascuna macchina sulla propria descrizione.

Nel 1891 Cantor aveva costruito, a partire da un elenco di successioni infinite di due simboli, una successione che differiva dalla prima nel primo termine, dalla seconda nel secondo e così via. Poiché nessun elenco poteva esaurire tutte le successioni, Cantor ritrovava per questa via il risultato sulla non numerabilità dei reali ottenuto nel 1874.

```figura nome=diagonale
Invertendo le risposte sulla diagonale si ottiene la riga che dovrebbe corrispondere a D. Nella prima colonna essa differisce dalla riga di M1, nella seconda da quella di M2 e così via, qualunque sia il numero delle macchine elencate.
```

Una volta dimostrata l’indecidibilità del problema dell’arresto, la si può estendere ad altri problemi mediante una **riduzione**. Se un algoritmo per un dato problema consentisse di decidere l’arresto di una macchina su un ingresso qualunque, la contraddizione appena ottenuta escluderebbe anche l’esistenza di quell’algoritmo. Turing si servì di una riduzione analoga per il problema della decisione, traducendo le istruzioni di una macchina in una formula valida se e soltanto se la macchina compie una determinata azione.

## La tesi di Church–Turing {#tesi}

Nell’appendice al suo articolo Turing dimostrò l’equivalenza fra il proprio modello e quello di Church. Entrambi individuano la stessa classe di funzioni, quella delle funzioni ricorsive di Gödel e Kleene. La dimostrazione si fonda sulla definizione precisa delle operazioni ammesse in ciascun modello.

La **tesi di Church–Turing** afferma che ogni funzione calcolabile mediante un procedimento effettivo è calcolabile da una macchina di Turing. Poiché l’espressione «procedimento effettivo» conserva qui il suo significato intuitivo, la tesi non si presta a una dimostrazione di equivalenza fra due modelli formali. A suo favore depongono la concordanza fra formalizzazioni indipendenti e l’assenza di controesempi.

La classe dei problemi decidibili rimane invariata anche nei modelli di calcolo quantistico qui considerati. Una macchina di Turing può infatti simulare un circuito su $n$ qubit conservando i $2^n$ numeri complessi che ne descrivono lo stato e aggiornandoli, porta dopo porta, con la precisione desiderata. A parità di precisione, ogni qubit aggiunto raddoppia la memoria occupata da questi numeri. Per confrontare l’efficienza dei due modelli occorrerà quindi esaminare come variano il tempo di calcolo e la memoria richiesta al crescere della dimensione dell’ingresso.

## Esercizio: Il predecessore modulo 8 {#predecessore}

Si costruisca un circuito che sottragga un’unità modulo 8 al numero binario di tre cifre contenuto nel registro. Fra gli otto ingressi su cui si verifica il circuito è compreso 000, il cui predecessore è 111.

```inizio
qubit[3] q;
// Il registro q dovrà contenere il predecessore del numero iniziale.

```
```soluzione confronta=trasformazione
qubit[3] q;
// La cifra delle unità cambia sempre.
x q[0];
// Se la cifra delle unità ora vale 1, prima valeva 0 e occorre un prestito dalla cifra di peso 2.
cx q[0], q[1];
// Se anche la cifra di peso 2 è passata da 0 a 1, il prestito prosegue fino alla cifra di peso 4.
ccx q[1], q[0], q[2];
```
```sbagliata
qubit[3] q;
ccx q[1], q[0], q[2];
cx q[0], q[1];
x q[0];
```
```suggerimento
Se il circuito del successore trasforma 011 in 100, quello del predecessore deve riportare 100 a 011. Si consideri quale delle tre porte ha agito per ultima.
```
```suggerimento
Ciascuna porta del circuito è l’inversa di sé stessa. Per annullarne gli effetti si applichino le tre porte in ordine inverso, cominciando da quella che agisce sulle unità.
```
