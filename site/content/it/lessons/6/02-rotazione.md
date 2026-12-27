---
titolo: Geometria e limiti della ricerca quantistica
obiettivo: Interpretare l’iterazione come una rotazione, contare le ripetizioni e dimostrare che il vantaggio è il massimo possibile.
simbolo: rotazione
slide: 123
fonti: M. Boyer, G. Brassard, P. Høyer, A. Tapp, Tight Bounds on Quantum Searching, 1998 | C. H. Bennett, E. Bernstein, G. Brassard, U. Vazirani, Strengths and Weaknesses of Quantum Computing, 1997 | C. Zalka, Grover’s Quantum Searching Algorithm Is Optimal, 1999 | Mermin, §§4.2, 4.4
---
Un algoritmo classico che ripeta uno stesso passo migliora, o almeno conserva, la probabilità di riuscire. Nell’algoritmo di Grover la probabilità cresce fino a un massimo e poi diminuisce, e chi non conosca il numero corretto di ripetizioni può ottenere un risultato peggiore di quello di una scelta casuale. Nello stesso anno in cui l’algoritmo apparve, Michel Boyer, Gilles Brassard, Peter Høyer e Alain Tapp ne spiegarono il comportamento con un’interpretazione geometrica, che permette di prevederlo esattamente.

## Il piano della ricerca {#piano}

Siano $M$ le soluzioni fra $N$ elementi. Si indichi con $\ket{B}$ la sovrapposizione uniforme delle soluzioni e con $\ket{A}$ quella degli elementi rimanenti. I due stati sono ortogonali, e lo stato iniziale è una loro combinazione,

$$\ket{u} = \cos\theta \ket{A} + \sin\theta \ket{B}, \quad \sin\theta = \sqrt{\frac{M}{N}}.$$

L’oracolo cambia segno alla componente lungo $\ket{B}$, ed è quindi, nel piano dei due vettori, la riflessione rispetto a $\ket{A}$, mentre il diffusore è la riflessione rispetto a $\ket{u}$. La composizione di due riflessioni del piano è una rotazione di un angolo doppio di quello compreso fra i due assi, sicché ogni iterazione ruota lo stato di $2\theta$ verso $\ket{B}$ e lo mantiene nel piano. Dopo $k$ iterazioni l’angolo con $\ket{A}$ è $(2k+1)\theta$, e la probabilità di leggere una soluzione

$$P_k = \sin^2\left((2k+1)\,\theta\right).$$

```figura nome=rotazione
Le prime due iterazioni con una soluzione fra otto elementi. Ogni riflessione rispetto ad A è opera dell’oracolo, ogni riflessione rispetto allo stato iniziale del diffusore.
```

## Il numero delle iterazioni {#iterazioni}

La probabilità è massima quando $(2k+1)\theta$ è vicino a 90°. Se le soluzioni sono poche $\theta \approx \sqrt{M/N}$, e il numero ottimale di iterazioni è l’intero più vicino a

$$\frac{\pi}{4\theta} - \frac{1}{2} \approx \frac{\pi}{4}\sqrt{\frac{N}{M}}.$$

L’angolo finale differisce da 90° per al più $\theta$, e la probabilità di errore è quindi inferiore a $\sin^2\theta = M/N$.

Il programma seguente cerca la soluzione 101 fra otto elementi. Con $\sin\theta = 1/\sqrt{8}$ si ha $\theta \approx 20{,}7°$, e la (3) indica due iterazioni.

```esempio vista=results
// Trova la soluzione 101 fra otto elementi con due iterazioni.

// Il registro distingue otto elementi.
qubit[3] q;
// Tre bit conservano l’elemento trovato.
bit[3] c;
// Definisce l’oracolo, che cambia il segno dell’ampiezza di 101.
gate oracolo a, b, d {
  // Inverte la cifra centrale, e trasforma 101 in 111.
  x b;
  // Cambia il segno quando le tre cifre valgono 1.
  ctrl(2) @ z a, b, d;
  // Ripristina la cifra centrale.
  x b;
}
// Definisce il diffusore, la riflessione rispetto allo stato uniforme.
gate diffusore a, b, d {
  // Riporta lo stato uniforme in 000.
  h a; h b; h d;
  // Trasforma 000 in 111.
  x a; x b; x d;
  // Cambia il segno quando le tre cifre valgono 1.
  ctrl(2) @ z a, b, d;
  // Riporta 111 in 000.
  x a; x b; x d;
  // Conclude la riflessione.
  h a; h b; h d;
}
// Prepara otto ampiezze uguali.
h q;
// Ripete due volte le istruzioni seguenti; si può sostituire 2 con 1 o con 3 e confrontare gli esiti.
for int k in [1:2] {
  // Applica l’oracolo.
  oracolo q[2], q[1], q[0];
  // Applica il diffusore.
  diffusore q[2], q[1], q[0];
}
// Legge la soluzione con probabilità 121/128, circa 0,945.
c = measure q;
```
```uscita
000 1/128
001 1/128
010 1/128
011 1/128
100 1/128
101 121/128
110 1/128
111 1/128
```

| Iterazioni | Angolo | Probabilità di successo |
|---|---|---|
| 0 | 20,7° | 12,5% |
| 1 | 62,1° | 78,1% |
| 2 | 103,5° | 94,5% |
| 3 | 144,9° | 33,0% |

Quando il numero $M$ delle soluzioni è ignoto la (3) è inapplicabile. Boyer e i suoi collaboratori mostrarono che è sufficiente scegliere a caso il numero delle iterazioni in un intervallo che si allarga a ogni insuccesso, controllando ogni volta il candidato ottenuto: il numero complessivo delle interrogazioni rimane dell’ordine di $\sqrt{N/M}$.

```figura nome=tentativi
La probabilità di successo con una soluzione fra 64 elementi, per l’algoritmo di Grover e per una ricerca classica che scelga alla fine un elemento non ancora esaminato.
```

## L’impossibilità di fare meglio {#limite}

Il vantaggio quadratico è il massimo ottenibile, come dimostrarono Charles Bennett, Ethan Bernstein, Gilles Brassard e Umesh Vazirani prima ancora che l’algoritmo fosse trovato, con un argomento che si può riassumere nel modo seguente.

Si consideri un algoritmo qualsiasi che esegua $T$ interrogazioni, e lo si applichi dapprima a un oracolo privo di soluzioni. Alla $t$-esima interrogazione il registro d’ingresso contiene l’elemento $y$ con un’ampiezza di modulo $\alpha_{y,t}$. Se ora si modifica l’oracolo affinché $y$ sia una soluzione, lo stato finale cambia al più di

$$2 \sum_{t=1}^{T} \alpha_{y,t},$$

poiché ciascuna interrogazione altera soltanto il termine relativo a $y$ e le operazioni unitarie intermedie conservano le distanze. Per riconoscere la presenza della soluzione tale variazione deve superare una costante, per ogni $y$. La disuguaglianza di Cauchy–Schwarz, applicata alla somma, e la normalizzazione degli stati, per la quale $\sum_y \alpha_{y,t}^2 = 1$, danno

$$N \cdot \text{costante} \leq \sum_y 4\, T \sum_{t=1}^{T} \alpha_{y,t}^2 = 4\, T^2,$$

e dunque $T$ deve essere almeno dell’ordine di $\sqrt{N}$. Nel 1999 Christof Zalka dimostrò che l’algoritmo di Grover è ottimale anche per quanto riguarda la costante, e che la ricerca non si può suddividere in modo vantaggioso: $K$ calcolatori che operino in parallelo riducono il tempo di un fattore $\sqrt{K}$, mentre nella ricerca classica la riduzione è di un fattore $K$.

## Il corrispettivo classico {#classico}

Il teorema limita anche ciò che il calcolo quantistico può offrire per i problemi NP-completi. Ogni problema di NP si può affrontare come una ricerca fra i certificati, e se si trascura la struttura della verifica l’algoritmo di Grover ne riduce il costo da $2^n$ a $2^{n/2}$, che rimane esponenziale. La limitazione vale per i procedimenti che trattano la verifica come una scatola chiusa, e in termini di oracoli stabilisce che esiste un oracolo rispetto al quale NP non è contenuta in BQP. Un eventuale algoritmo quantistico efficiente per la soddisfacibilità dovrebbe pertanto sfruttare la forma delle formule, e nessuno sa se ciò sia possibile.

Il confronto con gli algoritmi classici va inoltre condotto rispetto ai migliori fra essi. Per molti problemi NP-completi si conoscono procedimenti che, pur esponenziali, sono di gran lunga più rapidi dell’esame di tutti i certificati; il vantaggio di Grover va misurato rispetto a tali procedimenti, e si conserva soltanto quando lo si combina con essi, secondo il metodo esposto nella prossima lezione.

## Esercizio: Due soluzioni fra otto {#due_su_otto}

Con due soluzioni fra otto elementi $\sin\theta = 1/2$, l’angolo è di 30° e una sola iterazione conduce esattamente a 90°. L’oracolo riconosce 001 e 101. Si aggiunga il diffusore.

```inizio
qubit[3] q;
bit[3] c;
h q;
// L’oracolo cambia segno quando q[1] vale 0 e q[0] vale 1.
x q[1];
cz q[1], q[0];
x q[1];
// Il diffusore su tre qubit.

c = measure q;
```
```soluzione confronta=uscita
qubit[3] q;
bit[3] c;
h q;
x q[1];
cz q[1], q[0];
x q[1];
// La riflessione rispetto allo stato uniforme.
h q;
x q;
ctrl(2) @ z q[2], q[1], q[0];
x q;
h q;
c = measure q;
```
```sbagliata
qubit[3] q;
bit[3] c;
h q;
x q[1];
cz q[1], q[0];
x q[1];
h q;
ctrl(2) @ z q[2], q[1], q[0];
h q;
c = measure q;
```
```suggerimento
Lo schema è quello usato per due qubit, con una fase controllata da due qubit.
```
