---
titolo: La codifica superdensa
obiettivo: Ricavare i due bit del messaggio dai risultati di una misura nella base di Bell e calcolare la capacità del protocollo per una coppia in uno stato puro.
simbolo: busta
slide: 46
fonti: C. H. Bennett, S. J. Wiesner, Communication via One- and Two-Particle Operators on Einstein–Podolsky–Rosen States, 1992 | K. Mattle e altri, Dense Coding in Experimental Quantum Communication, 1996 | Mermin, §6.4 | Wilde, §§6.2, 11.4
---
Nelle condizioni del teorema di Holevo discusse nella lezione 1.2, Bob può ricavare al più un bit di informazione dal qubit che Alice gli invia. Il limite si riferisce al caso in cui Bob disponga soltanto del sistema ricevuto. Se i due interlocutori condividono una coppia di Bell prima della scelta del messaggio, Bob può misurare congiuntamente il qubit che riceve da Alice e quello che possiede fin dall’inizio.

Nel 1992 Charles Bennett e Stephen Wiesner dimostrarono che in queste condizioni è possibile comunicare due bit inviando un solo qubit. Il protocollo prende il nome di **codifica superdensa**. Nell’esperimento con fotoni pubblicato nel 1996, Klaus Mattle e i suoi collaboratori riuscirono a distinguere tre messaggi, mentre la misura ideale descritta qui ne distingue quattro.

## Parità e segno relativo nei quattro stati di Bell {#quattro}

Prima che Alice scelga il messaggio, una sorgente distribuisce la coppia di Bell $(\ket{00} + \ket{11})/\sqrt{2}$. Nella scrittura degli stati il primo posto spetta al qubit `a` di Alice e il secondo al qubit `b` di Bob. A ciascun messaggio di due bit corrisponde nella tabella un’operazione sul solo qubit `a`.

| Messaggio | Operazione | Stato della coppia |
|---|---|---|
| 00 | nessuna | $(\ket{00} + \ket{11})/\sqrt{2}$ |
| 01 | X | $(\ket{10} + \ket{01})/\sqrt{2}$ |
| 10 | Z | $(\ket{00} - \ket{11})/\sqrt{2}$ |
| 11 | X, poi Z | $(\ket{01} - \ket{10})/\sqrt{2}$ |

I due termini di ciascuna riga hanno cifre uguali se il secondo bit del messaggio vale zero e cifre diverse se vale uno. Il primo bit determina invece il segno relativo fra i termini. Due righe di parità diversa sono ortogonali perché non hanno termini in comune. Fra due righe della stessa parità, invece, i contributi al prodotto scalare hanno segno opposto e si annullano. I quattro **stati di Bell** formano quindi una base ortonormale dello spazio dei due qubit.

Ricevuto `a`, Bob applica una CNOT con controllo `a` e bersaglio `b`. Il valore di `b` diventa la parità delle due cifre ed è lo stesso in entrambi i termini di ciascuna riga. Il qubit `a` si trova allora nello stato più oppure nello stato meno, secondo il segno relativo. Una porta H trasforma questi due stati rispettivamente in zero e uno, cosicché Bob può leggere il primo bit su `a` e il secondo su `b`.

```figura nome=superdensa
L’arco unisce i due qubit della coppia di Bell. Per il messaggio 11 Alice applica prima X e poi Z, nell’ordine indicato dal prodotto ZX letto da destra a sinistra. Dopo la codifica soltanto il qubit a, in azzurro, attraversa il canale.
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

Dopo la CNOT di Bob, i due termini della riga 11 sono 01 e 11, con segno relativo negativo. La seconda cifra vale dunque uno e la prima porta l’informazione sul segno. Prima della decodifica, invece, ciascun qubit preso separatamente ha lo stesso stato misto per tutti e quattro i messaggi. Per distinguerli Bob deve avere accesso alla coppia.

## Entropia condizionata e capacità della codifica superdensa {#entropia}

L’**entropia di von Neumann** $S$ di uno stato è l’entropia di Shannon, definita in 0.5, della distribuzione costituita dagli autovalori della sua matrice densità. Per un qubit questi autovalori dipendono soltanto dalla lunghezza $\ell$ del vettore di Bloch. La loro somma è uno e la loro differenza in valore assoluto è la lunghezza del vettore, per cui

$$S = -\frac{1 + \ell}{2}\log_2\frac{1 + \ell}{2} - \frac{1 - \ell}{2}\log_2\frac{1 - \ell}{2},$$

dove il contributo di un autovalore nullo si intende nullo per continuità. Sulla superficie della sfera lo stato è puro e l’entropia si annulla, mentre al centro i due autovalori valgono entrambi 1/2 e l’entropia è di un bit.

Per ciascuno dei quattro messaggi lo stato della coppia è puro e quindi $S(AB) = 0$. I singoli qubit hanno invece il vettore di Bloch nullo, da cui $S(A) = S(B) = 1$. L’entropia del sistema di Alice condizionata al sistema di Bob, definita da

$$S(A|B) = S(AB) - S(B)$$

vale dunque $-1$ bit. Per due variabili casuali classiche la stessa differenza è la media delle entropie delle distribuzioni di $A$ condizionate ai diversi valori di $B$, ciascuna delle quali è non negativa. Nella coppia di Bell l’entropia dello stato congiunto è inferiore a quella di ciascuna delle sue parti.

Si consideri ora una sorgente che distribuisca copie indipendenti di una coppia in uno stato puro, anche non massimamente entangled. Con un canale ideale e operazioni unitarie di codifica sul qubit di Alice, la capacità, espressa in bit per qubit inviato nel limite di messaggi lunghi, è

$$C = \log_2 2 - S(A|B) = 1 - S(A|B).$$

Per uno stato puro prodotto l’entropia condizionata è nulla e la capacità è di un bit, mentre per una coppia di Bell si raggiungono due bit. Nel programma seguente la rotazione iniziale assegna ai due termini ampiezze diverse. La CNOT produce allora una sovrapposizione di 00 e 11 con probabilità rispettivamente pari a circa 0,905 e 0,095.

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

Le probabilità riportate nella tabella sono anche i due autovalori della matrice densità di ciascun qubit. La scheda **Legami** mostra un’entropia complessiva nulla e un’entropia di circa 0,455 bit per ciascun qubit. Dalla differenza $S(A|B) \approx -0{,}45$ si ricava con la (3) una capacità di circa 1,45 bit per qubit inviato. Il valore frazionario riguarda la media su molte coppie.

## Capacità del canale e risorse distribuite in anticipo {#classico}

Si supponga che Alice e Bob abbiano ricevuto in anticipo due copie dello stesso bit casuale, indipendente dal messaggio. Per ciascun valore di quel bit, l’invio di un bit classico lascia ad Alice la scelta fra due segnali. Anche se la regola di codifica dipende dal valore condiviso, Bob può distinguere al più due messaggi per uso del canale.

Nel protocollo quantistico Bob distingue quattro messaggi perché misura una coppia di qubit. Il conteggio di un solo qubit inviato si riferisce all’intervallo successivo alla scelta del messaggio. Se si include la distribuzione iniziale, bisogna contabilizzare anche il costo di preparare e condividere una nuova coppia di Bell per ogni impiego del protocollo.

## Esercizio: Codifica del messaggio 10 sul qubit di Alice {#messaggio_10}

Si inseriscano nel circuito le operazioni che Alice deve eseguire sul solo qubit `a` per comunicare 10. Si lascino invariate la preparazione della coppia e le operazioni di Bob, verificando che il risultato della misura sia 10 con certezza.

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
Si conservino la preparazione della coppia e la decodifica di Bob. La codifica può agire soltanto sul qubit a.
```
```suggerimento
La prima cifra di 10 richiede un segno relativo negativo, mentre la seconda indica che le due cifre di ciascun termine devono rimanere uguali.
```
