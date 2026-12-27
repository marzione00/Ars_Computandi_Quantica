---
titolo: L’ambiente e la decoerenza
obiettivo: Calcolare la perdita di interferenza prodotta da un sistema che registra il cammino.
simbolo: ambiente
slide: 281
fonti: H. D. Zeh, On the Interpretation of Measurement in Quantum Theory, 1970 | W. H. Zurek, Environment-Induced Superselection Rules, 1982 | M. Brune e altri, Observing the Progressive Decoherence of the “Meter” in a Quantum Measurement, 1996 | Haroche, Raimond, §§2.5, 4.1, 7.5
---
Le leggi quantistiche si applicano a ogni sistema fisico, e l’esperienza quotidiana non offre tuttavia esempi di corpi in sovrapposizione. Per alcuni decenni la questione fu considerata prevalentemente filosofica, e affidata all’idea che la descrizione classica degli strumenti di misura fosse un presupposto della teoria. Nel 1970 Heinz-Dieter Zeh richiamò l’attenzione su un fatto trascurato: un sistema macroscopico non è mai isolato, e l’interazione con ciò che lo circonda ne modifica il comportamento osservabile. L’analisi quantitativa, sviluppata da Wojciech Zurek a partire dal 1981, prese il nome di teoria della **decoerenza**, e nel 1996 il gruppo di Serge Haroche ne osservò lo svolgimento graduale in un campo elettromagnetico composto da pochi fotoni.

Per il calcolo quantistico la decoerenza ha un’importanza pratica immediata, poiché costituisce la principale causa di errore dei dispositivi.

## Un ambiente di un solo qubit {#registro}

Si consideri l’interferometro della prima lezione e si aggiunga un secondo qubit, `e`, che rappresenta l’ambiente e viene invertito quando la particella segue il cammino 1. La porta CNOT, scritta `cx`, realizza questa registrazione, e trasforma lo stato nel modo seguente:

$$\frac{\ket{0} + \ket{1}}{\sqrt{2}}\ket{0} \mapsto \frac{\ket{0}\ket{0} + \ket{1}\ket{1}}{\sqrt{2}}.$$

Applicando la porta H alla particella, i contributi all’uscita 0 provenienti dai due cammini sono $\ket{0}\ket{0}/2$ e $\ket{0}\ket{1}/2$. Essi si riferiscono a stati differenti del sistema complessivo, le loro ampiezze restano separate, e le probabilità si sommano come nel caso classico: $1/4 + 1/4 = 1/2$.

```esempio vista=amplitudes
// Aggiunge a un interferometro un ambiente che registra il cammino.

// Il qubit rappresenta la particella.
qubit q;
// Il secondo qubit rappresenta l’ambiente.
qubit e;
// Il bit conserva l’uscita della particella.
bit c;
// Il primo divisore assegna la stessa ampiezza ai due cammini.
h q;
// L’ambiente registra il cammino: passa a 1 quando la particella segue il secondo.
cx q, e;
// Il secondo divisore ricongiunge i cammini.
h q;
// Le due uscite sono equiprobabili; senza la registrazione si avrebbe sempre 0.
c = measure q;
```
```uscita
0 1/2
1 1/2
```

L’interferenza scompare benché l’ambiente non venga mai letto: a eliminarla è sufficiente che l’informazione sul cammino esista in un altro sistema, qualunque uso se ne faccia.

## La sovrapposizione degli stati dell’ambiente {#traccia}

In generale la registrazione è parziale. Se l’ambiente passa nello stato $\ket{e_0}$ quando la particella segue il cammino 0 e in $\ket{e_1}$ quando segue il cammino 1, senza che i due stati siano necessariamente ortogonali, lo stato prima dell’ultima porta H è

$$\frac{\ket{0}\ket{e_0} + \ket{1}\ket{e_1}}{\sqrt{2}},$$

e all’uscita 0 corrisponde il vettore $(\ket{e_0} + \ket{e_1})/2$, il cui quadrato della norma dà

$$P(0) = \frac{1 + \mathrm{Re}\braket{e_0}{e_1}}{2}.$$

Il prodotto scalare $\braket{e_0}{e_1}$ vale 1 quando lo stato dell’ambiente è lo stesso per i due cammini e 0 quando permette di distinguerli con certezza. Il suo modulo è il **contrasto** delle frange, e misura la parte di interferenza che rimane osservabile. Nel programma seguente l’ambiente ruota di 90° sulla sfera di Bloch, e il contrasto si riduce a $\cos 45° \approx 0{,}707$.

```esempio vista=spheres
// L’ambiente registra il cammino in modo parziale.

// Il qubit rappresenta la particella.
qubit q;
// Il secondo qubit rappresenta l’ambiente.
qubit e;
// Il bit conserva l’uscita.
bit c;
// Il primo divisore assegna la stessa ampiezza ai due cammini.
h q;
// L’ambiente ruota di 90 gradi soltanto se la particella segue il cammino 1.
cry(pi/2) q, e;
// Il secondo divisore ricongiunge i cammini.
h q;
// La probabilità di 0 è quella della formula (3) con prodotto scalare 0,707.
c = measure q;
```
```uscita
0 0.853553
1 0.146447
```

Nella scheda **Sfere** la freccia della particella si accorcia dopo l’interazione. Un punto interno alla sfera rappresenta un qubit che, considerato separatamente, è privo di uno stato proprio della forma $\alpha\ket{0} + \beta\ket{1}$; lo stato è posseduto dalla coppia, e la scheda **Legami** ne misura l’entropia.

## Molte particelle {#molte}

Un ambiente reale comprende fotoni, vibrazioni del materiale e campi elettrici fluttuanti, e i loro effetti si compongono: se ciascuna di $N$ particelle registra il cammino in modo indipendente, i loro stati si moltiplicano e con essi i prodotti scalari:

$$v = \prod_{k=1}^{N} |\braket{e_0^{(k)}}{e_1^{(k)}}|.$$

Anche quando ogni fattore è vicino a 1 il prodotto decresce esponenzialmente. Se gli incontri avvengono con frequenza costante, il contrasto segue la legge $v(t) = e^{-t/T_2}$, dove $T_2$ è il tempo di coerenza introdotto nella lezione precedente.

```figura nome=ambiente
Un qubit che incontra una dopo l’altra otto particelle, ciascuna con sovrapposizione 0,75 fra i propri stati. La colonna rappresenta il contrasto residuo.
```

Dalla (4) si comprende perché le sovrapposizioni macroscopiche siano inosservabili: un granello di polvere è colpito in ogni istante da un numero enorme di molecole e di fotoni, e due sue posizioni distinte vengono registrate in un tempo brevissimo. Va precisato che la decoerenza rende inosservabile l’interferenza fra le alternative, e lascia aperta la questione di quale fra esse si presenti nel singolo caso, sulla quale le interpretazioni della teoria divergono.

## Il corrispettivo classico {#classico}

Il rumore classico inverte un bit con una certa probabilità, e agisce su uno degli stati di base. La decoerenza descritta in questa lezione lascia invariate le probabilità di 0 e di 1, e distrugge soltanto la loro relazione di fase: un qubit che l’abbia subita interamente si comporta come un bit casuale, e un calcolatore quantistico i cui qubit perdano la coerenza a ogni passo si riduce a una macchina probabilistica. La differenza fra i due modelli di calcolo, che nella teoria della complessità separa la classe BQP dalla classe BPP, dipende dunque, sul piano fisico, dalla conservazione della coerenza.

Il rumore classico e la decoerenza differiscono anche quanto alla reversibilità. L’interazione (1) è una trasformazione unitaria, che in linea di principio si può invertire riportando l’ambiente allo stato iniziale, come mostra l’esercizio seguente. In pratica ciò è possibile quando l’ambiente è costituito da pochi qubit sotto controllo, ed è quanto si fa alla fine di un calcolo per liberare i qubit ausiliari, come si vedrà nel modulo 3.

## Esercizio: Cancellare la traccia {#cancellare}

Si aggiunga una porta che disfi la registrazione prima dell’ultima porta H, in modo che l’esito sia sempre 0.

```inizio
qubit q;
qubit e;
bit c;
h q;
cx q, e;
// La porta che cancella la traccia.

h q;
c = measure q;
```
```soluzione confronta=uscita
qubit q;
qubit e;
bit c;
h q;
cx q, e;
// La stessa porta, applicata una seconda volta, riporta l’ambiente a 0.
cx q, e;
h q;
c = measure q;
```
```sbagliata
qubit q;
qubit e;
bit c;
h q;
cx q, e;
x e;
h q;
c = measure q;
```
```regola richiede="cx\s+q\s*,\s*e"
La porta che registra il cammino deve restare al suo posto.
```
```suggerimento
Occorre l’inversa della porta `cx`.
```
