---
titolo: Equazioni con errori
obiettivo: Cifrare un bit mediante un sistema lineare approssimato e riconoscerne la struttura negli standard.
simbolo: equazioni
fonti: O. Regev, On Lattices, Learning with Errors, Random Linear Codes, and Cryptography, 2005 | V. Lyubashevsky, C. Peikert, O. Regev, On Ideal Lattices and Learning with Errors over Rings, 2010 | A. W. Cross, G. Smith, J. A. Smolin, Quantum Learning Robust Against Noise, 2015 | NIST, FIPS 203, 2024
---
L’eliminazione, il procedimento con cui si risolvono i sistemi di equazioni lineari, era descritta nella matematica cinese antica e porta oggi il nome di Gauss. Con $n$ incognite richiede un numero di operazioni proporzionale a $n^3$, ed è efficace anche quando i coefficienti sono interi modulo $q$. Nel 2005 Oded Regev studiò il caso in cui ciascuna equazione contiene un piccolo errore ignoto. Il problema, che ne ha ricevuto il nome di **apprendimento con errori** (*learning with errors*, LWE), risultò difficile quanto i problemi sui reticoli, e la sua formulazione elementare lo ha reso il fondamento della crittografia dei nuovi standard.

## Il problema {#problema}

Il segreto è un vettore $\mathbf{s}$ di $n$ interi modulo $q$. Si conoscono quante si vogliono coppie $(\mathbf{a}_i, b_i)$, nelle quali $\mathbf{a}_i$ è un vettore casuale e

$$b_i = \mathbf{a}_i \cdot \mathbf{s} + e_i \pmod{q},$$

con errori $e_i$ piccoli rispetto a $q$ ed estratti a caso. Si chiede $\mathbf{s}$.

Senza errori bastano $n$ equazioni indipendenti. In presenza di errori l’eliminazione fallisce, poiché la combinazione delle equazioni con coefficienti arbitrari modulo $q$ li moltiplica e li somma, finché ricoprono tutti i valori possibili. Geometricamente i vettori $(\mathbf{a}_1 \cdot \mathbf{s}, \mathbf{a}_2 \cdot \mathbf{s}, \ldots)$ formano un reticolo, e il vettore dei $b_i$ è un punto vicino a uno di essi: ritrovare $\mathbf{s}$ equivale a trovare il punto del reticolo più vicino. Regev dimostrò che un algoritmo efficiente per esempi casuali fornirebbe un algoritmo **quantistico** efficiente per il caso peggiore di un problema approssimato sui reticoli, e per questo risultato ricevette nel 2018 il premio Gödel.

## La cifratura di un bit {#cifrare}

La chiave segreta è $\mathbf{s}$, quella pubblica un elenco di $m$ coppie della forma (1). Per cifrare un bit $\mu$ si sceglie a caso un sottoinsieme $R$ delle righe, e si calcolano

$$\mathbf{u} = \sum_{i \in R} \mathbf{a}_i, \quad v = \sum_{i \in R} b_i + \mu \left\lfloor \frac{q}{2} \right\rfloor \pmod{q}.$$

Chi possiede $\mathbf{s}$ sottrae $\mathbf{u} \cdot \mathbf{s}$ da $v$ e trova

$$v - \mathbf{u} \cdot \mathbf{s} = \sum_{i \in R} e_i + \mu \left\lfloor \frac{q}{2} \right\rfloor \pmod{q},$$

un numero vicino a 0 se il bit è 0, vicino a $q/2$ se è 1. La lettura è corretta finché la somma degli errori non supera $q/4$ in valore assoluto.

```figura nome=quadrante
Nel caso q = 97, le due regioni della circonferenza dei residui modulo q corrispondono ai due possibili valori del bit.
```

I parametri di un cifrario sono il risultato di un compromesso: errori troppo piccoli rendono possibile risalire al segreto, errori troppo grandi rendono inaffidabile la lettura. Nell’esperimento, con numeri minimi, si osservano entrambi gli estremi: ponendo a zero l’errore le prime quattro equazioni rivelano il segreto, aumentandolo la decifrazione comincia a fallire.

```esperimento nome=equazioni
```

## Una versione con numeri di un bit {#parita}

Per $q = 2$ il prodotto scalare $\mathbf{a} \cdot \mathbf{s}$ è quello del problema di Bernstein e Vazirani, e la (1) descrive l’osservazione di una funzione lineare con risposte talvolta errate. Le due situazioni differiscono per il tipo di accesso: quando si può interrogare la funzione su una sovrapposizione, il segreto si trova con una sola interrogazione, e un risultato del 2015 mostra che ciò rimane possibile, con poche ripetizioni, anche se le risposte sono affette da errore. Il programma seguente impiega un solo **campione quantistico**, cioè lo stato $\sum_x \ket{x}\ket{s \cdot x}$, e ricava $s = 101$ con probabilità 1/2, riconoscendo dal valore dell’ultimo qubit quando il risultato è valido.

```esempio vista=interference
// Ricava il segreto 101 da un campione quantistico della funzione s · x.

// Il registro contiene la sovrapposizione dei vettori a.
qubit[3] a;
// Il qubit contiene il valore del prodotto scalare.
qubit b;
// I primi tre bit conservano il segreto, l’ultimo indica se il risultato è valido.
bit[4] c;
// Prepara la sovrapposizione degli otto vettori.
h a;
// Somma il contributo della prima cifra del segreto.
cx a[2], b;
// Somma il contributo dell’ultima cifra, e completa il campione.
cx a[0], b;
// Applica la trasformata al registro.
h a;
// Applica la stessa trasformata al qubit del valore.
h b;
// Legge il registro.
c[1:3] = measure a;
// Legge il qubit di controllo: se vale 1 il registro contiene il segreto.
c[0] = measure b;
```
```uscita
0000 1/2
1011 1/2
```

L’attacco è inapplicabile ai cifrari, perché chi li vuole violare dispone di coppie numeriche già misurate, che nessuna operazione può ricomporre in una sovrapposizione. L’ipotesi di sicurezza va dunque riferita ai campioni classici, e l’osservazione conferma quanto si è detto nel modulo 4: la stessa funzione può essere facile o difficile secondo il modo in cui è consentito consultarla.

## Da LWE a ML-KEM {#mlkem}

Lo schema precedente trasmette un bit alla volta con chiavi molto estese. Nel 2010 Vadim Lyubashevsky, Chris Peikert e Regev sostituirono ai numeri i polinomi, considerati modulo $X^{n} + 1$; una sola moltiplicazione fra polinomi, eseguita rapidamente con una trasformata di Fourier discreta, equivale a $n$ equazioni. Lo standard **ML-KEM** adotta polinomi con 256 coefficienti modulo 3329, organizzati in piccole matrici, e ne varia le dimensioni secondo il livello di sicurezza. Questa struttura è la causa sia dell’efficienza sia dell’attenzione rivolta agli attacchi descritti nella lezione precedente.

Nello standard FIPS 203 la funzione di ML-KEM è l’**incapsulamento** di una chiave. Bob genera una coppia di chiavi e rende pubblica quella di incapsulamento. Alice usa questa chiave per ottenere due valori, un segreto condiviso di 32 byte e un cifrato che invia a Bob. Per ricavare lo stesso segreto dal cifrato, Bob usa la chiave privata di decapsulamento.

La tabella riporta le dimensioni dei due oggetti che possono transitare sul canale pubblico. Il segreto ha la stessa lunghezza per tutti e tre gli insiemi di parametri e rimane presso i due interlocutori.

| Versione | Dimensione del reticolo | Chiave pubblica | Cifrato |
|---|---|---|---|
| ML-KEM-512 | 512 | 800 byte | 768 byte |
| ML-KEM-768 | 768 | 1184 byte | 1088 byte |
| ML-KEM-1024 | 1024 | 1568 byte | 1568 byte |

Per stimare il volume dei dati scambiati con ML-KEM-768 si deve tener conto di come Alice ottiene la chiave pubblica di Bob. Se la riceve insieme ai dati della sessione, la chiave e il cifrato occupano in tutto 2272 byte. Se ne possiede già una copia autenticata, per l’incapsulamento le basta trasmettere i 1088 byte del cifrato. In entrambi i casi vanno conteggiati a parte gli altri dati del protocollo.

L’autenticazione della chiave pubblica è un requisito distinto. Per stabilire con chi condivide il segreto, Alice deve poter verificare che la chiave di incapsulamento appartenga a Bob. Un certificato digitale firmato da un’autorità di cui Alice si fida può attestare questa corrispondenza.

## Apprendimento di funzioni lineari in presenza di rumore {#classico}

La ricostruzione di una funzione lineare da osservazioni errate è uno dei problemi fondamentali della teoria dell’apprendimento, nella quale costituisce un esempio di regola semplice che nessun metodo noto riesce a imparare in modo efficiente, e della teoria dei codici, nella quale corrisponde alla decodifica di un codice lineare casuale. Su quest’ultima formulazione Robert McEliece fondò nel 1978 un cifrario che resiste da quasi mezzo secolo, e dalla stessa famiglia proviene HQC. La stessa difficoltà si presenta quindi, con linguaggi differenti, in statistica, nella teoria dei codici e nella geometria dei numeri.

## Esercizio: Un altro segreto {#segreto_110}

Si modifichi la preparazione del campione affinché il segreto sia 110.

```inizio
qubit[3] a;
qubit b;
bit[4] c;
h a;
// Il campione della funzione s · x.

h a;
h b;
c[1:3] = measure a;
c[0] = measure b;
```
```soluzione confronta=uscita
qubit[3] a;
qubit b;
bit[4] c;
h a;
// Le cifre uguali a 1 sono la prima e la seconda.
cx a[2], b;
cx a[1], b;
h a;
h b;
c[1:3] = measure a;
c[0] = measure b;
```
```sbagliata
qubit[3] a;
qubit b;
bit[4] c;
h a;
cx a[1], b;
cx a[0], b;
h a;
h b;
c[1:3] = measure a;
c[0] = measure b;
```
```suggerimento
Ogni cifra uguale a 1 del segreto corrisponde a una porta `cx` dal qubit di quella posizione al qubit `b`.
```
