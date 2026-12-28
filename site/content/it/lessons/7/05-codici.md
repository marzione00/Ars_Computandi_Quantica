---
titolo: Codici per errori arbitrari
obiettivo: Descrivere i codici a cinque, sette e nove qubit e il loro impiego nel calcolo.
simbolo: codici
slide: 76
fonti: P. W. Shor, Scheme for Reducing Decoherence in Quantum Computer Memory, 1995 | A. M. Steane, Error Correcting Codes in Quantum Theory, 1996 | R. Laflamme, C. Miquel, J. P. Paz, W. H. Zurek, Perfect Quantum Error Correcting Code, 1996 | D. Gottesman, Stabilizer Codes and Quantum Error Correction, 1997 | Google Quantum AI, Quantum Error Correction below the Surface Code Threshold, 2024 | Mermin, §§5.5–5.7, app. N
---
Fra il 1995 e il 1997 lo studio della correzione degli errori si estese dalle inversioni trattate dal codice a tre qubit alle alterazioni arbitrarie di un singolo qubit fisico. Al codice a nove qubit di Peter Shor seguirono quello a sette di Andrew Steane e quello a cinque, ottenuto indipendentemente dal gruppo di Raymond Laflamme e da quello di Charles Bennett. Il formalismo degli stabilizzatori, introdotto da Daniel Gottesman, permette di descrivere i tre codici mediante le stesse operazioni algebriche.

## Una base per gli errori {#errori}

Ogni operatore su un qubit è combinazione della matrice identica e delle tre matrici di Pauli. Un’alterazione arbitraria di un qubit, compresa l’interazione con un ambiente, è quindi una sovrapposizione di quattro casi: nessun errore, inversione X, cambio di segno Z, oppure entrambi, $Y = iXZ$. Se un codice assegna sindromi diverse ai casi che richiedono correzioni diverse, la misura della sindrome ne seleziona uno, come si è visto per le rotazioni. Un codice che corregga X, Y e Z su ciascun qubit corregge di conseguenza **qualsiasi** errore che riguardi un solo qubit.

## Gli operatori di controllo {#controlli}

I controlli di parità del codice precedente si possono riscrivere come misure di osservabili: il valore $(-1)^{x_2 \oplus x_1}$ è l’autovalore del prodotto $Z_2 Z_1$. Nei codici generali i controlli sono prodotti di matrici di Pauli che commutano fra loro, e lo stato codificato è l’autovettore comune con autovalore $+1$. Due prodotti di Pauli commutano oppure **anticommutano**, cioè cambiano segno quando si scambiano. Se un errore $E$ anticommuta con un controllo $M$, per ogni stato codificato si ha

$$M E \ket{\psi} = -E M \ket{\psi} = -E \ket{\psi},$$

e la misura di $M$ rivela l’errore. I prodotti di Z rilevano le inversioni, i prodotti di X i cambi di segno.

Quanti qubit siano necessari si può stimare contando gli errori possibili. Con $n$ qubit gli errori singoli sono $3n$; se ciascuno di essi, e l’assenza di errori, conduce il dato in un proprio sottospazio di dimensione 2, deve essere

$$2\,(1 + 3n) \leq 2^n.$$

Il più piccolo intero che soddisfa la disuguaglianza è $n = 5$, per il quale essa diventa un’uguaglianza, $32 = 32$. I quattro controlli del codice corrispondente esauriscono le sedici sindromi disponibili. La simulazione permette di confrontare il comportamento dei diversi codici in presenza di due errori.

```esperimento nome=codici
```

## Il codice di Steane {#steane}

Il codice a sette qubit è costruito a partire da quello classico di Hamming, che protegge quattro bit con tre controlli. Le stesse tre combinazioni di quattro posizioni vengono usate due volte, una con le matrici Z per le inversioni e una con le matrici X per i cambi di segno. I controlli relativi a insiemi diversi commutano, perché due qualsiasi di essi hanno in comune due posizioni, e i due segni negativi si compensano.

```figura nome=steane
I tre controlli agiscono ciascuno su quattro dei sette qubit. Per ogni errore singolo del tipo considerato, la combinazione dei controlli che lo rilevano ne identifica la posizione.
```

Il circuito seguente prepara lo stato codificato di $\ket{0}$, sommando con uguale ampiezza le otto parole generate dai tre controlli di tipo X. Il dato entra dal filo 3.

```esempio vista=amplitudes
// Codifica il valore 0 con il codice di Steane.

// Il registro contiene i sette qubit del codice, e il dato entra da q[3].
qubit[7] q;
// Prepara la prima delle tre combinazioni libere, relativa al controllo M0.
h q[0];
// Prepara la seconda, relativa al controllo M1.
h q[1];
// Prepara la terza, relativa al controllo M2.
h q[2];
// Estende il dato al qubit 4.
cx q[3], q[4];
// Estende il dato al qubit 5.
cx q[3], q[5];
// Il controllo M2 riguarda i qubit 2, 3, 4 e 6: applica la sua azione al qubit 3.
cx q[2], q[3];
// Applica l’azione di M2 al qubit 4.
cx q[2], q[4];
// Applica l’azione di M2 al qubit 6.
cx q[2], q[6];
// Il controllo M1 riguarda i qubit 1, 3, 5 e 6: applica la sua azione al qubit 3.
cx q[1], q[3];
// Applica l’azione di M1 al qubit 5.
cx q[1], q[5];
// Applica l’azione di M1 al qubit 6.
cx q[1], q[6];
// Il controllo M0 riguarda i qubit 0, 4, 5 e 6: applica la sua azione al qubit 4.
cx q[0], q[4];
// Applica l’azione di M0 al qubit 5.
cx q[0], q[5];
// Applica l’azione di M0 al qubit 6.
cx q[0], q[6];
```
```uscita
0000000 1/8
0011011 1/8
0101101 1/8
0110110 1/8
1000111 1/8
1011100 1/8
1101010 1/8
1110001 1/8
```

Le otto parole contengono un numero pari di 1; lo stato codificato di $\ket{1}$ comprende le otto parole complementari.

Dalla simmetria del codice segue che le porte X, Z, H e CNOT sul dato codificato si realizzano applicando la stessa porta a ciascun qubit fisico, posizione per posizione, e che un guasto durante l’operazione danneggia di conseguenza un solo qubit per blocco e rimane correggibile. Un teorema dimostrato da Bryan Eastin ed Emanuel Knill nel 2009 esclude tuttavia che un codice possa ottenere in questo modo un insieme universale di porte, e le rimanenti richiedono procedimenti più costosi, come quello fondato sul teletrasporto.

## Il codice di Shor e la degenerazione {#shor}

Il codice a nove qubit combina i due codici a ripetizione: tre blocchi di tre qubit, all’interno dei quali le parità individuano le inversioni, mentre il confronto dei segni dei blocchi individua i cambi di segno. Un errore Z su un qubit di un blocco ha sullo stato lo stesso effetto di un errore Z su un altro qubit dello stesso blocco. Le due sindromi coincidono, e coincide anche la correzione: codici di questo genere si dicono **degeneri**, e non hanno equivalente fra quelli classici.

| Qubit fisici | Controlli | Errori corretti |
|---|---|---|
| 3 | 2 | una inversione |
| 5 | 4 | un errore arbitrario |
| 7 | 6 | un errore arbitrario |
| 9 | 8 | un errore arbitrario |

## Correzione degli errori nei dispositivi fisici {#superficie}

I codici della tabella richiedono controlli fra qubit lontani, difficoltà che non si presenta nel **codice di superficie**, derivato dalle ricerche di Alexei Kitaev, dove i qubit sono disposti su una griglia e ogni controllo ne coinvolge al più quattro vicini; la soglia è prossima all’1% di errore per operazione, assai più alta che nei codici precedenti. Il suo costo è elevato: per una distanza $d$, che permette di correggere $(d-1)/2$ errori, un qubit logico occupa $2d^2 - 1$ qubit fisici.

Nel 2024 il gruppo di ricerca di Google ha mostrato su un processore a superconduttori che, passando da distanza 5 a distanza 7, l’errore logico si riduce di un fattore superiore a 2, fino a circa 0,14% per ciclo di correzione. L’esperimento, condotto con un solo qubit logico conservato in memoria, dimostra il funzionamento al di sotto della soglia; il calcolo su un gran numero di qubit logici, con errori di un milionesimo o meno, è l’obiettivo ancora da raggiungere.

## Protezione delle memorie nei calcolatori classici {#classico}

La memoria di un calcolatore ordinario è protetta da un codice che aggiunge otto bit a ogni gruppo di sessantaquattro, e i suoi processori ne fanno generalmente a meno, poiché un transistor sbaglia con probabilità estremamente piccola. Un dispositivo quantistico commette oggi circa un errore ogni mille operazioni, e la correzione deve accompagnare ogni istante del calcolo, occupando la quasi totalità dei qubit e una notevole potenza di calcolo classico per interpretare le sindromi. La differenza spiega perché le stime delle risorse necessarie all’algoritmo di Shor, esposte nel modulo 5, siano espresse in centinaia di migliaia o milioni di qubit fisici, a fronte di poche migliaia di qubit logici.

## Esercizio: Il valore 1 codificato {#uno_logico}

Si trasformi lo stato codificato di $\ket{0}$ in quello di $\ket{1}$, aggiungendo porte soltanto alla fine del circuito.

```inizio
qubit[7] q;
h q[0];
h q[1];
h q[2];
cx q[3], q[4];
cx q[3], q[5];
cx q[2], q[3];
cx q[2], q[4];
cx q[2], q[6];
cx q[1], q[3];
cx q[1], q[5];
cx q[1], q[6];
cx q[0], q[4];
cx q[0], q[5];
cx q[0], q[6];
// La porta X sul dato codificato.

```
```soluzione confronta=stato
qubit[7] q;
h q[0];
h q[1];
h q[2];
cx q[3], q[4];
cx q[3], q[5];
cx q[2], q[3];
cx q[2], q[4];
cx q[2], q[6];
cx q[1], q[3];
cx q[1], q[5];
cx q[1], q[6];
cx q[0], q[4];
cx q[0], q[5];
cx q[0], q[6];
// La stessa porta, applicata a ogni qubit fisico, trasforma ciascuna parola nel suo complemento.
x q;
```
```sbagliata
qubit[7] q;
h q[0];
h q[1];
h q[2];
cx q[3], q[4];
cx q[3], q[5];
cx q[2], q[3];
cx q[2], q[4];
cx q[2], q[6];
cx q[1], q[3];
cx q[1], q[5];
cx q[1], q[6];
cx q[0], q[4];
cx q[0], q[5];
cx q[0], q[6];
x q[3];
```
```suggerimento
Le parole che rappresentano 1 sono i complementi di quelle che rappresentano 0.
```
