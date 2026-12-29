---
titolo: La trasformata di Fourier quantistica
obiettivo: Ricavare dalle cifre binarie dell’ingresso le fasi dei singoli qubit e distinguere una misura esatta da una stima della fase a precisione finita.
simbolo: onda
slide: 192
fonti: J. W. Cooley, J. W. Tukey, An Algorithm for the Machine Calculation of Complex Fourier Series, 1965 | M. T. Heideman, D. H. Johnson, C. S. Burrus, Gauss and the History of the Fast Fourier Transform, 1985 | D. Coppersmith, An Approximate Fourier Transform Useful in Quantum Factoring, 1994 | A. Yu. Kitaev, Quantum Measurements and the Abelian Stabilizer Problem, 1995 | Mermin, §3.5
---
Nella lezione A.6 si è preparata su otto punti della griglia un’onda la cui fase avanza di tre ottavi di giro da un punto al successivo. Una misura della posizione darebbe ciascuno degli otto indici con la stessa probabilità, mentre dopo la trasformata inversa si legge con certezza 011, la scrittura binaria di tre. Per spiegare la differenza fra le due misure occorre stabilire come le fasi relative delle ampiezze determinino le probabilità di lettura.

Nel trattato sulla propagazione del calore del 1822, Joseph Fourier rappresentò la distribuzione della temperatura mediante una serie di funzioni trigonometriche. Per una successione finita di dati, alle armoniche della serie corrispondono le onde discrete di A.4. La **trasformata di Fourier** permette di passare dai valori della successione ai coefficienti dello sviluppo in queste onde e, invertendo la trasformazione, di ricostruire i dati iniziali.

## Convenzione di segno e calcolo della trasformata discreta {#discreta}

Per una successione di $Q$ numeri complessi $a_0, \ldots, a_{Q-1}$ si adotta in questo modulo la convenzione

$$\hat{a}_y = \frac{1}{\sqrt{Q}} \sum_{x=0}^{Q-1} a_x\, e^{2\pi i\, x y / Q}.$$

Nella (5) di A.4 l’esponente ha segno negativo perché il calcolo dei coefficienti richiede il prodotto scalare con ciascun vettore della base di Fourier. Poiché il fattore di normalizzazione è lo stesso nelle due formule, il cambiamento di segno nella (1) dà la trasformazione inversa a quella di A.4.

Il calcolo diretto della (1) richiede $Q$ prodotti per ciascuno dei $Q$ valori di $y$, quindi un numero di operazioni aritmetiche dell’ordine di $Q^2$. Se la lunghezza della successione è una potenza di due, conviene separare i termini di indice pari da quelli di indice dispari, poiché ciascuna delle due somme si riconduce a una trasformata di lunghezza dimezzata. Dato che ciascun risultato parziale serve per due diversi indici di uscita, ripetendo la suddivisione fino a ottenere successioni di un solo termine si riduce il numero di operazioni all’ordine di $Q \log_2 Q$.

James Cooley e John Tukey pubblicarono nel 1965 l’algoritmo della **trasformata rapida**. Heideman, Johnson e Burrus riconobbero un procedimento analogo in uno scritto postumo di Carl Friedrich Gauss sul calcolo delle orbite degli asteroidi, databile intorno al 1805.

## Fasi dei singoli qubit e ordine delle cifre nel circuito {#quantistica}

La **trasformata di Fourier quantistica**, abbreviata in QFT, applica la (1) alle ampiezze di un registro di $n$ qubit, per il quale $Q = 2^n$. Se l’ingresso è un vettore della base di calcolo, nella somma sopravvive un solo termine e si ottiene

$$\ket{x} \mapsto \frac{1}{\sqrt{Q}} \sum_{y=0}^{Q-1} e^{2\pi i\, x y / Q} \ket{y},$$

dove $x$ indica l’ingresso e $y$ l’indice di ciascuna ampiezza in uscita. Poiché gli esponenziali hanno modulo uno, tutti gli esiti sono equiprobabili, qualunque sia l’ingresso. L’ingresso determina lo sfasamento fra termini consecutivi. Se si include il passaggio dall’ultimo indice al primo, la fase compie in tutto $x$ giri.

```figura nome=fasori
Le otto frecce rappresentano le ampiezze in ordine di indice, da 0 a 7. La fase si misura in senso antiorario a partire dalla direzione della prima freccia. Per gli ingressi 0, 1, 2 e 3 lo sfasamento fra frecce consecutive vale rispettivamente 0°, 45°, 90° e 135°.
```

Scrivendo l’indice di uscita nella forma $y = \sum_k y_k 2^k$ si ottiene nell’esponente della (2) una somma, per cui il termine esponenziale si scompone in un prodotto di fattori, uno per ciascuna cifra di $y$. Sommando separatamente sui due valori di ciascuna cifra si ottiene, per un ingresso della base di calcolo, il prodotto tensoriale di $n$ stati

$$\frac{1}{\sqrt{Q}} \bigotimes_{k} \left( \ket{0} + e^{2\pi i\, x 2^k / 2^n} \ket{1} \right).$$

Nel fattore di indice $k$ contano soltanto le ultime $n - k$ cifre di $x$, perché ciascuna delle precedenti aggiunge alla fase un numero intero di giri. Per $k = n - 1$ la fase dipende dalla sola cifra $x_0$ e vale zero oppure $\pi$. I due stati corrispondenti sono lo stato più e lo stato meno, che si ottengono applicando H al qubit di ingresso che contiene $x_0$.

Nel fattore successivo la penultima cifra determina il segno introdotto dalla porta H, mentre l’ultima controlla una rotazione che aggiunge $\pi/2$ alla fase relativa quando la cifra vale uno. Per il fattore che dipende da tre cifre occorrono due porte di **fase controllata**, una per la rotazione di un quarto di giro e l’altra per quella di $\pi/4$ radianti. Poiché il circuito produce i fattori della (3) in ordine inverso rispetto alle cifre di uscita, per disporli nell’ordine convenuto occorre scambiare i qubit a due a due.

Nel programma a due qubit la porta H agisce dapprima sul qubit di sinistra. Quello di destra conserva così il valore d’ingresso finché non ha svolto la funzione di controllo.

```esempio vista=amplitudes
// Il circuito trasforma l’ingresso 01 nella seconda colonna della matrice di Fourier.

// I due qubit rappresentano le cifre di un intero compreso fra 0 e 3.
qubit[2] q;
// La porta X sulla cifra di destra prepara 01.
x q[0];
// La prima H prepara una sovrapposizione di 01 e 11.
h q[1];
// La fase controllata ruota di 90° la sola ampiezza di 11.
cp(pi/2) q[0], q[1];
// La seconda H trasforma lo stato uno del qubit di destra nello stato meno.
h q[0];
// Lo scambio porta a sinistra il qubit che si trova nello stato meno.
swap q[1], q[0];
```
```uscita
00 1/4
01 1/4
10 1/4
11 1/4
```

Per $x = 1$ la (2) prevede uno sfasamento di un quarto di giro fra indici consecutivi. Nella scheda **Ampiezze** le frecce associate a 00, 01, 10 e 11 formano infatti angoli di 0°, 90°, 180° e 270°. La lunghezza comune corrisponde a un modulo di 1/2, da cui si ricavano le quattro probabilità di 1/4 riportate in tabella.

Nel circuito su $n$ qubit ogni linea riceve una porta H e ogni coppia di linee partecipa a una delle $n(n-1)/2$ porte di fase controllata. Per completare il conteggio occorre aggiungere uno scambio per ogni coppia di cifre simmetriche rispetto al centro del registro. Nel 1994 Don Coppersmith studiò una versione approssimata della trasformata in cui si omettono le rotazioni di angolo minore. Fissata la tolleranza sull’errore, il numero di porte può così scendere all’ordine di $n \log n$.

## Stima della fase mediante la trasformata inversa {#frequenza}

Si consideri uno stato in cui tutte le ampiezze abbiano lo stesso modulo e quella di indice y abbia fase $2\pi\phi y$ rispetto a quella di indice zero. Poiché un giro intero lascia invariata l’ampiezza, l’incremento di fase fra indici consecutivi si può esprimere in giri con un numero compreso fra zero incluso e uno escluso. Se $\phi = m/2^n$ con $m$ intero, lo stato coincide con quello che si ottiene dalla (2) per $x = m$. La trasformata inversa restituisce allora $\ket{m}$ e dalla lettura delle cifre binarie si ricava esattamente $\phi$.

Nel 1995 Alexei Kitaev studiò il problema della **stima della fase** di un autovalore di un operatore unitario. Si supponga di poter preparare un autovettore corrispondente all’autovalore $e^{2\pi i \phi}$. Applicare l’operatore all’autovettore produce soltanto una fase globale, che non influisce sulle probabilità di misura. Se però l’operazione è controllata da un qubit nello stato più, soltanto il termine in cui il controllo vale uno acquista quella fase. La fase diventa quindi osservabile per interferenza sul qubit di controllo, come nel ritorno di fase della lezione 3.1.

Con più qubit di controllo si può assegnare a ciascuno una potenza dell’operatore il cui esponente è il peso binario della cifra. Nel termine di indice tre, per esempio, agiscono l’operatore e il suo quadrato, per cui lo sfasamento rispetto al termine di indice zero è triplo. Si ottiene così la successione di fasi a cui si applica la trasformata inversa per stimare $\phi$.

Per riprodurre l’onda di A.6 il programma impone direttamente con le porte di fase un incremento di tre ottavi di giro. Si può così verificare che la misura restituisce il numeratore della frazione senza dover preparare un autovettore in un secondo registro.

```esempio vista=interference
// La trasformata inversa identifica l’onda che compie tre giri su otto punti.

// Le tre cifre del registro q indicizzano gli otto punti della griglia.
qubit[3] q;
// I tre bit di c conservano l’indice dell’onda.
bit[3] c;
// La definizione della trasformata diretta assegna ad a la cifra di peso 4.
gate qft3 a, b, d {
  // La prima H introduce il contributo di a alla fase relativa del primo qubit.
  h a;
  // Se b vale 1, la fase relativa del primo qubit aumenta di un quarto di giro.
  cp(pi/2) b, a;
  // Se d vale 1, alla stessa fase si aggiunge un ottavo di giro.
  cp(pi/4) d, a;
  // Per b uguale a 0 la seconda H prepara lo stato più, per b uguale a 1 lo stato meno.
  h b;
  // Se d vale 1, la fase relativa del secondo qubit aumenta di un quarto di giro.
  cp(pi/2) d, b;
  // La terza H determina la fase che dipende dalla sola cifra di peso 1.
  h d;
  // Lo scambio dispone i fattori in ordine di peso decrescente.
  swap a, d;
}
// Le tre porte H preparano otto termini di uguale ampiezza.
h q;
// Il ciclo percorre le cifre a partire da quella di peso 1.
for int k in [0:2] {
  // Se la cifra k vale 1, il suo contributo alla fase è di 3/8 di giro moltiplicato per 2^k.
  p(2*pi * 3/8 * 2**k) q[k];
}
// Il modificatore inv applica le porte inverse di qft3 a partire dall’ultima.
inv @ qft3 q[2], q[1], q[0];
// La lettura dà 011, cioè il numeratore 3 della frazione 3/8.
c = measure q;
```
```uscita
011 1
```

Se $\phi$ non è un multiplo di $2^{-n}$, la trasformata inversa distribuisce la probabilità fra più esiti. La distanza fra le fasi si misura sulla circonferenza, dove un giro equivale a zero giri. Per il punto della griglia più vicino alla fase vera, la probabilità di lettura è almeno $4/\pi^2 \approx 0{,}405$. Se la fase cade a metà fra due punti consecutivi, il limite vale per ciascuno di essi. La dimostrazione si trova nell’appendice C del lavoro di Cleve, Ekert, Macchiavello e Mosca citato nella lezione 3.3.

Se nell’istruzione di fase del programma si sostituisce 3/8 con 0.3, le due letture più probabili sono 010 e 011, che corrispondono a 2/8 e 3/8 di giro. Le rispettive probabilità, circa 0,578 e 0,259, si possono confrontare con quelle ottenute su quattro qubit nel primo esempio della raccolta.

Benché ogni qubit aggiunto dimezzi il passo della griglia, la probabilità di leggere il singolo punto più vicino può anche diminuire. Se si fissa invece una tolleranza angolare e si sommano le probabilità di tutte le letture che vi rientrano, la somma tende a uno al crescere del numero di qubit.

## Costo della trasformata e accesso ai coefficienti di Fourier {#classico}

Il circuito esatto impiega un numero di porte dell’ordine di $n^2$, mentre la trasformata rapida richiede un numero di operazioni aritmetiche dell’ordine di $n 2^n$. Per interpretare il confronto occorre precisare quali dati siano disponibili all’ingresso e quali debbano essere restituiti.

La trasformata rapida calcola tutti i $2^n$ coefficienti a partire dalla successione dei campioni. Il circuito quantistico agisce su uno stato già preparato e una misura restituisce un solo indice, con probabilità pari al quadrato del modulo del coefficiente corrispondente. Se si parte da una tabella di $2^n$ valori arbitrari, anche la preparazione dello stato richiede in generale un numero di porte esponenziale nel numero di qubit.

Nell’esempio di A.6 l’onda si prepara invece con una porta H e una rotazione di fase per qubit. Poiché si cerca l’indice dell’onda e tutta la probabilità è concentrata su 011, una sola misura dopo la trasformata inversa fornisce il dato richiesto.

## Esercizio: Preparazione della trasformata dello stato 00 {#qft_zero}

Si prepari la trasformata di Fourier di $\ket{00}$ con il minor numero possibile di porte. Le quattro ampiezze devono avere lo stesso modulo e la stessa fase. Se un’unica istruzione applica la stessa porta a ciascun qubit, si contano due porte.

```inizio
qubit[2] q;
// Si inseriscano le porte che preparano le quattro ampiezze uguali.

```
```soluzione confronta=stato
qubit[2] q;
// Le due H preparano lo stato più su ciascun qubit, perciò le quattro ampiezze valgono 1/2.
h q;
```
```sbagliata
qubit[2] q;
h q[1];
```
```regola numero=2
Si contino le porte dopo l’espansione delle istruzioni sul registro. Per preparare le quattro ampiezze uguali bastano due porte.
```
```suggerimento
Nel circuito a due qubit si consideri il valore del controllo al momento della fase controllata. Si stabilisca poi se lo scambio finale modifica il prodotto di due stati uguali.
```
