---
titolo: Onde viaggianti e modi della corda vibrante
obiettivo: Ricavare l’equazione delle onde per una corda tesa, descriverne il moto mediante onde viaggianti e modi stazionari e determinare la velocità di gruppo dalla relazione di dispersione.
simbolo: onda
fonti: J. le Rond d’Alembert, Recherches sur la courbe que forme une corde tenduë mise en vibration, 1747 | D. Bernoulli, Réflexions et éclaircissemens sur les nouvelles vibrations des cordes, 1753 | W. R. Hamilton, Researches Respecting Vibration, Connected with the Theory of Light, 1839 | Lord Rayleigh, On Progressive Waves, 1877 | T. H. Havelock, The Propagation of Disturbances in Dispersive Media, 1914 | R. Courant, K. Friedrichs, H. Lewy, Über die partiellen Differenzengleichungen der mathematischen Physik, 1928 | K. Karplus, A. Strong, Digital Synthesis of Plucked-String and Drum Timbres, 1983 | G. F. Wheeler, W. P. Crummett, The Vibrating String Controversy, 1987 | Halliday, Resnick, Walker, §§16.1–16.7 | Lay, §6.8
---
L’oscillatore della lezione M.1 ha un solo grado di libertà. Per descrivere lo stato di una corda vibrante occorre invece assegnare lo spostamento trasversale e la velocità in ogni punto della corda. Se la si pizzica, la deformazione iniziale si propaga verso gli estremi e si riflette. La descrizione mediante onde viaggianti permette di seguire il moto della deformazione, mentre la scomposizione in modi stazionari ne mette in evidenza le frequenze e le ampiezze relative, dalle quali dipende il timbro del suono.

Nelle memorie dell’Accademia di Berlino per il 1747, pubblicate nel 1749, Jean le Rond d’Alembert ricavò l’equazione del moto della corda e ne espresse la soluzione come somma di due onde che viaggiano in versi opposti. Pochi anni dopo Daniel Bernoulli propose la rappresentazione in modi stazionari. La controversia ricordata nella lezione A.4 riguardava in particolare la possibilità di rappresentare con una serie di sinusoidi una deformazione iniziale arbitraria.

Le due descrizioni si ritrovano in meccanica quantistica. Fra due pareti impenetrabili, come si vedrà in M.7, i profili spaziali degli stati di energia definita coincidono, a meno della normalizzazione, con quelli dei modi stazionari della corda fissata agli estremi. Per rappresentare una particella libera localizzata in una regione dello spazio si sovrappongono invece onde viaggianti di diversa lunghezza. La velocità del pacchetto così formato può differire da quella delle singole creste.

## Equazione delle onde per una corda tesa {#corda}

Per ricavare l’equazione del moto conviene sostituire alla corda continua la catena della lezione A.7. Su un filo teso di massa trascurabile sono fissate perline di massa $m$ a intervalli regolari di lunghezza $a$. Siano $\tau$ la tensione del filo e $u_j$ lo spostamento trasversale della perlina $j$. Per piccole pendenze la forza trasversale sulla perlina è proporzionale alla differenza fra le pendenze dei due tratti adiacenti e la legge di Newton dà

$$m\,\frac{d^2u_j}{dt^2} = \frac{\tau}{a}\,(u_{j-1} - 2u_j + u_{j+1}).$$

Si riducano la distanza fra le perline e la massa di ciascuna mantenendo costante la densità lineare $\mu = m/a$. Se gli spostamenti delle perline sono i valori di una funzione regolare $u(x, t)$ nei punti della catena, la differenza fra parentesi nella (1), divisa per $a^2$, tende alla derivata seconda rispetto a $x$. Nel limite continuo si ottiene l’**equazione delle onde**

$$\frac{\partial^2u}{\partial t^2} = v^2\,\frac{\partial^2u}{\partial x^2}, \quad v = \sqrt{\frac{\tau}{\mu}}.$$

La (2) descrive anche, nell’approssimazione unidimensionale, la propagazione del suono in un tubo e di un’onda elettromagnetica piana nel vuoto. Cambiano la grandezza fisica rappresentata da $u$ e il valore della velocità $v$. Poiché l’equazione è lineare e omogenea, le sue soluzioni formano uno spazio vettoriale.

## Soluzione di d’Alembert e riflessione a un estremo fisso {#viaggianti}

Su una corda illimitata un profilo $f$ che si propaghi verso destra con velocità $v$ senza deformarsi ha equazione $u(x, t) = f(x - vt)$. La derivata seconda rispetto al tempo è $v^2f''$ e quella rispetto alla posizione è $f''$, per cui il profilo soddisfa la (2). Lo stesso calcolo vale per un’onda che si propaghi verso sinistra. Per sovrapposizione si ottiene la soluzione di d’Alembert,

$$u(x, t) = f(x - vt) + g(x + vt),$$

nella quale i dati iniziali determinano $f$ e $g$ a meno di due costanti additive opposte. All’istante iniziale, infatti, la pendenza della corda è la somma delle derivate dei due profili. Dividendo la velocità trasversale per quella di propagazione si ottiene invece la differenza fra la derivata del profilo che viaggia verso sinistra e quella del profilo che viaggia verso destra. Dalla somma e dalla differenza si ricavano le due derivate, che si integrano poi separatamente.

Se la corda viene lasciata andare da ferma nella configurazione $u_0(x)$, le derivate dei profili sono uguali e si può scegliere $f = g = u_0/2$. Si propagano così in versi opposti due copie della deformazione iniziale, ciascuna di ampiezza dimezzata.

Se la corda ha un estremo fisso in $x = 0$, lo spostamento in quel punto deve annullarsi a ogni istante. Dalla (3) segue $f(-vt) + g(vt) = 0$ per ogni $t$, ossia

$$g(s) = -f(-s).$$

La riflessione inverte il verso di propagazione e cambia il segno dello spostamento. Per una sinusoide il cambiamento di segno equivale a uno sfasamento di mezzo periodo. Il primo problema estende il calcolo alla giunzione fra due corde, dove soltanto una parte dell’energia incidente viene riflessa.

```figura nome=viaggio
L’impulso si propaga verso il vincolo di sinistra. Durante la riflessione i contributi delle due onde si compensano all’estremo fisso, come richiede la (4). L’impulso riflesso si allontana dal vincolo con lo spostamento di segno opposto.
```

## Frequenze proprie e modi stazionari della corda {#stazionari}

Su una corda di lunghezza $L$ fissata a entrambi gli estremi, ogni onda subisce due riflessioni nel tempo $2L/v$ e ritrova perciò il verso di propagazione e il segno iniziali. In assenza di dissipazione la corda ritorna così allo stato di partenza.

In un *modo stazionario* il profilo spaziale rimane invariato a meno di un fattore che dipende dal tempo. Per esempio, la somma di due sinusoidi di uguale ampiezza e frequenza che viaggiano in versi opposti si può scrivere nella forma

$$\frac{1}{2}\sin(kx - \omega t) + \frac{1}{2}\sin(kx + \omega t) = \sin kx\,\cos\omega t, \quad \omega = kv,$$

che si annulla al primo estremo e, per $k = n\pi/L$ con $n$ intero positivo, anche al secondo. Le frequenze proprie della corda sono dunque multipli interi della frequenza fondamentale. Per una corda rilasciata da ferma, indicando con $b_n$ i coefficienti della serie di Fourier in seni del profilo iniziale, si ottiene

$$u(x, t) = \sum_{n=1}^{\infty} b_n\,\sin\frac{n\pi x}{L}\,\cos\frac{n\pi vt}{L}.$$

La dipendenza dal tempo è interamente contenuta nei coseni. Ciascun modo oscilla quindi alla propria frequenza, indipendentemente da tutti gli altri.

```figura nome=pizzico
La linea tratteggiata indica il profilo iniziale della corda, sollevata a un terzo della lunghezza. Dopo mezzo periodo della fondamentale il vertice si trova a due terzi della lunghezza, dalla parte opposta rispetto alla posizione di equilibrio.
```

La (3) permette di seguire il moto del vertice del profilo triangolare. I due profili di ampiezza dimezzata traslano in versi opposti, per cui al posto del vertice iniziale compaiono due spigoli. Fino alla prima riflessione il tratto compreso fra gli spigoli si sposta mantenendo la stessa pendenza, data dalla media delle pendenze dei due lati del triangolo.

La serie (6) descrive lo stesso moto mediante un’infinità di modi stazionari. Dalla formula per i coefficienti ricavata nella lezione A.4 si vede che, pizzicando la corda a un terzo della lunghezza, si annullano le armoniche di indice multiplo di tre. Il terzo problema considera invece la corda pizzicata nel punto medio.

## Distribuzione dell’energia fra i modi normali {#energia}

Per unità di lunghezza, l’energia cinetica della corda vale $\frac{1}{2}\mu(\partial u/\partial t)^2$ e l’energia potenziale dovuta all’allungamento vale $\frac{1}{2}\tau(\partial u/\partial x)^2$. Per la (6) la velocità trasversale si sviluppa, a ogni istante, in una serie di seni e la pendenza in una serie di coseni, poiché la derivazione rispetto alla posizione trasforma ciascun seno in un coseno. Nell’integrale di ciascuna densità di energia i prodotti fra modi distinti si annullano per ortogonalità. Per ogni modo i due contributi hanno un coefficiente comune, moltiplicato rispettivamente per il quadrato del seno e per quello del coseno della medesima fase. Sommandoli si ottiene l’energia totale della corda

$$E = \sum_{n=1}^{\infty} \frac{\mu L}{4}\,\omega_n^2\,b_n^2.$$

Ciascun addendo è costante nel tempo e coincide con l’energia di un oscillatore armonico. Si può quindi specificare lo stato della corda assegnando a ciascun modo di indice $n$ la variabile complessa $a_n$ definita per l’oscillatore nella lezione precedente.

Anche il campo elettromagnetico in una cavità si scompone in modi normali. Nel calcolo dello spettro di corpo nero si moltiplica la densità dei modi per l’energia media di un oscillatore alla frequenza considerata. Nella teoria quantistica del campo i livelli di energia di ciascun modo sono discreti e il numero di eccitazioni del modo coincide con il numero di fotoni che lo occupano.

## Relazione di dispersione della catena discreta {#dispersione}

La velocità di propagazione della (2) è indipendente dalla lunghezza d’onda. Per valutare l’effetto della distanza finita fra le perline si cerchi nella (1) una soluzione proporzionale a $e^{i(kja - \omega t)}$. Le perline adiacenti contribuiscono con due fattori di fase complessi coniugati, la cui somma è il doppio del coseno dello sfasamento fra perline successive. Indicando con $\omega_0$ la quantità $\sqrt{\tau/ma}$ si ricava la **relazione di dispersione**

$$\omega(k) = 2\omega_0\left|\sin\frac{ka}{2}\right|.$$

Per numeri d’onda positivi e lunghezze d’onda molto maggiori di $a$ si può sostituire al seno il suo argomento. Si ritrova così, al primo ordine, la relazione $\omega = \omega_0ak = vk$ della corda continua. Quando la lunghezza d’onda diventa confrontabile con la distanza fra le perline, la pulsazione cresce più lentamente del numero d’onda $k$ fino a raggiungere il massimo $2\omega_0$.

La relazione $\omega(k)$ dipende dal sistema fisico. Per le onde di gravità sulla superficie di acque profonde si ha $\omega = \sqrt{gk}$. Nel vetro la dipendenza della velocità della luce dalla frequenza determina la separazione dei colori prodotta da un prisma. Per un elettrone libero nel regime non relativistico si ricaverà nella lezione M.4 la relazione $\omega = \hbar k^2/2m$.

## Velocità di fase e velocità di gruppo {#gruppo}

Una cresta di un’onda sinusoidale è individuata da un valore costante della fase. La velocità con cui si sposta, detta **velocità di fase**, vale $\omega/k$. Per localizzare una perturbazione occorre sovrapporre sinusoidi di numeri d’onda diversi. Già con due sole componenti di uguale ampiezza si può distinguere il moto delle creste da quello del profilo che ne modula l’ampiezza. Indicando con $k \pm \kappa$ i due numeri d’onda, fra loro vicini, e con $\omega \pm \epsilon$ le corrispondenti pulsazioni, si ha

$$\cos[(k + \kappa)x - (\omega + \epsilon)t] + \cos[(k - \kappa)x - (\omega - \epsilon)t] = 2\cos(\kappa x - \epsilon t)\,\cos(kx - \omega t).$$

Nella (9) il secondo coseno descrive le oscillazioni rapide, mentre il primo ne modula l’ampiezza. I massimi della modulazione si spostano con velocità $\epsilon/\kappa$, pari al rapporto fra la differenza delle pulsazioni e la differenza dei numeri d’onda. Quando i due numeri d’onda tendono allo stesso valore $k$, il rapporto tende alla derivata della pulsazione in quel punto,

$$v_g = \frac{d\omega}{dk},$$

detta **velocità di gruppo**. Per interpretare la (10) si rappresenti un pacchetto come un integrale di onde $e^{i(kx - \omega(k)t)}$ con ampiezze concentrate in un piccolo intervallo intorno a $k_0$. Sviluppando la pulsazione al primo ordine si ha $\omega(k) \approx \omega_0 + v_g(k - k_0)$, dove il termine costante è ora la pulsazione centrale del pacchetto.

Raccogliendo il fattore di fase della componente centrale di numero d’onda $k_0$, si ottiene un integrale che dipende dalla posizione e dal tempo solo attraverso la combinazione $x - v_gt$. L’inviluppo si propaga dunque con la velocità di gruppo senza deformarsi, finché è lecito trascurare la curvatura della relazione di dispersione. Quando i termini di ordine superiore diventano apprezzabili, le componenti si sfasano e il profilo cambia. Nella lezione M.5 si calcolerà l’allargamento di un pacchetto che descrive un elettrone libero.

```figura nome=gruppo
La sfera segue una cresta di un’onda di gravità in acqua profonda. La cresta, inizialmente a sinistra del centro del pacchetto, lo supera perché la velocità di fase è doppia della velocità di gruppo.
```

Hamilton affrontò il problema della propagazione di un gruppo di onde in un mezzo dispersivo in una comunicazione del 1839 alla Royal Irish Academy, pubblicata negli atti del 1841. George Gabriel Stokes propose un problema analogo sulle onde in acqua come tema d’esame a Cambridge nel 1876. Dal 1877 Lord Rayleigh sviluppò la teoria della velocità di gruppo. Nella monografia del 1914 sulla propagazione delle perturbazioni nei mezzi dispersivi, Thomas Havelock richiamò l’attenzione sul precedente di Hamilton.

Per una particella libera non relativistica, derivando $\omega = \hbar k^2/2m$ rispetto al numero d’onda si ottiene la velocità di gruppo $\hbar k/m$, doppia della velocità di fase. Poiché nella relazione di de Broglie la quantità di moto vale $\hbar k$, il centro di un pacchetto a banda stretta si muove alla velocità della particella classica di pari quantità di moto. Rispetto al centro del pacchetto le creste arretrano, mentre nell’onda di gravità della figura avanzano.

## Differenze finite e condizione di Courant, Friedrichs e Lewy {#classico}

Il costo del calcolo dipende sia dalla rappresentazione del moto sia dai dati che si vogliono ottenere. Per ricostruire a un istante assegnato l’intero profilo della corda rilasciata da ferma si possono calcolare i coefficienti della (6), moltiplicarli per i corrispondenti coseni e tornare ai valori dello spostamento nei punti della griglia. Su una griglia di N intervalli l’impiego della trasformata rapida di Fourier per l’analisi e la sintesi richiede un numero di operazioni dell’ordine di $N\log N$.

Per seguire nel tempo lo spostamento di un solo punto conviene usare la (3). Prolungando il profilo per riflessione dispari a ciascun estremo, si ottiene una sequenza periodica che si può conservare in una memoria circolare di $2N$ celle. Se a ogni passo l’onda avanza di una cella, bastano due letture e l’aggiornamento degli indici per ricavare il nuovo spostamento nel punto scelto. Per ricostruire tutto il profilo occorre ripetere il calcolo in ciascun punto. Una memoria circolare e una media fra campioni adiacenti intervengono anche nel procedimento proposto nel 1983 da Kevin Karplus e Alex Strong per simulare una corda smorzata.

Un terzo metodo sostituisce le derivate della (2) con differenze finite centrate. Lo spostamento in un punto si ricava da quello al passo precedente e dai valori correnti nel punto e nei due adiacenti. Come mostrarono Richard Courant, Kurt Friedrichs e Hans Lewy nel 1928, una condizione necessaria per la convergenza di questo schema è che in un passo di durata $h$ l’onda percorra al più la distanza fra due punti consecutivi, ossia $vh \leq a$.

Al tempo considerato la soluzione della (2) in un punto può dipendere dai dati iniziali su un intervallo di lunghezza $2vt$ centrato in quel punto. Nello schema a differenze finite ciascun passo estende di una sola cella per lato l’intervallo dei dati che concorrono al calcolo. Se una parte dell’intervallo richiesto dalla soluzione esatta resta esclusa anche al limite, basta modificare i dati iniziali in quella parte per ottenere due soluzioni diverse che lo schema numerico non può distinguere.

Un vincolo analogo vale per una catena di qubit in cui le porte agiscono soltanto su singoli qubit o su coppie adiacenti. Dopo $d$ strati, le statistiche di una misura su un solo qubit dipendono unicamente dallo stato iniziale ridotto ai qubit che distano da esso al più $d$ posizioni.

## Problema: Riflessione e trasmissione fra corde di densità diversa {#giunzione}

Due corde di densità lineari $\mu_1$ e $\mu_2$, soggette alla stessa tensione, sono unite nell’origine da un nodo di massa trascurabile. Sulla prima incide un’onda sinusoidale di ampiezza unitaria. Si determinino le ampiezze dell’onda riflessa e di quella trasmessa e si verifichi il bilancio delle potenze medie alla giunzione.

```svolgimento
In regime sinusoidale il nodo oscilla alla pulsazione $\omega$ dell’onda incidente, comune alle tre onde. Nelle due corde i numeri d’onda valgono rispettivamente $k_1 = \omega/v_1$ e $k_2 = \omega/v_2$. Omettendo il fattore temporale comune $e^{-i\omega t}$ e indicando con la lettera t l’ampiezza di trasmissione si ha

$$u = e^{ik_1x} + r\,e^{-ik_1x} \text{ per } x < 0, \quad u = t\,e^{ik_2x} \text{ per } x > 0.$$

La continuità dello spostamento alla giunzione fornisce la prima equazione per le ampiezze. La seconda esprime l’equilibrio delle forze trasversali sul nodo, che ha massa trascurabile. Per piccole pendenze le due forze sono proporzionali alle pendenze dei tratti adiacenti, con segni opposti perché le corde tirano il nodo in versi opposti. A parità di tensione, l’equilibrio richiede quindi che anche la derivata spaziale sia continua. Ne risulta il sistema

$$1 + r = t, \quad k_1(1 - r) = k_2t,$$

da cui si ricavano le ampiezze

$$r = \frac{k_1 - k_2}{k_1 + k_2}, \quad t = \frac{2k_1}{k_1 + k_2}.$$

La potenza media trasportata da un’onda sinusoidale di ampiezza $A$ si ottiene moltiplicando la densità lineare media di energia per la velocità di propagazione ed è proporzionale a $\mu v\omega^2|A|^2$. Poiché $\mu v = \tau/v = \tau k/\omega$, a tensione e pulsazione fissate il fattore che dipende dalla corda e dall’ampiezza è $k|A|^2$. Per le onde riflessa e trasmessa la somma dei due contributi vale, a meno del fattore comune,

$$k_1r^2 + k_2t^2 = \frac{k_1(k_1 - k_2)^2 + 4k_1^2k_2}{(k_1 + k_2)^2} = \frac{k_1(k_1 + k_2)^2}{(k_1 + k_2)^2} = k_1,$$

che coincide con il valore relativo all’onda incidente. L’ampiezza trasmessa può dunque superare l’unità quando la seconda corda è meno densa, senza che la potenza trasmessa superi quella incidente.

Aumentando la densità della seconda corda a tensione costante, $k_2$ cresce e il coefficiente di riflessione $r$ tende a $-1$, come per un estremo fisso. Per corde di uguale densità la riflessione si annulla. Nella lezione M.6 si ritroveranno le stesse condizioni di continuità per la funzione d’onda di un elettrone che incontra un gradino finito di potenziale, se la massa dell’elettrone è la stessa nelle due regioni.
```

## Problema: Velocità di fase e di gruppo per tre leggi di dispersione {#mezzi}

Si calcolino le velocità di fase e di gruppo per la catena di perline nei casi $ka = \pi/2$ e $ka = \pi$, per onde di gravità di lunghezza d’onda pari a 100 metri in acqua profonda e per onde con relazione di dispersione $\omega = Ck^2$.

```svolgimento
Per la catena, fra il limite delle grandi lunghezze d’onda e il primo massimo della (8), la velocità di fase è $2\omega_0\sin(ka/2)/k$. Derivando la (8) si ottiene la velocità di gruppo $\omega_0a\cos(ka/2)$. La tabella riporta le due velocità in unità di $v = \omega_0a$, con i valori limite nella prima riga.

| $ka$ | Velocità di fase | Velocità di gruppo |
|---|---|---|
| vicino a $0$ | $v$ | $v$ |
| $\pi/2$ | $0{,}900\,v$ | $0{,}707\,v$ |
| $\pi$ | $0{,}637\,v$ | $0$ |

Per $ka = \pi$ ogni coppia di perline adiacenti oscilla in opposizione di fase. La pulsazione è massima e la derivata rispetto al numero d’onda si annulla. Un pacchetto centrato su questo valore ha quindi velocità di gruppo nulla, pur potendosi deformare per effetto della dispersione.

Per le onde di gravità in acqua profonda la relazione $\omega = \sqrt{gk}$ dà

$$\frac{\omega}{k} = \sqrt{\frac{g}{k}}, \quad \frac{d\omega}{dk} = \frac{1}{2}\sqrt{\frac{g}{k}}.$$

Ponendo $k = 2\pi/100$ per metro e $g = 9{,}81$ metri al secondo quadrato, si ottengono rispettivamente 12,5 e 6,2 metri al secondo. Una cresta attraversa quindi il pacchetto dalla parte posteriore a quella anteriore. In acqua profonda, per un pacchetto a banda stretta, l’energia si propaga alla velocità di gruppo.

Se $\omega = Ck^2$, la velocità di fase vale $Ck$ e quella di gruppo $2Ck$. In questo caso il centro del pacchetto supera le singole creste, come accade per un elettrone libero con $C = \hbar/2m$.
```

## Problema: Energia delle armoniche di una corda pizzicata al centro {#energia_corda}

Una corda tesa fra due estremi fissi viene sollevata nel punto medio di un’altezza $h$ piccola rispetto alla lunghezza $L$ e rilasciata da ferma. Si calcoli l’energia iniziale a partire dall’allungamento della corda e la si confronti con la somma delle energie dei modi. Si determini infine la frazione di energia che spetta al modo fondamentale.

```svolgimento
All’istante del rilascio l’energia cinetica è nulla. Il profilo triangolare ha pendenza $2h/L$ nella prima metà della corda e $-2h/L$ nella seconda. L’energia potenziale vale dunque

$$E = \frac{\tau}{2}\int_0^L\left(\frac{\partial u}{\partial x}\right)^2dx = \frac{\tau}{2}\,\frac{4h^2}{L^2}\,L = \frac{2\tau h^2}{L}.$$

Come si è ricavato nella lezione A.4, i coefficienti di Fourier del profilo iniziale hanno modulo $b_n = 8h/(\pi^2n^2)$ per $n$ dispari e si annullano per $n$ pari. Sostituendo nella (7) le pulsazioni $\omega_n = n\pi v/L$ e usando $v^2 = \tau/\mu$, per ciascun modo di indice $n$ dispari si ottiene

$$E_n = \frac{\mu L}{4}\,\frac{n^2\pi^2\tau}{\mu L^2}\,\frac{64h^2}{\pi^4n^4} = \frac{16\,\tau h^2}{\pi^2L}\,\frac{1}{n^2}.$$

Restano da sommare i contributi degli indici dispari. Poiché la somma dei reciproci dei loro quadrati vale $\pi^2/8$, si ha

$$\sum_{n} E_n = \frac{16\,\tau h^2}{\pi^2L}\,\frac{\pi^2}{8} = \frac{2\tau h^2}{L},$$

in accordo con il calcolo dell’energia di allungamento. Dividendo il contributo del modo fondamentale per l’energia totale si ottiene $8/\pi^2$, circa l’81%. Il terzo modo contribuisce per un nono di questa frazione, circa il 9% del totale.

L’uguaglianza dei due risultati esprime la relazione di Parseval per la derivata spaziale di $u$ all’istante del rilascio. La scomposizione in modi ha un analogo nel calcolo dell’energia media di uno stato quantistico. In quel caso si sommano le energie dei livelli, ciascuna moltiplicata per la probabilità di ottenere il valore corrispondente in una misura.
```
