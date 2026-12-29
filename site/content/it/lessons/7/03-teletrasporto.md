---
titolo: Il teletrasporto quantistico
obiettivo: Ricavare dalle misure di Alice le correzioni di Bob e distinguere lo stato condizionato all’esito dallo stato accessibile prima della comunicazione.
simbolo: teletrasporto
fonti: C. H. Bennett e altri, Teleporting an Unknown Quantum State via Dual Classical and Einstein–Podolsky–Rosen Channels, 1993 | D. Bouwmeester e altri, Experimental Quantum Teleportation, 1997 | D. Boschi e altri, Experimental Realization of Teleporting an Unknown Pure Quantum State, 1998 | Mermin, §6.5 | Wilde, §6.2
---
Nella codifica superdensa, una volta condivisa la coppia di Bell, Alice invia un qubit e Bob ricava due bit da una misura congiunta. Nel **teletrasporto** è Alice a eseguire la misura congiunta, sul proprio qubit della coppia e su un terzo qubit di cui intende trasferire lo stato. I due bit con cui comunica l’esito consentono a Bob di riprodurre quello stato sul proprio qubit, anche quando nessuno dei due ne conosce le ampiezze.

Charles Bennett, Gilles Brassard, Claude Crépeau, Richard Jozsa, Asher Peres e William Wootters descrissero il protocollo nel 1993. Le prime realizzazioni con fotoni furono pubblicate nel 1997 dal gruppo di Anton Zeilinger a Innsbruck e nel 1998 da quello di Francesco De Martini a Roma.

## Misura di Bell e correzioni sul qubit di Bob {#protocollo}

Sia $\ket{\psi} = \alpha\ket{0} + \beta\ket{1}$ lo stato del qubit `m` da trasferire. Alice possiede anche il qubit `a` della coppia di Bell, mentre Bob dispone di `b`. Nella tabella di 7.2 si indichi con $\ket{B_{ij}}$ lo stato della riga corrispondente al messaggio di cifre i e j. Sviluppando il prodotto iniziale nella base di Bell dei qubit `m` e `a` si ottiene

$$\ket{\psi}_m \ket{B_{00}}_{ab} = \frac{1}{2} \sum_{i,j} \ket{B_{ij}}_{ma} \otimes X^j Z^i \ket{\psi}_b.$$

Per verificare la (1) si possono raggruppare i quattro termini del prodotto iniziale secondo la parità delle prime due cifre. Le coppie 00 e 11 si esprimono mediante la somma e la differenza dei due stati di Bell di parità pari, mentre per 01 e 10 si usano i due stati di parità dispari.

Poiché i quattro termini a destra hanno norma 1/2, ogni esito della misura di Alice ha probabilità 1/4. Per un dato esito lo stato di Bob è $X^j Z^i \ket{\psi}$. Ricevuti i bit $i$ e $j$, Bob inverte le operazioni nell’ordine opposto a quello in cui agiscono nel prodotto. Applica quindi $X$ se $j = 1$ e poi $Z$ se $i = 1$, recuperando $\ket{\psi}$.

```figura nome=teletrasporto
Per l’esito 10 la misura di Alice lascia sul qubit b lo stato iniziale con il segno della seconda ampiezza invertito. Il riquadro verde trasporta i due bit da Alice a Bob, che applica Z e ripristina il segno originario.
```

Alice realizza la misura di Bell applicando una CNOT da `m` ad `a`, poi H a `m` e infine misurando i due qubit nella base di calcolo. Nel programma lo stato da trasferire ha ampiezze 3/5 e 4/5. La rotazione che lo prepara è nota a chi esegue la simulazione e serve anche a verificare il risultato.

Il teletrasporto termina con le correzioni di Bob. Le ultime due istruzioni costituiscono una prova separata, nella quale si applica al qubit `b` l’inversa della preparazione e lo si misura. Se lo stato è stato trasferito correttamente, l’ultima cifra di ogni esito è zero.

```esempio vista=spheres
// Il circuito trasferisce da m a b lo stato di ampiezze 3/5 e 4/5.

// Il qubit m contiene lo stato da trasferire.
qubit m;
// Alice dispone del qubit a della coppia di Bell.
qubit a;
// Bob dispone del qubit b della stessa coppia.
qubit b;
// Il registro c conserva i due bit che Alice comunica a Bob.
bit[2] c;
// Il bit r registra l’esito della verifica finale.
bit r;
// La rotazione prepara su m lo stato scelto per la verifica.
ry(2 * arccos(0.6)) m;
// La porta H prepara a nello stato più.
h a;
// La CNOT completa la preparazione della coppia di Bell su a e b.
cx a, b;
// La barriera separa la preparazione dalle operazioni locali dei due interlocutori.
barrier m, a, b;
// Alice trasferisce su a la parità delle cifre di m e a.
cx m, a;
// La porta H rende misurabile su m il segno relativo della componente di Bell.
h m;
// Alice registra in c[1] il bit relativo al segno.
c[1] = measure m;
// Alice registra in c[0] la parità.
c[0] = measure a;
// Se la parità comunicata è dispari, Bob scambia le due ampiezze del proprio qubit.
if (c[0] == 1) x b;
// Se c[1] vale uno, Bob cambia il segno della seconda ampiezza.
if (c[1] == 1) z b;
// Per verificare il trasferimento si applica a b l’inversa della rotazione iniziale.
ry(-2 * arccos(0.6)) b;
// La misura di verifica dà zero per ciascuno dei quattro esiti di Alice.
r = measure b;
```
```uscita
000 1/4
010 1/4
100 1/4
110 1/4
```

Nella tabella le prime due cifre sono quelle comunicate da Alice e la terza è il valore di `r`. Per esempio, la riga 100 corrisponde all’esito 10 della figura e alla verifica riuscita. Nella scheda **Sfere** si confronti la direzione iniziale del vettore di `m` con quella del vettore di `b` subito dopo le correzioni, prima della rotazione di verifica. A quel punto `m` si trova già in uno stato della base di calcolo, cosicché del qubit iniziale non rimane una seconda copia.

## Stato locale di Bob prima dell’arrivo dei due bit {#due_bit}

Per descrivere il qubit di Bob senza conoscere l’esito di Alice occorre prendere la media delle quattro matrici densità associate ai termini della (1), con peso 1/4 ciascuna. I termini fuori diagonale si cancellano a coppie per effetto dei segni opposti. Lo scambio fra le due ampiezze rende uguali i termini diagonali, entrambi pari a 1/2.

Lo stato misto risultante è indipendente da $\ket{\psi}$. Bob può dunque eseguire una misura prima di ricevere i due bit, ma la distribuzione degli esiti non contiene informazioni sullo stato da trasferire. La necessità della comunicazione classica esclude la trasmissione di segnali a velocità superiore a quella della luce.

Il confronto fra i due protocolli richiede di distinguere la coppia distribuita in anticipo dal sistema che attraversa il canale dopo la scelta del messaggio o dello stato.

| Protocollo | Risorse consumate | Risultato |
|---|---|---|
| codifica superdensa | una coppia di Bell, un qubit inviato | due bit trasmessi |
| teletrasporto | una coppia di Bell, due bit inviati | un qubit trasmesso |

Ciascuna riga esprime una relazione fra risorse nel senso discusso da Wilde. Per esempio, un canale classico capace di trasmettere due bit, insieme con una coppia di Bell, permette di simulare un uso di un canale ideale per un qubit. La coppia viene consumata e per ripetere l’operazione occorre distribuirne un’altra.

## Scambio di entanglement e applicazione di porte mediante teletrasporto {#applicazioni}

Se il qubit `m` è parte di una seconda coppia di Bell, le operazioni di Alice e Bob trasferiscono a `b` anche le correlazioni con l’altro membro della coppia. Nel primo esempio della raccolta i due qubit estremi diventano così entangled pur senza aver interagito fra loro. Lo scambio di entanglement permette ai **ripetitori quantistici** di collegare tratti di una linea sui quali siano già state distribuite coppie indipendenti.

Nel calcolo con correzione degli errori si può preparare separatamente uno stato ausiliario che dipende dalla porta da eseguire. Una misura congiunta sul dato e su parte dell’ausiliario, seguita dalle correzioni associate all’esito, trasferisce il dato trasformato sul registro di uscita. Per alcune porte, fra cui la T, si può così concentrare parte del lavoro nella preparazione e nella verifica degli stati ausiliari.

## Comunicazione pubblica nel teletrasporto e nel cifrario di Vernam {#classico}

Nel cifrario di Vernam della lezione 0.5, Alice combina il bit $m$ del messaggio con un bit $k$ uniforme, indipendente dal messaggio e condiviso in anticipo con Bob. Il valore trasmesso $m \oplus k$ assume i valori zero e uno con la stessa probabilità, qualunque sia il messaggio. Bob recupera $m$ sommando di nuovo modulo due il bit $k$ che ha conservato.

L’identità $m = (m \oplus k) \oplus k$ chiarisce il ruolo della correlazione iniziale. Come nel teletrasporto, il dato pubblico preso da solo ha la stessa distribuzione per ogni ingresso e determina l’operazione che il destinatario deve eseguire. Nel caso quantistico le quattro alternative della (1) richiedono due bit per specificare le correzioni.

## Esercizio: Correzioni controllate prima della misura {#rinviata}

Si supponga di poter agire con porte congiunte sui tre qubit nello stesso laboratorio. Invece di misurare subito `m` e `a`, si usino questi qubit come controlli delle correzioni su `b`. Si completi il circuito lasciando invariate le altre istruzioni. Il controllo della soluzione verifica l’azione su stati diversi del bersaglio per ciascuna coppia di valori dei controlli.

Questa variante richiede che i qubit di Alice possano interagire con quello di Bob. Nel protocollo a distanza, invece, Bob riceve soltanto i due bit classici.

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
// Si inseriscano le due correzioni controllate sul qubit b.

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
// Il qubit a controlla lo scambio delle ampiezze e m il cambiamento di segno.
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
```sbagliata
qubit m;
qubit a;
qubit b;
bit r;
r = measure b;
```
```regola dopo=5 bersaglio=b controlli="m a"
Si conservino le istruzioni iniziali. Le correzioni devono agire su b per ogni stato di ingresso e per ciascuna coppia di valori di m e a.
```
```suggerimento
Se si rinvia la misura di `a`, all’istruzione `if (c[0] == 1) x b;` corrisponde una porta `cx` con controllo `a` e bersaglio `b`. Si applichi lo stesso criterio alla correzione del segno.
```
