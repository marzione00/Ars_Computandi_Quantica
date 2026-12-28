---
titolo: Stato e hamiltoniana
obiettivo: Ricavare dalle equazioni di Hamilton il moto nel piano delle fasi e individuare il ruolo delle parentesi di Poisson nella formulazione della dinamica.
simbolo: moto
fonti: S.-D. Poisson, Mémoire sur la variation des constantes arbitraires dans les questions de mécanique, 1809 | W. R. Hamilton, On a General Method in Dynamics, 1834 | W. R. Hamilton, Second Essay on a General Method in Dynamics, 1835 | J. Liouville, Sur la théorie de la variation des constantes arbitraires, 1838 | P. A. M. Dirac, The Fundamental Equations of Quantum Mechanics, 1925 | L. Verlet, Computer “Experiments” on Classical Fluids, 1967 | E. Fredkin, T. Toffoli, Conservative Logic, 1982 | E. Hairer, C. Lubich, G. Wanner, Geometric Numerical Integration Illustrated by the Störmer–Verlet Method, 2003 | D. D. Nolte, The Tangled Tale of Phase Space, 2010 | Halliday, Resnick, Walker, §§8.3, 15.1–15.4 | Zee, §III.3
---
Fra il 1834 e il 1835 William Rowan Hamilton mostrò come ricavare da un’unica funzione le equazioni del moto per la posizione e la quantità di moto, le due variabili che nella prima lezione storica definiscono lo stato di una particella. La formulazione hamiltoniana della meccanica classica permette di riconoscere l’origine di due elementi della teoria quantistica. Nell’equazione di Schrödinger alla funzione di Hamilton corrisponde l’operatore che governa l’evoluzione dello stato. Nella regola di quantizzazione proposta nel 1925 da Paul Dirac compare inoltre la parentesi introdotta nel 1809 da Siméon-Denis Poisson nello studio delle orbite planetarie.

L’esposizione si limita per lo più a una sola coordinata, caso nel quale lo stato è un punto del piano, il moto è una curva, e tutte le proprietà che interessano si possono disegnare.

## Dall’energia al moto {#energia}

Una particella di massa $m$ si muove lungo una retta sotto l’azione di una forza che dipende dalla sola posizione. Una forza di questo tipo si può sempre scrivere come l’opposto della derivata di una funzione $V(x)$, l’**energia potenziale**. Posto $p = m\,dx/dt$, la legge di Newton equivale alle due equazioni del primo ordine

$$\frac{dx}{dt} = \frac{p}{m}, \quad \frac{dp}{dt} = -\frac{dV}{dx}.$$

Si consideri ora l’energia totale, espressa mediante la posizione e la quantità di moto,

$$H(x, p) = \frac{p^2}{2m} + V(x).$$

La sua derivata rispetto a $p$ è $p/m$, e quella rispetto a $x$ è $dV/dx$. La (1) si riscrive perciò nella forma

$$\frac{dx}{dt} = \frac{\partial H}{\partial p}, \quad \frac{dp}{dt} = -\frac{\partial H}{\partial x},$$

che vale anche quando $H$ è una funzione più complicata della (2), come accade per una particella in un campo magnetico o per coordinate diverse da quelle cartesiane. La funzione $H$, che si chiama **hamiltoniana**, riassume l’intera legge del moto, e assegnarla equivale a specificare il sistema.

Ne segue immediatamente la conservazione dell’energia, perché lungo il moto la derivata di $H$ rispetto al tempo è

$$\frac{dH}{dt} = \frac{\partial H}{\partial x}\frac{dx}{dt} + \frac{\partial H}{\partial p}\frac{dp}{dt} = \frac{\partial H}{\partial x}\frac{\partial H}{\partial p} - \frac{\partial H}{\partial p}\frac{\partial H}{\partial x} = 0.$$

I due termini si annullano per effetto del segno negativo nella seconda equazione. Il punto che rappresenta lo stato resta quindi sulla linea del piano lungo la quale $H$ ha il valore iniziale, e la geometria delle linee di livello determina la forma dei moti possibili prima che si risolva alcuna equazione differenziale.

## Traiettorie nel piano delle fasi {#piano}

Si prenda come esempio un’energia potenziale con due minimi separati da un rilievo,

$$V(x) = \frac{x^4}{4} - \frac{x^2}{2},$$

in unità nelle quali la massa vale 1. I minimi si trovano in $x = \pm 1$, dove $V = -1/4$, e il massimo intermedio nell’origine, dove $V = 0$. A ogni valore $E$ dell’energia corrisponde la quantità di moto $p = \pm\sqrt{2(E - V(x))}$, che esiste soltanto dove $V(x) \leq E$. Nei punti in cui $V(x) = E$ la particella si arresta e torna indietro.

Per $E$ negativo la condizione è soddisfatta in due intervalli distinti, e la linea di livello è composta di due curve chiuse. La particella rimane indefinitamente nella metà in cui si trova, poiché per passare nell’altra dovrebbe attraversare una regione nella quale la sua energia cinetica sarebbe negativa. Per $E$ positivo la curva è una sola e abbraccia entrambi i minimi, sicché il valore $E = 0$ separa i due comportamenti.

```figura nome=paesaggio
La sfera nel potenziale a due minimi e il cubo nel piano delle fasi rappresentano lo stesso stato del sistema.
```

La meccanica classica prevede dunque una separazione completa fra le due metà, che la teoria quantistica contraddice: la lezione 7 mostrerà che una particella con energia inferiore al rilievo passa da una parte all’altra, fenomeno impiegato nelle macchine con circuiti superconduttori o punti quantici.

## L’oscillatore in una sola variabile {#oscillatore}

Vicino a un minimo ogni energia potenziale regolare è approssimata da una parabola, e il moto da quello di un **oscillatore armonico**, con hamiltoniana

$$H = \frac{p^2}{2m} + \frac{m\omega^2x^2}{2}.$$

Le linee di livello sono ellissi. Scegliendo opportunamente le unità sui due assi esse diventano circonferenze, e conviene riunire le due variabili in un numero complesso:

$$a = \sqrt{\frac{m\omega}{2}}\,x + \frac{i}{\sqrt{2m\omega}}\,p.$$

Dalla (3) si ottiene la legge del moto di $a$, che è una sola equazione, e l’energia assume una forma particolarmente semplice:

$$\frac{da}{dt} = -i\omega a, \quad a(t) = a(0)\,e^{-i\omega t}, \quad H = \omega\,|a|^2.$$

Lo stato percorre una circonferenza in verso orario con velocità angolare $\omega$, qualunque sia l’ampiezza. La posizione è proporzionale alla parte reale di $a$, la quantità di moto alla parte immaginaria, e l’energia al quadrato del raggio.

```figura nome=rotore
La variabile complessa della (7) descrive due oscillatori di uguale pulsazione e di ampiezze diverse mediante circonferenze di raggio diverso.
```

Fra tutte le forme delle equazioni classiche la (8) è la più vicina a quelle quantistiche: il fattore $e^{-i\omega t}$ è lo stesso che accompagna uno stato di energia definita, e un’equazione del primo ordine nel tempo con coefficiente immaginario ha la forma dell’equazione di Schrödinger. Nella lezione 8 la variabile $a$ diventerà l’operatore che sottrae un quanto di energia, e $|a|^2$, a meno di una costante, il numero dei quanti.

## Le parentesi di Poisson {#parentesi}

Una grandezza qualsiasi è una funzione $A(x, p)$ dello stato, e varia nel tempo perché lo stato si muove. Ripetendo per $A$ il calcolo svolto per l’energia si trova

$$\frac{dA}{dt} = \frac{\partial A}{\partial x}\frac{\partial H}{\partial p} - \frac{\partial A}{\partial p}\frac{\partial H}{\partial x} = \{A, H\},$$

dove, per due funzioni qualsiasi, si è posto

$$\{A, B\} = \frac{\partial A}{\partial x}\frac{\partial B}{\partial p} - \frac{\partial A}{\partial p}\frac{\partial B}{\partial x}.$$

L’espressione, che si chiama **parentesi di Poisson**, è lineare in ciascun fattore, cambia segno scambiandoli, e soddisfa la regola della derivata di un prodotto, $\{A, BC\} = \{A, B\}C + B\{A, C\}$. Dalla definizione segue inoltre

$$\{x, p\} = 1.$$

Le equazioni (3) sono i casi particolari della (9) in cui $A$ è la posizione oppure la quantità di moto. Una grandezza si conserva se la sua parentesi con $H$ è nulla, e poiché $\{A, H\} = -\{H, A\}$ la relazione è simmetrica: se $A$ si conserva quando il moto è generato da $H$, allora $H$ rimane invariata nella trasformazione generata da $A$. Prendendo per $A$ la quantità di moto, che genera le traslazioni, si ha un caso del legame fra simmetrie e leggi di conservazione stabilito in generale da Emmy Noether nel 1918.

Le proprietà algebriche delle parentesi permettono di calcolarle senza ricorrere alle derivate: con le sole regole enunciate e con la (11) si trova, per esempio, $\{x, p^2\} = 2p$, e quindi $\{x, H\} = p/m$ per la (2). In meccanica quantistica la posizione e la quantità di moto cessano di essere funzioni e diventano operatori, per i quali l’ordine dei fattori è rilevante. La differenza $AB - BA$ soddisfa le stesse regole algebriche, e la proposta di Dirac consiste nel porla uguale a $i\hbar$ volte l’operatore che corrisponde alla parentesi. La (11) diventa così $xp - px = i\hbar$, la relazione dalla quale discende l’indeterminazione.

## La conservazione delle aree {#area}

Le equazioni di Hamilton possiedono una proprietà che le distingue dalle altre equazioni del primo ordine. Si consideri, in luogo di un solo stato, una regione del piano delle fasi, e la si lasci trasportare dal moto come una macchia in un fluido. La velocità del fluido nel punto $(x, p)$ ha per componenti $\partial H/\partial p$ e $-\partial H/\partial x$, e la sua divergenza, che misura l’espansione per unità di area e di tempo, è

$$\frac{\partial}{\partial x}\frac{\partial H}{\partial p} - \frac{\partial}{\partial p}\frac{\partial H}{\partial x} = 0,$$

perché l’ordine delle due derivate si può scambiare. L’area della regione resta dunque costante, per quanto la forma si deformi.

```figura nome=area
Per seguire l’evoluzione di un insieme di stati del pendolo si calcola a ogni istante l’area delimitata dal suo contorno nel piano delle fasi.
```

Il teorema porta il nome di Joseph Liouville, il quale nel 1838 dimostrò una proprietà generale di certi sistemi di equazioni differenziali senza menzionare la meccanica; David Nolte ha ricostruito il percorso tortuoso attraverso il quale l’attribuzione si impose. Il risultato si può interpretare in termini di informazione, poiché due insiemi di stati disgiunti restano disgiunti e conservano la propria area, sicché la conoscenza imperfetta dello stato iniziale, misurata dall’area entro la quale esso è compreso, né aumenta né diminuisce. Il corrispettivo quantistico è l’unitarietà dell’evoluzione, che conserva i prodotti scalari e quindi la distinguibilità degli stati.

## Il ruolo dell’hamiltoniana nella quantizzazione {#passaggio}

Nel passaggio alla meccanica quantistica si conservano l’hamiltoniana come generatrice del moto, la forma delle leggi algebriche e il carattere reversibile dell’evoluzione, mentre viene abbandonato il punto del piano delle fasi, cioè l’idea che posizione e quantità di moto abbiano insieme valori determinati. L’area assume un significato nuovo, poiché nessuno stato quantistico può essere concentrato in una regione molto più piccola di $\hbar$, e il numero degli stati distinguibili contenuti in una regione di area $\mathcal{A}$ è circa $\mathcal{A}/2\pi\hbar$. Il primo esercizio ricava dalla stessa area il periodo del moto, e mostra perché questa regola renda conto delle frequenze emesse dagli atomi.

## Reversibilità delle trasformazioni e costo della cancellazione {#classico}

Un calcolatore che realizzi una porta AND manda quattro ingressi in due uscite, e fa quindi coincidere stati distinti, cosa che un sistema hamiltoniano isolato non può fare. La contraddizione apparente si risolve ampliando il sistema, dato che gli stati in eccesso vengono distribuiti sulle molecole dell’ambiente sotto forma di calore. Edward Fredkin e Tommaso Toffoli mostrarono nel 1982 che l’ampliamento può essere controllato: ogni funzione si calcola con porte reversibili, che conservano gli ingressi in uscite supplementari, e un insieme di sfere elastiche che si urtino fra pareti opportune è un sistema hamiltoniano in grado di eseguirle. Il modello è puramente teorico, perché ogni imprecisione nella posizione delle sfere si amplifica negli urti. Le stesse porte sono quelle di cui il modulo 3 si servirà per scrivere una funzione classica come circuito quantistico.

Dalla conservazione delle aree dipende anche la qualità delle simulazioni numeriche. Un programma avanza a passi finiti, e ogni passo è una trasformazione approssimata del piano: se essa dilata le aree, anche di pochissimo, l’energia di un oscillatore cresce esponenzialmente con il numero dei passi, mentre, se le conserva esattamente, l’energia oscilla intorno al valore corretto per tempi lunghissimi. I metodi del secondo tipo si dicono **simplettici**. Il più diffuso è legato ai nomi di Carl Størmer, che lo usò nel 1907 per il moto di particelle cariche nel campo magnetico terrestre, e di Loup Verlet, che lo applicò nel 1967 ai fluidi; il secondo esercizio ne esamina la versione più semplice. Una considerazione analoga guida la simulazione quantistica, nella quale ogni passo approssimato è realizzato da porte, ed è perciò esattamente unitario.

## Problema: Relazione fra periodo e area nel piano delle fasi {#periodo}

Per un moto chiuso di energia $E$ sia $\mathcal{A}(E)$ l’area racchiusa dalla traiettoria nel piano delle fasi. Si dimostri che il periodo è $T = d\mathcal{A}/dE$. Si applichi il risultato all’oscillatore armonico e a una palla che rimbalza senza perdite sul pavimento. Se ne deducano le conseguenze per le energie ammesse quando l’area assume soltanto i valori $nh$, con $n$ intero.

```svolgimento
L’area è l’integrale di $p$ lungo la traiettoria, percorsa nei due versi:

$$\mathcal{A}(E) = 2\int_{x_1}^{x_2} \sqrt{2m(E - V(x))}\,dx,$$

dove $x_1$ e $x_2$ sono i punti di arresto. Derivando rispetto a $E$, i termini che provengono dagli estremi si annullano perché in essi $p = 0$, e resta

$$\frac{d\mathcal{A}}{dE} = 2\int_{x_1}^{x_2} \frac{m}{p}\,dx = 2\int_{x_1}^{x_2} \frac{dx}{v} = T,$$

giacché $dx/v$ è il tempo impiegato a percorrere $dx$ e il fattore 2 tiene conto del ritorno.

Per l’oscillatore la traiettoria è un’ellisse con semiassi $\sqrt{2E/m\omega^2}$ e $\sqrt{2mE}$, di area

$$\mathcal{A} = \pi\sqrt{\frac{2E}{m\omega^2}}\,\sqrt{2mE} = \frac{2\pi E}{\omega},$$

e la derivata è $2\pi/\omega$, indipendente dall’energia.

Per la palla $V = mgx$ con $x \geq 0$, e l’altezza massima è $\ell = E/mg$. Si ottiene

$$\mathcal{A} = 2\int_0^{\ell}\sqrt{2m(E - mgx)}\,dx = \frac{4\sqrt{2m}}{3mg}\,E^{3/2}, \quad T = \frac{2\sqrt{2mE}}{mg} = 2\sqrt{\frac{2\ell}{g}},$$

cioè il doppio del tempo di caduta dall’altezza $\ell$, come deve essere.

Se le aree permesse sono i multipli di $h$, la differenza di energia fra due livelli consecutivi è, per $n$ grande, $\Delta E \approx h/(d\mathcal{A}/dE) = h/T$. La radiazione emessa nel passaggio, di frequenza $\Delta E/h$, ha allora la frequenza $1/T$ del moto classico. La condizione sulle aree fu usata da Niels Bohr e Arnold Sommerfeld prima della meccanica quantistica; per l’oscillatore dà $E = n\hbar\omega$, che differisce dal risultato corretto soltanto per la costante $\hbar\omega/2$.
```

## Problema: Confronto fra due metodi di integrazione numerica {#programmi}

In unità nelle quali $m = \omega = 1$, un programma avanza di un passo $h$ calcolando $x' = x + hp$ e $p' = p - hx$. Un secondo programma calcola prima $p' = p - hx$ e poi $x' = x + hp'$, usando il valore già aggiornato. Si confronti il comportamento dell’energia nei due casi, con $h = 0{,}1$ e mille passi.

```svolgimento
Nel primo programma si ha

$$x'^2 + p'^2 = (x + hp)^2 + (p - hx)^2 = (1 + h^2)(x^2 + p^2).$$

L’energia viene moltiplicata a ogni passo per $1 + h^2 = 1{,}01$, e dopo mille passi per $1{,}01^{1000} \approx 21\,000$. La matrice del passo ha determinante $1 + h^2$, e le aree aumentano nella stessa proporzione, sicché una riduzione di $h$ rallenta la crescita senza eliminarla.

Il secondo programma applica la matrice

$$\pmatrix{x' \\ p'} = \pmatrix{1 - h^2 & h \\ -h & 1}\pmatrix{x \\ p},$$

il cui determinante è $(1 - h^2) + h^2 = 1$: le aree si conservano. L’energia non si conserva esattamente, e tuttavia esiste una grandezza vicina a essa che resta invariata. Si ponga

$$Q(x, p) = x^2 + p^2 - hxp.$$

Sostituendo $p = p' + hx$ si trova $Q(x, p) = x^2 + p'^2 + hxp'$, e sostituendo $x' = x + hp'$ si trova $Q(x', p') = x^2 + p'^2 + hxp'$. I due valori coincidono.

Poiché $|xp| \leq (x^2 + p^2)/2$, la somma $x^2 + p^2$ è sempre compresa fra $Q/(1 + h/2)$ e $Q/(1 - h/2)$, e l’energia oscilla entro circa il 5% di un valore medio, dopo mille passi come dopo un miliardo. I due programmi eseguono lo stesso numero di operazioni, e differiscono soltanto nell’ordine delle due istruzioni.
```

## Problema: Il momento angolare {#momento}

Per una particella nello spazio il momento angolare ha componenti $L_x = yp_z - zp_y$, $L_y = zp_x - xp_z$ e $L_z = xp_y - yp_x$, e la parentesi di Poisson è la somma dei termini relativi alle tre coordinate. Si calcoli $\{L_x, L_y\}$, e si studi il moto delle tre componenti quando $H = \Omega L_z$.

```svolgimento
Le sole parentesi fondamentali diverse da zero sono $\{x, p_x\} = \{y, p_y\} = \{z, p_z\} = 1$ e quelle con i fattori scambiati, che valgono $-1$. Sviluppando il prodotto,

$$\{L_x, L_y\} = \{yp_z, zp_x\} - \{yp_z, xp_z\} - \{zp_y, zp_x\} + \{zp_y, xp_z\}.$$

Il secondo e il terzo termine non contengono coppie coniugate e sono nulli. Nel primo l’unica coppia è $p_z$ con $z$, nell’ultimo $z$ con $p_z$:

$$\{yp_z, zp_x\} = yp_x\{p_z, z\} = -yp_x, \quad \{zp_y, xp_z\} = xp_y\{z, p_z\} = xp_y.$$

La somma è $xp_y - yp_x = L_z$. Permutando ciclicamente le coordinate si ottengono le altre due relazioni, e nel complesso

$$\{L_x, L_y\} = L_z, \quad \{L_y, L_z\} = L_x, \quad \{L_z, L_x\} = L_y.$$

Se $H = \Omega L_z$, la legge del moto di ogni componente è la parentesi con $H$:

$$\frac{dL_x}{dt} = \Omega\{L_x, L_z\} = -\Omega L_y, \quad \frac{dL_y}{dt} = \Omega\{L_y, L_z\} = \Omega L_x, \quad \frac{dL_z}{dt} = 0.$$

La terza componente è costante e le prime due ruotano con velocità angolare $\Omega$: il vettore descrive un cono intorno all’asse $z$, con lunghezza invariata. È il moto di precessione di un giroscopio, e di un ago magnetico dotato di rotazione propria in un campo.

Il calcolo ha usato soltanto l’algebra delle parentesi. Le tre relazioni continueranno a valere, con la sostituzione di Dirac, per lo spin di un elettrone, che non è il prodotto di una posizione per una quantità di moto, e la precessione sarà il moto del vettore di Bloch di un qubit.
```
