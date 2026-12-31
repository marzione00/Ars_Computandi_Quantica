---
titolo: La correzione degli errori
obiettivo: Ricavare la sindrome di un’inversione dalle parità di tre qubit e calcolare la probabilità di errore del dato codificato.
simbolo: scudo
slide: 57
fonti: R. W. Hamming, Error Detecting and Error Correcting Codes, 1950 | A. Peres, Reversible Logic and Quantum Computers, 1985 | P. W. Shor, Scheme for Reducing Decoherence in Quantum Computer Memory, 1995 | Mermin, §5.2
---
La regola di maggioranza della lezione 0.5 protegge anche un bit conservato in memoria. Se lo si registra tre volte e una delle copie subisce un’inversione, le altre due permettono di recuperarne il valore. Applicare lo stesso procedimento a un qubit richiederebbe di produrre tre copie di uno stato ignoto e di leggerle separatamente, operazioni incompatibili con la conservazione di una sovrapposizione arbitraria.

Nel 1995 Peter Shor mostrò come proteggere uno stato quantistico anche da alterazioni che variano con continuità. Il codice a tre qubit, già considerato da Asher Peres nel 1985, permette di esaminare in un caso semplice quale informazione si possa ricavare sull’errore senza misurare il dato.

## Codifica a ripetizione nella base di calcolo {#codice}

Il qubit da proteggere controlla due CNOT che hanno per bersagli due qubit distinti, entrambi preparati nello stato zero. Sui vettori della base di calcolo il circuito associa 000 a zero e 111 a uno, secondo la regola del codice classico a ripetizione. Per linearità, su una sovrapposizione si ottiene

$$\alpha\ket{0} + \beta\ket{1} \mapsto \alpha\ket{000} + \beta\ket{111}.$$

Se entrambe le ampiezze sono diverse da zero, la sovrapposizione della (1) contiene soltanto i termini 000 e 111 e lo stato è entangled. Il prodotto di tre copie dello stato di partenza avrebbe invece otto termini non nulli. La codifica conserva le due ampiezze iniziali associandole a due vettori del registro, in accordo con il teorema di non clonazione della lezione 7.1.

## Dalle parità delle cifre adiacenti alla sindrome {#sindrome}

Una misura di uno qualsiasi dei tre qubit nella base di calcolo distinguerebbe 000 da 111, sopprimendo la coerenza fra i due termini come nella registrazione del cammino della lezione 1.4. Per localizzare una singola inversione basta stabilire in quali coppie di cifre adiacenti i valori differiscano. Numerando le cifre da destra a partire da zero, si considerino le due **parità**

$$s_{21} = x_2 \oplus x_1, \quad s_{10} = x_1 \oplus x_0$$

che si annullano entrambe per 000 e per 111. Un’inversione della cifra centrale trasforma le due stringhe rispettivamente in 010 e 101. In ciascuna di esse entrambe le cifre esterne differiscono da quella centrale. La misura delle parità restituisce quindi 11 e lascia indistinguibili i due termini della sovrapposizione.

La coppia ordinata dei risultati costituisce la **sindrome** dell’errore. Se si ammette al più un’inversione, i quattro valori della sindrome distinguono l’assenza di errore dalle tre possibili posizioni del qubit invertito.

| Errore | Sindrome $s_{21}\,s_{10}$ | Correzione |
|---|---|---|
| nessuno | 00 | nessuna |
| X su `q[0]` | 01 | X su `q[0]` |
| X su `q[1]` | 11 | X su `q[1]` |
| X su `q[2]` | 10 | X su `q[2]` |

```figura nome=sindrome
I dischi rappresentano da sinistra a destra i qubit 2, 1 e 0. I riquadri riportano prima la parità della coppia di sinistra e poi quella della coppia di destra. Nell’ultimo caso, invertendo i qubit 0 e 1 si ottiene la stessa sindrome 10 che si avrebbe invertendo soltanto il qubit 2.
```

Nel programma la rotazione iniziale e la porta S preparano `q[2]` nello stato $(3\ket{0} + 4i\ket{1})/5$. Dopo la codifica, una X su `q[1]` inverte la cifra centrale. Le quattro CNOT successive calcolano ciascuna parità su un diverso qubit ausiliario. La misura di questi ultimi rivela la posizione dell’inversione e conserva la fase relativa fra i due termini.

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

Nella scheda **Ampiezze** si leggano separatamente le prime tre cifre di ogni etichetta, che si riferiscono al registro `q`, e le ultime due, che indicano i valori degli ausiliari. Subito prima della misura compaiono 01011 e 10111. La correzione cambia la cifra centrale del dato e porta le etichette a 00011 e 11111, lasciando agli ausiliari la sindrome 11. Le due frecce conservano i moduli 3/5 e 4/5 e lo sfasamento di un quarto di giro.

## Probabilità delle sindromi dopo una rotazione del qubit centrale {#continuo}

Si sostituisca alla X sul qubit centrale una rotazione attorno all’asse x, rappresentata da $\cos(\epsilon/2)\,I - i \sin(\epsilon/2)\,X$. Il termine proporzionale all’identità lascia lo stato nel sottospazio del codice, mentre quello proporzionale a X lo porta nel sottospazio generato da 010 e 101. Per linearità, prima della misura lo stato è una sovrapposizione di queste due componenti ortogonali.

La misura dà la sindrome 00 con probabilità $\cos^2(\epsilon/2)$ e la sindrome 11 con probabilità $\sin^2(\epsilon/2)$. Per 00 il dato è già nello stato codificato, mentre per 11 una X sul qubit centrale ripristina quello stato a meno di una fase globale. La scelta della correzione dipende quindi dalla sindrome anche quando l’angolo di rotazione può variare con continuità.

Nel programma l’angolo è di 36°. Il coseno e il seno di 18°, elevati al quadrato, danno rispettivamente le probabilità di leggere 00 e 11, circa 0,905 e 0,095.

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

## Inversioni multiple ed errori di fase {#limiti}

Si supponga che ciascun qubit si inverta con probabilità $p$, indipendentemente dagli altri, e che la codifica e il recupero siano ideali. Se si invertono due qubit, la sindrome induce il circuito a invertire il terzo. Se si invertono tutti e tre, la sindrome è 00 e il circuito lascia invariati i qubit. In entrambi i casi 000 e 111 si scambiano, per cui la probabilità di un’inversione logica è

$$3p^2(1-p) + p^3,$$

dove il fattore tre conta le possibili coppie di qubit invertiti e l’ultimo termine corrisponde all’inversione simultanea di tutti e tre. Per valori positivi della probabilità di inversione, il risultato è inferiore a $p$ quando $p < 1/2$, come nel codice classico a ripetizione.

Una sola Z, applicata a uno qualsiasi dei tre qubit, trasforma $\alpha\ket{000} + \beta\ket{111}$ in $\alpha\ket{000} - \beta\ket{111}$. Le due parità restano nulle, per cui la sindrome coincide con quella che si otterrebbe in assenza di errori. Nel secondo esempio della raccolta una H su ciascun qubit cambia la base in cui si esegue la codifica e permette di correggere un errore di fase. Il codice di Shor della lezione 7.5 combina le due forme di protezione.

```esperimento nome=codici
```

## Controlli di Hamming e affidabilità delle operazioni di recupero {#classico}

Nei codici descritti da Richard Hamming nel 1950 si possono numerare le posizioni in modo che la sindrome di un errore singolo ne indichi la posizione in base due. Ciascun controllo comprende le posizioni che hanno uno nella corrispondente cifra binaria. Per esempio, un errore nella posizione cinque, scritta 101, modifica il primo e il terzo controllo. Nel codice quantistico i controlli devono inoltre dare lo stesso risultato sui due vettori della (1), affinché la misura ne preservi la sovrapposizione.

Il vantaggio calcolato nella (3) presuppone che le operazioni di recupero siano esenti da errori. Quando anche queste operazioni sono soggette a guasti occorre tener conto di come un errore si propaghi nel circuito. Come nel problema classico studiato da John von Neumann, si cerca una **soglia** al di sotto della quale sia possibile eseguire in modo affidabile un calcolo arbitrariamente lungo.

I teoremi di soglia per il calcolo quantistico, dimostrati a partire dalla seconda metà degli anni Novanta, precisano le condizioni sul rumore e sulle correlazioni fra guasti. Sotto queste ipotesi, se il tasso di errore è inferiore alla soglia, si può ridurre la probabilità di fallimento di un calcolo assegnato aumentando le risorse destinate alla protezione.

## Esercizio: Codifica a tre qubit per ampiezze arbitrarie {#codifica}

Si completi il circuito in modo che trasformi $\alpha\ket{000} + \beta\ket{100}$ in $\alpha\ket{000} + \beta\ket{111}$ per ogni scelta delle ampiezze iniziali. Si conservi la rotazione già presente e si usino come bersagli delle due CNOT i qubit inizialmente a zero.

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
Si lasci invariata la rotazione iniziale. La codifica deve valere per ogni stato di `q[2]` quando `q[1]` e `q[0]` sono inizialmente a zero.
```
```suggerimento
Si esamini l’azione del circuito su 000 e 100 separatamente. Le porte devono lasciare invariato il primo vettore e trasformare il secondo in 111 conservando la fase relativa fra le due componenti.
```
