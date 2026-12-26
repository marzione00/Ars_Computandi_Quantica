---
titolo: Codici a cinque, sette e nove qubit
obiettivo: Proteggere un qubit da qualunque errore singolo.
simbolo: codici
slide: 76
fonti: Mermin, §§5.5–5.7, app. N
---
Un codice utile deve riconoscere anche i cambi di fase. Qualunque alterazione di un solo qubit è una combinazione di quattro operazioni, I, X, Z e $Y = ZX$: un codice che corregge le ultime tre corregge tutte le loro combinazioni, perché la misura della sindrome ne seleziona una.

## Controlli che commutano {#controlli}

Le parità del codice a tre qubit sono prodotti di Z. I codici migliori usano anche prodotti di X, che rilevano le fasi. Un controllo legge 1 quando **anticommuta** con l’errore: scambiandone l’ordine cambia il segno.

Per distinguere lo stato corretto e i $3n$ errori singoli su $n$ qubit, ciascuno in un proprio sottospazio di dimensione 2, serve

$$2(1 + 3n) \leq 2^n.$$

Il primo valore possibile è $n = 5$, dove vale l’uguaglianza. Il codice a cinque qubit usa quattro controlli e sedici sindromi, tutte occupate.

```esperimento nome=codici
```

Prova il codice a cinque qubit con un errore Y sul qubit 2: la sindrome è 1101, come nella tabella delle slide. Poi altera due qubit e guarda che cosa resta sul qubit logico.

## Il codice di Steane {#steane}

Con sette qubit i controlli si dividono in due gruppi, tre di sole X e tre di sole Z. Ogni qubit appartiene a una combinazione diversa di controlli, quindi le tre cifre della sindrome ne indicano la posizione. Il circuito seguente codifica un qubit, posto sul filo 3.

```esempio vista=amplitudes
// La codifica di Steane, con ingresso |0⟩ sul filo 3.

// I sette fili del codice.
qubit[7] q;
// Tre combinazioni libere, una per ogni controllo di tipo X: la prima…
h q[0];
// …la seconda…
h q[1];
// …e la terza.
h q[2];
// L’ingresso si estende al filo 4.
cx q[3], q[4];
// Si estende al filo 5.
cx q[3], q[5];
// Il controllo M2 riguarda i fili 2, 3, 4, 6. Dal filo 2 al 3…
cx q[2], q[3];
// …al 4…
cx q[2], q[4];
// …e al 6.
cx q[2], q[6];
// M1 riguarda i fili 1, 3, 5, 6. Dal filo 1 al 3…
cx q[1], q[3];
// …al 5…
cx q[1], q[5];
// …e al 6.
cx q[1], q[6];
// M0 riguarda i fili 0, 4, 5, 6. Dal filo 0 al 4…
cx q[0], q[4];
// …al 5…
cx q[0], q[5];
// …e al 6.
cx q[0], q[6];
```
```uscita
0000000 1/8
0011011 1/8
0101101 1/8
0110110 1/8
1000111 1/8
1011100 1/8
1101010 1/8
1110001 1/8
```

Le otto parole hanno tutte un numero pari di 1. Con l’ingresso $\ket{1}$ si ottengono le otto parole complementari.

In questo codice X, Z, H e la CNOT logiche si realizzano applicando la stessa porta a ogni qubit fisico, posizione per posizione. Un guasto in una porta tocca così un solo qubit per blocco e resta correggibile. È la proprietà che permette di calcolare sui dati codificati.

## Il codice di Shor {#shor}

Nove qubit in tre blocchi: dentro ogni blocco le parità trovano le inversioni di bit, fra i blocchi si confrontano le fasi. Nell’esperimento, un errore Z sul qubit 0 oppure sul qubit 1 dà la stessa sindrome. Il recupero va bene in entrambi i casi, perché i due errori hanno lo stesso effetto sullo stato: il codice è **degenere**.

| Qubit fisici | Controlli | Corregge |
|---|---|---|
| 3 | 2 | un’inversione di bit |
| 5 | 4 | un errore qualunque |
| 7 | 6 | un errore qualunque |
| 9 | 8 | un errore qualunque |

## Esercizio: Uno logico {#uno_logico}

Partendo dal codice di Steane, scrivi in `q` la parola logica $\ket{1_L}$ aggiungendo soltanto porte alla fine.

```inizio
qubit[7] q;
h q[0];
h q[1];
h q[2];
cx q[3], q[4];
cx q[3], q[5];
cx q[2], q[3];
cx q[2], q[4];
cx q[2], q[6];
cx q[1], q[3];
cx q[1], q[5];
cx q[1], q[6];
cx q[0], q[4];
cx q[0], q[5];
cx q[0], q[6];
// La porta logica X.
```
```soluzione confronta=stato
qubit[7] q;
h q[0];
h q[1];
h q[2];
cx q[3], q[4];
cx q[3], q[5];
cx q[2], q[3];
cx q[2], q[4];
cx q[2], q[6];
cx q[1], q[3];
cx q[1], q[5];
cx q[1], q[6];
cx q[0], q[4];
cx q[0], q[5];
cx q[0], q[6];
// La stessa porta su tutti i sette qubit.
x q;
```
```sbagliata
qubit[7] q;
h q[0];
h q[1];
h q[2];
cx q[3], q[4];
cx q[3], q[5];
cx q[2], q[3];
cx q[2], q[4];
cx q[2], q[6];
cx q[1], q[3];
cx q[1], q[5];
cx q[1], q[6];
cx q[0], q[4];
cx q[0], q[5];
cx q[0], q[6];
x q[3];
```
```suggerimento
Le parole di $\ket{1_L}$ sono i complementi di quelle di $\ket{0_L}$.
```
