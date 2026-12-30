## Probabilità e frequenze di misura

Il comando **Esegui** calcola la distribuzione di probabilità degli esiti del circuito e, a partire da questa distribuzione, simula una serie di misure. Nella scheda **Risultati** si possono confrontare la probabilità di ciascun esito e la frequenza relativa con cui si presenta nel campione.

Si consideri il programma `qubit q; bit c; h q; c = measure q;`. La porta di Hadamard prepara uno stato in cui la misura dà 0 e 1 con uguale probabilità. Impostando **Ripetizioni** su 100 e conservando le altre impostazioni iniziali, nella riga dell’esito 1 si legge a destra il numero di occorrenze, 47. La barra si estende fino al 50%, che è la probabilità calcolata, e il tratto verticale indica la frequenza relativa osservata, pari al 47%.

Con **Ripeti il campione** si ottiene una seconda serie di cento misure, nella quale l’esito 1 compare 51 volte. Il tratto verticale si sposta al 51%, mentre la lunghezza della barra rimane invariata perché la probabilità dipende dallo stato preparato dal circuito.

Fino a 16 esiti i risultati sono raccolti in una tabella. Nelle distribuzioni con più esiti, per le percentuali che si arrotonderebbero a 0% o a 100% la tabella indica rispettivamente un valore inferiore allo 0,01% o superiore al 99,99%. Oltre i 16 esiti, un grafico ne rappresenta la distribuzione e la didascalia elenca gli otto più probabili. Se il programma non registra esiti di misura, le probabilità si riferiscono a una misura di tutti i qubit al termine del calcolo.

## Evoluzione dello stato lungo il circuito

Per seguire una singola esecuzione si può avanzare di un’operazione alla volta con **Passo** oppure avviare la successione dei passi con **Al rallentatore**. Selezionando una porta nel disegno si passa direttamente all’operazione corrispondente, che si può esaminare nelle cinque schede seguenti.

- In **Ampiezze** il raggio di ciascun disco rappresenta il modulo dell’ampiezza e la direzione della freccia ne indica la fase. Per registri di più di cinque qubit, ai soli fini della rappresentazione, si considerano nulle le probabilità non superiori a un miliardesimo. Se alla fine del passo più di 128 stati della base superano questa soglia, la scheda mostra i 128 più probabili e indica la probabilità complessiva di quelli esclusi.
- In **Interferenza** si ricostruisce ciascuna ampiezza in uscita sommando le frecce che ne rappresentano i singoli contributi. La scheda mostra fino a 16 stati della base, dando precedenza a quelli che ricevono due contributi.
- Nella scheda **Sfere** il vettore di Bloch di ciascun qubit ne descrive lo stato ridotto, ossia lo stato che si ottiene considerando quel qubit separatamente dal resto del registro.
- Per una porta che agisce su un massimo di tre qubit, inclusi quelli di controllo, la scheda **Matrice** riporta la matrice completa. Scelta la colonna dello stato in ingresso, lungo le righe si leggono le ampiezze dei singoli stati della base in uscita.
- Per registri fino a otto qubit, la scheda **Legami** riporta l’entropia di ciascun qubit e l’informazione mutua per ogni coppia di qubit.

A ogni misura il simulatore estrae un esito secondo le probabilità determinate dallo stato immediatamente precedente. Se ciascuno dei due esiti ha probabilità almeno pari a un miliardesimo, si può seguire il calcolo anche nell’altro ramo. Per esempio, dopo aver ottenuto 0, con **Segui l’esito 1** si riprende il calcolo dallo stato che si sarebbe ottenuto leggendo 1. Dopo l’esito 1 è disponibile il comando **Segui l’esito 0**.

## Lezioni ed esercizi

Con **Modalità di lettura** la lezione occupa l’intera pagina. Le figure animate si possono seguire in movimento o esaminare un fotogramma alla volta. Aprendo un esempio nel laboratorio se ne trasferisce una copia nell’editor, dove si può modificare il circuito per confrontarne i risultati con quelli dell’originale conservato nella lezione.

A seconda della consegna, il comando **Verifica esercizio** controlla la distribuzione degli esiti, lo stato finale o l’intera trasformazione realizzata dal circuito. Se si richiede di preparare uno stato assegnato, il controllo riguarda anche le fasi relative delle ampiezze. Due stati che differiscono per queste fasi possono infatti dare le stesse probabilità di misura nella base di calcolo. Ogni soluzione deve inoltre rispettare gli eventuali vincoli sulle porte ammesse, sulla parte da completare e sul numero di strati.

## Salvataggio e condivisione dei programmi

Quando si cambia lezione, il programma rimane nell’editor. Prima di aprire un nuovo esempio, cambiare lingua o chiudere la pagina, si possono salvare le modifiche con **Scarica .qasm** oppure con **Copia collegamento**. Nel primo caso si ottiene un file, nel secondo un indirizzo che contiene il testo integrale del programma. Chi riceve il collegamento può quindi leggere il codice ed eseguirlo nel proprio browser.

## Ordine dei qubit e dei bit classici

Leggendo da sinistra a destra l’etichetta di uno stato si incontrano i qubit nello stesso ordine in cui compaiono nel circuito dall’alto verso il basso. I registri compaiono nell’ordine in cui sono dichiarati e, all’interno di ciascuno, gli indici dei qubit sono disposti in ordine decrescente.

Con la dichiarazione `qubit[3] q;` l’etichetta è dunque $\ket{q_2 q_1 q_0}$, secondo la convenzione delle diapositive dei moduli 5, 6 e 7. Nello stato `001` la cifra 1, all’estrema destra, corrisponde al qubit `q[0]`. Con le due dichiarazioni separate `qubit a; qubit b;` si ottiene invece $\ket{a\,b}$, come nei moduli 3 e 4. La stessa regola determina l’ordine dei bit classici nella tabella dei risultati.

## Istruzioni di OpenQASM 3

Il laboratorio interpreta un sottoinsieme di **OpenQASM 3** e simula circuiti ideali fino a 12 qubit. Un punto e virgola conclude ogni istruzione semplice, mentre i caratteri `//` introducono un commento che termina alla fine della riga. Ciascuna riga della tabella illustra un costrutto del linguaggio e si legge indipendentemente dalle altre.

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

Il file scaricato comprende l’intestazione di OpenQASM 3 e il riferimento alla libreria delle porte standard. Per eseguire il circuito in un altro ambiente occorre accertarsi che l’interprete riconosca tutte le istruzioni impiegate nel programma.
