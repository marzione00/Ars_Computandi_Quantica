---
titolo: Che cosa cade e che cosa resta
obiettivo: Distinguere l’effetto di Shor da quello di Grover sui cifrari.
simbolo: orologio
fonti: NIST, FIPS 203, 204, 205, 2024 | NIST IR 8547
---
La crittografia di oggi usa due famiglie di strumenti, e un calcolatore quantistico le colpisce in modo molto diverso.

**Chiave pubblica.** RSA, Diffie–Hellman e le curve ellittiche poggiano sulla difficoltà di trovare un periodo nascosto. L’algoritmo di Shor lo trova in un tempo che cresce come una potenza della lunghezza della chiave: allungare la chiave non basta a difendersi. Cadono sia lo scambio delle chiavi sia le firme.

**Chiave segreta.** Per un cifrario come AES, senza una struttura da sfruttare, resta la ricerca di Grover: con chiavi di $n$ bit le prove scendono da $2^n$ a circa $2^{n/2}$. Raddoppiare la lunghezza della chiave ripristina il margine.

```esempio vista=interference
// Una chiave di due bit trovata con Grover. Il verificatore riconosce la chiave giusta: qui è 10.

// Le quattro chiavi possibili.
qubit[2] k;
// Due bit per la chiave trovata.
bit[2] c;
// Tutte le chiavi con la stessa ampiezza.
h k;
// La verifica: inverte k[0], così 10 diventa 11.
x k[0];
// Cambia il segno della chiave corretta.
cz k[1], k[0];
// Rimette k[0] com’era.
x k[0];
// Il diffusore: porta la media delle ampiezze sullo stato 00.
h k;
// Porta 00 in 11.
x k;
// Cambia segno a 11.
cz k[1], k[0];
// Riporta 11 in 00.
x k;
// Torna alle chiavi: la soluzione è stata ribaltata rispetto alla media.
h k;
// Legge la chiave: 10 con certezza.
c = measure k;
```
```uscita
10 1
```

Con 128 bit servirebbero circa $2^{64}$ iterazioni **una dopo l’altra**, ciascuna un’intera cifratura AES eseguita su qubit corretti dagli errori. Dividere il lavoro fra molte macchine aiuta poco: con $k$ macchine il tempo si riduce soltanto di $\sqrt{k}$.

## Perché cominciare prima {#prima}

Chi intercetta oggi un messaggio cifrato può conservarlo e decifrarlo quando avrà la macchina adatta. Si chiama *store now, decrypt later*. Se $x$ è il numero di anni per cui un dato deve restare segreto, $y$ quello necessario a cambiare i sistemi e $z$ il tempo che manca a un calcolatore quantistico capace di attaccarli, la protezione arriva tardi quando

$$x + y > z.$$

Il valore di $z$ è sconosciuto; $x$ e $y$ sono spesso di molti anni.

## I nuovi standard {#standard}

La **crittografia post-quantum** gira su calcolatori ordinari e usa problemi per i quali non è noto alcun attacco efficiente, nemmeno quantistico. Il 13 agosto 2024 il NIST ha pubblicato i primi tre standard.

| Standard | Nome | Funzione | Problema |
|---|---|---|---|
| FIPS 203 | ML-KEM | stabilire una chiave | reticoli |
| FIPS 204 | ML-DSA | firmare | reticoli |
| FIPS 205 | SLH-DSA | firmare | funzioni hash |

Il calendario del NIST prevede che RSA e curve ellittiche non siano più ammessi dopo il 2035. «Nessun attacco noto» è un’affermazione prudente: la fiducia viene da anni di tentativi falliti, senza una dimostrazione. Per questo gli standard usano problemi diversi fra loro, e molti sistemi combinano un algoritmo nuovo e uno tradizionale.

## Tre cose da tenere distinte {#distinzioni}

| Nome | Che cos’è | Serve hardware quantistico |
|---|---|---|
| Calcolo quantistico | la minaccia, e uno strumento | sì |
| QKD, come BB84 | scambio di chiavi con stati fisici | sì |
| Post-quantum | matematica su calcolatori ordinari | no |

## Esercizio: Un’altra chiave {#chiave_01}

Cambia il verificatore perché la chiave giusta sia 01.

```inizio
qubit[2] k;
bit[2] c;
h k;
// Verifica.

// Diffusore.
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
Nella chiave 01 lo zero è `k[1]`.
```
