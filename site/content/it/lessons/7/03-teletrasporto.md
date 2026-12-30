---
titolo: Il teletrasporto quantistico
obiettivo: Ricavare dalle misure di Alice le correzioni di Bob e distinguere lo stato condizionato all’esito dallo stato accessibile prima della comunicazione.
simbolo: teletrasporto
fonti: C. H. Bennett e altri, Teleporting an Unknown Quantum State via Dual Classical and Einstein–Podolsky–Rosen Channels, 1993 | D. Bouwmeester e altri, Experimental Quantum Teleportation, 1997 | D. Boschi e altri, Experimental Realization of Teleporting an Unknown Pure Quantum State, 1998 | Mermin, §6.5 | Wilde, §6.2
---
Nella codifica superdensa Alice invia il proprio qubit della coppia di Bell e Bob, misurando la coppia, legge due bit. Nel **teletrasporto** la misura congiunta spetta ad Alice, che la esegue sul proprio qubit della coppia e sul qubit di cui vuole trasferire lo stato. Conosciuti i due bit che Alice gli comunica, Bob può riprodurre lo stato sul proprio qubit, anche se nessuno dei due interlocutori ne conosce le ampiezze.

Charles Bennett, Gilles Brassard, Claude Crépeau, Richard Jozsa, Asher Peres e William Wootters descrissero il protocollo nel 1993. Fra le prime realizzazioni con fotoni figurano quelle pubblicate nel 1997 dal gruppo di Anton Zeilinger a Innsbruck e nel 1998 dal gruppo di Francesco De Martini a Roma.

## Stato di Bob condizionato all’esito della misura di Bell {#protocollo}

Sia $\ket{\psi} = \alpha\ket{0} + \beta\ket{1}$ lo stato da trasferire, inizialmente sul qubit `m` di Alice. Alice dispone anche di `a`, mentre l’altro membro della coppia di Bell, `b`, si trova presso Bob. Indichiamo con $\ket{B_{ij}}$ lo stato che nella tabella della lezione 7.2 corrisponde al messaggio di cifre i e j. Sviluppando lo stato iniziale nella base di Bell dei due qubit `m` e `a` di Alice si ottiene

$$\ket{\psi}_m \ket{B_{00}}_{ab} = \frac{1}{2} \sum_{i,j} \ket{B_{ij}}_{ma} \otimes X^j Z^i \ket{\psi}_b.$$

Per verificare la (1) si raggruppino i quattro termini del prodotto a sinistra secondo la parità delle prime due cifre. La somma dei due stati di Bell di parità pari isola il termine 00 e la loro differenza isola 11. Per la parità dispari, le stesse combinazioni isolano 01 e 10. Raccogliendo i coefficienti di ciascuno stato di Bell si ricavano le due ampiezze del qubit di Bob per l’esito corrispondente.

I quattro termini a destra nella (1) hanno norma 1/2, per cui ogni esito della misura di Alice ha probabilità 1/4. Condizionato a un dato esito, lo stato di Bob è $X^j Z^i \ket{\psi}$. Ricevuti i bit $i$ e $j$, Bob può annullare le trasformazioni nell’ordine inverso a quello in cui agiscono nel prodotto. Applica prima $X$ se $j = 1$ e poi $Z$ se $i = 1$, recuperando così $\ket{\psi}$.

```figura nome=teletrasporto
Per l’esito 10 la prima ampiezza del qubit b coincide con quella dello stato da trasferire e la seconda ha segno opposto. Ricevuti i due bit rappresentati nel riquadro verde, Bob applica Z e ripristina il segno originario.
```

Per misurare nella base di Bell, Alice applica una CNOT con controllo `m` e bersaglio `a`, poi una H a `m` e infine misura entrambi i qubit nella base di calcolo. Nel programma una rotazione prepara lo stato di ampiezze 3/5 e 4/5. La conoscenza di questa rotazione permette a chi esegue la simulazione di verificare il trasferimento.

Il teletrasporto si conclude con le correzioni di Bob. Le ultime due istruzioni verificano il risultato applicando a `b` la rotazione inversa e misurando il qubit nella base di calcolo. Se il trasferimento è esatto, la rotazione riporta il qubit nello stato zero per ciascuno dei quattro esiti di Alice.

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

Nella tabella le prime due cifre riportano l’esito comunicato da Alice e la terza il risultato `r` della verifica. La riga 100, per esempio, riunisce in un’unica stringa l’esito 10 della figura e lo zero ottenuto dopo la rotazione inversa.

Nella scheda **Sfere** si confronti la direzione del vettore di `m` subito dopo la preparazione con quella del vettore di `b` fra le correzioni e la verifica. Al passo 9 il vettore di `b` ha la direzione che quello di `m` aveva al passo 1. A questo punto la misura di Alice ha già lasciato `m` in uno stato della base di calcolo.

## Matrice densità di Bob prima della comunicazione classica {#due_bit}

In assenza dei due bit di Alice, la matrice densità del qubit di Bob si ottiene mediando con pesi uguali a 1/4 le quattro matrici densità associate ai termini della (1). A parità di secondo bit, i due valori del primo danno termini fuori diagonale di segno opposto, che si cancellano. Lo scambio delle ampiezze dovuto alla X fa sì che, mediando sui valori del secondo bit, entrambi gli elementi diagonali valgano 1/2.

Si ottiene dunque lo stesso stato misto per ogni stato di ingresso $\ket{\psi}$. Prima di ricevere i due bit, Bob ottiene quindi la stessa distribuzione degli esiti per ogni possibile stato di ingresso, qualsiasi misura locale scelga di eseguire. Il teletrasporto richiede la comunicazione classica e non consente di inviare segnali a velocità superiore a quella della luce.

Per confrontare i due protocolli conviene distinguere la coppia di Bell distribuita in anticipo da ciò che Alice invia dopo aver scelto il messaggio o lo stato da trasferire.

| Protocollo | Risorse consumate | Risultato |
|---|---|---|
| codifica superdensa | una coppia di Bell, un qubit inviato | due bit trasmessi |
| teletrasporto | una coppia di Bell, due bit inviati | un qubit trasmesso |

Ogni riga indica quali risorse permettono di simulare un canale, nel senso discusso da Wilde. Nella seconda, per esempio, la coppia di Bell e due usi di un canale classico da un bit permettono di simulare un uso di un canale ideale per un qubit. La misura congiunta consuma la coppia, per cui una nuova trasmissione richiede una nuova coppia condivisa.

## Scambio di entanglement e teletrasporto di porte {#applicazioni}

Se `m` appartiene a un’altra coppia di Bell, il trasferimento dello stato preserva anche le correlazioni con l’altro membro della coppia, che ora risulta entangled con `b`. Nel primo esempio della raccolta i due qubit agli estremi della linea acquistano così correlazioni pur senza avere interagito fra loro. Su questo scambio di entanglement si fonda l’impiego dei **ripetitori quantistici** per collegare tratti di linea lungo i quali si sono distribuite coppie indipendenti.

Nel calcolo con correzione degli errori si può incorporare la porta da eseguire nella preparazione di uno stato ausiliario. Una misura congiunta sul dato e su parte dell’ausiliario, seguita dalle correzioni determinate dall’esito, restituisce sul registro di uscita lo stato trasformato dalla porta. Per alcune porte, fra cui la T, parte del lavoro può quindi svolgersi prima che sia disponibile il dato, preparando e verificando gli stati ausiliari.

## Distribuzione dei bit pubblici nel teletrasporto e nel cifrario di Vernam {#classico}

Nel cifrario di Vernam della lezione 0.5, Alice somma modulo due al bit $m$ del messaggio un bit $k$ uniforme, indipendente dal messaggio e già condiviso con Bob. Il bit trasmesso $m \oplus k$ vale zero o uno con la stessa probabilità per entrambi i valori del messaggio. Bob recupera $m$ sommando di nuovo modulo due il bit $k$ che ha conservato.

Nell’identità $m = (m \oplus k) \oplus k$ il destinatario combina il bit pubblico con il bit di cui già dispone. Anche nel teletrasporto la distribuzione dei dati pubblici è indipendente dallo stato iniziale. I due bit comunicati da Alice indicano a Bob quale delle quattro trasformazioni della (1) debba invertire.

## Esercizio: Correzioni con controllo quantistico e misura rinviata {#rinviata}

Si supponga che i tre qubit si trovino nello stesso laboratorio e che si possano applicare porte congiunte. Rinviando la misura di `m` e `a`, si usino questi due qubit come controlli delle correzioni su `b`. Si inseriscano le due porte lasciando invariate le istruzioni già presenti. Il correttore esamina l’azione delle porte su stati diversi del bersaglio per ciascuna delle quattro configurazioni dei controlli.

Nel protocollo a distanza l’interazione diretta fra i qubit di Alice e quello di Bob è sostituita dalla comunicazione dei due bit classici.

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
Si conservino le istruzioni già presenti e si verifichi l’azione delle correzioni su `b` per ogni stato di ingresso e per ciascuna coppia di valori di `m` e `a`.
```
```suggerimento
Se si rinvia la misura di `a`, il controllo classico di `if (c[0] == 1) x b;` si traduce in una porta `cx` con controllo `a` e bersaglio `b`. Si individui allo stesso modo il qubit che controlla la correzione del segno.
```
