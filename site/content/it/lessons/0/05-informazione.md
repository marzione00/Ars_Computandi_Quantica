---
titolo: Informazione e segretezza
obiettivo: Quantificare l’informazione di una sorgente e distinguere i requisiti di affidabilità e di segretezza della trasmissione.
simbolo: chiave
fonti: C. E. Shannon, A Mathematical Theory of Communication, 1948 | C. E. Shannon, Communication Theory of Secrecy Systems, 1949 | W. Diffie, M. E. Hellman, New Directions in Cryptography, 1976 | Wilde, §§2.1, 2.2, 10.1
---
Nel 1948 Claude Shannon, allora ricercatore ai Bell Laboratories, formulò una teoria matematica della comunicazione per studiare la trasmissione dei messaggi lungo un canale soggetto a disturbi. Nella descrizione di Shannon la sorgente seleziona un messaggio fra più alternative, ciascuna delle quali ha una probabilità assegnata. Si può così quantificare l’informazione trasmessa a partire dalla distribuzione di probabilità dei messaggi, indipendentemente dal loro significato.

## L’entropia di Shannon {#entropia}

Se una sorgente emette i simboli $x$ con probabilità $p(x)$, la quantità di informazione fornita da un simbolo è tanto maggiore quanto più esso era improbabile, e la sua media è l’**entropia**

$$H(X) = - \sum_x p(x) \log_2 p(x),$$

misurata in bit. Fra due alternative l’entropia raggiunge il valore massimo, 1 bit, quando esse sono equiprobabili, e si annulla quando il risultato è certo.

```figura nome=entropia
Al variare della probabilità di ottenere testa, l’altezza della colonna indica l’entropia della sorgente, espressa in bit per lancio.
```

La scelta di questa funzione è giustificata dal ruolo che essa svolge nei teoremi. Il primo teorema di Shannon stabilisce che una lunga successione di $N$ simboli indipendenti si può codificare con un numero di bit vicino quanto si vuole a $N H(X)$, e che nessun codice può scendere sotto tale valore senza perdere informazione, cosicché l’entropia rappresenta il limite della compressione. John von Neumann ne aveva introdotto fin dal 1927 l’analogo per gli stati quantistici, che verrà impiegato nella lezione 10 di Algebra e nei moduli 2 e 7.

## La trasmissione attraverso un canale {#canale}

Per ridurre gli effetti del rumore si può trasmettere ciascun bit tre volte e decidere a maggioranza in ricezione. Al prezzo di triplicare la lunghezza del messaggio, la probabilità di errore per bit passa da $p$ a

$$p' = 3p^2(1 - p) + p^3,$$

che è minore di $p$ quando $p < 1/2$, mentre la velocità di trasmissione si riduce a un terzo. Era opinione comune che per rendere l’errore arbitrariamente piccolo si dovesse accettare una velocità arbitrariamente bassa.

```figura nome=canale
Nello schema di comunicazione di Shannon il destinatario può correggere un errore per blocco grazie alla ridondanza introdotta dal codice a ripetizione.
```

Shannon dimostrò invece che a ogni canale è associata una **capacità** $C$, uguale al massimo dell’informazione che l’uscita fornisce sull’ingresso, e che a qualunque velocità inferiore a $C$ esistono codici la cui probabilità di errore è piccola a piacere. Per un canale che inverte ogni bit con probabilità $p$ essa vale

$$C = 1 + p \log_2 p + (1 - p) \log_2 (1 - p).$$

La dimostrazione assicura l’esistenza dei codici senza costruirli, e la loro ricerca impegnò la disciplina per mezzo secolo, a partire dai codici che Richard Hamming pubblicò nel 1950. Il codice di Steane, che nel modulo 7 proteggerà un qubit da qualunque errore singolo, è costruito a partire da uno di essi.

## La segretezza perfetta {#segreto}

Durante la guerra Shannon aveva applicato le stesse idee alla crittografia, in un rapporto pubblicato nel 1949. Un cifrario offre **segretezza perfetta** quando la conoscenza del cifrato lascia immutate le probabilità dei messaggi, e il cifrario a blocco monouso, descritto da Frank Miller nel 1882 e sviluppato di nuovo a partire dal dispositivo telegrafico che Gilbert Vernam ideò intorno al 1917, possiede questa proprietà. Esso somma al messaggio $m$ una chiave $k$ della stessa lunghezza, estratta a caso e impiegata una volta soltanto:

$$c = m \oplus k, \quad c \oplus k = m.$$

Per ogni cifrato e per ogni messaggio esiste una e una sola chiave che trasforma il secondo nel primo; essendo le chiavi equiprobabili, il cifrato è compatibile in ugual misura con tutti i messaggi.

```figura nome=cifrario
Nel cifrario a blocco monouso, a uno stesso testo cifrato possono corrispondere messaggi diversi a seconda della chiave impiegata.
```

Il programma seguente cifra il messaggio 10 con una chiave casuale. La distribuzione del cifrato risulta uniforme, e sarebbe la stessa per qualunque altro messaggio.

```esempio vista=results
// Cifra il messaggio 10 con una chiave di due bit estratta a caso.

// Il registro contiene la chiave.
qubit[2] k;
// Il registro contiene il messaggio, che diventerà il cifrato.
qubit[2] m;
// Due bit conservano il cifrato.
bit[2] c;
// Scrive il messaggio 10.
x m[1];
// Estrae la chiave con probabilità uniforme.
h k;
// Somma la chiave al messaggio, un bit alla volta.
cx k, m;
// Legge il cifrato.
c = measure m;
```
```uscita
00 1/4
01 1/4
10 1/4
11 1/4
```

Shannon dimostrò inoltre che la segretezza perfetta esige una chiave lunga almeno quanto il messaggio, che deve a sua volta raggiungere entrambi gli interlocutori per una via sicura.

## La segretezza computazionale {#computazionale}

Le comunicazioni odierne hanno abbandonato la segretezza perfetta a favore di una segretezza fondata sul costo del calcolo. Nel 1976 Whitfield Diffie e Martin Hellman mostrarono che due persone possono concordare una chiave attraverso una linea intercettata, a condizione che esista una **funzione unidirezionale**, facile da calcolare e difficile da invertire; l’anno seguente Ronald Rivest, Adi Shamir e Leonard Adleman costruirono su principi affini il sistema RSA. La sicurezza dipende in entrambi i casi dal costo dei migliori algoritmi conosciuti, e quindi da ipotesi di complessità che nessuno ha dimostrato.

I moduli successivi riprendono la questione da tre lati. L’algoritmo di Shor invalida le ipotesi su cui poggiano Diffie–Hellman e RSA; la distribuzione quantistica delle chiavi, nel modulo 7, affronta con mezzi fisici il problema che il cifrario di Vernam lasciava irrisolto; la crittografia post-quantum, nel modulo 8, conserva l’impostazione computazionale e ne sostituisce i problemi difficili.

## Esercizio: Decifrazione con chiave condivisa {#decifrare}

Il registro `m` contiene il cifrato ottenuto sommando la chiave `k` al messaggio. Si aggiunga l’operazione con cui il destinatario ritrova il messaggio, in modo che l’esito sia 10 con certezza.

```inizio
qubit[2] k;
qubit[2] m;
bit[2] c;
x m[1];
h k;
// La cifratura.
cx k, m;
// La decifrazione.

c = measure m;
```
```soluzione confronta=uscita
qubit[2] k;
qubit[2] m;
bit[2] c;
x m[1];
h k;
cx k, m;
// Sommare la chiave una seconda volta ne annulla l’effetto.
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
La decifrazione deve servirsi della chiave.
```
```suggerimento
Lo XOR con la stessa stringa, applicato due volte, restituisce il valore di partenza.
```
