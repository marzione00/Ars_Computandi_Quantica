---
titolo: Spazi vettoriali e basi
obiettivo: Definire la dimensione di uno spazio vettoriale e determinare come variano le coordinate di un vettore al cambiare della base.
simbolo: vettori
fonti: H. Grassmann, Die lineale Ausdehnungslehre, 1844 | G. Peano, Calcolo geometrico secondo l’Ausdehnungslehre di H. Grassmann, 1888 | P. A. M. Dirac, A New Notation for Quantum Mechanics, 1939 | I. S. Reed, G. Solomon, Polynomial Codes over Certain Finite Fields, 1960 | A. Shamir, How to Share a Secret, 1979 | J.-L. Dorier, A General Outline of the Genesis of Vector Space Theory, 1995 | Lay, §§1.3, 1.7, 4.1, 4.3–4.7 | Zee, pp. 29–31 | Mermin, app. A
---
Nella teoria lineare delle vibrazioni di una corda, la somma di due soluzioni dell’equazione del moto descrive a sua volta un moto possibile. La stessa proprietà di sovrapposizione ricorre nello studio di numerose equazioni differenziali e, in particolare, dell’equazione di Schrödinger. Una formulazione astratta della struttura algebrica comune a questi problemi risale all’opera di Hermann Grassmann del 1844, nella quale la dimensione dello spazio era arbitraria. Rielaborando il lavoro di Grassmann nel 1888, Giuseppe Peano enunciò gli assiomi degli spazi vettoriali in una forma prossima a quella attuale, entrata nell’uso corrente fra il 1920 e il 1930.

La lezione presenta la definizione, dimostra che ogni spazio di questo tipo ha una dimensione determinata e studia il cambiamento di base, l’operazione della quale le lezioni seguenti si serviranno per ricondurre un problema difficile a uno di soluzione nota.

## La sovrapposizione {#sovrapposizione}

Si consideri l’equazione di un oscillatore di pulsazione $\omega$,

$$\frac{d^2u}{dt^2} = -\omega^2 u.$$

Se $u$ e $w$ la soddisfano, anche $u + w$ la soddisfa, perché la derivata di una somma è la somma delle derivate, e lo stesso vale per ogni multiplo $cu$. Le equazioni con questa proprietà si dicono **lineari e omogenee**. L’insieme delle soluzioni è chiuso rispetto a due operazioni, la somma e la moltiplicazione per un numero, e per descriverlo basta conoscere poche soluzioni dalle quali ricavare le altre: nel caso della (1) sono sufficienti $\cos\omega t$ e $\sin\omega t$, come verrà dimostrato fra poco.

Per un’equazione che contenga $u^2$ il ragionamento fallisce, poiché $(u + w)^2$ differisce da $u^2 + w^2$. La linearità è quindi una proprietà particolare, che la meccanica classica possiede solo per piccole oscillazioni o per forze di forma speciale. L’equazione di Schrödinger è lineare senza eccezioni conosciute, e da ciò dipende la possibilità di sovrapporre gli stati.

## Gli assiomi di spazio vettoriale {#definizione}

Uno **spazio vettoriale** è un insieme $V$ di elementi, chiamati **vettori**, per i quali sono definite la somma di due elementi e la moltiplicazione per un numero, con risultati che appartengono ancora a $V$. La somma deve essere commutativa e associativa, deve esistere un vettore nullo e ogni vettore deve avere un opposto. La moltiplicazione deve soddisfare le uguaglianze

$$c(\mathbf{u} + \mathbf{w}) = c\mathbf{u} + c\mathbf{w}, \quad (c + d)\mathbf{u} = c\mathbf{u} + d\mathbf{u}, \quad (cd)\mathbf{u} = c(d\mathbf{u}), \quad 1\mathbf{u} = \mathbf{u}.$$

I numeri per i quali si moltiplica, detti **scalari**, sono in questo libro i numeri complessi, salvo diversa indicazione. La definizione non precisa quale sia la natura degli elementi, e per questa ragione ogni conseguenza ricavata dalle sole condizioni enunciate vale in tutti i casi che le soddisfano, i principali dei quali sono i seguenti.

- Le liste di $n$ numeri complessi, sommate componente per componente. Lo spazio si indica con $\mathbb{C}^n$, e i suoi elementi si scrivono come colonne.
- Le funzioni a valori complessi definite su uno stesso insieme, con la somma e il prodotto calcolati punto per punto. Una lista di $n$ numeri è una funzione definita sugli interi da 1 a $n$.
- I polinomi di grado non superiore a un intero fissato.
- Le soluzioni di un’equazione lineare e omogenea.

Un insieme che non soddisfa la definizione è quello delle distribuzioni di probabilità su $n$ risultati, le quali, pur essendo liste di $n$ numeri, non formano uno spazio vettoriale, giacché la somma di due distribuzioni ha per totale 2 e l’opposto di una distribuzione ha componenti negative. Esse occupano una parte limitata di uno spazio, entro la quale sono permesse soltanto le medie pesate. Gli stati quantistici hanno invece l’intero spazio a disposizione, con la sola condizione che la somma dei quadrati dei moduli sia 1.

Seguendo la notazione introdotta da Paul Dirac nel 1939, un vettore di stato si scrive $\ket{\psi}$, dove il segno racchiuso nel simbolo è soltanto un nome. Le lezioni di Algebra useranno il carattere grassetto per i vettori qualsiasi e il simbolo di Dirac per gli stati.

## Combinazioni lineari e indipendenza {#indipendenza}

Dati i vettori $\mathbf{b}_1, \ldots, \mathbf{b}_m$, ogni espressione della forma

$$c_1\mathbf{b}_1 + c_2\mathbf{b}_2 + \cdots + c_m\mathbf{b}_m$$

è una loro **combinazione lineare**. I vettori **generano** lo spazio se ogni elemento si può scrivere in questo modo. Sono **linearmente indipendenti** se la combinazione è nulla soltanto quando tutti i coefficienti lo sono; in caso contrario uno almeno di essi si ricava dagli altri, ed è superfluo ai fini della generazione.

Un insieme indipendente che genera lo spazio si chiama **base**. In una base la scrittura (3) è unica: se un vettore avesse due espressioni con coefficienti diversi, la loro differenza sarebbe una combinazione nulla con qualche coefficiente diverso da zero. I coefficienti si dicono **coordinate** del vettore in quella base.

Le due soluzioni $\cos\omega t$ e $\sin\omega t$ sono una base per lo spazio delle soluzioni della (1). Sono indipendenti, perché se $a\cos\omega t + b\sin\omega t$ è sempre nulla, ponendo $t = 0$ si trova $a = 0$, e ponendo $t = \pi/2\omega$ si trova $b = 0$. Generano lo spazio, perché una soluzione è determinata dai valori iniziali $u(0)$ e $u'(0)$, e la combinazione con $a = u(0)$ e $b = u'(0)/\omega$ ha gli stessi valori iniziali. Un’altra base è formata da $e^{i\omega t}$ ed $e^{-i\omega t}$, e le due sono legate dalle formule di Euler.

## La dimensione {#dimensione}

Il primo teorema della teoria afferma che il numero dei vettori di una base dipende soltanto dallo spazio.

**Teorema.** Se uno spazio è generato da $m$ vettori, ogni insieme di vettori indipendenti ne contiene al più $m$.

Siano $\mathbf{g}_1, \ldots, \mathbf{g}_m$ i generatori e $\mathbf{w}_1, \mathbf{w}_2, \ldots$ i vettori indipendenti. Poiché i primi generano lo spazio, $\mathbf{w}_1$ è una loro combinazione, e almeno un coefficiente è diverso da zero; il generatore corrispondente, dopo avere eventualmente cambiato la numerazione $\mathbf{g}_1$, si ricava allora da $\mathbf{w}_1$ e dai rimanenti. L’insieme

$$\mathbf{w}_1, \mathbf{g}_2, \ldots, \mathbf{g}_m$$

genera ancora lo spazio. Si ripeta il passaggio con $\mathbf{w}_2$, scrivendolo mediante i vettori della (4). Almeno uno dei coefficienti relativi ai $\mathbf{g}$ deve essere diverso da zero, perché altrimenti $\mathbf{w}_2$ sarebbe multiplo di $\mathbf{w}_1$, e si può sostituire un altro generatore. Ogni passaggio introduce uno dei $\mathbf{w}$ ed elimina uno dei $\mathbf{g}$. Dopo $m$ passaggi i generatori sono esauriti, i vettori $\mathbf{w}_1, \ldots, \mathbf{w}_m$ generano da soli lo spazio, e un ulteriore vettore indipendente non può esistere.

Se due basi hanno $m$ e $n$ elementi, applicando il teorema nei due sensi si ottiene $m \leq n$ e $n \leq m$. Il numero comune si chiama **dimensione**. Lo spazio $\mathbb{C}^n$ ha dimensione $n$, quello delle soluzioni della (1) ha dimensione 2, i polinomi di grado minore o uguale a $d$ formano uno spazio di dimensione $d + 1$.

```figura nome=dimensione
Le combinazioni lineari di uno, due e tre vettori indipendenti generano rispettivamente una retta, un piano e l’intero spazio tridimensionale.
```

Le funzioni definite su un intervallo formano uno spazio che contiene insiemi indipendenti con un numero illimitato di elementi, come le potenze $1, x, x^2, \ldots$, e nessuna base finita. Gli spazi di questo genere richiedono una nozione di convergenza, e saranno trattati nella lezione 6; per un registro di $n$ qubit la dimensione è $2^n$, sempre finita.

## Il cambiamento di base {#cambio}

Un vettore è indipendente dalla base scelta per descriverlo, mentre le sue coordinate ne dipendono. Siano $\mathbf{b}_1, \ldots, \mathbf{b}_n$ una base di $\mathbb{C}^n$ e $B$ la matrice che ha questi vettori per colonne. Se $\mathbf{c}$ è la lista delle coordinate di $\mathbf{v}$ nella nuova base, la (3) si legge

$$\mathbf{v} = B\mathbf{c}, \quad \mathbf{c} = B^{-1}\mathbf{v}.$$

La matrice $B$ è invertibile, perché ogni vettore ha coordinate e queste sono uniche. Passare da una descrizione all’altra equivale dunque a moltiplicare per una matrice o per la sua inversa. Nel piano, per esempio, il vettore $\mathbf{v} = (4, 5)$ ha coordinate 1 e 2 nella base formata da $(2, 1)$ e $(1, 2)$, come si controlla sommando il primo vettore e il doppio del secondo.

```figura nome=coordinate
Nel passaggio dalla base canonica alla base obliqua cambiano le coordinate del vettore. Le linee sottili individuano i punti in cui una delle coordinate è intera.
```

Per un qubit la base abituale è quella dei due stati $\ket{0}$ e $\ket{1}$ che la misura distingue. Un’altra è formata dagli stati

$$\ket{+} = \frac{\ket{0} + \ket{1}}{\sqrt{2}}, \quad \ket{-} = \frac{\ket{0} - \ket{1}}{\sqrt{2}},$$

e la matrice che ha per colonne le loro componenti è quella della porta H, uguale alla propria inversa. Lo stato con ampiezze $3/5$ e $4/5$ ha pertanto, nella nuova base, le coordinate

$$\frac{1}{\sqrt{2}}\left(\frac{3}{5} + \frac{4}{5}\right) = \frac{7}{5\sqrt{2}}, \quad \frac{1}{\sqrt{2}}\left(\frac{3}{5} - \frac{4}{5}\right) = -\frac{1}{5\sqrt{2}}.$$

La misura legge sempre nella base $\ket{0}$, $\ket{1}$. Applicando prima la porta H si leggono le coordinate nell’altra, con probabilità uguali ai quadrati dei moduli, cioè $49/50$ e $1/50$.

```esempio vista=amplitudes
// Legge le coordinate di uno stato in una base diversa da quella ordinaria.

// Il qubit parte dallo stato 0.
qubit q;
// Prepara lo stato con ampiezze 3/5 e 4/5.
ry(2 * arccos(3/5)) q;
// Porta le coordinate nella base degli stati + e − al posto di quelle ordinarie.
h q;
```
```uscita
0 49/50
1 1/50
```

Lo stato è quasi certo in una base e incerto nell’altra, dal che si deduce che la dispersione dei risultati non è una proprietà del solo vettore, e riguarda il rapporto fra il vettore e la base nella quale si esegue la misura.

## Criteri di scelta della base {#adatta}

Dalla scelta della base può dipendere la difficoltà di un calcolo. Un polinomio di secondo grado $q(x) = a_0 + a_1x + a_2x^2$ è descritto dai tre coefficienti, che sono le sue coordinate nella base $1, x, x^2$, ma è determinato altrettanto bene dai valori che assume in tre punti distinti $x_1$, $x_2$ e $x_3$. Per ciascun punto si costruisca infatti il polinomio che vale 1 in quel punto e 0 negli altri due; per il primo è

$$\ell_1(x) = \frac{(x - x_2)(x - x_3)}{(x_1 - x_2)(x_1 - x_3)},$$

e gli altri si ottengono scambiando gli indici. I tre polinomi sono indipendenti, perché calcolando una loro combinazione nulla in $x_1$ si trova che il primo coefficiente è zero, e così per gli altri; essendo tre in uno spazio di dimensione tre, formano una base. In essa le coordinate di $q$ sono i valori $q(x_1)$, $q(x_2)$ e $q(x_3)$.

```figura nome=punti
La parabola si ottiene sommando i tre polinomi della (8), ciascuno moltiplicato per il valore prescritto nel rispettivo punto di interpolazione.
```

Ciascuna descrizione è conveniente per operazioni diverse. Moltiplicare due polinomi dati mediante i coefficienti richiede tutti i prodotti fra un coefficiente del primo e uno del secondo, circa $d^2$ operazioni per polinomi di grado $d$, mentre, se sono dati i valori negli stessi punti, basta moltiplicare i valori corrispondenti. La lezione 4 mostrerà che, con una scelta opportuna dei punti, anche il passaggio da una base all’altra è rapido.

## Rappresentazione dei polinomi e codici di Reed–Solomon {#classico}

L’equivalenza fra coefficienti e valori ha due applicazioni che appartengono all’informatica classica. Nel 1960 Irving Reed e Gustave Solomon proposero di trasmettere un messaggio di $k$ simboli come i valori, in $n$ punti, del polinomio che ha quei simboli per coefficienti. Poiché $k$ valori qualsiasi determinano il polinomio, il messaggio si ricostruisce anche se ne vanno perduti $n - k$, proprietà sulla quale si fondano i codici che proteggono i dischi ottici e i codici a barre bidimensionali. Nel 1979 Adi Shamir usò la stessa proprietà per dividere un segreto fra $n$ persone in modo che $k$ di esse, comunque scelte, possano ricostruirlo e $k - 1$ non ne ricavino alcuna informazione. In entrambi i casi i numeri complessi sono sostituiti dai resti della divisione per un numero primo, che si possono sommare, moltiplicare e dividere con le stesse regole, e i teoremi di questa lezione restano validi senza modifiche.

La dimensione dello spazio degli stati consente di confrontare le risorse necessarie per descrivere sistemi classici e quantistici. Per specificare la distribuzione di $n$ bit probabilistici indipendenti bastano $n$ numeri, mentre per $n$ bit con correlazioni arbitrarie occorrono $2^n - 1$ parametri reali. Anche per i qubit la dimensione dello spazio cresce come $2^n$, con una differenza essenziale per il calcolo delle probabilità. Le probabilità classiche sono non negative, mentre le ampiezze complesse possono sommarsi fino ad annullarsi.

## Problema: Dipendenza lineare e scelta del campo {#tre_vettori}

Si dica se i vettori $(1, 1, 0)$, $(0, 1, 1)$ e $(1, 0, 1)$ formino una base dello spazio a tre dimensioni, e si trovino le coordinate di $(1, 0, 0)$. Si ripeta l’esame supponendo che le componenti siano bit e che la somma sia quella modulo 2, nella quale $1 + 1 = 0$.

```svolgimento
Una combinazione con coefficienti $a$, $b$ e $c$ ha componenti $a + c$, $a + b$ e $b + c$. Perché sia nulla deve essere $c = -a$, $b = -a$ e $b + c = -2a = 0$. Con i numeri reali o complessi ne segue $a = 0$, e quindi anche $b = c = 0$: i vettori sono indipendenti, ed essendo tre formano una base.

Le coordinate di $(1, 0, 0)$ soddisfano

$$a + c = 1, \quad a + b = 0, \quad b + c = 0.$$

Dalle ultime due si ha $a = c = -b$, e dalla prima $a = 1/2$. Le coordinate sono $1/2$, $-1/2$ e $1/2$.

Modulo 2 la condizione $-2a = 0$ è sempre soddisfatta, perché $2a = a + a = 0$. La combinazione con $a = b = c = 1$ è nulla, come si vede direttamente: in ogni posizione compaiono due 1, la cui somma è zero. I tre vettori sono dipendenti e generano uno spazio di dimensione 2, che contiene le quattro stringhe con un numero pari di 1. Il vettore $(1, 0, 0)$ ne resta escluso, e non ha coordinate.

L’indipendenza dipende quindi anche dall’insieme degli scalari, circostanza della quale si serve il controllo di parità dei codici correttori, trattati nel modulo 7, che si fonda su sottospazi di questo tipo.
```

## Problema: Una formula per i numeri di Fibonacci {#fibonacci}

Le successioni che soddisfano $s_{n+2} = s_{n+1} + s_n$ formano uno spazio vettoriale. Se ne determini la dimensione, si trovi una base composta di progressioni geometriche e se ne ricavi una formula per la successione $0, 1, 1, 2, 3, 5, 8, \ldots$

```svolgimento
La relazione è lineare e omogenea, sicché somme e multipli di successioni che la soddisfano la soddisfano a loro volta. Una successione è determinata dai primi due termini, che si possono assegnare liberamente. Le due successioni che cominciano con $1, 0$ e con $0, 1$ sono indipendenti e generano tutte le altre: la dimensione è 2.

Una progressione geometrica $s_n = r^n$, con $r$ diverso da zero, soddisfa la relazione se $r^{n+2} = r^{n+1} + r^n$, cioè se

$$r^2 = r + 1, \quad r = \frac{1 \pm \sqrt{5}}{2}.$$

Si indichino le due radici con $\varphi \approx 1{,}618$ e $\eta \approx -0{,}618$. Le successioni $\varphi^n$ ed $\eta^n$ sono indipendenti, perché i loro primi due termini sono $1, \varphi$ e $1, \eta$, e nessuna è multipla dell’altra; essendo due, formano una base.

La successione di Fibonacci si scrive dunque $s_n = a\varphi^n + b\eta^n$. Per $n = 0$ si ha $a + b = 0$, e per $n = 1$ si ha $a(\varphi - \eta) = 1$; poiché $\varphi - \eta = \sqrt{5}$,

$$s_n = \frac{\varphi^n - \eta^n}{\sqrt{5}}.$$

Per $n = 6$ si trova $(17{,}944 - 0{,}056)/2{,}236 = 8$, come deve essere. Il termine $\eta^n$ tende rapidamente a zero, e per $n$ grande $s_n$ è l’intero più vicino a $\varphi^n/\sqrt{5}$.

Nella base dei primi due termini la successione si calcola un passo alla volta; in quella delle progressioni geometriche ogni passo è la moltiplicazione di ciascuna coordinata per un numero fisso. Le due progressioni sono gli autovettori dell’operazione che fa avanzare la successione di un posto, nozione alla quale è dedicata la lezione 7.
```

## Problema: Condivisione di un segreto mediante interpolazione {#segreto}

Un segreto $s$, compreso fra 0 e 12, è il valore in $x = 0$ di un polinomio di secondo grado con coefficienti interi, e tutti i calcoli si eseguono prendendo il resto della divisione per 13. Tre persone possiedono le coppie $(1, 10)$, $(2, 6)$ e $(3, 6)$, composte da un punto e dal valore corrispondente. Si ricostruisca il segreto, e si dimostri che due sole persone non ne ricavano alcuna informazione.

```svolgimento
Nella base della (8) il polinomio è $q(x) = 10\,\ell_1(x) + 6\,\ell_2(x) + 6\,\ell_3(x)$. Servono i valori delle tre funzioni in $x = 0$, con $x_1 = 1$, $x_2 = 2$ e $x_3 = 3$:

$$\ell_1(0) = \frac{(-2)(-3)}{(-1)(-2)} = 3, \quad \ell_2(0) = \frac{(-1)(-3)}{(1)(-1)} = -3, \quad \ell_3(0) = \frac{(-1)(-2)}{(2)(1)} = 1.$$

Se ne ricava $s = 30 - 18 + 6 = 18$, il cui resto nella divisione per 13 è 5. Il polinomio usato per costruire l’esercizio è $5 + 3x + 2x^2$, e assume in effetti i valori 10, 19 e 32, con resti 10, 6 e 6.

Si supponga ora che siano note soltanto le prime due coppie. Tre valori in tre punti distinti sono le coordinate di un polinomio in una base, sicché per ciascuno dei tredici valori possibili di $s$ esiste uno e un solo polinomio di grado non superiore a 2 che assume il valore $s$ in 0, 10 in 1 e 6 in 2. Tutti i segreti sono dunque compatibili con i dati, ciascuno in un solo modo. Se i due coefficienti diversi dal termine noto sono stati scelti a caso con uguale probabilità, i tredici segreti restano equiprobabili come lo erano prima di conoscere le due coppie.

Il ragionamento richiede che si possa dividere per ogni resto diverso da zero, il che è vero perché 13 è un numero primo, come la lezione 11 dimostrerà.
```
