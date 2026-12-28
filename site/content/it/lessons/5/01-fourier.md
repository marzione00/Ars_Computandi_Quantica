---
titolo: La trasformata di Fourier quantistica
obiettivo: Costruire il circuito della trasformata e impiegarlo per misurare una fase.
simbolo: onda
slide: 192
fonti: J. W. Cooley, J. W. Tukey, An Algorithm for the Machine Calculation of Complex Fourier Series, 1965 | M. T. Heideman, D. H. Johnson, C. S. Burrus, Gauss and the History of the Fast Fourier Transform, 1985 | D. Coppersmith, An Approximate Fourier Transform Useful in Quantum Factoring, 1994 | A. Yu. Kitaev, Quantum Measurements and the Abelian Stabilizer Problem, 1995 | Mermin, §3.5
---
Nel trattato sulla propagazione del calore pubblicato nel 1822 Joseph Fourier sostenne che una funzione arbitraria si può rappresentare come somma di oscillazioni di frequenze diverse. La determinazione delle ampiezze di queste oscillazioni, cioè la **trasformata di Fourier**, divenne uno strumento universale della fisica e della tecnica, perché permette di riconoscere le regolarità periodiche di una successione di dati. L’algoritmo di Simon ne ha già mostrato un esempio, relativo allo XOR; per affrontare i periodi rispetto all’addizione ordinaria, dai quali dipende la fattorizzazione, occorre la trasformata nella sua forma originaria.

## La trasformata discreta e il suo calcolo {#discreta}

Una successione di $Q$ numeri complessi $a_0, \ldots, a_{Q-1}$ ha come trasformata la successione

$$\hat{a}_y = \frac{1}{\sqrt{Q}} \sum_{x=0}^{Q-1} a_x\, e^{2\pi i\, x y / Q}.$$

Il calcolo diretto richiede $Q$ prodotti per ciascuno dei $Q$ valori di $y$, e quindi $Q^2$ operazioni. Nel 1965 James Cooley e John Tukey pubblicarono un procedimento che, dividendo ripetutamente la somma nei termini di posto pari e di posto dispari, ne esegue un numero proporzionale a $Q \log_2 Q$. La **trasformata rapida** rese possibile l’elaborazione numerica dei segnali; l’idea era stata trovata da Carl Friedrich Gauss, in uno studio sulle orbite degli asteroidi che gli storici fanno risalire al 1805 e che rimase inedito fino alla raccolta delle sue opere.

## La versione quantistica {#quantistica}

La **trasformata di Fourier quantistica**, abbreviata in QFT, applica la (1) alle ampiezze di un registro di $n$ qubit, con $Q = 2^n$. Sugli stati di base essa agisce secondo la regola

$$\ket{x} \mapsto \frac{1}{\sqrt{Q}} \sum_{y=0}^{Q-1} e^{2\pi i\, x y / Q} \ket{y},$$

dove $x$ e $y$ sono interi scritti in base due. L’uscita ha ampiezze di uguale modulo, e l’ingresso determina la rapidità con cui la fase varia da un’etichetta alla successiva: lungo l’intero registro essa compie $x$ giri.

```figura nome=fasori
Per ciascuna ampiezza prodotta dalla trasformata di uno stato della base di tre qubit, la direzione della freccia indica la fase.
```

Il circuito si ricava osservando che la somma (2) è un prodotto. Scrivendo $y = \sum_k y_k 2^k$, l’esponenziale si fattorizza in termini ciascuno dei quali contiene una sola cifra di $y$, e lo stato finale è il prodotto tensoriale di $n$ qubit indipendenti:

$$\frac{1}{\sqrt{Q}} \bigotimes_{k} \left( \ket{0} + e^{2\pi i\, x 2^k / 2^n} \ket{1} \right).$$

La fase del qubit relativo a $k$ dipende soltanto dalle ultime $n - k$ cifre di $x$, poiché le altre contribuiscono con giri interi. Per il qubit con $k = n - 1$ conta la sola cifra $x_0$, e la fase è 0 oppure $\pi$: la produce una porta H applicata al qubit che contiene $x_0$. Per ciascuno degli altri una porta H fornisce il contributo della cifra più significativa, e alcune **fasi controllate** aggiungono quelli delle cifre seguenti, con angoli $\pi/2$, $\pi/4$ e così via. Le cifre risultano nell’ordine inverso, e gli scambi finali ripristinano quello corretto.

```esempio vista=amplitudes
// Applica la trasformata di Fourier su due qubit all’ingresso 01.

// Il registro rappresenta un numero da 0 a 3.
qubit[2] q;
// Prepara l’ingresso 1, scritto 01 in base due.
x q[0];
// La porta H elabora la cifra più significativa.
h q[1];
// La fase controllata aggiunge un quarto di giro quando entrambe le cifre valgono 1.
cp(pi/2) q[0], q[1];
// La porta H elabora la cifra meno significativa.
h q[0];
// Lo scambio riporta le cifre nell’ordine corretto.
swap q[1], q[0];
```
```uscita
00 1/4
01 1/4
10 1/4
11 1/4
```

Le frecce delle quattro ampiezze, visibili nella scheda **Ampiezze**, formano angoli di 0°, 90°, 180° e 270°, in accordo con la (2) per $x = 1$.

Il circuito contiene $n$ porte H e $n(n-1)/2$ fasi controllate. Nel 1994 Don Coppersmith mostrò che le fasi più piccole si possono omettere con un errore trascurabile, riducendo il numero delle porte a un valore proporzionale a $n \log n$ e, soprattutto, evitando rotazioni di precisione irrealizzabile.

## La misura di una fase {#frequenza}

La trasformata inversa riconosce uno stato le cui fasi crescono con regolarità. Se le ampiezze di un registro hanno fase $2\pi\phi y$, con $\phi = m/2^n$ e $m$ intero, lo stato coincide con il secondo membro della (2) per $x = m$, e la QFT inversa lo riporta in $\ket{m}$, sicché una sola lettura fornisce il valore esatto di $\phi$.

Su questa osservazione si fonda l’algoritmo di **stima della fase**, che Alexei Kitaev formulò nel 1995 e che riconduce a uno schema unico gran parte degli algoritmi di questo modulo. Gli autovalori di un operatore unitario sono numeri della forma $e^{2\pi i \phi}$; se si dispone di un autovettore e si applicano le potenze dell’operatore controllate da un registro, il ritorno di fase deposita nel registro proprio le fasi richieste, e la trasformata inversa ne estrae $\phi$. Il programma seguente si limita all’ultima parte: le fasi vengono preparate direttamente, con un avanzamento di 3/8 di giro.

```esempio vista=interference
// Riconosce una fase che avanza di 3/8 di giro a ogni etichetta.

// Il registro contiene tre qubit, e distingue otto valori della fase.
qubit[3] q;
// Tre bit conservano il risultato.
bit[3] c;
// Definisce la trasformata su tre qubit, con a come cifra più significativa.
gate qft3 a, b, d {
  // Elabora la prima cifra.
  h a;
  // Aggiunge il contributo della seconda cifra.
  cp(pi/2) b, a;
  // Aggiunge il contributo della terza cifra.
  cp(pi/4) d, a;
  // Elabora la seconda cifra.
  h b;
  // Aggiunge il contributo della terza cifra.
  cp(pi/2) d, b;
  // Elabora la terza cifra.
  h d;
  // Riporta le cifre nell’ordine corretto.
  swap a, d;
}
// Prepara otto ampiezze uguali.
h q;
// Ripete l’istruzione seguente per ciascun qubit del registro.
for int k in [0:2] {
  // Il qubit k ha peso 2^k, e riceve una fase moltiplicata per lo stesso fattore.
  p(2*pi * 3/8 * 2**k) q[k];
}
// Applica la trasformata inversa, che converte l’avanzamento della fase in un numero.
inv @ qft3 q[2], q[1], q[0];
// Legge 011, cioè 3, il numeratore della frazione 3/8.
c = measure q;
```
```uscita
011 1
```

Se $\phi$ non è un multiplo esatto di $2^{-n}$ la lettura fornisce con probabilità elevata uno dei due multipli più vicini. La probabilità di ottenere il migliore non è mai inferiore a $4/\pi^2 \approx 0{,}405$, e aggiungendo qualche qubit al registro si rende l’errore tanto improbabile quanto si vuole. Si può osservare il fenomeno sostituendo 3/8 con 0.3 nel programma.

## Costo della trasformata e accesso ai coefficienti {#classico}

Il confronto fra $n^2$ porte quantistiche e $n 2^n$ operazioni classiche sembra indicare un vantaggio esponenziale, che va però interpretato con cautela, perché la trasformata rapida restituisce l’elenco dei $2^n$ coefficienti, mentre quella quantistica li conserva nelle ampiezze, dalle quali una misura estrae soltanto un indice, con probabilità uguale al quadrato del modulo. Anche l’ingresso costituisce un ostacolo, giacché il caricamento di $2^n$ dati arbitrari nelle ampiezze di un registro richiede in generale un numero di porte dello stesso ordine. Per l’elaborazione dei segnali la trasformata rapida resta quindi insostituibile, e la QFT è utile quando l’ingresso è prodotto da un circuito breve e il problema si risolve conoscendo la posizione dei massimi, due condizioni che la ricerca di un periodo soddisfa.

## Esercizio: La trasformata dello zero {#qft_zero}

Si prepari la trasformata di $\ket{00}$, le cui ampiezze hanno tutte la stessa fase, con il minor numero possibile di porte.

```inizio
qubit[2] q;
// Le porte necessarie.

```
```soluzione confronta=stato
qubit[2] q;
// Quando l’ingresso è nullo le fasi controllate non hanno effetto, e rimangono le porte H.
h q;
```
```sbagliata
qubit[2] q;
h q[1];
```
```suggerimento
Una fase controllata agisce soltanto se entrambi i qubit valgono 1.
```
