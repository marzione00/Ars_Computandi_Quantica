---
titolo: Stato ed evoluzione nella meccanica classica
obiettivo: Definire lo stato di un sistema classico e distinguere l’unicità dell’evoluzione dalla prevedibilità del moto.
simbolo: moto
fonti: I. Newton, Philosophiae Naturalis Principia Mathematica, 1687 | J.-L. Lagrange, Méchanique analitique, 1788 | P.-S. Laplace, Essai philosophique sur les probabilités, 1814 | W. R. Hamilton, On a General Method in Dynamics, 1834 | H. Poincaré, Science et méthode, 1908 | K. R. Popper, The Open Universe, 1982 | J. Earman, A Primer on Determinism, 1986 | J. D. Norton, Causation as Folk Science, 2003 | C. Hoefer, Causal Determinism, Stanford Encyclopedia of Philosophy
---
In un’oscillazione completa il pendolo passa due volte per la verticale. Per prevedere da quale parte risalirà occorre conoscere il verso della velocità al passaggio, mentre l’altezza che raggiungerà dipende dal modulo della velocità. In generale, la legge del moto indica quali dati determinino la traiettoria. La precisione con cui li si misura contribuisce a stabilire per quanto tempo la previsione rimanga attendibile.

## Le equazioni di Newton e le condizioni iniziali {#leggi}

Nei *Principia* del 1687 Isaac Newton ricondusse alle stesse leggi la caduta dei corpi e il moto dei pianeti. Si consideri un corpo che si muove lungo una retta sotto l’azione di una forza $F$ dipendente dalla sola posizione. Per un corpo di massa costante $m$ la seconda legge del moto, nella notazione analitica del secolo successivo, si scrive

$$m\,\frac{d^2 q}{dt^2} = F(q),$$

dove $q$ indica la posizione. Nella meccanica newtoniana un corpo sul quale la forza risultante è nulla conserva la propria velocità. La forza interviene dunque nella spiegazione delle variazioni di velocità, a differenza di quanto avveniva nella fisica aristotelica, che richiedeva una causa persistente anche per il mantenimento del moto forzato.

Per integrare la (1), che determina la derivata seconda della posizione, occorre assegnare la posizione e la velocità a uno stesso istante. Da questi dati e dalla legge del moto si ricava anche l’accelerazione iniziale.

Lo **stato** del sistema a un certo istante comprende i dati necessari per studiarne l’evoluzione senza ricostruire il moto precedente. Nel caso del pendolo basta specificare l’angolo che il filo forma con la verticale e la velocità angolare. Il segno di quest’ultima distingue i due passaggi per la verticale nel corso di un’oscillazione.

La formulazione analitica che Joseph-Louis Lagrange diede alla meccanica nel 1788 consentiva di scegliere le coordinate in funzione dei vincoli del sistema. Nelle memorie del 1834 e del 1835 William Rowan Hamilton mostrò come ricavare le equazioni del moto da una sola funzione $H(q, p)$, detta hamiltoniana. Nel caso descritto dalla (1) l’hamiltoniana esprime l’energia in funzione della posizione e della **quantità di moto** $p$, pari al prodotto della massa per la velocità. Le equazioni di Hamilton hanno la forma

$$\frac{dq}{dt} = \frac{\partial H}{\partial p}, \quad \frac{dp}{dt} = -\frac{\partial H}{\partial q}.$$

Le due equazioni del primo ordine descrivono l’evoluzione delle stesse grandezze che si devono assegnare come dati iniziali. Nota la coppia $(q, p)$, le derivate parziali dell’hamiltoniana determinano le variazioni istantanee di entrambe le grandezze.

A questa formulazione Hamilton giunse studiando l’analogia fra la traiettoria di un corpo e il percorso di un raggio di luce. La lezione M.3 ricostruisce l’argomento che Erwin Schrödinger riprese nel 1926. Nella teoria quantistica il ruolo della funzione $H$ è assunto dall’operatore hamiltoniano, che governa anche l’evoluzione dei qubit.

## Lo spazio delle fasi {#fasi}

Se per descrivere la posizione di un corpo basta una coordinata, la posizione e la quantità di moto individuano un punto di un piano. Più in generale, si chiama **spazio delle fasi** l’insieme degli stati del sistema. Per $N$ particelle libere di muoversi in tre dimensioni occorrono tre coordinate di posizione e tre componenti della quantità di moto per ciascuna particella. Lo spazio delle fasi ha quindi $6N$ dimensioni.

Anche per un sistema di molte particelle, a ogni istante lo stato è rappresentato da un solo punto. Le equazioni (2), scritte per tutte le coppie di variabili, assegnano a quel punto una velocità nello spazio delle fasi.

```figura nome=pendolo
Le quattro curve rappresentano altrettanti valori dell’energia del pendolo senza attrito. La linea tratteggiata separa le traiettorie chiuse delle oscillazioni da quelle delle rotazioni complete.
```

Due traiettorie distinte del pendolo non possono intersecarsi nel piano delle fasi, perché al punto d’intersezione corrisponderebbero due evoluzioni diverse dello stesso stato iniziale. Si considerino ora tutti gli stati che all’istante iniziale occupano una data regione dello spazio delle fasi. Nel corso del moto hamiltoniano la regione può deformarsi, ma il suo volume si conserva. Questa proprietà discende da un teorema che Joseph Liouville dimostrò nel 1838 in un contesto matematico più generale.

Per applicare il teorema a una macchina che dissipa energia per attrito occorre includere nella descrizione hamiltoniana anche i gradi di libertà delle molecole che assorbono l’energia dissipata.

Nella meccanica classica una grandezza osservabile, come l’energia o il momento angolare, è una funzione di $q$ e $p$. A ogni punto dello spazio delle fasi corrisponde quindi un valore determinato della grandezza, anche prima che si esegua la misura. La lezione O.8 esaminerà in quali termini si possa attribuire la stessa proprietà alle osservabili quantistiche.

## Determinismo, prevedibilità e causalità {#determinismo}

Nel 1814 Pierre-Simon Laplace aprì il suo saggio sulle probabilità con l’ipotesi di un’intelligenza che conoscesse, a un dato istante, tutte le forze della natura e la posizione di ciascun corpo. Se avesse avuto anche i mezzi per sottoporre all’analisi una tale quantità di dati, quell’intelligenza avrebbe potuto ricostruire il passato e prevedere il futuro, dal moto degli astri a quello del più leggero degli atomi.

L’ipotesi di Laplace chiarisce il posto che la probabilità occupa in una concezione deterministica della natura. Chi conosce solo in parte le condizioni iniziali deve considerare tutte le evoluzioni compatibili con le informazioni di cui dispone e valutare su questa base la probabilità dei diversi esiti.

Nella descrizione di Laplace l’intelligenza ideale conosce tutti i dati e dispone dei mezzi per elaborarli. Per valutare la portata dell’argomento conviene distinguere queste due condizioni dall’ipotesi che le leggi del moto determinino univocamente l’evoluzione.

| Concetto | Ambito | Condizione |
|---|---|---|
| **Determinismo** | Evoluzione del sistema | A ogni stato iniziale ammesso corrisponde un’unica evoluzione. |
| **Prevedibilità** | Misura e calcolo | Dai dati disponibili si può calcolare lo stato futuro con la precisione richiesta. |
| **Causalità** | Spiegazione degli eventi | Nella concezione qui considerata, ogni evento ha una causa che lo precede. |

L’esistenza e l’unicità delle soluzioni delle equazioni del moto permettono di stabilire se un modello sia deterministico. Per giudicare l’attendibilità di una previsione occorre inoltre sapere con quale precisione si siano misurati i dati iniziali e come l’incertezza si propaghi nel corso del calcolo.

La distinzione fra i due concetti dipende anche dall’uso dei termini. In un’opera pubblicata nel 1982 Karl Popper incluse nella definizione di determinismo la possibilità di prevedere l’evoluzione con una precisione prefissata. Nell’esempio seguente si può calcolare esattamente quanta precisione si perda a ogni passo di un’evoluzione univocamente determinata.

## La sensibilità alle condizioni iniziali {#previsione}

Sia $x$ un numero compreso fra 0 incluso e 1 escluso. A ogni passo si raddoppia il numero e si conserva la sola parte frazionaria. Partendo da 0,3 si ottengono successivamente 0,6, 0,2 e 0,4. Nella scrittura binaria il raddoppio sposta la virgola di una posizione verso destra, per cui, eliminata la parte intera, la seconda cifra dopo la virgola diventa la prima, la terza diventa la seconda e così via.

```figura nome=previsione
I due stati iniziali coincidono nelle prime dieci cifre binarie dopo la virgola. A ogni passo si confrontano le dieci cifre ora visibili, in blu dove coincidono e in ambra dove differiscono.
```

Dopo dieci passi, la prima cifra dello stato è quella che nella scrittura binaria iniziale occupava l’undicesimo posto. Se la misura forniva soltanto dieci cifre, nessuna di esse contribuisce più alla previsione.

Si può stimare la durata della previsione seguendo la crescita di un piccolo errore iniziale $\delta$. Dopo $n$ passi la distanza fra i due stati è $2^n \delta$, purché a ogni raddoppio si sia sottratta da entrambi la stessa parte intera. Ponendo questa distanza uguale alla soglia di errore tollerata $\Delta$ si ottiene

$$n = \log_2 \frac{\Delta}{\delta}.$$

La sensibilità alle condizioni iniziali caratteristica di un regime **caotico** limita così la durata della previsione. Nell’esempio della (3) l’effetto di un miglioramento della misura è soltanto logaritmico, poiché per guadagnare circa dieci passi occorre ridurre l’incertezza iniziale di un fattore mille.

Studiando il moto di tre corpi soggetti alla gravitazione, Henri Poincaré incontrò una forma di sensibilità alle condizioni iniziali. L’occasione fu la correzione di un errore emerso durante la stampa della memoria con cui nel 1889 aveva vinto il premio istituito dal re Oscar II di Svezia. Nel rivedere la dimostrazione, Poincaré riconobbe nelle traiettorie una struttura tanto complessa da rinunciare a rappresentarla graficamente.

In *Science et méthode*, pubblicato nel 1908, Poincaré osservò che una differenza iniziale troppo piccola per essere rilevata può produrre effetti tanto grandi da indurre ad attribuirli al caso. L’incertezza sull’esito del lancio di un dado o sull’evoluzione del tempo atmosferico è dunque compatibile con il carattere deterministico delle leggi del moto.

Anche il pendolo, se sottoposto a una forza periodica di ampiezza e frequenza opportune, può entrare in un regime caotico. Nell’esperimento si confrontano le oscillazioni di due pendoli soggetti alla stessa forza e avviati con angoli iniziali molto vicini.

```esperimento nome=pendoli
```

## La non unicità delle soluzioni nel modello di Norton {#cupola}

Nei due esempi precedenti, a ciascuno degli stati iniziali compatibili con la misura corrisponde una sola evoluzione. Nel modello proposto da John Norton nel 2003 più soluzioni delle equazioni di Newton corrispondono alla medesima posizione e alla medesima velocità iniziali, anche quando entrambe sono note esattamente.

Un punto materiale è posto in quiete alla sommità di una cupola priva di attrito. Il profilo della cupola è scelto in modo che, alla distanza $r$ dalla cima misurata lungo la superficie, l’accelerazione tangenziale sia pari a $\sqrt{r}$ in unità opportune. L’equazione del moto

$$\frac{d^2 r}{dt^2} = \sqrt{r}$$

ammette la soluzione $r = 0$, che descrive la quiete permanente. Per ogni istante $T$ successivo a quello iniziale esiste anche una soluzione in cui il punto rimane fermo fino a $T$ e si muove poi secondo la legge

$$r = \frac{(t - T)^4}{144}.$$

Derivando due volte la (5) si ottiene $(t-T)^2/12$, che coincide con la radice quadrata di $(t-T)^4/144$. Nell’istante in cui il punto comincia a muoversi, la distanza dalla cima, la velocità e l’accelerazione sono tutte nulle, come durante la quiete. La funzione così definita a tratti soddisfa quindi la (4) anche nell’istante di raccordo.

Ai medesimi dati iniziali corrispondono infiniti moti possibili, ai quali l’equazione non assegna alcuna probabilità. In prossimità della cima, dove la curvatura della cupola diventa infinita, la forza non soddisfa le consuete ipotesi di regolarità del teorema di unicità. Escludere questo profilo dai modelli fisicamente ammissibili richiede dunque una condizione ulteriore rispetto alle leggi di Newton. Anche lo studio degli urti simultanei fra tre corpi e dei sistemi in cui una particella raggiunge una distanza infinita in tempo finito richiede di precisare le condizioni di esistenza e unicità del moto.

La distinzione fra legge di evoluzione e previsione degli esiti si ripresenta nella meccanica quantistica. Per un sistema isolato l’equazione di Schrödinger determina univocamente l’evoluzione dello stato, mentre la relazione fra lo stato e gli esiti di una misura richiede un esame distinto.

## Configurazione e determinismo nelle macchine di Turing {#classico}

Nella macchina di Turing descritta nel modulo 0 i dati necessari per proseguire il calcolo sono lo stato interno, il contenuto del nastro e la posizione della testina. Presi insieme, questi dati formano la **configurazione** della macchina. Allo spazio delle fasi corrisponde l’insieme discreto delle configurazioni e alle equazioni del moto la tabella delle transizioni. Per una macchina deterministica la tabella indica un solo passo successivo a partire da ogni configurazione in cui il calcolo può proseguire.

Il confronto fra due configurazioni iniziali distinte permette di precisare la differenza fra determinismo e reversibilità. Una macchina deterministica che sovrascriva un simbolo può far coincidere due configurazioni che differivano soltanto per quel simbolo. Il moto hamiltoniano conserva invece la distinzione fra gli stati, come avviene per le macchine reversibili studiate da Rolf Landauer e Charles Bennett e per le porte dei circuiti quantistici.

Nel caso del pendolo caotico, una misura più precisa delle condizioni iniziali può prolungare l’intervallo in cui la previsione rimane attendibile. Nel problema dell’arresto discusso nella lezione 0.1, invece, si conoscono per ipotesi sia le istruzioni della macchina sia la configurazione iniziale. Il risultato di Alan Turing del 1936 esclude tuttavia l’esistenza di un unico algoritmo che stabilisca per ogni macchina e ogni ingresso se il calcolo avrà termine.

## Domanda: Il determinismo di Laplace {#laplace}

Si esamini la concezione di Laplace alla luce della meccanica quantistica, distinguendo l’unicità dell’evoluzione, la possibilità di prevedere le misure e il significato attribuito alla probabilità.

```risposta
Laplace attribuiva la capacità di prevedere ogni evento a un’intelligenza ideale, alla quale supponeva accessibili tutti i dati e i mezzi per elaborarli. La sensibilità alle condizioni iniziali mostra quanto queste ipotesi siano impegnative già nella meccanica classica, anche per sistemi di poche particelle.

Nella formulazione ordinaria della meccanica quantistica l’equazione di Schrödinger determina l’evoluzione dello stato di un sistema isolato, benché la conoscenza dello stato consenta in generale di prevedere soltanto le probabilità dei diversi esiti di una misura. Il significato di questa distinzione dipende dall’interpretazione adottata. Nella teoria di de Broglie e Bohm l’evoluzione è deterministica e le probabilità riflettono la conoscenza incompleta delle configurazioni. Nell’interpretazione di Everett l’evoluzione dello stato complessivo è deterministica e i diversi esiti si realizzano in rami distinti.

A ogni interpretazione spetta dunque precisare in quale senso lo stato quantistico offra una descrizione completa del sistema e se le probabilità si possano ricondurre, come proponeva Laplace, ai limiti della conoscenza di chi osserva.
```

## Domanda: La scelta delle variabili di stato {#stato_completo}

Un corpo in moto in un fluido risente anche della scia che ha prodotto nei tratti già percorsi. Si stabilisca se la posizione e la velocità del corpo a un dato istante siano sufficienti a determinarne l’evoluzione.

```risposta
Si confrontino due moti nei quali il corpo abbia, allo stesso istante, la medesima posizione e la medesima velocità, ma abbia prodotto scie diverse. Poiché la forza esercitata dal fluido dipende anche dalla scia, ai due moti possono corrispondere accelerazioni diverse.

La scia prodotta dal moto precedente è ancora presente nel fluido all’istante considerato. Descrivendo insieme il corpo e il fluido, si possono includere fra i dati iniziali i valori della velocità e della pressione del fluido in ogni punto. La dipendenza apparente dalla storia del moto deriva in questo caso dalla scelta di descrivere soltanto il corpo.

Una distinzione analoga interviene quando si studia un qubit a contatto con l’ambiente. L’equazione di Schrödinger si applica al sistema isolato che comprende entrambi, mentre l’evoluzione del solo qubit può dipendere dalle interazioni già avvenute con l’ambiente. La questione della completezza della teoria quantistica, discussa nella lezione O.8, riguarda invece la descrizione che la teoria fornisce del sistema nel suo insieme.
```

## Domanda: Le ipotesi fisiche del modello di Norton {#obiezione}

Si discuta in che misura l’impossibilità di costruire una cupola con curvatura infinita alla sommità incida sulle conclusioni che si possono trarre dall’esempio di Norton.

```risposta
Una superficie geometrica descrive solo approssimativamente un corpo costituito da atomi. In prossimità della sommità della cupola di Norton, la curvatura del profilo cresce senza limite e diventa essenziale stabilire fino a quale scala sia giustificato assimilare il corpo a una superficie continua.

La verifica delle soluzioni della (4) dipende unicamente dall’equazione assegnata. Per confutare la tesi che le sole leggi di Newton garantiscano l’unicità del moto basta un caso in cui, a parità di condizioni iniziali, l’equazione ammetta soluzioni distinte. L’esempio conserva pertanto il suo valore matematico anche se nessun materiale permette di realizzare esattamente il profilo richiesto.

Se si restringe la classe dei modelli imponendo opportune condizioni di regolarità sulla forza, occorre giustificare la restrizione. L’argomento fondato sulla struttura atomica della materia fornisce una ragione fisica per limitare l’uso del modello continuo e, a sua volta, rinvia alla descrizione quantistica della materia.
```
