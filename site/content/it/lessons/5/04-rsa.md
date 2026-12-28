---
titolo: Fattorizzazione e RSA
obiettivo: Dedurre dal periodo i fattori di un numero e il messaggio nascosto da un cifrato.
simbolo: chiave
slide: 115
fonti: R. L. Rivest, A. Shamir, L. Adleman, A Method for Obtaining Digital Signatures and Public-Key Cryptosystems, 1978 | G. L. Miller, Riemann’s Hypothesis and Tests for Primality, 1976 | F. Boudot e altri, Comparing the Difficulty of Factorization and Discrete Logarithm, 2020 | S. A. Weis, RSA-896, 2026 | C. Gidney, How to Factor 2048 Bit RSA Integers with Less Than a Million Noisy Qubits, 2025 | Mermin, §§3.1, 3.3, 3.10
---
Moltiplicare due numeri primi è un’operazione elementare, mentre risalire dal prodotto ai fattori è un problema al quale già Gauss, nel 1801, attribuiva grande importanza, e che per quasi due secoli interessò soltanto i matematici. Nel 1977 Ronald Rivest, Adi Shamir e Leonard Adleman, cercando una realizzazione dell’idea di chiave pubblica che Diffie e Hellman avevano formulato l’anno precedente, ne fecero il fondamento di un cifrario; l’algoritmo di Shor, diciassette anni dopo, mostrò che la difficoltà su cui esso poggia dipende dal modello di calcolo.

## Dal periodo ai fattori {#fattori}

La riduzione della fattorizzazione alla ricerca dell’ordine è classica, e deriva dagli studi sui numeri primi condotti da Gary Miller negli anni Settanta. Sia $N$ un numero composto dispari, e sia $a$ un intero scelto a caso, privo di divisori in comune con $N$. Se l’ordine $r$ di $a$ è pari, dalla definizione segue

$$a^r - 1 = (a^{r/2} - 1)(a^{r/2} + 1) \equiv 0 \pmod{N}.$$

Il primo fattore non è divisibile per $N$, poiché $r/2$ è minore dell’ordine. Se non lo è neppure il secondo, i divisori primi di $N$ si ripartiscono fra i due, e il massimo comune divisore

$$\mathrm{mcd}(a^{r/2} - 1,\; N)$$

è un divisore proprio di $N$. Si dimostra che la scelta casuale di $a$ è favorevole con probabilità almeno 1/2, quando $N$ possiede almeno due fattori primi distinti.

Per $N = 15$ e $a = 2$ l’ordine è 4 e $2^{2} = 4$: i massimi comuni divisori di 3 e di 5 con 15 sono i due fattori cercati. La sola parte che richieda un calcolatore quantistico è la determinazione di $r$; la scelta di $a$, il massimo comune divisore, le frazioni continue e i controlli si eseguono con un calcolatore ordinario.

## Il cifrario RSA {#rsa}

Chi intende ricevere messaggi sceglie due primi $p$ e $q$, pubblica il loro prodotto $N$ insieme a un esponente $e$, e conserva un esponente $d$ tale che

$$e\, d \equiv 1 \pmod{(p-1)(q-1)}.$$

Il messaggio $m$, un numero minore di $N$, viene cifrato calcolando $c = m^e \bmod N$ e decifrato calcolando $c^d \bmod N$. Il secondo calcolo restituisce $m$ per un teorema di Eulero, secondo il quale $m^{(p-1)(q-1)} \equiv 1$ per ogni $m$ privo di divisori in comune con $N$. Il calcolo di $d$ è immediato per chi conosca $p$ e $q$, e si ritiene impraticabile per chiunque altro.

## Il messaggio dal periodo {#messaggio}

La conoscenza dell’ordine permette di decifrare un messaggio anche senza scomporre $N$. Il cifrato $c$ e il messaggio $m$ hanno lo stesso ordine $r$, perché ciascuno è una potenza dell’altro. Trovato $r$, si calcola un esponente $d'$ che inverta $e$ modulo $r$, e risulta

$$c^{d'} = m^{e d'} = m^{1 + j r} \equiv m \pmod{N}.$$

Siano per esempio $N = 15$ ed $e = 3$, e si intercetti il cifrato $c = 13$. Le potenze di 13 modulo 15 sono 13, 4, 7, 1, e l’ordine è 4. Da $3 d' \equiv 1 \pmod{4}$ si ricava $d' = 3$, e il messaggio è $13^3 = 2197 \equiv 7$. La verifica è immediata, essendo $7^3 = 343 \equiv 13$.

```figura nome=ciclo
Fra i valori del ciclo delle potenze di 13 modulo 15 compare il messaggio 7.
```

Il circuito seguente determina l’ordine partendo dai soli dati pubblici. Moltiplicare per 13 modulo 15 equivale a moltiplicare per $-2$: si esegue lo scorrimento già impiegato per il fattore 2 e si invertono tutte le cifre, poiché il complemento di un numero di quattro bit è la sua differenza da 15.

```esempio vista=results
// Determina il periodo di 13^x modulo 15.

// Il registro contiene l’esponente, da 0 a 7.
qubit[3] a;
// Il registro contiene il resto della potenza.
qubit[4] b;
// Tre bit conservano la lettura del primo registro.
bit[3] c;
// Definisce la moltiplicazione per 13 modulo 15, equivalente a quella per −2.
gate per13 a, b, d, e {
  // Comincia lo scorrimento ciclico, che moltiplica per 2.
  swap a, b;
  // Prosegue lo scorrimento.
  swap b, d;
  // Completa lo scorrimento.
  swap d, e;
  // Inverte la prima cifra: il complemento trasforma n in 15 − n.
  x a;
  // Inverte la seconda cifra.
  x b;
  // Inverte la terza cifra.
  x d;
  // Inverte la quarta cifra.
  x e;
}
// Definisce la moltiplicazione per 4 modulo 15, uno scorrimento di due posti.
gate per4 a, b, d, e {
  // Scambia la prima e la terza cifra.
  swap a, d;
  // Scambia la seconda e la quarta cifra.
  swap b, e;
}
// Definisce la trasformata su tre qubit, con a come cifra più significativa.
gate qft3 a, b, d {
  // Elabora la prima cifra.
  h a;
  // Aggiunge il contributo della seconda cifra.
  cp(pi/2) b, a;
  // Aggiunge il contributo della terza cifra.
  cp(pi/4) d, a;
  // Elabora la seconda cifra.
  h b;
  // Aggiunge il contributo della terza cifra.
  cp(pi/2) d, b;
  // Elabora la terza cifra.
  h d;
  // Riporta le cifre nell’ordine corretto.
  swap a, d;
}
// Prepara la sovrapposizione degli otto esponenti.
h a;
// Assegna al secondo registro il valore iniziale 1.
x b[0];
// Moltiplica per 13 se la cifra x0 dell’esponente vale 1.
ctrl @ per13 a[0], b[3], b[2], b[1], b[0];
// Moltiplica per 4, il resto di 13 al quadrato, se la cifra x1 vale 1.
ctrl @ per4 a[1], b[3], b[2], b[1], b[0];
// Applica la trasformata inversa al registro degli esponenti.
inv @ qft3 a[2], a[1], a[0];
// Legge un multiplo di 2, da cui si ricava il periodo 4.
c = measure a;
```
```uscita
000 1/4
010 1/4
100 1/4
110 1/4
```

## Il costo dell’attacco {#costo}

Il miglior algoritmo classico conosciuto, il crivello dei campi di numeri, ha per un intero $N$ un tempo di esecuzione che cresce come

$$\exp\left( 1{,}92\, (\ln N)^{1/3} (\ln \ln N)^{2/3} \right),$$

meno rapidamente di un esponenziale nel numero $n$ delle cifre e più rapidamente di ogni polinomio. Nel 2020 un gruppo di ricercatori francesi e statunitensi scompose un numero di 250 cifre decimali, 829 bit, con circa 2700 anni di lavoro di un singolo processore. Il primato pubblico, al dicembre del 2026, riguarda un numero di 270 cifre, 896 bit, scomposto nel settembre dello stesso anno da un ricercatore dell’azienda Anthropic mediante il medesimo algoritmo, eseguito per una decina di giorni su un gran numero di processori grafici. L’algoritmo di Shor richiede un numero di operazioni dell’ordine di $n^3$, e con i 2048 bit delle chiavi in uso esso è alla portata di un calcolatore quantistico che disponga di un numero sufficiente di qubit corretti dagli errori.

Le stime delle risorse necessarie si sono ridotte rapidamente. Nel 2019 Craig Gidney e Martin Ekerå calcolarono che 20 milioni di qubit fisici, con un errore di 0,1% per porta, avrebbero scomposto un intero di 2048 bit in otto ore. Nel 2025 lo stesso Gidney ha ridotto la stima a meno di un milione di qubit, con le medesime ipotesi e un tempo inferiore a una settimana; lavori successivi, basati su altri codici e altre architetture, propongono valori ancora più bassi. I processori esistenti ne hanno da cento ad alcune migliaia, e le dimostrazioni pubblicate su numeri molto piccoli hanno utilizzato circuiti semplificati grazie alla conoscenza del risultato. Il modulo 8 discute quali misure siano ragionevoli in questa situazione.

## Classificazione del problema di fattorizzazione {#classico}

Nella classificazione della complessità la fattorizzazione occupa una posizione intermedia. Il problema di decidere se un intero abbia un fattore minore di una soglia assegnata appartiene a NP, poiché un fattore si verifica con una divisione, e appartiene anche alla classe dei problemi la cui risposta negativa si può certificare, giacché la scomposizione completa la dimostra. Se fosse NP-completo le due classi coinciderebbero, ipotesi ritenuta molto improbabile, e per questa ragione dall’algoritmo di Shor non si ricavano indicazioni sui problemi NP-completi. Esso dimostra però che un problema di grande rilievo, per il quale nonostante i tentativi non si conosce alcuna collocazione in BPP, appartiene a BQP, e fornisce così l’argomento più forte a favore della tesi che le due classi siano diverse.

## Esercizio: Un altro cifrato {#cifrato_4}

Con la stessa chiave pubblica si intercetta il cifrato 4. Si completi il circuito che ne determina il periodo; dal risultato si deduca che il messaggio è 4.

```inizio
qubit[3] a;
qubit[4] b;
bit[3] c;
gate per4 a, b, d, e {
  swap a, d;
  swap b, e;
}
gate qft3 a, b, d {
  h a;
  cp(pi/2) b, a;
  cp(pi/4) d, a;
  h b;
  cp(pi/2) d, b;
  h d;
  swap a, d;
}
h a;
x b[0];
// Le potenze di 4 modulo 15.

inv @ qft3 a[2], a[1], a[0];
c = measure a;
```
```soluzione confronta=uscita
qubit[3] a;
qubit[4] b;
bit[3] c;
gate per4 a, b, d, e {
  swap a, d;
  swap b, e;
}
gate qft3 a, b, d {
  h a;
  cp(pi/2) b, a;
  cp(pi/4) d, a;
  h b;
  cp(pi/2) d, b;
  h d;
  swap a, d;
}
h a;
x b[0];
// Gli esiti sono 0 e 4, cioè 0 e 1/2: il periodo è 2. L’inverso di 3 modulo 2 è 1, e il messaggio è 4.
ctrl @ per4 a[0], b[3], b[2], b[1], b[0];
inv @ qft3 a[2], a[1], a[0];
c = measure a;
```
```sbagliata
qubit[3] a;
qubit[4] b;
bit[3] c;
gate qft3 a, b, d {
  h a;
  cp(pi/2) b, a;
  cp(pi/4) d, a;
  h b;
  cp(pi/2) d, b;
  h d;
  swap a, d;
}
h a;
x b[0];
inv @ qft3 a[2], a[1], a[0];
c = measure a;
```
```suggerimento
Il quadrato di 4 dà resto 1 nella divisione per 15, e una sola moltiplicazione controllata è sufficiente.
```
