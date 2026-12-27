---
titolo: Misure e valori medi
obiettivo: Calcolare il valore atteso di un’osservabile e la precisione con cui lo si stima.
simbolo: misura
fonti: M. Born, Zur Quantenmechanik der Stoßvorgänge, 1926 | W. Heisenberg, Über den anschaulichen Inhalt der quantentheoretischen Kinematik und Mechanik, 1927 | H. P. Robertson, The Uncertainty Principle, 1929 | N. Metropolis, S. Ulam, The Monte Carlo Method, 1949 | Haroche, Raimond, §2.1
---
La teoria fornisce le probabilità degli esiti, mentre un dispositivo restituisce un esito alla volta, e per confrontare le prime con i secondi occorre un procedimento statistico: si prepara molte volte lo stesso stato, si ripete la misura e si confrontano le frequenze con le previsioni. Questa lezione esamina la quantità che più spesso si vuole stimare, il valore medio di un’osservabile, e il numero di ripetizioni che la stima richiede.

## Il valore atteso {#atteso}

Se la misura dell’osservabile $A$ fornisce il valore $a_k$ con probabilità $|\braket{a_k}{\psi}|^2$, la media dei risultati su un gran numero di ripetizioni tende al **valore atteso**

$$\langle A \rangle = \sum_k a_k\, |\braket{a_k}{\psi}|^2 = \bra{\psi} A \ket{\psi},$$

dove l’ultima uguaglianza si ottiene sostituendo la decomposizione spettrale della lezione precedente. Il valore atteso, che si calcola dunque senza conoscere gli autovettori, è in generale diverso da tutti i valori che una singola misura può dare.

Per lo stato $\ket{\psi} = (3\ket{0} + 4\ket{1})/5$ risulta

$$\langle Z \rangle = \frac{9}{25} - \frac{16}{25} = -\frac{7}{25}, \quad \langle X \rangle = 2 \cdot \frac{3}{5} \cdot \frac{4}{5} = \frac{24}{25}, \quad \langle Y \rangle = 0.$$

I tre numeri sono le coordinate del punto che rappresenta lo stato sulla sfera di Bloch. L’osservazione vale per ogni stato, e offre un metodo sperimentale per ricostruire uno stato ignoto: si stimano separatamente i tre valori attesi, su tre gruppi di copie.

Il programma misura Z su una copia e X su un’altra. Le probabilità dell’esito 0 sono $(1 + \langle Z \rangle)/2 = 9/25$ per la prima e $(1 + \langle X \rangle)/2 = 49/50$ per la seconda, e i due esiti sono indipendenti.

```esempio vista=results
// Misura Z e X su due copie dello stato di ampiezze 3/5 e 4/5.

// Il registro contiene due copie dello stato, q[1] per la misura di Z e q[0] per quella di X.
qubit[2] q;
// I due bit conservano gli esiti.
bit[2] c;
// Prepara lo stesso stato in entrambi i qubit.
ry(2 * arccos(0.6)) q;
// Trasforma sulla seconda copia la misura di Z in una misura di X.
h q[0];
// Legge la prima copia.
c[1] = measure q[1];
// Legge la seconda copia.
c[0] = measure q[0];
```
```uscita
00 0.3528
01 0.0072
10 0.6272
11 0.0128
```

## La precisione della stima {#precisione}

La dispersione dei risultati attorno alla media è descritta dalla **varianza** $(\Delta A)^2 = \langle A^2 \rangle - \langle A \rangle^2$. Per un’osservabile con valori $\pm 1$ si ha $A^2 = I$, e quindi

$$(\Delta A)^2 = 1 - \langle A \rangle^2.$$

La media di $N$ risultati indipendenti ha varianza $N$ volte più piccola, sicché la deviazione standard della stima è

$$\sigma_N = \frac{\Delta A}{\sqrt{N}}.$$

Una cifra decimale in più richiede cento volte il numero di misure.

```figura nome=medie
La media dei risultati di una misura di Z sullo stato di ampiezze 3/5 e 4/5. La scala orizzontale è logaritmica, e i risultati sono simulati.
```

Dalla (4) dipende il costo di molte applicazioni, giacché in un calcolo il cui risultato sia un valore atteso, come l’energia di una molecola, l’intero circuito viene ripetuto finché l’incertezza statistica è accettabile. Negli algoritmi dei moduli seguenti le ampiezze vengono predisposte in modo che un solo esito, o pochi, siano molto probabili, e le ripetizioni necessarie sono poche.

## Il principio di indeterminazione {#indeterminazione}

Nel 1927 Heisenberg osservò che la precisione con cui si può determinare la posizione di una particella limita quella con cui si può conoscere la sua velocità. La forma generale, dimostrata da Howard Robertson due anni dopo e ricavata nella lezione 5 di Meccanica, riguarda due osservabili qualsiasi:

$$\Delta A\, \Delta B \geq \frac{1}{2}\,|\langle AB - BA \rangle|.$$

Per Z e X la differenza fra i due prodotti è $2iY$, e il secondo membro diventa $|\langle Y \rangle|$. Si consideri lo stato $(\ket{0} + i\ket{1})/\sqrt{2}$, per il quale $\langle Y \rangle = 1$ e $\langle Z \rangle = \langle X \rangle = 0$: la (3) dà $\Delta Z = \Delta X = 1$, e la disuguaglianza è soddisfatta come uguaglianza. Le incertezze della (5) sono proprietà dello stato, e si manifestano misurando le due osservabili su copie distinte; il disturbo che una misura provoca su quella successiva, esaminato nella lezione precedente, è un fenomeno differente, anche se ha la stessa origine nella mancata commutazione degli operatori.

## Il corrispettivo classico {#classico}

La stima di una media mediante campioni casuali è un procedimento classico, noto come **metodo Monte Carlo** da quando Nicholas Metropolis e Stanislaw Ulam lo descrissero nel 1949, sulla base del lavoro svolto con von Neumann a Los Alamos. L’errore segue la medesima legge $1/\sqrt{N}$, e un calcolatore quantistico impiegato soltanto come generatore di campioni non offre in questo alcun beneficio, se non quello di dare accesso a distribuzioni che una macchina classica produrrebbe a un costo proibitivo.

L’andamento dell’errore si può tuttavia migliorare con un procedimento quantistico. Se il circuito che prepara lo stato si può eseguire anche all’inverso, la tecnica dell’amplificazione di ampiezza, esposta nel modulo 6, permette di stimare un valore atteso con un errore proporzionale a $1/N$, dove $N$ è il numero delle esecuzioni del circuito. Il vantaggio è quadratico, come quello dell’algoritmo di Grover, e ha la stessa origine.

## Esercizio: Un valore atteso assegnato {#mezzo}

Si prepari uno stato per il quale $\langle Z \rangle = 1/2$.

```inizio
qubit q;
bit c;
// La preparazione dello stato.

c = measure q;
```
```soluzione confronta=uscita
qubit q;
bit c;
// La probabilità di 0 deve valere (1 + 1/2)/2 = 3/4, e quindi il coseno di metà angolo √3/2.
ry(pi/3) q;
c = measure q;
```
```sbagliata
qubit q;
bit c;
ry(pi/6) q;
c = measure q;
```
```suggerimento
Sulla sfera di Bloch $\langle Z \rangle$ è l’altezza del punto, uguale al coseno dell’angolo misurato dal polo superiore.
```
