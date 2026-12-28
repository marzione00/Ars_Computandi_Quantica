---
titolo: Oracoli, interrogazioni e complessità
obiettivo: Definire il costo di un algoritmo nel modello a interrogazioni e precisare la portata del confronto fra algoritmi classici e quantistici.
simbolo: oracolo
fonti: A. M. Turing, On Computable Numbers, 1936 | A. M. Turing, Systems of Logic Based on Ordinals, 1939 | T. Baker, J. Gill, R. Solovay, Relativizations of the P =? NP Question, 1975 | D. Deutsch, Quantum Theory, the Church–Turing Principle and the Universal Quantum Computer, 1985 | E. Bernstein, U. Vazirani, Quantum Complexity Theory, 1997 | R. P. Feynman, Simulating Physics with Computers, 1982 | Mermin, §2.1
---
Nel confronto fra due algoritmi si possono contare le operazioni elementari oppure, quando i dati sono accessibili attraverso una funzione, le interrogazioni necessarie a ricavarne una proprietà. La distinzione è essenziale per interpretare i risultati di Bernstein e Vazirani e di Simon. Un limite sul numero di interrogazioni riguarda l’accesso alla funzione e, da solo, non determina il costo complessivo del calcolo.

## Dalla calcolabilità al costo del calcolo {#calcolabilita}

La **tesi di Church–Turing**, introdotta nel modulo 0, identifica le funzioni calcolabili per mezzo di un procedimento effettivo con quelle calcolabili dalla macchina che Alan Turing definì nel 1936. Il problema dell’arresto offre un esempio dei limiti che questa caratterizzazione impone all’esistenza di una soluzione algoritmica.

Per i problemi che ammettono una soluzione algoritmica resta da determinare il costo del procedimento. La teoria della complessità studia, fra le altre risorse, il tempo di esecuzione in funzione della lunghezza $n$ dell’ingresso e assume la crescita al più polinomiale di tale tempo come criterio di efficienza. La tabella riassume le **classi di complessità** rilevanti per i problemi di decisione, nei quali la risposta è espressa da un solo bit.

| Classe | Problemi di decisione che ammettono un procedimento |
|---|---|
| P | deterministico, in tempo polinomiale |
| BPP | probabilistico, in tempo polinomiale, con probabilità di errore non superiore a 1/3 per ogni ingresso |
| BQP | quantistico, in tempo polinomiale, con la medesima tolleranza |
| PSPACE | deterministico, con memoria polinomiale e senza limiti di tempo |

Il valore 1/3 è convenzionale, poiché la ripetizione del calcolo, seguita da una decisione a maggioranza, riduce la probabilità di errore in misura esponenziale rispetto al numero delle ripetizioni. Fra le classi elencate sussistono le inclusioni

$$\mathrm{P} \subseteq \mathrm{BPP} \subseteq \mathrm{BQP} \subseteq \mathrm{PSPACE}.$$

```figura nome=quantistiche
La disposizione delle classi riflette le inclusioni dimostrate fra i tre modelli di calcolo, mentre le differenze di estensione delle regioni rappresentano separazioni congetturali.
```

Ogni procedimento deterministico è un caso particolare di procedimento probabilistico, da cui segue la prima inclusione. Per la seconda bastano la costruzione reversibile del modulo 3, che simula il calcolo classico con un aumento polinomiale delle risorse, e la possibilità di generare un bit casuale misurando lo stato $H\ket{0}$. La terza inclusione riguarda lo spazio di memoria necessario per calcolare la probabilità di un esito. Benché i cammini di calcolo possano essere in numero esponenziale, se ne possono accumulare i contributi uno alla volta riutilizzando la stessa memoria.

Per nessuna delle inclusioni nella (1) è stata dimostrata la disuguaglianza fra le due classi. Poiché BPP e BQP sono entrambe comprese fra P e PSPACE, una dimostrazione che separasse BPP da BQP implicherebbe anche la separazione fra P e PSPACE, uno dei problemi aperti della teoria classica della complessità.

## I vincoli fisici dei modelli di calcolo {#fisica}

La versione quantitativa della tesi di Church–Turing afferma che una macchina di Turing probabilistica può simulare ogni modello di calcolo fisicamente realizzabile con un aumento al più polinomiale del tempo di esecuzione. Il riferimento alla realizzabilità del modello rende la validità della tesi dipendente dalle leggi fisiche che governano il dispositivo.

In una relazione del 1981, pubblicata l’anno successivo, Richard Feynman osservò che le risorse necessarie alla simulazione classica di un sistema quantistico sembravano crescere esponenzialmente con il numero dei suoi componenti. Propose quindi di affidare la simulazione a un dispositivo che obbedisse alle stesse leggi del sistema studiato. Nel 1985 David Deutsch definì una macchina di Turing quantistica, ne costruì un modello universale e propose di interpretare la tesi di Church–Turing come un principio fisico. Nel 1993 Ethan Bernstein e Umesh Vazirani applicarono al modello di Deutsch i metodi della teoria della complessità, definendo la classe BQP e dimostrandone le prime relazioni con le classi di complessità già note.

## Il modello a interrogazioni {#interrogazioni}

Poiché una separazione assoluta delle classi è fuori dalla portata dei metodi conosciuti, il confronto viene condotto in un modello più semplice, nel quale si conta soltanto il numero delle volte in cui un procedimento consulta una funzione assegnata. L’idea risale ancora a Turing, che nella tesi di dottorato pubblicata nel 1939 considerò macchine autorizzate a rivolgersi a un **oracolo**, ossia a un dispositivo capace di rispondere in un solo passo alle domande di un certo tipo, e del quale non si chiede di spiegare il funzionamento.

Sia dunque $f$ una funzione che associa a ogni stringa di $n$ bit una stringa di $m$ bit, e si supponga di sapere soltanto che essa appartiene a una famiglia determinata. Un procedimento classico sceglie un ingresso $x_1$, ne ottiene il valore $f(x_1)$, sceglie in base a questo un secondo ingresso, e così di seguito. La **complessità in interrogazioni** di un problema è il minimo numero di consultazioni che permette di risolverlo per ogni funzione della famiglia, con certezza oppure con una probabilità di errore prefissata.

Nel caso quantistico l’oracolo deve essere una trasformazione unitaria, e la scelta usuale è

$$U_f \ket{x}\ket{t} = \ket{x}\ket{t \oplus f(x)},$$

dove il primo registro contiene l’ingresso e il secondo, detto bersaglio, riceve il valore della funzione mediante uno XOR bit a bit. L’operatore è invertibile qualunque sia $f$, giacché applicandolo due volte si ottiene $t \oplus f(x) \oplus f(x) = t$; esso si riduce all’interrogazione classica quando il registro d’ingresso si trova in uno stato di base e il bersaglio in $\ket{0}$. Il confronto fra i due modelli è inoltre equo, perché da un circuito classico che calcoli $f$ si ricava, con la costruzione del modulo 3, un circuito per $U_f$ di dimensione paragonabile.

La linearità consente di applicare la (2) a una sovrapposizione di tutti gli ingressi. Il programma seguente interroga in questo modo, una volta sola, la funzione $f(x) = x_1 \wedge x_0$.

```esempio vista=amplitudes
// Interroga la funzione AND su tutti gli ingressi e legge entrambi i registri.

// Il registro dell’ingresso contiene due qubit.
qubit[2] a;
// Il bersaglio riceve il valore della funzione.
qubit b;
// Tre bit conservano l’ingresso letto e il valore corrispondente.
bit[3] c;
// Prepara la sovrapposizione dei quattro ingressi.
h a;
// Applica l’oracolo una sola volta.
ccx a[1], a[0], b;
// Legge la prima cifra dell’ingresso.
c[2] = measure a[1];
// Legge la seconda cifra dell’ingresso.
c[1] = measure a[0];
// Legge il valore della funzione per quell’ingresso.
c[0] = measure b;
```
```uscita
000 1/4
010 1/4
100 1/4
111 1/4
```

```figura nome=oracolo
Il confronto fra interrogazioni su singoli ingressi e su una loro sovrapposizione comprende la misura finale del registro.
```

Dopo l’oracolo lo stato contiene i quattro valori di $f$, ma la misura ne restituisce uno soltanto, relativo a un ingresso estratto a sorte, e un procedimento classico otterrebbe la medesima informazione scegliendo $x$ a caso prima di interrogare la funzione. Il cosiddetto parallelismo quantistico è quindi, preso isolatamente, privo di utilità, e il vantaggio dei procedimenti che seguono deriva dalle operazioni eseguite fra l’oracolo e la misura, le quali fanno interferire i termini della sovrapposizione in modo che l’esito dipenda da una proprietà globale della funzione.

## La portata dei risultati relativi a un oracolo {#relativizzazione}

Le conclusioni che si possono trarre dagli oracoli sono limitate, come la teoria classica ha chiarito con esattezza. Nel 1975 Theodore Baker, John Gill e Robert Solovay costruirono due oracoli $A$ e $B$ tali che

$$\mathrm{P}^A = \mathrm{NP}^A, \quad \mathrm{P}^B \neq \mathrm{NP}^B,$$

dove l’esponente indica che ogni macchina della classe può consultare l’oracolo e NP è la classe dei problemi le cui soluzioni si verificano in tempo polinomiale. Il teorema mostra che la relazione fra due classi può cambiare con l’oracolo, e che un ragionamento valido in presenza di qualunque oracolo è insufficiente a decidere se P e NP coincidano.

La medesima cautela si applica ai risultati di questo modulo. L’algoritmo di Simon dimostra che esiste un oracolo rispetto al quale BQP contiene problemi estranei a BPP, e quindi che nessuna simulazione classica efficiente dei calcolatori quantistici può trattare le funzioni consultate come scatole chiuse. Rimane possibile, in linea di principio, una simulazione che sfrutti la struttura interna dei circuiti, e l’esempio di Bernstein e Vazirani mostrerà che in alcuni casi essa esiste davvero.

Entro questi limiti il modello conserva un duplice interesse. Esso permette in primo luogo di stabilire limiti inferiori incondizionati, poiché il numero delle interrogazioni necessarie si dimostra con argomenti combinatori elementari; indica in secondo luogo quali strutture un calcolatore quantistico sappia riconoscere, e la periodicità, individuata in questo modo, condusse Peter Shor dall’algoritmo di Simon alla fattorizzazione degli interi, che sarà l’argomento del modulo 5.

## Esercizio: Un oracolo per la disgiunzione {#disgiunzione}

Si costruisca l’operatore $U_f$ definito dalla (2) per la funzione $f(x) = x_1 \vee x_0$, che vale 1 quando almeno una delle due cifre dell’ingresso vale 1. Il registro `a` deve risultare invariato alla fine del circuito, e la verifica controlla l’effetto su tutti gli stati di base e sulle loro sovrapposizioni.

```inizio
qubit[2] a;
qubit b;
// L’oracolo.

```
```soluzione confronta=trasformazione
qubit[2] a;
qubit b;
// Per le leggi di De Morgan la disgiunzione è la negazione dell’AND delle negazioni: si negano gli ingressi.
x a;
// Si calcola l’AND delle cifre negate.
ccx a[1], a[0], b;
// Si ripristinano gli ingressi.
x a;
// Si nega il risultato.
x b;
```
```sbagliata
qubit[2] a;
qubit b;
cx a[1], b;
cx a[0], b;
```
```sbagliata
qubit[2] a;
qubit b;
x a;
ccx a[1], a[0], b;
x b;
```
```suggerimento
Per una delle leggi di De Morgan, $x_1 \vee x_0$ è la negazione della congiunzione fra le negazioni di $x_1$ e di $x_0$.
```
```suggerimento
Gli ingressi negati prima della `ccx` devono essere negati una seconda volta, affinché il registro `a` torni al valore iniziale.
```
