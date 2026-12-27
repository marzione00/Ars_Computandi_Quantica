---
titolo: Oracoli, interrogazioni e complessità
obiettivo: Precisare che cosa si misura quando si confrontano procedimenti classici e quantistici.
simbolo: oracolo
fonti: A. M. Turing, On Computable Numbers, 1936 | A. M. Turing, Systems of Logic Based on Ordinals, 1939 | T. Baker, J. Gill, R. Solovay, Relativizations of the P =? NP Question, 1975 | D. Deutsch, Quantum Theory, the Church–Turing Principle and the Universal Quantum Computer, 1985 | E. Bernstein, U. Vazirani, Quantum Complexity Theory, 1997 | R. P. Feynman, Simulating Physics with Computers, 1982 | Mermin, §2.1
---
I due algoritmi di questo modulo risolvono problemi costruiti appositamente per confrontare le capacità di un calcolatore quantistico con quelle di un calcolatore classico, sicché il loro interesse dipende interamente dal significato che si attribuisce a tale confronto. Occorre dunque stabilire, prima di esaminarli, quale risorsa si misuri, in quale modello di calcolo la si misuri e quale conclusione generale sia lecito trarre dal risultato. Le tre questioni appartengono all’informatica teorica classica, che le ha formulate alcuni decenni prima della nascita del calcolo quantistico, e a esse è dedicata la presente lezione.

## Dalla calcolabilità al costo del calcolo {#calcolabilita}

Nel 1936 Alan Turing, affrontando il problema della decisione posto da David Hilbert e Wilhelm Ackermann, diede una definizione matematica della nozione di procedimento meccanico: una macchina dotata di un numero finito di stati, che legge e scrive simboli su un nastro illimitato secondo una tabella di istruzioni. La definizione permise di dimostrare che alcuni problemi, pur formulati con precisione, sono privi di una soluzione algoritmica; poiché essa si rivelò inoltre equivalente a quella che Alonzo Church aveva proposto nello stesso anno per una via del tutto diversa, si consolidò la convinzione, oggi nota come **tesi di Church–Turing**, che ogni funzione calcolabile mediante un procedimento effettivo sia calcolabile da una macchina di Turing.

La tesi delimita ciò che può essere calcolato e nulla afferma sulle risorse necessarie a calcolarlo. Queste divennero oggetto di una teoria autonoma negli anni Sessanta, quando Juris Hartmanis e Richard Stearns proposero di classificare i problemi secondo il tempo di calcolo, espresso in funzione della lunghezza $n$ dell’ingresso, mentre Alan Cobham e Jack Edmonds indicarono nella crescita polinomiale di tale tempo il criterio matematico dell’efficienza. I problemi di decisione, quelli cioè la cui risposta è un solo bit, vengono da allora raccolti in **classi di complessità**, delle quali interessano qui le seguenti.

| Classe | Problemi di decisione che ammettono un procedimento |
|---|---|
| P | deterministico, in tempo polinomiale |
| BPP | probabilistico, in tempo polinomiale, con probabilità di errore non superiore a 1/3 per ogni ingresso |
| BQP | quantistico, in tempo polinomiale, con la medesima tolleranza |
| PSPACE | deterministico, con memoria polinomiale e senza limiti di tempo |

Il valore 1/3 è convenzionale, poiché la ripetizione del calcolo, seguita da una decisione a maggioranza, riduce la probabilità di errore in misura esponenziale rispetto al numero delle ripetizioni. Fra le classi elencate sussistono le inclusioni

$$\mathrm{P} \subseteq \mathrm{BPP} \subseteq \mathrm{BQP} \subseteq \mathrm{PSPACE}.$$

```figura nome=quantistiche
Le classi di problemi risolubili con i tre modelli di calcolo, disposte secondo le inclusioni dimostrate. Le differenze di ampiezza rappresentano congetture.
```

La prima è immediata, perché un procedimento deterministico è un caso particolare di procedimento probabilistico, nel quale non viene compiuta alcuna scelta casuale. La seconda segue dalla possibilità di rendere reversibile ogni calcolo classico con un aumento contenuto delle risorse, dimostrata nel modulo 3, e dal fatto che la misura dello stato $H\ket{0}$ fornisce un bit casuale. La terza si ottiene osservando che la probabilità di un esito si ricava da una somma estesa a tutti i cammini di calcolo, i cui addendi, benché in numero esponenziale, possono essere calcolati e accumulati uno alla volta riutilizzando la stessa memoria.

Di nessuna delle inclusioni (1) si sa dimostrare che sia propria, e la difficoltà si estende al confronto fra i due modelli di calcolo: poiché BPP e BQP sono comprese fra P e PSPACE, la dimostrazione che un calcolatore quantistico è più potente di uno classico implicherebbe che P è diversa da PSPACE, e risolverebbe quindi una questione che la teoria classica lascia aperta da oltre mezzo secolo.

## L’ingresso della fisica nella teoria {#fisica}

Accanto alla tesi di Church–Turing si è affermata una sua versione quantitativa, secondo la quale ogni modello di calcolo fisicamente realizzabile può essere simulato da una macchina di Turing probabilistica con un aumento soltanto polinomiale del tempo. Mentre la tesi originaria riguarda i procedimenti, questa seconda formulazione contiene un’affermazione sul mondo fisico, e può pertanto essere messa alla prova da una teoria fisica.

La difficoltà fu indicata da Richard Feynman, il quale osservò, in una relazione tenuta nel 1981 e pubblicata l’anno seguente, che la simulazione classica di un sistema quantistico composto da molte parti sembra richiedere risorse che crescono esponenzialmente con il loro numero, e ne trasse il suggerimento di affidare la simulazione a un dispositivo che obbedisse esso stesso alle leggi quantistiche. Nel 1985 David Deutsch definì una macchina di Turing quantistica, ne esibì una universale e propose di leggere la tesi di Church–Turing come un principio fisico. Il lavoro che Ethan Bernstein e Umesh Vazirani presentarono nel 1993, e che verrà esaminato nella prossima lezione, sottopose infine il modello di Deutsch ai metodi della teoria della complessità, definendo la classe BQP e dimostrandone le prime relazioni con le classi tradizionali.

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
L’oracolo interrogato con un ingresso alla volta, poi con una sovrapposizione, infine letto.
```

Dopo l’oracolo lo stato contiene i quattro valori di $f$, ma la misura ne restituisce uno soltanto, relativo a un ingresso estratto a sorte, e un procedimento classico otterrebbe la medesima informazione scegliendo $x$ a caso prima di interrogare la funzione. Il cosiddetto parallelismo quantistico è quindi, preso isolatamente, privo di utilità, e il vantaggio dei procedimenti che seguono deriva dalle operazioni eseguite fra l’oracolo e la misura, le quali fanno interferire i termini della sovrapposizione in modo che l’esito dipenda da una proprietà globale della funzione.

## Che cosa dimostra un oracolo {#relativizzazione}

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
