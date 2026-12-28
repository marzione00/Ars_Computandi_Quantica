## Il laboratorio

La pagina è divisa in tre parti: a sinistra i testi, al centro il programma, a destra il circuito e lo stato dei qubit. Il pulsante **Esegui** calcola le probabilità esatte di tutti i risultati, alle quali affianca un campione di misure simulate, quale lo fornirebbe un dispositivo. I pulsanti **Al rallentatore** e **Passo** seguono invece una singola esecuzione, una porta alla volta, e le schede ne mostrano il medesimo istante da punti di vista differenti.

- **Risultati**: le probabilità degli esiti, calcolate e ottenute per campionamento.
- In **Ampiezze** la lunghezza di ogni freccia rappresenta il modulo e la direzione indica la fase. Se gli stati finali con probabilità non nulla sono più di 128, la vista mostra i 128 più probabili e indica la probabilità complessiva degli altri.
- **Interferenza**: i contributi che formano ciascuna nuova ampiezza, e il modo in cui si sommano.
- **Sfere**: il vettore di Bloch di ogni qubit considerato separatamente dagli altri.
- **Matrice**: l’operatore corrispondente alla porta in corso.
- **Legami**: l’entropia di ciascun qubit e l’informazione condivisa da ogni coppia.

Quando una misura ammette due esiti il laboratorio ne estrae uno secondo le rispettive probabilità, e permette di seguire anche l’altro. Premendo una porta nel disegno si raggiunge direttamente il passo corrispondente.

## Le lezioni e gli esercizi

Una lezione si può leggere accanto al programma oppure, con la **Modalità di lettura**, a pagina intera. Ogni esempio possiede i pulsanti che lo aprono nel laboratorio, e può essere modificato liberamente, poiché il testo della lezione conserva l’originale. Le figure animate procedono da sole o un momento alla volta.

La verifica di un esercizio confronta ciò che il programma calcola con ciò che viene richiesto, cioè lo stato finale, le probabilità degli esiti o l’intera trasformazione, secondo i casi. Il correttore accetta soluzioni equivalenti che rispettano i vincoli indicati, come le porte ammesse, la parte di circuito da completare e il numero di strati. Quando si cambia lezione, il programma modificato rimane nell’editor. Prima di aprire un altro esempio o cambiare lingua si possono scaricare le modifiche. I programmi rimangono nella pagina e non vengono inviati ad alcun server; per conservarli o trasmetterli si può scaricare il file oppure copiare un collegamento che li contiene.

## L’ordine dei qubit

L’etichetta di uno stato si legge secondo l’ordine del disegno, dall’alto verso il basso: precedono i registri dichiarati per primi e, all’interno di un registro, gli indici più alti. Con `qubit[3] q;` lo stato si scrive quindi $\ket{q_2 q_1 q_0}$, e il qubit 0 corrisponde all’ultima cifra, come nelle slide dei moduli 5, 6 e 7. Con `qubit a; qubit b;` si scrive $\ket{a\,b}$, come in quelle dei moduli 3 e 4. I bit classici seguono la stessa regola.

## Il linguaggio

I programmi sono scritti nella parte di **OpenQASM 3** che riguarda i circuiti. Ogni istruzione termina con un punto e virgola, e i due segni `//` introducono un commento.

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
