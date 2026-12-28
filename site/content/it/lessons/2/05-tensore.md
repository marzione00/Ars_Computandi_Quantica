---
titolo: Prodotto tensoriale ed entanglement
obiettivo: Costruire lo spazio degli stati di un sistema di più qubit e distinguere gli stati prodotto dagli stati puri entangled.
simbolo: legami
slide: 449
fonti: A. Einstein, B. Podolsky, N. Rosen, Can Quantum-Mechanical Description of Physical Reality Be Considered Complete?, 1935 | E. Schrödinger, Discussion of Probability Relations between Separated Systems, 1935 | J. S. Bell, On the Einstein Podolsky Rosen Paradox, 1964 | A. Aspect, J. Dalibard, G. Roger, Experimental Test of Bell’s Inequalities Using Time-Varying Analyzers, 1982 | Mermin, §1.5 | Haroche, Raimond, §2.4 | Wilde, §3.6
---
Nel 1935 Albert Einstein, Boris Podolsky e Nathan Rosen osservarono che, per opportuni stati di due sistemi lontani, la misura eseguita sul primo consente di prevedere con certezza il risultato di una misura sul secondo. Sulla base di un criterio di realtà e di un’ipotesi di località ne dedussero l’incompletezza della descrizione quantistica. Nel commentare il lavoro, Erwin Schrödinger introdusse il termine *Verschränkung*, che egli stesso tradusse con **entanglement**, per caratterizzare la relazione fra le parti di un sistema il cui stato puro non si fattorizza. Nel 1964 John Bell individuò un vincolo sulle correlazioni previste dalle teorie locali a variabili nascoste che alcune di queste preparazioni quantistiche violano.

## Il prodotto tensoriale {#prodotto}

Con due qubit gli stati distinguibili sono quattro, $\ket{00}$, $\ket{01}$, $\ket{10}$ e $\ket{11}$, e uno stato generico è una loro combinazione con quattro ampiezze. Se i qubit sono stati preparati indipendentemente, le ampiezze si moltiplicano, come le probabilità di eventi indipendenti, e il vettore complessivo è il **prodotto tensoriale** dei due:

$$\pmatrix{a_0 \\ a_1} \otimes \pmatrix{b_0 \\ b_1} = \pmatrix{a_0 b_0 \\ a_0 b_1 \\ a_1 b_0 \\ a_1 b_1}.$$

In generale $n$ qubit richiedono $2^n$ ampiezze. Anche una distribuzione di probabilità su $n$ bit è descritta da $2^n$ numeri, e la crescita esponenziale della descrizione è quindi comune ai due casi; la differenza consiste nel fatto che un singolo esperimento classico si svolge lungo una sola delle configurazioni, e per simularlo basta seguirne una estratta a caso, mentre le ampiezze interferiscono e devono essere considerate tutte.

```esempio vista=amplitudes
// Prepara due qubit indipendenti e verifica che le ampiezze sono prodotti.

// Il primo qubit corrisponde alla cifra di sinistra.
qubit a;
// Il secondo qubit corrisponde alla cifra di destra.
qubit b;
// Assegna al primo le ampiezze 3/5 e 4/5.
ry(2 * arccos(0.6)) a;
// Assegna al secondo due ampiezze uguali.
h b;
// Moltiplica per i la seconda ampiezza del secondo qubit, e con essa quelle di 01 e di 11.
s b;
```
```uscita
00 9/50
01 9/50
10 16/50
11 16/50
```

## Un criterio di separabilità {#criterio}

Disponendo le quattro ampiezze in una tabella $\psi_{ij}$, con $i$ valore del primo qubit e $j$ valore del secondo, la (1) afferma che lo stato è un prodotto quando la tabella ha elementi $a_i b_j$. In tal caso

$$\psi_{00}\,\psi_{11} - \psi_{01}\,\psi_{10} = a_0 b_0 a_1 b_1 - a_0 b_1 a_1 b_0 = 0.$$

Vale anche il viceversa, perché una matrice $2 \times 2$ con determinante nullo ha righe proporzionali; per sistemi di dimensione qualsiasi il criterio diventa la decomposizione di Schmidt, esposta nella lezione 9 di Algebra. Gli stati che non soddisfano la condizione si dicono **entangled**, e il caso di riferimento per tutto il libro è la coppia di Bell

$$\ket{\Phi^+} = \frac{\ket{00} + \ket{11}}{\sqrt{2}},$$

per la quale il determinante vale 1/2, il massimo possibile.

```figura nome=tensore
Nei primi tre esempi ciascuna ampiezza dei due qubit si fattorizza nel prodotto di un coefficiente di riga e di uno di colonna. Per la coppia di Bell questa fattorizzazione è impossibile.
```

Il circuito che prepara la coppia di Bell si compone di una porta H e di una CNOT.

```esempio vista=bonds
// Prepara una coppia di Bell.

// Il qubit è il primo della coppia.
qubit a;
// Il qubit è il secondo della coppia.
qubit b;
// Porta il primo qubit in una sovrapposizione: lo stato è ancora un prodotto.
h a;
// Inverte il secondo qubit nel termine in cui il primo vale 1, e rende i due qubit entangled.
cx a, b;
```
```uscita
00 1/2
11 1/2
```

La scheda **Legami** misura l’entropia di ciascun qubit, che dopo la CNOT vale 1 bit, il massimo, mentre quella della coppia è nulla. Nella teoria classica l’entropia di un insieme non può essere inferiore a quella di una sua parte, mentre in questo caso una conoscenza completa dello stato complessivo si accompagna alla massima incertezza sullo stato dei componenti.

## Correlazioni in basi diverse {#correlazione}

La concordanza degli esiti di una coppia di Bell potrebbe sembrare analoga a quella di due monete preparate con la stessa faccia. Lo stato (3) concorda tuttavia anche quando entrambi i qubit vengono misurati secondo X, poiché applicando la porta H a ciascuno si ottiene nuovamente la (3).

```esempio vista=interference
// Misura una coppia di Bell nella base formata dagli stati più e meno.

// Il qubit è il primo della coppia.
qubit a;
// Il qubit è il secondo della coppia.
qubit b;
// I due bit conservano gli esiti.
bit[2] c;
// Inizia la preparazione della coppia di Bell.
h a;
// Completa la preparazione.
cx a, b;
// Trasforma la misura del primo qubit in una misura di X.
h a;
// Trasforma nello stesso modo la misura del secondo.
h b;
// Legge il primo qubit: l’esito è casuale.
c[1] = measure a;
// Legge il secondo qubit: l’esito è uguale a quello del primo.
c[0] = measure b;
```
```uscita
00 1/2
11 1/2
```

Una mescolanza di 00 e 11 in parti uguali, misurata nello stesso modo, darebbe i quattro esiti con probabilità 1/4. Resta da stabilire se una spiegazione classica più elaborata, nella quale ogni coppia porti con sé le risposte a tutte le possibili domande, sia in grado di riprodurre i risultati.

## La disuguaglianza di Bell {#bell}

Si supponga che il primo sistema possieda due grandezze $A$ e $A'$ e il secondo due grandezze $B$ e $B'$, tutte con valori $\pm 1$ determinati in anticipo. La combinazione $A(B + B') + A'(B - B')$ vale sempre $+2$ oppure $-2$, perché una delle due parentesi è nulla e l’altra vale $\pm 2$. Le medie soddisfano pertanto la disuguaglianza, formulata in questa versione da John Clauser e collaboratori nel 1969,

$$|\langle AB \rangle + \langle AB' \rangle + \langle A'B \rangle - \langle A'B' \rangle| \leq 2.$$

Nella coppia di Bell si scelgano $A = Z$, $A' = X$, e per il secondo qubit due direzioni a 45° dalle precedenti. Ciascuno dei primi tre valori medi è uguale a $\cos 45° = 1/\sqrt{2}$ e il quarto a $-1/\sqrt{2}$, cosicché il primo membro vale

$$\frac{4}{\sqrt{2}} = 2\sqrt{2} \approx 2{,}83.$$

Il programma calcola il primo dei quattro termini: gli esiti concordano con probabilità $(1 + 1/\sqrt{2})/2 \approx 0{,}854$.

```esempio vista=results
// Misura la correlazione fra due direzioni che formano un angolo di 45 gradi.

// Il registro contiene i due qubit della coppia.
qubit[2] q;
// I due bit conservano gli esiti.
bit[2] c;
// Inizia la preparazione della coppia di Bell.
h q[1];
// Completa la preparazione.
cx q[1], q[0];
// Ruota la direzione di misura del secondo qubit di 45 gradi.
ry(-pi/4) q[0];
// Legge i due qubit: gli esiti uguali hanno probabilità complessiva 0,854.
c = measure q;
```
```uscita
00 0.426777
01 0.073223
10 0.073223
11 0.426777
```

Gli esperimenti, condotti da Clauser, da Alain Aspect nel 1982 e in seguito con precisione crescente, hanno confermato il valore quantistico e la violazione della (4); il premio Nobel del 2022 ne ha riconosciuto l’importanza. Le correlazioni dell’entanglement non si possono dunque attribuire a informazioni condivise in anticipo. Esse non permettono neppure di trasmettere segnali: gli esiti di ciascun qubit, considerati separatamente, sono casuali qualunque misura venga eseguita sull’altro.

## Il gioco di Bell e il limite delle strategie classiche {#classico}

La (4) ammette una lettura informatica, come limite alle prestazioni di due giocatori che cooperano senza comunicare. Un arbitro invia a ciascuno un bit casuale, $x$ e $y$, e i due vincono se le risposte $a$ e $b$ soddisfano $a \oplus b = x \wedge y$. Ogni strategia classica vince al più in tre casi su quattro, e il risultato si ottiene rispondendo sempre 0; condividendo una coppia di Bell e scegliendo le misure appena descritte si raggiunge la probabilità $\cos^2(\pi/8) \approx 0{,}854$. È uno dei pochi casi in cui un vantaggio quantistico è dimostrato senza ipotesi di complessità, e se ne fa uso per certificare dispositivi crittografici e generatori di numeri casuali di cui non si conosce il funzionamento interno.

## Esercizio: Preparazione di uno stato di Bell a parità dispari {#parita}

Si prepari lo stato $(\ket{01} + \ket{10})/\sqrt{2}$, nel quale i due qubit hanno sempre valori opposti.

```inizio
qubit a;
qubit b;
// La preparazione dello stato.

```
```soluzione confronta=stato
qubit a;
qubit b;
// Prepara una coppia di Bell.
h a;
cx a, b;
// Inverte il secondo qubit in entrambi i termini.
x b;
```
```sbagliata
qubit a;
qubit b;
h a;
z a;
cx a, b;
x b;
```
```suggerimento
Una sola porta, applicata a uno dei qubit della coppia di Bell, trasforma 00 in 01 e 11 in 10.
```
