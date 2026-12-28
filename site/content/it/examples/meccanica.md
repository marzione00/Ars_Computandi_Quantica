---
titolo: Meccanica
obiettivo: Seguire con tre programmi il moto libero su una griglia, l’effetto delle osservazioni ripetute e il segno di uno spin dopo un giro.
---
## Evoluzione libera su quattro posizioni {#griglia}

Una particella si trova inizialmente nella prima di quattro posizioni disposte lungo una circonferenza e codificate mediante due qubit. Per simularne l’evoluzione libera si passa con la trasformata di Fourier alla base delle quantità di moto, si applica a ogni componente un fattore di fase e si ritorna alla base delle posizioni, secondo il metodo della lezione 4. Alle quantità di moto 0, 1, −2 e −1 corrispondono i quadrati 0, 1, 4 e 1, ai quali sono proporzionali gli angoli di fase. Se al valore 1 corrisponde un quarto di giro, al valore 4 corrisponde un giro completo. La misura della posizione dà allora con uguale probabilità il punto di partenza e quello diametralmente opposto.

```esempio vista=interference
// Fa evolvere una particella libera su quattro posizioni disposte in cerchio.

// Le due cifre indicano la posizione, da 0 a 3; la particella parte da 0.
qubit[2] r;
// Passa alla base delle quantità di moto: da una sola posizione tutte sono equiprobabili.
h r;
// Assegna la fase alle quantità di moto dispari, il cui quadrato è 1; le altre non ne ricevono.
sdg r[0];
// Comincia il ritorno alle posizioni con lo scambio delle cifre.
swap r[1], r[0];
// Elabora la cifra di valore 1.
h r[0];
// Aggiunge la fase che collega le due cifre.
cp(-pi/2) r[1], r[0];
// Elabora la cifra di valore 2.
h r[1];
```
```uscita
00 1/2
10 1/2
```

## Effetto di tre misure successive {#osservare}

Un segnale porta un qubit da 0 a 1 con una rotazione di mezzo giro. Se la rotazione è interrotta da tre letture a intervalli uguali, ciascuna trova ancora 0 con probabilità $\cos^2 30°$, cioè 3/4, e la probabilità che tutte diano 0 è 27/64, circa 0,42, mentre senza le letture intermedie sarebbe nulla. È l’effetto Zenone della lezione 9, con $n = 3$.

```esempio vista=results
// Interrompe con tre letture una rotazione che porterebbe il qubit da 0 a 1.

// Il qubit parte da 0.
qubit q;
// I tre bit conservano gli esiti, da sinistra a destra nell’ordine delle letture.
bit[3] c;
// Esegue il primo terzo della rotazione.
ry(pi/3) q;
// Legge il qubit, e ne riporta lo stato a 0 oppure a 1.
c[2] = measure q;
// Esegue il secondo terzo.
ry(pi/3) q;
// Legge una seconda volta.
c[1] = measure q;
// Esegue l’ultimo terzo.
ry(pi/3) q;
// Legge l’esito finale.
c[0] = measure q;
```
```uscita
000 27/64
001 9/64
010 3/64
011 9/64
100 3/64
101 1/64
110 3/64
111 9/64
```

## Lo spin dopo una rotazione di 360° {#giro}

Una rotazione di 360 gradi moltiplica per −1 il vettore di stato di uno spin. Per rendere osservabile questo cambiamento di segno si applica la rotazione lungo uno solo dei due cammini di un interferometro, rappresentati nel circuito da un secondo qubit. La differenza di fase sposta l’uscita certa da 0 a 1, in accordo con l’estinzione del fascio nell’esperimento della lezione 10. Sostituendo `2 * pi` con `4 * pi` nel programma si ripristina l’uscita 0.

```esempio vista=interference
// Rivela con un interferometro il segno acquistato da uno spin dopo un giro completo.

// Il qubit rappresenta il cammino del neutrone.
qubit c;
// Il qubit rappresenta il suo spin.
qubit spin;
// Il bit conserva l’uscita.
bit m;
// Divide il fascio nei due cammini.
h c;
// Fa compiere allo spin un giro completo, soltanto lungo il secondo cammino.
ctrl @ rz(2 * pi) c, spin;
// Riunisce i due cammini.
h c;
// Legge l’uscita, che senza rotazione sarebbe 0.
m = measure c;
```
```uscita
1 1
```
