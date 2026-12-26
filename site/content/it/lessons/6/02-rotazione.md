---
titolo: Fermarsi al momento giusto
obiettivo: Vedere l’iterazione come rotazione e contare le ripetizioni.
simbolo: rotazione
slide: 123
fonti: Mermin, §§4.2, 4.4
---
Con più caselle una sola iterazione non basta, e troppe rovinano il risultato. Il motivo si vede in un disegno a due dimensioni.

Si chiama $\ket{B}$ la somma normalizzata delle soluzioni e $\ket{A}$ quella delle altre caselle. Durante tutto l’algoritmo lo stato resta nel piano di questi due vettori. All’inizio forma con $\ket{A}$ un angolo $\theta$ tale che

$$\sin\theta = \sqrt{\frac{M}{N}},$$

dove $M$ è il numero delle soluzioni e $N$ quello delle caselle. L’oracolo e il diffusore sono due riflessioni, e due riflessioni di seguito fanno una rotazione: ogni iterazione avanza di $2\theta$. Dopo $k$ iterazioni la probabilità di successo è

$$P_k = \sin^2((2k+1)\theta).$$

```esempio vista=results
// Una soluzione, 101, fra otto caselle: due iterazioni.

// Tre qubit: otto caselle.
qubit[3] q;
// Tre bit per la casella trovata.
bit[3] c;
// L’oracolo: cambia segno a 101.
gate oracolo a, b, d {
  // In 101 la cifra centrale è 0: viene invertita.
  x b;
  // Cambia segno a 111, che ora corrisponde a 101.
  ctrl(2) @ z a, b, d;
  // Rimette la cifra centrale com’era.
  x b;
}
// Il diffusore: ribaltamento rispetto alla media.
gate diffusore a, b, d {
  // Porta la media delle ampiezze sullo stato 000.
  h a; h b; h d;
  // Porta 000 in 111.
  x a; x b; x d;
  // Cambia segno a 111.
  ctrl(2) @ z a, b, d;
  // Riporta 111 in 000.
  x a; x b; x d;
  // Torna alle caselle.
  h a; h b; h d;
}
// Otto ampiezze uguali.
h q;
// Due iterazioni. Prova a cambiare 2 in 1 o in 3.
for int k in [1:2] {
  // Marca la soluzione.
  oracolo q[2], q[1], q[0];
  // Ne aumenta l’ampiezza.
  diffusore q[2], q[1], q[0];
}
// Legge la casella: 101 con probabilità vicina a 0,95.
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

| Iterazioni | Successo |
|---|---|
| 0 | 12,5% |
| 1 | 78,1% |
| 2 | 94,5% |
| 3 | 33,0% |

Alla terza iterazione lo stato ha superato la direzione $\ket{B}$ e si allontana. Il numero giusto è vicino a $\frac{\pi}{4}\sqrt{N/M}$: cresce come la radice quadrata del numero delle caselle, contro la crescita proporzionale di una ricerca classica.

## Che cosa si può promettere {#limiti}

Il guadagno è quadratico e nessun altro procedimento quantistico può fare meglio, se il problema è davvero privo di struttura. L’oracolo deve essere un circuito che verifica una soluzione: un elenco di dati qualunque andrebbe prima caricato, e quel costo può annullare il vantaggio.

Quando $M$ non è noto non si sa dove fermarsi. Si procede per tentativi con un numero di iterazioni scelto a caso in un intervallo che cresce, controllando ogni volta il candidato.

## Esercizio: Due soluzioni su otto {#due_su_otto}

Con due soluzioni fra otto caselle $\sin\theta = 1/2$, dunque $\theta = 30°$, e una sola iterazione porta a 90°. L’oracolo marca 001 e 101. Aggiungi il diffusore.

```inizio
qubit[3] q;
bit[3] c;
h q;
// L’oracolo: q[1] vale 0 e q[0] vale 1, q[2] è libero.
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
// H, X, una Z con due controlli, X, H.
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
È lo stesso schema dei due qubit, con un controllo in più sulla Z.
```
