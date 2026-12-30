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

## Tempi di migrazione e durata della riservatezza dei dati {#prima}

Se la sostituzione di un sistema crittografico richiede sei anni, le ultime applicazioni da aggiornare possono continuare a usare il sistema precedente fino alla fine del sesto anno. Per un documento inviato a quella data, un periodo di riservatezza di dieci anni si concluderà dunque al termine del sedicesimo anno dall’inizio dei lavori.

Michele Mosca indica con $x$ la durata della riservatezza richiesta dopo la trasmissione, con $y$ il tempo necessario alla migrazione e con $z$ la durata residua stimata della protezione offerta dal sistema in uso. Per l’ultimo documento trasmesso con il vecchio sistema, l’obbligo di riservatezza si protrae oltre la scadenza prevista per la protezione dei dati quando

$$x + y > z.$$

```figura nome=attesa
Le due fasce hanno origine all’inizio dei lavori. Nella fascia superiore ai sei anni di migrazione seguono cinque anni di riservatezza nel primo caso e dieci nel secondo. Rispetto ai quindici anni disponibili nella fascia inferiore, si passa così da un margine di quattro anni a un anno di ritardo, indicato in rosso.
```

La stima di $z$ dipende dalle previsioni sull’evoluzione dei dispositivi. Per determinare $x$ si considerano la natura dei dati e gli obblighi di riservatezza, mentre per stimare $y$ occorre censire le applicazioni da aggiornare e tener conto dei tempi di adeguamento dei servizi esterni dai quali dipendono.

Per le firme digitali la durata della transizione dipende anche dalla vita utile dei dispositivi che le verificano. Se un apparecchio accetta soltanto aggiornamenti firmati, il produttore deve abilitarlo a riconoscere il nuovo formato prima di abbandonare il precedente.

## Standard del NIST e calendario della transizione {#standard}

I metodi della **crittografia post-quantum** si eseguono su calcolatori classici e sono progettati per offrire garanzie di sicurezza anche nei confronti di chi dispone di un calcolatore quantistico. Dei primi tre standard pubblicati dal NIST il 13 agosto 2024, il FIPS 203 specifica come stabilire una chiave condivisa, mentre il FIPS 204 e il FIPS 205 descrivono come generare e verificare le firme digitali.

| Standard | Algoritmo | Funzione | Base matematica |
|---|---|---|---|
| FIPS 203 | ML-KEM | incapsulamento di una chiave | reticoli |
| FIPS 204 | ML-DSA | firma digitale | reticoli |
| FIPS 205 | SLH-DSA | firma digitale | funzioni hash |

La selezione di un algoritmo e la pubblicazione dello standard che ne specifica l’uso sono due fasi distinte. Fra gli algoritmi selezionati dal NIST figurano anche Falcon per le firme digitali e HQC per stabilire una chiave condivisa. Quest’ultimo, scelto nel marzo 2025, si basa sui codici di correzione degli errori e offre un’alternativa a ML-KEM.

Il rapporto IR 8547 dell’ottobre 2026 distingue due scadenze per gli schemi a chiave pubblica che vi sono elencati, fra cui RSA e gli schemi a curve ellittiche. Secondo il calendario del rapporto, dopo il 2030 il NIST ne sconsiglia l’uso e dopo il 2035 non lo ammette più nei propri standard e nelle proprie linee guida. Nel comunicato del 3 dicembre 2026 l’istituto ha invitato le organizzazioni a dare priorità ai sistemi critici e ha annunciato una revisione delle scadenze, senza indicare nuove date.

## Risorse fisiche per il calcolo e la comunicazione {#distinzioni}

| Ambito | Operazione | Risorsa fisica |
|---|---|---|
| calcolo quantistico | eseguire un circuito quantistico | qubit, porte e apparati di misura |
| distribuzione quantistica delle chiavi | stabilire una chiave, come in BB84 | canale quantistico e canale classico autenticato |
| crittografia post-quantum | stabilire una chiave o firmare un documento | calcolatori e canali classici |

## Ipotesi e portata di una dimostrazione di sicurezza {#classico}

Nella lezione 0.4 una riduzione consentiva di trasferire un risultato da un problema di decisione a un altro. In una dimostrazione di sicurezza per riduzione si deduce una proprietà del protocollo da un’ipotesi sul problema di partenza. Per precisare la portata della conclusione occorre specificare come si generano le chiavi, quali informazioni sono accessibili a ciascun partecipante e con quale probabilità vale la proprietà enunciata.

Per verificare la firma di un documento il destinatario usa una determinata chiave pubblica. L’attribuzione del documento al mittente richiede anche la conferma che la chiave appartenga alla persona indicata. Un certificato digitale rilasciato da un’autorità di cui il destinatario si fida può attestare questo legame.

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
