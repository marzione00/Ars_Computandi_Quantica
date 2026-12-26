---
titolo: Stati prodotto e stati entangled
obiettivo: Riconoscere uno stato che non si divide in parti.
simbolo: legami
slide: 449
fonti: Mermin, §1.5 | Wilde, §3.6
---
Alcuni stati di due qubit sono il prodotto di due stati singoli. Altri non lo sono, comunque si scelgano i due fattori: si chiamano **entangled**. L’esempio più semplice è la coppia di Bell,

$$\frac{\ket{00} + \ket{11}}{\sqrt{2}}.$$

Per scriverla come prodotto servirebbero $ac = bd = 1/\sqrt{2}$ e $ad = bc = 0$. Le ultime due uguaglianze annullano almeno uno dei numeri richiesti dalle prime, quindi i fattori non esistono.

```esempio vista=bonds
// Una coppia di Bell.

// Il primo qubit.
qubit a;
// Il secondo qubit.
qubit b;
// a in una sovrapposizione: per ora i due qubit sono indipendenti.
h a;
// In ciascun termine b prende il valore di a: nasce il legame.
cx a, b;
```
```uscita
00 1/2
11 1/2
```

Segui il programma nella scheda **Legami**. Dopo la `h` l’entropia di entrambi i qubit è zero: ciascuno ha uno stato proprio. Dopo la `cx` vale 1 bit per ciascuno, il massimo possibile, mentre l’entropia della coppia resta zero. Si conosce tutto dell’insieme e niente delle parti: nel mondo classico non accade.

## Una correlazione diversa {#correlazione}

Due monete incollate mostrano sempre la stessa faccia. La coppia di Bell fa di più: i risultati coincidono anche se entrambi i qubit vengono letti dopo una porta H, cioè ponendo una domanda diversa.

```esempio vista=interference
// Una coppia di Bell letta nella base di H.

// Il primo qubit della coppia.
qubit a;
// Il secondo qubit della coppia.
qubit b;
// I due esiti.
bit[2] c;
// Una sovrapposizione su a.
h a;
// Il legame con b: lo stato è 00 + 11.
cx a, b;
// Ruota a: la lettura riguarderà la base di H.
h a;
// La stessa rotazione su b.
h b;
// Legge a: l’esito è casuale.
c[1] = measure a;
// Legge b: l’esito è uguale a quello di a.
c[0] = measure b;
```
```uscita
00 1/2
11 1/2
```

Nella scheda **Interferenza** si vede perché: i contributi agli stati 01 e 10 si cancellano a due a due. Una miscela classica di 00 e 11 non ha questa cancellazione e darebbe i quattro esiti con la stessa frequenza.

## Esercizio: L’altra parità {#parita}

Prepara lo stato $(\ket{01} + \ket{10})/\sqrt{2}$.

```inizio
qubit a;
qubit b;
// Scrivi qui le porte.
```
```soluzione confronta=stato
qubit a;
qubit b;
// Una coppia di Bell con b invertito.
h a;
cx a, b;
x b;
```
```sbagliata
qubit a;
qubit b;
h a;
z a;
cx a, b;
x b;
```
```suggerimento
Parti dalla coppia di Bell: quale porta su un solo qubit cambia 00 in 01 e 11 in 10?
```
