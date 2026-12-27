---
titolo: Prodotto scalare e proiezioni
obiettivo: Definire lunghezze e angoli in uno spazio complesso, trovare il vettore di un sottospazio più vicino a uno dato e ricavarne la forma geometrica della regola della misura.
simbolo: misura
fonti: A.-M. Legendre, Nouvelles méthodes pour la détermination des orbites des comètes, 1805 | C. F. Gauss, Theoria motus corporum coelestium, 1809 | A.-L. Cauchy, Cours d’analyse, 1821 | V. Bunjakovskij, Sur quelques inégalités concernant les intégrales, 1859 | E. Schmidt, Zur Theorie der linearen und nichtlinearen Integralgleichungen, 1907 | Å. Björck, Solving Linear Least Squares Problems by Gram-Schmidt Orthogonalization, 1967 | G. Salton, A. Wong, C. S. Yang, A Vector Space Model for Automatic Indexing, 1975 | S. M. Stigler, Gauss and the Invention of Least Squares, 1981 | S. J. Leon, Å. Björck, W. Gander, Gram-Schmidt Orthogonalization: 100 Years and More, 2013 | Lay, §§6.1–6.4, 6.7 | Zee, pp. 22–23
---
Chi osserva la posizione di una cometa in molte notti ottiene più dati di quanti siano i parametri dell’orbita, e poiché ogni osservazione contiene un errore nessuna orbita li soddisfa tutti. Adrien-Marie Legendre propose nel 1805, nell’appendice di un’opera sulle comete, di scegliere i parametri che rendono minima la somma dei quadrati degli scarti. Carl Friedrich Gauss pubblicò lo stesso metodo nel 1809, sostenendo di servirsene dal 1795, e ne nacque una controversia sulla priorità che gli storici hanno esaminato fino a tempi recenti. Un secolo dopo Erhard Schmidt, allievo di Hilbert, parlò di lunghezza e di perpendicolarità per successioni infinite e per funzioni. In questi termini il metodo di Legendre riceve un’interpretazione elementare: la soluzione è il piede della perpendicolare condotta da un punto a un piano.

Lo stesso problema, posto per lo stato di un sistema quantistico, conduce alla regola che assegna le probabilità ai risultati di una misura. La lezione definisce lo strumento comune ai due problemi, il prodotto scalare, e ne ricava entrambe le applicazioni.

## Il prodotto scalare {#prodotto}

Nel piano ordinario il prodotto scalare $a_1b_1 + a_2b_2$ è uguale al prodotto delle lunghezze per il coseno dell’angolo compreso. La generalizzazione ai vettori complessi richiede una modifica, perché la somma dei quadrati delle componenti di $(1, i)$ è $1 + i^2 = 0$, e un vettore diverso da zero avrebbe lunghezza nulla. Si ponga allora

$$\braket{\phi}{\psi} = \sum_{k=1}^{n} \phi_k^*\,\psi_k,$$

dove l’asterisco indica il coniugato. Con questa definizione $\braket{\psi}{\psi}$ è la somma dei quadrati dei moduli delle componenti, sempre reale e positiva se il vettore è diverso da zero, e la sua radice quadrata è la **lunghezza** o **norma** $\Vert \psi\Vert $. Dalla (1) discendono tre proprietà, che per uno spazio qualsiasi si assumono come definizione:

$$\braket{\phi}{\psi} = \braket{\psi}{\phi}^*, \quad \bra{\phi}(a\ket{\psi} + b\ket{\chi}) = a\braket{\phi}{\psi} + b\braket{\phi}{\chi}, \quad \braket{\psi}{\psi} \geq 0,$$

con l’uguaglianza a zero, nell’ultima, soltanto per il vettore nullo. Il prodotto è lineare nel secondo fattore, mentre nel primo, per effetto della coniugazione, uno scalare esce coniugato: il prodotto scalare di $a\ket{\phi}$ con $\ket{\psi}$ è $a^*\braket{\phi}{\psi}$.

Il simbolo $\bra{\phi}$ indica la riga delle componenti coniugate, cosicché la (1) è il prodotto di una riga per una colonna. Due vettori si dicono **ortogonali** se il loro prodotto scalare è nullo. In tal caso, sviluppando il prodotto scalare di $\ket{\phi} + \ket{\psi}$ con sé stesso, i termini misti scompaiono e si ottiene il teorema di Pitagora:

$$\Vert \phi + \psi\Vert ^2 = \Vert \phi\Vert ^2 + \Vert \psi\Vert ^2.$$

Per funzioni definite su un intervallo la somma viene sostituita dall’integrale di $f(x)^*g(x)$. Le tre proprietà (2) restano valide, con una precisazione sulle funzioni diverse da zero soltanto in punti isolati che verrà discussa nella lezione 6.

## La proiezione su una direzione {#proiezione}

Dato un vettore $\ket{e}$ di lunghezza 1, si cerca fra i suoi multipli $c\ket{e}$ quello più vicino a un vettore assegnato $\ket{\psi}$. Si ponga $c_0 = \braket{e}{\psi}$ e si scriva

$$\ket{\psi} - c\ket{e} = \left(\ket{\psi} - c_0\ket{e}\right) + (c_0 - c)\ket{e}.$$

Il primo addendo è ortogonale a $\ket{e}$, poiché $\braket{e}{\psi} - c_0\braket{e}{e} = 0$, e per il teorema di Pitagora il quadrato della distanza è la somma del quadrato della sua lunghezza e di $|c_0 - c|^2$. Il minimo si ha dunque per $c = c_0$. Il vettore

$$P\ket{\psi} = \ket{e}\braket{e}{\psi}$$

si chiama **proiezione** di $\ket{\psi}$ sulla direzione di $\ket{e}$, e la matrice $P = \ket{e}\bra{e}$ che lo produce è un **proiettore**. Applicarla due volte equivale ad applicarla una volta sola, $P^2 = P$, perché un vettore che appartiene già alla direzione viene lasciato invariato.

```figura nome=proiezione
La distanza fra un vettore e i multipli di una direzione. Il vettore ha componenti 3 e 2, la direzione è quella del primo asse.
```

## La disuguaglianza di Cauchy {#cauchy}

La differenza fra $\ket{\psi}$ e la sua proiezione ha lunghezza maggiore o uguale a zero. Applicando la (3) alla (4) con $c = c_0$ si ottiene $\Vert \psi\Vert ^2 - |\braket{e}{\psi}|^2 \geq 0$, e ponendo $\ket{e} = \ket{\phi}/\Vert \phi\Vert $ si ricava

$$|\braket{\phi}{\psi}| \leq \Vert \phi\Vert \,\Vert \psi\Vert ,$$

dove l’uguaglianza vale soltanto se i due vettori sono proporzionali. Augustin-Louis Cauchy dimostrò la disuguaglianza per le somme nel 1821, Viktor Bunjakovskij per gli integrali nel 1859, e Hermann Schwarz la ritrovò in seguito in un altro contesto; il suo nome accompagna spesso quello di Cauchy. Essa permette di definire l’angolo fra due vettori reali, dato che il rapporto fra il prodotto scalare e il prodotto delle lunghezze è compreso fra $-1$ e 1, e implica che la lunghezza di una somma non superi la somma delle lunghezze. Dalla stessa disuguaglianza discende la relazione di indeterminazione, che la lezione 4 ricaverà per le onde.

## Basi ortonormali {#ortonormali}

Una base i cui vettori abbiano lunghezza 1 e siano a due a due ortogonali si dice **ortonormale**. In essa le coordinate si calcolano una alla volta, senza risolvere un sistema. Se $\ket{\psi} = \sum_k c_k\ket{e_k}$, moltiplicando per $\bra{e_j}$ tutti i termini tranne uno si annullano, e restano

$$c_j = \braket{e_j}{\psi}, \quad \sum_{k=1}^{n} \ket{e_k}\bra{e_k} = I, \quad \Vert \psi\Vert ^2 = \sum_{k=1}^{n} |c_k|^2.$$

La seconda uguaglianza, detta **relazione di completezza**, afferma che ogni vettore è la somma delle proprie proiezioni sulle direzioni della base. La terza estende il teorema di Pitagora a $n$ dimensioni, e nel caso delle serie di Fourier porta il nome di Marc-Antoine Parseval.

Una base qualsiasi si trasforma in una ortonormale con un procedimento che prende il nome da Jørgen Pedersen Gram e da Schmidt, e del quale una versione si trova già in Laplace. Si divide il primo vettore per la sua lunghezza; dal secondo si sottrae la proiezione sulla direzione così ottenuta, e si divide il resto per la sua lunghezza. In generale, dati $\ket{e_1}, \ldots, \ket{e_{k-1}}$, si calcola

$$\ket{r_k} = \ket{b_k} - \sum_{j=1}^{k-1} \ket{e_j}\braket{e_j}{b_k}, \quad \ket{e_k} = \frac{\ket{r_k}}{\Vert r_k\Vert }.$$

Il resto è ortogonale a tutti i vettori precedenti, ed è diverso da zero perché $\ket{b_k}$ non è una loro combinazione. A ogni passo i vettori trovati generano lo stesso sottospazio dei vettori di partenza, e lo spazio generato dai primi $k$ si conserva.

```figura nome=ortogonali
L’ortogonalizzazione di due vettori del piano: il secondo viene privato della componente lungo il primo.
```

## Il vettore più vicino {#vicino}

Sia $W$ un sottospazio con base ortonormale $\ket{e_1}, \ldots, \ket{e_m}$, e sia $P$ la somma dei proiettori sulle sue direzioni. Il ragionamento svolto per una sola direzione si ripete senza modifiche.

**Teorema.** Fra i vettori di $W$ quello più vicino a $\ket{\psi}$ è $P\ket{\psi}$, ed è il solo per il quale la differenza $\ket{\psi} - P\ket{\psi}$ è ortogonale a $W$.

Per un vettore $\ket{w}$ di $W$ si ha infatti $\ket{\psi} - \ket{w} = (\ket{\psi} - P\ket{\psi}) + (P\ket{\psi} - \ket{w})$. Il primo addendo è ortogonale a tutti i vettori della base di $W$, e quindi al secondo addendo, che appartiene a $W$. Il quadrato della distanza è la somma dei quadrati delle due lunghezze, e il secondo termine si annulla soltanto per $\ket{w} = P\ket{\psi}$.

Ne è un’applicazione il metodo dei minimi quadrati. Si vogliano accordare quattro misure $y = (1, 2, 2, 4)$, eseguite agli istanti $x = 0, 1, 2, 3$, con una legge $y = a + bx$. I valori previsti formano il vettore $a\mathbf{u} + b\mathbf{x}$, con $\mathbf{u} = (1, 1, 1, 1)$ e $\mathbf{x} = (0, 1, 2, 3)$, e al variare di $a$ e $b$ percorrono un piano nello spazio a quattro dimensioni. Il vettore delle misure è fuori dal piano, e il punto del piano che gli è più vicino si riconosce dal fatto che la differenza è ortogonale a $\mathbf{u}$ e a $\mathbf{x}$, condizioni che si scrivono

$$4a + 6b = 9, \quad 6a + 14b = 18.$$

La soluzione è $a = 0{,}9$ e $b = 0{,}9$. I coefficienti sono i prodotti scalari fra i vettori in gioco: $4$ e $14$ sono i quadrati delle lunghezze di $\mathbf{u}$ e $\mathbf{x}$, $6$ è il loro prodotto, $9$ e $18$ quelli con le misure.

```figura nome=retta
Quattro misure e la retta che rende minima la somma dei quadrati degli scarti verticali.
```

## La misura come proiezione {#misura}

Uno stato quantistico è un vettore di lunghezza 1, e una misura con $n$ risultati possibili è associata a una base ortonormale $\ket{e_1}, \ldots, \ket{e_n}$. La regola formulata da Max Born nel 1926 stabilisce che il risultato $k$ ha probabilità

$$p_k = |\braket{e_k}{\psi}|^2,$$

cioè il quadrato della lunghezza della proiezione. La terza delle (7) garantisce che la somma delle probabilità sia 1, per qualunque base. Il teorema di Pitagora svolge così il compito che nella teoria della probabilità è affidato alla condizione di normalizzazione, e con un esponente diverso da 2 la somma dipenderebbe dalla base scelta.

Il programma prepara uno stato che forma un angolo di 60° con $\ket{0}$ e lo confronta con la direzione inclinata di 15°. Il linguaggio esprime la rotazione mediante un angolo doppio, per una ragione che la lezione 10 di Meccanica chiarirà.

```esempio vista=results
// Misura uno stato rispetto a una direzione inclinata di 15°.

// Il qubit parte dallo stato 0.
qubit q;
// Porta lo stato a 60° dal primo asse.
ry(2 * pi/3) q;
// Ruota il piano di −15°, in modo che la direzione scelta diventi quella dello stato 0.
ry(-pi/6) q;
```
```uscita
0 1/2
1 1/2
```

Due stati si possono distinguere con certezza soltanto se sono ortogonali, perché esiste allora una base che li contiene entrambi, e la misura corrispondente dà sempre il risultato corretto. Se il prodotto scalare è diverso da zero, ogni direzione che escluda il primo stato attribuisce comunque una probabilità minore di 1 al riconoscimento del secondo. La crittografia quantistica del modulo 7 deriva da questa impossibilità la propria sicurezza.

## Il corrispettivo classico {#classico}

L’idea di confrontare oggetti mediante l’angolo fra due vettori è comune nell’informatica classica. Nel sistema di ricerca descritto nel 1975 da Gerard Salton, A. Wong e C. S. Yang ogni documento è un vettore con una componente per ciascun termine dell’indice, e la somiglianza fra un documento e una richiesta si misura con il prodotto scalare diviso per le lunghezze. I modelli linguistici odierni usano lo stesso criterio, con vettori ricavati dall’addestramento.

Il caso quantistico differisce per il modo in cui si accede ai dati. Un programma classico conosce tutte le componenti dei due vettori e calcola il prodotto scalare con $n$ moltiplicazioni, mentre un dispositivo quantistico possiede due copie fisiche degli stati, e ricava $|\braket{\phi}{\psi}|^2$ dalla frequenza di un risultato, con un errore che diminuisce come l’inverso della radice quadrata del numero delle prove. Il tempo di ciascuna prova può essere molto minore di $n$, a condizione che i due stati si sappiano preparare rapidamente, e per dati classici arbitrari questa condizione è in generale il passaggio più costoso.

Il procedimento (8) è corretto dal punto di vista algebrico, ma numericamente instabile: se i vettori di partenza sono quasi paralleli, il resto è la piccola differenza di due numeri simili, e gli arrotondamenti distruggono l’ortogonalità. Åke Björck analizzò nel 1967 una variante, nella quale ogni proiezione viene sottratta dal resto già aggiornato invece che dal vettore originario: algebricamente le due versioni coincidono, mentre nel calcolo approssimato la seconda è assai più accurata.

## Problema: Una base di vettori complessi {#base_complessa}

Si applichi il procedimento di Gram e Schmidt ai vettori $\ket{b_1} = (1, i, 0)$ e $\ket{b_2} = (1, 0, 1)$, e si trovi il vettore del piano da essi generato che è più vicino a $(0, 0, 1)$.

```svolgimento
Il quadrato della lunghezza di $\ket{b_1}$ è $1 + |i|^2 = 2$, e quindi $\ket{e_1} = (1, i, 0)/\sqrt{2}$. Il prodotto scalare con il secondo vettore è

$$\braket{e_1}{b_2} = \frac{1 \cdot 1 + (-i) \cdot 0 + 0 \cdot 1}{\sqrt{2}} = \frac{1}{\sqrt{2}},$$

dove si è coniugato il primo fattore. Il resto è

$$\ket{r_2} = (1, 0, 1) - \frac{1}{2}(1, i, 0) = \left(\frac{1}{2}, -\frac{i}{2}, 1\right),$$

con quadrato della lunghezza $1/4 + 1/4 + 1 = 3/2$. L’ortogonalità si controlla subito: $1 \cdot \frac{1}{2} + (-i)(-\frac{i}{2}) = \frac{1}{2} + \frac{i^2}{2} = 0$. Si ha quindi $\ket{e_2} = \sqrt{2/3}\,(1/2, -i/2, 1)$.

Il vettore più vicino a $\ket{\psi} = (0, 0, 1)$ è la somma delle proiezioni. I prodotti scalari sono $\braket{e_1}{\psi} = 0$ e $\braket{e_2}{\psi} = \sqrt{2/3}$, e si ottiene

$$P\ket{\psi} = \frac{2}{3}\left(\frac{1}{2}, -\frac{i}{2}, 1\right) = \left(\frac{1}{3}, -\frac{i}{3}, \frac{2}{3}\right).$$

La differenza $(-1/3, i/3, 1/3)$ è ortogonale a entrambi i vettori di partenza: con $\ket{b_1}$ il prodotto è $-\frac{1}{3} + (-i)\frac{i}{3} = -\frac{1}{3} + \frac{1}{3} = 0$, con $\ket{b_2}$ è $-\frac{1}{3} + \frac{1}{3} = 0$. Il quadrato della distanza è $3 \cdot \frac{1}{9} = \frac{1}{3}$, e sommato al quadrato della lunghezza della proiezione, $2/3$, dà 1.
```

## Problema: La parabola più vicina a un angolo {#parabola}

Fra le funzioni della forma $a + bx^2$ si trovi quella che rende minimo l’integrale di $(|x| - a - bx^2)^2$ fra $-1$ e 1.

```svolgimento
Il prodotto scalare fra due funzioni reali è l’integrale del loro prodotto fra $-1$ e 1, e si cerca la proiezione di $|x|$ sul piano generato da 1 e $x^2$. La differenza deve essere ortogonale a entrambe le funzioni.

Servono gli integrali fra $-1$ e 1 di $1$, $x^2$, $x^4$, $|x|$ e $|x|\,x^2$, che valgono rispettivamente $2$, $2/3$, $2/5$, $1$ e $1/2$. Le due condizioni sono

$$2a + \frac{2}{3}b = 1, \quad \frac{2}{3}a + \frac{2}{5}b = \frac{1}{2}.$$

Dalla prima $a = \frac{1}{2} - \frac{b}{3}$. Sostituendo nella seconda, $\frac{1}{3} - \frac{2b}{9} + \frac{2b}{5} = \frac{1}{2}$, cioè $\frac{8b}{45} = \frac{1}{6}$, e si ottiene

$$b = \frac{15}{16}, \quad a = \frac{3}{16}.$$

La funzione cercata è $(3 + 15x^2)/16$. Il quadrato della distanza è uguale al quadrato della lunghezza di $|x|$ meno quello della proiezione. Il primo è $2/3$; il secondo è il prodotto scalare della proiezione con $|x|$, cioè $a \cdot 1 + b \cdot \frac{1}{2} = \frac{3}{16} + \frac{15}{32} = \frac{21}{32}$. La differenza è $\frac{64 - 63}{96} = \frac{1}{96}$, circa l’1,6% del quadrato della lunghezza di $|x|$.

Il risultato non dipende dal fatto che $|x|$ sia priva di derivata nell’origine. La proiezione richiede soltanto che gli integrali esistano, e per questa ragione la nozione di distanza qui usata si presta alle funzioni irregolari meglio della serie di Taylor.
```

## Problema: Le lunghezze determinano gli angoli {#lunghezze}

Si dimostri che il prodotto scalare di due vettori si può ricavare da sole lunghezze, e se ne deduca che una matrice che conserva la lunghezza di ogni vettore conserva anche tutti i prodotti scalari.

```svolgimento
Per un numero $c$ di modulo 1 si sviluppi il quadrato della lunghezza di $\ket{\phi} + c\ket{\psi}$:

$$\Vert \phi + c\psi\Vert ^2 = \Vert \phi\Vert ^2 + \Vert \psi\Vert ^2 + c\braket{\phi}{\psi} + c^*\braket{\psi}{\phi}.$$

Gli ultimi due termini sono coniugati, e la loro somma è il doppio della parte reale di $c\braket{\phi}{\psi}$. Per $c = 1$ e $c = -1$ si ottiene, sottraendo,

$$\text{Re}\,\braket{\phi}{\psi} = \frac{\Vert \phi + \psi\Vert ^2 - \Vert \phi - \psi\Vert ^2}{4}.$$

Per $c = -i$ la parte reale di $-i\braket{\phi}{\psi}$ è la parte immaginaria di $\braket{\phi}{\psi}$, e quindi

$$\text{Im}\,\braket{\phi}{\psi} = \frac{\Vert \phi - i\psi\Vert ^2 - \Vert \phi + i\psi\Vert ^2}{4}.$$

Il prodotto scalare è dunque determinato da quattro lunghezze.

Sia $U$ una matrice tale che $\Vert U\psi\Vert  = \Vert \psi\Vert $ per ogni $\ket{\psi}$. Poiché $U$ è lineare, $U\ket{\phi} + cU\ket{\psi} = U(\ket{\phi} + c\ket{\psi})$ ha la stessa lunghezza di $\ket{\phi} + c\ket{\psi}$. Le due formule precedenti, applicate ai vettori trasformati, danno perciò gli stessi valori, e $\bra{\phi}U^\dagger U\ket{\psi} = \braket{\phi}{\psi}$ per ogni coppia. Scegliendo per i due vettori gli elementi di una base ortonormale si conclude che $U^\dagger U = I$: la matrice è unitaria.

L’evoluzione di uno stato quantistico deve conservare la probabilità complessiva, cioè la lunghezza. Se si assume che sia lineare, essa è necessariamente unitaria, e conserva anche la distinguibilità fra gli stati.
```
