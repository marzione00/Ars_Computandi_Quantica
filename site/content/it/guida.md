## Il laboratorio

Nel laboratorio il testo della lezione affianca l’editor del programma e la rappresentazione del circuito. Con **Esegui** si confrontano le probabilità esatte degli esiti con le frequenze osservate in un campione di misure simulate. I comandi **Al rallentatore** e **Passo** permettono di seguire una singola esecuzione porta per porta. Le schede descrivono lo stato del sistema allo stesso punto del calcolo.

- In **Risultati** si confrontano la distribuzione teorica degli esiti e le frequenze relative del campione.
- In **Ampiezze** la lunghezza di ogni freccia rappresenta il modulo e la direzione indica la fase. Se gli stati finali con probabilità non nulla sono più di 128, la vista mostra i 128 più probabili e indica la probabilità complessiva degli altri.
- La scheda **Interferenza** mostra i contributi che si sommano per formare ciascuna ampiezza dopo l’applicazione di una porta.
- In **Sfere** il vettore di Bloch rappresenta lo stato di ciascun qubit considerato separatamente dal resto del sistema.
- La scheda **Matrice** riporta gli elementi dell’operatore associato alla porta in esecuzione.
- In **Legami** si possono esaminare l’entropia dei singoli qubit e l’informazione mutua di ciascuna coppia.

Quando una misura ammette due esiti, il simulatore ne estrae uno in base alle rispettive probabilità. Per esaminare l’evoluzione corrispondente all’altro esito si può selezionare il ramo alternativo. Selezionando una porta nel circuito si raggiunge direttamente il passo corrispondente.

## Le lezioni e gli esercizi

La **Modalità di lettura** estende la lezione all’intera pagina. I comandi associati a ciascun esempio ne aprono una copia modificabile nel laboratorio, mantenendo inalterata la versione riportata nella lezione. Le animazioni si possono seguire in modo continuo oppure un fotogramma alla volta.

A seconda della consegna, il correttore verifica lo stato finale, la distribuzione degli esiti o l’intera trasformazione realizzata dal circuito. Sono ammesse soluzioni equivalenti che rispettino i vincoli specificati sulle porte, sulla porzione di circuito da completare e sul numero di strati. Il programma resta nell’editor quando si cambia lezione. Prima di aprire un altro esempio o di cambiare lingua è possibile scaricare il file con le modifiche. Poiché l’esecuzione avviene nel browser e il programma non viene inviato a un server, per conservarlo o condividerlo occorre salvare il file oppure copiare il collegamento che ne contiene il testo.

## L’ordine dei qubit

L’etichetta dello stato segue l’ordine dei qubit nel circuito, dall’alto verso il basso. I registri compaiono nell’ordine di dichiarazione e gli indici di ciascun registro in ordine decrescente. Alla dichiarazione `qubit[3] q;` corrisponde quindi la scrittura $\ket{q_2 q_1 q_0}$, con il qubit 0 all’estrema destra, secondo la convenzione delle slide dei moduli 5, 6 e 7. Per i due registri distinti `qubit a; qubit b;` si usa la notazione $\ket{a\,b}$ dei moduli 3 e 4. La stessa convenzione vale per i bit classici.

## Il linguaggio

Il laboratorio interpreta il sottoinsieme di **OpenQASM 3** dedicato alla descrizione dei circuiti. Il punto e virgola conclude le istruzioni semplici, mentre la sequenza `//` introduce un commento che si estende fino alla fine della riga.

| Scrittura | Significato |
|---|---|
| `qubit[2] q;` | dichiara due qubit, inizialmente in 0 |
| `bit[2] c;` | dichiara due bit classici |
| `h q;` | applica la porta a tutti i qubit del registro |
| `cx q[1], q[0];` | applica una CNOT con controllo `q[1]` e bersaglio `q[0]` |
| `rz(pi/4) q[0];` | applica una porta che dipende da un angolo |
| `ctrl(2) @ z a, b, d;` | aggiunge due controlli a una porta |
| `negctrl @ x a, b;` | aggiunge un controllo che agisce quando `a` vale 0 |
| `inv @ s q;` | applica l’inversa di una porta |
| `gate nome(t) a, b { … }` | definisce una porta mediante altre porte |
| `for int i in [0:2] { … }` | ripete le istruzioni, con gli estremi compresi |
| `c = measure q;` | misura i qubit e conserva gli esiti |
| `if (c == 1) { … }` | sceglie il ramo una sola volta, usando i valori dei bit all’ingresso nel blocco |
| `reset q[0];` | riporta un qubit in 0 |

Si possono simulare fino a 12 qubit. Un programma scaricato si può leggere con gli altri strumenti che accettano OpenQASM 3, fra i quali Qiskit.
