---
titolo: Codici per errori arbitrari
obiettivo: Ricavare la sindrome di un errore di Pauli e confrontare i codici a cinque, sette e nove qubit in base ai controlli e alle correzioni richieste.
simbolo: codici
slide: 76
fonti: P. W. Shor, Scheme for Reducing Decoherence in Quantum Computer Memory, 1995 | A. M. Steane, Error Correcting Codes in Quantum Theory, 1996 | R. Laflamme, C. Miquel, J. P. Paz, W. H. Zurek, Perfect Quantum Error Correcting Code, 1996 | D. Gottesman, Stabilizer Codes and Quantum Error Correction, 1997 | Google Quantum AI, Quantum Error Correction below the Surface Code Threshold, 2024 | Mermin, §§5.5–5.7, app. N
---
Nel codice a tre qubit della lezione 7.4, l’inversione della cifra centrale porta a uno entrambe le parità. Un cambiamento del segno relativo delle due ampiezze lascia invece la sindrome a 00, come in assenza di errori. La correzione di un errore arbitrario su un qubit richiede quindi ulteriori controlli, sensibili alle variazioni di fase e compatibili con i controlli di parità già introdotti.

Nel 1995 Peter Shor propose un codice a nove qubit con queste proprietà. Seguirono il codice a sette qubit di Andrew Steane e quello a cinque qubit, ottenuto indipendentemente dal gruppo di Raymond Laflamme e da quello di Charles Bennett. Il formalismo degli stabilizzatori, sviluppato da Daniel Gottesman, permette di confrontare i tre codici a partire dalle misure che determinano la sindrome.

## Espansione di un errore nella base di Pauli {#errori}

L’identità e le tre matrici di Pauli costituiscono una base dello spazio delle matrici complesse di ordine due. Ogni operatore su un qubit si può dunque scrivere come combinazione lineare di quattro operatori, l’identità, l’inversione X, il cambiamento di segno Z e il prodotto $Y = iXZ$.

Nella rotazione della lezione 7.4 comparivano soltanto l’identità e X. Per effetto dell’interazione di un qubit con l’ambiente possono comparire tutti e quattro i termini, ciascuno associato a un vettore dell’ambiente. La misura della sindrome deve distinguere le componenti che richiedono correzioni diverse. Se per ogni esito la correzione ripristina le ampiezze logiche e ne conserva la fase relativa, la linearità estende il risultato dai singoli errori di Pauli a un errore arbitrario su un qubit.

## Stabilizzatori, sindromi e dimensione dello spazio del codice {#controlli}

Su un vettore della base di calcolo, $(-1)^{x_2 \oplus x_1}$ è l’autovalore dell’osservabile $Z_2 Z_1$. La sua misura determina la parità delle due cifre, poiché dà +1 quando le cifre coincidono e −1 quando differiscono.

In un codice a stabilizzatori i controlli sono prodotti di matrici di Pauli che commutano fra loro. Lo spazio del codice è il sottospazio comune in cui tutti i controlli hanno autovalore $+1$. Due prodotti di Pauli commutano se il risultato è indipendente dall’ordine dei fattori e **anticommutano** se l’inversione dell’ordine cambia il segno. Se un errore $E$ anticommuta con un controllo $M$, per ogni stato del codice si ha

$$M E \ket{\psi} = -E M \ket{\psi} = -E \ket{\psi},$$

per cui la misura di $M$ dà −1. Un controllo formato da fattori Z rileva così un errore X su una delle posizioni controllate. Scambiando X e Z si ottiene un controllo sensibile agli errori di fase. Poiché Y anticommuta sia con X sia con Z, un errore Y può modificare i risultati di entrambi i gruppi di controlli.

Su $n$ qubit fisici si possono verificare $3n$ errori di Pauli su una sola posizione, tre per ciascun qubit. Lo spazio che codifica un qubit logico ha dimensione due e altrettanto vale per la sua immagine sotto ciascuno di questi errori. Se lo spazio del codice e tutte le sue immagini sono a due a due ortogonali, la somma delle loro dimensioni non può superare quella dello spazio dei qubit fisici. Si ottiene dunque la condizione

$$2\,(1 + 3n) \leq 2^n.$$

Il primo intero che soddisfa la (2) è $n = 5$ e in questo caso vale l’uguaglianza $32 = 32$. Nel codice a cinque qubit i quattro controlli indipendenti forniscono esattamente le sedici sindromi necessarie per distinguere l’assenza di errore dai quindici errori singoli. Nell’esperimento si esamini la correzione che il circuito applica quando due errori simultanei producono la sindrome di un errore singolo.

```esperimento nome=codici
```

## Compatibilità dei controlli e zero logico nel codice di Steane {#steane}

Il codice di Hamming a sette bit protegge quattro bit di informazione con tre controlli di parità, ciascuno dei quali interessa quattro posizioni. Il codice di Steane riprende i tre insiemi di posizioni del codice classico e su ciascuno esegue due controlli, un prodotto di Z e un prodotto di X.

La compatibilità delle misure dipende dal numero di posizioni comuni a un controllo di tipo X e a uno di tipo Z. Invertendo l’ordine dei due controlli, ogni posizione comune introduce un fattore −1. Le posizioni comuni sono due per regioni distinte della figura e quattro per regioni coincidenti. In entrambi i casi i fattori negativi sono in numero pari e i controlli commutano.

```figura nome=steane
Le tre cifre della sindrome indicano, nell’ordine, l’appartenenza alle regioni M2, M1 e M0. Al qubit 6, comune alle tre regioni, corrisponde 111. Il qubit 4 appartiene a M2 e M0 e dà 101, mentre il qubit 0, al vertice inferiore sinistro, appartiene soltanto a M0 e dà 001.
```

Nel circuito che prepara lo stato logico $\ket{0}$, il dato entra da `q[3]` e gli altri sei qubit partono da zero. Le tre H sulle posizioni 0, 1 e 2 producono otto termini di uguale ampiezza. In ciascun termine, il valore uno in una di queste posizioni seleziona la regione corrispondente. Le CNOT invertono le altre tre cifre della regione, per cui due inversioni sulla stessa posizione si annullano.

Se fra i primi tre qubit soltanto `q[0]` vale uno, si seleziona la regione M0 e all’uscita valgono uno le cifre nelle posizioni 0, 4, 5 e 6. Leggendo da `q[6]` a `q[0]` si ottiene 1110001, l’ultima parola della tabella.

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

Il numero di cifre uguali a uno, detto peso della parola, è zero nella prima riga della tabella e quattro nelle altre sette. Invertendo tutte le cifre, i due pesi passano rispettivamente a sette e a tre. La sovrapposizione di queste otto parole di peso dispari, con le ampiezze originarie, è lo stato logico $\ket{1}$.

Nel codice di Steane si eseguono le porte logiche X, Z e H applicando la stessa porta a ciascun qubit fisico. Per realizzare una CNOT fra due blocchi si applica una CNOT a ogni coppia di qubit che occupano posizioni corrispondenti. Queste operazioni si dicono **trasversali**. Poiché ogni porta fisica coinvolge una sola posizione per blocco, un guasto a quella porta può danneggiare al più un qubit di ciascun blocco.

Nel 2009 Bryan Eastin ed Emanuel Knill dimostrarono che un codice quantistico in grado di rilevare errori arbitrari su una singola posizione non ammette un insieme universale di porte trasversali. Per ottenere le operazioni mancanti si può ricorrere, per esempio, alla preparazione di stati ausiliari e alle misure della lezione 7.3.

## Sindromi comuni a più errori di fase nel codice di Shor {#shor}

Nel codice di Shor il dato è distribuito su tre blocchi di tre qubit. Due misure di parità per blocco localizzano una singola inversione. Ai sei controlli interni si aggiungono due controlli che confrontano a coppie i segni relativi delle sovrapposizioni di 000 e 111 nei tre blocchi.

Qualunque sia la posizione scelta in un blocco, la porta Z lascia invariato il termine 000 e cambia il segno di 111. La sindrome identifica perciò il blocco e basta applicare Z a uno qualsiasi dei suoi qubit per correggere l’errore.

Si parla di **codice degenere** quando errori fisicamente distinti fra quelli correggibili hanno lo stesso effetto sugli stati codificati, a meno di una fase globale. Nel caso appena esaminato, le tre immagini dello spazio del codice coincidono e viene meno l’ipotesi di ortogonalità usata nella (2).

| Qubit fisici | Controlli | Errori corretti |
|---|---|---|
| 3 | 2 | una inversione |
| 5 | 4 | un errore arbitrario |
| 7 | 6 | un errore arbitrario |
| 9 | 8 | un errore arbitrario |

## Distanza del codice di superficie ed errore logico per ciclo {#superficie}

Il **codice di superficie**, derivato dai lavori di Alexei Kitaev, dispone i qubit su una griglia. Nella variante planare ruotata, un controllo coinvolge quattro qubit di dati all’interno della griglia e due lungo il bordo. La distanza $d$ è il numero minimo di qubit su cui deve agire un operatore di Pauli per alterare il dato logico lasciando invariata la sindrome.

Se la distanza è dispari e le misure della sindrome sono ideali, il codice corregge fino a $(d-1)/2$ errori su posizioni distinte. Per codificare un qubit logico nella griglia quadrata di questa variante occorrono $2d^2 - 1$ qubit fisici, contando un ausiliario per ciascun controllo.

A distanza sette il codice corregge fino a tre errori nelle condizioni appena descritte. I 49 qubit di dati e i 48 qubit di misura occupano in tutto 97 posizioni. Nell’esperimento su qubit superconduttori descritto da Google Quantum AI nel 2024 si impiegarono in tutto 101 qubit. I quattro aggiuntivi servivano a riportare nel sottospazio di calcolo i sistemi che avevano occupato livelli energetici superiori.

Per la memoria a distanza sette il gruppo misurò una probabilità di errore logico di circa lo 0,143% per ciclo. Per ogni incremento di due unità della distanza il fattore di riduzione stimato era 2,14. Il risultato riguarda la conservazione di un singolo qubit logico durante una successione di cicli di controllo e correzione.

## Protezione di una parola di 64 bit mediante controlli di parità {#classico}

In una memoria statica i transistor di ciascuna cella mantengono uno dei due stati che rappresentano le cifre binarie. Per proteggere una parola di 64 bit si possono aggiungere sette bit di controllo di Hamming. Le 128 sindromi disponibili bastano a distinguere l’assenza di errore da un’inversione in una qualsiasi delle 71 posizioni della parola estesa. Un ottavo bit controlla la parità complessiva della parola di 72 bit e permette di distinguere un errore doppio da uno singolo.

Una memoria quantistica richiede anche controlli sensibili agli errori di fase, che si devono poter ripetere senza misurare il dato logico. Per valutare il costo della protezione occorre quindi considerare, oltre ai qubit fisici, il lavoro del decodificatore classico che interpreta le sindromi raccolte nei diversi cicli.

## Esercizio: Preparazione dell’uno logico nel codice di Steane {#uno_logico}

Si trasformi lo stato logico $\ket{0}$ nello stato logico $\ket{1}$ del codice di Steane aggiungendo le porte necessarie in coda al circuito di preparazione. Si verifichino le otto parole presenti nella sovrapposizione finale e le fasi relative delle loro ampiezze.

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
Si mantenga inalterata la preparazione dello zero logico fino all’ultima CNOT compresa e si aggiungano le porte dopo di essa.
```
```suggerimento
Si individui l’operazione che sostituisce ogni cifra binaria con il suo complemento e se ne consideri l’effetto sulle otto parole della tabella.
```
