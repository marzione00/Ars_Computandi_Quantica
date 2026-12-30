---
titolo: I postulati della meccanica quantistica e la misura
obiettivo: Formulare i postulati per i sistemi di dimensione finita, precisare le ipotesi della regola di Born e ricavare le probabilità di una sequenza di misure.
simbolo: misura
fonti: M. Born, Zur Quantenmechanik der Stoßvorgänge, 1926 | P. A. M. Dirac, The Principles of Quantum Mechanics, 1930 | J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | M. A. Naimark, Spectral Functions of a Symmetric Operator, 1940 | G. Lüders, Über die Zustandsänderung durch den Meßprozeß, 1951 | A. M. Gleason, Measures on the Closed Subspaces of a Hilbert Space, 1957 | B. Misra, E. C. G. Sudarshan, The Zeno’s Paradox in Quantum Theory, 1977 | I. D. Ivanovic, How to Differentiate between Non-Orthogonal States, 1987 | W. M. Itano, D. J. Heinzen, J. J. Bollinger, D. J. Wineland, Quantum Zeno Effect, 1990 | D. S. Abrams, S. Lloyd, Nonlinear Quantum Mechanics Implies Polynomial-Time Solution for NP-Complete and #P Problems, 1998 | S. Aaronson, Is Quantum Mechanics an Island in Theoryspace?, 2004 | S. Aaronson, Quantum Computing, Postselection, and Probabilistic Polynomial-Time, 2005 | Haroche, Raimond, §2.1
---
Nello studio della doppia buca e dell’oscillatore armonico si è passati dall’hamiltoniana ai valori possibili dell’energia e dallo stato iniziale alle probabilità di misurarli. Per prevedere l’esito di una seconda misura occorre precisare anche come la prima modifichi lo stato, in particolare quando più autovettori indipendenti corrispondono allo stesso risultato.

Nei trattati del 1930 e del 1932, Paul Dirac e John von Neumann diedero forma assiomatica alle regole emerse dallo studio dei singoli sistemi fisici. I sei enunciati che seguono si riferiscono agli spazi di dimensione finita e alle misure proiettive ideali. Per lo stato successivo alla misura si adotta la prescrizione proposta nel 1951 da Gerhart Lüders.

## I sei postulati per i sistemi di dimensione finita {#enunciati}

**1. Stati.** A ogni sistema si associa uno spazio vettoriale complesso con prodotto scalare. Uno stato puro è rappresentato da un vettore $\ket{\psi}$ di norma unitaria, definito a meno di un fattore di fase comune a tutte le componenti.

**2. Osservabili.** A ogni grandezza fisica osservabile si associa un operatore hermitiano $A$, che per il teorema spettrale ammette la decomposizione

$$A = \sum_k a_kP_k, \quad P_jP_k = 0 \text{ se } j \neq k, \quad \sum_k P_k = I.$$

Nella (1) gli $a_k$ sono gli autovalori distinti e ciascun $P_k$ è il proiettore ortogonale sull’autospazio relativo ad $a_k$.

**3. Esiti e probabilità.** I possibili esiti della misura di $A$ sono i suoi autovalori. Per la regola di Born, la probabilità di ottenere $a_k$ è il quadrato della norma della proiezione dello stato sull’autospazio corrispondente,

$$p_k = \Vert P_k\psi\Vert^2 = \bra{\psi}P_k\ket{\psi}.$$

**4. Stato dopo la misura.** Se si osserva il valore $a_k$, lo stato del sistema subito dopo la misura è dato dalla proiezione normalizzata

$$\ket{\psi_k} = \frac{P_k\ket{\psi}}{\sqrt{p_k}}.$$

**5. Evoluzione.** Fra due misure il vettore di stato di un sistema isolato soddisfa l’equazione di Schrödinger $i\hbar\,d\ket{\psi}/dt = H\ket{\psi}$. Poiché l’hamiltoniana è hermitiana, l’operatore che trasforma lo stato iniziale nello stato a un istante successivo è unitario.

**6. Sistemi composti.** Lo spazio degli stati di un sistema composto è il prodotto tensoriale degli spazi dei sottosistemi, secondo la costruzione della lezione A.9.

Il confronto con la meccanica classica si riferisce a un sistema del quale sia assegnato lo stato iniziale e a misure ideali delle sue grandezze fisiche.

| | Meccanica classica | Meccanica quantistica |
|---|---|---|
| Stato puro | punto dello spazio delle fasi | vettore unitario a meno di una fase |
| Osservabile | funzione sullo spazio delle fasi | operatore hermitiano |
| Esito della misura | valore della funzione nel punto dato | autovalore con probabilità data dalla (2) |
| Stato dopo la misura | in linea di principio invariato | proiezione normalizzata |
| Evoluzione di un sistema isolato | flusso hamiltoniano reversibile | trasformazione unitaria reversibile |
| Spazio di due sistemi | prodotto cartesiano degli spazi delle fasi | prodotto tensoriale degli spazi degli stati |

Nel prodotto cartesiano le dimensioni dei due spazi si sommano, mentre nel prodotto tensoriale si moltiplicano. Per due qubit si ottiene così uno spazio di dimensione quattro. La misura della parità lo scompone in due autospazi di dimensione due e permette di studiare l’effetto della misura sulle ampiezze interne a ciascuno di essi.

## La regola di Lüders e la misura di parità {#luders}

Quando l’autovalore osservato è semplice, l’esito individua un unico stato puro. Se l’autovalore è degenere, tutti i vettori unitari dell’autospazio corrispondente danno con certezza lo stesso esito a una seconda misura immediata. La sola ripetibilità lascia dunque indeterminata la scelta fra questi stati. Una possibilità discussa da von Neumann consiste nel misurare un’osservabile che distingua anche i vettori di una base di quell’autospazio.

La proiezione di Lüders conserva i rapporti fra le ampiezze delle componenti interne all’autospazio selezionato. Nel caso limite dell’osservabile identità, per esempio, il proiettore coincide con l’identità stessa e la misura lascia invariato qualsiasi stato iniziale.

```figura nome=sottospazio
Al primo esito corrisponde il piano e al secondo la retta a esso perpendicolare. La proiezione sul piano conserva entrambe le componenti del vettore lungo gli assi del piano e la normalizzazione le moltiplica per lo stesso fattore. Proiettando invece su uno solo di questi assi si perde la componente lungo l’altro.
```

Si preparino due qubit, ciascuno nello stato $\ket{+}$. Nella base di calcolo le quattro coppie di cifre hanno la stessa ampiezza. Una misura di parità le ripartisce in due classi, ciascuna delle quali genera un autospazio di dimensione due. All’esito pari corrisponde la sovrapposizione $(\ket{00} + \ket{11})/\sqrt{2}$, mentre all’esito dispari corrisponde la sovrapposizione con uguali ampiezze di 01 e 10.

Le due porte controllate del programma registrano in un qubit ausiliario la somma modulo due delle cifre. Dopo la misura dell’ausiliario si applica una porta di Hadamard a ciascun qubit per verificare se si è conservata la coerenza fra le due componenti della sovrapposizione.

```esempio vista=results
// Misura la parità di due qubit e verifica la correlazione nella base degli stati + e −.

// Il registro contiene i due qubit di cui si misura la parità.
qubit[2] q;
// Il qubit ausiliario parte dallo stato 0.
qubit parita;
// I tre bit registrano la parità e le due letture successive.
bit[3] c;
// Prepara ciascun qubit nello stato +.
h q;
// La prima porta somma all’ausiliario la cifra di peso 2.
cx q[1], parita;
// La seconda completa la somma modulo due con la cifra di peso 1.
cx q[0], parita;
// Si legge 0 se le cifre coincidono e 1 se sono diverse.
c[2] = measure parita;
// Le porte di Hadamard permettono di misurare entrambi i qubit nella base degli stati + e −.
h q;
// Registra il primo esito nella cifra centrale.
c[1] = measure q[1];
// Registra il secondo esito nella cifra di destra.
c[0] = measure q[0];
```
```uscita
000 1/4
011 1/4
100 1/4
111 1/4
```

La prima cifra registra la parità. Fra le terne che iniziano per 0 compaiono soltanto 000 e 011, fra quelle che iniziano per 1 soltanto 100 e 111. In entrambi i casi le ultime due cifre coincidono perché, dopo le porte di Hadamard, i contributi alle coppie 01 e 10 si annullano per interferenza.

Se si misurassero separatamente i due qubit nella base di calcolo e si conservasse soltanto la parità, per l’esito zero si otterrebbe una miscela degli stati $\ket{00}$ e $\ket{11}$, per l’esito uno una miscela analoga degli altri due stati. Dopo le porte di Hadamard le letture sarebbero indipendenti e le otto terne di risultati avrebbero tutte la stessa probabilità. La possibilità di misurare la parità conservando la coerenza entro ciascun autospazio è alla base dei procedimenti di correzione degli errori del modulo 7.

## Il teorema di Gleason e la regola di Born {#gleason}

Il terzo postulato assegna una probabilità a ogni proiettore mediante la (2). Nel 1957 Andrew Gleason, rispondendo a un quesito di George Mackey, stabilì sotto quali ipotesi si possa ricavare la forma di questa dipendenza dalle relazioni fra i proiettori.

A ogni proiettore $P$ si assegni un numero non negativo $f(P)$ in modo che, per ogni famiglia di proiettori a due a due ortogonali la cui somma sia l’identità, le probabilità abbiano somma uno. La probabilità assegnata a $P$ deve inoltre essere indipendente dalla famiglia in cui $P$ compare, ossia dal contesto della misura.

**Teorema di Gleason.** Se la dimensione dello spazio è almeno tre, ogni assegnazione che soddisfi queste condizioni si scrive $f(P) = \sum_j w_j\bra{\psi_j}P\ket{\psi_j}$, dove i vettori sono ortonormali e i pesi $w_j$ sono positivi e hanno somma uno.

La somma con pesi $w_j$ si ottiene applicando la regola di Born alla decomposizione spettrale della matrice di densità studiata nella lezione A.10. Per uno stato puro la matrice ha rango uno e rimane un solo termine, come nella (2).

Nel caso reale in dimensione tre, illustrato nella figura, il teorema di Pitagora assicura che i quadrati delle proiezioni di un vettore unitario sugli assi di qualunque terna ortonormale abbiano somma uno. Anche una media di queste assegnazioni, con pesi non negativi di somma uno, soddisfa la stessa condizione. Gleason dimostrò che, viceversa, ogni assegnazione compatibile con tutte le terne si può esprimere come una media di questo tipo. Per la dimostrazione si rinvia al lavoro del 1957.

```figura nome=terna
Le barre rappresentano le probabilità associate a tre assi ortogonali per uno stato puro fissato. Ruotando la terna cambiano le singole probabilità, mentre la loro somma rimane pari a uno.
```

In dimensione due, a ogni proiettore di rango uno corrisponde un solo proiettore complementare di rango uno. Si può quindi scegliere arbitrariamente la probabilità di un elemento di ciascuna coppia e assegnare all’altro il complemento a uno. Poiché coppie distinte non hanno proiettori in comune, le condizioni del teorema ammettono anche assegnazioni che nessuna matrice di densità può riprodurre.

## Misure ripetute ed effetto Zenone {#zenone}

Si consideri un sistema a due livelli sul quale agisce un impulso risonante di ampiezza costante. In assenza di misure, l’impulso trasferisce il sistema da $\ket{0}$ a $\ket{1}$ nel tempo $T$. Come si ricaverà nella lezione M.10, la probabilità di trovarlo in $\ket{0}$ all’istante $t$ è $\cos^2(\pi t/2T)$.

Si eseguano $n$ misure a intervalli uguali, l’ultima all’istante $T$. Se tutte le misure precedenti hanno dato zero, il sistema inizia l’intervallo successivo nello stato $\ket{0}$ e la probabilità condizionata di ottenere ancora zero è $\cos^2(\pi/2n)$. Moltiplicando le probabilità condizionate si ottiene la probabilità che l’intera sequenza sia costituita da zeri,

$$P_n = \left(\cos^2\frac{\pi}{2n}\right)^n \approx 1 - \frac{\pi^2}{4n}.$$

Per tempi brevi la probabilità di transizione è proporzionale al quadrato del tempo trascorso. Se si suddivide l’impulso di durata fissata in $n$ intervalli uguali, la probabilità di osservare almeno un esito diverso da zero è al più la somma delle probabilità di transizione nei singoli intervalli. La somma contiene $n$ termini, ciascuno dei quali decresce come l’inverso di $n^2$. La probabilità di ottenere sempre zero tende quindi a uno.

```figura nome=zenone
Le quattro curve si riferiscono a sequenze di 1, 2, 4 e 16 misure. L’ordinata indica la probabilità di ottenere sempre zero fino al tempo indicato in ascissa, includendo una misura a quell’istante.
```

Baidyanath Misra e George Sudarshan introdussero nel 1977 il nome di **effetto Zenone** per questa inibizione delle transizioni. Nel 1990 Wayne Itano e collaboratori sottoposero un insieme di ioni di berillio a un impulso a radiofrequenza, interponendo fino a 64 impulsi di luce per misurare lo stato degli ioni. La frazione di ioni che al termine occupava il livello iniziale comprendeva anche quelli che lo avevano lasciato e vi erano tornati. Per confrontare la previsione teorica con questa osservazione occorre quindi sommare le probabilità di più sequenze di esiti, come nel secondo problema.

## Misure generalizzate mediante un sistema ausiliario {#generali}

In uno spazio di dimensione finita il numero di autovalori distinti di un’osservabile non può superare la dimensione dello spazio. Per costruire una misura con un numero maggiore di esiti si può accoppiare il sistema a un ausiliario di dimensione sufficiente, preparato in uno stato puro fissato. Applicata una trasformazione unitaria al sistema composto, si misura l’ausiliario in una base ortonormale. Le componenti lungo i vettori di questa base dipendono linearmente dallo stato iniziale del sistema tramite operatori $M_k$ che soddisfano le relazioni

$$p_k = \bra{\psi}M_k^\dagger M_k\ket{\psi}, \quad \sum_k M_k^\dagger M_k = I,$$

dove la prima relazione assegna a ciascun esito la sua probabilità e la seconda garantisce che la somma delle probabilità sia uno. Se l’esito osservato ha probabilità positiva, lo stato successivo alla misura è proporzionale a $M_k\ket{\psi}$.

Viceversa, dati operatori che soddisfano la seconda delle (5), l’applicazione che raccoglie queste componenti nello spazio del sistema composto conserva il prodotto scalare. Completando una base ortonormale del sottospazio iniziale e la sua immagine si estende l’applicazione a una trasformazione unitaria. Questa costruzione realizza in dimensione finita la dilatazione di Naimark, di cui il primo problema presenta un’applicazione a una misura con tre esiti su un solo qubit.

## Probabilità classiche e trasformazioni delle ampiezze {#classico}

Lo stato di una macchina probabilistica classica si descrive con un vettore di probabilità, le cui componenti sono non negative e hanno somma uno. Una matrice stocastica trasforma ogni distribuzione iniziale in un’altra distribuzione e, una volta osservato un esito, si passa alla distribuzione condizionata. Per due macchine occorre assegnare una distribuzione congiunta, che si riduce al prodotto delle due distribuzioni marginali nel caso di indipendenza.

Per le ampiezze quantistiche si conserva la somma dei moduli al quadrato. Scott Aaronson ha esaminato nel 2004 le conseguenze della sostituzione del quadrato con una potenza di esponente reale positivo $p$. Se si impone la conservazione della somma delle potenze dei moduli per ogni vettore complesso, per $p$ diverso da 1 e da 2 le sole trasformazioni lineari invertibili ammesse sono permutazioni delle componenti accompagnate da fattori di fase. Il terzo problema dimostra questo risultato per il piano reale e l’esponente quattro.

Daniel Abrams e Seth Lloyd hanno studiato nel 1998 modelli con evoluzione non lineare nei quali si possono risolvere in tempo polinomiale problemi NP-completi. Aaronson ha invece studiato modelli in cui si modifica la legge delle probabilità, conservando l’evoluzione unitaria, o si ammette la postselezione, ossia la possibilità di condizionare il calcolo a un esito di probabilità anche molto piccola senza sostenere il costo delle ripetizioni.

Con la postselezione, i problemi di decisione che un calcolatore quantistico può risolvere in tempo polinomiale con probabilità di errore al più pari a un terzo costituiscono la classe PP. Essa comprende i problemi per i quali una macchina probabilistica classica, in tempo polinomiale, dà la risposta corretta con probabilità strettamente maggiore di un mezzo, anche se il margine è arbitrariamente piccolo. Il confronto con la classe BQP del calcolo quantistico ordinario, introdotta nel modulo 4, presuppone dunque che si specifichi quali operazioni di misura siano ammesse e come se ne valuti il costo.

## Problema: Discriminazione senza errori di stati non ortogonali {#senza_errori}

Una sorgente prepara con uguali probabilità due stati puri distinti di un qubit, rappresentati da vettori reali $\ket{\phi_0}$ e $\ket{\phi_1}$. Si scelgano le fasi in modo che l’angolo $\theta$ fra i vettori sia acuto. Si determini la massima probabilità di identificare lo stato senza errori ammettendo un esito inconcludente. Si confronti il risultato con quello di una misura proiettiva sul solo qubit.

```svolgimento
Affinché l’esito zero identifichi con certezza il primo stato, l’operatore positivo associato a tale esito deve annullare $\ket{\phi_1}$. In dimensione due esso è quindi proporzionale al proiettore sulla direzione ortogonale $\ket{\phi_1^\perp}$. Lo stesso argomento vale per il secondo esito.

Per giustificare la scelta di un coefficiente comune ai due proiettori si rifletta la coppia di stati rispetto alla bisettrice dell’angolo e si scambino i nomi degli esiti. Poiché i due stati sono equiprobabili, la misura così ottenuta ha la stessa probabilità di successo di quella iniziale, con i due coefficienti scambiati. Scegliendo a caso fra le due misure con uguale probabilità si rendono uguali i coefficienti senza modificare la probabilità di successo. Si può quindi porre

$$E_0 = c\,\ket{\phi_1^\perp}\bra{\phi_1^\perp}, \quad E_1 = c\,\ket{\phi_0^\perp}\bra{\phi_0^\perp}, \quad E_? = I - E_0 - E_1,$$

dove $E_k$ indica il prodotto $M_k^\dagger M_k$. Si cerca il massimo valore di $c$ compatibile con la positività dell’operatore $E_?$ corrispondente all’esito inconcludente.

Ruotando entrambi i vettori iniziali di un angolo retto si ottengono due vettori ortogonali ai rispettivi stati, ancora separati dall’angolo $\theta$. Applicando la somma dei due proiettori alla somma e alla differenza dei vettori si trovano gli autovalori $1 \pm \cos\theta$. Il più piccolo autovalore di $E_?$ vale quindi $1 - c(1 + \cos\theta)$, per cui il massimo valore ammissibile di $c$ è $1/(1 + \cos\theta)$.

La probabilità di riconoscere $\ket{\phi_0}$ quando è stato preparato il primo stato è $c\,|\braket{\phi_1^\perp}{\phi_0}|^2 = c\sin^2\theta$. Per simmetria la stessa probabilità vale per il secondo stato e coincide perciò con la probabilità complessiva di successo,

$$P = \frac{\sin^2\theta}{1 + \cos\theta} = 1 - \cos\theta = 1 - |\braket{\phi_0}{\phi_1}|.$$

Il risultato, ottenuto fra il 1987 e il 1988 da Ivanovic, Dieks e Peres, dà per gli stati $\ket{0}$ e $\ket{+}$ una probabilità di successo pari a $1 - 1/\sqrt{2}$, circa 0,293.

Con una misura proiettiva in una base che contiene il primo stato, soltanto l’esito ortogonale a tale stato identifica con certezza il secondo. La probabilità complessiva di successo scende a $\frac{1}{2}\sin^2\theta$, pari a 0,25 nell’esempio. Se invece si richiede una risposta a ogni prova e si ammette la possibilità di errore, la misura ottima della lezione A.10 identifica correttamente lo stato con probabilità $\frac{1}{2}(1 + \sin\theta)$, circa 0,854. In quest’ultimo caso tutte le risposte rimanenti sono errate, mentre nei primi due casi sono inconcludenti.
```

## Problema: Effetto Zenone e probabilità dell’esito finale {#sorvegliare}

Nelle condizioni della (4) si determini il numero minimo di misure per cui la probabilità di ottenere sempre zero supera 0,99. Si calcoli poi la probabilità di trovare il sistema in $\ket{0}$ all’istante $T$ indipendentemente dagli esiti intermedi.

```svolgimento
Per $n$ grande lo sviluppo $P_n \approx 1 - \pi^2/4n$ porta alla condizione $\pi^2/4n < 0{,}01$, ossia $n \geq 247$ per valori interi. Per $n = 247$ la probabilità esatta, arrotondata a quattro decimali, è 0,9901. Valutando la (4) per interi crescenti a partire da uno, si supera la soglia per la prima volta nel passaggio da 245 a 246 misure, quando la probabilità cresce da 0,989979 a 0,990020. Il minimo è dunque 246, una misura in meno della stima al primo ordine. Con 64 misure la probabilità di ottenere sempre zero è circa 0,9622.

Se interessa soltanto l’esito finale si sommano le probabilità di tutte le sequenze che terminano in $\ket{0}$, comprese quelle nelle quali il sistema è passato in $\ket{1}$ ed è poi tornato nello stato iniziale.

A ogni intervallo la probabilità di cambiare stato è $s = \sin^2(\pi/2n)$ per entrambi gli stati di partenza. Il trasferimento netto dal primo livello al secondo è dunque il prodotto di questa probabilità per la differenza fra le due popolazioni. Quanto si sottrae alla prima popolazione si aggiunge alla seconda, per cui a ogni passo la differenza si moltiplica per $1 - 2s = \cos(\pi/n)$. Poiché la differenza iniziale vale uno e la somma rimane unitaria, dopo $n$ misure la popolazione del livello iniziale è

$$p_0 = \frac{1}{2}\left(1 + \cos^n\frac{\pi}{n}\right).$$

Per $n = 1$ la probabilità è zero, per $n = 2$ è pari a 1/2 e per $n = 16$ vale circa 0,8666, contro 0,8569 per la sequenza di soli zeri. Al crescere di $n$ entrambe le probabilità tendono a uno. La loro differenza è dovuta alle sequenze in cui avvengono almeno due transizioni, necessarie per lasciare il livello iniziale e farvi ritorno.

La somma delle probabilità presuppone che le misure intermedie abbiano lasciato in un altro sistema registrazioni fisicamente distinguibili. Per il meccanismo di decoerenza descritto nella lezione A.10, l’interferenza fra le diverse sequenze viene meno anche quando nessuno consulta quelle registrazioni.
```

## Problema: Isometrie del piano per la norma di ordine quattro {#altra_somma}

Si dimostri che ogni trasformazione lineare reale del piano che conservi la somma delle quarte potenze delle componenti di ciascun vettore è una permutazione delle coordinate seguita da eventuali cambiamenti di segno.

```svolgimento
Se la trasformazione manda il vettore $(x, y)$ in $(ax + by, cx + dy)$, per ogni coppia di numeri reali $x$ e $y$ deve valere l’identità

$$(ax + by)^4 + (cx + dy)^4 = x^4 + y^4.$$

Uguagliando i coefficienti del monomio $x^2y^2$ si trova che $6(a^2b^2 + c^2d^2)$ deve annullarsi. Poiché entrambi gli addendi sono non negativi, ne seguono le condizioni $ab = 0$ e $cd = 0$, per cui in ciascuna riga della matrice almeno un elemento è nullo.

Dal confronto dei coefficienti di $x^4$ e di $y^4$ si ricavano inoltre $a^4 + c^4 = 1$ e $b^4 + d^4 = 1$. Se $a \neq 0$, dalla prima riga segue $b = 0$, dalla seconda colonna $d = \pm 1$ e quindi, nell’ordine, $c = 0$ e $a = \pm 1$. Se invece $a = 0$, la prima colonna impone $c = \pm 1$, da cui $d = 0$ e $b = \pm 1$. La matrice è pertanto diagonale nel primo caso e antidiagonale nel secondo, con elementi non nulli di valore assoluto uno.

Per la norma euclidea il coefficiente del termine misto $xy$ è $2(ab + cd)$. I due prodotti possono avere segni opposti e compensarsi senza che si annulli alcun elemento della matrice, come accade per una rotazione di 45 gradi. Nel modello probabilistico classico, a sua volta, la conservazione della somma delle componenti si richiede sulle distribuzioni di probabilità. Su questo insieme una matrice stocastica può trasformare un singolo stato certo in una distribuzione estesa a più stati.
```
