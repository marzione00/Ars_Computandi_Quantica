---
titolo: Operatori unitari ed esponenziale
obiettivo: Ricavare l’evoluzione unitaria da un generatore hermitiano e stimare l’errore che si commette sostituendola con una successione di rotazioni.
simbolo: rotazione
fonti: L. Euler, Formulae generales pro translatione quacunque corporum rigidorum, 1775 | O. Rodrigues, Des lois géométriques qui régissent les déplacements d’un système solide dans l’espace, 1840 | E. Laguerre, Sur le calcul des systèmes linéaires, 1867 | G. Peano, Intégration par séries des équations différentielles linéaires, 1888 | M. H. Stone, On One-Parameter Unitary Groups in Hilbert Space, 1932 | H. F. Trotter, On the Product of Semi-Groups of Operators, 1959 | C. Moler, C. Van Loan, Nineteen Dubious Ways to Compute the Exponential of a Matrix, 1978 e 2003 | S. Lloyd, Universal Quantum Simulators, 1996 | E. Luciano, At the Origins of Functional Analysis: G. Peano and M. Gramegna on Ordinary Differential Equations, 2006 | A. M. Childs, Y. Su, M. C. Tran, N. Wiebe, S. Zhu, Theory of Trotter Error with Commutator Scaling, 2021 | Lay, §§5.7, 6.2 | Zee, pp. 27, 70–88
---
L’equazione scalare $u' = au$ ha per soluzione $e^{at}u(0)$. Per estendere la formula al sistema lineare a coefficienti costanti $\mathbf{u}' = A\mathbf{u}$ occorre definire l’esponenziale di una matrice. La serie di potenze che Edmond Laguerre adottò come definizione nel 1867 si ritrova nel lavoro di Giuseppe Peano del 1888 come caso particolare di un metodo di integrazioni successive per sistemi lineari a coefficienti variabili.

Negli stessi anni, studiando i gruppi continui, Sophus Lie esaminava il rapporto fra una famiglia di trasformazioni a un parametro e il suo generatore infinitesimo. Nel caso di un sistema quantistico isolato con hamiltoniana costante il parametro è il tempo. Si tratta di stabilire se, conoscendo la derivata dell’operatore di evoluzione all’istante iniziale, si possa ricostruire l’evoluzione a ogni istante.

Il teorema che Marshall Stone annunciò nel 1930 e pubblicò nel 1932 precisa le condizioni in cui questa ricostruzione è possibile. In dimensione finita il risultato si dimostra direttamente mediante la serie esponenziale.

## Serie esponenziale e sistemi lineari a coefficienti costanti {#serie}

Per una matrice quadrata $A$ l’esponenziale si definisce mediante la serie

$$e^{tA} = I + tA + \frac{t^2A^2}{2!} + \frac{t^3A^3}{3!} + \ldots$$

Sia $c$ la norma operatoriale di $A$, ossia il massimo della norma dell’immagine di un vettore unitario. Poiché la norma di $A^k$ è al più $c^k$, per tempi non negativi la serie delle norme è maggiorata termine a termine dalla serie di $e^{ct}$. Per tempi negativi vale la stessa stima sostituendo il tempo con il suo valore assoluto.

Il confronto assicura la convergenza assoluta per ogni tempo e, su ciascun intervallo limitato, la convergenza uniforme. Come per le serie di potenze scalari, si può derivare termine a termine per ricavare l’equazione differenziale dell’esponenziale. La legge di composizione si ricava invece moltiplicando due serie e raccogliendo mediante la formula del binomio i termini di pari grado. Si ottengono rispettivamente le identità

$$\frac{d}{dt}\,e^{tA} = A\,e^{tA}, \quad e^{sA}\,e^{tA} = e^{(s + t)A}.$$

La prima identità, insieme al valore dell’esponenziale all’istante iniziale, mostra che $\mathbf{u}(t) = e^{tA}\mathbf{u}(0)$ risolve il sistema assegnato. Se $A$ è hermitiana, in una base ortonormale di autovettori $\ket{v_k}$ con autovalori $\lambda_k$ si può sommare la serie su ciascun autovettore separatamente. In accordo con la definizione della lezione A.7 si trova

$$e^{tA} = \sum_k e^{t\lambda_k}\,\ket{v_k}\bra{v_k}.$$

La rappresentazione spettrale (3) presuppone che si disponga di una base ortonormale di autovettori. La serie (1) definisce l’esponenziale anche per matrici che non ammettono alcuna base di autovettori, come la matrice (6) della lezione A.7.

## Evoluzione unitaria e unicità del generatore {#unitarie}

Nell’equazione di Schrödinger per un sistema con hamiltoniana indipendente dal tempo la matrice dei coefficienti è $-iH/\hbar$, dove $H$ è hermitiana. Applicando la (3) nella base degli autostati dell’energia si ricava l’operatore di evoluzione

$$U(t) = e^{-iHt/\hbar} = \sum_k e^{-iE_kt/\hbar}\,\ket{k}\bra{k},$$

che moltiplica ciascuna coordinata per una fase il cui argomento varia linearmente con il tempo, a una velocità angolare proporzionale all’energia corrispondente. Poiché i fattori $e^{-iE_kt/\hbar}$ hanno tutti modulo uno, la trasformazione $U(t)$ conserva il prodotto scalare ed è quindi unitaria.

```figura nome=avvolgimento
Con ħ uguale a uno, i fattori di fase dei livelli di energia 1, 2 e 3,5 percorrono la circonferenza in senso orario. Nel tempo in cui il primo compie un giro, il secondo ne compie due e il terzo tre e mezzo. Occorre un secondo giro del primo perché tutti e tre ritornino insieme al punto di partenza.
```

Per l’ultimo problema della lezione A.7 ogni matrice unitaria $U$ ammette una base ortonormale di autovettori. Lo stesso risultato si ottiene riprendendo la dimostrazione per induzione del teorema spettrale. Se $U\ket{v} = \lambda\ket{v}$, la conservazione della norma implica $|\lambda| = 1$ e la conservazione del prodotto scalare garantisce che $U$ lasci invariante il complemento ortogonale di $\ket{v}$. La restrizione a questo sottospazio è ancora unitaria.

Scritti gli autovalori nella forma $e^{-i\theta_k}$, la matrice si può rappresentare come $e^{-iK}$, dove $K$ è la matrice hermitiana che ha gli stessi autovettori e per autovalori i rispettivi angoli $\theta_k$. A ciascun angolo si può aggiungere un numero intero di giri senza modificare l’esponenziale. La conoscenza di una sola trasformazione è dunque compatibile con più scelte di $K$.

Si consideri ora l’intera evoluzione di un sistema le cui leggi siano invarianti per traslazioni nel tempo. Un intervallo di durata $s$ seguito da un intervallo di durata $t$ equivale a un unico intervallo di durata $s + t$, da cui la legge di composizione $U(s + t) = U(t)U(s)$. Ponendo uguale a zero la durata del primo intervallo e usando l’invertibilità delle matrici unitarie si trova che all’istante iniziale l’evoluzione è l’identità.

Per una famiglia derivabile si può differenziare la legge di composizione rispetto a $s$. Ponendo poi $s = 0$ si ottiene $U'(t) = U(t)\,U'(0)$, da cui per la (2) segue $U(t) = e^{tU'(0)}$. La derivata all’origine determina così l’intera evoluzione.

Per stabilire quale forma debba avere il generatore si derivi $U^\dagger U = I$ all’istante iniziale. Poiché a tempo zero l’evoluzione è l’identità, si trova che $U'(0)$ coincide con l’opposto della propria aggiunta e si scrive quindi in modo univoco nella forma $-iH/\hbar$ con $H$ hermitiano.

**Teorema di Stone in dimensione finita.** Per ogni famiglia derivabile di trasformazioni unitarie $U(t)$ che si compongono per addizione dei tempi esiste un unico operatore hermitiano $H$ tale che $U(t) = e^{-iHt/\hbar}$.

Sotto queste ipotesi, derivando l’esponenziale si ritrova l’equazione di Schrödinger con hamiltoniana indipendente dal tempo. L’identificazione dell’hamiltoniana di un particolare sistema richiede ulteriori informazioni fisiche, che provengono dal confronto con la meccanica classica e dai dati sperimentali.

Nella formulazione generale del teorema di Stone si richiede la continuità forte del gruppo unitario, ossia la continuità in norma dell’evoluzione di ogni singolo vettore. In dimensione infinita l’operatore autoaggiunto $H$ può essere illimitato e la derivata all’origine esiste precisamente per i vettori del suo dominio.

## Matrici di Pauli e rotazioni della sfera di Bloch {#rotazioni}

Se il quadrato di una matrice coincide con l’identità, le potenze pari di $A$ sono tutte uguali a $I$ e le dispari ad $A$. Sommando separatamente i termini di grado pari e dispari della serie esponenziale mediante le serie del coseno e del seno si ottiene

$$e^{-i\theta A/2} = \cos\frac{\theta}{2}\,I - i\,\sin\frac{\theta}{2}\,A.$$

La (5) si applica a ciascuna delle tre matrici di Pauli e, più in generale, alla combinazione $\mathbf{n} \cdot \boldsymbol{\sigma} = n_xX + n_yY + n_zZ$ per ogni versore reale $\mathbf{n}$. Per verificarlo basta porre i due vettori uguali a tale versore nella formula del prodotto

$$(\mathbf{a} \cdot \boldsymbol{\sigma})(\mathbf{b} \cdot \boldsymbol{\sigma}) = (\mathbf{a} \cdot \mathbf{b})\,I + i\,(\mathbf{a} \times \mathbf{b}) \cdot \boldsymbol{\sigma}.$$

Per interpretare geometricamente il parametro $\theta$ si consideri la matrice $\mathbf{r} \cdot \boldsymbol{\sigma}$ associata a un vettore reale. Coniugandola con $U = e^{-i\theta\,\mathbf{n} \cdot \boldsymbol{\sigma}/2}$ si ottiene $U(\mathbf{r} \cdot \boldsymbol{\sigma})U^\dagger$.

La derivata rispetto a $\theta$ contiene il commutatore di $\mathbf{n} \cdot \boldsymbol{\sigma}$ con la matrice trasformata. Scrivendo quest’ultima nella forma $\mathbf{r} \cdot \boldsymbol{\sigma}$ e applicando la (6) ai due prodotti del commutatore, si vede che i termini contenenti il prodotto scalare si cancellano e quelli contenenti il prodotto vettoriale si sommano. Il vettore corrispondente soddisfa quindi l’equazione

$$\frac{d\mathbf{r}}{d\theta} = \mathbf{n} \times \mathbf{r}.$$

La componente lungo $\mathbf{n}$ rimane costante, mentre quella perpendicolare ruota nel proprio piano di un angolo $\theta$. Per un qubit le tre componenti del vettore di Bloch sono i valori medi di $X$, $Y$ e $Z$. Poiché ogni matrice hermitiana di ordine due è una combinazione lineare reale dell’identità e delle matrici di Pauli, nel suo esponenziale unitario il termine proporzionale all’identità contribuisce soltanto con una fase globale. La parte restante determina, mediante la (5), una rotazione della sfera di Bloch.

Si ottiene così la rappresentazione di ogni porta unitaria a un qubit come rotazione a meno di una fase globale. Per la porta H l’asse è la bisettrice fra le direzioni positive di $x$ e $z$ e l’angolo è mezzo giro.

```figura nome=cono
Il vettore di Bloch dello stato 0 descrive una circonferenza attorno alla bisettrice verde fra gli assi x e z. Dopo mezzo giro il vettore, inizialmente diretto lungo z, punta lungo x e rappresenta lo stato +.
```

Dopo un giro completo il vettore di Bloch $\mathbf{r}$ torna alla posizione iniziale, mentre dalla (5) con $\theta = 2\pi$ si ottiene $-I$. Il cambiamento di segno lascia invariate le probabilità di misura del qubit isolato. Se la rotazione interessa un solo ramo di un interferometro, il segno diventa una fase relativa fra i rami, osservabile con il procedimento descritto nella lezione M.10.

## Formula di Lie e Trotter per l’esponenziale di una somma {#prodotti}

Per due matrici $A$ e $B$ che commutano vale la relazione $e^{A + B} = e^Ae^B$. In generale il primo termine dello scarto fra il prodotto $e^{hA}e^{hB}$ e l’esponenziale $e^{h(A+B)}$ si ottiene sviluppando le due espressioni fino al secondo ordine. Sottraendo la seconda dalla prima si trova $\frac{1}{2}h^2[A, B]$ più termini di ordine almeno $h^3$.

Dividendo un intervallo di tempo fissato in $n$ parti uguali, si commette a ogni passo un errore dell’ordine di $1/n^2$. Nel caso unitario le operazioni successive conservano la norma di ciascun errore. Per la disuguaglianza triangolare, dopo $n$ passi l’errore complessivo è al più dell’ordine di $1/n$ e tende quindi a zero. Si ottiene così, nel caso considerato, la formula di Lie e Trotter

$$e^{-i(A + B)t} = \lim_{n \to \infty}\left(e^{-iAt/n}\,e^{-iBt/n}\right)^n.$$

Nel 1959 Hale Trotter estese la formula, sotto opportune ipotesi, a generatori illimitati. Per due matrici hermitiane si può dare una stima valida per ogni numero di passi. Con la notazione $\Vert M\Vert$ per la norma operatoriale, nel primo problema si dimostra la disuguaglianza

$$\Vert e^{-i(A + B)t} - \left(e^{-iAt/n}\,e^{-iBt/n}\right)^n\Vert \leq \frac{t^2}{2n}\,\Vert [A, B]\Vert.$$

Scegliendo il numero di passi in modo che il secondo membro della (9) sia inferiore alla tolleranza assegnata si ha la garanzia di ottenere la precisione richiesta. Può tuttavia bastare un numero minore di passi, come si vede confrontando la distanza effettiva con la sua maggiorazione nelle ultime due colonne della tabella.

Per approssimare la rotazione associata alla porta H si alternano una rotazione attorno a $z$ e una attorno a $x$. L’angolo di ciascuna rotazione, $\pi/\sqrt{2}n$, si ottiene dividendo mezzo giro per il prodotto della radice quadrata di due e del numero di passi. Con due passi il programma restituisce 0 con probabilità circa 0,420, mentre per la rotazione esatta la probabilità è 1/2. Per ogni numero di passi la tabella riporta, accanto alla probabilità di 0, la distanza fra i due operatori e la maggiorazione fornita dalla (9).

```esempio vista=spheres
// Il circuito approssima con due passi la rotazione associata alla porta H.

// La rotazione esatta porterebbe il qubit dallo stato 0 allo stato +.
qubit q;
// Il primo passo comincia con una rotazione attorno a z.
rz(pi / (2 * sqrt(2))) q;
// La rotazione attorno a x completa il primo passo.
rx(pi / (2 * sqrt(2))) q;
// Nel secondo passo si ripete la rotazione attorno a z.
rz(pi / (2 * sqrt(2))) q;
// L’ultima rotazione attorno a x completa il circuito.
rx(pi / (2 * sqrt(2))) q;
```
```uscita
0 0.4203359893
1 0.5796640107
```

| Passi | Probabilità di 0 | Distanza in norma operatoriale | Maggiorazione (9) |
|---|---|---|---|
| 1 | 0,197 | 0,935 | 1,234 |
| 2 | 0,420 | 0,413 | 0,617 |
| 4 | 0,481 | 0,199 | 0,308 |
| 8 | 0,495 | 0,098 | 0,154 |
| 16 | 0,499 | 0,049 | 0,077 |

```figura nome=passi
Le traiettorie color ambra corrispondono a 1, 2, 4 e 8 passi. A ogni raddoppio del numero di passi gli archi attorno agli assi x e z si accorciano e la traiettoria si avvicina alla circonferenza verde della rotazione esatta.
```

Nell’esperimento si mantenga dapprima l’angolo fra gli assi a 90° e si confrontino la distanza e la sua maggiorazione per i numeri di passi indicati nella tabella. A parità di passi, riducendo l’angolo verso zero si può osservare come la diminuzione della norma del commutatore influisca sulla stima.

```esperimento nome=passi
```

## Calcolo dell’esponenziale e simulazione dell’evoluzione {#classico}

La convergenza assoluta della serie (1) lascia aperto il problema degli errori di arrotondamento. Nel 1978 Moler e Van Loan esaminarono diciannove metodi per calcolare l’esponenziale di una matrice e mostrarono che la somma diretta della serie può perdere quasi tutte le cifre significative. Il terzo problema illustra il fenomeno nel caso di uno scalare.

Un metodo di uso corrente consiste nel dividere la matrice per una potenza di due e nell’approssimare l’esponenziale della matrice così ottenuta, spesso mediante una funzione razionale. Per la legge di composizione (2), a ogni elevamento al quadrato del risultato corrisponde un raddoppio dell’argomento dell’esponenziale. Se per esempio si è divisa la matrice per 64, occorrono sei elevamenti al quadrato per ottenere un’approssimazione dell’esponenziale richiesto.

Per un registro di $n$ qubit la matrice dell’evoluzione ha ordine $2^n$. Anche la sola memorizzazione di tutti i suoi elementi richiede dunque uno spazio esponenziale nel numero di qubit. Quando l’hamiltoniana è una somma di termini locali, ciascuno dei quali agisce su pochi qubit, la (8) permette di applicare l’evoluzione approssimata allo stato del registro mediante una successione di porte locali.

Il metodo di simulazione proposto nel 1996 da Seth Lloyd presuppone che i termini locali abbiano norme limitate e che si possano realizzare efficientemente le rispettive evoluzioni. Se anche il numero di termini cresce al più come un polinomio nel numero delle particelle, a precisione fissata il numero di porte è polinomiale nel numero delle particelle e nel tempo di evoluzione. Nel 2021 Andrew Childs e collaboratori hanno ricavato stime dell’errore per formule di prodotto di ordine arbitrario mediante commutatori annidati, che generalizzano il commutatore della (9).

Per descrivere in tempo continuo le macchine probabilistiche della lezione A.7 si introduce il generatore della catena di Markov, una matrice $Q$ con elementi non negativi fuori diagonale e colonne di somma nulla. Da queste proprietà segue che $e^{Qt}$ è una matrice stocastica per ogni $t \geq 0$.

Si moltiplichi infatti il generatore per la durata di un breve intervallo e si sommi il risultato all’identità. Le colonne hanno somma uno e, per intervalli abbastanza brevi, anche gli elementi diagonali sono non negativi. Suddividendo il tempo totale in intervalli uguali di durata via via minore, il prodotto delle matrici stocastiche così ottenute converge all’esponenziale, che ne conserva le proprietà.

Gli autovalori di $Q$ hanno parte reale non positiva, poiché i loro esponenziali appartengono allo spettro di una matrice stocastica e hanno quindi modulo al più uno. I modi con parte reale strettamente negativa si attenuano, mentre le distribuzioni stazionarie appartengono al nucleo del generatore. L’inversa dell’evoluzione in generale non è stocastica. Nel caso quantistico gli autovalori di $-iH$ sono puramente immaginari e l’inversa di $U(t)$ è ancora unitaria, essendo uguale a $U(-t)$.

## Problema: Stima dell’errore nella formula di Lie e Trotter {#passo_singolo}

Per due matrici hermitiane si dimostri che in un passo di durata $h$ non negativa l’errore in norma operatoriale è al più $\frac{1}{2}h^2\Vert [A, B]\Vert$. Si deduca la (9) confrontando l’errore dopo $n$ passi con la somma degli errori dei singoli passi.

```svolgimento
Siano $S(h) = e^{-iAh}e^{-iBh}$ l’evoluzione approssimata e $U(h) = e^{-i(A + B)h}$ quella esatta. Derivando il prodotto di esponenziali e raccogliendo il termine che compare anche nell’equazione dell’evoluzione esatta si ottiene

$$S' = -iAS - i\,e^{-iAh}B\,e^{-iBh} = -i(A + B)S + i\,(B - B_h)\,S, \quad B_h = e^{-iAh}B\,e^{iAh}.$$

Per stimare il termine residuo si osservi che $B_0 = B$ e che la derivata di $B_h$ è $-i\,e^{-iAh}[A, B]\,e^{iAh}$. Poiché la moltiplicazione a destra e a sinistra per matrici unitarie lascia invariata la norma operatoriale, integrando la derivata si ricava $\Vert B - B_h\Vert \leq h\,\Vert [A, B]\Vert$.

Nel calcolo della derivata del prodotto $U^\dagger S$ i termini contenenti la somma dei due generatori si elidono, per cui rimane

$$\frac{d}{dh}\left(U^\dagger S\right) = i\,U^\dagger(B - B_h)\,S.$$

All’istante $h = 0$ si ha $U^\dagger S = I$. Integrando fino a $h$ e applicando la disuguaglianza triangolare si trova

$$\Vert S - U\Vert = \Vert U^\dagger S - I\Vert \leq \int_0^h s\,\Vert [A, B]\Vert\,ds = \frac{h^2}{2}\,\Vert [A, B]\Vert.$$

Per confrontare le due evoluzioni dopo più passi, si sostituisce un fattore alla volta nel prodotto delle matrici. La somma delle differenze successive dà l’identità

$$S^n - U^n = \sum_{k = 0}^{n-1} S^{n - 1 - k}\,(S - U)\,U^k,$$

in cui, sviluppando ciascun addendo, i termini intermedi si cancellano a coppie. Poiché $S$ e $U$ sono unitarie, ogni addendo ha la stessa norma di $S - U$. Per la disuguaglianza triangolare la norma della somma è al più $n\Vert S - U\Vert$. Sostituendo $h = t/n$ nella stima per un singolo passo si ottiene la maggiorazione complessiva $n \cdot \frac{1}{2}(t/n)^2\Vert [A, B]\Vert$, che coincide con il secondo membro della (9).

Lo stesso argomento vale per un circuito di porte anche diverse fra loro. Se ciascuna delle $n$ porte viene sostituita da una trasformazione unitaria che dista da essa al più $\varepsilon$ in norma operatoriale, la distanza fra i due circuiti è al più $n\varepsilon$.
```

## Problema: Asse e angolo della composizione di due rotazioni {#due_rotazioni}

Si determinino l’asse e l’angolo della rotazione che risulta da un quarto di giro attorno a $x$ seguito da un quarto di giro attorno a $z$. Si confronti il risultato con quello ottenuto invertendo l’ordine delle rotazioni e si ricavi la legge di composizione per assi e angoli arbitrari.

```svolgimento
Per $\theta = \pi/2$ la (5) assegna alla prima rotazione la matrice $(I - iX)/\sqrt{2}$ e alla seconda la matrice $(I - iZ)/\sqrt{2}$. Poiché sul vettore di stato agisce per prima la matrice a destra, il prodotto è

$$\frac{(I - iZ)(I - iX)}{2} = \frac{I - iX - iZ - ZX}{2} = \frac{1}{2}\left(I - i(X + Y + Z)\right),$$

dove si è usata la relazione $ZX = iY$. Confrontando il coefficiente dell’identità con quello della (5) si ricava $\cos\frac{\theta}{2} = \frac{1}{2}$, da cui un angolo di 120°. I coefficienti delle tre matrici di Pauli sono uguali, per cui l’asse ha direzione $(1, 1, 1)$. La rotazione permuta ciclicamente i tre assi coordinati.

Invertendo l’ordine delle rotazioni si ha $XZ = -iY$ e il prodotto diventa $\frac{1}{2}(I - i(X - Y + Z))$. Il coefficiente dell’identità rimane invariato, quindi l’angolo è ancora di 120°, mentre l’asse ha ora direzione $(1, -1, 1)$. Il cambiamento di segno della componente perpendicolare al piano dei due assi iniziali corrisponde alla riflessione dell’asse risultante rispetto a tale piano.

In generale, a una rotazione di angolo $\alpha$ attorno al versore $\mathbf{a}$ ne segua una di angolo $\beta$ attorno al versore $\mathbf{b}$. Applicando la (6) al prodotto e identificando separatamente i coefficienti dell’identità e delle matrici di Pauli si ricavano l’angolo $\gamma$ e il versore $\mathbf{c}$ della rotazione risultante dalle relazioni

$$\cos\frac{\gamma}{2} = \cos\frac{\alpha}{2}\cos\frac{\beta}{2} - \mathbf{a} \cdot \mathbf{b}\,\sin\frac{\alpha}{2}\sin\frac{\beta}{2},$$

$$\sin\frac{\gamma}{2}\,\mathbf{c} = \sin\frac{\alpha}{2}\cos\frac{\beta}{2}\,\mathbf{a} + \cos\frac{\alpha}{2}\sin\frac{\beta}{2}\,\mathbf{b} + \sin\frac{\alpha}{2}\sin\frac{\beta}{2}\;\mathbf{b} \times \mathbf{a}.$$

L’ordine delle rotazioni determina l’ordine dei fattori nel prodotto vettoriale dell’ultimo termine. Se il seno del semiangolo risultante si annulla, la rotazione sulla sfera è l’identità e l’asse è indeterminato.

Leonhard Euler dimostrò nel 1775 che la composizione di due rotazioni attorno ad assi passanti per uno stesso punto equivale a una rotazione. Le formule per i semiangoli furono pubblicate da Olinde Rodrigues nel 1840, tre anni prima della scoperta dei quaternioni da parte di William Rowan Hamilton. Le matrici $-iX$, $-iY$ e $-iZ$ soddisfano le relazioni di moltiplicazione delle tre unità immaginarie dei quaternioni.
```

## Problema: Cancellazione numerica nella serie esponenziale {#serie_inganna}

Si calcoli $e^{-20}$ sommando la serie in doppia precisione, con circa sedici cifre decimali significative. Si spieghi l’origine dell’errore e si utilizzi la legge di composizione per ridurlo.

```svolgimento
Nella serie di termine generale $(-20)^k/k!$ il rapporto fra il valore assoluto di un termine e quello del precedente è uguale a 20 diviso per l’indice del termine considerato. Al crescere di $k$ il valore assoluto aumenta fino al termine di indice 19, rimane invariato al successivo e poi decresce. Il massimo, $20^{20}/20!$, è di circa 43 milioni, mentre l’esponenziale vale, a quattro cifre significative, $2{,}061 \cdot 10^{-9}$. Fra il termine massimo e il risultato intercorrono dunque più di sedici ordini di grandezza.

Per un termine di questa grandezza un errore di arrotondamento dell’ordine di $5 \cdot 10^{-9}$ è già superiore al risultato cercato. Nella somma i termini di segno opposto si compensano quasi interamente, mentre gli errori di arrotondamento possono accumularsi.

In doppia precisione binaria il risultato dipende dall’ordine delle operazioni. Si inizi con il primo termine della serie, pari a uno. Per ogni indice da 1 a 120 si moltiplichi il termine precedente per il quoziente ottenuto dividendo −20 per l’indice e si aggiunga il nuovo termine alla somma. Si ottiene circa $6{,}1 \cdot 10^{-9}$, quasi il triplo del valore corretto. Poiché l’errore di troncamento è ormai trascurabile, l’aggiunta di altri termini non permette di recuperare le cifre perdute per arrotondamento.

Per uno scalare conviene calcolare $e^{20}$, la cui serie ha termini tutti positivi, e prenderne il reciproco. Un metodo applicabile anche alle matrici senza ricorrere all’inversione sfrutta la seconda identità della (2). Si approssima $e^{-20/64}$ sommando i termini di indice da 0 a 12, che decrescono in valore assoluto fin dall’inizio, e si eleva il risultato al quadrato sei volte. Si ritrova $2{,}061 \cdot 10^{-9}$, qui arrotondato a quattro cifre significative. Prima di tale arrotondamento il risultato concorda con il valore dell’esponenziale per oltre tredici cifre significative.

Per l’esponenziale di $-iHt$, con hamiltoniana hermitiana e tempo positivo, la somma delle norme dei termini della serie vale $e^{\Vert H\Vert t}$, sebbene la norma del risultato sia uno. Anche in questo caso la cancellazione può comportare una notevole perdita di precisione. La suddivisione del tempo in intervalli brevi riduce la grandezza dei termini intermedi.
```
