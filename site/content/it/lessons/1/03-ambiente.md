---
titolo: Quando l’ambiente prende nota
obiettivo: Capire perché un cammino registrato non interferisce più.
simbolo: ambiente
slide: 281
fonti: Haroche, Raimond, §§2.5, 4.1
---
L’interferenza richiede che i due cammini restino indistinguibili. Basta che un altro sistema conservi una traccia di quello percorso perché le frange scompaiano, anche se nessuno legge la traccia.

Aggiungiamo all’apparato della prima lezione un secondo qubit, `e`, che fa la parte dell’ambiente. La porta `cx` lo inverte quando la particella segue il cammino 1.

```esempio vista=amplitudes
// Una particella e un ambiente che registra il suo cammino.

// La particella.
qubit q;
// L’ambiente, ridotto a un solo qubit.
qubit e;
// Il bit per l’uscita della particella.
bit c;
// La particella percorre entrambi i cammini.
h q;
// L’ambiente prende nota: diventa 1 se il cammino è 1.
cx q, e;
// Si tenta di ricongiungere i due cammini.
h q;
// Legge l’uscita: l’interferenza è scomparsa.
c = measure q;
```
```uscita
0 1/2
1 1/2
```

Senza la `cx` l’esito sarebbe sempre 0. Con l’ambiente i contributi dei due cammini appartengono a stati diversi, $\ket{q\,e}$ con $e = 0$ e con $e = 1$. Ampiezze di stati diversi non si sommano fra loro, e la cancellazione non avviene più.

## Una traccia imperfetta {#traccia}

Un ambiente reale distingue i cammini in modo parziale. Se porta il suo qubit in due stati che formano un angolo, conta la loro sovrapposizione: è un numero fra 0 e 1 che moltiplica il contrasto delle frange.

```esempio vista=spheres
// L’ambiente registra il cammino soltanto in parte.

// La particella.
qubit q;
// L’ambiente.
qubit e;
// Il bit per l’uscita.
bit c;
// Divide i due cammini.
h q;
// Se il cammino è 1, e ruota di 90 gradi: i suoi due stati si sovrappongono ancora per 1/√2.
cry(pi/2) q, e;
// Ricongiunge i due cammini.
h q;
// Legge l’uscita: resta una parte dell’interferenza.
c = measure q;
```
```uscita
0 0.853553
1 0.146447
```

Nella scheda **Sfere** la freccia di `q` si accorcia: preso da solo, il qubit non ha più uno stato puro. La stessa informazione si legge in **Legami**, dove l’entropia di `q` è cresciuta. L’insieme dei due qubit conserva tutto; ciò che manca a `q` si trova nella correlazione con `e`.

Questo processo si chiama **decoerenza**. In un dispositivo l’ambiente è fatto di fotoni, vibrazioni, campi elettrici: molti qubit che nessuno controlla. Proteggere un calcolo significa concluderlo prima che ne prendano nota, oppure correggere gli errori che producono, come si vedrà nel modulo 7.

```esperimento nome=fenditure
```

## Esercizio: Cancellare la traccia {#cancellare}

Se la registrazione viene disfatta prima dell’ultima H, l’interferenza ritorna. Aggiungi una porta perché l’esito sia sempre 0.

```inizio
qubit q;
qubit e;
bit c;
h q;
cx q, e;
// Aggiungi qui una porta.
h q;
c = measure q;
```
```soluzione confronta=uscita
qubit q;
qubit e;
bit c;
h q;
cx q, e;
// La stessa porta, una seconda volta, riporta e a 0.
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
Quale porta, applicata due volte, equivale a non fare nulla?
```
