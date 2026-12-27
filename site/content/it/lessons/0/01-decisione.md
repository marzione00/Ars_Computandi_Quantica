---
titolo: Il calcolo come problema matematico
obiettivo: Seguire la nascita della nozione di algoritmo e dimostrare che alcuni problemi non ne ammettono.
simbolo: nastro
fonti: D. Hilbert, W. Ackermann, Grundzüge der theoretischen Logik, 1928 | K. Gödel, Über formal unentscheidbare Sätze, 1931 | J. B. Rosser, Extensions of Some Theorems of Gödel and Church, 1936 | A. Church, An Unsolvable Problem of Elementary Number Theory, 1936 | A. Church, A Note on the Entscheidungsproblem, 1936 | A. M. Turing, On Computable Numbers, 1936
---
L’idea che il ragionamento possa essere ricondotto a un calcolo precede di secoli l’esistenza dei calcolatori. Gottfried Wilhelm Leibniz immaginò nel Seicento una lingua simbolica nella quale le controversie si sarebbero risolte eseguendo operazioni, e due secoli più tardi la logica matematica diede a quel progetto una formulazione rigorosa. Restava tuttavia indeterminata la nozione di procedimento sulla quale esso si fondava: finché ci si limitava a esibire metodi che funzionavano, l’intuizione era sufficiente a riconoscerli, mentre per dimostrare che un metodo non esiste occorreva una definizione capace di comprenderli tutti.

## Il problema della decisione {#decisione}

La questione acquistò importanza con il programma di David Hilbert, che intendeva porre l’intera matematica su basi assiomatiche di cui fosse dimostrabile la coerenza. Nel trattato pubblicato nel 1928 con Wilhelm Ackermann egli indicò come problema principale della logica l’**Entscheidungsproblem**, il problema della decisione: trovare un procedimento che, data una formula della logica del primo ordine, stabilisca in un numero finito di passi se essa sia universalmente valida.

Un primo limite emerse nel 1931, quando Kurt Gödel dimostrò che ogni sistema assiomatico coerente, sufficientemente espressivo e i cui assiomi siano riconoscibili con un procedimento effettivo, contiene proposizioni che non può né dimostrare né confutare; l’ipotesi di coerenza che egli impiegava era più forte di quella ordinaria, alla quale Barkley Rosser ricondusse il risultato nel 1936. Il teorema escludeva la completezza e lasciava aperto il problema della decisione, poiché un procedimento avrebbe potuto riconoscere le formule valide senza passare da una dimostrazione interna al sistema; per affrontarlo occorreva stabilire che cosa si dovesse intendere per procedimento.

## La macchina di Turing {#macchina}

La risposta fu data nel 1936 da due lavori indipendenti. Nel primo Alonzo Church propose di identificare le funzioni effettivamente calcolabili con quelle definibili nel suo $\lambda$-calcolo, e dimostrò che il problema della decisione è privo di soluzione, dapprima per i sistemi che contengono una parte dell’aritmetica e poi, in una breve nota dello stesso anno, per la logica considerata da Hilbert. Alan Turing, non ancora ventiquattrenne, pervenne alla stessa conclusione partendo dall’analisi di ciò che fa una persona quando esegue un calcolo con carta e matita: osserva un numero limitato di simboli, ne modifica qualcuno, sposta l’attenzione poco lontano e passa da una disposizione mentale a un’altra, scelta fra un numero finito di possibilità.

La macchina che ne risulta è composta da un nastro illimitato diviso in celle, da una testina che ne legge una alla volta e da una tabella. Formalmente essa è descritta da una funzione

$$\delta : Q \times \Gamma \to \Gamma \times \{\leftarrow, \cdot, \rightarrow\} \times Q,$$

dove $Q$ è l’insieme finito degli stati e $\Gamma$ quello dei simboli, la quale assegna a ogni coppia formata dallo stato e dal simbolo letto il simbolo da scrivere, il movimento della testina e il nuovo stato.

```figura nome=macchina
Una macchina a tre stati che calcola il successore di un numero binario. Nello stato A percorre il numero fino al termine, nello stato B propaga il riporto verso sinistra, nello stato F si arresta.
```

Le stesse operazioni si possono descrivere con un circuito, che tratta numeri di lunghezza fissata. Il programma seguente calcola il successore di 011: ogni cifra cambia valore quando tutte quelle alla sua destra valgono 1, e l’ordine delle porte, dalla cifra di peso maggiore a quella di peso minore, assicura che ciascuna decisione si basi sulle cifre iniziali.

```esempio vista=results
// Calcola il successore del numero 011.

// Il registro contiene le tre cifre del numero, da q[2], di peso maggiore, a q[0].
qubit[3] q;
// Tre bit conservano il risultato.
bit[3] c;
// Scrive la cifra di peso 2.
x q[1];
// Scrive la cifra delle unità.
x q[0];
// La cifra di peso 4 cambia se le altre due valgono 1.
ccx q[1], q[0], q[2];
// La cifra di peso 2 cambia se quella delle unità vale 1.
cx q[0], q[1];
// La cifra delle unità cambia sempre.
x q[0];
// Legge il successore.
c = measure q;
```
```uscita
100 1
```

La tabella di una macchina è essa stessa un testo finito, e può quindi essere scritta sul nastro di un’altra macchina. Muovendo da questa osservazione Turing descrisse una macchina $U$, detta **universale**, che riceve la descrizione $\langle M \rangle$ di una macchina qualunque insieme con un ingresso $x$ e ne riproduce il comportamento:

$$U(\langle M \rangle, x) = M(x).$$

La distinzione fra il dispositivo e il programma, sulla quale si fonda ogni calcolatore moderno, ha in questa costruzione la propria origine teorica.

## Un problema senza algoritmo {#arresto}

Dalla possibilità di trattare una macchina come un dato discende anche l’esistenza di problemi insolubili. L’esempio che si è imposto come canonico, e che nella forma attuale è posteriore all’articolo di Turing, è il **problema dell’arresto**: data una macchina $M$ e un ingresso $x$, stabilire se il calcolo di $M$ su $x$ abbia termine.

Si supponga che una macchina $H$ risolva il problema, e si costruisca una macchina $D$ che, ricevuta la descrizione $\langle M \rangle$, consulta $H$ sul comportamento di $M$ quando riceve la propria descrizione e fa l’opposto di quanto le viene risposto:

$$D(\langle M \rangle) \;\text{termina} \quad \Leftrightarrow \quad M(\langle M \rangle) \;\text{non termina}.$$

Ponendo $M = D$ si ottiene che $D$, applicata alla propria descrizione, termina se e soltanto se non termina. La contraddizione mostra che $H$ non può esistere. La struttura dell’argomento è quella del procedimento diagonale con il quale Georg Cantor aveva provato, nel 1891, che le successioni infinite di due simboli non si possono elencare, ritrovando per altra via il risultato sui numeri reali da lui ottenuto nel 1874: si costruisce un oggetto che differisce da ciascun elemento della lista almeno nella posizione che gli corrisponde.

```figura nome=diagonale
L’argomento diagonale applicato alle macchine. La riga di D è ottenuta invertendo la diagonale della tabella, e non può coincidere con alcuna delle righe elencate.
```

Dall’indecidibilità dell’arresto se ne ricavano molte altre per **riduzione**, mostrando cioè che un procedimento per il nuovo problema ne fornirebbe uno per quello già riconosciuto insolubile. Turing applicò il metodo al problema della decisione, traducendo il funzionamento di una macchina in una formula valida esattamente quando la macchina compie una certa azione.

## Il significato della tesi {#tesi}

La definizione di Turing e quella di Church, benché formulate in termini molto diversi, individuano la stessa classe di funzioni, come Turing dimostrò in appendice al proprio lavoro; altrettanto accade con le funzioni ricorsive di Gödel e Kleene e con tutti i modelli proposti in seguito. Su tale convergenza si fonda la **tesi di Church–Turing**, secondo la quale le funzioni calcolabili con un procedimento effettivo sono quelle calcolabili da una macchina di Turing. La tesi non è un teorema, perché uno dei suoi termini è una nozione intuitiva, e la fiducia di cui gode deriva dall’assenza di controesempi in circa novant’anni.

Il confine fra problemi decidibili e indecidibili rimane lo stesso anche per il calcolo quantistico, poiché un circuito su $n$ qubit si può simulare con una macchina di Turing, conservando i $2^n$ numeri complessi che ne descrivono lo stato e aggiornandoli porta dopo porta con la precisione desiderata; ciò che è indecidibile per la seconda lo rimane per il primo. La differenza riguarda il costo della simulazione, e per discuterla occorrono gli strumenti che verranno introdotti nelle prossime lezioni.

## Esercizio: Il predecessore {#predecessore}

Si costruisca il circuito che sostituisce ogni numero di tre cifre con il precedente, e 000 con 111. La verifica controlla l’effetto su tutti gli ingressi.

```inizio
qubit[3] q;
// Il predecessore del numero contenuto in q.

```
```soluzione confronta=trasformazione
qubit[3] q;
// La cifra delle unità cambia sempre.
x q[0];
// Se ora vale 1, il numero terminava per 0: occorre un prestito dalla cifra di peso 2.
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
Il predecessore annulla l’effetto del successore, e ogni porta del programma precedente è l’inversa di sé stessa.
```
```suggerimento
Per invertire una successione di operazioni si eseguono le inverse nell’ordine opposto.
```
