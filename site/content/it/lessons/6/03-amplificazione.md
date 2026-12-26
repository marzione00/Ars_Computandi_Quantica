---
titolo: L’amplificazione di ampiezza
obiettivo: Estendere la ricerca a un algoritmo qualsiasi e stimarne la probabilità di successo.
simbolo: crescita
fonti: G. Brassard, P. Høyer, An Exact Quantum Polynomial-Time Algorithm for Simon’s Problem, 1997 | G. Brassard, P. Høyer, M. Mosca, A. Tapp, Quantum Amplitude Amplification and Estimation, 2002 | S. A. Cook, The Complexity of Theorem-Proving Procedures, 1971 | Mermin, §4.4
---
L’algoritmo di Grover parte dalla sovrapposizione uniforme, che corrisponde a una scelta casuale fra tutti gli elementi. In molti casi si dispone già di un procedimento migliore di una scelta casuale, benché riesca soltanto con piccola probabilità. Gilles Brassard e Peter Høyer riconobbero nel 1997 che la stessa costruzione geometrica si applica a qualunque algoritmo quantistico di partenza, e con Michele Mosca e Alain Tapp svilupparono la teoria generale, nota come **amplificazione di ampiezza**.

## Dalla ricerca all’amplificazione {#generale}

Sia $W$ un circuito privo di misure che trasforma $\ket{0 \ldots 0}$ in uno stato $\ket{\psi}$, e sia $p$ la probabilità che una misura di $\ket{\psi}$ fornisca una soluzione. Separando le componenti si ha

$$\ket{\psi} = \sqrt{1 - p}\,\ket{A} + \sqrt{p}\,\ket{B},$$

identica alla (1) della lezione precedente con $\sin\theta = \sqrt{p}$. La riflessione rispetto a $\ket{A}$ si ottiene come prima dall’oracolo. Quella rispetto a $\ket{\psi}$ si realizza applicando l’inverso di $W$, che riporta $\ket{\psi}$ in $\ket{0 \ldots 0}$, poi il cambio di segno relativo a questo stato, e infine $W$:

$$2\ket{\psi}\bra{\psi} - I = W\left(2\ket{0}\bra{0} - I\right)W^{-1}.$$

Quando $W$ è composto di sole porte H si ritrova il diffusore di Grover. Dopo $k$ iterazioni la probabilità di successo è $\sin^2((2k+1)\theta)$, e per renderla prossima a 1 ne occorrono circa $\pi/(4\sqrt{p})$.

## Una formula booleana {#formula}

Si riprenda la formula del modulo 0, $(x_2 \vee x_1) \wedge \neg x_0$, soddisfatta da tre assegnazioni su otto. Un’estrazione casuale riesce con probabilità $p = 3/8$. Una sola iterazione porta l’angolo da $\theta$ a $3\theta$, e con l’identità $\sin 3\theta = 3\sin\theta - 4\sin^3\theta$ si calcola

$$P_1 = p\,(3 - 4p)^2 = \frac{3}{8} \cdot \left(\frac{3}{2}\right)^2 = \frac{27}{32} \approx 0{,}844.$$

Il programma mostra come una verifica classica diventi un oracolo. Il valore della disgiunzione viene calcolato su un ausiliario, impiegato per cambiare il segno e infine cancellato ripetendo le stesse operazioni nell’ordine opposto; senza questa cancellazione l’ausiliario resterebbe entangled con il registro e il diffusore non avrebbe effetto.

```esempio vista=results
// Cerca un’assegnazione che soddisfi la formula (x2 OR x1) AND NOT x0.

// Il registro contiene le tre variabili.
qubit[3] a;
// L’ausiliario riceve il valore della disgiunzione.
qubit w;
// Tre bit conservano l’assegnazione trovata.
bit[3] c;
// Definisce la disgiunzione di p e q, sommata al qubit r.
gate disgiunzione p, q, r {
  // Nega entrambi gli ingressi, secondo la legge di De Morgan.
  x p; x q;
  // Somma al terzo qubit la congiunzione delle negazioni.
  ccx p, q, r;
  // Ripristina gli ingressi.
  x p; x q;
  // Nega il risultato e ottiene la disgiunzione.
  x r;
}
// Prepara la sovrapposizione delle otto assegnazioni.
h a;
// Calcola nell’ausiliario il valore di x2 OR x1.
disgiunzione a[2], a[1], w;
// Nega x0.
x a[0];
// Cambia il segno delle assegnazioni che soddisfano entrambe le condizioni.
cz w, a[0];
// Ripristina x0.
x a[0];
// Cancella l’ausiliario con la trasformazione inversa.
inv @ disgiunzione a[2], a[1], w;
// Il diffusore comincia riportando lo stato uniforme in 000.
h a;
// Trasforma 000 in 111.
x a;
// Cambia il segno quando le tre cifre valgono 1.
ctrl(2) @ z a[2], a[1], a[0];
// Riporta 111 in 000.
x a;
// Conclude il diffusore.
h a;
// Legge un’assegnazione, corretta con probabilità 27/32.
c = measure a;
```
```uscita
000 1/32
001 1/32
010 9/32
011 1/32
100 9/32
101 1/32
110 9/32
111 1/32
```

Le tre assegnazioni che soddisfano la formula, 010, 100 e 110, hanno ciascuna probabilità 9/32. Una seconda iterazione condurrebbe l’angolo oltre 180° e farebbe diminuire la probabilità, perché $\theta$ è già grande: l’amplificazione è utile quando le soluzioni sono rare.

## Il successo certo {#esatta}

Se $p$ è nota, l’ultimo passo si può correggere in modo che l’angolo finale sia esattamente 90°, diminuendo opportunamente la probabilità di partenza oppure sostituendo ai cambi di segno fasi più piccole. L’algoritmo diventa allora esatto. In questo modo Brassard e Høyer resero deterministico l’algoritmo di Simon, e la stessa tecnica si applica a ogni algoritmo quantistico la cui probabilità di successo sia conosciuta.

## La stima dell’ampiezza {#stima}

L’iterazione è una rotazione di $2\theta$, e i suoi autovalori sono $e^{\pm 2 i \theta}$. La stima della fase del modulo 5, applicata a questo operatore, fornisce dunque $\theta$ e con esso $p = \sin^2\theta$. Con $T$ applicazioni dell’iterazione l’errore sulla stima di $p$ è dell’ordine di

$$\frac{\sqrt{p\,(1-p)}}{T},$$

mentre con $T$ campioni indipendenti sarebbe $\sqrt{p(1-p)/T}$. Per ottenere una cifra decimale in più bastano dieci volte le operazioni, invece di cento. Quando la probabilità cercata è la frazione $M/N$ delle soluzioni il procedimento le conta, e questa applicazione è nota come conteggio quantistico; in generale esso accelera quadraticamente qualunque metodo Monte Carlo il cui campionamento si possa eseguire in modo reversibile.

## Il corrispettivo classico {#classico}

L’amplificazione classica della probabilità, incontrata nel modulo 0, consiste nella ripetizione. Se un algoritmo riesce con probabilità $p$ e il successo è riconoscibile, occorrono in media $1/p$ esecuzioni; la versione quantistica ne richiede $1/\sqrt{p}$. La differenza ha un riflesso strutturale. Le esecuzioni classiche sono indipendenti, si possono interrompere e distribuire fra più macchine, mentre le iterazioni quantistiche devono susseguirsi nello stesso stato coerente, sicché la profondità del circuito cresce in proporzione al loro numero.

La generalità del metodo compensa la modestia del guadagno. Gli algoritmi classici per la soddisfacibilità, che esplorano un albero di scelte escludendo in anticipo i rami inutili, oppure partono da un’assegnazione casuale e la correggono a piccoli passi, hanno una probabilità di successo per singola esecuzione molto superiore a $2^{-n}$. L’amplificazione si applica a quegli stessi algoritmi, e ne dimezza l’esponente. Dal punto di vista pratico bisogna però tenere conto della lentezza delle porte protette dagli errori: un vantaggio soltanto quadratico viene assorbito dalla differenza di velocità fra i due tipi di calcolatore, a meno che il problema sia abbastanza grande da richiedere un tempo di calcolo molto lungo.

## Esercizio: Un’altra formula {#altra_formula}

Si scriva l’oracolo per la formula $x_2 \wedge \neg x_0$, soddisfatta da due assegnazioni su otto. Con $p = 1/4$ una sola iterazione è sufficiente per ottenere il successo certo.

```inizio
qubit[3] a;
bit[3] c;
h a;
// L’oracolo.

// Il diffusore.
h a;
x a;
ctrl(2) @ z a[2], a[1], a[0];
x a;
h a;
c = measure a;
```
```soluzione confronta=uscita
qubit[3] a;
bit[3] c;
h a;
// La negazione di x0 permette di usare una fase controllata; la variabile x1 non interviene.
x a[0];
cz a[2], a[0];
x a[0];
h a;
x a;
ctrl(2) @ z a[2], a[1], a[0];
x a;
h a;
c = measure a;
```
```sbagliata
qubit[3] a;
bit[3] c;
h a;
cz a[2], a[0];
h a;
x a;
ctrl(2) @ z a[2], a[1], a[0];
x a;
h a;
c = measure a;
```
```suggerimento
Per questa formula non serve alcun ausiliario: è sufficiente una porta `cz` fra due porte X.
```
