---
titolo: I postulati
obiettivo: Formulare i sei postulati della teoria, esaminarne l’indipendenza e discutere le conseguenze di alcune modifiche alle leggi di evoluzione e di misura.
simbolo: misura
fonti: M. Born, Zur Quantenmechanik der Stoßvorgänge, 1926 | P. A. M. Dirac, The Principles of Quantum Mechanics, 1930 | J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | M. A. Naimark, Spectral Functions of a Symmetric Operator, 1940 | G. Lüders, Über die Zustandsänderung durch den Meßprozeß, 1951 | A. M. Gleason, Measures on the Closed Subspaces of a Hilbert Space, 1957 | B. Misra, E. C. G. Sudarshan, The Zeno’s Paradox in Quantum Theory, 1977 | I. D. Ivanovic, How to Differentiate between Non-Orthogonal States, 1987 | W. M. Itano, D. J. Heinzen, J. J. Bollinger, D. J. Wineland, Quantum Zeno Effect, 1990 | D. S. Abrams, S. Lloyd, Nonlinear Quantum Mechanics Implies Polynomial-Time Solution for NP-Complete and #P Problems, 1998 | S. Aaronson, Is Quantum Mechanics an Island in Theoryspace?, 2004 | S. Aaronson, Quantum Computing, Postselection, and Probabilistic Polynomial-Time, 2005 | Haroche, Raimond, §2.1
---
Paul Dirac nel 1930 e John von Neumann nel 1932 organizzarono in forma assiomatica le ipotesi che si erano affermate nello studio dei singoli problemi della meccanica quantistica. Dirac cercava soprattutto un linguaggio comune alle diverse formulazioni della teoria, mentre von Neumann ne studiava i fondamenti matematici. La formulazione adottata qui incorpora una modifica del 1951 e si limita ai sistemi con un numero finito di stati perfettamente distinguibili.

La distinzione fra postulati indipendenti e conseguenze deducibili dagli altri enunciati consente di precisare quali ipotesi siano necessarie per descrivere l’interferenza e quali vincoli esse impongano ai modelli di calcolo.

## I postulati della meccanica quantistica {#enunciati}

**1. Stati.** A un sistema corrisponde uno spazio vettoriale complesso con prodotto scalare. Uno stato è rappresentato da un vettore $\ket{\psi}$ di lunghezza 1, e due vettori che differiscono per un fattore di modulo 1 rappresentano lo stesso stato.

**2. Grandezze.** A ogni grandezza misurabile corrisponde un operatore hermitiano $A$, che per il teorema spettrale si scrive

$$A = \sum_k a_kP_k, \quad P_jP_k = 0 \text{ se } j \neq k, \quad \sum_k P_k = I.$$

I numeri $a_k$ sono gli autovalori distinti, e $P_k$ è il proiettore sul sottospazio degli autovettori relativi ad $a_k$.

**3. Risultati.** La misura di $A$ fornisce uno degli autovalori. La probabilità di $a_k$ è il quadrato della lunghezza della proiezione,

$$p_k = \Vert P_k\psi\Vert^2 = \bra{\psi}P_k\ket{\psi}.$$

**4. Stato dopo la misura.** Se il risultato è $a_k$, il sistema si trova nello stato

$$\ket{\psi_k} = \frac{P_k\ket{\psi}}{\sqrt{p_k}}.$$

**5. Evoluzione.** Fra una misura e l’altra lo stato di un sistema isolato si trasforma secondo un operatore unitario, soluzione dell’equazione $i\hbar\,d\ket{\psi}/dt = H\ket{\psi}$.

**6. Sistemi composti.** Lo spazio degli stati di un sistema formato da due parti è il prodotto tensoriale dei loro spazi, costruito nella lezione 9 di Algebra.

La tabella confronta ciascun enunciato con il corrispondente della meccanica classica.

| | Meccanica classica | Meccanica quantistica |
|---|---|---|
| Stato | punto dello spazio delle fasi | vettore di lunghezza 1 |
| Grandezza | funzione dello stato | operatore hermitiano |
| Risultato di una misura | valore della funzione, certo | autovalore, con una probabilità |
| Stato dopo la misura | in linea di principio invariato | proiettato |
| Evoluzione | equazioni di Hamilton, reversibile | unitaria, reversibile |
| Due sistemi | coppie di stati, le dimensioni si sommano | prodotto tensoriale, le dimensioni si moltiplicano |

Gli enunciati 1, 2, 5 e 6 hanno un corrispondente classico quasi letterale. Il terzo e il quarto introducono il caso e l’irreversibilità, e riguardano entrambi la misura.

## La regola di Lüders {#luders}

Il quarto enunciato, nella forma riportata, è dovuto a Gerhart Lüders, e sostituisce quello, differente, di von Neumann, che coincide con la (3) quando ogni autovalore ha un solo autovettore. Se gli autovettori sono più d’uno, von Neumann riteneva che l’apparecchio scegliesse una base del sottospazio e riducesse lo stato a uno dei suoi elementi. Lüders osservò che in tal modo la misura di una grandezza costante, che non fornisce alcuna informazione, altererebbe comunque lo stato, e che la prescrizione corretta consiste nel proiettare sull’intero sottospazio.

```figura nome=sottospazio
Per un’osservabile con due autovalori in uno spazio di dimensione tre, gli autospazi sono rappresentati da un piano e dalla retta a esso perpendicolare.
```

Per distinguere una misura di parità dalla misura separata dei singoli qubit si considerino due qubit preparati ciascuno nello stato $\ket{+}$. Ai due valori della parità corrispondono due sottospazi di dimensione 2. Quando la misura segnala che i valori coincidono, il sistema si trova nella sovrapposizione $(\ket{00} + \ket{11})/\sqrt{2}$, dalla quale l’esito della misura di parità non consente di dedurre il valore comune.

Il programma esegue questa misura con l’aiuto di un terzo qubit, e poi verifica con due porte H che la sovrapposizione è rimasta.

```esempio vista=results
// Misura se due qubit sono uguali, senza leggere i loro valori.

// I due qubit da confrontare.
qubit[2] q;
// Il qubit che riceverà la risposta.
qubit parita;
// I tre bit conservano la risposta e le due letture finali.
bit[3] c;
// Porta i due qubit nello stato +.
h q;
// Copia nella risposta la parità del primo.
cx q[1], parita;
// Vi aggiunge quella del secondo.
cx q[0], parita;
// Legge la risposta: 0 se i due valori sono uguali.
c[2] = measure parita;
// Passa alla base degli stati + e −, nella quale si vede la sovrapposizione.
h q;
// Legge il primo qubit.
c[1] = measure q[1];
// Legge il secondo.
c[0] = measure q[0];
```
```uscita
000 1/4
011 1/4
100 1/4
111 1/4
```

Le due letture finali coincidono sempre. Se la misura avesse ridotto lo stato a $\ket{00}$ o a $\ket{11}$, come nella versione di von Neumann, esse sarebbero indipendenti, e i risultati possibili otto. La correzione degli errori, nel modulo 7, misura grandezze di questo tipo, e dipende interamente dalla (3).

## L’origine della regola di Born {#gleason}

Con uno stato e un proiettore si possono costruire molte espressioni, e la scelta della (2) sembra a prima vista un’ipotesi indipendente dalle altre. Andrew Gleason dimostrò nel 1957 che la scelta è quasi obbligata, rispondendo a una domanda del matematico George Mackey.

Si supponga di sapere soltanto che i risultati di una misura corrispondono a proiettori ortogonali fra loro, e di cercare una regola che assegni a ogni proiettore $P$ una probabilità $f(P)$. Si richiedano due condizioni: le probabilità dei risultati di una misura devono avere somma 1, e il numero assegnato a $P$ deve essere lo stesso in tutte le misure nelle quali $P$ compare.

**Teorema di Gleason.** Se la dimensione dello spazio è almeno 3, ogni regola che soddisfi le due condizioni ha la forma $f(P) = \sum_j w_j\bra{\psi_j}P\ket{\psi_j}$, dove i numeri $w_j$ sono positivi e hanno somma 1.

La somma con i pesi $w_j$ descrive una preparazione incerta, nella quale non si sa quale degli stati sia stato prodotto, ed è stata studiata nella lezione 10 di Algebra. Per una preparazione completa resta la (2). La dimostrazione è lunga e viene omessa; il caso reale di dimensione 3 permette di coglierne il senso. Un proiettore su una retta corrisponde a una direzione, una misura completa a una terna di direzioni perpendicolari, e la condizione sulla somma è il teorema di Pitagora: i quadrati delle proiezioni di un vettore di lunghezza 1 su tre assi perpendicolari hanno sempre somma 1. Il teorema afferma che non vi è altro modo di ottenere lo stesso risultato per tutte le terne.

```figura nome=terna
Al ruotare della terna di assi ortogonali, le tre barre indicano i quadrati delle proiezioni di un vettore fisso sugli assi.
```

In dimensione 2 l’enunciato è falso, perché ogni direzione ha una sola perpendicolare, ogni proiettore compare in una sola misura completa, e la seconda condizione è priva di contenuto: si possono fissare le probabilità a piacere su un quarto di circonferenza e completarle altrove. Il teorema mostra dunque quanto pesi l’ipotesi che una probabilità sia indipendente dalle altre domande poste insieme, la stessa che nella parte storica si è chiamata indipendenza dal contesto.

## L’effetto Zenone {#zenone}

Il quarto e il quinto enunciato descrivono due modi di evolvere, e la loro alternanza produce effetti misurabili. Un sistema che parta da $\ket{0}$ e che in assenza di osservazioni passi in $\ket{1}$ dopo il tempo $T$ si trova ancora in $\ket{0}$, al tempo $t$, con probabilità $\cos^2(\pi t/2T)$. Se nel frattempo si eseguono $n$ misure a intervalli uguali, l’ultima al tempo $T$, ciascuna trova il sistema in $\ket{0}$ con probabilità $\cos^2(\pi/2n)$ e in tal caso lo riporta allo stato iniziale. La probabilità che tutte diano 0 è

$$P_n = \left(\cos^2\frac{\pi}{2n}\right)^n \approx 1 - \frac{\pi^2}{4n}.$$

Tende a 1 al crescere di $n$, cosicché un sistema osservato con frequenza sempre maggiore rimane nello stato iniziale. La ragione è l’andamento quadratico delle probabilità per tempi brevi, che dividendo il tempo in $n$ parti riduce ciascun termine di $n^2$ volte. Una transizione a velocità costante, come quella di un bit classico disturbato dal calore, non risentirebbe delle osservazioni.

```figura nome=zenone
La probabilità di permanenza nello stato iniziale si confronta per sequenze di 1, 2, 4 e 16 misure, assumendo che ciascuna abbia dato esito 0.
```

Baidyanath Misra e George Sudarshan diedero al fenomeno il nome di Zenone nel 1977. Wayne Itano e i suoi collaboratori lo osservarono nel 1990 con circa cinquemila ioni di berillio, sottoposti a un segnale che li avrebbe trasferiti da un livello a un altro e a un numero di impulsi di luce compreso fra 1 e 64. Le frequenze misurate seguirono la (4), corretta per le imperfezioni dell’apparato.

## Misure generalizzate {#generali}

La (1) obbliga il numero dei risultati a non superare la dimensione dello spazio. Nel laboratorio si incontrano misure che ne hanno di più, e il modo di descriverle non richiede nuovi postulati. Si unisce al sistema un qubit ausiliario, si applica una trasformazione unitaria a entrambi e si misura l’ausiliario. Per il sistema ne risultano operatori $M_k$, uno per risultato, con

$$p_k = \bra{\psi}M_k^\dagger M_k\ket{\psi}, \quad \sum_k M_k^\dagger M_k = I,$$

e stati finali proporzionali a $M_k\ket{\psi}$. Viceversa, ogni famiglia di operatori che soddisfi la seconda delle (5) si può realizzare in questo modo, per un teorema che risale a Mark Naimark, del 1940. Il primo esercizio ne dà un’applicazione, nella quale tre risultati su un solo qubit permettono un compito impossibile con due.

## Stati e misure nei modelli probabilistici classici {#classico}

Con gli stessi enunciati, opportunamente modificati, si descrive una macchina probabilistica. Lo stato è una distribuzione, cioè un vettore con componenti non negative di somma 1; l’evoluzione è una matrice stocastica; la lettura produce un valore con la probabilità assegnata, e lo stato successivo è la distribuzione condizionata; due macchine si descrivono con il prodotto delle distribuzioni. Dei sei enunciati cambia in sostanza il primo, poiché a essere conservata è la somma delle componenti e non quella dei loro quadrati.

Nel 2004 Scott Aaronson studiò le trasformazioni lineari ammissibili al variare dell’esponente. Se si richiede di conservare la somma delle potenze $p$ dei moduli, con $p$ diverso da 1 e da 2, le sole trasformazioni lineari ammesse permutano le componenti e ne cambiano la fase. La teoria che ne risulta non contiene interferenza, e il terzo esercizio lo dimostra in un caso. Anche altre modifiche avrebbero conseguenze difficili da accettare: Daniel Abrams e Seth Lloyd mostrarono nel 1998 che un’evoluzione non lineare, per quanto debole, permetterebbe in quasi tutti i casi di risolvere in tempo polinomiale i problemi NP-completi. Aaronson dimostrò che lo stesso accadrebbe, per una classe ancora più ampia, se la (2) contenesse un esponente diverso da 2, oppure se si potesse scegliere il risultato di una misura invece di affidarlo al caso.

Questi risultati non provano che i postulati siano veri, compito che spetta all’esperimento. Mostrano che la classe BQP, che il modulo 4 introdurrà, è legata alla loro forma esatta, e che chi proponga di correggerli deve accettare macchine molto più potenti di quelle che oggi si ritengono possibili.

## Problema: Discriminazione senza errori di stati non ortogonali {#senza_errori}

Un apparecchio produce, con uguale frequenza, uno di due stati reali $\ket{\phi_0}$ e $\ket{\phi_1}$ che formano un angolo $\theta$. Si cerchi una misura che non sbagli mai, e che possa però dichiarare di non sapere. Si calcoli la probabilità di successo e la si confronti con quella di una misura ordinaria.

```svolgimento
Una risposta certa «è il primo» deve avere probabilità nulla quando lo stato è il secondo. L’operatore corrispondente deve quindi annullare $\ket{\phi_1}$, ed è un multiplo del proiettore sulla direzione perpendicolare $\ket{\phi_1^\perp}$. Lo stesso vale per l’altra risposta. Si ponga

$$E_0 = c\,\ket{\phi_1^\perp}\bra{\phi_1^\perp}, \quad E_1 = c\,\ket{\phi_0^\perp}\bra{\phi_0^\perp}, \quad E_? = I - E_0 - E_1,$$

dove $E_k$ indica il prodotto $M_k^\dagger M_k$. Il coefficiente $c$ deve essere il più grande possibile, con la condizione che $E_?$ non dia mai probabilità negative.

I due vettori perpendicolari formano fra loro lo stesso angolo $\theta$. La somma dei loro proiettori ha autovalori $1 \pm \cos\theta$, relativi alle due bisettrici, come si verifica calcolando la lunghezza delle proiezioni. L’autovalore più piccolo di $E_?$ è $1 - c(1 + \cos\theta)$, e il valore massimo di $c$ è $1/(1 + \cos\theta)$.

La probabilità di riconoscere $\ket{\phi_0}$ è $c\,|\braket{\phi_1^\perp}{\phi_0}|^2 = c\sin^2\theta$, cioè

$$P = \frac{\sin^2\theta}{1 + \cos\theta} = 1 - \cos\theta = 1 - |\braket{\phi_0}{\phi_1}|.$$

È il valore ottimo, trovato fra il 1987 e il 1988 da Igor Ivanovic, Dennis Dieks e Asher Peres. Per gli stati $\ket{0}$ e $\ket{+}$ vale $1 - 1/\sqrt{2}$, circa 0,293.

Con una misura ordinaria a due risultati, scelta nella base degli autovettori di uno dei due stati a caso, si ottiene una risposta certa con probabilità $\frac{1}{2}\sin^2\theta$, cioè 0,25 nello stesso esempio. È ciò che accade nella crittografia quantistica, nel modulo 7, quando il ricevente legge una cifra in una base scelta a caso. La misura che sbaglia il meno possibile, ma che talvolta sbaglia, indovina invece con probabilità $\frac{1}{2}(1 + \sin\theta)$, 0,854, secondo la formula dimostrata in un esercizio della lezione 10 di Algebra. Quale delle tre misure sia preferibile dipende dal costo che si attribuisce a un errore e da quello che si attribuisce a una mancata risposta.
```

## Problema: Probabilità di sopravvivenza dopo misure ripetute {#sorvegliare}

Con le ipotesi della (4) si calcoli quante misure occorrono perché il sistema resti nello stato iniziale con probabilità superiore a 0,99. Si calcoli poi la probabilità di trovarlo in $\ket{0}$ al tempo $T$ quando gli esiti intermedi non vengono registrati.

```svolgimento
Per $n$ grande $P_n \approx 1 - \pi^2/4n$, e la condizione $\pi^2/4n < 0{,}01$ dà $n > 247$. Il valore esatto per $n = 247$ è 0,9901, e la stima è adeguata. Con 64 misure, il numero massimo dell’esperimento citato, il valore teorico è 0,962.

Se gli esiti intermedi non vengono registrati si devono sommare le probabilità di tutte le storie che terminano in $\ket{0}$, comprese quelle in cui il sistema è passato in $\ket{1}$ ed è tornato indietro. Fra una misura e la successiva il sistema cambia stato con probabilità $s = \sin^2(\pi/2n)$, qualunque sia quello di partenza, ed è come una macchina probabilistica con due stati. La differenza fra le probabilità di 0 e di 1 viene moltiplicata a ogni passo per $1 - 2s = \cos(\pi/n)$, e dopo $n$ passi

$$p_0 = \frac{1}{2}\left(1 + \cos^n\frac{\pi}{n}\right).$$

Per $n = 1$ è zero, per $n = 2$ è 1/2, per $n = 16$ è 0,866, e tende a 1 come nel caso precedente. La differenza rispetto alla (4) è piccola quando $n$ è grande, perché due passaggi sono molto meno probabili di nessuno.

Benché nessuno legga gli esiti intermedi, l’evoluzione è rallentata, perché è sufficiente che il risultato venga registrato da un altro sistema, secondo il processo di decoerenza descritto nella lezione 10 di Algebra.
```

## Problema: Trasformazioni lineari che conservano la norma di ordine quattro {#altra_somma}

Si dimostri che una trasformazione lineare e reale del piano, che conservi la somma delle quarte potenze delle componenti di ogni vettore, può soltanto scambiare le componenti e cambiarne i segni.

```svolgimento
Sia $(x, y)$ trasformato in $(ax + by, cx + dy)$. La condizione è che per ogni $x$ e $y$ valga

$$(ax + by)^4 + (cx + dy)^4 = x^4 + y^4.$$

I due membri sono polinomi, e devono avere gli stessi coefficienti. Quello di $x^2y^2$ è nullo a destra, e a sinistra è $6(a^2b^2 + c^2d^2)$. Una somma di quadrati è nulla soltanto se lo è ciascun termine, e quindi $ab = 0$ e $cd = 0$: in ogni riga della matrice almeno un elemento è zero.

I coefficienti di $x^4$ e di $y^4$ danno $a^4 + c^4 = 1$ e $b^4 + d^4 = 1$. Se $a \neq 0$ si ha $b = 0$, allora $d = \pm 1$, quindi $c = 0$ e $a = \pm 1$. Se $a = 0$ si ha $c = \pm 1$, quindi $d = 0$ e $b = \pm 1$. Nel primo caso le componenti cambiano al più di segno, nel secondo si scambiano.

Nessuna di queste trasformazioni crea una sovrapposizione da uno stato della base. Con la somma dei quadrati il coefficiente di $xy$ è $2(ab + cd)$, che può annullarsi per compensazione fra le due righe, ed è questa circostanza a permettere le rotazioni. Con la somma dei valori assoluti la compensazione manca di nuovo; se ci si limita a componenti non negative, tuttavia, le matrici stocastiche la conservano, e si ha la teoria della probabilità. Le due teorie con una dinamica ricca corrispondono così ai due esponenti 1 e 2.
```
