---
titolo: Prodotto tensoriale
obiettivo: Costruire lo spazio degli stati di un sistema composto e stabilire, mediante la decomposizione di Schmidt, quando uno stato puro sia un prodotto.
simbolo: legami
fonti: G. Zehfuss, Über eine gewisse Determinante, 1858 | E. Beltrami, Sulle funzioni bilineari, 1873 | C. Jordan, Mémoire sur les formes bilinéaires, 1874 | E. Schmidt, Zur Theorie der linearen und nichtlinearen Integralgleichungen, 1907 | J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | E. Schrödinger, Discussion of Probability Relations between Separated Systems, 1935 | C. Eckart, G. Young, The Approximation of One Matrix by Another of Lower Rank, 1936 | H. V. Henderson, F. Pukelsheim, S. R. Searle, On the History of the Kronecker Product, 1983 | G. W. Stewart, On the Early History of the Singular Value Decomposition, 1993 | D. Loss, D. P. DiVincenzo, Quantum Computation with Quantum Dots, 1998 | R. Jozsa, N. Linden, On the Role of Entanglement in Quantum Computational Speed-Up, 2003 | G. Vidal, Efficient Classical Simulation of Slightly Entangled Quantum Computations, 2003 | J. R. Petta e altri, Coherent Manipulation of Coupled Electron Spins in Semiconductor Quantum Dots, 2005 | Lay, §§2.4, 7.4 | Zee, pp. 29, 98–99 | Wilde, §§3.5–3.8
---
In meccanica classica per determinare lo stato di un sistema di $n$ particelle basta assegnare la posizione e la quantità di moto di ciascuna delle $n$ particelle. Per due qubit, le probabilità di tutte le misure che si possono eseguire su ciascuno di essi preso isolatamente lasciano in generale indeterminate le correlazioni fra gli esiti. Si vedrà come queste correlazioni dipendano dalle ampiezze con cui si combinano gli stati prodotto nello spazio del sistema composto.

La costruzione di questo spazio conduce a un’operazione fra matrici di cui Georg Zehfuss studiò il determinante nel 1858. Il nome *prodotto di Kronecker* si diffuse in seguito, in relazione alle lezioni berlinesi di Leopold Kronecker. Nel 1873 Eugenio Beltrami e nel 1874 Camille Jordan dimostrarono che, scegliendo separatamente le basi nei due spazi, si può scrivere una forma bilineare in forma diagonale.

Nel 1907 Erhard Schmidt estese la decomposizione alle funzioni di due variabili. John von Neumann la applicò nel 1932 agli stati di un sistema composto, per i quali essa consente di descrivere le correlazioni fra le parti. Nello studio di queste correlazioni Erwin Schrödinger introdusse nel 1935 il termine **entanglement**.

## Base del prodotto tensoriale e prodotto scalare {#costruzione}

Siano $\ket{j}$ i vettori di una base ortonormale del primo spazio, di dimensione $m$, e $\ket{k}$ quelli di una base ortonormale del secondo, di dimensione $n$. Il **prodotto tensoriale** dei due spazi ha per base gli $mn$ vettori che corrispondono alle coppie di indici e si indicano con $\ket{jk}$ oppure con $\ket{j}\ket{k}$. Il prodotto tensoriale di due vettori si definisce mediante le loro coordinate nelle rispettive basi ponendo

$$\ket{\phi} \otimes \ket{\psi} = \sum_{j,k} \phi_j\psi_k\,\ket{jk}.$$

Poiché ciascun coefficiente è il prodotto di due coordinate, la (1) è lineare in ciascuno dei due fattori quando l’altro rimane fisso. In particolare, moltiplicare il primo o il secondo fattore per uno stesso scalare dà il medesimo risultato. Dall’ortonormalità della base delle coppie segue la regola per il prodotto scalare fra due vettori di questa forma

$$\left(\bra{\phi} \otimes \bra{\psi}\right)\left(\ket{\phi'} \otimes \ket{\psi'}\right) = \braket{\phi}{\phi'}\,\braket{\psi}{\psi'}.$$

Per la (2), comunque si scelgano le basi ortonormali dei due spazi, i prodotti dei loro vettori formano un sistema ortonormale di $mn$ elementi e quindi una base dello spazio composto.

Si supponga ora che lo stato sia un prodotto e che su ciascuna parte si esegua una misura nella rispettiva base. Per la regola di Born la probabilità di una coppia di esiti è il quadrato del modulo del prodotto scalare fra il vettore della coppia e lo stato preparato. La (2) esprime questa probabilità come prodotto delle probabilità dei singoli esiti, che sono dunque indipendenti.

Nel lancio di due dadi indipendenti, anche se diversamente truccati, la tabella delle probabilità congiunte si ottiene con la stessa regola. Al crescere del numero di dadi o di qubit il numero delle configurazioni cresce esponenzialmente. Per i dadi i coefficienti sono probabilità non negative, mentre per i qubit le ampiezze sono numeri complessi che possono interferire.

## Operatori locali ed evoluzione di due sistemi indipendenti {#operatori}

Se $A$ agisce sul primo spazio e $B$ sul secondo, l’azione del loro prodotto tensoriale sui vettori della base determina per linearità l’azione su ogni stato. Applicando due operatori di questa forma in successione si ottiene la regola di composizione

$$(A \otimes B)\ket{jk} = A\ket{j} \otimes B\ket{k}, \quad (A \otimes B)(C \otimes D) = AC \otimes BD.$$

Ordinando le coppie di indici in modo che il secondo vari più rapidamente del primo, la matrice di $A \otimes B$ si suddivide in blocchi. In corrispondenza di ciascun elemento $a_{ij}$ della prima matrice compare un blocco uguale a $B$ moltiplicata per $a_{ij}$.

```figura nome=blocchi
Quando la porta H agisce sul primo qubit e una rotazione sul secondo, i quattro blocchi riproducono la matrice della rotazione moltiplicata per i rispettivi elementi di H. Nell’ultimo blocco i segni risultano invertiti. L’altezza di ciascuna colonna indica il valore assoluto dell’elemento e il colore ne indica il segno.
```

L’operazione che agisce sul solo primo sistema si rappresenta con $A \otimes I$ e quella che agisce sul solo secondo con $I \otimes B$. Per la (3) il loro prodotto è indipendente dall’ordine di applicazione.

In assenza di interazione, l’hamiltoniana complessiva è $H_A \otimes I + I \otimes H_B$. Scelta per ciascun sistema una base ortonormale di autostati dell’energia, i prodotti dei vettori delle due basi costituiscono una base di autostati del sistema composto. Le energie corrispondenti sono le somme delle singole energie. Poiché i due addendi commutano, per la lezione A.8 l’evoluzione con hamiltoniana costante si fattorizza nella forma

$$e^{-iHt/\hbar} = e^{-iH_At/\hbar} \otimes e^{-iH_Bt/\hbar}.$$

Se i due qubit sono inizialmente in uno stato prodotto, la (4) assicura che rimangano in uno stato prodotto. Per generare entanglement fra i due occorre quindi un’interazione, che in un circuito si può realizzare mediante la porta CNOT come nell’esempio della sezione sulla decomposizione di Schmidt.

## Rango della matrice delle ampiezze e separabilità {#matrice}

Nella base delle coppie uno stato puro del sistema composto ha lo sviluppo

$$\ket{\Psi} = \sum_{j,k} C_{jk}\,\ket{jk},$$

dove le ampiezze formano una matrice di $m$ righe e $n$ colonne. Se lo stato è un prodotto, per la (1) si ha $C_{jk} = \phi_j\psi_k$ e ogni riga è un multiplo della stessa riga di coordinate del secondo fattore.

Viceversa, si scelga una riga non nulla e si supponga che tutte le righe siano sue multiple. Si possono prendere come coordinate del primo vettore i fattori di proporzionalità e come coordinate del secondo gli elementi della riga scelta. Il prodotto dei due vettori così costruiti riproduce lo stato iniziale. Per la (2) le loro norme hanno prodotto uno, quindi si può normalizzare ciascun vettore senza alterare lo stato.

La separabilità di uno stato puro equivale dunque alla condizione che la matrice delle ampiezze abbia rango uno. Per due qubit la condizione si riduce a $\det C = 0$, poiché la normalizzazione esclude la matrice nulla. Gli stati puri che non si possono scrivere come prodotti si dicono **entangled**.

A meno della fase globale, uno stato puro di un qubit dipende da due parametri reali, per cui un prodotto di $n$ stati richiede $2n$ parametri. Uno stato puro arbitrario di $n$ qubit ha $2^n$ ampiezze complesse, ossia $2^{n+1}$ coordinate reali, dalle quali si sottraggono due parametri per la normalizzazione e la fase globale. Per dieci qubit si passa così dai 20 parametri di uno stato prodotto ai 2046 di uno stato generico.

Il criterio del determinante coinvolge anche le fasi delle ampiezze, che le probabilità di misura in una sola base lasciano indeterminate. Lo si vede confrontando i due stati

$$\frac{\ket{00} + \ket{01} + \ket{10} + \ket{11}}{2}, \quad \frac{\ket{00} + \ket{01} + \ket{10} - \ket{11}}{2}$$

che nella base di calcolo assegnano entrambi probabilità 1/4 a ogni coppia di cifre. Nel primo il determinante è nullo e ciascuno dei due qubit si trova nello stato $\ket{+}$. Nel secondo il cambiamento di segno dell’ultima ampiezza porta il determinante a $-1/2$, il massimo valore possibile in modulo, come si dimostra nel primo problema.

## Decomposizione di Schmidt di uno stato puro {#schmidt}

**Teorema di Schmidt.** Per ogni stato puro normalizzato $\ket{\Psi}$ di un sistema bipartito esistono una base ortonormale $\ket{u_k}$ del primo spazio e una base ortonormale $\ket{w_k}$ del secondo nelle quali lo stato assume la forma

$$\ket{\Psi} = \sum_{k = 1}^{r} s_k\,\ket{u_k}\ket{w_k}, \quad s_k > 0, \quad \sum_k s_k^2 = 1.$$

Per il teorema spettrale la matrice hermitiana $CC^\dagger$ ammette una base ortonormale di autovettori $\ket{u_k}$. Cambiando per ora la base del solo primo spazio si ottiene lo sviluppo $\ket{\Psi} = \sum_k \ket{u_k}\ket{v_k}$. Per calcolare le componenti di $\ket{v_k}$ nel secondo spazio si proietta ciascuna colonna della matrice delle ampiezze sull’autovettore di indice corrispondente. La coordinata cercata è il prodotto scalare in cui l’autovettore figura come primo argomento e la colonna come secondo.

Calcolando i prodotti scalari nel secondo spazio si trova $\braket{v_j}{v_k} = \bra{u_k}CC^\dagger\ket{u_j}$. Per $j \neq k$ l’espressione si annulla, perché gli autovettori sono ortogonali, mentre per $j = k$ si ottiene l’autovalore corrispondente. I vettori $\ket{v_k}$ sono dunque a due a due ortogonali e i quadrati delle loro norme coincidono con gli autovalori della matrice hermitiana.

Si omettano i vettori nulli e si divida ciascuno dei rimanenti per la propria norma. Le norme raccolte a fattor comune nei singoli termini sono i coefficienti positivi della (7). La somma dei loro quadrati vale uno per la normalizzazione dello stato. Se necessario, si completa il sistema ortonormale così ottenuto a una base del secondo spazio.

Dai $mn$ coefficienti della (5) si passa così a un numero di termini al più uguale alla dimensione dello spazio minore. I **coefficienti di Schmidt** $s_k$, ordinati in senso non crescente, sono i valori singolari non nulli della matrice delle ampiezze. Una trasformazione unitaria locale modifica i vettori delle basi nella (7) preservandone l’ortonormalità e lascia quindi invariati i coefficienti. Il loro numero $r$, detto **rango di Schmidt**, coincide con il rango della matrice delle ampiezze e vale uno esattamente per gli stati prodotto.

La (7) individua due misure con esiti perfettamente correlati. Misurando il primo sistema nella base dei vettori $\ket{u_k}$ si ottiene l’indice $k$ con probabilità $s_k^2$. A tale esito corrisponde per il secondo sistema lo stato $\ket{w_k}$, sicché una misura nella seconda base restituisce con certezza lo stesso indice.

Nel caso di tre ampiezze non nulle e uguali fra loro, lo stato e la sua matrice si possono scrivere, per esempio, nella forma

$$\ket{\Psi} = \frac{\ket{00} + \ket{01} + \ket{10}}{\sqrt{3}}, \quad C = \frac{1}{\sqrt{3}}\pmatrix{1 & 1 \\ 1 & 0}.$$

Il determinante della matrice delle ampiezze vale $-1/3$. Dal determinante e dalla traccia della matrice hermitiana usata nella dimostrazione si ricavano rispettivamente $s_1s_2 = |\det C|$ e $s_1^2 + s_2^2 = 1$. Risolvendo l’equazione di secondo grado per i quadrati dei coefficienti si trova $s_{1,2}^2 = (3 \pm \sqrt{5})/6$, ossia circa 0,873 e 0,127.

Poiché la matrice delle ampiezze è reale e simmetrica, la si può diagonalizzare ruotando entrambe le basi dello stesso angolo, circa 31,7°. Il determinante negativo implica che i due elementi diagonali abbiano segno opposto. Per ottenere la (7) basta cambiare segno al secondo vettore di una sola delle due basi.

```figura nome=schmidt
Ruotando le due basi da 0° a 31,7° si annullano progressivamente le ampiezze fuori diagonale. Il colore ambra distingue l’ampiezza negativa. I valori assoluti dei due elementi diagonali finali sono i coefficienti di Schmidt dello stato (8).
```

Nella figura si è giunti alla forma diagonale ruotando le basi e tenendo fisso lo stato. Il circuito parte dalla forma diagonale e agisce sullo stato mantenendo fissa la base di calcolo. Una rotazione seguita da una porta CNOT prepara i due termini diagonali con il segno relativo indicato nella figura. Le rotazioni locali dei due qubit producono quindi le ampiezze della (8), alle quali corrispondono i tre esiti 00, 01 e 10 con probabilità 1/3 ciascuno.

```esempio vista=bonds
// Il circuito prepara lo stato (8) a partire dalle due ampiezze diagonali.

// Il primo qubit funge da controllo della porta CNOT.
qubit a;
// Il secondo qubit è il bersaglio della porta CNOT.
qubit b;
// La rotazione prepara due ampiezze opposte in segno e di modulo pari ai coefficienti di Schmidt.
ry(-2 * arccos(sqrt((3 + sqrt(5)) / 6))) a;
// La porta CNOT associa al valore 0 del controllo la coppia 00 e al valore 1 la coppia 11.
cx a, b;
// Sul primo qubit la porta ruota di 31,7° il vettore delle ampiezze reali di ciascun termine.
ry(arctan(2)) a;
// La stessa rotazione sul secondo qubit completa la preparazione dello stato.
ry(arctan(2)) b;
```
```uscita
00 1/3
01 1/3
10 1/3
```

Per tre qubit la (7) si applica ancora a ogni suddivisione in due parti, per esempio al primo qubit e alla coppia degli altri due. Una decomposizione con uno stesso indice per tre basi ortonormali locali esiste per lo stato $(\ket{000} + \ket{111})/\sqrt{2}$, mentre lo stato con ampiezze uguali su $\ket{001}$, $\ket{010}$ e $\ket{100}$ ne è privo.

Proiettando il primo qubit di quest’ultimo stato sui due vettori della base di calcolo si ottengono per gli altri due qubit, a meno di fattori numerici, la somma dei vettori 01 e 10 e il vettore 00. Se esistesse una decomposizione con un indice comune alle tre basi, il piano generato da questi due vettori ammetterebbe una base di vettori prodotto.

Si consideri una combinazione lineare dei due vettori. Il determinante della sua matrice delle ampiezze è l’opposto del quadrato del coefficiente che moltiplica la somma di 01 e 10. Si annulla quindi soltanto per i multipli di 00. Nel piano esiste quindi una sola direzione di tipo prodotto e manca la seconda direzione necessaria per formare la base.

## Approssimazione di una matrice a rango ridotto {#pochi_termini}

Per approssimare $C$ con una matrice di rango al più $q$ si conservano nella (7) i $q$ termini con i maggiori coefficienti $s_k$, senza rinormalizzare la somma. L’errore quadratico è la somma dei quadrati dei moduli delle differenze fra gli elementi corrispondenti delle due matrici. Per ortogonalità esso coincide con la somma dei quadrati dei coefficienti scartati.

Nel 1936 Carl Eckart e Gale Young dimostrarono per le matrici il risultato già ottenuto da Schmidt per le funzioni, secondo cui nessun’altra approssimazione entro il limite di rango assegnato dà un errore minore. L’esperimento ne illustra un’applicazione alla compressione di un’immagine di 32 righe e 32 colonne. Interpretando le luminosità come ampiezze e normalizzando la matrice, si può leggere la «Probabilità conservata» come somma dei quadrati dei coefficienti di Schmidt inclusi nella ricostruzione.

```esperimento nome=rango
```

Per l’immagine «Bande» la luminosità è la somma di un termine che dipende solo dalla riga e di uno che dipende solo dalla colonna. Bastano quindi due termini per ricostruire esattamente l’immagine. In «Diagonale» i 32 coefficienti sono uguali e con 16 termini si conserva appena il 50% della probabilità. Poiché ogni termine richiede 32 numeri per una colonna e 32 per una riga, già con 16 termini si memorizzano tanti numeri quanti sono i punti dell’immagine.

## Rango di Schmidt e simulazione mediante prodotti di matrici {#classico}

In una fila di $n$ qubit a ogni taglio fra due posizioni consecutive corrisponde una suddivisione in due parti e quindi una decomposizione di Schmidt. Sia $\chi$ il massimo dei ranghi relativi ai diversi tagli.

Applicando successivamente la (7) da un estremo all’altro si ottiene uno *stato a prodotto di matrici*. A ogni qubit si associano due matrici, una per ciascun valore del bit. L’ampiezza di una stringa è il prodotto ordinato delle matrici selezionate dalle sue cifre. Le dimensioni interne sono i ranghi dei tagli corrispondenti e quindi non superano $\chi$. Poiché la prima matrice ha una sola riga e l’ultima una sola colonna, il prodotto è uno scalare. Per descrivere tutte le ampiezze bastano al più $2n\chi^2$ numeri, a fronte dei $2^n$ richiesti dall’elenco completo.

```figura nome=catena
Per ciascun taglio della fila di otto qubit il numero sopra la colonna indica il rango di Schmidt e l’altezza ne rappresenta il logaritmo in base due. Al centro della fila il rango può raggiungere 16, la dimensione dello spazio di ciascuno dei due gruppi di quattro qubit.
```

Con 50 qubit e $\chi = 16$ il limite superiore è di 25 600 numeri, mentre l’elenco completo delle ampiezze ne contiene più di un milione di miliardi. Guifré Vidal dimostrò nel 2003 che il costo dell’aggiornamento della rappresentazione dopo una porta locale è polinomiale in $\chi$. Per un circuito di lunghezza polinomiale su stati puri, la simulazione classica rimane quindi efficiente se durante l’intero calcolo i ranghi di tutti i tagli restano limitati da un polinomio nel numero dei qubit. Nello stesso anno Richard Jozsa e Noah Linden ottennero un risultato affine per stati che a ogni passo si fattorizzano in gruppi di un numero limitato di qubit.

Il rango determina il costo di questa particolare rappresentazione. Con porte H e CNOT, per esempio, si possono preparare coppie di Bell con un qubit da ciascun lato del taglio centrale. Il rango raddoppia per ogni nuova coppia fino a raggiungere il massimo possibile. La simulazione classica rimane tuttavia efficiente perché, per il teorema di Gottesman e Knill, i circuiti composti di porte H, S e CNOT si possono simulare mediante una diversa rappresentazione dello stato.

## Problema: Separabilità e coefficienti di Schmidt per due qubit {#riconoscere}

Si stabilisca quali fra gli stati $\frac{1}{5}(3\ket{00} + 4\ket{11})$, $\frac{1}{5}(3\ket{00} + 4\ket{01})$ e $\frac{1}{5}(2\ket{00} + 2\ket{01} + 4\ket{10} - \ket{11})$ siano prodotti e per ciascuno si determinino i coefficienti di Schmidt.

```svolgimento
Il primo stato ha già la forma (7). Ordinando i due termini per ampiezza decrescente si leggono i coefficienti di Schmidt $4/5$ e $3/5$, il cui prodotto coincide con il determinante $12/25$. Il rango è due e lo stato è entangled.

Nel secondo caso la seconda riga della matrice è nulla, quindi il determinante si annulla e il rango è uno. Raccogliendo il primo fattore si riconosce il prodotto di $\ket{0}$ per $(3\ket{0} + 4\ket{1})/5$, con un unico coefficiente di Schmidt uguale a uno.

Per il terzo stato la somma dei quadrati dei moduli delle ampiezze vale $(4 + 4 + 16 + 1)/25 = 1$, come richiede la normalizzazione. Il determinante della matrice delle ampiezze è

$$\det C = \frac{2 \cdot (-1) - 2 \cdot 4}{25} = -\frac{2}{5}.$$

Poiché il determinante è diverso da zero, anche il terzo stato è entangled. I quadrati dei due coefficienti di Schmidt hanno somma uno e prodotto $4/25$, per cui sono le radici di $x^2 - x + 4/25 = 0$, ossia $4/5$ e $1/5$. Estraendone le radici positive si ottengono $2/\sqrt{5}$ e $1/\sqrt{5}$, pari a circa 0,894 e 0,447.

Per ogni stato puro normalizzato di due qubit si ricavano così i coefficienti di Schmidt dal solo modulo del determinante, senza calcolare le basi. Poiché la somma dei quadrati è fissata, il prodotto $s_1s_2$ raggiunge il massimo quando i due coefficienti coincidono. In tal caso ciascun quadrato vale 1/2 e anche il modulo del determinante vale 1/2.
```

## Problema: Interazione di scambio fra due spin {#scambio}

Due spin sono accoppiati dall’hamiltoniana $H = \frac{J}{4}(X \otimes X + Y \otimes Y + Z \otimes Z)$ con costante di scambio positiva. Si determinino i livelli di energia e l’evoluzione dello stato iniziale $\ket{01}$, indicando gli istanti in cui l’entanglement è massimo.

```svolgimento
Sugli stati $\ket{00}$ e $\ket{11}$ i primi due prodotti di matrici di Pauli danno contributi opposti e il terzo restituisce lo stato iniziale. Su $\ket{01}$ il terzo moltiplica lo stato per $-1$, mentre la somma dei primi due dà $2\ket{10}$. Scambiando gli indici si ottiene l’azione sul vettore 10. Se $F$ indica l’operatore che scambia i qubit, le quattro relazioni si riassumono nelle identità

$$X \otimes X + Y \otimes Y + Z \otimes Z = 2F - I, \quad H = \frac{J}{4}\,(2F - I).$$

Dalla relazione $F^2 = I$ segue che i soli autovalori possibili di $F$ sono 1 e $-1$. Una base ortonormale dell’autospazio simmetrico è costituita da $\ket{00}$, $\ket{11}$ e $(\ket{01} + \ket{10})/\sqrt{2}$, tutti con energia $J/4$. L’autospazio antisimmetrico è generato da $(\ket{01} - \ket{10})/\sqrt{2}$, con energia $-3J/4$. Per la scelta positiva della costante di scambio i due livelli distano $J$ e lo stato fondamentale è massimamente entangled.

Poiché il termine proporzionale all’identità contribuisce soltanto con una fase globale, dalla (5) della lezione A.8 si ricava, a meno di tale fase,

$$U(t) = e^{-iJtF/2\hbar} = \cos\frac{Jt}{2\hbar}\,I - i\,\sin\frac{Jt}{2\hbar}\,F.$$

Applicando l’operatore allo stato iniziale $\ket{01}$ si ottiene $\cos\frac{Jt}{2\hbar}\ket{01} - i\sin\frac{Jt}{2\hbar}\ket{10}$. Il tempo necessario per lo scambio dei due qubit è $\pi\hbar/J$. A metà di questo intervallo le ampiezze hanno lo stesso modulo e il modulo del determinante vale 1/2. L’entanglement è dunque massimo dopo metà del tempo di scambio e dopo ogni multiplo dispari di tale durata. La porta così ottenuta al primo massimo prende il nome di *radice quadrata dello scambio*, poiché due applicazioni successive realizzano lo scambio a meno di una fase globale.

Daniel Loss e David DiVincenzo proposero nel 1998 di utilizzare questa porta in un calcolatore basato sugli spin di elettroni confinati in punti quantici. In tale dispositivo si regola $J$ variando la barriera fra due buche di potenziale adiacenti. Nel 2005 Jason Petta e collaboratori realizzarono la radice quadrata dello scambio in 180 picosecondi. Nel modello a interazione costante questa durata corrisponde a $J = \pi\hbar/2t$, ossia a circa 5,7 microelettronvolt.
```

## Problema: Massima sovrapposizione con uno stato prodotto {#piu_vicino}

Si dimostri che il massimo di $|\bra{\Psi}(\ket{\phi} \otimes \ket{\chi})|^2$ al variare dei due fattori normalizzati coincide con il quadrato del maggiore coefficiente di Schmidt. Si determini tale massimo per lo stato (8) e per lo stato di Bell $(\ket{00} + \ket{11})/\sqrt{2}$.

```svolgimento
Si scriva $\ket{\Psi}$ nella forma (7) con i coefficienti in ordine non crescente e si sviluppino i due fattori nelle corrispondenti basi ortonormali, ponendo $\ket{\phi} = \sum_k a_k\ket{u_k}$ e $\ket{\chi} = \sum_k b_k\ket{w_k}$. Poiché alla sovrapposizione contribuiscono soltanto gli indici presenti nella decomposizione, si ha

$$|\bra{\Psi}(\ket{\phi} \otimes \ket{\chi})| = \left|\sum_k s_ka_kb_k\right| \leq s_1\sum_k |a_k|\,|b_k| \leq s_1.$$

Per ottenere la prima stima si applica la disuguaglianza triangolare e si sostituisce a ciascun $s_k$ il più grande dei coefficienti di Schmidt. Per la seconda si applica la disuguaglianza di Cauchy e Schwarz alle due successioni dei moduli. La restrizione agli indici presenti nella somma può soltanto ridurne la norma o lasciarla invariata, per cui entrambe hanno norma al più uno. Scegliendo $\ket{\phi} = \ket{u_1}$ e $\ket{\chi} = \ket{w_1}$ si raggiunge l’uguaglianza in entrambe le stime.

Per lo stato (8) il massimo del modulo al quadrato è circa 0,873. Il prodotto $\ket{00}$ dà 1/3, mentre il prodotto ottimo si ottiene orientando entrambi i fattori a 31,7° rispetto al primo vettore della base di calcolo. Per lo stato di Bell i due coefficienti coincidono e il massimo vale 1/2. Lo si raggiunge scegliendo come primo fattore un qualsiasi vettore unitario e come secondo il vettore le cui coordinate nella base di calcolo sono le coniugate di quelle del primo.

Il legame con il teorema di Eckart e Young per $q = 1$ richiede di distinguere il primo termine della (7), che comprende il coefficiente di Schmidt, dal vettore prodotto normalizzato che ne specifica la direzione. La distanza al quadrato fra lo stato iniziale e il primo termine vale $1 - s_1^2$, ossia la somma dei quadrati dei coefficienti scartati. Lo stesso numero è la probabilità di ottenere l’esito negativo in una misura del proiettore sul prodotto normalizzato ottimo.
```
