---
titolo: Matrici e onde
obiettivo: Confrontare le due formulazioni del 1925 e del 1926, la loro equivalenza e le concezioni della teoria fisica che esse esprimono.
simbolo: matrice
fonti: W. Heisenberg, Über quantentheoretische Umdeutung kinematischer und mechanischer Beziehungen, 1925 | M. Born, P. Jordan, Zur Quantenmechanik, 1925 | P. A. M. Dirac, The Fundamental Equations of Quantum Mechanics, 1925 | W. Pauli, Über das Wasserstoffspektrum vom Standpunkt der neuen Quantenmechanik, 1926 | E. Schrödinger, Quantisierung als Eigenwertproblem, 1926 | E. Schrödinger, Über das Verhältnis der Heisenberg-Born-Jordanschen Quantenmechanik zu der meinen, 1926 | M. Born, Zur Quantenmechanik der Stoßvorgänge, 1926 | J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | W. Heisenberg, Der Teil und das Ganze, 1969 | F. A. Muller, The Equivalence Myth of Quantum Mechanics, 1997 | D. Gottesman, The Heisenberg Representation of Quantum Computers, 1998 | S. Perovic, Why Were Matrix Mechanics and Wave Mechanics Considered Equivalent?, 2008
---
Nell’arco di sei mesi, fra l’estate del 1925 e il gennaio del 1926, la vecchia teoria dei quanti fu sostituita da due teorie diverse. La prima operava con tabelle di numeri, senza fornire alcuna rappresentazione visiva del moto; la seconda descriveva onde governate da un’equazione differenziale. Entrambe fornivano lo spettro dell’idrogeno, e nella primavera successiva ne fu affermata l’equivalenza. La lezione esamina la loro origine, il significato dell’equivalenza e il disaccordo sullo scopo di una teoria fisica che essa lasciò irrisolto.

## La reinterpretazione di Heisenberg {#heisenberg}

Il titolo dell’articolo che Werner Heisenberg completò nel luglio del 1925 annuncia una reinterpretazione, *Umdeutung*, delle relazioni cinematiche e meccaniche. L’autore, ventitreenne, vi dichiara di voler fondare la meccanica quantistica soltanto su relazioni fra grandezze osservabili in linea di principio. Le orbite degli elettroni non erano mai state osservate; lo erano invece le frequenze e le intensità della luce emessa. Heisenberg conservò le equazioni del moto e cambiò il significato dei simboli che vi compaiono.

In meccanica classica la posizione di un elettrone su un’orbita periodica è una somma di oscillazioni, ciascuna con frequenza multipla di quella dell’orbita. Nella teoria di Bohr ogni frequenza $\nu(n, m)$ è associata a due stati, e Heisenberg sostituì alla posizione l’insieme di tutte le ampiezze $q(n, m)$, una per ogni coppia. Occorreva allora stabilire che cosa fosse il quadrato della posizione. Le frequenze osservate obbediscono alla regola di combinazione, enunciata da Walther Ritz nel 1908,

$$\nu(n, m) = \nu(n, k) + \nu(k, m),$$

e affinché il prodotto oscilli con le frequenze corrette esso deve avere la forma

$$(qp)(n, m) = \sum_k q(n, k)\, p(k, m).$$

La (2) comportava una conseguenza che Heisenberg annotò con disagio: il prodotto di due grandezze dipende dall’ordine. Max Born, al quale egli affidò il manoscritto, riconobbe dopo alcuni giorni la regola con cui si moltiplicano le matrici, appresa da studente e quasi sconosciuta ai fisici del tempo. Con Pascual Jordan, in un articolo completato in settembre, egli diede alla condizione quantistica la forma

$$qp - pq = \frac{ih}{2\pi}\, I,$$

dove $I$ è la matrice identità. Paul Dirac vi giunse per proprio conto a Cambridge, notando la somiglianza fra il primo membro e un’espressione della meccanica di Hamilton, la parentesi di Poisson: le due teorie possiedono la stessa struttura algebrica, e la (3) prescrive come passare dall’una all’altra.

```figura nome=ordine
Le tabelle di posizione e quantità di moto di un oscillatore, limitate ai primi livelli. L’altezza è l’elemento diagonale di qp − pq, in unità di ih/2π.
```

La figura illustra una proprietà della (3) che interessa da vicino il calcolo quantistico. La somma degli elementi diagonali di $AB$ è uguale a quella di $BA$ per ogni coppia di matrici finite, cosicché la differenza ha somma nulla, mentre quella dell’identità è positiva. Nessuna coppia di matrici finite soddisfa quindi la (3), e nessun insieme di qubit può contenere una posizione e una quantità di moto in senso proprio. Fra le matrici di un qubit la dipendenza dall’ordine assume la forma $XZ = -ZX$. Il programma applica nell’ordine Z, X, Z e X quando un qubit di controllo vale 1: se le porte commutassero l’effetto complessivo sarebbe nullo, e il segno negativo si trasferisce invece al controllo, dove una porta H lo rende misurabile.

```esempio vista=interference
// Verifica con un solo esito che le porte X e Z non commutano.

// Il controllo raccoglierà il segno del prodotto.
qubit a;
// Il qubit su cui agiscono le due porte parte da uno stato qualsiasi, qui 0.
qubit q;
// Il bit conserva l’esito del controllo.
bit c;
// Pone il controllo in una sovrapposizione di 0 e 1.
h a;
// Applica Z al secondo qubit, se il controllo vale 1.
cz a, q;
// Applica X nelle stesse condizioni.
cx a, q;
// Applica di nuovo Z.
cz a, q;
// Applica di nuovo X: il prodotto delle quattro porte è l’identità cambiata di segno.
cx a, q;
// Trasforma il segno in un valore leggibile.
h a;
// Legge il controllo: l’esito è sempre 1.
c = measure a;
```
```uscita
1 1
```

Nel gennaio del 1926 Wolfgang Pauli ricavò dalla teoria delle matrici lo spettro dell’idrogeno, con un calcolo di grande difficoltà che offrì alla nuova meccanica la prima conferma importante.

## L’equazione di Schrödinger {#schroedinger}

Nello stesso mese Erwin Schrödinger pubblicò la prima di quattro comunicazioni sulla quantizzazione come problema agli autovalori. Egli aveva preso sul serio l’onda di de Broglie, e ne cercò l’equazione sviluppando l’analogia di Hamilton: come l’ottica dei raggi è un’approssimazione di quella delle onde, valida quando la lunghezza d’onda è piccola, così la meccanica ordinaria approssimerebbe una meccanica ondulatoria. L’equazione, nella forma dipendente dal tempo, è

$$\frac{ih}{2\pi}\,\frac{\partial \psi}{\partial t} = H\psi,$$

dove $H$ è l’operatore che si ottiene dall’energia di Hamilton. I livelli discreti risultano dalle condizioni al contorno, senza che occorra postularli: una particella chiusa fra due pareti distanti $L$ ammette soltanto le onde che si annullano agli estremi, e le energie corrispondenti sono

$$E_n = \frac{n^2 h^2}{8 m L^2}.$$

```figura nome=scatola
Le prime tre onde di una particella chiusa fra due pareti. L’energia è espressa in rapporto a quella della prima.
```

La teoria usava strumenti familiari a ogni fisico e sembrava restituire una descrizione continua nello spazio e nel tempo. Schrödinger propose inizialmente che $|\psi|^2$ rappresenti la densità della carica elettrica, distribuita come una nube. L’interpretazione si dimostrò insostenibile, sia perché un’onda libera si allarga con il tempo, mentre ogni elettrone viene rivelato in un punto, sia perché l’onda di due particelle è una sola funzione di sei coordinate, e per $n$ particelle di $3n$, che non si può scomporre in onde distinte nello spazio ordinario. Schrödinger ne era consapevole, e vide più tardi in questa proprietà il tratto caratteristico della teoria, al quale diede il nome di entanglement.

## La probabilità di Born {#born}

Nel giugno del 1926 Born applicò l’equazione di Schrödinger all’urto di una particella contro un atomo. L’onda diffusa si propaga in tutte le direzioni, e la particella viene trovata in una sola. Born scrisse che l’ampiezza determina la probabilità di ogni direzione, e in una nota aggiunta durante la correzione delle bozze precisò che la probabilità è proporzionale al quadrato. La regola che nel modulo 1 converte le ampiezze in probabilità fu dunque enunciata per la prima volta in una nota a piè di pagina.

Born ne indicò subito le conseguenze. La teoria permette di calcolare quanto sia probabile un effetto dopo l’urto, ma non determina quale sarà lo stato nel singolo caso, ed egli si dichiarò perciò incline ad abbandonare il determinismo nel mondo degli atomi, precisando che si trattava di una questione filosofica, per la quale i soli argomenti fisici non sono decisivi. La posizione della probabilità differisce così da quella esaminata nella terza lezione: essa si calcola da una grandezza, l’ampiezza, che segue una legge deterministica e che ammette interferenza, e nessuna variabile sconosciuta viene indicata come sua origine.

## Che cosa significa equivalenza {#equivalenza}

Nel marzo del 1926 Schrödinger presentò una dimostrazione del rapporto fra le due teorie. Data una famiglia completa di onde $\psi_n$, a ogni operatore corrisponde una matrice, i cui elementi si calcolano mediante integrali, e il prodotto degli operatori diventa il prodotto delle matrici. Carl Eckart e Pauli raggiunsero conclusioni simili. I manuali affermano di solito che da quel momento le due formulazioni furono riconosciute come la stessa teoria.

Il filosofo della fisica Fred Muller ha sostenuto nel 1997 che si tratta di un mito. Nel 1926 la costruzione inversa, dalle matrici alle onde, rimaneva incompleta; le due teorie differivano inoltre nel contenuto, poiché la meccanica delle matrici descriveva atomi in stati stazionari e mancava di uno stato che evolve nel tempo. L’equivalenza divenne un teorema quando entrambe furono modificate e inserite nello spazio di Hilbert, opera che John von Neumann completò nel 1932. Slobodan Perovic ha risposto che la dimostrazione di Schrödinger va giudicata in rapporto allo scopo per cui fu scritta, vale a dire mostrare l’accordo delle due teorie con gli stati stazionari del modello di Bohr, e che entro questi limiti essa era riuscita.

La controversia dipende dal significato che si attribuisce all’equivalenza, poiché si possono chiamare equivalenti due teorie che forniscono le stesse previsioni, oppure richiedere una corrispondenza fra le loro strutture matematiche, oppure esigere che descrivano la stessa realtà. Le due meccaniche soddisfecero i tre requisiti in momenti diversi, e per il terzo la discussione è ancora aperta.

## Che cosa deve fare una teoria {#visualizzazione}

I fondatori furono divisi da un disaccordo sullo scopo della fisica più che sui risultati. Schrödinger riteneva che comprendere un fenomeno significasse rappresentarlo nello spazio e nel tempo, e scrisse di essere stato respinto dall’algebra trascendente dei rivali e dalla mancanza di intuitività, *Anschaulichkeit*. Heisenberg, a sua volta, scrisse a Pauli del proprio disgusto per la parte fisica della teoria delle onde. Per il primo la discontinuità dei salti era un difetto da eliminare, per il secondo un fatto da accettare.

Il criterio di osservabilità, con cui Heisenberg aveva giustificato il proprio procedimento, fu messo alla prova in una conversazione con Einstein. L’incontro avvenne a Berlino nella primavera del 1926, e ne possediamo soltanto il resoconto che Heisenberg pubblicò nel 1969. Heisenberg invocava l’esempio della relatività, costruita eliminando il tempo assoluto perché inosservabile; Einstein avrebbe risposto che è la teoria a decidere che cosa si possa osservare. La traccia di un elettrone in una camera a nebbia, per esempio, è una successione di gocce, e per considerarla una traiettoria occorre già una teoria. L’argomento coglie un punto debole del criterio, dal momento che la nozione di grandezza osservabile dipende dalle leggi che si ammettono. Gli storici concordano nel ritenere che il principio ebbe una funzione di guida e di giustificazione, e che da solo non avrebbe condotto alla nuova meccanica.

Lo stesso Heisenberg ricordò di avere ripensato a quella frase all’inizio del 1927, quando si chiese che cosa la teoria permettesse di osservare della posizione e della velocità di un elettrone. La risposta è l’argomento della lezione seguente.

## Il corrispettivo classico {#classico}

Dieci anni più tardi una pluralità analoga di formulazioni si presentò nell’informatica teorica. Nel 1936 la nozione di funzione calcolabile ricevette, da Alonzo Church, da Turing e da Emil Post, definizioni di aspetto molto diverso, delle quali fu dimostrata l’equivalenza. Church operava su espressioni simboliche che si riscrivono, Turing su una macchina che percorre un nastro, e Kurt Gödel, insoddisfatto delle definizioni precedenti, si dichiarò persuaso da quella di Turing. L’equivalenza estensionale, l’identità delle funzioni calcolate, conviveva con una differenza di forza esplicativa, come era accaduto fra matrici e onde.

Nel calcolo quantistico la scelta della descrizione influisce sul costo della simulazione. Nella rappresentazione di Schrödinger un circuito trasforma lo stato, e per simularlo si aggiornano $2^n$ ampiezze, mentre in quella di Heisenberg lo stato rimane fisso e si trasformano gli osservabili. Daniel Gottesman ed Emanuel Knill mostrarono nel 1998 che, per i circuiti composti di porte H, S e CNOT con misure nella base computazionale, è sufficiente seguire $n$ prodotti di matrici di Pauli, ciascuno descritto da $2n + 1$ bit, e la simulazione richiede un tempo polinomiale. Le due rappresentazioni prevedono gli stessi esiti per ogni circuito, e hanno costi enormemente diversi per alcuni. L’entanglement prodotto da quei circuiti può essere massimo, e la loro simulabilità dimostra che esso, da solo, non garantisce un vantaggio di calcolo.

## Domanda: Soltanto grandezze osservabili {#osservabili}

Si valuti il principio secondo cui una teoria deve contenere soltanto grandezze osservabili, alla luce del fatto che l’ampiezza $\psi$ non è direttamente osservabile.

```risposta
Preso alla lettera, il principio escluderebbe la formulazione oggi più usata. L’ampiezza si ricostruisce da misure ripetute su copie preparate allo stesso modo, a meno di un fattore di fase comune, mentre da un singolo sistema nessuna misura permette di ricavarla. Anche gli elementi $q(n, m)$ di Heisenberg sono osservabili soltanto attraverso il loro modulo quadrato.

Una versione più debole è difendibile: una teoria non dovrebbe contenere differenze che non corrispondano ad alcuna differenza osservabile, almeno in linea di principio. In questa forma il criterio raccomanda di considerare identici due stati che differiscano per una fase globale, e di diffidare del tempo assoluto.

L’argomento attribuito a Einstein aggiunge che l’elenco delle grandezze osservabili si modifica con la teoria. Il principio è quindi applicabile come criterio di revisione, quando una teoria esiste già, ma non fornisce una regola per costruirne una.
```

## Domanda: Due teorie o una {#due_o_una}

Un manuale afferma che nel 1926 Schrödinger dimostrò l’identità delle due meccaniche. Si riscriva l’affermazione in modo storicamente difendibile.

```risposta
Una formulazione accettabile potrebbe essere la seguente. Nel marzo del 1926 Schrödinger mostrò come associare a ogni operatore della propria teoria una matrice che soddisfa le regole di Heisenberg, Born e Jordan, e ne concluse che i due metodi forniscono gli stessi stati stazionari. Una teoria unica, della quale matrici e onde sono due rappresentazioni, fu costruita negli anni seguenti da Dirac, da Jordan e soprattutto da von Neumann, che nel 1932 ne diede la formulazione matematica completa.

La versione corretta è più lunga, e aggiunge un’informazione assente nell’altra, vale a dire che per dimostrare l’equivalenza fu necessario modificare le teorie di partenza, sicché l’identità fra le due è il risultato di una costruzione successiva.
```

## Domanda: Formalismi e comprensione {#comprensione}

Schrödinger sosteneva che una teoria priva di immagini nello spazio e nel tempo non fa comprendere i fenomeni. Si discuta l’affermazione con riferimento allo stato di $n$ qubit.

```risposta
Lo stato di un qubit ammette un’immagine, la sfera di Bloch. Per $n$ qubit entangled nessuna collezione di sfere è sufficiente, e lo stato appartiene a uno spazio di $2^n$ dimensioni che nessuno raffigura. Se la visualizzazione fosse necessaria, la comprensione si arresterebbe a un qubit.

La pratica degli algoritmi mostra che si può comprendere in un altro senso, quello di saper prevedere il comportamento di un sistema in modo qualitativo prima di eseguire il calcolo. Chi conosce l’algoritmo di Grover sa che un numero eccessivo di iterazioni riduce la probabilità di successo, e lo deduce da una figura nel piano che rappresenta una parte dello spazio.

L’affermazione di Schrödinger esprime quindi un’esigenza legittima, legata allo strumento con cui era soddisfatta nella fisica classica. Le immagini parziali conservano un’utilità, purché si dichiari che cosa omettono.
```
