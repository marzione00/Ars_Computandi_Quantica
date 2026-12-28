---
titolo: Dai quanti all’ampiezza di probabilità
obiettivo: Ricostruire l’origine della nozione di ampiezza e calcolare l’interferenza fra due cammini.
simbolo: fenditure
slide: 96
fonti: M. Planck, Zur Theorie des Gesetzes der Energieverteilung im Normalspectrum, 1900 | M. Born, Zur Quantenmechanik der Stoßvorgänge, 1926 | C. Davisson, L. H. Germer, Diffraction of Electrons by a Crystal of Nickel, 1927 | P. G. Merli, G. F. Missiroli, G. Pozzi, On the Statistical Aspect of Electron Interference Phenomena, 1976 | Mermin, §1.6 | Haroche, Raimond, §2.2
---
Quando una particella può raggiungere un rivelatore lungo due cammini indistinguibili, la probabilità di rivelazione dipende dalla fase relativa delle ampiezze associate ai due percorsi. Questo fenomeno, osservato negli esperimenti di interferenza, permette di comprendere come la successione delle operazioni in un circuito quantistico modifichi la probabilità dei diversi esiti.

## L’origine dell’interpretazione probabilistica {#storia}

Nell’ottobre del 1900 Max Planck propose una formula corretta per lo spettro della radiazione emessa da un corpo caldo, e in dicembre riuscì a dedurla dividendo l’energia dei corpi che scambiano luce di frequenza $\nu$ in elementi di grandezza $h\nu$, dove $h$ è una costante di natura. Il significato che egli attribuiva a tale divisione è discusso nella parte sulle origini. Cinque anni più tardi Albert Einstein assegnò una struttura discreta alla luce stessa, e spiegò in questo modo l’effetto fotoelettrico. La luce, che per tutto l’Ottocento era stata descritta come un’onda in base alle prove fornite dall’interferenza, si presentava ora anche come un insieme di corpuscoli.

Fra il 1923 e il 1924 Louis de Broglie estese alla materia questa duplicità di descrizione, proponendo di associare a ogni particella di quantità di moto $p$ una lunghezza d’onda

$$\lambda = \frac{h}{p}.$$

La conferma giunse nel 1927, quando Clinton Davisson e Lester Germer osservarono che gli elettroni riflessi da un cristallo di nichel si distribuiscono secondo le direzioni previste per la diffrazione di un’onda. Quale grandezza oscillasse rimaneva tuttavia da stabilire. Erwin Schrödinger, che nel 1926 aveva scritto l’equazione di queste onde, le interpretò inizialmente come una distribuzione materiale di carica; nello stesso anno Max Born, studiando gli urti, riconobbe che l’intensità dell’onda in un punto determina la **probabilità** di trovarvi la particella. L’onda fu così intesa come uno strumento per calcolare probabilità, e il suo valore, un numero complesso, prese il nome di **ampiezza di probabilità**.

Una verifica diretta di questa lettura richiede particelle inviate una alla volta. Nel 1974 Pier Giorgio Merli, Gian Franco Missiroli e Giulio Pozzi registrarono a Bologna, in un esperimento pubblicato due anni dopo, con un microscopio elettronico, l’arrivo di singoli elettroni che avevano attraversato un dispositivo equivalente a due fenditure: ciascuno lasciava un punto isolato, e le frange si formavano per accumulo.

```figura nome=frange
Le posizioni di arrivo delle singole particelle sullo schermo posto dietro le due fenditure sono estratte dalla distribuzione teorica.
```

## La regola delle ampiezze {#regola}

Si consideri un evento che può realizzarsi in due modi. Se questi sono alternative classiche, di probabilità $p_1$ e $p_2$, la probabilità dell’evento è la loro somma. La teoria quantistica assegna invece a ciascun modo un’ampiezza complessa $A_1$ o $A_2$, e quando nessun elemento della situazione fisica permette di stabilire quale dei due si sia realizzato prescrive di sommare le ampiezze prima di calcolare il quadrato del modulo:

$$P = |A_1 + A_2|^2 = |A_1|^2 + |A_2|^2 + 2\,|A_1|\,|A_2| \cos\varphi,$$

dove $\varphi$ è la differenza fra gli argomenti dei due numeri complessi, detta **fase relativa**. I primi due termini riproducono il risultato classico, mentre il terzo, il **termine di interferenza**, può essere positivo o negativo, e nel secondo caso rende l’evento meno probabile di quanto sarebbe se uno dei due modi venisse impedito.

## Un interferometro {#interferometro}

L’apparato più semplice in cui la (2) si manifesta è costituito da un divisore, che ripartisce una particella fra due cammini, da un ritardo inserito su uno di essi e da un secondo divisore che li ricongiunge. Si indichino i due cammini con $\ket{0}$ e $\ket{1}$, e si rappresenti il divisore con la porta H, che agisce secondo le regole

$$H\ket{0} = \frac{\ket{0} + \ket{1}}{\sqrt{2}}, \quad H\ket{1} = \frac{\ket{0} - \ket{1}}{\sqrt{2}}.$$

Il segno negativo nella seconda è necessario affinché la probabilità complessiva si conservi per ogni stato in ingresso, come si dimostrerà nel modulo 2. Il ritardo moltiplica per $e^{i\varphi}$ l’ampiezza del cammino 1.

Partendo da $\ket{0}$, lo stato dopo il primo divisore e il ritardo è $(\ket{0} + e^{i\varphi}\ket{1})/\sqrt{2}$. Applicando di nuovo la (3) a ciascun termine e raccogliendo si ottiene

$$\frac{1 + e^{i\varphi}}{2}\ket{0} + \frac{1 - e^{i\varphi}}{2}\ket{1}.$$

L’ampiezza di ciascuna uscita è la somma di due contributi, uno per cammino, e il quadrato del modulo fornisce le probabilità

$$P(0) = \frac{1 + \cos\varphi}{2}, \quad P(1) = \frac{1 - \cos\varphi}{2}.$$

```figura nome=interferometro
Le colonne indicano le probabilità alle due uscite dell’interferometro al variare del ritardo relativo fra i cammini e alla chiusura di uno di essi.
```

Il programma seguente realizza l’apparato con un ritardo di 180°. Nella scheda **Interferenza** si possono seguire i due contributi a ciascuna uscita: per l’uscita 0 sono opposti e si elidono, per l’uscita 1 hanno lo stesso verso e si sommano.

```esempio vista=interference
// Realizza un interferometro con un ritardo di 180 gradi.

// Il qubit rappresenta la particella: 0 è il primo cammino, 1 il secondo.
qubit q;
// Il bit conserva l’uscita osservata.
bit c;
// Il primo divisore assegna la stessa ampiezza ai due cammini.
h q;
// Il ritardo moltiplica per −1 l’ampiezza del cammino 1.
p(pi) q;
// Il secondo divisore ricongiunge i cammini.
h q;
// Il rivelatore registra l’uscita, che è sempre la 1.
c = measure q;
```
```uscita
1 1
```

Il ritardo determina l’uscita pur lasciando invariata la probabilità di ciascun cammino, uguale a 1/2 prima e dopo la sua applicazione, giacché l’informazione contenuta nella fase diventa osservabile soltanto quando i cammini si ricongiungono.

Con un ritardo di 90° i due contributi sono perpendicolari nel piano complesso, il termine di interferenza si annulla e le uscite tornano equiprobabili.

```esempio vista=interference
// Realizza lo stesso apparato con un ritardo di 90 gradi.

// Il qubit rappresenta la particella, che entra sul cammino 0.
qubit q;
// Il bit conserva l’uscita osservata.
bit c;
// Il primo divisore assegna la stessa ampiezza ai due cammini.
h q;
// Il ritardo moltiplica per i l’ampiezza del cammino 1.
p(pi/2) q;
// Il secondo divisore ricongiunge i cammini.
h q;
// Le due uscite hanno la stessa probabilità.
c = measure q;
```
```uscita
0 1/2
1 1/2
```

L’esperimento delle due fenditure si descrive con la medesima formula, applicata a ogni punto dello schermo: la differenza di lunghezza fra i due percorsi varia con la posizione, e con essa la fase. Il laboratorio ne contiene una simulazione, nella quale si può anche attivare un rivelatore di cammino.

```esperimento nome=fenditure
```

## Somma delle probabilità e interferenza delle ampiezze {#classico}

Per confrontare l’interferometro con una macchina probabilistica si consideri un divisore classico che invia la particella a caso lungo uno dei due cammini. La coppia delle probabilità si trasforma allora mediante la matrice stocastica

$$S = \frac{1}{2}\pmatrix{1 & 1 \\ 1 & 1},$$

e una seconda applicazione della stessa matrice lascia inalterata la distribuzione $(1/2, 1/2)$. Poiché i suoi elementi sono non negativi, nessuna successione di divisori classici può rendere impossibile un’uscita raggiungibile da almeno uno dei cammini. La matrice della porta H possiede un elemento negativo, e due sue applicazioni consecutive riportano la particella con certezza sul cammino iniziale. La possibilità di sottrarre contributi, assente nella teoria classica delle probabilità, è utilizzata dagli algoritmi quantistici, nei quali le fasi sono disposte in modo che i cammini diretti verso le risposte errate si elidano.

La regola (2) vale finché i cammini restano indistinguibili. L’ultima lezione del modulo esamina la perdita di interferenza dovuta alla registrazione del percorso nel dispositivo di misura o nell’ambiente.

## Esercizio: Regolazione della fase in un interferometro {#tre_su_quattro}

Si scelga il ritardo in modo che l’uscita 0 abbia probabilità 3/4.

```inizio
qubit q;
bit c;
h q;
// L’angolo da modificare.
p(pi) q;
h q;
c = measure q;
```
```soluzione confronta=uscita
qubit q;
bit c;
h q;
// Il coseno di 60 gradi è 1/2, e per la (5) la probabilità vale (1 + 1/2)/2 = 3/4.
p(pi/3) q;
h q;
c = measure q;
```
```sbagliata
qubit q;
bit c;
h q;
p(pi/4) q;
h q;
c = measure q;
```
```suggerimento
Per la (5) deve risultare $1 + \cos\varphi = 3/2$.
```
```suggerimento
Il coseno vale $1/2$ per un angolo di 60 gradi, che nel programma si scrive `pi/3`.
```
