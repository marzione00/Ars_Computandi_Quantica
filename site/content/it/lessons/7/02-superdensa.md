---
titolo: Codifica superdensa
obiettivo: Trasmettere due bit con un qubit e leggere il bilancio entropico.
simbolo: busta
slide: 46
fonti: Mermin, §6.4 | Wilde, §§6.2, 11.4
---
Un qubit inviato da solo trasporta al più un bit. Se però Alice e Bob possiedono già i due qubit di una coppia di Bell, un solo qubit inviato basta per trasmettere **due** bit.

Alice agisce soltanto sul proprio qubit, `a`. Con quattro operazioni diverse porta la coppia in quattro stati ortogonali.

| Messaggio | Operazione | Stato della coppia, senza $1/\sqrt{2}$ |
|---|---|---|
| 00 | nessuna | $\ket{00} + \ket{11}$ |
| 01 | X | $\ket{01} + \ket{10}$ |
| 10 | Z | $\ket{00} - \ket{11}$ |
| 11 | X, poi Z | $\ket{01} - \ket{10}$ |

Il secondo bit decide la parità, il primo il segno. Bob, ricevuto `a`, disfa la preparazione della coppia e legge entrambi.

```esempio vista=amplitudes
// Codifica superdensa del messaggio 11.

// Il qubit di Alice.
qubit a;
// Il qubit di Bob.
qubit b;
// I due bit letti da Bob.
bit[2] c;
// La coppia condivisa, preparata in anticipo: prima la sovrapposizione…
h a;
// …poi il legame.
cx a, b;
// I due qubit si separano.
barrier a, b;
// Alice codifica il secondo bit con X.
x a;
// Codifica il primo bit con Z.
z a;
// Alice invia a.
barrier a, b;
// Bob disfa la preparazione: prima il legame…
cx a, b;
// …poi la sovrapposizione.
h a;
// Il primo bit del messaggio.
c[1] = measure a;
// Il secondo bit.
c[0] = measure b;
```
```uscita
11 1
```

Prima di ricevere `a`, Bob ha in mano un qubit che, qualunque sia il messaggio, dà 0 e 1 con la stessa probabilità. L’operazione di Alice da sola non gli comunica niente.

## Il conto delle entropie {#entropia}

L’**entropia di von Neumann** misura quanto uno stato è indeterminato: 0 per uno stato puro, 1 bit per un qubit del tutto casuale. Per la coppia di Bell $S(AB) = 0$ e $S(B) = 1$. L’entropia condizionata

$$S(A|B) = S(AB) - S(B)$$

vale quindi $-1$. Con variabili classiche non può essere negativa: conoscere $B$ non rende $A$ più certo del certo. La capacità della codifica superdensa è $1 - S(A|B)$, che per la coppia di Bell dà 2 bit per qubit inviato. Il bit in più viene dall’entanglement, che il protocollo consuma.

```esempio vista=bonds
// Una coppia poco entangled: la risorsa è minore.

// Il primo qubit.
qubit a;
// Il secondo qubit.
qubit b;
// Un angolo piccolo sbilancia le due alternative.
ry(pi/5) a;
// Il legame riguarda quasi soltanto il termine 00.
cx a, b;
```
```uscita
00 0.904508
11 0.095492
```

La scheda **Legami** mostra qui $S(A|B) \approx -0{,}45$: con questa coppia la capacità scende a circa 1,45 bit.

## Esercizio: Il messaggio 10 {#messaggio_10}

Completa la codifica di Alice perché Bob legga 10.

```inizio
qubit a;
qubit b;
bit[2] c;
h a;
cx a, b;
// Alice codifica, agendo soltanto su a.

cx a, b;
h a;
c[1] = measure a;
c[0] = measure b;
```
```soluzione confronta=uscita
qubit a;
qubit b;
bit[2] c;
h a;
cx a, b;
// Cambia soltanto il segno relativo.
z a;
cx a, b;
h a;
c[1] = measure a;
c[0] = measure b;
```
```sbagliata
qubit a;
qubit b;
bit[2] c;
h a;
cx a, b;
x a;
cx a, b;
h a;
c[1] = measure a;
c[0] = measure b;
```
```suggerimento
Il primo bit è scritto nel segno fra i due termini.
```
