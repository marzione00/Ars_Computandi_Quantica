---
titolo: Stato e hamiltoniana
obiettivo: Ricavare dalle equazioni di Hamilton le traiettorie nel piano delle fasi e usare le parentesi di Poisson per individuare le grandezze che si conservano.
simbolo: moto
fonti: S.-D. Poisson, Mémoire sur la variation des constantes arbitraires dans les questions de mécanique, 1809 | W. R. Hamilton, On a General Method in Dynamics, 1834 | W. R. Hamilton, Second Essay on a General Method in Dynamics, 1835 | J. Liouville, Sur la théorie de la variation des constantes arbitraires, 1838 | P. A. M. Dirac, The Fundamental Equations of Quantum Mechanics, 1925 | L. Verlet, Computer “Experiments” on Classical Fluids, 1967 | E. Fredkin, T. Toffoli, Conservative Logic, 1982 | E. Hairer, C. Lubich, G. Wanner, Geometric Numerical Integration Illustrated by the Störmer–Verlet Method, 2003 | D. D. Nolte, The Tangled Tale of Phase Space, 2010 | Halliday, Resnick, Walker, §§8.3, 15.1–15.4 | Zee, §III.3
---
Per una particella che oscilla lungo una retta, i due passaggi per una stessa posizione intermedia nel corso di un periodo corrispondono a quantità di moto di segno opposto. Come si è visto nella lezione O.1, la posizione e la quantità di moto individuano insieme lo stato della particella. Nel *piano delle fasi* i due passaggi sono dunque rappresentati da punti distinti della stessa traiettoria.

Nei lavori del 1834 e del 1835 William Rowan Hamilton ricavò le equazioni del moto da un’unica funzione che, per la particella qui considerata, coincide con l’energia totale. La formulazione di Hamilton consente di confrontare il ruolo dell’energia nella dinamica classica con quello che essa assume nell’equazione di Schrödinger. Il confronto si estende alle leggi di conservazione grazie a un’operazione introdotta nel 1809 da Siméon-Denis Poisson nello studio delle perturbazioni planetarie e ripresa da Paul Dirac nel 1925.

## Equazioni di Hamilton e conservazione dell’energia {#energia}

Per una particella di massa $m$ che si muove lungo una retta, una forza continua che dipenda dalla sola posizione si può esprimere come l’opposto della derivata di una funzione $V(x)$, detta **energia potenziale**. Introducendo la quantità di moto $p = m\,dx/dt$, si può scrivere la legge di Newton come un sistema di due equazioni del primo ordine,

$$\frac{dx}{dt} = \frac{p}{m}, \quad \frac{dp}{dt} = -\frac{dV}{dx}.$$

I secondi membri si ricavano entrambi dall’energia totale, che in funzione delle due coordinate del piano delle fasi si scrive

$$H(x, p) = \frac{p^2}{2m} + V(x).$$

Derivando l’energia rispetto a $p$ si ottiene la velocità $p/m$, mentre la derivata rispetto a $x$ è $dV/dx$, l’opposto della forza. Le equazioni (1) assumono quindi la forma

$$\frac{dx}{dt} = \frac{\partial H}{\partial p}, \quad \frac{dp}{dt} = -\frac{\partial H}{\partial x},$$

dove $H$ prende il nome di **hamiltoniana**. Le equazioni (3), dette *equazioni di Hamilton*, valgono anche in coordinate generalizzate, purché a ciascuna coordinata si associ il suo momento coniugato. La forma di $H$ dipende allora dalle coordinate scelte e dalle interazioni presenti. In un campo magnetico, per esempio, il momento canonico può differire dal prodotto della massa per la velocità.

Se l’hamiltoniana $H$ non dipende esplicitamente dal tempo, per calcolarne la derivata lungo una traiettoria basta tener conto di come variano la posizione e la quantità di moto. Sostituendo le (3) si ottiene

$$\frac{dH}{dt} = \frac{\partial H}{\partial x}\frac{dx}{dt} + \frac{\partial H}{\partial p}\frac{dp}{dt} = \frac{\partial H}{\partial x}\frac{\partial H}{\partial p} - \frac{\partial H}{\partial p}\frac{\partial H}{\partial x} = 0.$$

Per il segno meno nella seconda delle (3), i due termini della derivata si elidono. L’energia della particella descritta dalla (2) rimane dunque costante e la traiettoria giace sulla curva di livello di $H$ passante per il punto iniziale. La proiezione della curva sull’asse delle posizioni delimita le regioni accessibili alla particella senza che occorra integrare le equazioni del moto.

## Traiettorie in un potenziale a due minimi {#piano}

Si consideri il potenziale

$$V(x) = \frac{x^4}{4} - \frac{x^2}{2},$$

in unità tali che la massa valga uno. I due minimi si trovano in $x = \pm 1$, dove $V = -1/4$, e sono separati da un massimo locale nell’origine, dove $V = 0$. Fissata l’energia $E$, dalla (2) si ricavano i due rami $p = \pm\sqrt{2(E - V(x))}$ della curva di livello, definiti nelle regioni in cui $V(x) \leq E$. Nei punti in cui $V(x) = E$ la velocità si annulla. Se in uno di questi punti la forza è diversa da zero, la particella inverte il moto.

Per $E$ compresa fra −1/4 e zero, estremi esclusi, le posizioni accessibili formano due intervalli disgiunti, a ciascuno dei quali corrisponde una curva chiusa nel piano delle fasi. La particella oscilla intorno a uno dei minimi e rimane nella buca di partenza. All’energia minima le due curve si riducono a due punti di equilibrio stabile.

Quando $E$ è positiva, la particella percorre un’unica orbita chiusa che attraversa entrambe le buche. Al valore di soglia $E = 0$ corrisponde la *separatrice*, una curva di livello che passa per l’equilibrio instabile nell’origine. Lungo la separatrice, vicino all’origine, il modulo della velocità è in prima approssimazione proporzionale alla distanza dall’equilibrio. Il tempo necessario a raggiungerlo diverge quindi come l’integrale del reciproco della distanza.

```figura nome=paesaggio
La sfera indica la posizione della particella sul grafico del potenziale. Nel piano delle fasi il cubo indica anche la quantità di moto, che cambia segno a ogni inversione. Le due orbite interne corrispondono alla stessa energia, mentre l’orbita esterna rappresenta un moto al di sopra della barriera.
```

Nella lezione M.7 si riprenderà il problema delle due buche in meccanica quantistica. Anche quando le energie in gioco sono inferiori all’altezza della barriera, uno stato inizialmente localizzato in una buca può evolvere fino a concentrarsi nell’altra per effetto tunnel. Questo fenomeno interviene nel funzionamento di dispositivi a punti quantici e di circuiti superconduttori.

## Rappresentazione complessa dell’oscillatore armonico {#oscillatore}

In prossimità di un minimo in cui la derivata seconda del potenziale è positiva, il primo termine variabile dello sviluppo di Taylor è quadratico nello spostamento dall’equilibrio. Scegliendo il minimo come origine delle posizioni e ponendo uguale a zero il potenziale in quel punto, si ottiene nell’approssimazione quadratica l’hamiltoniana di un **oscillatore armonico**,

$$H = \frac{p^2}{2m} + \frac{m\omega^2x^2}{2}.$$

A ogni energia positiva corrisponde un’ellisse nel piano delle fasi. Si possono scegliere le scale sugli assi in modo che le ellissi diventino circonferenze, assumendo come coordinate la parte reale e la parte immaginaria del numero complesso

$$a = \sqrt{\frac{m\omega}{2}}\,x + \frac{i}{\sqrt{2m\omega}}\,p.$$

Derivando la (7) rispetto al tempo e applicando le equazioni di Hamilton si ottiene un’equazione differenziale lineare per $a$. La sua soluzione descrive la rotazione nel piano complesso, mentre il confronto fra la (6) e la (7) lega il quadrato del raggio all’energia. Si trovano così le relazioni

$$\frac{da}{dt} = -i\omega a, \quad a(t) = a(0)\,e^{-i\omega t}, \quad H = \omega\,|a|^2.$$

Per qualunque ampiezza diversa da zero il punto rappresentativo ruota in senso orario con velocità angolare di modulo $\omega$. Le proiezioni di $a$ sui due assi danno, a meno dei fattori di scala della (7), la posizione e la quantità di moto. Il quadrato del raggio è proporzionale all’energia.

```figura nome=rotore
I raggi delle due circonferenze sono proporzionali alle ampiezze delle oscillazioni. Poiché i due oscillatori hanno la stessa pulsazione, i vettori descrivono angoli uguali in intervalli di tempo uguali.
```

Il fattore $e^{-i\omega t}$ della (8) descrive anche l’evoluzione della fase relativa fra due livelli consecutivi dell’oscillatore quantistico. La differenza fra le energie dei due livelli, divisa per la costante di Planck ridotta, è infatti la pulsazione dell’oscillatore. Nella lezione M.8 si costruirà a partire da $a$, con un opportuno cambiamento di scala, l’operatore di annichilazione che abbassa di un quanto l’energia di uno stato eccitato. Al modulo quadrato $|a|^2$ corrisponderà, nella stessa scala, il prodotto dell’operatore aggiunto per quello di annichilazione, detto *operatore numero*.

## Parentesi di Poisson e costanti del moto {#parentesi}

Se una grandezza $A(x, p)$ dipende dal tempo soltanto attraverso la posizione e la quantità di moto, la sua variazione lungo una traiettoria si calcola con la stessa regola usata nella (4). Per $A$ si ottiene

$$\frac{dA}{dt} = \frac{\partial A}{\partial x}\frac{\partial H}{\partial p} - \frac{\partial A}{\partial p}\frac{\partial H}{\partial x} = \{A, H\},$$

dove per due funzioni differenziabili sul piano delle fasi si è definita la **parentesi di Poisson**

$$\{A, B\} = \frac{\partial A}{\partial x}\frac{\partial B}{\partial p} - \frac{\partial A}{\partial p}\frac{\partial B}{\partial x}.$$

La parentesi è lineare in ciascuno dei due argomenti, cambia segno quando li si scambia e soddisfa la regola di derivazione del prodotto, $\{A, BC\} = \{A, B\}C + B\{A, C\}$. Applicando la (10) alle due coordinate del piano delle fasi si ottiene la relazione fondamentale

$$\{x, p\} = 1.$$

Scegliendo come $A$ la posizione o la quantità di moto si ritrovano nella (9) le due equazioni di Hamilton. Più in generale, una grandezza priva di dipendenza esplicita dal tempo si conserva lungo ogni traiettoria se la sua parentesi con $H$ è identicamente nulla.

In virtù dell’antisimmetria $\{A, H\} = -\{H, A\}$, se $A$ è costante lungo le traiettorie generate da $H$, anche $H$ rimane costante lungo le trasformazioni generate da $A$.

Si scelga come generatore $A$ la quantità di moto. Per la (11) la posizione varia di un tratto uguale all’incremento del parametro della trasformazione, mentre la quantità di moto rimane invariata. Si ottiene dunque una traslazione. L’equivalenza fra l’invarianza dell’hamiltoniana per traslazioni e la conservazione della quantità di moto è un caso del teorema di Emmy Noether del 1918.

Per applicare la (9) si possono spesso evitare le derivate esplicite. Dalla regola del prodotto e dalla (11) segue $\{x, p^2\} = 2p$ e, poiché la parentesi della posizione con una funzione della sola posizione si annulla, dalla (2) si ricava $\{x, H\} = p/m$.

In meccanica quantistica alla posizione e alla quantità di moto si associano operatori. Il loro commutatore $AB - BA$ è bilineare, antisimmetrico e soddisfa anch’esso la regola del prodotto. Dirac propose di associare al commutatore $i\hbar$ volte l’operatore corrispondente alla parentesi classica. Per le variabili canoniche la (11) dà così $xp - px = i\hbar$, da cui discende la relazione di indeterminazione. L’estensione di questa corrispondenza a funzioni arbitrarie delle due variabili incontra difficoltà dovute all’ordine dei fattori.

## Teorema di Liouville nel piano delle fasi {#area}

Quando i dati iniziali sono noti soltanto entro certi limiti, una regione del piano delle fasi rappresenta l’insieme degli stati compatibili con le misure. Per seguire l’evoluzione di questa regione si considera il campo di velocità che le equazioni di Hamilton assegnano ai suoi punti. In $(x, p)$ le componenti del campo sono $\partial H/\partial p$ e $-\partial H/\partial x$. La variazione relativa di un elemento di area per unità di tempo è data dalla divergenza del campo,

$$\frac{\partial}{\partial x}\frac{\partial H}{\partial p} - \frac{\partial}{\partial p}\frac{\partial H}{\partial x} = 0,$$

poiché le derivate seconde miste coincidono se sono continue. Integrando sull’intera regione si conclude che il moto ne conserva l’area anche quando ne modifica la forma.

```figura nome=area
Nel piano delle fasi di un pendolo l’ascissa è l’angolo e l’ordinata il momento coniugato. Le oscillazioni di ampiezza maggiore hanno periodo più lungo, per cui la regione inizialmente ellittica si allunga e si incurva. I valori riportati nella figura si ottengono calcolando l’area racchiusa dal contorno in istanti successivi.
```

Per un sistema con più gradi di libertà, lo stesso argomento dimostra la conservazione del volume nello spazio delle fasi, nota come *teorema di Liouville*. Secondo la ricostruzione di David Nolte, nel 1838 Joseph Liouville dimostrò una proprietà generale dei sistemi di equazioni differenziali da cui discende il teorema, senza discuterne le applicazioni alla meccanica.

Se due regioni inizialmente disgiunte avessero in seguito un punto in comune, risalendo da quel punto lungo le due traiettorie si otterrebbero due stati iniziali distinti, in contraddizione con l’unicità della soluzione a ritroso nel tempo. Per il teorema di Liouville ciascuna regione conserva inoltre il proprio volume. Come si vedrà per il moto libero in M.5, la deformazione di una regione a parità di area può accrescere l’incertezza sulla posizione.

Nei sistemi quantistici isolati l’evoluzione unitaria conserva i prodotti scalari e, con essi, la possibilità di distinguere gli stati mediante una misura.

## Area nel piano delle fasi e quantizzazione semiclassica {#passaggio}

In meccanica quantistica l’hamiltoniana genera ancora l’evoluzione temporale. La descrizione dello stato richiede però di abbandonare la rappresentazione mediante un punto del piano delle fasi, poiché il prodotto delle deviazioni standard della posizione e della quantità di moto è almeno pari alla metà di $\hbar$.

L’area conserva un ruolo nel conteggio dei livelli di energia. Per un sistema con un solo grado di libertà si consideri la regione di area $\mathcal{A}$ in cui l’energia è inferiore a un valore assegnato. Se la regione è limitata e contiene molte unità di area pari alla costante di Planck, l’approssimazione semiclassica stima in $\mathcal{A}/2\pi\hbar$ il numero dei livelli al di sotto di quell’energia. Il primo problema mette in relazione la variazione dell’area con il periodo del moto e ne deduce una stima della frequenza della radiazione emessa in una transizione fra livelli consecutivi.

## Reversibilità del calcolo e integrazione numerica del moto {#classico}

Dal solo risultato della porta logica AND è impossibile risalire agli ingressi quando l’uscita vale zero, perché tre coppie di bit danno questo esito. Se il dispositivo opera in modo reversibile, i tre casi devono restare distinguibili in altri gradi di libertà del dispositivo o dell’ambiente. La porta di Toffoli, per esempio, scrive il risultato della AND sul terzo bit, inizialmente a zero, e conserva i due ingressi. Il modulo 0 discute la dissipazione associata alla cancellazione dei dati ausiliari.

Nel 1982 Edward Fredkin e Tommaso Toffoli descrissero un modello di calcolo in cui sfere ideali, mediante urti elastici e riflessioni su pareti fisse, eseguono operazioni logiche reversibili. Invertendo le velocità di tutte le sfere in uscita si ripercorrono le traiettorie fino alla configurazione di ingresso. Nel modello gli urti devono avvenire in posizioni e istanti prestabiliti, condizione difficile da realizzare se le traiettorie iniziali sono imprecise. Il modulo 3 riprende la costruzione di circuiti reversibili per valutare funzioni classiche su registri quantistici.

La scelta delle proprietà del moto da conservare interviene anche nell’integrazione numerica delle equazioni di Hamilton. Ogni passo del calcolo sostituisce all’evoluzione esatta una trasformazione approssimata. Per un sistema con un solo grado di libertà, un metodo è **simplettico** se la trasformazione conserva l’area orientata nel piano delle fasi. Il secondo problema confronta il metodo di Eulero esplicito, che a ogni passo dilata le orbite dell’oscillatore armonico, con una variante simplettica per la quale, a passi sufficientemente piccoli, l’errore sull’energia rimane limitato.

Componendo in ordine opportuno due varianti del metodo di Eulero simplettico, ciascuna su mezzo passo, si ottiene il metodo di Størmer–Verlet. Carl Størmer lo impiegò nel 1907 per studiare il moto di particelle cariche nel campo magnetico terrestre e Loup Verlet nel 1967 per simulare un fluido. Nella simulazione di un sistema quantistico isolato, l’impiego di porte unitarie assicura che il circuito conservi i prodotti scalari, indipendentemente dalla precisione con cui approssima l’evoluzione desiderata.

## Problema: Periodo di un’orbita e quantizzazione dell’area {#periodo}

Per un moto periodico di energia $E$ si indichi con $\mathcal{A}(E)$ l’area racchiusa dall’orbita nel piano delle fasi. Si dimostri la relazione $T = d\mathcal{A}/dE$ e la si applichi all’oscillatore armonico e a una palla che rimbalza elasticamente sul pavimento. Assumendo che le sole aree ammesse siano i multipli $nh$ della costante di Planck, con $n$ intero, si ricavi la frequenza delle transizioni fra livelli consecutivi nel limite dei grandi numeri quantici.

```svolgimento
Su un’orbita della (2) le quantità di moto corrispondenti a una stessa posizione hanno uguale modulo e segno opposto. L’area fra i due rami si ottiene quindi integrando il doppio del valore positivo di $p$ fra i punti di inversione,

$$\mathcal{A}(E) = 2\int_{x_1}^{x_2} \sqrt{2m(E - V(x))}\,dx,$$

dove $x_1$ e $x_2$ delimitano l’intervallo percorso. Nel derivare rispetto a $E$, i contributi dovuti alla variazione degli estremi si annullano perché $p = 0$ in entrambi i punti di inversione regolari. Per un’orbita di periodo finito resta

$$\frac{d\mathcal{A}}{dE} = 2\int_{x_1}^{x_2} \frac{m}{p}\,dx = 2\int_{x_1}^{x_2} \frac{dx}{v} = T,$$

poiché $dx/v$ è il tempo necessario a percorrere il tratto $dx$ sul ramo di andata e il ritorno richiede lo stesso tempo.

Annullando a turno la quantità di moto e la posizione nella (6) si trovano i semiassi $\sqrt{2E/m\omega^2}$ e $\sqrt{2mE}$ dell’ellisse descritta dall’oscillatore armonico. Il loro prodotto, moltiplicato per π, dà l’area

$$\mathcal{A} = \pi\sqrt{\frac{2E}{m\omega^2}}\,\sqrt{2mE} = \frac{2\pi E}{\omega},$$

la cui derivata rispetto all’energia restituisce il periodo $2\pi/\omega$, indipendente dall’ampiezza.

Per la palla che rimbalza, scegliendo come origine delle altezze il pavimento, si ha $V = mgx$ con $x \geq 0$. Al punto di inversione superiore, di quota $\ell = E/mg$, la quantità di moto si annulla. All’urto con il pavimento cambia invece segno senza annullarsi. Anche in questo caso il contributo dell’estremo inferiore alla derivata è nullo, poiché la quota del pavimento è indipendente dall’energia. Si ricavano così

$$\mathcal{A} = 2\int_0^{\ell}\sqrt{2m(E - mgx)}\,dx = \frac{4\sqrt{2m}}{3mg}\,E^{3/2}, \quad T = \frac{2\sqrt{2mE}}{mg} = 2\sqrt{\frac{2\ell}{g}},$$

in accordo con il fatto che fra due urti successivi trascorre il doppio del tempo di caduta dall’altezza $\ell$.

Se fra due livelli consecutivi l’area aumenta di $h$ e il periodo varia poco nell’intervallo corrispondente, come avviene nei due esempi per $n$ grande, dalla (14) si ricava $\Delta E \approx h/(d\mathcal{A}/dE) = h/T$. La radiazione emessa nella transizione al livello inferiore ha quindi frequenza $\Delta E/h$, prossima alla frequenza $1/T$ del moto classico.

Per l’oscillatore la dipendenza dell’area dall’energia è lineare e la regola di quantizzazione di Bohr e Sommerfeld dà esattamente $E = n\hbar\omega$. Come si vedrà nella lezione M.8, i livelli quantistici sono tutti più alti di $\hbar\omega/2$, per cui la differenza di energia fra livelli consecutivi rimane la stessa.
```

## Problema: Energia dell’oscillatore nei metodi di Eulero esplicito e simplettico {#programmi}

Si scelgano le unità in modo che $m = \omega = 1$. Per un passo temporale $h$ il metodo di Eulero esplicito calcola $x' = x + hp$ e $p' = p - hx$ a partire dai dati iniziali del passo. Il metodo di Eulero simplettico calcola prima $p' = p - hx$ e poi $x' = x + hp'$. Si determini come varia l’energia dell’oscillatore nei due metodi dopo mille passi di ampiezza $h = 0{,}1$.

```svolgimento
Nelle unità scelte, il doppio dell’energia è la somma dei quadrati della posizione e della quantità di moto. Per il metodo esplicito si ottiene

$$x'^2 + p'^2 = (x + hp)^2 + (p - hx)^2 = (1 + h^2)(x^2 + p^2).$$

A ogni passo l’energia si moltiplica per $1 + h^2 = 1{,}01$ e dopo mille passi vale $1{,}01^{1000} \approx 21\,000$ volte quella iniziale. Lo stesso fattore $1 + h^2$ è il determinante della matrice che descrive un passo e misura perciò anche la dilatazione dell’area racchiusa dall’orbita. Per quanto piccolo si scelga $h$, se il passo rimane fisso e positivo la crescita è esponenziale nel numero di passi.

Nel metodo simplettico la posizione finale dipende dalla quantità di moto già aggiornata. Sostituendo la prima istruzione nella seconda si ottiene la trasformazione

$$\pmatrix{x' \\ p'} = \pmatrix{1 - h^2 & h \\ -h & 1}\pmatrix{x \\ p},$$

il cui determinante vale $(1 - h^2) + h^2 = 1$. La conservazione delle aree, da sola, non basta a stabilire come vari l’energia. Per stimarne l’errore si consideri la forma quadratica

$$Q(x, p) = x^2 + p^2 - hxp.$$

Sostituendo $p = p' + hx$ nella (19) si ricava $Q(x, p) = x^2 + p'^2 + hxp'$. D’altra parte, sostituendo $x' = x + hp'$ nella stessa forma quadratica calcolata alla fine del passo si trova $Q(x', p') = x^2 + p'^2 + hxp'$. Il metodo conserva dunque esattamente questa forma quadratica.

Dalla disuguaglianza $|xp| \leq (x^2 + p^2)/2$ segue che, per passi positivi minori di due, la somma $x^2 + p^2$ rimane compresa fra $Q/(1 + h/2)$ e $Q/(1 - h/2)$. Con il passo assegnato, l’energia si discosta dalla metà del valore invariante al massimo del 5,27%. In aritmetica esatta la stima vale per qualunque numero di passi. I due metodi richiedono lo stesso numero di operazioni e differiscono soltanto per il valore della quantità di moto usato per aggiornare la posizione.
```

## Problema: Parentesi di Poisson e precessione del momento angolare {#momento}

Per una particella nello spazio le componenti del momento angolare sono $L_x = yp_z - zp_y$, $L_y = zp_x - xp_z$ e $L_z = xp_y - yp_x$. Nella (10) si sommino i contributi delle tre coppie di variabili canoniche. Si calcoli $\{L_x, L_y\}$ e si determini l’evoluzione del momento angolare quando l’hamiltoniana è $H = \Omega L_z$, con coefficiente costante.

```svolgimento
Le uniche parentesi fondamentali non nulle sono $\{x, p_x\} = \{y, p_y\} = \{z, p_z\} = 1$ e quelle che si ottengono invertendo l’ordine degli argomenti, di valore $-1$. Per bilinearità si ha

$$\{L_x, L_y\} = \{yp_z, zp_x\} - \{yp_z, xp_z\} - \{zp_y, zp_x\} + \{zp_y, xp_z\}.$$

Il secondo e il terzo termine si annullano perché nessuno dei due contiene una coordinata e il suo momento coniugato. Nel primo termine intervengono $p_z$ e $z$, nell’ultimo $z$ e $p_z$. Dalla regola del prodotto segue

$$\{yp_z, zp_x\} = yp_x\{p_z, z\} = -yp_x, \quad \{zp_y, xp_z\} = xp_y\{z, p_z\} = xp_y.$$

Sommando i due contributi si ottiene $xp_y - yp_x = L_z$. Le permutazioni cicliche delle coordinate forniscono le altre due parentesi, sicché le tre componenti soddisfano le relazioni

$$\{L_x, L_y\} = L_z, \quad \{L_y, L_z\} = L_x, \quad \{L_z, L_x\} = L_y.$$

Per $H = \Omega L_z$, dalla (9) applicata a ciascuna componente e dalla bilinearità della parentesi con $H$ si ottiene

$$\frac{dL_x}{dt} = \Omega\{L_x, L_z\} = -\Omega L_y, \quad \frac{dL_y}{dt} = \Omega\{L_y, L_z\} = \Omega L_x, \quad \frac{dL_z}{dt} = 0.$$

La componente lungo il terzo asse rimane costante, mentre la proiezione del momento angolare sul piano perpendicolare ruota con velocità angolare $\Omega$. In questo moto di *precessione* il vettore conserva la propria lunghezza e, se la componente trasversale è diversa da zero, la sua punta descrive una circonferenza intorno all’asse $z$.

Nel calcolo delle equazioni del moto sono intervenute soltanto le tre parentesi fra le componenti del momento angolare. Le relazioni corrispondenti fra commutatori valgono anche per lo spin dell’elettrone, un momento angolare intrinseco che si distingue da quello orbitale. Nella lezione M.10 si vedrà come, in un campo magnetico uniforme e costante, la precessione dello spin si rappresenti mediante il moto del vettore di Bloch.
```
