---
titolo: Meccanica
obiettivo: Simulare il moto libero su quattro posizioni, calcolare le probabilità di tre misure successive e osservare per interferenza il cambiamento di segno di uno spin dopo un giro.
---
## Evoluzione libera su una griglia periodica di quattro punti {#griglia}

Due qubit codificano quattro posizioni equidistanti su una circonferenza. Se la particella occupa inizialmente la posizione 0, la trasformata di Fourier del suo stato assegna ampiezze uguali alle quattro quantità di moto 0, 1, −2 e −1. Per questo particolare stato iniziale bastano due porte di Hadamard per preparare la sovrapposizione nella base delle quantità di moto.

Nell’evoluzione libera di M.4 la fase di ciascuna componente varia in proporzione al quadrato della quantità di moto. Si scelga l’intervallo di tempo in modo che le componenti di quantità di moto 1 e −1 perdano un quarto di giro. Per la componente di quantità di moto −2 la variazione è quattro volte maggiore, ossia un giro intero, per cui essa torna in fase con la componente di quantità di moto nulla.

Nel registro solo le due componenti dispari hanno la cifra di destra uguale a uno. Basta dunque applicare la porta `sdg` al qubit corrispondente per introdurre lo sfasamento richiesto. Dopo la trasformata inversa le ampiezze si annullano nelle posizioni 1 e 3. Restano equiprobabili il punto di partenza e quello diametralmente opposto, indicati in base due dalle stringhe 00 e 10.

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

## Effetto Zenone in una sequenza di tre misure {#osservare}

Una rotazione di mezzo giro attorno all’asse y porta un qubit dallo stato 0 allo stato 1. Si esegua il mezzo giro in tre tratti di 60 gradi e si misuri il qubit dopo ciascuna. La probabilità di ottenere zero alla prima misura è $\cos^2 30°$, pari a 3/4. Poiché ogni misura prepara il qubit nello stato corrispondente all’esito appena osservato, alla lettura successiva si ritrova lo stesso esito con probabilità 3/4, sia che si sia letto zero sia che si sia letto uno.

Nella tabella gli esiti si leggono da sinistra a destra in ordine cronologico. Alla sequenza 000 corrisponde il prodotto di tre fattori uguali a 3/4, ossia 27/64. Se interessa soltanto lo zero finale, alla riga 000 si aggiungono le righe 010, 100 e 110, ciascuna di probabilità 3/64. Si ottiene così 36/64, ossia 9/16, mentre senza le due misure intermedie la probabilità di leggere zero sarebbe nulla. Si ritrovano le due probabilità calcolate in M.9 per $n = 3$.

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

Nell’interferometro di M.10 il campo magnetico agisce sullo spin del neutrone lungo uno solo dei due cammini. Una rotazione di 360 gradi dello spin 1/2 moltiplica per −1 l’ampiezza relativa a quel cammino. Le due ampiezze, inizialmente in fase, giungono quindi in opposizione di fase alla seconda porta di Hadamard del circuito.

Il qubit di cammino controlla la rotazione del qubit di spin. Alla ricombinazione, l’ampiezza dell’uscita 0 è proporzionale alla somma delle ampiezze dei cammini e quella dell’uscita 1 alla loro differenza. Dopo un giro la somma si annulla e si osserva con certezza l’uscita 1. Sostituendo `2 * pi` con `4 * pi` si simulano due giri e si ritrova l’uscita 0, come in assenza di campo.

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
