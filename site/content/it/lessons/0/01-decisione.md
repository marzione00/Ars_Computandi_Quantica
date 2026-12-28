---
titolo: Il calcolo come problema matematico
obiettivo: Definire la nozione di procedimento effettivo e dimostrare l’indecidibilità del problema dell’arresto.
simbolo: nastro
fonti: D. Hilbert, W. Ackermann, Grundzüge der theoretischen Logik, 1928 | K. Gödel, Über formal unentscheidbare Sätze, 1931 | J. B. Rosser, Extensions of Some Theorems of Gödel and Church, 1936 | A. Church, An Unsolvable Problem of Elementary Number Theory, 1936 | A. Church, A Note on the Entscheidungsproblem, 1936 | A. M. Turing, On Computable Numbers, 1936
---
Per dimostrare che un problema è decidibile basta esibire un algoritmo che, per ogni ingresso ammesso, termini e dia la risposta corretta. Per dimostrare che è indecidibile occorre un argomento che valga per ogni possibile algoritmo, compresi quelli che ancora non si conoscono. La difficoltà consiste allora nel dare alla nozione intuitiva di procedimento effettivo una definizione matematica che ne conservi tutta la generalità.

## Il problema della decisione {#decisione}

Già nel Seicento Gottfried Wilhelm Leibniz aveva concepito il progetto di tradurre il ragionamento in un calcolo simbolico. Il problema di verificare per via algoritmica la validità di un ragionamento acquistò particolare rilievo nel programma di David Hilbert, che si proponeva di fondare la matematica su un sistema di assiomi e di dimostrarne la coerenza.

Nel trattato del 1928 Hilbert e Wilhelm Ackermann formularono l’**Entscheidungsproblem**, o problema della decisione. Si trattava di trovare un procedimento che, data una formula qualunque della logica del primo ordine, stabilisse in un numero finito di passi se fosse valida in ogni interpretazione.

Nel 1931 Kurt Gödel studiò i sistemi formali che consentono di sviluppare una parte sufficiente dell’aritmetica e i cui assiomi si possono riconoscere per via effettiva. Sotto un’ipotesi di coerenza più forte di quella ordinaria, dimostrò che in ciascuno di questi sistemi esistono proposizioni che il sistema non può né dimostrare né confutare. Nel 1936 Barkley Rosser ottenne lo stesso risultato assumendo la sola coerenza ordinaria.

L’incompletezza riguardava dunque la possibilità di dimostrare una proposizione a partire dagli assiomi di una data teoria. Restava aperto il problema di Hilbert e Ackermann, che chiedevano di decidere la validità di una formula rispetto a tutte le interpretazioni.

## La macchina di Turing {#macchina}

Nel 1936 Alonzo Church e Alan Turing dimostrarono, indipendentemente l’uno dall’altro, che il problema della decisione è insolubile. Church, che aveva proposto di identificare le funzioni effettivamente calcolabili con quelle definibili nel suo $\lambda$-calcolo, stabilì dapprima un risultato di indecidibilità per l’aritmetica. In una breve nota dello stesso anno ne ricavò la risposta al problema di Hilbert e Ackermann.

Turing prese in esame le operazioni di una persona che esegue un calcolo con carta e matita. A ogni passo chi calcola può osservare soltanto un numero limitato di simboli e, per proseguire, deve sapere in quale fase del procedimento si trova. Se le fasi possibili sono in numero finito, si può rappresentare ciascuna di esse con uno stato di una macchina.

Nella macchina di Turing i simboli sono scritti nelle celle di un nastro illimitato, sul quale si muove una testina che legge e scrive un simbolo alla volta. Le istruzioni della macchina formano una tabella finita, descritta dalla funzione di transizione

$$\delta : Q \times \Gamma \to \Gamma \times \{\leftarrow, \cdot, \rightarrow\} \times Q,$$

dove $Q$ è l’insieme finito degli stati e $\Gamma$ è l’alfabeto del nastro. In base allo stato corrente e al simbolo letto, la funzione determina quale simbolo scrivere, come spostare la testina e in quale stato passare.

```figura nome=macchina
Nello stato A la macchina percorre da sinistra a destra le cifre di 1011. Nello stato B propaga il riporto verso sinistra e, una volta scritto il successore 1100, si arresta nello stato F.
```

Fissato il numero di cifre, si può calcolare il successore anche con un circuito. Quando si aggiunge un’unità, la cifra meno significativa cambia sempre, mentre ciascuna delle altre cambia soltanto se tutte le cifre alla sua destra valgono 1. Nel circuito che calcola il successore di 011 si procede dalla cifra di peso maggiore verso le unità, così che a ogni passo le cifre da cui dipende il riporto conservino ancora il valore iniziale.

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

Per passare da un programma a un altro basta quindi cambiare la descrizione scritta sul nastro, lasciando inalterata la tabella della macchina universale. Su questa possibilità si fonda la distinzione fra calcolatore e programma.

## L’indecidibilità del problema dell’arresto {#arresto}

Finché la macchina universale continua a eseguire le istruzioni del programma, la sola osservazione dei passi già compiuti non consente in generale di distinguere un calcolo molto lungo da uno che proseguirà indefinitamente.

Nella formulazione oggi consueta, posteriore all’articolo di Turing, il **problema dell’arresto** consiste nello stabilire in tempo finito, dati una macchina $M$ e un ingresso $x$, se $M$ si arresti su $x$.

Si supponga per assurdo che esista una macchina $H$ capace di dare sempre la risposta corretta in tempo finito. Si costruisca allora una macchina $D$ che, ricevuta la descrizione $\langle M \rangle$, ne trasmette due copie a $H$. La prima copia identifica la macchina $M$ da esaminare e la seconda ne costituisce l’ingresso. Se la risposta è affermativa, la macchina appena costruita entra in un ciclo infinito, mentre nel caso opposto si arresta subito. Vale dunque la relazione

$$D(\langle M \rangle) \;\text{termina} \quad \Leftrightarrow \quad M(\langle M \rangle) \;\text{non termina}.$$

Ponendo $M = D$ si conclude che $D$ si arresta sulla propria descrizione se e soltanto se non si arresta. La contraddizione esclude l’esistenza di $H$.

Per riconoscere in questa dimostrazione il procedimento diagonale di Georg Cantor, si dispongano in una tabella le macchine per riga e le loro descrizioni per colonna, nello stesso ordine. Ogni casella indica se la macchina della riga si arresta sull’ingresso indicato dalla colonna. Sulla diagonale si legge quindi come si comporta ciascuna macchina sulla propria descrizione.

Nel 1891 Cantor aveva costruito, a partire da un elenco di successioni infinite di due simboli, una successione che differiva dalla prima nel primo termine, dalla seconda nel secondo e così via. Poiché nessun elenco poteva esaurire tutte le successioni, Cantor ritrovava per questa via il risultato sulla non numerabilità dei reali ottenuto nel 1874.

```figura nome=diagonale
La riga di D si ottiene invertendo le risposte sulla diagonale. Ogni altra riga differisce da quella di D almeno nella casella in cui interseca la diagonale.
```

La **riduzione** estende il risultato ad altri problemi. Se un algoritmo per risolvere un dato problema permettesse di decidere l’arresto di una macchina su un ingresso qualunque, la contraddizione appena dimostrata escluderebbe anche l’esistenza di quell’algoritmo. Turing si servì di una riduzione analoga per il problema della decisione, traducendo le istruzioni di una macchina in una formula valida se e soltanto se la macchina compie una determinata azione.

## La tesi di Church–Turing {#tesi}

Nell’appendice al suo articolo Turing dimostrò l’equivalenza fra il proprio modello e quello di Church. Entrambi individuano la stessa classe di funzioni, quella delle funzioni ricorsive di Gödel e Kleene. La dimostrazione di equivalenza è possibile perché per ciascuno dei modelli si dispone di una definizione matematica delle operazioni ammesse.

La **tesi di Church–Turing** afferma che ogni funzione calcolabile mediante un procedimento effettivo è calcolabile da una macchina di Turing. Qui l’espressione «procedimento effettivo» conserva il senso intuitivo da cui è partita l’indagine e per questo la tesi non si presta a una dimostrazione dello stesso tipo. La concordanza fra formalizzazioni indipendenti e l’assenza di controesempi costituiscono argomenti a suo favore.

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
Per risalire dal successore al numero di partenza occorre invertire il circuito precedente. Ciascuna delle sue porte è l’inversa di sé stessa.
```
```suggerimento
Per ripristinare il valore di ciascuna cifra occorre applicare le porte in ordine inverso, a partire da quella che agisce sulle unità.
```
