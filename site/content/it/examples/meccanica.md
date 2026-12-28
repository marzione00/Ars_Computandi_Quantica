---
titolo: Meccanica
obiettivo: Simulare il moto libero su quattro posizioni, calcolare le probabilità di tre misure successive e osservare per interferenza il cambiamento di segno di uno spin dopo un giro.
---
## Evoluzione libera su una griglia periodica di quattro punti {#griglia}

Due qubit codificano quattro posizioni equidistanti su una circonferenza. Se la particella occupa inizialmente la posizione 0, la trasformata di Fourier del suo stato assegna ampiezze uguali alle quattro quantità di moto 0, 1, −2 e −1. Per questo particolare stato iniziale bastano due porte di Hadamard per preparare la sovrapposizione nella base delle quantità di moto.

Nell’evoluzione libera della lezione 4 l’angolo di fase è proporzionale al quadrato della quantità di moto. Si scelga un intervallo di tempo in cui alle due componenti dispari spetti un quarto di giro in senso negativo. La componente associata a −2 compie allora un giro intero e torna in fase con quella di quantità di moto nulla. Dopo la trasformata inversa le ampiezze si annullano nelle posizioni 1 e 3, mentre il punto di partenza e quello diametralmente opposto hanno entrambi probabilità 1/2.

```esempio vista=interference
// Simula l’evoluzione libera di una particella su una griglia periodica.

// Il registro rappresenta la posizione iniziale 00.
qubit[2] r;
// Le due porte di Hadamard preparano le quattro quantità di moto con ampiezze uguali.
h r;
// La fase delle componenti dispari diminuisce di un quarto di giro.
sdg r[0];
// Lo scambio inverte l’ordine delle cifre per la trasformata inversa.
swap r[1], r[0];
// La prima porta di Hadamard agisce sulla cifra di peso 1.
h r[0];
// La fase controllata dipende dal valore di entrambe le cifre.
cp(-pi/2) r[1], r[0];
// La seconda porta di Hadamard completa il ritorno alla base delle posizioni.
h r[1];
```
```uscita
00 1/2
10 1/2
```

## Probabilità degli esiti di tre misure successive {#osservare}

Una rotazione di mezzo giro attorno all’asse y porta un qubit dallo stato 0 allo stato 1. Si suddivida la rotazione in tre intervalli uguali, misurando il qubit al termine di ciascuno. La prima lettura dà zero con probabilità $\cos^2 30°$, pari a 3/4. Per ciascuna delle due letture successive, 3/4 è la probabilità di ritrovare il valore appena misurato, qualunque esso sia.

La sequenza 000 ha quindi probabilità 27/64. Per calcolare la probabilità di leggere zero alla fine si sommano invece le probabilità delle sequenze 000, 010, 100 e 110, ottenendo 36/64, ossia 9/16. Senza le due misure intermedie la probabilità di leggere zero sarebbe nulla. Si ritrovano così i due risultati della lezione 9 sull’effetto Zenone per $n = 3$.

```esempio vista=results
// Misura il qubit dopo ciascuna delle tre rotazioni di 60 gradi.

// Il qubit parte dallo stato 0.
qubit q;
// Le tre cifre riportano gli esiti da sinistra a destra in ordine cronologico.
bit[3] c;
// La prima rotazione porta il vettore di Bloch a 60 gradi dall’asse iniziale.
ry(pi/3) q;
// La prima misura prepara lo stato 0 oppure lo stato 1 per la rotazione successiva.
c[2] = measure q;
// La seconda rotazione parte dallo stato selezionato dalla prima misura.
ry(pi/3) q;
// La cifra centrale registra il secondo esito.
c[1] = measure q;
// L’ultima rotazione ha lo stesso asse e la stessa ampiezza delle precedenti.
ry(pi/3) q;
// La cifra di destra registra l’esito finale.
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

## Interferenza fra due cammini dopo una rotazione dello spin {#giro}

Una rotazione di 360 gradi moltiplica per −1 il vettore di stato di uno spin 1/2. Nell’interferometro della lezione 10, un neutrone attraversa il campo magnetico lungo uno solo dei due cammini. Il cambiamento di segno introduce quindi una fase relativa fra le ampiezze che si ricombinano all’uscita.

Nel circuito il qubit di cammino controlla la rotazione del qubit di spin. Dopo un giro completo l’interferenza è distruttiva all’uscita 0 e costruttiva all’uscita 1. Sostituendo `2 * pi` con `4 * pi` si simulano due giri e si ritrova con certezza l’uscita 0, come in assenza di campo.

```esempio vista=interference
// Rileva per interferenza il cambiamento di segno del vettore di stato dello spin.

// Il primo qubit distingue i due cammini del neutrone.
qubit c;
// Il secondo qubit descrive lo spin del neutrone.
qubit spin;
// Il bit registra l’uscita dell’interferometro.
bit m;
// La prima porta di Hadamard assegna ampiezze uguali ai due cammini.
h c;
// La rotazione di un giro agisce sullo spin lungo il solo cammino 1.
ctrl @ rz(2 * pi) c, spin;
// La seconda porta di Hadamard ricombina le ampiezze dei due cammini.
h c;
// La misura del qubit di cammino identifica l’uscita.
m = measure c;
```
```uscita
1 1
```
