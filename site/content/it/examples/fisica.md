---
titolo: Origini
obiettivo: Verificare con tre programmi le differenze fra probabilità classica e ampiezze discusse nella parte storica.
---
## La moneta coperta e la sovrapposizione {#moneta}

Una moneta coperta e un qubit nello stato $\ket{+}$ danno gli stessi esiti in una lettura diretta, e si distinguono applicando a entrambi una porta H prima della lettura. Il programma realizza la moneta con un qubit già misurato, il cui valore è determinato e ignoto a chi non legga il primo bit. Dopo la porta H l’esito della moneta è casuale, quello della sovrapposizione è sempre 0, perché i contributi delle due alternative interferiscono.

```esempio vista=results
// Confronta una moneta coperta con una sovrapposizione.

// Il primo qubit rappresenta la moneta.
qubit m;
// Il secondo resterà in sovrapposizione.
qubit q;
// Il primo bit conserva la faccia della moneta, gli altri due gli esiti finali.
bit[3] c;
// Mette la moneta in uno stato con facce equiprobabili.
h m;
// Prepara il secondo qubit allo stesso modo.
h q;
// Lancia la moneta: da qui in avanti il suo valore è determinato.
c[2] = measure m;
// Applica una porta H alla moneta.
h m;
// Applica la stessa porta alla sovrapposizione.
h q;
// L’esito della moneta è casuale.
c[1] = measure m;
// L’esito della sovrapposizione è sempre 0.
c[0] = measure q;
```
```uscita
000 1/4
010 1/4
100 1/4
110 1/4
```

## Una traccia registrata e poi cancellata {#cancellatore}

La registrazione completa del cammino elimina le frange, e la lezione sulla complementarità dimostra che a eliminarle è l’esistenza della traccia. L’esempio esamina che cosa accada se questa viene letta in una base che non fornisce informazioni sul cammino. L’uscita dell’interferometro, considerata da sola, rimane casuale; suddividendo le esecuzioni secondo l’esito della traccia si ritrovano due gruppi, in ciascuno dei quali l’uscita è certa. L’interferenza era dunque presente nelle correlazioni, e la si recupera confrontando i due elenchi di esiti.

```esempio vista=results
// Registra il cammino e legge la traccia in una base che non lo rivela.

// Il cammino della particella.
qubit q;
// La traccia del cammino.
qubit m;
// Il primo bit conserva l’esito della traccia, il secondo l’uscita.
bit[2] c;
// Divide la particella fra i due cammini.
h q;
// Copia nella traccia il valore del cammino.
cx q, m;
// Ricongiunge i cammini.
h q;
// Sceglie per la traccia la base degli stati più e meno.
h m;
// Legge la traccia: l’esito non dice quale cammino sia stato percorso.
c[1] = measure m;
// Legge l’uscita, che coincide sempre con l’esito della traccia.
c[0] = measure q;
```
```uscita
00 1/2
11 1/2
```

## L’ambiente che registra poco alla volta {#ambiente}

Un corpo macroscopico perde le proprie sovrapposizioni perché un gran numero di particelle ne registra lo stato, ciascuna in modo imperfetto. Nel programma tre qubit d’ambiente ruotano di 60 gradi quando il sistema vale 1, e ognuno riduce il contrasto di un fattore $\cos 30° \approx 0{,}866$. Con tre registrazioni il contrasto è $0{,}866^3 \approx 0{,}650$, e la probabilità dell’esito 0 è $(1 + 0{,}650)/2 \approx 0{,}825$. La diminuzione è esponenziale nel numero delle particelle: con cento esso sarebbe inferiore a un milionesimo.

```esempio vista=results
// Tre particelle dell’ambiente registrano in parte lo stato di un qubit.

// Il sistema osservato.
qubit q;
// L’ambiente, formato da tre qubit.
qubit[3] e;
// Il bit conserva l’esito del sistema.
bit c;
// Prepara la sovrapposizione.
h q;
// La prima particella ruota di 60 gradi se il sistema vale 1.
cry(pi/3) q, e[2];
// La seconda subisce lo stesso effetto.
cry(pi/3) q, e[1];
// La terza completa la registrazione.
cry(pi/3) q, e[0];
// Verifica quanto resta della sovrapposizione: senza ambiente l’esito sarebbe sempre 0.
h q;
// Legge il sistema.
c = measure q;
```
```uscita
0 0.824760
1 0.175240
```
