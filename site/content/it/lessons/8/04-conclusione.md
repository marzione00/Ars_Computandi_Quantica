---
titolo: Calcolabilità ed efficienza nella tesi di Church–Turing
obiettivo: Confrontare le due formulazioni della tesi di Church–Turing e distinguere un limite sul numero di interrogazioni da una stima del tempo di esecuzione.
simbolo: nastro
fonti: A. M. Turing, On Computable Numbers, 1936 | R. P. Feynman, Simulating Physics with Computers, 1982 | D. Deutsch, Quantum Theory, the Church–Turing Principle and the Universal Quantum Computer, 1985 | F. Arute e altri, Quantum Supremacy Using a Programmable Superconducting Processor, 2019 | R. Raz, A. Tal, Oracle Separation of BQP and PH, 2019
---
La macchina universale di Turing della lezione 0.1 esegue programmi diversi a seconda delle istruzioni scritte sul nastro. Nel laboratorio la descrizione del circuito svolge una funzione analoga per il simulatore, che ne esegue le istruzioni e calcola le probabilità degli esiti delle misure.

Per rappresentare lo stato dei quattro qubit dell’ultimo circuito di questa lezione il simulatore conserva sedici ampiezze complesse. Con ogni qubit in più il loro numero raddoppia, fino a superare i mille miliardi per quaranta qubit. La tesi di Church–Turing della lezione 0.1 riguarda la possibilità di eseguire il calcolo, mentre la formulazione estesa della lezione 4.1 pone un vincolo anche sulle risorse necessarie alla simulazione.

```figura nome=storia
Nella cronologia il 1936 e il 1985 corrispondono a due formulazioni dell’universalità. La macchina universale di Turing può eseguire il programma di qualunque macchina di Turing descritta sul nastro, mentre nel modello di Deutsch la simulazione si estende ai sistemi quantistici.
```

## Calcolabilità e costo della rappresentazione dello stato {#tesi}

La **tesi di Church–Turing** afferma che ogni funzione calcolabile mediante un procedimento effettivo è calcolabile da una macchina di Turing. Per applicare la tesi al calcolo quantistico occorre precisare sia come si costruisca il circuito a partire dall’ingresso sia come si calcolino gli effetti delle singole porte.

Nel modello della lezione 4.1 un algoritmo classico genera la descrizione del circuito per ogni lunghezza dell’ingresso. Poiché gli elementi delle matrici delle porte sono calcolabili con precisione arbitraria, per un registro di $n$ qubit una macchina di Turing può aggiornare le $2^n$ ampiezze dopo ogni porta e approssimare la probabilità di accettazione.

Per i problemi di decisione in BQP, la probabilità di accettazione è al più 1/3 quando la risposta è negativa e almeno 2/3 quando è positiva. Per decidere il problema basta quindi che la macchina di Turing approssimi la probabilità con un errore assoluto inferiore a 1/6. La stima sarà inferiore a 1/2 nel primo caso e superiore a 1/2 nel secondo.

Se una famiglia di circuiti generata con queste regole decidesse il problema dell’arresto con le stesse garanzie di successo, la simulazione fornirebbe un procedimento effettivo per risolverlo, in contraddizione con il risultato della lezione 0.1.

A parità di precisione, ogni qubit aggiunto raddoppia la memoria occupata dalle ampiezze. Questo conteggio riguarda la simulazione che conserva l’intero vettore di stato e lascia aperta la possibilità di calcolare la risposta con un procedimento meno costoso.

Secondo la **tesi di Church–Turing estesa**, nella formulazione della lezione 4.1, una macchina di Turing probabilistica può simulare ogni calcolo fisicamente realizzabile con un aumento al più polinomiale del tempo di esecuzione.

Supponiamo che le famiglie di circuiti che definiscono BQP siano fisicamente realizzabili con un costo polinomiale. La simulazione prevista dalla tesi estesa permetterebbe allora di decidere in tempo polinomiale e con errore limitato ogni problema di BQP. Si avrebbe quindi l’inclusione di BQP in BPP e, per l’inclusione inversa dimostrata nella lezione 4.1, le due classi coinciderebbero.

Nel 1982 Richard Feynman esaminò il costo della simulazione dei sistemi quantistici e propose di affidarla a un sistema soggetto alle stesse leggi fisiche. Tre anni dopo David Deutsch descrisse una macchina quantistica universale e formulò come principio fisico la possibilità di simulare ogni sistema realizzabile con mezzi finiti. Per valutare l’efficienza della simulazione occorre stabilire come cresca il tempo di calcolo al variare delle dimensioni del sistema e della precisione richiesta.

## Criteri di confronto fra algoritmi classici e quantistici {#vantaggi}

Nel problema di Deutsch–Jozsa si sa che la funzione è costante oppure bilanciata. Per riconoscere con certezza una funzione costante, un algoritmo classico deve leggere nel caso peggiore più di metà della tabella, poiché fino a quel punto una funzione bilanciata potrebbe dare le stesse risposte.

Se si ammette una probabilità di errore prefissata, si possono scegliere gli ingressi a caso, in modo uniforme e con reinserimento. Per una funzione bilanciata, dopo la prima lettura ogni nuova interrogazione dimezza la probabilità che tutti i valori osservati coincidano. Si passa così da 1/8 con quattro letture a 1/64 con sette, qualunque sia la lunghezza della tabella.

Il criterio di successo va quindi specificato insieme alla grandezza che si confronta. Per esempio, nella prima riga della tabella si richiede la certezza della risposta e si conta il numero di interrogazioni. Nell’ultima, relativa al gioco di Bell della lezione 2.5, si vieta ai giocatori di comunicare dopo aver ricevuto gli ingressi e si confrontano le probabilità di vittoria.

| Caso | Vantaggio quantistico | Portata del risultato |
|---|---|---|
| Deutsch–Jozsa | esponenziale | numero di interrogazioni con risposta esatta |
| Bernstein–Vazirani | da $n$ a una | interrogazioni per determinare i coefficienti di una funzione lineare |
| Simon | esponenziale | numero di interrogazioni a errore limitato |
| Grover | quadratico e ottimale | interrogazioni per la ricerca senza struttura |
| Shor | superiore a ogni polinomio rispetto al miglior algoritmo classico conosciuto | congetturato |
| gioco di Bell (CHSH) | probabilità di vittoria da 3/4 a circa 0,854 | ingressi uniformi e indipendenti, senza comunicazione |

Nel conteggio delle interrogazioni ogni chiamata dell’oracolo ha costo unitario. Per stimare il tempo di esecuzione occorre conoscere anche la durata del circuito che realizza l’oracolo e quella delle operazioni che l’algoritmo esegue fra due chiamate.

Nella lezione 4.1 gli oracoli servivano anche a confrontare due modelli di calcolo ai quali si concede l’accesso alla stessa operazione. Nel lavoro diffuso nel 2018 e pubblicato nel 2019, Ran Raz e Avishay Tal costruirono un oracolo rispetto al quale BQP contiene problemi che non appartengono alla gerarchia polinomiale, una successione di classi che comprende P e NP. La separazione vale per le classi definite rispetto a quell’oracolo.

Nella ricerca senza struttura, il teorema di Bennett, Bernstein, Brassard e Vazirani stabilisce un limite inferiore al numero di interrogazioni per qualunque algoritmo quantistico a errore limitato. Nel problema della soddisfacibilità della lezione 0.4, l’algoritmo dispone dell’intera formula booleana e può esaminarne la struttura. Il limite dimostrato per la ricerca senza struttura lascia quindi aperta la questione dell’appartenenza dei problemi NP-completi a BQP.

## Campionamento su Sycamore e stima dei tempi di simulazione {#esperimento}

Nell’esperimento del 2019 descritto da Frank Arute e collaboratori, i ricercatori di Google raccolsero in circa 200 secondi un milione di esiti di uno stesso circuito generato casualmente ed eseguito sui 53 qubit attivi del processore Sycamore. Per ottenere un campione di qualità comparabile su un supercalcolatore classico, gli autori stimarono un tempo di circa diecimila anni.

A circuito e precisione invariati, la stima dei diecimila anni può diminuire con il perfezionamento dei metodi di simulazione, mentre i 200 secondi restano il tempo misurato su Sycamore. Entrambi i valori si riferiscono a un calcolo di dimensione fissata. La tesi estesa riguarda la crescita del costo lungo un’intera famiglia di circuiti.

Nel circuito a quattro qubit del laboratorio, il primo strato di porte H assegna a ciascuna delle sedici stringhe ampiezza 1/4 e quindi probabilità 1/16. Le porte intermedie modificano le fasi delle ampiezze conservandone i moduli. Con l’ultimo strato di H, ciascuna ampiezza di uscita si ottiene sommando i contributi delle sedici stringhe con segni che dipendono dall’esito. Le differenze di fase incidono così sulle probabilità di misura.

```esempio vista=results
// Il circuito viene eseguito più volte con le stesse porte.

// I quattro qubit partono dallo stato 0000.
qubit[4] q;
// Il registro classico conserva le quattro cifre di ogni esito.
bit[4] c;
// Dopo le quattro H ciascuna delle sedici ampiezze vale 1/4.
h q;
// La fase della componente 11 della prima coppia aumenta di un quarto di giro.
cp(pi/2) q[3], q[2];
// La stessa rotazione di fase riguarda la seconda coppia.
cp(pi/2) q[1], q[0];
// Ogni T aggiunge un ottavo di giro quando il qubit corrispondente vale uno.
t q[{3, 1}];
// CZ cambia il segno delle ampiezze per cui entrambi i bit centrali valgono uno.
cz q[2], q[1];
// Le H trasformano le differenze di fase in differenze di probabilità.
h q;
// Ogni misura del registro restituisce una sola delle sedici stringhe.
c = measure q;
```

Nella scheda **Risultati** le righe 0000 e 1000 riportano la stessa probabilità, circa il 15,36% per ciascun esito. Nell’ultima colonna compaiono i conteggi osservati, che possono differire anche quando le probabilità coincidono. Si scelgano cento ripetizioni e si confrontino i conteggi delle due righe in più campioni, usando il comando **Ripeti il campione**.

Per isolare l’effetto dell’ultimo strato di porte H si elimini soltanto la seconda istruzione `h q;` e si esegua di nuovo il programma. Poiché le porte intermedie hanno conservato i moduli delle ampiezze, tutte le stringhe hanno ora probabilità 1/16, pari al 6,25%.

## Precisione e risorse nella simulazione quantistica {#aperto}

Dalle inclusioni fra P, BPP, BQP e PSPACE dimostrate nella lezione 4.1 segue che, se P e PSPACE coincidessero, anche le due classi intermedie coinciderebbero. Basterebbe quindi esibire un problema di decisione che appartenga a BQP e dimostrare che è estraneo a BPP per separare anche P e PSPACE. Resta da stabilire se un tale problema esista.

Nel caso fisico discusso da Feynman il confronto fra due metodi di simulazione presuppone che si fissino la grandezza da stimare e l’errore ammesso. La precisione con cui si stima l’energia di una molecola, per esempio, dipende anche dal numero di misure. Al costo delle porte che simulano l’evoluzione si aggiunge quindi quello di preparare lo stato e ripetere l’esperimento fino a raggiungere la precisione assegnata.

Sul dispositivo fisico incide inoltre il costo della protezione dagli errori. Nella memoria della lezione 7.5, per esempio, il numero di qubit fisici per qubit logico cresce con la distanza del codice. Anche nel modello ideale due circuiti che preparano lo stesso stato con lo stesso numero di porte possono richiedere tempi diversi. Poiché le porte che agiscono su insiemi disgiunti di qubit si possono eseguire in parallelo, per stimare il tempo di preparazione occorre conoscere anche la profondità del circuito.

## Esercizio: Profondità minima di un circuito per lo stato GHZ a quattro qubit {#ghz}

A partire da quattro qubit inizialmente a zero, si prepari lo stato $(\ket{0000} + \ket{1111})/\sqrt{2}$ usando una H e tre CNOT. Si supponga che tutte le porte abbiano la stessa durata e che ogni coppia di qubit possa interagire direttamente. Si dispongano le quattro porte in tre strati, con al più un’operazione per qubit in ciascuno strato, e si dimostri che due strati non bastano.

```inizio
qubit[4] q;
// Si scelga il qubit su cui agisce la porta H.

```
```soluzione confronta=stato
qubit[4] q;
// La H prepara la sovrapposizione sul qubit q[3].
h q[3];
// Dopo la prima CNOT le cifre q[3] e q[1] coincidono in entrambi i termini.
cx q[3], q[1];
// Le due CNOT agiscono in parallelo perché le coppie sono disgiunte.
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
Si dispongano una H e tre CNOT in tre strati. Due porte possono appartenere allo stesso strato soltanto se non hanno qubit in comune.
```
```suggerimento
Dopo la H i due termini della sovrapposizione differiscono in una sola cifra. Una CNOT estende la differenza al bersaglio se le cifre di controllo dei due termini sono diverse e quelle del bersaglio coincidono. Si stabilisca prima quante cifre possono differire dopo il secondo strato e poi quali di esse si possono usare come controlli nel terzo.
```
