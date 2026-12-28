---
titolo: La codifica superdensa
obiettivo: Determinare come una coppia entangled condivisa consenta di trasmettere due bit mediante l’invio di un qubit e interpretare il risultato in termini di entropia.
simbolo: busta
slide: 46
fonti: C. H. Bennett, S. J. Wiesner, Communication via One- and Two-Particle Operators on Einstein–Podolsky–Rosen States, 1992 | K. Mattle e altri, Dense Coding in Experimental Quantum Communication, 1996 | Mermin, §6.4 | Wilde, §§6.2, 11.4
---
In assenza di entanglement condiviso, il teorema di Holevo discusso nel modulo 1 limita a un bit l’informazione classica accessibile al destinatario di un singolo qubit. Nel 1992 Charles Bennett e Stephen Wiesner dimostrarono che, se mittente e destinatario dispongono già di una coppia di qubit in uno stato massimamente entangled, l’invio di un solo qubit permette di comunicare due bit. Il protocollo di **codifica superdensa**, realizzato con fotoni nel 1996, offre un esempio di impiego dell’entanglement come risorsa di comunicazione.

## Quattro stati ortogonali {#quattro}

Alice e Bob condividono la coppia di Bell $(\ket{00} + \ket{11})/\sqrt{2}$, il cui primo qubit, `a`, è in possesso di Alice e il secondo, `b`, di Bob. Agendo sul solo qubit `a`, Alice può trasformare la coppia in ciascuno dei quattro stati seguenti.

| Messaggio | Operazione | Stato della coppia |
|---|---|---|
| 00 | nessuna | $(\ket{00} + \ket{11})/\sqrt{2}$ |
| 01 | X | $(\ket{10} + \ket{01})/\sqrt{2}$ |
| 10 | Z | $(\ket{00} - \ket{11})/\sqrt{2}$ |
| 11 | X, poi Z | $(\ket{01} - \ket{10})/\sqrt{2}$ |

I quattro stati, detti **stati di Bell**, sono ortogonali e formano una base dello spazio dei due qubit. Il secondo bit del messaggio determina la parità, uguale o diversa, dei valori dei due qubit; il primo determina il segno relativo.

Alice invia poi a Bob il qubit `a`. Bob, che possiede ora l’intera coppia, applica le inverse delle porte che l’avevano preparata, trasformando gli stati di Bell in quelli della base computazionale, e legge i due bit.

```figura nome=superdensa
Per trasmettere il messaggio 11 mediante la coppia entangled già condivisa, il mittente invia un solo qubit attraverso il canale.
```

```esempio vista=amplitudes
// Trasmette il messaggio 11 mediante la codifica superdensa.

// Il qubit è in possesso di Alice.
qubit a;
// Il qubit è in possesso di Bob.
qubit b;
// Due bit conservano la lettura di Bob.
bit[2] c;
// Comincia la preparazione della coppia condivisa.
h a;
// Completa la coppia di Bell.
cx a, b;
// I due qubit vengono separati.
barrier a, b;
// Alice codifica il secondo bit, che modifica la parità.
x a;
// Alice codifica il primo bit, che modifica il segno.
z a;
// Alice invia il proprio qubit a Bob.
barrier a, b;
// Bob inverte la seconda operazione della preparazione.
cx a, b;
// Bob inverte la prima.
h a;
// Bob legge il primo bit del messaggio.
c[1] = measure a;
// Bob legge il secondo bit.
c[0] = measure b;
```
```uscita
11 1
```

Prima dell’arrivo di `a` il qubit di Bob, considerato separatamente, dà i due esiti con uguale probabilità qualunque operazione Alice abbia eseguito. Il messaggio si trova nella correlazione fra i due qubit, e risulta inaccessibile anche a chi intercettasse `a` senza possedere `b`.

## Il bilancio dell’entropia {#entropia}

La grandezza che descrive questa situazione è l’**entropia di von Neumann** $S$, l’analogo quantistico dell’entropia di Shannon incontrata nel modulo 0. Se un qubit ha sulla sfera di Bloch una freccia di lunghezza $\ell$, la sua entropia è

$$S = -\frac{1 + \ell}{2}\log_2\frac{1 + \ell}{2} - \frac{1 - \ell}{2}\log_2\frac{1 - \ell}{2},$$

nulla per uno stato della superficie e uguale a 1 bit al centro. Per la coppia di Bell $S(AB) = 0$, poiché lo stato complessivo è determinato, e $S(A) = S(B) = 1$. L’entropia condizionata

$$S(A|B) = S(AB) - S(B)$$

vale quindi $-1$. Nella teoria classica essa misura l’incertezza su $A$ che rimane quando si conosce $B$, e non può essere negativa; un valore negativo indica che la correlazione supera quelle possibili fra sistemi classici.

Con una coppia generica la capacità del protocollo, cioè il massimo numero di bit trasmissibili in media per ogni qubit inviato, è

$$C = \log_2 2 - S(A|B) = 1 - S(A|B).$$

Essa vale 1 bit per una coppia priva di entanglement, in accordo con il teorema di Holevo, e 2 bit per una coppia di Bell. Il programma seguente prepara una coppia intermedia.

```esempio vista=bonds
// Prepara una coppia di qubit debolmente entangled.

// Il qubit è il primo della coppia.
qubit a;
// Il qubit è il secondo della coppia.
qubit b;
// Assegna al primo qubit ampiezze molto diverse fra loro.
ry(pi/5) a;
// Rende i due qubit entangled, in misura limitata dalla piccolezza della seconda ampiezza.
cx a, b;
```
```uscita
00 0.904508
11 0.095492
```

La scheda **Legami** indica $S(A|B) \approx -0{,}45$, e la (3) una capacità di circa 1,45 bit.

## Capacità di comunicazione con bit casuali condivisi {#classico}

Una coppia di bit casuali identici, distribuita in anticipo ad Alice e a Bob, è la risorsa classica più simile a una coppia di Bell. Essa è molto utile per la segretezza, poiché costituisce una chiave per il cifrario di Vernam, e del tutto inutile per la capacità: un canale che trasporti un bit per volta continua a trasportarne uno, qualunque informazione i due abbiano condiviso prima di conoscere il messaggio. L’entanglement accresce invece la capacità del canale quantistico, e svolge al tempo stesso la funzione di chiave.

Il raddoppio non contraddice i principi della teoria dell’informazione, giacché i qubit che raggiungono Bob sono complessivamente due. Uno di essi può tuttavia essere inviato prima che il messaggio esista, in un momento in cui il canale è libero, e in questo consiste il vantaggio.

## Esercizio: Il messaggio 10 {#messaggio_10}

Si completi la codifica di Alice affinché Bob legga 10. Si agisca soltanto su `a` nello spazio indicato, lasciando invariato il resto del circuito.

```inizio
qubit a;
qubit b;
bit[2] c;
h a;
cx a, b;
// La codifica, che agisce sul solo qubit a.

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
// Il messaggio 10 richiede il solo cambio del segno relativo.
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
```sbagliata
qubit a;
qubit b;
bit[2] c;
x a;
c[1] = measure a;
c[0] = measure b;
```
```regola dopo=2 bersaglio=a
Mantieni la preparazione e la lettura del circuito iniziale. Inserisci la codifica sul solo qubit a.
```
```suggerimento
Il primo bit del messaggio corrisponde al segno fra i due termini della coppia.
```
