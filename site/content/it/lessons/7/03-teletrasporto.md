---
titolo: Teletrasporto
obiettivo: Trasferire uno stato ignoto con una coppia di Bell e due bit.
simbolo: teletrasporto
fonti: Mermin, §6.5 | Wilde, §6.2
---
Alice ha un qubit in uno stato che non conosce e vuole consegnarlo a Bob. Misurarlo lo rovinerebbe, copiarlo è impossibile: una porta che duplicasse ogni stato non sarebbe lineare. Con una coppia di Bell condivisa e due bit classici lo stato può invece passare al qubit di Bob.

Alice esegue sul proprio qubit `m` e sulla sua metà della coppia, `a`, la stessa lettura congiunta che Bob usa nella codifica superdensa. I due esiti sono casuali e non dicono nulla dello stato. Dicono però quale correzione deve fare Bob.

```esempio vista=spheres
// Teletrasporto dello stato 3/5 |0⟩ + 4/5 |1⟩.

// Il qubit che porta lo stato.
qubit m;
// La metà della coppia che resta ad Alice.
qubit a;
// La metà di Bob.
qubit b;
// I due bit che Alice comunica.
bit[2] c;
// Il bit del controllo finale.
bit r;
// Lo stato da trasferire.
ry(2 * arccos(0.6)) m;
// La coppia condivisa: una sovrapposizione su a…
h a;
// …e il legame con b.
cx a, b;
// Da qui Alice e Bob sono lontani.
barrier m, a, b;
// Alice confronta m con la sua metà della coppia.
cx m, a;
// Porta la base di Bell su quella di lettura.
h m;
// Il primo bit: riguarda il segno.
c[1] = measure m;
// Il secondo bit: riguarda il valore.
c[0] = measure a;
// Bob riceve i due bit e corregge il valore.
if (c[0] == 1) x b;
// Corregge il segno.
if (c[1] == 1) z b;
// Controllo: disfa la preparazione su b.
ry(-2 * arccos(0.6)) b;
// L’esito deve essere sempre 0.
r = measure b;
```
```uscita
000 1/4
010 1/4
100 1/4
110 1/4
```

L’ultima cifra è il controllo e vale sempre 0. Seguendo il programma nella scheda **Sfere** si vede la freccia di `m` ricomparire su `b` dopo le correzioni, qualunque esito venga estratto. Alla fine `m` si trova in uno stato di base: l’originale non esiste più, e nessuna copia è stata fatta.

## Perché serve il telefono {#due_bit}

Prima di ricevere i due bit, Bob ha uno stato misto, uguale per qualunque stato di partenza. Il trasferimento si completa soltanto quando arriva il messaggio classico, che viaggia al più alla velocità della luce.

La codifica superdensa e il teletrasporto sono lo stesso circuito percorso nei due versi. La prima usa una coppia e un qubit inviato per trasferire due bit; il secondo una coppia e due bit inviati per trasferire un qubit.

Teletrasportando metà di una coppia entangled si trasferisce anche il legame: due qubit che non si sono mai incontrati diventano entangled. Su questa idea si basano i ripetitori quantistici.

## Esercizio: Correggere senza misurare {#rinviata}

Le correzioni possono dipendere direttamente dai qubit di Alice, con porte controllate al posto delle misure. Completa il circuito: `b` deve ricevere lo stato di `m`.

```inizio
qubit m;
qubit a;
qubit b;
bit r;
ry(2 * arccos(0.6)) m;
h a;
cx a, b;
cx m, a;
h m;
// Le due correzioni, senza misure.

ry(-2 * arccos(0.6)) b;
r = measure b;
```
```soluzione confronta=uscita
qubit m;
qubit a;
qubit b;
bit r;
ry(2 * arccos(0.6)) m;
h a;
cx a, b;
cx m, a;
h m;
// Il bit di a comanda la X, quello di m la Z.
cx a, b;
cz m, b;
ry(-2 * arccos(0.6)) b;
r = measure b;
```
```sbagliata
qubit m;
qubit a;
qubit b;
bit r;
ry(2 * arccos(0.6)) m;
h a;
cx a, b;
cx m, a;
h m;
cx a, b;
ry(-2 * arccos(0.6)) b;
r = measure b;
```
```suggerimento
`if (c[0] == 1) x b;` dopo la misura di `a` equivale a una porta con controllo `a`.
```
