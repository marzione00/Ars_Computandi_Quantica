---
titolo: La trasformata di Fourier quantistica
obiettivo: Ricavare dalle cifre binarie dell’ingresso le fasi dei singoli qubit e distinguere una misura esatta da una stima della fase a precisione finita.
simbolo: onda
slide: 192
fonti: J. W. Cooley, J. W. Tukey, An Algorithm for the Machine Calculation of Complex Fourier Series, 1965 | M. T. Heideman, D. H. Johnson, C. S. Burrus, Gauss and the History of the Fast Fourier Transform, 1985 | D. Coppersmith, An Approximate Fourier Transform Useful in Quantum Factoring, 1994 | A. Yu. Kitaev, Quantum Measurements and the Abelian Stabilizer Problem, 1995 | Mermin, §3.5
---
Nell’esempio di A.6 si è preparata su una griglia di otto punti un’onda la cui fase aumenta di tre ottavi di giro da un punto al successivo. Poiché le ampiezze hanno tutte lo stesso modulo, una misura della posizione dà ciascun indice con probabilità 1/8. Se prima della misura si applica la trasformata inversa, si legge invece con certezza 011. Le tre cifre esprimono in forma binaria il numero di giri compiuti dalla fase lungo un periodo della griglia.

Nel trattato del 1822 sulla propagazione del calore, Joseph Fourier espresse la distribuzione della temperatura mediante una serie trigonometrica. Per una successione finita di dati, alle armoniche della serie corrispondono le onde discrete studiate in A.4. La **trasformata di Fourier** permette di ricavare dai campioni i coefficienti dello sviluppo in queste onde e, invertendo la trasformazione, di ricostruire la successione iniziale.

## Segno dell’esponente e trasformata rapida di Fourier {#discreta}

In questo modulo si definisce la trasformata discreta di una successione di $Q$ numeri complessi $a_0, \ldots, a_{Q-1}$ mediante la formula

$$\hat{a}_y = \frac{1}{\sqrt{Q}} \sum_{x=0}^{Q-1} a_x\, e^{2\pi i\, x y / Q}.$$

Nella (5) di A.4 ciascun coefficiente è il prodotto scalare di un vettore della base di Fourier con la successione assegnata. Poiché nel prodotto scalare si coniugano le componenti del primo vettore, l’esponente ha segno negativo. Nella (1) si è scelto il segno positivo, mantenendo lo stesso fattore di normalizzazione. La trasformata diretta di questo modulo coincide quindi con l’inversa di quella di A.4.

Il calcolo diretto della (1) richiede $Q$ prodotti per ciascuno dei $Q$ valori di $y$, quindi un numero di operazioni aritmetiche dell’ordine di $Q^2$. Se la lunghezza della successione è una potenza di due, conviene separare i termini di indice pari da quelli di indice dispari.

Si aumenti l’indice di uscita di metà della lunghezza della successione. Nella (1) la fase del termine di indice 1 aumenta di mezzo giro, quella del termine di indice 2 di un giro, quella del termine di indice 3 di un giro e mezzo e così via. I termini di indice pari rimangono dunque invariati, mentre quelli di indice dispari cambiano segno.

Per ottenere i due coefficienti basta quindi aggiungere il contributo dei termini dispari a quello dei termini pari nel primo caso e sottrarlo nel secondo. Il calcolo dei due contributi si riconduce a due trasformate di lunghezza dimezzata. Ripetendo la suddivisione fino a successioni di un solo termine, si riduce il numero di operazioni all’ordine di $Q \log_2 Q$.

James Cooley e John Tukey pubblicarono nel 1965 questo algoritmo, noto come **trasformata rapida** di Fourier. In uno scritto postumo di Carl Friedrich Gauss dedicato al calcolo delle orbite degli asteroidi e databile intorno al 1805, Heideman, Johnson e Burrus riconobbero un procedimento analogo.

## Fasi dei singoli qubit e ordine delle porte nel circuito {#quantistica}

La **trasformata di Fourier quantistica**, abbreviata in QFT, applica la (1) alle ampiezze di un registro di $n$ qubit, per il quale $Q = 2^n$. Se il registro è in uno stato della base di calcolo, una sola ampiezza d’ingresso è diversa da zero. Per ciascun indice di uscita la somma nella (1) si riduce quindi a un termine e si ottiene

$$\ket{x} \mapsto \frac{1}{\sqrt{Q}} \sum_{y=0}^{Q-1} e^{2\pi i\, x y / Q} \ket{y},$$

dove $x$ è l’indice dello stato iniziale e $y$ quello di ciascun termine della sovrapposizione finale. Poiché gli esponenziali hanno tutti modulo uno, gli esiti di una misura nella base di calcolo sono equiprobabili. L’indice iniziale determina lo sfasamento fra termini consecutivi. Se si include il passaggio dall’ultimo termine al primo, la fase compie in tutto $x$ giri.

```figura nome=fasori
Le otto frecce di uguale lunghezza rappresentano le ampiezze in ordine di indice, da 0 a 7. Gli angoli si misurano in senso antiorario a partire dalla prima freccia. Per gli ingressi 0, 1, 2 e 3 lo sfasamento fra frecce consecutive è rispettivamente di 0°, 45°, 90° e 135°.
```

Scrivendo l’indice di uscita in cifre binarie, $y = \sum_k y_k 2^k$, si ottiene nell’esponente della (2) una somma. Il fattore esponenziale si scompone perciò in un prodotto, con un fattore per ogni cifra di $y$. Quando la cifra è zero il fattore vale uno, mentre quando è uno la fase dipende dal peso binario della cifra. Sommando separatamente sui due valori di ogni cifra si può dunque scrivere lo stato della (2) come prodotto tensoriale di $n$ stati di un qubit,

$$\frac{1}{\sqrt{Q}} \bigotimes_{k} \left( \ket{0} + e^{2\pi i\, x 2^k / 2^n} \ket{1} \right).$$

Nel fattore di indice $k$ la fase dipende soltanto dalle ultime $n - k$ cifre di $x$, perché ciascuna cifra precedente, se vale uno, aggiunge un numero intero di giri. Per $k = n - 1$ conta la sola cifra $x_0$. A seconda che essa valga zero o uno, la fase relativa è zero oppure $\pi$. I due stati corrispondenti, più e meno, si ottengono applicando la porta H al qubit che contiene $x_0$.

Nel fattore successivo la penultima cifra determina il segno introdotto dalla porta H, mentre l’ultima, se vale uno, aggiunge $\pi/2$ alla fase. Per il fattore che dipende dalle ultime tre cifre occorrono, dopo H, due porte di **fase controllata**. La penultima cifra controlla una rotazione di un quarto di giro e l’ultima una rotazione di $\pi/4$ radianti.

Nel programma a due qubit si prepara per primo il fattore che dipende da entrambe le cifre. La prima H agisce sul qubit di sinistra, così che quello di destra conservi il valore iniziale quando controlla la rotazione. Dopo la rotazione si applica H anche a destra e si scambiano i due fattori per disporli nell’ordine della (3).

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

Per $x = 1$ la (2) prevede uno sfasamento di un quarto di giro fra termini consecutivi. Nella scheda **Ampiezze**, dopo lo scambio, le frecce di 00, 01, 10 e 11 formano infatti angoli di 0°, 90°, 180° e 270°. Elevando al quadrato il modulo comune di 1/2 si ritrova la probabilità di 1/4 assegnata in tabella a ciascun esito.

Nel circuito a $n$ qubit si comincia dal fattore che dipende da tutte le cifre. A ciascuna linea si applica una porta H e a ogni coppia di linee una delle $n(n-1)/2$ porte di fase controllata. I fattori si trovano così in ordine inverso rispetto alla (3). Per disporli in ordine di peso decrescente si scambiano a due a due i qubit equidistanti dal centro del registro.

Nel 1994 Don Coppersmith studiò una versione approssimata della trasformata in cui si omettono le rotazioni di angolo minore. Fissata la tolleranza sull’errore, il numero di porte si può così ridurre all’ordine di $n \log n$.

## Stima della fase e risoluzione della griglia {#frequenza}

Si consideri uno stato in cui tutte le ampiezze abbiano lo stesso modulo e quella di indice y abbia fase $2\pi\phi y$ rispetto a quella di indice zero. Poiché un giro intero lascia invariata l’ampiezza, l’incremento di fase fra indici consecutivi si può esprimere in giri con un numero compreso fra zero incluso e uno escluso.

Se $\phi = m/2^n$ con $m$ intero, lo stato coincide con quello che si ottiene ponendo $x = m$ nella (2). La trasformata inversa restituisce dunque $\ket{m}$ e per ricavare $\phi$ basta dividere l’intero letto sul registro per il numero dei punti della griglia.

Nel 1995 Alexei Kitaev studiò il problema della **stima della fase** di un autovalore di un operatore unitario. Si supponga di poter preparare un autovettore corrispondente all’autovalore $e^{2\pi i \phi}$. Applicando l’operatore all’autovettore si introduce una fase globale, che lascia invariate le probabilità di misura.

Se un qubit nello stato più controlla l’operazione, soltanto il termine in cui il controllo vale uno acquista la fase dell’autovalore. Lo sfasamento fra i due termini diventa osservabile per interferenza sul qubit di controllo, come nel ritorno di fase studiato in 3.1.

Con più qubit di controllo si associa a ciascuna cifra una potenza dell’operatore il cui esponente è il peso binario della cifra. L’indice tre, per esempio, ha due cifre non nulle, di peso uno e due. Nel termine corrispondente agiscono quindi l’operatore e il suo quadrato, per cui lo sfasamento rispetto al termine di indice zero è triplo. Si ottiene così la successione di fasi a cui si applica la trasformata inversa per stimare $\phi$.

Nel programma seguente le porte di fase preparano direttamente l’onda di A.6, con un incremento di tre ottavi di giro fra punti consecutivi. Si può così esaminare l’azione della trasformata inversa senza dover preparare un autovettore in un secondo registro. L’istruzione `inv @ qft3` applica le inverse delle porte della trasformata diretta a partire dall’ultima.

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

Se $\phi$ non è un multiplo di $2^{-n}$, la trasformata inversa assegna probabilità non nulla a più esiti. Per stabilire quale punto della griglia sia il più vicino si misura la distanza sulla circonferenza, dove un giro equivale a zero giri. La probabilità di leggere il punto più vicino è almeno $4/\pi^2 \approx 0{,}405$. Se la fase è equidistante da due punti consecutivi, il limite vale per ciascuno di essi. La dimostrazione si trova nell’appendice C del lavoro di Cleve, Ekert, Macchiavello e Mosca citato in 3.3.

Se nell’istruzione `p` si sostituisce `3/8` con `0.3`, la fase di 0,3 giri cade fra 2/8 e 3/8 di giro. Il primo valore dista dalla fase assegnata 0,05 giri, il secondo 0,075. Alle due letture corrispondenti, 010 e 011, spettano le probabilità più alte, rispettivamente circa 0,578 e 0,259.

Aggiungendo un qubit si dimezza il passo della griglia, ma la probabilità di leggere il singolo punto più vicino può anche diminuire. Se si fissa una tolleranza angolare positiva e si sommano le probabilità degli esiti che vi rientrano, la somma tende a uno al crescere del numero di qubit. Nel primo esempio della raccolta si confrontano i due criteri ripetendo la stima di 0,3 giri con quattro qubit.

## Costo della trasformata rapida e del circuito quantistico {#classico}

Il circuito esatto richiede un numero di porte dell’ordine di $n^2$, mentre la trasformata rapida richiede un numero di operazioni aritmetiche dell’ordine di $n 2^n$. Per confrontare i due costi occorre precisare in quale forma siano disponibili i dati e quale risultato si voglia ottenere.

La trasformata rapida calcola tutti i $2^n$ coefficienti di Fourier a partire dalla successione dei campioni. Il circuito trasforma le ampiezze di uno stato già preparato e una misura restituisce un solo indice, con probabilità pari al quadrato del modulo del coefficiente corrispondente. Se si parte da una tabella di $2^n$ valori arbitrari, anche la preparazione dello stato richiede in generale un numero di porte esponenziale nel numero di qubit.

Per preparare l’onda di A.6 bastano invece una porta H e una rotazione di fase su ciascun qubit. Nel calcolo dell’ampiezza di 011, la trasformata inversa compensa esattamente le fasi introdotte durante la preparazione. Poiché ciascuno degli otto contributi vale 1/8, la loro somma è uno e una sola misura restituisce con certezza l’indice dell’onda.

## Esercizio: Numero minimo di porte per la trasformata dello stato 00 {#qft_zero}

Si prepari la trasformata di Fourier di $\ket{00}$ con il minor numero possibile di porte. Le quattro ampiezze devono coincidere sia in modulo sia in fase. Una sola istruzione che applichi la stessa porta a entrambi i qubit del registro conta come due porte.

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
Si contino le porte dopo aver espanso le istruzioni sul registro. Per ottenere lo stato richiesto sono sufficienti due porte.
```
```suggerimento
Si riprenda il circuito a due qubit con ingresso 00. Si determini il valore del controllo nel momento in cui agisce la porta di fase e si esamini l’effetto dello scambio finale su due qubit preparati nello stesso stato.
```
