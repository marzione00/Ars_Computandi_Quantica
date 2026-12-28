---
titolo: Gli effetti del calcolo quantistico sulla crittografia
obiettivo: Distinguere i cifrari compromessi da quelli indeboliti e stabilire quando sostituirli.
simbolo: orologio
fonti: W. Diffie, M. E. Hellman, New Directions in Cryptography, 1976 | M. Mosca, Cybersecurity in an Era with Quantum Computers, 2018 | NIST, FIPS 203, 204 e 205, 2024 | NIST, IR 8547, Transition to Post-Quantum Cryptography Standards, 2026 | NIST, Statement on Implications of Recent Research on Cryptographic Security, 3 dicembre 2026
---
La sicurezza delle comunicazioni digitali poggia, dalla fine degli anni Settanta, su problemi matematici che si presumono difficili. L’algoritmo di Shor ha mostrato che alcuni di essi sono facili per un calcolatore quantistico, e la questione è uscita dall’ambito teorico nel 2016, quando il NIST, l’ente statunitense per gli standard, aprì un concorso pubblico per i loro sostituti. La pianificazione della migrazione richiede una valutazione distinta per ciascun impiego, in funzione della durata prevista della protezione dei dati e dei tempi di sostituzione dei sistemi.

## Chiavi pubbliche e chiavi segrete {#famiglie}

Un collegamento protetto utilizza due famiglie di strumenti: la **crittografia a chiave pubblica**, che permette a due interlocutori che non si sono mai incontrati di concordare una chiave, e a chiunque di verificare una firma, e la **crittografia simmetrica**, che cifra i dati veri e propri con la chiave così stabilita.

Gli strumenti della prima famiglia attualmente più diffusi, RSA, lo scambio di Diffie e Hellman e le curve ellittiche, si riconducono alla ricerca di un periodo in un gruppo commutativo, e l’algoritmo di Shor li risolve in un tempo polinomiale. L’allungamento delle chiavi non offre un rimedio, poiché, se il costo dell’attacco cresce come $n^3$, raddoppiando la lunghezza lo si moltiplica soltanto per otto, mentre anche l’uso legittimo diventa più lento.

Gli strumenti della seconda famiglia sono meno esposti, perché un cifrario come AES è progettato per essere privo di regolarità, e l’attacco generale è la ricerca della chiave. L’algoritmo di Grover riduce il numero delle prove da $2^n$ a circa

$$\frac{\pi}{4}\, 2^{n/2},$$

e una chiave di 256 bit offre quindi, contro un avversario quantistico, un margine non inferiore a quello che una di 128 bit offre contro un avversario classico. Il programma seguente illustra l’attacco su una chiave di due bit.

```esempio vista=interference
// Trova una chiave di due bit con l’algoritmo di Grover; la chiave corretta è 10.

// Il registro contiene le quattro chiavi possibili.
qubit[2] k;
// Due bit conservano la chiave trovata.
bit[2] c;
// Prepara la sovrapposizione uniforme delle chiavi.
h k;
// La verifica comincia invertendo la seconda cifra, e trasforma 10 in 11.
x k[0];
// Cambia il segno dell’ampiezza della chiave corretta.
cz k[1], k[0];
// Ripristina la seconda cifra.
x k[0];
// Il diffusore comincia riportando lo stato uniforme in 00.
h k;
// Trasforma 00 in 11.
x k;
// Cambia il segno dell’ampiezza di 11.
cz k[1], k[0];
// Riporta 11 in 00.
x k;
// Conclude il diffusore.
h k;
// Legge la chiave corretta con certezza.
c = measure k;
```
```uscita
10 1
```

Anche per le chiavi di 128 bit il pericolo è remoto, giacché l’attacco richiederebbe circa $2^{64}$ iterazioni **consecutive**, ciascuna delle quali comprende due esecuzioni complete di AES su qubit protetti dagli errori, e per il teorema di Zalka esposto nel modulo 6 la suddivisione fra molte macchine è poco efficace; il NIST considera infatti adeguate le chiavi simmetriche di almeno 128 bit.

## Tempi di conservazione dei dati e migrazione {#prima}

Una macchina capace di eseguire l’algoritmo di Shor su chiavi reali non esiste, e nessuno è in grado di prevedere con sicurezza quando verrà costruita. Un messaggio intercettato oggi può però essere conservato e decifrato in seguito, e la minaccia riguarda quindi anche il presente. La condizione è stata espressa da Michele Mosca con una disuguaglianza. Sia $x$ il numero degli anni per i quali un dato deve rimanere segreto, $y$ il tempo necessario a sostituire i sistemi, $z$ quello che manca alla costruzione della macchina: una parte dei dati verrà esposta quando

$$x + y > z.$$

```figura nome=attesa
Nell’esempio della disuguaglianza di Mosca, il segmento rosso indica gli anni in cui dati ancora riservati potrebbero diventare leggibili.
```

Il valore di $z$ è incerto, mentre $x$ e $y$ ammontano spesso a molti anni: la sostituzione di un algoritmo in un’infrastruttura estesa ne ha richiesti in passato da dieci a venti. Le firme digitali sono soggette a un rischio di altra natura, perché una firma falsificata in futuro non altera le verifiche già compiute; esse vanno però sostituite prima che la macchina esista, e con anticipo nei dispositivi che resteranno a lungo in servizio.

## Gli standard {#standard}

La **crittografia post-quantum** si esegue su calcolatori ordinari e si fonda su problemi per i quali non si conosce un attacco efficiente, neppure quantistico. Al termine di otto anni di valutazioni pubbliche il NIST ha approvato, il 13 agosto 2024, i primi tre standard.

| Standard | Algoritmo | Funzione | Problema matematico |
|---|---|---|---|
| FIPS 203 | ML-KEM | stabilire una chiave | reticoli |
| FIPS 204 | ML-DSA | firmare | reticoli |
| FIPS 205 | SLH-DSA | firmare | funzioni hash |

Ne sono in preparazione altri due: una seconda firma fondata sui reticoli, derivata da Falcon, e HQC, un metodo per stabilire chiavi scelto nel marzo 2025 e basato sui codici di correzione, destinato a sostituire ML-KEM qualora i reticoli si rivelassero vulnerabili.

Il rapporto IR 8547, nella versione definitiva dell’ottobre 2026, sconsiglia l’uso di RSA e delle curve ellittiche dopo il 2030 e lo vieta, nell’ambito degli standard del NIST, dopo il 2035. Nel dicembre 2026 lo stesso istituto ha annunciato un calendario più serrato, le cui date non sono ancora state pubblicate.

## Ambiti della crittografia classica, quantistica e post-quantistica {#distinzioni}

| Nozione | Significato | Richiede dispositivi quantistici |
|---|---|---|
| calcolo quantistico | un modello di calcolo, e la causa della minaccia | sì |
| distribuzione quantistica delle chiavi | un protocollo che trasmette qubit, come BB84 | sì |
| crittografia post-quantum | matematica eseguita su calcolatori ordinari | no |

## Il ruolo delle riduzioni nelle dimostrazioni di sicurezza {#classico}

La crittografia moderna deduce la sicurezza di un cifrario da un’ipotesi, mediante una riduzione: si dimostra che chi violasse il cifrario saprebbe risolvere un problema ritenuto difficile. Rispetto alla teoria dell’NP-completezza, dalla quale il metodo proviene, le differenze sono due: la difficoltà deve sussistere per quasi tutti gli esempi generati a caso, anziché nel solo caso peggiore, e il problema di partenza non è mai stato dimostrato difficile, poiché una dimostrazione implicherebbe che P è diversa da NP. La fiducia deriva dall’esame prolungato da parte di molti studiosi, ed è per sua natura provvisoria. Per questa ragione gli standard si fondano su famiglie diverse di problemi, e molti sistemi combinano un metodo nuovo e uno tradizionale, in modo che la sicurezza rimanga finché almeno uno dei due resiste.

## Esercizio: Un’altra chiave {#chiave_01}

Si modifichi la verifica affinché la chiave corretta sia 01.

```inizio
qubit[2] k;
bit[2] c;
h k;
// La verifica della chiave.

// Il diffusore.
h k;
x k;
cz k[1], k[0];
x k;
h k;
c = measure k;
```
```soluzione confronta=uscita
qubit[2] k;
bit[2] c;
h k;
// La cifra nulla della chiave 01 è la prima, e viene invertita prima e dopo la fase controllata.
x k[1];
cz k[1], k[0];
x k[1];
h k;
x k;
cz k[1], k[0];
x k;
h k;
c = measure k;
```
```sbagliata
qubit[2] k;
bit[2] c;
h k;
cz k[1], k[0];
h k;
x k;
cz k[1], k[0];
x k;
h k;
c = measure k;
```
```suggerimento
Le porte X vanno applicate al qubit che nella chiave cercata vale 0.
```
