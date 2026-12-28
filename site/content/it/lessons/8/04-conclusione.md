---
titolo: Calcolabilità ed efficienza nella tesi di Church–Turing
obiettivo: Riconsiderare i limiti del calcolo e distinguere ciò che è dimostrato da ciò che è congetturato.
simbolo: nastro
fonti: A. M. Turing, On Computable Numbers, 1936 | R. P. Feynman, Simulating Physics with Computers, 1982 | D. Deutsch, Quantum Theory, the Church–Turing Principle and the Universal Quantum Computer, 1985 | F. Arute e altri, Quantum Supremacy Using a Programmable Superconducting Processor, 2019 | R. Raz, A. Tal, Oracle Separation of BQP and PH, 2019
---
Il passaggio dalla macchina di Turing al calcolatore quantistico ha conseguenze diverse per le due formulazioni della tesi di Church–Turing. La prima riguarda l’insieme dei problemi risolubili mediante un procedimento effettivo, mentre la seconda riguarda il costo della simulazione di un modello di calcolo mediante un altro.

```figura nome=storia
La cronologia raccoglie sette tappe della storia del calcolo, dalla definizione di calcolabilità agli standard post-quantum.
```

## La tesi originaria e la tesi estesa {#tesi}

La **tesi di Church–Turing** afferma che le funzioni calcolabili con un procedimento effettivo sono quelle calcolabili da una macchina di Turing. Il calcolo quantistico la conferma, perché un circuito su $n$ qubit si può simulare conservandone le $2^n$ ampiezze, con la precisione necessaria. L’insieme dei problemi risolubili rimane lo stesso; il problema dell’arresto è indecidibile anche per un calcolatore quantistico.

La versione quantitativa, spesso chiamata **tesi estesa**, afferma che ogni modello di calcolo fisicamente realizzabile può essere simulato da una macchina di Turing probabilistica con un aumento soltanto polinomiale del tempo. Le ricerche esposte in questo libro ne mettono in dubbio la validità: se la fattorizzazione non appartiene a BPP, e se un calcolatore quantistico di dimensioni arbitrarie può essere costruito, essa è falsa. Entrambe le premesse sono sostenute da indizi solidi, e nessuna delle due è dimostrata.

Deutsch propose di sostituirla con un principio di contenuto fisico: ogni sistema fisico finito può essere simulato, con la precisione desiderata, da un calcolatore quantistico universale. Una generalizzazione quantitativa richiederebbe che la simulazione sia anche efficiente, e la sua validità per le teorie che descrivono le interazioni fondamentali, e per la gravità, è un argomento di ricerca attuale.

## Tipi di vantaggio computazionale {#vantaggi}

Gli algoritmi studiati offrono vantaggi di specie differenti, che la tabella riassume.

| Algoritmo | Vantaggio | Fondamento |
|---|---|---|
| Deutsch–Jozsa | esponenziale rispetto ai soli procedimenti esatti | dimostrato, in interrogazioni |
| Bernstein–Vazirani | da $n$ a 1 | dimostrato, in interrogazioni |
| Simon | esponenziale | dimostrato, in interrogazioni |
| Grover | quadratico | dimostrato, in interrogazioni, e ottimale |
| Shor | superiore a ogni polinomio rispetto al miglior algoritmo classico conosciuto | congetturato |
| gioco di Bell | da 3/4 a 0,854 | dimostrato, senza ipotesi di calcolo |

Le separazioni dimostrate riguardano il numero delle consultazioni di un oracolo. Quelle relative al tempo di calcolo sono condizionate a ipotesi, e devono esserlo finché resta ignoto se P sia diversa da PSPACE. Il risultato più forte nel modello a oracoli è recente: nel 2018 Ran Raz e Avishay Tal hanno costruito un oracolo rispetto al quale BQP contiene problemi estranei all’intera gerarchia polinomiale, una successione di classi che generalizza NP. In quel modello un calcolatore quantistico conserverebbe un vantaggio anche se P e NP coincidessero.

Nella direzione opposta il teorema di Bennett, Bernstein, Brassard e Vazirani indica che la ricerca priva di struttura non ammette guadagni superiori a quello quadratico, e nulla fa ritenere che BQP comprenda i problemi NP-completi. Ne risulta che un calcolatore quantistico è una macchina specializzata, efficace nei problemi dotati di una simmetria che l’interferenza permette di riconoscere.

## Verifiche sperimentali del vantaggio quantistico {#esperimento}

Trattandosi di una congettura sulla fisica, la verifica spetta agli esperimenti. Nel 2019 un gruppo di ricercatori di Google eseguì su un processore di 53 qubit una successione di circuiti casuali, campionandone la distribuzione degli esiti in circa duecento secondi, un compito per il quale stimava necessari diecimila anni su un supercalcolatore. Negli anni seguenti algoritmi classici migliori ridussero drasticamente la seconda cifra, e nuovi esperimenti con un numero maggiore di qubit ristabilirono la distanza. Nel confronto, che prosegue tuttora, anche il termine classico del paragone si modifica quindi con il progresso degli algoritmi.

Il programma seguente è una versione minima di quell’esperimento. Una breve successione di porte produce una distribuzione irregolare, che con quattro qubit si calcola senza sforzo e che con cinquanta richiederebbe di sommare un numero proibitivo di contributi.

```esempio vista=results
// Campiona la distribuzione degli esiti di un piccolo circuito irregolare.

// Il registro contiene i quattro qubit del circuito.
qubit[4] q;
// Quattro bit conservano gli esiti.
bit[4] c;
// Prepara la sovrapposizione uniforme.
h q;
// Applica fasi controllate alle due coppie esterne.
cp(pi/2) q[3], q[2];
// Applica la stessa fase alla seconda coppia.
cp(pi/2) q[1], q[0];
// Applica una fase diversa a due qubit non adiacenti.
t q[{3, 1}];
// Collega i due qubit centrali.
cz q[2], q[1];
// Fa interferire i cammini.
h q;
// Legge i quattro qubit.
c = measure q;
```

## Problemi aperti di complessità e di realizzazione fisica {#aperto}

Alcune questioni sono di natura matematica: se BPP sia diversa da BQP, se la fattorizzazione sia davvero difficile per un calcolatore classico, se esistano algoritmi quantistici efficienti per i gruppi non commutativi e, di conseguenza, per i reticoli. Altre sono di natura fisica e tecnica: se la correzione degli errori si possa estendere ai milioni di qubit richiesti, e a quali condizioni. Resta aperta anche la questione dell’utilità, per la quale l’applicazione più promettente è la simulazione di molecole e materiali, da cui Feynman era partito, poiché il calcolatore e il sistema simulato seguono le stesse leggi.

Lo studio del costo fisico della cancellazione dell’informazione, avviato da Landauer, e quello delle correlazioni fra sistemi lontani, sviluppato da Bell, hanno precisato alcuni dei vincoli che le leggi fisiche impongono all’elaborazione dell’informazione. Il confronto fra gli algoritmi classici e quelli quantistici richiede perciò di specificare, accanto al problema matematico, le operazioni ammesse dal modello e le risorse di cui si misura il consumo.

## Esercizio: Quattro qubit con profondità minima {#ghz}

Si prepari lo stato $(\ket{0000} + \ket{1111})/\sqrt{2}$. Si usino una porta H e tre porte CNOT; disponendole in modo che due agiscano contemporaneamente, il circuito si conclude in tre passi, compreso quello della porta H.

```inizio
qubit[4] q;
// La preparazione dello stato.

```
```soluzione confronta=stato
qubit[4] q;
// Il primo passo crea la sovrapposizione.
h q[3];
// Il secondo passo estende il valore a metà del registro.
cx q[3], q[1];
// Il terzo passo comprende due porte, che agiscono su coppie disgiunte.
cx q[3], q[2];
cx q[1], q[0];
```
```sbagliata
qubit[4] q;
h q[3];
cx q[3], q[2];
cx q[3], q[1];
```
```sbagliata
qubit[4] q;
h q[3];
cx q[3], q[2];
cx q[2], q[1];
cx q[1], q[0];
```
```regola porte="h cx" numero=4 profondita=3
Usa una H e tre CNOT in tre strati. Due porte nello stesso strato devono agire su qubit disgiunti.
```
```suggerimento
Dopo la prima CNOT i qubit legati sono due, e ciascuno può comandare una nuova porta.
```
