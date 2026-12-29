## Esecuzione del circuito e lettura dei risultati

Con **Esegui** il laboratorio calcola la distribuzione degli esiti dell’intero circuito e simula una serie di misure. Nella tabella dei **Risultati** la lunghezza della barra rappresenta la probabilità calcolata, il tratto verticale indica la frequenza relativa nel campione e la colonna di destra riporta il numero di occorrenze.

Per confrontare queste quantità si può eseguire il programma `qubit q; bit c; h q; c = measure q;` impostando **Ripetizioni** su 100. La probabilità di leggere 1 è 1/2. Con le impostazioni iniziali del simulatore, l’esito 1 compare 47 volte nel primo campione e 51 nel secondo, che si ottiene con **Ripeti il campione**.

Per seguire una singola esecuzione si può avanzare di un’operazione con **Passo**, avviare la sequenza con **Al rallentatore** oppure selezionare una porta nel disegno. Le altre cinque schede si riferiscono tutte al passo selezionato.

- In **Ampiezze** la lunghezza di ogni freccia rappresenta il modulo dell’ampiezza e la direzione ne indica la fase. Per i registri di più di cinque qubit la scheda considera nulle, ai fini della visualizzazione, le probabilità non superiori a un miliardesimo. Se al termine del passo più di 128 stati di base superano questa soglia, mostra i 128 più probabili e riporta la probabilità complessiva degli altri.
- In **Interferenza** le frecce rappresentano i contributi che si sommano per formare un’ampiezza in uscita. La scheda mostra fino a 16 stati di base, dando precedenza a quelli che ricevono due contributi.
- In **Sfere** ciascun vettore di Bloch descrive lo stato di un singolo qubit, considerato separatamente dal resto del registro.
- Per le porte che agiscono su un massimo di tre qubit, controlli compresi, **Matrice** riporta l’intera matrice della porta. A ogni colonna corrisponde uno stato di base in ingresso e a ogni riga uno stato di base in uscita.
- Per i registri fino a otto qubit, **Legami** mostra l’entropia di ciascun qubit e l’informazione mutua di ogni coppia.

A ogni misura il simulatore estrae un esito secondo le probabilità calcolate in quel passo. Se sono possibili entrambi gli esiti e il simulatore ha estratto 0, il comando **Segui l’esito 1** consente di proseguire il calcolo a partire dallo stato corrispondente a 1. Se ha estratto 1, si può seguire allo stesso modo il ramo che corrisponde a 0.

## Lezioni, esercizi e salvataggio dei programmi

La **Modalità di lettura** estende la lezione all’intera pagina. Le figure animate si possono osservare in movimento o un fotogramma alla volta. Aprendo un esempio nel laboratorio se ne trasferisce una copia nell’editor, dove si può modificare il circuito e confrontarlo con l’originale che rimane nella lezione.

A seconda della consegna, **Verifica esercizio** controlla lo stato finale, la distribuzione degli esiti o l’intera trasformazione realizzata dal circuito. Due circuiti che producono le stesse probabilità possono avere ampiezze con fasi diverse. Se l’esercizio richiede un particolare stato, la sola concordanza delle probabilità può quindi essere insufficiente. Le soluzioni equivalenti devono rispettare anche gli eventuali vincoli sulle porte, sulla parte da completare e sul numero di strati.

Il programma rimane nell’editor quando si cambia lezione. Prima di aprire un altro esempio, cambiare lingua o chiudere la pagina, si possono conservare le modifiche con **Scarica .qasm** o **Copia collegamento**. Il laboratorio esegue il programma nel browser. Il collegamento ne contiene il testo integrale, che chiunque riceva l’indirizzo può leggere.

## Ordine dei qubit e dei bit classici

Per leggere l’etichetta di uno stato si percorrono le linee del circuito dall’alto verso il basso. I registri si susseguono nell’ordine di dichiarazione e, all’interno di ciascuno, i qubit compaiono in ordine di indice decrescente. Con `qubit[3] q;` si scrive dunque $\ket{q_2 q_1 q_0}$, come nelle diapositive dei moduli 5, 6 e 7. Nello stato `001` il qubit che vale 1 è `q[0]`.

Con due dichiarazioni distinte, `qubit a; qubit b;`, l’etichetta diventa $\ket{a\,b}$, secondo la convenzione dei moduli 3 e 4. La stessa regola determina l’ordine dei bit classici nei risultati.

## Istruzioni di OpenQASM 3

Il laboratorio simula circuiti ideali fino a 12 qubit e interpreta un sottoinsieme di **OpenQASM 3**. Ogni istruzione semplice termina con un punto e virgola. I caratteri `//` introducono un commento che si estende fino alla fine della riga. Le righe della tabella sono esempi indipendenti di sintassi.

| Istruzione | Effetto |
|---|---|
| `qubit[2] q;` | dichiara due qubit, entrambi nello stato 0 |
| `bit[2] c;` | dichiara un registro di due bit classici |
| `h q;` | applica la porta di Hadamard a ciascun qubit di `q` |
| `cx q[1], q[0];` | applica una CNOT con controllo `q[1]` e bersaglio `q[0]` |
| `rz(pi/4) q[0];` | ruota `q[0]` di π/4 radianti attorno all’asse z |
| `ctrl(2) @ z a, b, d;` | applica Z a `d` nella componente in cui `a` e `b` valgono entrambi 1 |
| `negctrl @ x a, b;` | applica X a `b` nella componente in cui `a` vale 0 |
| `inv @ s q;` | applica l’inversa della porta S a ciascun qubit di `q` |
| `gate nome(t) a, b { … }` | definisce una porta con parametro `t` sui qubit `a` e `b` |
| `for int i in [0:2] { … }` | esegue il blocco tre volte, con `i` uguale nell’ordine a 0, 1 e 2 |
| `c = measure q;` | misura ogni qubit di `q` e registra l’esito nel bit di `c` con lo stesso indice |
| `if (c == 1) { … }` | valuta la condizione una sola volta, all’ingresso, ed esegue il blocco se il valore di `c` è 1 |
| `reset q[0];` | riporta `q[0]` nello stato 0 |

Il file scaricato contiene l’intestazione di OpenQASM 3 e il riferimento alla libreria delle porte standard. Per eseguirlo in un altro ambiente occorre verificare che l’interprete riconosca le istruzioni impiegate nel circuito.
