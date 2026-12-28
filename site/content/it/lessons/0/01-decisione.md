---
titolo: Il calcolo come problema matematico
obiettivo: Definire la nozione di procedimento effettivo e dimostrare l’indecidibilità del problema dell’arresto.
simbolo: nastro
fonti: D. Hilbert, W. Ackermann, Grundzüge der theoretischen Logik, 1928 | K. Gödel, Über formal unentscheidbare Sätze, 1931 | J. B. Rosser, Extensions of Some Theorems of Gödel and Church, 1936 | A. Church, An Unsolvable Problem of Elementary Number Theory, 1936 | A. Church, A Note on the Entscheidungsproblem, 1936 | A. M. Turing, On Computable Numbers, 1936
---
Per stabilire che un problema ammette una soluzione algoritmica basta esibire un procedimento e dimostrarne la correttezza. La dimostrazione di impossibilità richiede invece una definizione di algoritmo tanto generale da comprendere ogni procedimento effettivo. La necessità di una simile definizione emerse con particolare chiarezza nella logica matematica, che aveva dato forma rigorosa al progetto, già concepito da Gottfried Wilhelm Leibniz nel Seicento, di tradurre il ragionamento in un calcolo simbolico.

## Il problema della decisione {#decisione}

La questione acquistò importanza con il programma di David Hilbert, che intendeva porre l’intera matematica su basi assiomatiche di cui fosse dimostrabile la coerenza. Nel trattato pubblicato nel 1928 con Wilhelm Ackermann egli indicò come problema principale della logica l’**Entscheidungsproblem**, il problema della decisione: trovare un procedimento che, data una formula della logica del primo ordine, stabilisca in un numero finito di passi se essa sia universalmente valida.

Nel 1931 Kurt Gödel dimostrò, sotto un’ipotesi di coerenza più forte di quella ordinaria, che in un sistema assiomatico sufficientemente espressivo e con assiomi riconoscibili per via effettiva esistono proposizioni che il sistema non può né dimostrare né confutare. Nel 1936 Barkley Rosser estese il risultato al caso della sola coerenza. L’incompletezza lasciava aperto il problema della decisione, poiché in linea di principio un algoritmo avrebbe potuto riconoscere le formule universalmente valide per una via diversa dalla dimostrazione interna al sistema.

## La macchina di Turing {#macchina}

Nel 1936 Alonzo Church e Alan Turing giunsero indipendentemente a una soluzione negativa del problema. Church propose di identificare le funzioni effettivamente calcolabili con quelle definibili nel suo $\lambda$-calcolo, e dimostrò che il problema della decisione è privo di soluzione, dapprima per i sistemi che contengono una parte dell’aritmetica e poi, in una breve nota dello stesso anno, per la logica considerata da Hilbert. Alan Turing, non ancora ventiquattrenne, pervenne alla stessa conclusione partendo dall’analisi di ciò che fa una persona quando esegue un calcolo con carta e matita: osserva un numero limitato di simboli, ne modifica qualcuno, sposta l’attenzione poco lontano e passa da una disposizione mentale a un’altra, scelta fra un numero finito di possibilità.

La macchina che ne risulta è composta da un nastro illimitato diviso in celle, da una testina che ne legge una alla volta e da una tabella. Formalmente essa è descritta da una funzione

$$\delta : Q \times \Gamma \to \Gamma \times \{\leftarrow, \cdot, \rightarrow\} \times Q,$$

dove $Q$ è l’insieme finito degli stati e $\Gamma$ quello dei simboli, la quale assegna a ogni coppia formata dallo stato e dal simbolo letto il simbolo da scrivere, il movimento della testina e il nuovo stato.

```figura nome=macchina
Per calcolare il successore di un numero binario, la macchina ne percorre le cifre nello stato A, propaga il riporto verso sinistra nello stato B e si arresta nello stato F.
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

## L’indecidibilità del problema dell’arresto {#arresto}

Dalla possibilità di trattare una macchina come un dato discende anche l’esistenza di problemi insolubili. L’esempio che si è imposto come canonico, e che nella forma attuale è posteriore all’articolo di Turing, è il **problema dell’arresto**: data una macchina $M$ e un ingresso $x$, stabilire se il calcolo di $M$ su $x$ abbia termine.

Si supponga che una macchina $H$ risolva il problema, e si costruisca una macchina $D$ che, ricevuta la descrizione $\langle M \rangle$, consulta $H$ sul comportamento di $M$ quando riceve la propria descrizione e fa l’opposto di quanto le viene risposto:

$$D(\langle M \rangle) \;\text{termina} \quad \Leftrightarrow \quad M(\langle M \rangle) \;\text{non termina}.$$

Ponendo $M = D$ si ottiene che $D$, applicata alla propria descrizione, termina se e soltanto se non termina. La contraddizione mostra che $H$ non può esistere. La struttura dell’argomento è quella del procedimento diagonale con il quale Georg Cantor aveva provato, nel 1891, che le successioni infinite di due simboli non si possono elencare, ritrovando per altra via il risultato sui numeri reali da lui ottenuto nel 1874: si costruisce un oggetto che differisce da ciascun elemento della lista almeno nella posizione che gli corrisponde.

```figura nome=diagonale
La riga di D differisce da ogni riga della tabella almeno nella posizione corrispondente alla diagonale, della quale si sono invertiti i valori.
```

Dall’indecidibilità dell’arresto se ne ricavano molte altre per **riduzione**, mostrando cioè che un procedimento per il nuovo problema ne fornirebbe uno per quello già riconosciuto insolubile. Turing applicò il metodo al problema della decisione, traducendo il funzionamento di una macchina in una formula valida esattamente quando la macchina compie una certa azione.

## La tesi di Church–Turing {#tesi}

La definizione di Turing e quella di Church, benché formulate in termini molto diversi, individuano la stessa classe di funzioni, come Turing dimostrò in appendice al proprio lavoro; altrettanto accade con le funzioni ricorsive di Gödel e Kleene e con tutti i modelli proposti in seguito. Su tale convergenza si fonda la **tesi di Church–Turing**, secondo la quale le funzioni calcolabili con un procedimento effettivo sono quelle calcolabili da una macchina di Turing. La tesi non è un teorema, perché uno dei suoi termini è una nozione intuitiva, e la fiducia di cui gode deriva dall’assenza di controesempi in circa novant’anni.

Il confine fra problemi decidibili e indecidibili rimane lo stesso anche per il calcolo quantistico, poiché un circuito su $n$ qubit si può simulare con una macchina di Turing, conservando i $2^n$ numeri complessi che ne descrivono lo stato e aggiornandoli porta dopo porta con la precisione desiderata; ciò che è indecidibile per la seconda lo rimane per il primo. La differenza riguarda il costo della simulazione, e per discuterla occorrono gli strumenti che verranno introdotti nelle prossime lezioni.

## Esercizio: Il predecessore modulo 8 {#predecessore}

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
