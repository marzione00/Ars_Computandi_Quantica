---
titolo: La codifica superdensa
obiettivo: Ricavare i due bit del messaggio dai risultati di una misura nella base di Bell e calcolare la capacità del protocollo per una coppia in uno stato puro.
simbolo: busta
slide: 46
fonti: C. H. Bennett, S. J. Wiesner, Communication via One- and Two-Particle Operators on Einstein–Podolsky–Rosen States, 1992 | K. Mattle e altri, Dense Coding in Experimental Quantum Communication, 1996 | Mermin, §6.4 | Wilde, §§6.2, 11.4
---
Nel caso discusso nella lezione 1.2, Bob dispone soltanto del qubit che Alice gli invia e il teorema di Holevo limita a un bit l’informazione che può ricavarne. Se Alice e Bob condividono una coppia di Bell prima della scelta del messaggio, Bob ha a disposizione per la misura anche il proprio qubit della coppia.

Nel 1992 Charles Bennett e Stephen Wiesner dimostrarono che, misurando congiuntamente i due qubit, Bob può leggere un messaggio di due bit benché Alice gli abbia inviato un solo qubit. La **codifica superdensa** permette così di distinguere quattro messaggi nel caso ideale. Nell’esperimento con fotoni pubblicato nel 1996, Klaus Mattle e i suoi collaboratori riuscirono a distinguerne tre.

## Parità e segno relativo nella base di Bell {#quattro}

Una sorgente distribuisce la coppia di Bell $(\ket{00} + \ket{11})/\sqrt{2}$ prima che Alice scelga il messaggio. Nella tabella la prima cifra di ciascun termine si riferisce al qubit `a` di Alice, la seconda al qubit `b` di Bob. Per codificare i due bit del messaggio Alice interviene soltanto su `a`.

| Messaggio | Operazione | Stato della coppia |
|---|---|---|
| 00 | nessuna | $(\ket{00} + \ket{11})/\sqrt{2}$ |
| 01 | X | $(\ket{10} + \ket{01})/\sqrt{2}$ |
| 10 | Z | $(\ket{00} - \ket{11})/\sqrt{2}$ |
| 11 | X, poi Z | $(\ket{01} - \ket{10})/\sqrt{2}$ |

La parità di ciascun termine dipende dal secondo bit del messaggio. Quando vale zero le due cifre sono uguali, quando vale uno sono diverse. Il primo bit determina il segno relativo fra i termini, positivo per zero e negativo per uno.

Due righe di parità diversa sono ortogonali perché non hanno termini in comune. Per le due righe della stessa parità i contributi al prodotto scalare sono uguali in modulo e opposti in segno. I quattro **stati di Bell** formano dunque una base ortonormale dello spazio dei due qubit.

Ricevuto `a`, Bob lo usa come controllo di una CNOT con bersaglio `b`. La seconda cifra diventa così la somma modulo due delle cifre iniziali e registra la parità comune ai due termini della riga. Il segno relativo determina se il qubit `a` si trova nello stato più o nello stato meno. Con una H su `a` Bob trasforma questi stati rispettivamente in zero e uno e può leggere il primo bit del messaggio su `a` e il secondo su `b`.

```figura nome=superdensa
L’arco unisce i qubit della coppia di Bell distribuita prima della codifica. Per comunicare 11 Alice applica prima X e poi Z, come indica il prodotto ZX letto da destra a sinistra. Dopo la scelta del messaggio attraversa il canale soltanto il qubit a, in azzurro.
```

```esempio vista=amplitudes
// Il circuito trasmette il messaggio 11 mediante una coppia di Bell.

// La sorgente assegna ad Alice il qubit a.
qubit a;
// Bob riceve dalla sorgente il qubit b.
qubit b;
// Il registro c conserva il messaggio decodificato.
bit[2] c;
// La porta H prepara a nello stato più.
h a;
// La CNOT prepara la sovrapposizione di 00 e 11 con ampiezze uguali.
cx a, b;
// La barriera separa la distribuzione della coppia dalla scelta del messaggio.
barrier a, b;
// Alice applica X per rendere dispari la parità delle due cifre.
x a;
// La porta Z su a cambia il segno dell’ampiezza di 10.
z a;
// Alice invia a Bob il qubit a.
barrier a, b;
// La CNOT di Bob porta in b la parità, che vale uno.
cx a, b;
// La porta H trasforma lo stato meno di a nello stato uno.
h a;
// Bob registra in c[1] il primo bit del messaggio.
c[1] = measure a;
// La misura di b fornisce il secondo bit, registrato in c[0].
c[0] = measure b;
```
```uscita
11 1
```

Per il messaggio 11, la CNOT di Bob lascia invariato 01 e trasforma 10 in 11, conservando il segno relativo negativo. Il qubit `b` vale dunque uno e `a` si trova nello stato meno, che la H trasforma in uno. Prima di questa decodifica, ciascun qubit preso separatamente ha lo stesso stato misto per tutti e quattro i messaggi. A distinguerli sono le correlazioni fra i due qubit.

## Entropia della coppia e capacità di trasmissione {#entropia}

Gli autovalori di una matrice densità sono non negativi e hanno somma uno. L’**entropia di von Neumann** $S$ dello stato è l’entropia di Shannon di questa distribuzione, secondo la definizione della lezione 0.5. Per un qubit, la differenza in valore assoluto fra i due autovalori è la lunghezza $\ell$ del vettore di Bloch. Dalla somma e dalla differenza si ricavano entrambi gli autovalori e quindi l’entropia

$$S = -\frac{1 + \ell}{2}\log_2\frac{1 + \ell}{2} - \frac{1 - \ell}{2}\log_2\frac{1 - \ell}{2},$$

dove a un autovalore nullo si assegna per continuità un contributo nullo. Sulla superficie della sfera gli autovalori sono uno e zero, lo stato è puro e l’entropia si annulla. Al centro entrambi gli autovalori valgono 1/2 e l’entropia è di un bit.

Qualunque sia il messaggio, la coppia si trova in uno stato puro, per cui $S(AB) = 0$. Il vettore di Bloch di ciascun qubit è nullo e si ha quindi $S(A) = S(B) = 1$. L’entropia del sistema di Alice condizionata al sistema di Bob, definita dalla differenza

$$S(A|B) = S(AB) - S(B)$$

vale in questo caso $-1$ bit, poiché l’entropia della coppia è inferiore a quella di ciascuna delle sue parti. Per due variabili casuali classiche la stessa differenza è una media delle entropie delle distribuzioni di $A$ condizionate ai singoli valori di $B$. Ciascuna di queste entropie è non negativa e tale è anche la loro media.

Si supponga ora che la sorgente distribuisca copie indipendenti di una coppia in uno stato puro con un grado di entanglement arbitrario. Se il canale è ideale e Alice codifica il messaggio mediante operazioni unitarie sul proprio qubit, nel limite di messaggi lunghi la capacità in bit per qubit inviato è

$$C = \log_2 2 - S(A|B) = 1 - S(A|B).$$

Per uno stato puro prodotto l’entropia condizionata è nulla e la capacità è di un bit per qubit inviato. Per una coppia di Bell l’entropia condizionata vale −1 bit e la capacità sale a due. Nel caso intermedio del programma, la rotazione iniziale assegna al primo qubit ampiezze pari al coseno e al seno di 18°. Dopo la CNOT le probabilità di leggere 00 e 11 valgono rispettivamente circa 0,905 e 0,095.

```esempio vista=bonds
// Il circuito prepara una coppia con entropia di entanglement inferiore a un bit.

// Il qubit a rappresenta il sistema A.
qubit a;
// Il qubit b rappresenta il sistema B.
qubit b;
// La rotazione assegna alle due ampiezze di a i valori del coseno e del seno di 18°.
ry(pi/5) a;
// La CNOT associa i due valori di a a stati ortogonali di b.
cx a, b;
```
```uscita
00 0.904508
11 0.095492
```

Poiché ai due valori di `a` corrispondono stati ortogonali di `b`, nella matrice densità di ciascun qubit i termini fuori diagonale si annullano. Le due probabilità della tabella sono quindi anche gli autovalori di entrambe le matrici ridotte. Nella scheda **Legami** l’entropia della coppia è nulla e quella di ciascun qubit è circa 0,455 bit. Sostituendo $S(A|B) \approx -0{,}45$ nella (3) si ottiene una capacità di circa 1,45 bit per qubit inviato. Il valore frazionario esprime una media su molte trasmissioni.

## Uso del canale e risorse condivise in anticipo {#classico}

Si consideri un canale classico e si supponga che Alice e Bob conoscano entrambi il valore di un bit casuale, estratto prima della scelta del messaggio e indipendente da esso. Il bit condiviso può determinare quale regola di codifica usare. Per ogni regola fissata, tuttavia, un bit trasmesso ammette due soli valori e Bob può distinguere al più due messaggi.

Nella codifica superdensa Bob distingue quattro messaggi misurando la coppia. Il costo di un qubit trasmesso si riferisce alla sola comunicazione successiva alla scelta del messaggio. Per valutare il costo complessivo occorre includere anche la preparazione e la distribuzione di una nuova coppia di Bell per ogni uso del protocollo.

## Esercizio: Codifica del messaggio 10 sul qubit di Alice {#messaggio_10}

Si completi la codifica del messaggio 10 intervenendo soltanto sul qubit `a` di Alice. Lasciando invariate la preparazione della coppia e la decodifica di Bob, si verifichi che la misura dia 10 con certezza.

```inizio
qubit a;
qubit b;
bit[2] c;
h a;
cx a, b;
// Alice codifica il messaggio agendo soltanto su a.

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
// La porta Z cambia il segno relativo e conserva la parità delle cifre.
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
Il blocco da inserire agisce soltanto su `a`, fra la preparazione della coppia e la decodifica di Bob. Si lascino invariate le due parti del circuito già presenti.
```
```suggerimento
Nella riga 10 il primo bit indica che i due termini devono avere segno opposto. Il secondo richiede che in ciascun termine le due cifre restino uguali.
```
