---
titolo: Spazi vettoriali e basi
obiettivo: Dimostrare che tutte le basi di uno spazio vettoriale di dimensione finita hanno lo stesso numero di elementi e calcolare le coordinate di un vettore in basi diverse.
simbolo: vettori
fonti: H. Grassmann, Die lineale Ausdehnungslehre, 1844 | G. Peano, Calcolo geometrico secondo l’Ausdehnungslehre di H. Grassmann, 1888 | P. A. M. Dirac, A New Notation for Quantum Mechanics, 1939 | I. S. Reed, G. Solomon, Polynomial Codes over Certain Finite Fields, 1960 | A. Shamir, How to Share a Secret, 1979 | J.-L. Dorier, A General Outline of the Genesis of Vector Space Theory, 1995 | Lay, §§1.3, 1.7, 4.1, 4.3–4.7 | Zee, pp. 29–31 | Mermin, app. A
---
Le formule di Eulero permettono di scrivere un’oscillazione sinusoidale sia come combinazione di un seno e di un coseno sia come somma di due esponenziali complessi moltiplicati per opportuni coefficienti. Il passaggio da una rappresentazione all’altra è un esempio di cambiamento di base nello spazio delle soluzioni dell’equazione del moto.

La somma di due soluzioni e il prodotto di una soluzione per una costante sono ancora soluzioni sia per l’equazione delle piccole oscillazioni di una corda sia per l’equazione di Schrödinger a hamiltoniana fissata. In tutti questi casi le soluzioni formano uno spazio vettoriale. Nel 1844 Hermann Grassmann introdusse un calcolo con grandezze geometriche in dimensione arbitraria. Riprendendo quel lavoro, nel 1888 Giuseppe Peano formulò gli assiomi degli spazi vettoriali in una forma prossima a quella attuale.

## La sovrapposizione delle soluzioni di un’equazione lineare omogenea {#sovrapposizione}

Si consideri un oscillatore armonico di pulsazione $\omega$ positiva, la cui posizione rispetto al punto di equilibrio soddisfa l’equazione

$$\frac{d^2u}{dt^2} = -\omega^2 u.$$

Se $u$ e $w$ soddisfano la (1), anche $u + w$ è una soluzione, poiché la derivata seconda della somma è la somma delle derivate seconde. Analogamente, moltiplicando una soluzione per una costante si ottiene ancora una soluzione $cu$. La proprietà di sovrapposizione vale per tutte le equazioni **lineari e omogenee**, nelle quali si uguaglia a zero un’espressione lineare nella funzione incognita e nelle sue derivate.

Nel caso della (1), tutte le soluzioni si ottengono sommando opportuni multipli delle due funzioni $\cos\omega t$ e $\sin\omega t$. Per dimostrarlo si userà il fatto che la posizione e la velocità iniziali determinano univocamente il moto.

La presenza di un termine proporzionale a $u^2$ impedisce in generale di applicare lo stesso ragionamento, perché nello sviluppo di $(u + w)^2$ compare un termine misto assente in $u^2 + w^2$. Per molti sistemi meccanici l’equazione lineare si ottiene per approssimazione, limitandosi a piccoli spostamenti da una posizione di equilibrio stabile. Nell’equazione di Schrödinger, a parità di hamiltoniana, la linearità rispetto alla funzione d’onda appartiene alla formulazione stessa della legge di evoluzione.

## Operazioni e assiomi di uno spazio vettoriale {#definizione}

Uno **spazio vettoriale** è un insieme $V$ i cui elementi, detti **vettori**, si possono sommare fra loro e moltiplicare per numeri, detti **scalari**. I risultati di entrambe le operazioni appartengono ancora a $V$. L’addizione è associativa e commutativa, ha come elemento neutro il vettore nullo e ammette per ogni vettore un opposto. Per il prodotto di uno scalare per un vettore si richiedono le proprietà

$$c(\mathbf{u} + \mathbf{w}) = c\mathbf{u} + c\mathbf{w}, \quad (c + d)\mathbf{u} = c\mathbf{u} + d\mathbf{u}, \quad (cd)\mathbf{u} = c(d\mathbf{u}), \quad 1\mathbf{u} = \mathbf{u}.$$

Gli scalari si scelgono in un campo, cioè in un insieme numerico in cui, oltre alla somma, alla sottrazione e al prodotto, è definita la divisione per ogni elemento diverso da zero secondo le consuete regole algebriche. Salvo diversa indicazione, si userà il campo dei numeri complessi. Gli esempi seguenti differiscono per la natura dei vettori e per il modo in cui si eseguono le operazioni.

- Le colonne di $n$ numeri complessi formano lo spazio $\mathbb{C}^n$. La somma e la moltiplicazione per uno scalare si eseguono componente per componente.
- Per le funzioni a valori complessi definite su uno stesso insieme, le due operazioni si eseguono punto per punto. Una colonna di $n$ componenti si può interpretare come una funzione definita sugli interi da 1 a $n$.
- I polinomi di grado non superiore a un intero fissato, compreso il polinomio nullo, formano uno spazio perché nessuna delle due operazioni aumenta il grado oltre il limite assegnato.
- Le soluzioni di un’equazione lineare omogenea formano uno spazio per la proprietà di sovrapposizione.

Le distribuzioni di probabilità su $n$ esiti si rappresentano con colonne di $n$ numeri reali. Se si sommano due di queste colonne, le componenti della colonna risultante hanno somma 2 e viene meno la normalizzazione. Una media ponderata con pesi non negativi di somma 1 conserva invece sia la non negatività sia la normalizzazione.

Anche per gli stati quantistici occorre distinguere lo spazio vettoriale dall’insieme dei vettori normalizzati. La somma di due vettori di stato appartiene allo spazio e, se è diversa da zero, si può normalizzare moltiplicandola per un fattore che renda uguale a 1 la somma dei quadrati dei moduli delle ampiezze.

Il simbolo $\ket{\psi}$, introdotto da Paul Dirac nel 1939, designa un vettore. Nelle lezioni di Algebra si userà di norma il grassetto per i vettori e si ricorrerà alla notazione di Dirac soprattutto nello studio degli stati e dei prodotti scalari.

## Combinazioni lineari, indipendenza e basi {#indipendenza}

Scelti nello spazio i vettori $\mathbf{b}_1, \ldots, \mathbf{b}_m$ e assegnato a ciascuno un coefficiente scalare, si ottiene un’espressione della forma

$$c_1\mathbf{b}_1 + c_2\mathbf{b}_2 + \cdots + c_m\mathbf{b}_m$$

che si chiama **combinazione lineare** dei vettori assegnati. Si dice che quei vettori **generano** lo spazio se, al variare dei coefficienti, la (3) descrive ogni suo elemento. I vettori sono **linearmente indipendenti** se la (3) dà il vettore nullo soltanto quando tutti i coefficienti sono nulli. In caso contrario si può isolare un vettore con coefficiente diverso da zero ed esprimerlo come combinazione degli altri.

Una famiglia ordinata di vettori linearmente indipendenti che generano lo spazio si chiama **base**. La proprietà di generare lo spazio assicura che ogni vettore si possa scrivere nella forma (3), mentre dall’indipendenza segue l’unicità di tale scrittura. Sottraendo due rappresentazioni distinte si otterrebbe infatti il vettore nullo con almeno un coefficiente diverso da zero. I coefficienti della rappresentazione sono le **coordinate** del vettore nella base scelta.

Per l’oscillatore armonico, le soluzioni $\cos\omega t$ e $\sin\omega t$ sono indipendenti. Infatti, se $a\cos\omega t + b\sin\omega t$ si annulla a ogni istante, ponendo $t = 0$ si trova $a = 0$ e, dopo un quarto di periodo, per $t = \pi/2\omega$, si trova $b = 0$.

Per verificare che le due funzioni generino lo spazio, si consideri una soluzione con posizione iniziale $u(0)$ e velocità iniziale $u'(0)$. La combinazione di coseno e seno con coefficienti $a = u(0)$ e $b = u'(0)/\omega$ soddisfa le stesse condizioni iniziali e dunque, per il teorema di unicità, coincide con la soluzione assegnata. Poiché le formule di Eulero esprimono il seno e il coseno in funzione di $e^{i\omega t}$ ed $e^{-i\omega t}$ e viceversa, anche i due esponenziali formano una base dello spazio complesso delle soluzioni.

## Il teorema di sostituzione e la dimensione dello spazio {#dimensione}

Per l’oscillatore armonico sono bastate due funzioni sia nella rappresentazione trigonometrica sia in quella esponenziale. L’uguaglianza del numero di elementi delle due basi è un caso particolare di un risultato che si dimostra confrontando una famiglia indipendente con un qualunque sistema finito di generatori.

**Teorema.** Se $m$ vettori generano uno spazio, ogni famiglia di vettori linearmente indipendenti di quello spazio contiene al più $m$ elementi.

Siano $\mathbf{g}_1, \ldots, \mathbf{g}_m$ i generatori e $\mathbf{w}_1, \mathbf{w}_2, \ldots$ i vettori indipendenti. Poiché $\mathbf{w}_1$ è diverso da zero, nella sua espressione come combinazione dei generatori almeno un coefficiente è diverso da zero. Si riordinino i generatori in modo che tale coefficiente moltiplichi $\mathbf{g}_1$. Risolvendo l’uguaglianza rispetto al primo generatore, lo si esprime come combinazione di $\mathbf{w}_1$ e dei generatori rimasti. La famiglia

$$\mathbf{w}_1, \mathbf{g}_2, \ldots, \mathbf{g}_m$$

genera dunque lo stesso spazio. Si esprima ora $\mathbf{w}_2$ mediante la (4). Almeno uno dei coefficienti dei vettori $\mathbf{g}$ rimasti deve essere diverso da zero, altrimenti $\mathbf{w}_2$ sarebbe multiplo di $\mathbf{w}_1$. Si può quindi ripetere la sostituzione.

A ogni passo, se i coefficienti dei generatori originari ancora presenti fossero tutti nulli, il nuovo vettore dipenderebbe dai vettori $\mathbf{w}$ già introdotti. L’indipendenza garantisce dunque che si possa sostituire un altro dei generatori $\mathbf{g}$. Se si giunge a compiere $m$ sostituzioni, i vettori $\mathbf{w}_1, \ldots, \mathbf{w}_m$ generano da soli l’intero spazio. Un ulteriore vettore sarebbe una loro combinazione lineare e renderebbe la famiglia dipendente.

Se due basi hanno rispettivamente $m$ e $n$ elementi, il teorema applicato alla prima come famiglia indipendente e alla seconda come sistema di generatori dà $m \leq n$. Scambiando i ruoli delle basi si ottiene $n \leq m$. Il numero di elementi, comune a tutte le basi, si chiama **dimensione** dello spazio.

Le colonne con un solo 1 e zeri nelle altre posizioni costituiscono la base canonica di $\mathbb{C}^n$, che ha dunque dimensione $n$. Lo spazio delle soluzioni della (1) ha dimensione 2. Per i polinomi di grado al più $d$, le potenze consecutive della variabile a partire dalla costante 1 formano una base di $d + 1$ elementi.

```figura nome=dimensione
Il vettore in ambra è una combinazione dei vettori azzurri. Il secondo vettore, esterno alla retta generata dal primo, permette di raggiungere tutti i punti di un piano. Aggiungendo un terzo vettore esterno al piano si genera lo spazio tridimensionale.
```

Nello spazio delle funzioni definite su un intervallo di lunghezza positiva, le potenze $1, x, x^2, \ldots$ formano una famiglia indipendente, perché un polinomio nullo su tutto l’intervallo ha tutti i coefficienti nulli. Il teorema esclude quindi l’esistenza di una base finita. Per estendere il calcolo delle combinazioni lineari alle serie di funzioni occorre precisare in quale senso le somme parziali convergano, come si farà nella lezione A.6. Per un registro di $n$ qubit lo spazio degli stati ha invece dimensione finita, pari a $2^n$.

## Le coordinate di un vettore e il cambiamento di base {#cambio}

Si scelga una base $\mathbf{b}_1, \ldots, \mathbf{b}_n$ di $\mathbb{C}^n$ e si indichi con $B$ la matrice che ha per colonne le coordinate di questi vettori nella base canonica. Se $\mathbf{c}$ è la colonna delle coordinate di $\mathbf{v}$ nella base scelta, il prodotto della matrice per la colonna esegue la combinazione lineare (3). Le due trasformazioni di coordinate si scrivono quindi

$$\mathbf{v} = B\mathbf{c}, \quad \mathbf{c} = B^{-1}\mathbf{v}.$$

A ogni vettore corrisponde una sola colonna di coordinate, perciò la matrice $B$ è invertibile e la sua inversa trasforma le coordinate canoniche in quelle relative alla base scelta. Nel piano, per esempio, il vettore $\mathbf{v} = (4, 5)$ ha coordinate 1 e 2 nella base formata da $(2, 1)$ e $(1, 2)$, perché si ottiene sommando al primo vettore il doppio del secondo.

```figura nome=coordinate
Le linee sottili uniscono i punti che hanno una coordinata intera in comune. Nel passaggio dalla base canonica alla base obliqua cambiano le direzioni del reticolo, mentre il vettore in ambra conserva entrambi gli estremi.
```

Per un qubit, gli stati $\ket{0}$ e $\ket{1}$ costituiscono la base di calcolo. Un’altra base è formata dagli stati

$$\ket{+} = \frac{\ket{0} + \ket{1}}{\sqrt{2}}, \quad \ket{-} = \frac{\ket{0} - \ket{1}}{\sqrt{2}},$$

le cui coordinate nella base di calcolo sono le colonne della matrice di Hadamard. Poiché questa matrice coincide con la propria inversa, la si può usare in entrambi i versi del cambiamento di base. Per uno stato di ampiezze $3/5$ e $4/5$ nella base di calcolo si ottengono, nella base degli stati più e meno, le coordinate

$$\frac{1}{\sqrt{2}}\left(\frac{3}{5} + \frac{4}{5}\right) = \frac{7}{5\sqrt{2}}, \quad \frac{1}{\sqrt{2}}\left(\frac{3}{5} - \frac{4}{5}\right) = -\frac{1}{5\sqrt{2}}.$$

Nella (7) si è descritto lo stesso stato in due basi diverse. Nel circuito si tiene fissa la base $\ket{0}$, $\ket{1}$ e si applica la porta H allo stato preparato. Le ampiezze dello stato così ottenuto coincidono con le coordinate dello stato iniziale nella base degli stati più e meno. Misurare nella base di calcolo dopo la porta H equivale dunque a misurare lo stato preparato nella base degli stati più e meno. Le probabilità sono $49/50$ e $1/50$, i quadrati dei moduli dei coefficienti nella (7).

```esempio vista=amplitudes
// Il circuito calcola le probabilità di una misura nella base degli stati più e meno.

// Il qubit q si trova inizialmente nello stato zero.
qubit q;
// La rotazione prepara le ampiezze reali 3/5 e 4/5 nella base di calcolo.
ry(2 * arccos(3/5)) q;
// La porta H trasforma le ampiezze secondo la stessa matrice che interviene nel cambio di base.
h q;
```
```uscita
0 49/50
1 1/50
```

Dopo l’esecuzione, selezionando la vista Ampiezze si possono leggere entrambe le probabilità calcolate dal simulatore, mentre una singola misura restituisce un solo bit. Ripetendo la preparazione e la misura, la frequenza dello 0 tende al 98% se si applica H prima di misurare e al 36% se si misura direttamente lo stato preparato dalla rotazione.

## I valori di un polinomio come coordinate nella base di Lagrange {#adatta}

Per un polinomio di grado al più due, scritto nella forma $q(x) = a_0 + a_1x + a_2x^2$, i coefficienti sono le coordinate nella base $1, x, x^2$. Per costruire una base in cui le coordinate siano invece i valori assunti dal polinomio in tre punti distinti $x_1$, $x_2$ e $x_3$, si associa a ciascun punto un polinomio che vale 1 in quel punto e 0 negli altri due. Per il primo si ottiene

$$\ell_1(x) = \frac{(x - x_2)(x - x_3)}{(x_1 - x_2)(x_1 - x_3)},$$

dove i due fattori al numeratore assicurano gli zeri prescritti e il denominatore fissa il valore nel primo punto. Permutando gli indici si ottengono gli altri due polinomi. Per provare l’indipendenza si supponga che una combinazione dei tre sia identicamente nulla. Nel punto $x_1$ il valore della combinazione coincide con il primo coefficiente, che deve quindi essere nullo. Le valutazioni nei due punti rimanenti danno allo stesso modo l’annullamento degli altri coefficienti.

I tre polinomi sono dunque indipendenti e formano una base dello spazio di dimensione tre. La stessa valutazione, applicata allo sviluppo di $q$ nella **base di Lagrange**, mostra che le coordinate sono proprio $q(x_1)$, $q(x_2)$ e $q(x_3)$.

```figura nome=punti
Nei punti di ascissa 1, 2 e 3 sono prescritti i valori 2, 3 e 1,5. Ciascuna curva parziale passa per uno dei tre punti assegnati e si annulla alle altre due ascisse. La somma delle tre curve dà la parabola interpolante.
```

Per moltiplicare due polinomi a partire dai coefficienti, l’applicazione diretta della proprietà distributiva richiede circa $d^2$ prodotti se entrambi i polinomi hanno grado $d$. Se invece si conoscono i valori, basta moltiplicare fra loro quelli corrispondenti alla stessa ascissa. Occorre però disporre di un numero di punti distinti superiore al grado del prodotto, che può essere doppio rispetto a quello dei fattori. Per due polinomi di secondo grado servono quindi, in generale, cinque punti. La lezione A.4 mostra come la scelta delle radici dell’unità consenta di passare rapidamente dai coefficienti ai valori e viceversa.

## L’interpolazione nei codici di Reed–Solomon e nella condivisione di un segreto {#classico}

Nel 1960 Irving Reed e Gustave Solomon proposero di usare i simboli di un messaggio di lunghezza $k$ come coefficienti di un polinomio e di trasmetterne i valori in $n$ punti distinti. I simboli appartengono a un campo finito, per esempio quello dei resti modulo un numero primo, nel quale si possono eseguire le divisioni della (8). Poiché $k$ valori in punti distinti determinano il polinomio, si possono recuperare fino a $n - k$ simboli mancanti quando se ne conoscono le posizioni.

Nel 1979 Adi Shamir applicò l’interpolazione alla condivisione di un segreto fra $n$ persone. Si pone il segreto uguale al termine noto del polinomio e si scelgono ascisse distinte e diverse da zero. Ogni persona riceve una quota formata da una delle ascisse e dal valore del polinomio in quel punto. Per fissare a $k$ il numero minimo di quote necessarie alla ricostruzione si scelgono i $k - 1$ coefficienti delle potenze positive in modo indipendente e uniforme nel campo. L’ultimo problema illustra perché le quote di un numero di persone inferiore alla soglia lascino inalterate le probabilità assegnate inizialmente ai possibili segreti.

Anche per un registro di bit il numero delle coordinate dipende dallo spazio nel quale si rappresentano i dati. Per descrivere la distribuzione di $n$ bit indipendenti bastano $n$ probabilità, una per bit. Se invece $n$ bit possono avere correlazioni arbitrarie, per assegnare la probabilità di ogni stringa occorrono $2^n - 1$ parametri reali indipendenti, tenuto conto della normalizzazione. Nel registro quantistico lo spazio ha dimensione complessa $2^n$. In una nuova base le coordinate sono somme di ampiezze che, a seconda delle fasi, possono anche annullarsi.

## Problema: L’indipendenza lineare sui reali e sul campo di due elementi {#tre_vettori}

Si stabilisca se i vettori $(1, 1, 0)$, $(0, 1, 1)$ e $(1, 0, 1)$ formino una base dello spazio reale a tre dimensioni e se si possa rappresentare $(1, 0, 0)$ come loro combinazione lineare. Si ripeta il calcolo sul campo di due elementi, nel quale la somma si esegue modulo 2 e quindi $1 + 1 = 0$.

```svolgimento
La combinazione lineare dei tre vettori con coefficienti $a$, $b$ e $c$ ha componenti $a + c$, $a + b$ e $b + c$. Annullando le prime due si ottengono le relazioni $c = -a$ e $b = -a$, che riducono la terza condizione a $b + c = -2a = 0$. Nel campo reale segue $a = 0$, quindi anche $b = c = 0$. I tre vettori sono linearmente indipendenti e formano una base perché la dimensione dello spazio è tre.

Per determinare le coordinate di $(1, 0, 0)$ in questa base si risolve il sistema

$$a + c = 1, \quad a + b = 0, \quad b + c = 0.$$

Le ultime due equazioni danno $a = c = -b$ e dalla prima si ricava $a = 1/2$. Nell’ordine assegnato ai vettori, le coordinate sono dunque $1/2$, $-1/2$ e $1/2$.

Nel campo di due elementi la condizione $-2a = 0$ è soddisfatta per ogni valore del coefficiente, poiché $2a = a + a = 0$. In particolare, la scelta $a = b = c = 1$ dà il vettore nullo, dato che in ciascuna posizione si sommano due unità. I primi due vettori sono indipendenti e il terzo è la loro somma.

Il sottospazio generato ha dunque dimensione due e contiene quattro elementi. Ciascun generatore contiene due 1 e ogni somma di generatori ne contiene un numero pari, perché due 1 nella stessa posizione si cancellano. Si ottengono così tutte e sole le quattro stringhe di parità pari. Il vettore $(1, 0, 0)$ ha parità dispari e resta escluso dal sottospazio.

Lo stesso vincolo di parità si incontra nei codici correttori del modulo 7. Un errore che inverta un solo bit trasforma una stringa del sottospazio in una stringa esterna, riconoscibile dal valore della parità.
```

## Problema: Le progressioni geometriche e la successione di Fibonacci {#fibonacci}

Si determini la dimensione dello spazio delle successioni che soddisfano la relazione $s_{n+2} = s_{n+1} + s_n$ e se ne costruisca una base di progressioni geometriche. Si usi questa base per esprimere il termine generale della successione di Fibonacci $0, 1, 1, 2, 3, 5, 8, \ldots$.

```svolgimento
La linearità e l’omogeneità della relazione assicurano che le soluzioni formino uno spazio vettoriale. Ogni successione è determinata dai primi due termini, che si possono assegnare liberamente. Le due soluzioni che iniziano rispettivamente con $1, 0$ e $0, 1$ formano perciò una base. Per ottenere una qualunque soluzione basta infatti prendere come coefficienti della combinazione lineare i suoi primi due termini, che sono anche gli unici coefficienti possibili. Lo spazio ha dunque dimensione due.

Affinché la progressione geometrica $s_n = r^n$, con $r$ diverso da zero, soddisfi la relazione, deve valere $r^{n+2} = r^{n+1} + r^n$. Dividendo per la potenza di esponente minore si ottiene

$$r^2 = r + 1, \quad r = \frac{1 \pm \sqrt{5}}{2}.$$

Si indichino le due radici con $\varphi \approx 1{,}618$ e $\eta \approx -0{,}618$. Le progressioni $\varphi^n$ ed $\eta^n$ iniziano rispettivamente con $1, \varphi$ e $1, \eta$. Poiché hanno lo stesso primo termine e secondi termini diversi, nessuna delle due è multipla dell’altra. Sono quindi indipendenti e costituiscono una base.

Nella nuova base la successione di Fibonacci si scrive $s_n = a\varphi^n + b\eta^n$. Per $n = 0$ la condizione iniziale impone $a + b = 0$ e per $n = 1$, eliminato il secondo coefficiente, si ottiene $a(\varphi - \eta) = 1$. Tenuto conto che $\varphi - \eta = \sqrt{5}$, risulta

$$s_n = \frac{\varphi^n - \eta^n}{\sqrt{5}}.$$

Per $n = 6$, arrotondando i termini intermedi alla terza cifra decimale, si trova $(17{,}944 - 0{,}056)/2{,}236 = 8$. Poiché il valore assoluto della seconda radice è minore di 1, il termine $\eta^n$ tende a zero. Per $n$ abbastanza grande, $s_n$ è quindi l’intero più vicino a $\varphi^n/\sqrt{5}$.

Se si fa avanzare ciascuna progressione di un posto, si ottiene la stessa progressione moltiplicata per la sua ragione. Le due progressioni sono dunque autovettori dell’operazione che trasla una successione di un posto. Nella base che esse formano, la traslazione moltiplica separatamente le due coordinate per le rispettive ragioni, come si vedrà più in generale nella lezione A.7.
```

## Problema: Interpolazione e soglia di ricostruzione nello schema di Shamir {#segreto}

Il segreto $s$, compreso fra 0 e 12, è il valore in $x = 0$ di un polinomio di grado al più due. Si opera modulo 13. I due coefficienti delle potenze positive si estraggono a caso, ciascuno con distribuzione uniforme sui tredici resti, indipendentemente l’uno dall’altro e dal segreto. Tre persone ricevono rispettivamente le coppie $(1, 10)$, $(2, 6)$ e $(3, 6)$, ciascuna formata da un’ascissa e dal valore del polinomio. Si ricostruisca il segreto e si dimostri che conoscere due sole quote lascia invariata la distribuzione di probabilità del segreto.

```svolgimento
Nella base di Lagrange il polinomio si scrive $q(x) = 10\,\ell_1(x) + 6\,\ell_2(x) + 6\,\ell_3(x)$. Per valutarlo in $x = 0$ si sostituiscono nella (8) e nelle due formule analoghe le ascisse $x_1 = 1$, $x_2 = 2$ e $x_3 = 3$. Si ottiene

$$\ell_1(0) = \frac{(-2)(-3)}{(-1)(-2)} = 3, \quad \ell_2(0) = \frac{(-1)(-3)}{(1)(-1)} = -3, \quad \ell_3(0) = \frac{(-1)(-2)}{(2)(1)} = 1.$$

La combinazione dei tre valori dà $s = 30 - 18 + 6 = 18$, che modulo 13 vale 5. Per verificare il calcolo si consideri il polinomio $5 + 3x + 2x^2$. Nelle tre ascisse assegnate assume i valori interi 10, 19 e 32, i cui resti modulo 13 sono proprio 10, 6 e 6.

Si considerino ora soltanto le prime due quote. Fissato uno dei tredici possibili valori di $s$, esiste un unico polinomio di grado al più due che assume il valore $s$ nell’origine, 10 nel punto 1 e 6 nel punto 2. A ciascun possibile segreto corrisponde quindi una sola scelta dei due coefficienti casuali compatibile con le quote osservate.

Le coppie di coefficienti sono 169 ed equiprobabili. La probabilità di osservare le due quote assegnate è dunque 1/169 qualunque sia il segreto. Conoscere le quote lascia perciò invariate le probabilità iniziali dei possibili segreti, anche se queste erano diverse fra loro.

Lo stesso argomento vale per ogni coppia di quote, perché le due ascisse sono distinte e diverse da zero. Tutti i denominatori che compaiono nell’interpolazione sono quindi invertibili modulo 13, come segue dalla proprietà dei numeri primi esaminata nella lezione A.11.
```
