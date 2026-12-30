---
titolo: Informazione e segretezza
obiettivo: Quantificare l’informazione di una sorgente e distinguere i requisiti di affidabilità e di segretezza della trasmissione.
simbolo: chiave
fonti: C. E. Shannon, A Mathematical Theory of Communication, 1948 | C. E. Shannon, Communication Theory of Secrecy Systems, 1949 | W. Diffie, M. E. Hellman, New Directions in Cryptography, 1976 | Wilde, §§2.1, 2.2, 10.1
---
La regola di maggioranza impiegata nella lezione 0.4 per ridurre la probabilità di errore di un algoritmo si applica anche alla trasmissione di un bit su un canale rumoroso. Se si inviano tre copie del bit, il destinatario può ricostruirne il valore anche quando il canale altera una delle copie. A parità di durata di ciascun invio, questa protezione triplica il tempo di trasmissione del messaggio.

Nella teoria matematica della comunicazione pubblicata nel 1948, Claude Shannon studiò la relazione fra la velocità con cui si trasmette l’informazione e la probabilità di errore. Per misurare la quantità di informazione fornita da una sorgente, Shannon considerò l’insieme dei messaggi che la sorgente può emettere e la probabilità di ciascuno, prescindendo dal loro significato.

## L’entropia di Shannon {#entropia}

Se una sorgente emette i simboli $x$ con probabilità $p(x)$, l’osservazione di un simbolo fornisce tanta più informazione quanto meno probabile era la sua emissione. La quantità media di informazione per simbolo prende il nome di **entropia** della sorgente e si esprime con la formula

$$H(X) = - \sum_x p(x) \log_2 p(x),$$

nella quale la base due del logaritmo determina l’unità di misura, il bit. Per una sorgente con due soli simboli l’entropia raggiunge il massimo di un bit quando i simboli sono equiprobabili e si annulla quando uno dei due viene emesso con certezza.

```figura nome=entropia
Ogni lancio della moneta produce uno dei due simboli, testa o croce. L’altezza della colonna indica l’entropia in bit per lancio al variare della probabilità di ottenere testa.
```

Per il primo teorema di Shannon, la codifica senza perdita di un blocco di $N$ simboli indipendenti con la stessa distribuzione richiede in media almeno $N H(X)$ bit. Dividendo per la lunghezza del blocco si vede che il numero medio di bit per simbolo è almeno pari all’entropia della sorgente. Il teorema assicura inoltre che, scegliendo opportunamente il codice e impiegando blocchi abbastanza lunghi, ci si può avvicinare a questo limite quanto si vuole.

L’analogo dell’entropia di Shannon per gli stati quantistici era stato introdotto da John von Neumann nel 1927. La lezione A.10 ne presenta la definizione e i moduli 2 e 7 ne illustrano le applicazioni.

## Il codice a ripetizione e la capacità del canale {#canale}

La compressione riduce il numero di bit necessari a rappresentare un messaggio. Per proteggerlo dai disturbi del canale si introduce poi una ridondanza che permetta al destinatario di correggere gli errori.

Nel codice a ripetizione con tre copie la decisione a maggioranza è errata se il canale altera esattamente due copie oppure tutte e tre. Il primo caso si può verificare in tre modi, a seconda di quale copia rimanga intatta. Se le alterazioni sono indipendenti e ciascuna copia ha una probabilità positiva $p$ di essere alterata, la somma delle probabilità dei due casi dà

$$p' = 3p^2(1 - p) + p^3,$$

un valore inferiore a $p$ quando $p < 1/2$. Ogni bit del messaggio richiede però tre usi del canale, per cui la velocità di trasmissione dei dati utili si riduce a un terzo.

```figura nome=canale
Il codificatore trasmette 111 e il canale altera la seconda cifra. Dalla sequenza ricevuta, 101, il decodificatore ricostruisce il bit 1 scegliendo il valore che compare due volte.
```

La **capacità** $C$ di un canale è il massimo, al variare della distribuzione degli ingressi, dell’informazione che l’uscita fornisce sull’ingresso. Shannon dimostrò che, a qualunque velocità di trasmissione inferiore a $C$, si può rendere la probabilità di errore arbitrariamente piccola scegliendo un codice opportuno e blocchi sufficientemente lunghi. Per un canale binario che inverte ciascun bit indipendentemente dagli altri con probabilità $p$, la capacità in bit per uso del canale vale

$$C = 1 + p \log_2 p + (1 - p) \log_2 (1 - p).$$

La dimostrazione di Shannon garantiva l’esistenza di tali codici e lasciava aperto il problema di costruirli. Fra i primi risultati in questa direzione figurano i codici pubblicati nel 1950 da Richard Hamming. Da uno di essi deriva il codice di Steane, che nel modulo 7 sarà impiegato per correggere un errore su un singolo qubit.

## La segretezza perfetta e il cifrario a blocco monouso {#segreto}

Per studiare la segretezza di una comunicazione occorre precisare quanta informazione sul messaggio acquisti chi osserva il solo testo cifrato. In un lavoro pubblicato nel 1949, frutto delle ricerche condotte durante la guerra, Shannon definì la **segretezza perfetta** come la proprietà di un cifrario per cui l’osservazione del cifrato lascia invariata la probabilità attribuita a ciascun messaggio.

Possiede questa proprietà il cifrario a blocco monouso, descritto da Frank Miller nel 1882 e sviluppato nuovamente a partire dal dispositivo telegrafico ideato da Gilbert Vernam intorno al 1917. Al messaggio $m$ si somma, bit per bit e modulo 2, una chiave $k$ della stessa lunghezza. La chiave è scelta con distribuzione uniforme, indipendentemente dal messaggio, e viene usata una volta sola. Le operazioni di cifratura e decifrazione sono espresse dalle relazioni

$$c = m \oplus k, \quad c \oplus k = m.$$

Fissati un messaggio e un cifrato della stessa lunghezza, esiste una sola chiave che trasforma il messaggio in quel cifrato. Poiché le chiavi sono equiprobabili, la probabilità di osservare il cifrato è la stessa per ogni scelta del messaggio.

```figura nome=cifrario
Nelle prime due righe si leggono il messaggio e la chiave. Ogni cifra della terza riga vale 1 se le due cifre sovrastanti sono diverse e 0 se sono uguali.
```

Nel programma seguente ciascuna delle quattro chiavi possibili trasforma il messaggio 10 in un cifrato diverso. Ai quattro esiti della tabella corrisponde quindi la stessa probabilità, pari a 1/4, qualunque sia il messaggio scelto.

```esempio vista=results
// Il circuito cifra il messaggio 10 con una chiave di due bit.

// Il registro k è destinato alla chiave.
qubit[2] k;
// Il registro m contiene dapprima il messaggio e poi il cifrato.
qubit[2] m;
// Il registro c conserva il risultato della misura.
bit[2] c;
// Il bit di peso maggiore viene posto a 1 per scrivere il messaggio 10.
x m[1];
// Le porte H preparano una sovrapposizione uniforme delle quattro chiavi.
h k;
// Le due porte CNOT sommano la chiave al messaggio, cifra per cifra, modulo 2.
cx k, m;
// La misura del registro m restituisce il cifrato.
c = measure m;
```
```uscita
00 1/4
01 1/4
10 1/4
11 1/4
```

Shannon dimostrò che, per garantire la segretezza perfetta di messaggi di lunghezza fissata, occorre una chiave lunga almeno quanto il messaggio. Mittente e destinatario devono quindi disporre di un mezzo sicuro per condividere in anticipo la chiave.

## Lo scambio di chiavi e la segretezza computazionale {#computazionale}

Nei sistemi che adottano un criterio di segretezza computazionale, la sicurezza dipende dalle risorse di calcolo necessarie per ricavare informazioni sul messaggio. In questo contesto ha particolare rilievo la nozione di **funzione unidirezionale**, una funzione che si può calcolare in modo efficiente e per la quale si ritiene difficile compiere l’operazione inversa.

Nel 1976 Whitfield Diffie e Martin Hellman proposero un metodo con cui due interlocutori possono concordare una chiave comunicando attraverso un canale pubblico. L’anno successivo Ronald Rivest, Adi Shamir e Leonard Adleman presentarono il sistema RSA. In entrambi i casi la sicurezza si fonda su ipotesi di complessità per le quali manca una dimostrazione.

Il rapporto fra queste ipotesi e il modello di calcolo adottato sarà ripreso nel modulo 5, dedicato all’algoritmo di Shor, e nel modulo 8, dedicato alla crittografia post-quantum. Il problema di condividere la chiave del cifrario di Vernam motiva invece lo studio della distribuzione quantistica delle chiavi nel modulo 7.

## Esercizio: Decifrazione con chiave condivisa {#decifrare}

Il registro `m` contiene il cifrato ottenuto sommando al messaggio la chiave `k`. Si completi il circuito del destinatario e si verifichi che, per qualunque valore della chiave condivisa, la misura restituisca il messaggio 10 con certezza.

```inizio
qubit[2] k;
qubit[2] m;
bit[2] c;
x m[1];
h k;
// Il mittente cifra il messaggio con la chiave condivisa.
cx k, m;
// Si inserisca qui l’operazione con cui il destinatario recupera il messaggio.

c = measure m;
```
```soluzione confronta=uscita
qubit[2] k;
qubit[2] m;
bit[2] c;
x m[1];
h k;
cx k, m;
// Il destinatario somma di nuovo la chiave per riottenere il messaggio.
cx k, m;
c = measure m;
```
```sbagliata
qubit[2] k;
qubit[2] m;
bit[2] c;
x m[1];
h k;
cx k, m;
h k;
c = measure m;
```
```regola richiede="cx\s+k[^;]*;[\s\S]*cx\s+k[^;]*;"
Per decifrare il messaggio occorre usare la chiave condivisa.
```
```suggerimento
Applicando due volte lo XOR con la stessa chiave si ottiene la stringa iniziale.
```
