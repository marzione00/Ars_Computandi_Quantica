---
titolo: Gruppi e aritmetica modulare
obiettivo: Definire i gruppi a partire dall’aritmetica dei resti, dimostrare i teoremi di Lagrange e di Eulero e riconoscere la struttura comune agli algoritmi di Simon e di Shor.
simbolo: periodo
fonti: P. de Fermat, lettera a B. Frénicle de Bessy, 1640 | L. Euler, Theorematum quorundam ad numeros primos spectantium demonstratio, 1741 | L. Euler, Theoremata arithmetica nova methodo demonstrata, 1763 | J.-L. Lagrange, Réflexions sur la résolution algébrique des équations, 1770 | C. F. Gauss, Disquisitiones arithmeticae, 1801 | G. Lamé, Note sur la limite du nombre des divisions, 1844 | A. Cayley, On the Theory of Groups, 1854 | J. Håstad, On Using RSA with Low Exponent in a Public Key Network, 1985 | A. Yu. Kitaev, Quantum Measurements and the Abelian Stabilizer Problem, 1995 | M. Ettinger, P. Høyer, On Quantum Algorithms for Noncommutative Hidden Subgroups, 2000 | O. Regev, Quantum Computation and Lattice Problems, 2004 | J. J. O’Connor, E. F. Robertson, The Development of Group Theory, MacTutor | Zee, pp. 37–54, 64–66, 150–153 | Mermin, §§3.2–3.3, app. I, J
---
Nel 1640 Pierre de Fermat comunicò in una lettera, dichiarando di possederne la dimostrazione e omettendola, una proprietà delle potenze divise per un numero primo. Leonhard Euler ne presentò una prova nel 1736 e nel 1763 estese il risultato ai divisori composti. Carl Friedrich Gauss diede a questi studi una forma sistematica nelle *Disquisitiones arithmeticae* del 1801, dove introdusse il segno di congruenza che si usa ancora. Per oltre un secolo e mezzo l’argomento fu considerato privo di applicazioni; dal 1977 su di esso si fonda il cifrario RSA, e dal 1994 l’algoritmo quantistico che lo rende insicuro.

La definizione generale che comprende questi casi particolari si affermò lentamente. Joseph-Louis Lagrange studiò nel 1770 le permutazioni delle radici di un’equazione, Évariste Galois ne fece l’oggetto principale della propria teoria, e Arthur Cayley tentò nel 1854 una definizione astratta, che rimase a lungo ai margini della ricerca, mentre oggi un **gruppo** è una delle strutture più semplici dell’algebra. Questa lezione introduce la nozione attraverso i resti, e mostra che due algoritmi quantistici in apparenza diversi eseguono la medesima operazione su gruppi differenti.

## I resti {#resti}

Due interi si dicono **congrui modulo** $N$ quando la loro differenza è un multiplo di $N$:

$$a \equiv b \pmod{N} \quad \text{se} \quad N \text{ divide } a - b.$$

Ogni intero è congruo a uno e un solo resto fra 0 e $N - 1$. Se $a \equiv a'$ e $b \equiv b'$, le differenze $(a + b) - (a' + b')$ e $ab - a'b' = a(b - b') + b'(a - a')$ sono multipli di $N$, e quindi somme e prodotti si calcolano direttamente sui resti. L’insieme dei resti con queste operazioni si indica con $\mathbb{Z}_N$.

La divisione è soggetta a una condizione, poiché dalla $3 \cdot 1 \equiv 3 \cdot 8 \pmod{21}$ non si può dedurre che 1 e 8 siano congrui. Un resto $a$ ha un inverso se esiste $b$ con $ab \equiv 1$, cioè se esistono interi tali che $ab + kN = 1$. Un divisore comune di $a$ e $N$ dividerebbe 1, sicché la condizione $\gcd(a, N) = 1$ è necessaria. È anche sufficiente, perché l’algoritmo di Euclide, percorso a ritroso, scrive il massimo comune divisore come combinazione dei due numeri. Per $a = 5$ e $N = 21$ si ha $21 = 4 \cdot 5 + 1$, dunque $5 \cdot (-4) \equiv 1$, e l’inverso di 5 è 17.

Gabriel Lamé dimostrò nel 1844 che il numero delle divisioni è al più cinque volte quello delle cifre decimali del numero minore. Per interi di 600 cifre ne bastano 3000, e il calcolo dell’inverso è immediato.

## I gruppi {#gruppi}

Un gruppo è un insieme con un’operazione che soddisfa quattro condizioni: il risultato appartiene all’insieme, l’operazione è associativa, esiste un elemento neutro, ogni elemento ha un inverso. Se inoltre l’ordine dei fattori è indifferente il gruppo si dice **commutativo**. Fra gli esempi già incontrati vi sono i resti $\mathbb{Z}_N$ con la somma, che formano un gruppo di $N$ elementi. I resti invertibili con il prodotto ne formano un altro, indicato con $\mathbb{Z}_N^*$, e il numero $\phi(N)$ dei suoi elementi si chiama funzione di Eulero. Le stringhe di $n$ bit con lo XOR sono un gruppo di $2^n$ elementi, nel quale ciascuno è l’inverso di sé stesso. Le matrici unitarie di ordine $N$ sono un gruppo infinito, e per $N > 1$ non commutativo.

Un **sottogruppo** è una parte del gruppo che forma a sua volta un gruppo con la stessa operazione. In un gruppo finito le potenze di un elemento $a$ si ripetono, e poiché si può dividere per $a$ la prima ripetizione è l’elemento neutro. Se $r$ è il più piccolo esponente positivo con $a^r = 1$, detto **ordine** di $a$, le potenze $1, a, \ldots, a^{r-1}$ sono distinte e costituiscono un sottogruppo di $r$ elementi.

```figura nome=orbita
Sulla circonferenza dei resti modulo 21, le potenze di 2 formano un sottogruppo e i loro multipli per 5 occupano le posizioni rimanenti fra i resti invertibili.
```

## Il teorema di Lagrange {#lagrange}

**Teorema.** Il numero degli elementi di un sottogruppo $H$ divide quello degli elementi del gruppo finito $G$.

Per ogni $g$ si consideri la **classe laterale** $gH$, formata dai prodotti di $g$ per gli elementi di $H$. Essa ha tanti elementi quanti $H$, perché da $gh = gh'$ segue $h = h'$. Due classi che abbiano un elemento in comune coincidono: se $gh = g'h'$ allora $g = g'h'h^{-1}$, e ogni prodotto $gk$ appartiene a $g'H$. Le classi dividono dunque $G$ in parti disgiunte e della stessa grandezza, e

$$|G| = |H| \cdot (\text{numero delle classi}).$$

Applicato al sottogruppo delle potenze, il teorema dice che l’ordine di un elemento divide $|G|$. Elevando all’esponente $|G|$ si ottiene quindi sempre l’elemento neutro, e nel gruppo $\mathbb{Z}_N^*$ questo è il teorema di Eulero:

$$a^{\phi(N)} \equiv 1 \pmod{N} \quad \text{per} \quad \gcd(a, N) = 1.$$

Per $N$ primo $\phi(N) = N - 1$, e si ritrova l’enunciato di Fermat. Modulo 21 i resti invertibili sono 12, e gli ordini possibili sono i divisori di 12. Quello di 2 è 6, e le classi laterali sono due.

L’esperimento consente di cambiare i due numeri. Ogni resto invertibile è unito da una corda al proprio prodotto per $a$, e le classi laterali appaiono come poligoni percorsi separatamente.

```esperimento nome=congruenze
```

## Il teorema cinese dei resti {#cinese}

Si supponga $N = pq$, con $p$ e $q$ privi di divisori comuni. A ogni resto modulo $N$ si associ la coppia dei suoi resti modulo $p$ e modulo $q$. Se due numeri danno la stessa coppia, la loro differenza è un multiplo di $p$ e di $q$, e quindi di $N$: a resti diversi corrispondono coppie diverse. Le coppie sono $pq$, tante quanti i resti, e la corrispondenza è completa. Essa conserva somme e prodotti, sicché

$$\mathbb{Z}_{pq} \cong \mathbb{Z}_p \times \mathbb{Z}_q, \quad \phi(pq) = \phi(p)\,\phi(q).$$

Il nome ricorda un problema del matematico cinese Sun Zi, che chiedeva un numero conoscendone i resti per 3, per 5 e per 7. La conseguenza più importante per la fattorizzazione riguarda le radici quadrate. Modulo un primo dispari l’equazione $x^2 \equiv 1$ ha due soluzioni, 1 e $-1$, perché $p$ deve dividere uno dei fattori del prodotto $(x - 1)(x + 1)$. Modulo $pq$ le soluzioni sono quattro, una per ogni scelta di segno nelle due componenti.

```figura nome=quadro
La disposizione dei 21 resti secondo i rispettivi residui modulo 3 e modulo 7 evidenzia in ambra le quattro radici quadrate di 1.
```

Dalle due radici in cui i segni sono diversi, 8 e 13 nel caso di 21, si ricavano i fattori: $8 - 1$ è un multiplo di 7 e $8 + 1$ di 3, e due massimi comuni divisori li estraggono. L’algoritmo di Shor produce una di queste radici come $a^{r/2}$, dopo avere trovato l’ordine $r$. Il terzo esercizio dimostra che la scelta casuale di $a$ riesce almeno una volta su due.

## I caratteri {#caratteri}

Per trovare un sottogruppo con un calcolatore quantistico occorre la nozione di **carattere**, che per un gruppo commutativo $G$ è una funzione a valori sulla circonferenza unitaria la quale trasforma l’operazione in un prodotto, $\chi(x + y) = \chi(x)\chi(y)$. Per i due gruppi principali i caratteri sono

$$\chi_k(x) = e^{2\pi ikx/N} \quad \text{su } \mathbb{Z}_N, \quad \chi_k(x) = (-1)^{k \cdot x} \quad \text{sulle stringhe di bit},$$

e sono tanti quanti gli elementi. La proprietà dalla quale si ricavano i risultati successivi è la seguente: per ogni sottogruppo $H$

$$\sum_{x \in H} \chi(x) = |H| \text{ se } \chi = 1 \text{ su } H, \quad 0 \text{ altrimenti}.$$

Se infatti esiste $h$ in $H$ con $\chi(h) \neq 1$, sostituendo $x$ con $x + h$ la somma percorre gli stessi termini in altro ordine e risulta moltiplicata per $\chi(h)$, il che è possibile soltanto se è nulla. Con $H = G$ si ottiene l’ortogonalità dei caratteri, sulla quale si fonda la trasformata di Fourier della lezione 4.

Si prepari ora uno stato che sia la sovrapposizione degli elementi di una classe laterale $c + H$. L’ampiezza del carattere $\chi$ nella trasformata è

$$\frac{1}{\sqrt{|G|\,|H|}} \sum_{x \in H} \chi(c + x) = \frac{\chi(c)}{\sqrt{|G|\,|H|}} \sum_{x \in H} \chi(x).$$

La classe compare soltanto nella fase $\chi(c)$, e scompare dalle probabilità. Si osservano perciò con uguale frequenza i caratteri che valgono 1 su $H$, e nessun altro, sicché alcune letture bastano a individuare $H$.

```figura nome=duale
Nel gruppo dei resti modulo 8, il blu contraddistingue gli elementi della sovrapposizione iniziale e l’ambra le probabilità dopo la trasformata di Fourier.
```

```esempio vista=amplitudes
// Applica la trasformata di Fourier alla classe laterale formata da 1 e 5, nel gruppo dei resti modulo 8.

// La cifra di sinistra, che vale 4.
qubit a;
// La cifra centrale, che vale 2.
qubit b;
// La cifra di destra, che vale 1.
qubit c;
// Assegna alla cifra di destra il valore 1.
x c;
// Sovrappone i due valori della cifra di sinistra: lo stato contiene 001 e 101.
h a;
// Comincia la trasformata dalla cifra di sinistra.
h a;
// Aggiunge un quarto di giro quando valgono 1 le prime due cifre.
cp(pi / 2) b, a;
// Aggiunge un ottavo di giro quando valgono 1 la prima e la terza.
cp(pi / 4) c, a;
// Prosegue con la cifra centrale.
h b;
// Aggiunge un quarto di giro quando valgono 1 le ultime due.
cp(pi / 2) c, b;
// Termina con la cifra di destra.
h c;
// Riporta le cifre nell’ordine consueto: gli esiti sono i numeri pari.
swap a, c;
```
```uscita
000 1/4
010 1/4
100 1/4
110 1/4
```

Gli esiti sono i numeri $k$ per i quali $e^{2\pi i \cdot 4k/8} = 1$, e identificano il sottogruppo $\{0, 4\}$. Partendo da 2 e 6 si otterrebbero le medesime frequenze.

## Costo delle operazioni nei gruppi finiti {#classico}

Nei gruppi dell’aritmetica un calcolatore ordinario esegue rapidamente prodotti, inversi e potenze. Per trovare l’ordine di un elemento non si conosce invece un metodo classico efficiente, sebbene il teorema di Lagrange ne limiti i valori: per usarlo occorrerebbe $\phi(N)$, e chi conosce $\phi(pq) = pq - p - q + 1$ ricava subito somma e prodotto dei due primi, e con essi i fattori.

Il procedimento quantistico è lo stesso per ogni gruppo commutativo. Una funzione che assuma un valore diverso su ciascuna classe laterale di un sottogruppo ignoto prepara lo stato, la trasformata di Fourier elimina la dipendenza dalla classe, e le letture danno i caratteri. Con le stringhe di bit si ottiene l’algoritmo di Simon, con gli interi quello di Shor. Alexei Kitaev ne diede nel 1995 una formulazione che comprende tutti i gruppi commutativi.

Per i gruppi non commutativi i caratteri sono troppo pochi, e li sostituiscono matrici unitarie di vario ordine. La trasformata di Fourier corrispondente si sa spesso realizzare, e la difficoltà si sposta sull’interpretazione delle letture. Due casi hanno interesse pratico: il gruppo delle permutazioni, dal quale si otterrebbe un algoritmo per stabilire se due reti siano uguali a meno dei nomi dei nodi, e quello delle simmetrie di un poligono, che Oded Regev ha collegato ai vettori corti dei reticoli. In nessuno dei due è noto un metodo efficiente, e sull’assenza di un metodo per il secondo si fonda in parte la fiducia nei cifrari del modulo 8.

## Problema: La chiave di un cifrario {#chiave}

Nel cifrario RSA si scelga $p = 11$, $q = 17$, con esponente pubblico $e = 7$. Si trovi con l’algoritmo di Euclide l’esponente $d$ che decifra, e si dimostri che la decifrazione riesce anche per i messaggi divisibili per $p$ o per $q$.

```svolgimento
Il gruppo $\mathbb{Z}_{187}^*$ ha $10 \cdot 16 = 160$ elementi, e serve l’inverso di 7 modulo 160. Le divisioni successive sono

$$160 = 22 \cdot 7 + 6, \quad 7 = 1 \cdot 6 + 1.$$

A ritroso, $1 = 7 - 6 = 7 - (160 - 22 \cdot 7) = 23 \cdot 7 - 160$. Dunque $d = 23$, e infatti $7 \cdot 23 = 161$.

Se $m$ è invertibile, il teorema di Eulero dà $m^{161} = m \cdot m^{160} \equiv m$. Se $m$ è divisibile per 11 il teorema non si applica, e si ragiona sulle due componenti. Modulo 11 sia $m$ sia $m^{161}$ sono nulli. Modulo 17, se $m$ non è divisibile per 17, il teorema di Fermat dà $m^{16} \equiv 1$, e poiché 160 è un multiplo di 16 risulta $m^{161} \equiv m$. I due numeri hanno gli stessi resti per 11 e per 17, e per il teorema cinese sono congrui modulo 187.

Il ragionamento si estende a ogni prodotto di primi distinti. Se un primo comparisse al quadrato la decifrazione fallirebbe per alcuni messaggi: con $N = 9$ il messaggio 3 ha tutte le potenze successive uguali a zero, e nessun esponente lo restituisce.
```

## Problema: Un messaggio a tre destinatari {#destinatari}

Lo stesso messaggio $m$ viene inviato a tre persone, che usano tutte l’esponente $e = 3$ con i moduli 55, 391 e 1189. Chi intercetta legge i cifrati 23, 164 e 539. Si trovi $m$ senza scomporre alcun modulo.

```svolgimento
I tre moduli sono a due a due privi di divisori comuni, come si verifica con l’algoritmo di Euclide. Il numero $m^3$ ha resto 23, 164 e 539 rispetto ad essi, e per il teorema cinese è determinato modulo il loro prodotto, 25 569 445. Il messaggio è minore del modulo più piccolo, 55, e perciò $m^3$ è minore di $55^3 = 166\,375$, molto al di sotto del prodotto. Il numero cercato è quindi esattamente $m^3$, e basta estrarne la radice cubica ordinaria.

Per trovarlo si combinano due congruenze alla volta. I numeri con resto 23 modulo 55 sono $23 + 55t$, e si richiede $23 + 55t \equiv 164 \pmod{391}$, cioè $55t \equiv 141$. L’inverso di 55 modulo 391 è 64, giacché $55 \cdot 64 = 3520 = 9 \cdot 391 + 1$, e quindi $t \equiv 141 \cdot 64 = 9024 \equiv 31$. Il numero è $23 + 55 \cdot 31 = 1728$, a meno di multipli di $55 \cdot 391 = 21\,505$. Diviso per 1189 il numero 1728 dà resto 539, come richiesto. Ne segue

$$m^3 = 1728, \quad m = 12.$$

L’attacco era già noto quando Johan Håstad, nel 1985, ne dimostrò una forma generale, valida anche se a ogni messaggio si aggiunge un dato noto, come l’ora dell’invio. Esso lascia intatta la difficoltà di scomporre i moduli e colpisce l’impiego del cifrario, e per questo motivo ai messaggi si aggiungono sempre cifre casuali prima di elevarli a potenza.
```

## Problema: Una scelta favorevole su due {#favorevole}

Sia $N = pq$ il prodotto di due primi dispari distinti, e si scelga a caso $a$ in $\mathbb{Z}_N^*$. Si dimostri che con probabilità almeno 1/2 l’ordine $r$ è pari e $a^{r/2}$ è diverso da $-1$ modulo $N$. Si usi il fatto, dimostrato da Gauss, che per $p$ primo $\mathbb{Z}_p^*$ è formato dalle potenze di un solo elemento.

```svolgimento
Per il teorema cinese scegliere $a$ equivale a scegliere a caso e indipendentemente i suoi resti $a_p$ e $a_q$. Siano $r_p$ e $r_q$ i loro ordini. La potenza $a^x$ vale 1 quando $x$ è un multiplo di entrambi, e quindi $r$ è il loro minimo comune multiplo. Si indichino con $2^\alpha$ e $2^\beta$ le massime potenze di 2 che dividono $r_p$ e $r_q$.

Se $\alpha < \beta$, l’ordine $r$ è pari, e $r/2$ è un multiplo di $r_p$ ma non di $r_q$. Allora $a^{r/2}$ vale 1 modulo $p$; modulo $q$ è una radice quadrata di 1 diversa da 1, dunque $-1$. La scelta è favorevole, e lo stesso accade se $\alpha > \beta$. Se invece $\alpha = \beta$ la scelta è sfavorevole: quando i due esponenti sono nulli $r$ è dispari, quando sono positivi $r/2$ non è un multiplo né di $r_p$ né di $r_q$, e $a^{r/2}$ vale $-1$ in entrambe le componenti.

Rimane da stimare la probabilità che $\alpha = \beta$. A questo scopo sia $g$ un elemento le cui potenze danno tutto $\mathbb{Z}_p^*$, e sia $2^s$ la massima potenza di 2 che divide $p - 1$. L’elemento $g^x$ ha $\alpha = s$ se e soltanto se $x$ è dispari, il che avviene per metà degli esponenti. Il valore $\alpha = s$ ha dunque probabilità 1/2, e tutti gli altri insieme hanno la probabilità restante. Nessun valore di $\alpha$ ha probabilità superiore a 1/2, e qualunque sia $\beta$

$$P(\alpha = \beta) \leq \frac{1}{2}.$$

Il limite viene raggiunto modulo 21, dove le scelte favorevoli sono 6 su 12, mentre modulo 15 sono 6 su 8.
```
