---
titolo: Gli effetti del calcolo quantistico sulla crittografia
obiettivo: Distinguere le funzioni della cifratura e della firma digitale e valutare i tempi di migrazione in rapporto alla durata della riservatezza dei dati.
simbolo: orologio
fonti: W. Diffie, M. E. Hellman, New Directions in Cryptography, 1976 | M. Mosca, Cybersecurity in an Era with Quantum Computers, 2018 | NIST, FIPS 203, 204 e 205, 2024 | NIST, IR 8547, Transition to Post-Quantum Cryptography Standards, 2026 | NIST, Statement on Implications of Recent Research on Cryptographic Security, 3 dicembre 2026
---
Un archivio sanitario può contenere informazioni che devono restare riservate per decenni, anche quando il sistema usato per trasmetterle è già stato sostituito. Chi progetta il servizio deve quindi tenere conto sia della durata della protezione richiesta per ciascun documento sia del tempo necessario per aggiornare i programmi e i dispositivi che lo trattano.

Nel 2016 il National Institute of Standards and Technology (NIST) degli Stati Uniti avviò una selezione pubblica di algoritmi destinati a proteggere le comunicazioni anche in presenza di calcolatori quantistici. Per individuare le parti di un sistema a cui si applicano i nuovi standard conviene distinguere le funzioni che le chiavi svolgono nelle diverse fasi della comunicazione.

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

## Durata della riservatezza e tempi di migrazione {#prima}

Durante la sostituzione di un sistema crittografico, alcune applicazioni continuano a usare il sistema precedente fino al termine della migrazione. Si consideri l’ultimo documento trasmesso da una di queste applicazioni. Il periodo per cui deve rimanere riservato decorre dalla data di trasmissione, che può essere di parecchi anni successiva all’inizio dei lavori.

Michele Mosca ha espresso questa relazione fra le scadenze indicando con $x$ la durata richiesta della riservatezza, con $y$ il tempo necessario a completare la migrazione e con $z$ il tempo che si stima di avere a disposizione prima che il sistema in uso perda efficacia. Misurando i tre intervalli in anni, la protezione richiesta per gli ultimi documenti si estende oltre la scadenza prevista quando

$$x + y > z.$$

```figura nome=attesa
Nella fascia superiore, al tempo della migrazione segue il periodo di riservatezza dell’ultimo documento. Nel secondo caso il tratto rosso indica di quanto i sedici anni complessivi eccedono i quindici disponibili nella fascia inferiore.
```

La stima di $z$ dipende da previsioni sullo sviluppo dei dispositivi. Per valutare $x$ occorre conoscere la natura dei dati e gli obblighi di conservazione della riservatezza, mentre la stima di $y$ richiede un inventario dei sistemi da aggiornare, comprese le applicazioni che dipendono da servizi esterni.

Per le firme digitali conta anche la durata di esercizio dei dispositivi che le verificano. Un apparecchio che accetta soltanto aggiornamenti firmati deve poter riconoscere il nuovo formato di firma prima che il produttore cessi di usare quello precedente.

## Standard del NIST per lo scambio di chiavi e la firma digitale {#standard}

La **crittografia post-quantum** comprende metodi che si eseguono su calcolatori ordinari e sono progettati per conservare le proprie garanzie di sicurezza anche in presenza di calcolatori quantistici. Dei primi tre standard pubblicati dal NIST il 13 agosto 2024, uno specifica come due interlocutori possano stabilire una chiave condivisa e gli altri due descrivono come generare e verificare una firma digitale.

| Standard | Algoritmo | Funzione | Base matematica |
|---|---|---|---|
| FIPS 203 | ML-KEM | incapsulamento di una chiave | reticoli |
| FIPS 204 | ML-DSA | firma digitale | reticoli |
| FIPS 205 | SLH-DSA | firma digitale | funzioni hash |

Fra la selezione di un algoritmo e la pubblicazione dello standard che ne specifica l’uso possono trascorrere diversi anni. Il NIST ha selezionato anche Falcon per le firme digitali e, nel marzo 2025, HQC per stabilire una chiave condivisa. Quest’ultimo metodo si basa sui codici di correzione degli errori e offre un’alternativa a ML-KEM.

Nel rapporto IR 8547 dell’ottobre 2026 il NIST distingue due fasi della migrazione. Per gli schemi a chiave pubblica interessati, fra cui RSA e quelli a curve ellittiche elencati nel rapporto, il calendario prevede che l’uso sia sconsigliato dopo il 2030 ed escluso dagli standard e dalle linee guida dell’istituto dopo il 2035. Il comunicato del 3 dicembre 2026 invita a dare priorità ai sistemi critici e annuncia una revisione delle scadenze, senza indicare nuove date.

## Risorse fisiche del calcolo quantistico e dei protocolli crittografici {#distinzioni}

| Ambito | Operazione | Risorsa fisica |
|---|---|---|
| calcolo quantistico | eseguire un circuito quantistico | qubit, porte e apparati di misura |
| distribuzione quantistica delle chiavi | stabilire una chiave, come in BB84 | canale quantistico e canale classico autenticato |
| crittografia post-quantum | stabilire una chiave o firmare un documento | calcolatori e canali classici |

## Riduzioni e ipotesi nelle dimostrazioni di sicurezza {#classico}

Nella lezione 0.4 una riduzione permetteva di trasferire un risultato da un problema di decisione a un altro. In una dimostrazione di sicurezza per riduzione si stabilisce a quali condizioni un’ipotesi sul problema di partenza garantisca una proprietà del protocollo. L’enunciato precisa come si generano le chiavi, quali informazioni sono disponibili ai partecipanti e con quale probabilità deve valere la proprietà richiesta.

Il caso delle firme digitali illustra la necessità di delimitare la garanzia offerta dal protocollo. Quando verifica la firma di un documento, il destinatario usa una determinata chiave pubblica. Per attribuire il documento al mittente occorre inoltre che una fonte attendibile attesti il legame fra quella chiave e l’identità dichiarata, per esempio mediante un certificato digitale.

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
