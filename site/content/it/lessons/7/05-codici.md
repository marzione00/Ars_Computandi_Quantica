---
titolo: Codici per errori arbitrari
obiettivo: Ricavare la sindrome di un errore di Pauli e confrontare i codici a cinque, sette e nove qubit in base ai controlli e alle correzioni richieste.
simbolo: codici
slide: 76
fonti: P. W. Shor, Scheme for Reducing Decoherence in Quantum Computer Memory, 1995 | A. M. Steane, Error Correcting Codes in Quantum Theory, 1996 | R. Laflamme, C. Miquel, J. P. Paz, W. H. Zurek, Perfect Quantum Error Correcting Code, 1996 | D. Gottesman, Stabilizer Codes and Quantum Error Correction, 1997 | Google Quantum AI, Quantum Error Correction below the Surface Code Threshold, 2024 | Mermin, §§5.5–5.7, app. N
---
Nel codice a tre qubit un’inversione della cifra centrale produce la sindrome 11, mentre un cambiamento del segno relativo delle due ampiezze lascia entrambe le parità invariate. Per proteggere il dato da un errore arbitrario su un qubit occorrono controlli sensibili anche alla fase e compatibili con le misure di parità.

Nel 1995 Peter Shor propose un codice a nove qubit che soddisfa entrambe le condizioni. Seguirono il codice a sette qubit di Andrew Steane e quello a cinque, ottenuto indipendentemente dal gruppo di Raymond Laflamme e da quello di Charles Bennett. Il formalismo degli stabilizzatori, sviluppato da Daniel Gottesman, permette di descrivere con la stessa notazione i controlli dei tre codici.

## Scomposizione di un errore nella base di Pauli {#errori}

La matrice identità e le tre matrici di Pauli formano una base dello spazio delle matrici complesse di ordine due. L’azione di un operatore su un qubit si può quindi esprimere come combinazione lineare dell’identità, dell’inversione X, del cambiamento di segno Z e dell’operazione $Y = iXZ$.

Quando il qubit interagisce con un ambiente, a ciascuno dei quattro termini si può associare un vettore dell’ambiente. Nel caso della rotazione studiata in 7.4 comparivano soltanto i termini relativi all’identità e a X. Lo stesso argomento si estende alle quattro componenti se la misura della sindrome separa quelle che richiedono correzioni diverse e la correzione conserva le ampiezze logiche. È in questo senso che la correzione degli errori di Pauli su ciascuna posizione protegge da un errore arbitrario su un singolo qubit.

## Stabilizzatori e numero di sindromi disponibili {#controlli}

Per uno stato della base di calcolo, il numero $(-1)^{x_2 \oplus x_1}$ è l’autovalore dell’osservabile $Z_2 Z_1$. Misurare questa osservabile equivale quindi a determinare la parità delle due cifre, con autovalore positivo per cifre uguali e negativo per cifre diverse.

In un codice a stabilizzatori si scelgono come controlli prodotti di matrici di Pauli che commutano fra loro. Lo spazio del codice è il sottospazio comune nel quale tutti i controlli hanno autovalore $+1$. Due prodotti di Pauli commutano oppure **anticommutano**, nel qual caso lo scambio dei fattori cambia il segno del prodotto. Se un errore $E$ anticommuta con un controllo $M$, per ogni stato del codice si ha

$$M E \ket{\psi} = -E M \ket{\psi} = -E \ket{\psi},$$

per cui la misura di $M$ dà −1 anziché +1. Un controllo costituito da fattori Z rileva un errore X su una delle posizioni controllate e, scambiando i ruoli di X e Z, si ottiene un controllo sensibile ai cambiamenti di fase. Un errore Y può modificare entrambi i gruppi di risultati.

Su $n$ qubit fisici vi sono $3n$ errori di Pauli che agiscono su una sola posizione. Per codificare un qubit logico occorre un sottospazio di dimensione due. Se ciascun errore porta questo sottospazio in uno spazio ortogonale a tutti gli altri e a quello di partenza, il conteggio delle dimensioni impone la condizione

$$2\,(1 + 3n) \leq 2^n.$$

Il primo intero che soddisfa la (2) è $n = 5$, per il quale si ha $32 = 32$. Nel codice a cinque qubit i quattro controlli indipendenti distinguono sedici sindromi, una per l’assenza di errore e quindici per i possibili errori singoli. Nell’esperimento si può verificare quale correzione venga scelta quando a produrre la stessa sindrome sono due errori.

```esperimento nome=codici
```

## Controlli del codice di Steane e preparazione dello zero logico {#steane}

Il codice classico di Hamming a sette bit usa tre controlli di parità per proteggere quattro bit di informazione. Il codice di Steane utilizza due volte gli stessi insiemi di quattro posizioni, una volta con prodotti di Z e una con prodotti di X.

Per verificare che le misure siano compatibili basta contare le posizioni comuni a un controllo di tipo X e a uno di tipo Z. I controlli hanno due posizioni in comune quando le regioni della figura sono distinte e quattro quando le regioni coincidono. Ogni posizione comune introduce un segno negativo quando si scambia l’ordine dei controlli. Poiché il numero di tali posizioni è pari, il segno complessivo è positivo.

```figura nome=steane
Le tre cifre della sindrome si leggono nell’ordine M2, M1, M0. Il qubit 6, al centro, appartiene a tutte le regioni e dà 111. Il qubit 4 appartiene alle regioni di M2 e M0 e dà 101, mentre il qubit 0, al vertice inferiore sinistro, dà 001.
```

Nel circuito che prepara lo stato logico $\ket{0}$ il qubit `q[3]` contiene il dato e gli altri sei partono da zero. Le tre porte H sulle posizioni 0, 1 e 2 preparano otto termini di uguale ampiezza. In ogni termine il valore uno su una di queste posizioni seleziona la regione corrispondente e le CNOT invertono le altre tre cifre della regione.

Se, per esempio, fra i tre qubit iniziali soltanto `q[0]` vale uno, le cifre nelle posizioni 0, 4, 5 e 6 valgono uno all’uscita. Leggendo da `q[6]` a `q[0]` si trova 1110001, l’ultima riga della tabella.

```esempio vista=amplitudes
// Il circuito prepara lo zero logico del codice di Steane.

// Il dato entra da q[3] e in questo esempio vale zero.
qubit[7] q;
// La porta H su q[0] prepara le due scelte relative alla regione M0.
h q[0];
// La porta H su q[1] introduce la scelta relativa a M1.
h q[1];
// La porta H su q[2] completa le otto combinazioni delle tre regioni.
h q[2];
// La prima CNOT somma il dato a q[4] modulo due.
cx q[3], q[4];
// La seconda CNOT somma lo stesso dato a q[5].
cx q[3], q[5];
// Il contributo di M2 si estende dalla posizione 2 alla posizione 3.
cx q[2], q[3];
// La CNOT somma il valore di q[2] alla cifra in posizione 4.
cx q[2], q[4];
// La posizione 6 completa la regione M2.
cx q[2], q[6];
// Il contributo di M1 si somma a quello di M2 nella posizione 3.
cx q[1], q[3];
// Il qubit q[5] riceve il contributo di M1.
cx q[1], q[5];
// La posizione 6 appartiene anche alla regione M1.
cx q[1], q[6];
// Il contributo di M0 si somma a quello di M2 nella posizione 4.
cx q[0], q[4];
// Nella posizione 5 si sommano i contributi di M0 e M1.
cx q[0], q[5];
// Il qubit centrale q[6] riceve così la somma modulo due delle tre scelte.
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

Ogni parola della tabella contiene un numero pari di cifre uguali a uno. Invertendo tutte e sette le cifre si ottengono otto parole di peso dispari, i cui termini, con le stesse ampiezze, formano lo stato logico $\ket{1}$.

Nel codice di Steane le porte logiche X, Z e H si possono eseguire applicando la stessa porta a ciascun qubit fisico. Per una CNOT fra due blocchi si accoppiano le posizioni corrispondenti. Poiché ciascuna porta fisica agisce su una sola posizione per blocco, un guasto a quella porta può danneggiare al più un qubit di ciascun blocco. Le operazioni logiche eseguite in questo modo si dicono **trasversali**.

Nel 2009 Bryan Eastin ed Emanuel Knill dimostrarono che un codice quantistico capace di rilevare errori arbitrari su una singola posizione non può ammettere un insieme universale di porte trasversali. Per completare l’insieme delle porte si possono impiegare, per esempio, gli stati ausiliari e le misure descritti in 7.3.

## Degenerazione degli errori di fase nel codice di Shor {#shor}

Il codice di Shor distribuisce il dato su tre blocchi di tre qubit. Le parità interne a un blocco individuano una singola inversione, mentre due ulteriori controlli confrontano a coppie i segni relativi delle sovrapposizioni di 000 e 111 nei tre blocchi.

Una porta Z applicata a una qualunque delle tre posizioni di un blocco lascia invariato il termine 000 e cambia il segno di 111. Le tre posizioni danno quindi la stessa sindrome e per correggere l’errore basta applicare Z a una qualsiasi di esse. Si parla di **codice degenere** quando errori fisicamente distinti fra quelli correggibili hanno lo stesso effetto sugli stati codificati, a meno di una fase globale. In questo caso viene meno l’ipotesi di ortogonalità usata per ricavare la (2).

| Qubit fisici | Controlli | Errori corretti |
|---|---|---|
| 3 | 2 | una inversione |
| 5 | 4 | un errore arbitrario |
| 7 | 6 | un errore arbitrario |
| 9 | 8 | un errore arbitrario |

## Distanza e tasso di errore logico nel codice di superficie {#superficie}

Il **codice di superficie**, derivato dai lavori di Alexei Kitaev, dispone i qubit su una griglia. Nella variante planare ruotata ciascun controllo agisce su quattro qubit del registro dei dati all’interno della griglia e su due lungo il bordo. La distanza $d$ è il numero minimo di qubit su cui può agire un operatore di Pauli che alteri il dato logico senza modificare la sindrome.

Per distanza dispari, con misure ideali della sindrome, si possono correggere fino a $(d-1)/2$ errori su posizioni distinte. Contando un ausiliario per ogni controllo, una griglia quadrata di questa variante richiede $2d^2 - 1$ qubit fisici per codificare un qubit logico.

A distanza sette il conteggio dà 49 qubit per i dati e 48 di misura. Nell’esperimento su qubit superconduttori descritto da Google Quantum AI nel 2024, ai 97 qubit della griglia se ne aggiungevano quattro per riportare nel sottospazio di calcolo i sistemi che avevano occupato livelli energetici superiori.

Il gruppo misurò una probabilità di errore logico per ciclo di circa 0,143% a distanza sette. Il fattore di riduzione stimato per ogni aumento di due unità della distanza era 2,14. La diminuzione dell’errore riguarda la conservazione di un singolo qubit logico per più cicli di misura e correzione.

## Ridondanza e controlli di parità nelle memorie classiche {#classico}

Nelle memorie statiche i transistor di ciascuna cella mantengono uno dei due stati che rappresentano le cifre binarie. Per correggere l’inversione accidentale di una cifra si può proteggere una parola di 64 bit aggiungendo otto bit di controllo. Sette controlli di Hamming bastano a distinguere la posizione di un singolo errore fra le 71 cifre della parola estesa, poiché sette bit di sindrome ammettono 128 valori. L’ottavo bit controlla la parità complessiva e permette di distinguere un errore doppio da uno singolo.

Nel dispositivo quantistico occorre rilevare anche gli errori di fase e ripetere i controlli senza misurare il dato. Al numero di qubit occupati dalla memoria si aggiunge perciò il lavoro del decodificatore classico, che interpreta la successione delle sindromi raccolte nei diversi cicli.

## Esercizio: Dallo zero logico all’uno logico nel codice di Steane {#uno_logico}

Si trasformi lo stato logico $\ket{0}$ nello stato logico $\ket{1}$ del codice di Steane. Si conservi il circuito di preparazione e si aggiungano le porte necessarie soltanto alla fine. Si verifichino sia le otto parole che compaiono nella sovrapposizione sia le fasi relative delle ampiezze.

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
// Si inseriscano qui le porte che trasformano lo zero logico nell’uno logico.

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
// Le sette X sostituiscono ciascuna parola con il suo complemento.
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
```regola dopo=14 confronta=stato
Si conservi il circuito che prepara lo zero logico e si aggiungano le porte dopo l’ultima CNOT.
```
```suggerimento
Si confrontino le posizioni in cui una parola e il suo complemento hanno cifre diverse. Si applichi poi la stessa trasformazione a tutti gli otto termini.
```
