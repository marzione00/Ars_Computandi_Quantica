---
titolo: Gruppi e aritmetica modulare
obiettivo: Definire i gruppi a partire dall’aritmetica dei resti, dimostrare i teoremi di Lagrange e di Eulero e riconoscere la struttura comune agli algoritmi di Simon e di Shor.
simbolo: periodo
fonti: P. de Fermat, lettera a B. Frénicle de Bessy, 1640 | L. Euler, Theorematum quorundam ad numeros primos spectantium demonstratio, 1741 | L. Euler, Theoremata arithmetica nova methodo demonstrata, 1763 | J.-L. Lagrange, Réflexions sur la résolution algébrique des équations, 1770 | C. F. Gauss, Disquisitiones arithmeticae, 1801 | G. Lamé, Note sur la limite du nombre des divisions, 1844 | A. Cayley, On the Theory of Groups, 1854 | J. Håstad, On Using RSA with Low Exponent in a Public Key Network, 1985 | A. Yu. Kitaev, Quantum Measurements and the Abelian Stabilizer Problem, 1995 | M. Ettinger, P. Høyer, On Quantum Algorithms for Noncommutative Hidden Subgroups, 2000 | O. Regev, Quantum Computation and Lattice Problems, 2004 | J. J. O’Connor, E. F. Robertson, The Development of Group Theory, MacTutor | Zee, pp. 37–54, 64–66, 150–153 | Mermin, §§3.2–3.3, app. I, J
---
Nel 1640 Pierre de Fermat comunicò in una lettera, dichiarando di possederne la dimostrazione e omettendola, una proprietà delle potenze divise per un numero primo. Leonhard Euler ne presentò una prova nel 1736 e nel 1763 estese il risultato ai divisori composti. Carl Friedrich Gauss diede a questi studi una forma sistematica nelle *Disquisitiones arithmeticae* del 1801, dove introdusse il segno di congruenza che si usa ancora. Per oltre un secolo e mezzo l’argomento fu considerato privo di applicazioni; dal 1977 su di esso si fonda il cifrario RSA, e dal 1994 l’algoritmo quantistico che lo rende insicuro.

La definizione generale che comprende questi casi particolari si affermò lentamente. Joseph-Louis Lagrange studiò nel 1770 le permutazioni delle radici di un’equazione, Évariste Galois ne fece l’oggetto principale della propria teoria, e Arthur Cayley tentò nel 1854 una definizione astratta, che rimase a lungo ai margini della ricerca, mentre oggi un **gruppo** è una delle strutture più semplici dell’algebra. Questa lezione introduce la nozione attraverso i resti, e mostra che due algoritmi quantistici in apparenza diversi eseguono la medesima operazione su gruppi differenti.

## Congruenze e operazioni sulle classi di resto {#resti}

Due interi si dicono **congrui modulo** $N$ se le divisioni per l’intero positivo $N$ danno lo stesso resto. Sottraendo membro a membro le due uguaglianze che esprimono la divisione con resto si ricava la condizione equivalente

$$a \equiv b \pmod{N} \quad \text{se} \quad N \text{ divide } a - b.$$

Ogni classe di congruenza ha un unico rappresentante fra 0 e $N - 1$. Per sommare o moltiplicare due classi si opera su un rappresentante di ciascuna e si prende la classe del risultato. La definizione richiede che questa classe rimanga la stessa qualunque sia la scelta dei rappresentanti. Se $a \equiv a'$ e $b \equiv b'$, le differenze $(a + b) - (a' + b')$ e $ab - a'b' = a(b - b') + b'(a - a')$ sono entrambe multiple di $N$. Si può dunque sostituire ciascun intero con il proprio resto prima di eseguire le operazioni. L’insieme delle classi così munito di somma e prodotto si indica con $\mathbb{Z}_N$.

La cancellazione di un fattore comune richiede invece un’ipotesi ulteriore. Per esempio, dalla congruenza $3 \cdot 1 \equiv 3 \cdot 8 \pmod{21}$ non segue che 1 e 8 siano congrui modulo 21. Una classe $a$ ammette un inverso moltiplicativo se esiste $b$ tale che $ab \equiv 1$, ossia se per opportuni interi vale $ab + kN = 1$. Ogni divisore comune di $a$ e $N$ deve allora dividere anche 1.

La condizione $\gcd(a, N) = 1$ è anche sufficiente, poiché risalendo lungo le divisioni dell’algoritmo di Euclide si esprime il massimo comune divisore come combinazione lineare intera dei due numeri. Per $a = 5$ e $N = 21$, dalla divisione $21 = 4 \cdot 5 + 1$ si ricava $5 \cdot (-4) \equiv 1$. Il rappresentante dell’inverso compreso fra 0 e 20 è dunque 17.

Il numero delle divisioni richieste dall’algoritmo di Euclide è al più cinque volte il numero delle cifre decimali del minore dei due interi positivi, come dimostrò Gabriel Lamé nel 1844. Per due interi di 600 cifre occorrono quindi al più 3000 divisioni, il cui costo dipende a sua volta dalla lunghezza degli operandi.

## Gruppi, sottogruppi e ordine di un elemento {#gruppi}

Un **gruppo** è un insieme dotato di un’operazione associativa che a ogni coppia di elementi associa un elemento dello stesso insieme. Si richiede inoltre che esista un elemento neutro e che ciascun elemento ammetta un inverso. Se scambiando i due operandi il risultato rimane invariato, il gruppo si dice **commutativo** o *abeliano*.

Le classi di resto $\mathbb{Z}_N$ formano rispetto alla somma un gruppo di $N$ elementi. Per il prodotto si considerano soltanto le classi invertibili. Il gruppo che esse formano si indica con $\mathbb{Z}_N^*$ e il numero $\phi(N)$ dei suoi elementi definisce la funzione di Eulero.

Un altro esempio di gruppo commutativo è dato dalle stringhe di $n$ bit con l’operazione XOR. Ciascuno dei $2^n$ elementi coincide con il proprio inverso, perché lo XOR di una stringa con sé stessa dà la stringa nulla. Le matrici unitarie di ordine $N$ formano invece, rispetto al prodotto di matrici, un gruppo infinito che per $N > 1$ non è commutativo.

Un **sottogruppo** è un sottoinsieme che forma a sua volta un gruppo rispetto alla stessa operazione. In un gruppo finito, fra le potenze successive di un elemento $a$ ve ne sono necessariamente due uguali. Moltiplicando entrambi i membri dell’uguaglianza per l’inverso della potenza di esponente minore si trova che una potenza positiva di $a$ coincide con l’elemento neutro.

Se si indica con 1 l’elemento neutro, il minimo intero positivo $r$ tale che $a^r = 1$ si chiama **ordine** di $a$. Le potenze $1, a, \ldots, a^{r-1}$ sono distinte, poiché da un’uguaglianza fra due di esse si ricaverebbe un esponente positivo minore dell’ordine con la stessa proprietà. Riducendo gli esponenti modulo l’ordine si vede che il prodotto di due di queste potenze e l’inverso di ciascuna appartengono ancora all’insieme. Si ottiene così il sottogruppo generato dall’elemento dato, formato da $r$ elementi.

```figura nome=orbita
Sulla circonferenza sono evidenziate le dodici classi invertibili modulo 21. La moltiplicazione per 2 le ripartisce in due cicli di sei elementi, uno contenente 1 e l’altro contenente 5.
```

## Classi laterali e teorema di Lagrange {#lagrange}

**Teorema di Lagrange.** Il numero di elementi di un sottogruppo $H$ divide il numero di elementi del gruppo finito $G$.

Fissato un elemento $g$ del gruppo, la **classe laterale sinistra** $gH$ è l’insieme dei prodotti di $g$ per gli elementi di $H$. La moltiplicazione a sinistra stabilisce una corrispondenza biunivoca fra $H$ e questa classe. Ogni elemento della classe si ottiene infatti per definizione come uno di tali prodotti e la cancellazione del fattore comune mostra che da $gh = gh'$ segue $h = h'$.

Due classi laterali con un elemento in comune coincidono. Se $gh = g'h'$, allora $g = g'h'h^{-1}$, per cui ogni prodotto $gk$ con il secondo fattore nel sottogruppo appartiene a $g'H$. Scambiando i ruoli delle due classi si ottiene l’inclusione inversa. Poiché ogni elemento appartiene alla propria classe laterale, le classi distinte formano una partizione di $G$ in insiemi della stessa cardinalità. Si ha pertanto

$$|G| = |H| \cdot (\text{numero delle classi}).$$

Applicando il teorema al sottogruppo generato da un elemento si vede che il suo ordine divide $|G|$. La potenza di esponente $|G|$ coincide quindi con l’elemento neutro. Nel gruppo moltiplicativo $\mathbb{Z}_N^*$ questa conclusione prende il nome di *teorema di Eulero* e si scrive

$$a^{\phi(N)} \equiv 1 \pmod{N} \quad \text{per} \quad \gcd(a, N) = 1.$$

Se $N$ è primo, ogni classe non nulla è invertibile, quindi $\phi(N) = N - 1$ e si ritrova il piccolo teorema di Fermat. Modulo 21 le classi invertibili sono dodici. L’elemento 2 ha ordine sei, per cui il sottogruppo che genera ha due classi laterali, come nella figura.

Nell’esperimento, fissato il modulo, si osservi come varia la ripartizione in cicli al variare del fattore $a$. Per un fattore invertibile la lunghezza di ogni ciclo è l’ordine del fattore e il numero dei cicli è l’indice del sottogruppo, ossia il numero delle classi laterali. Per un fattore privo di inverso la moltiplicazione non è una permutazione delle classi invertibili.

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

## Caratteri di un gruppo abeliano finito {#caratteri}

Un **carattere** di un gruppo commutativo $G$, scritto in notazione additiva, è una funzione a valori complessi di modulo uno che trasforma la somma nel gruppo in un prodotto di numeri complessi. La relazione $\chi(x + y) = \chi(x)\chi(y)$ implica che il carattere vale uno sull’elemento neutro. Per il gruppo additivo delle classi di resto e per quello delle stringhe di bit con lo XOR i caratteri sono rispettivamente

$$\chi_k(x) = e^{2\pi ikx/N} \quad \text{su } \mathbb{Z}_N, \quad \chi_k(x) = (-1)^{k \cdot x} \quad \text{sulle stringhe di bit},$$

dove l’indice varia nel gruppo corrispondente. In entrambi i casi vi sono tanti caratteri quanti sono gli elementi del gruppo. La somma dei valori di un carattere su un sottogruppo $H$ soddisfa l’identità

$$\sum_{x \in H} \chi(x) = |H| \text{ se } \chi = 1 \text{ su } H, \quad 0 \text{ altrimenti}.$$

Se il carattere vale uno su tutto il sottogruppo, ciascun elemento contribuisce con un’unità alla somma. Se invece esiste $h$ in $H$ tale che $\chi(h) \neq 1$, la sostituzione di $x$ con $x + h$ permuta i termini della somma e al tempo stesso ne moltiplica il valore per $\chi(h)$. La somma deve quindi essere nulla. Per $H = G$, applicando questa identità al prodotto di un carattere per il coniugato di un altro, si ottiene l’ortogonalità dei caratteri distinti che sta alla base della trasformata di Fourier della lezione 4.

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
