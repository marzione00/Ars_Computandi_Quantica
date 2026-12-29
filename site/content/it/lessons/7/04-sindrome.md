---
titolo: La correzione degli errori
obiettivo: Ricavare la sindrome di un’inversione dalle parità di tre qubit e calcolare la probabilità di errore del dato codificato.
simbolo: scudo
slide: 57
fonti: R. W. Hamming, Error Detecting and Error Correcting Codes, 1950 | A. Peres, Reversible Logic and Quantum Computers, 1985 | P. W. Shor, Scheme for Reducing Decoherence in Quantum Computer Memory, 1995 | Mermin, §5.2
---
Per correggere un errore in una memoria classica si può registrare tre volte ciascun bit e, in caso di disaccordo, scegliere il valore che compare almeno due volte. Applicato a un qubit in uno stato ignoto, questo procedimento richiederebbe di copiarlo e di leggere le copie, due operazioni incompatibili con la conservazione di una sovrapposizione arbitraria.

Nel 1995 Peter Shor mostrò come proteggere uno stato quantistico anche da alterazioni che variano con continuità. Per distinguere l’informazione necessaria alla correzione da quella contenuta nel dato conviene esaminare anzitutto il codice a tre qubit, già considerato da Asher Peres nel 1985.

## Codifica di una sovrapposizione su tre qubit {#codice}

Si preparino due qubit nello stato zero e si usi il qubit da proteggere come controllo di due CNOT, assegnando a ciascuna un diverso bersaglio fra i due qubit appena preparati. Sui vettori della base di calcolo il circuito realizza la codifica classica a ripetizione, che associa 000 a zero e 111 a uno. Per linearità, su una sovrapposizione si ha

$$\alpha\ket{0} + \beta\ket{1} \mapsto \alpha\ket{000} + \beta\ket{111}.$$

Le due ampiezze iniziali sono ora associate alle stringhe 000 e 111. Se entrambe sono diverse da zero, lo stato della (1) è entangled, mentre il prodotto di tre copie dello stato di partenza avrebbe otto termini non nulli. La codifica è dunque compatibile con il teorema di non clonazione della lezione 7.1.

## Misura della sindrome mediante due controlli di parità {#sindrome}

Come nella registrazione del cammino discussa nella lezione 1.4, la coerenza fra i due termini della (1) andrebbe perduta se lo strumento li distinguesse. Una misura di uno qualsiasi dei tre qubit nella base di calcolo fornirebbe proprio questa informazione. Per individuare una singola inversione è sufficiente stabilire se le cifre adiacenti coincidano. Numerando le cifre da destra a partire da zero, si considerino le due **parità**

$$s_{21} = x_2 \oplus x_1, \quad s_{10} = x_1 \oplus x_0$$

che valgono entrambe zero sia per 000 sia per 111. Se si inverte la cifra centrale, le stringhe diventano 010 e 101. In entrambe ogni cifra esterna differisce da quella centrale, per cui la misura delle due parità dà 11 senza distinguere i termini della sovrapposizione.

La coppia ordinata dei risultati è detta **sindrome**. Nell’ipotesi che si sia verificata al più un’inversione, a ciascun valore della sindrome corrisponde una sola delle situazioni elencate nella tabella.

| Errore | Sindrome $s_{21}\,s_{10}$ | Correzione |
|---|---|---|
| nessuno | 00 | nessuna |
| X su `q[0]` | 01 | X su `q[0]` |
| X su `q[1]` | 11 | X su `q[1]` |
| X su `q[2]` | 10 | X su `q[2]` |

```figura nome=sindrome
Da sinistra a destra i dischi rappresentano i qubit 2, 1 e 0. I due riquadri mostrano le parità delle coppie adiacenti nello stesso ordine della tabella. Nell’ultimo caso le inversioni di 0 e 1 danno la sindrome 10, identica a quella di una sola inversione sul qubit 2.
```

Nel programma il qubit `q[2]` viene preparato nello stato $(3\ket{0} + 4i\ket{1})/5$. Dopo la codifica, una porta X su `q[1]` inverte la cifra centrale. Le quattro CNOT successive calcolano le parità su due qubit ausiliari, che si possono misurare senza distinguere i due termini della sovrapposizione.

```esempio vista=amplitudes
// Il circuito corregge un’inversione di q[1] conservando la fase relativa del dato.

// Il registro q comprende il qubit da proteggere e i due qubit destinati alla codifica.
qubit[3] q;
// I due qubit di a ricevono le parità delle cifre adiacenti.
qubit[2] a;
// Il registro c conserva la sindrome nell’ordine c[1], c[0].
bit[2] c;
// La rotazione assegna alle ampiezze di q[2] i valori 3/5 e 4/5.
ry(2 * arccos(0.6)) q[2];
// La porta S moltiplica per i la seconda ampiezza.
s q[2];
// La prima CNOT associa i valori di q[1] a quelli di q[2].
cx q[2], q[1];
// La seconda CNOT completa la sovrapposizione di 000 e 111.
cx q[2], q[0];
// La prima barriera delimita la codifica.
barrier q;
// La porta X trasforma 000 in 010 e 111 in 101.
x q[1];
// Dopo la seconda barriera si calcola la sindrome.
barrier q;
// La prima CNOT somma il valore di q[2] ad a[1] modulo due.
cx q[2], a[1];
// Il contributo di q[1] completa la parità della coppia di sinistra.
cx q[1], a[1];
// La seconda parità si calcola in a[0] a partire da q[1].
cx q[1], a[0];
// Il contributo di q[0] completa la parità della coppia di destra.
cx q[0], a[0];
// La misura dei due ausiliari dà 11 per entrambi i termini.
c = measure a;
// Se la sindrome è 01, la correzione agisce sul qubit di destra.
if (c == 1) x q[0];
// Nel caso simulato la sindrome 11 richiede una X sul qubit centrale.
if (c == 3) x q[1];
// Se la sindrome è 10, la correzione agisce sul qubit di sinistra.
if (c == 2) x q[2];
```
```uscita
11 1
```

Nella scheda **Ampiezze** le prime tre cifre di ogni etichetta si riferiscono al registro `q` e le ultime due agli ausiliari. Prima della misura i due termini sono 01011 e 10111. La correzione cambia le etichette in 00011 e 11111, conservando i moduli 3/5 e 4/5 e lo sfasamento di un quarto di giro fra le due frecce. Gli ausiliari conservano la sindrome anche quando il dato è già stato corretto.

## Sindromi di una rotazione attorno all’asse x {#continuo}

Si sostituisca all’inversione del qubit centrale una rotazione attorno all’asse x, descritta dall’operatore $\cos(\epsilon/2)\,I - i \sin(\epsilon/2)\,X$. Per linearità, lo stato risultante è una sovrapposizione di due componenti, l’una nel sottospazio del codice e l’altra in quello che si ottiene invertendo il qubit centrale.

Poiché alle due componenti corrispondono sindromi diverse, la misura dà 00 con probabilità $\cos^2(\epsilon/2)$ e 11 con probabilità $\sin^2(\epsilon/2)$. Nel primo caso il dato è già nello stato codificato, nel secondo una X sul qubit centrale lo ripristina a meno di una fase globale. L’angolo può variare con continuità, mentre per scegliere la correzione bastano i due possibili esiti della misura.

```esempio vista=amplitudes
// Il circuito misura la sindrome dopo una rotazione di 36° del qubit centrale.

// Il dato viene codificato sui tre qubit di q.
qubit[3] q;
// Gli ausiliari di a registrano le due parità.
qubit[2] a;
// I due bit di c conservano gli esiti delle misure sugli ausiliari.
bit[2] c;
// La porta H prepara lo stato più su q[2].
h q[2];
// La prima CNOT lega q[1] a q[2].
cx q[2], q[1];
// La seconda CNOT completa la codifica dello stato più.
cx q[2], q[0];
// La rotazione attorno all’asse x ha angolo pari a 36°.
rx(pi/5) q[1];
// Il calcolo della prima parità comincia dal qubit di sinistra.
cx q[2], a[1];
// Il qubit a[1] riceve la parità di q[2] e q[1].
cx q[1], a[1];
// Il calcolo della seconda parità comincia dal qubit centrale.
cx q[1], a[0];
// Il qubit a[0] riceve la parità di q[1] e q[0].
cx q[0], a[0];
// La misura dà 00 con probabilità circa 0,905 e 11 con probabilità circa 0,095.
c = measure a;
// La correzione è necessaria soltanto per la sindrome 11.
if (c == 3) x q[1];
```
```uscita
00 0.904508
11 0.095492
```

## Errori multipli e cambiamenti di fase non rilevati {#limiti}

Si supponga che ciascun qubit si inverta indipendentemente dagli altri con la stessa probabilità $p$ e che la codifica e il recupero siano ideali. Se si invertono due qubit, la correzione inverte il terzo, come nell’ultimo caso della figura. Se si invertono tutti e tre, la sindrome è 00 e il circuito non interviene. La probabilità di un’inversione logica è quindi

$$3p^2(1-p) + p^3,$$

dove il primo termine comprende le tre coppie possibili e il secondo corrisponde all’inversione di tutti i qubit. Per probabilità positive il risultato è inferiore a $p$ quando $p < 1/2$, come nel codice classico a ripetizione.

Un solo errore Z su un qubit qualsiasi trasforma $\alpha\ket{000} + \beta\ket{111}$ in $\alpha\ket{000} - \beta\ket{111}$ senza modificare le parità. Si può proteggere il dato da questo tipo di errore cambiando base con una porta H su ciascun qubit, come nel secondo esempio della raccolta. La lezione 7.5 mostra come il codice di Shor combini le due forme di protezione.

```esperimento nome=codici
```

## Sindrome di Hamming e soglia di errore nel calcolo {#classico}

Nei codici descritti da Richard Hamming nel 1950 si possono numerare le posizioni in modo che la sindrome di un errore singolo coincida con il numero della posizione scritto in base due. A tale scopo il primo controllo comprende le posizioni che hanno uno nella prima cifra binaria, il secondo quelle che hanno uno nella seconda cifra e così via. Nel codice quantistico la scelta di controlli comuni alle due parole della (1) permette inoltre di conservare la sovrapposizione durante la misura.

Il calcolo della probabilità nella (3) presuppone che le operazioni di recupero siano esenti da errori. Se anche queste operazioni possono guastarsi, occorre considerare come un guasto si propaghi nel circuito. Come nel problema classico studiato da John von Neumann, si cerca una **soglia** al di sotto della quale sia possibile rendere affidabile un calcolo arbitrariamente lungo.

I teoremi di soglia per il calcolo quantistico, dimostrati a partire dalla seconda metà degli anni Novanta, richiedono ipotesi precise sul rumore e sulle correlazioni fra guasti. Se tali ipotesi valgono e il tasso di errore è inferiore alla soglia, si può ridurre la probabilità di fallimento di un calcolo assegnato aumentando le risorse destinate alla protezione.

## Esercizio: Codifica di uno stato arbitrario mediante due CNOT {#codifica}

Si completi la preparazione con un circuito che trasformi $\alpha\ket{000} + \beta\ket{100}$ in $\alpha\ket{000} + \beta\ket{111}$ per ogni scelta delle ampiezze iniziali. Si mantenga la rotazione già presente nel programma e si usino gli altri due qubit, inizialmente a zero, per codificare il dato.

```inizio
qubit[3] q;
ry(1.1) q[2];
// Si inseriscano le porte che realizzano la codifica.

```
```soluzione confronta=stato
qubit[3] q;
ry(1.1) q[2];
// Il qubit q[2] controlla le due CNOT con bersagli distinti.
cx q[2], q[1];
cx q[2], q[0];
```
```sbagliata
qubit[3] q;
ry(1.1) q[2];
ry(1.1) q[1];
ry(1.1) q[0];
```
```regola dopo=1 ingresso="q[2]"
Si conservi la rotazione iniziale. Il circuito deve codificare qualunque stato di q[2] con q[1] e q[0] inizialmente a zero.
```
```suggerimento
Si consideri separatamente l’azione delle porte su 000 e 100. Il primo vettore deve restare invariato e il secondo deve diventare 111, senza introdurre uno sfasamento fra i due.
```
