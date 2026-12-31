---
titolo: Lo spin
obiettivo: Ricavare la precessione di uno spin in un campo magnetico, calcolare la probabilità di transizione in presenza di un campo rotante e applicare il risultato al controllo di un qubit.
simbolo: magnete
fonti: G. E. Uhlenbeck, S. Goudsmit, Ersetzung der Hypothese vom unmechanischen Zwang, 1925 | L. H. Thomas, The Motion of the Spinning Electron, 1926 | W. Pauli, Zur Quantenmechanik des magnetischen Elektrons, 1927 | I. I. Rabi, Space Quantization in a Gyrating Magnetic Field, 1937 | I. I. Rabi, J. R. Zacharias, S. Millman, P. Kusch, A New Method of Measuring Nuclear Magnetic Moment, 1938 | F. Bloch, Nuclear Induction, 1946 | N. F. Ramsey, A New Molecular Beam Resonance Method, 1949 | R. P. Feynman, F. L. Vernon, R. W. Hellwarth, Geometrical Representation of the Schrödinger Equation for Solving Maser Problems, 1957 | H. Rauch e altri, Verification of Coherent Spinor Rotation of Fermions, 1975 | S. A. Werner, R. Colella, A. W. Overhauser, C. F. Eagen, Observation of the Phase Shift of a Neutron Due to Precession in a Magnetic Field, 1975 | S. L. Braunstein e altri, Separability of Very Noisy Mixed States and Implications for NMR Quantum Computing, 1999 | Halliday, Resnick, Walker, §§11.9, 28.7, 28.8, 40.2, 40.3 | Zee, pp. 244–260 | Haroche, Raimond, §3.3
---
Nel 1925 l’interpretazione degli spettri atomici richiedeva che a ogni elettrone si assegnasse, oltre ai numeri quantici del moto orbitale, un numero quantico con due soli valori possibili. Ralph Kronig propose di ricondurre questa duplicità a una rotazione dell’elettrone su sé stesso, ma rinunciò a pubblicare l’ipotesi dopo averne discusso con Wolfgang Pauli. Nell’ottobre dello stesso anno George Uhlenbeck e Samuel Goudsmit attribuirono all’elettrone un momento angolare intrinseco, con proiezioni di modulo $\hbar/2$, e un momento magnetico a esso proporzionale.

Il calcolo dell’interazione fra il momento magnetico e il moto orbitale dava per la separazione delle righe spettrali un valore doppio di quello osservato. Nel 1926 Llewellyn Thomas ricondusse la discrepanza a un effetto relativistico. L’anno seguente Pauli formulò la teoria dello *spin* in termini di operatori che agiscono su uno spazio di dimensione due. La dinamica dello spin in un campo magnetico offre così un modello per studiare il controllo di altri sistemi a due livelli, fra i quali il transmon della lezione M.8.

## Precessione di Larmor di un dipolo magnetico {#giroscopio}

Si consideri un corpo il cui momento magnetico sia proporzionale al momento angolare $\mathbf{s}$ secondo la relazione $\boldsymbol{\mu} = \gamma\mathbf{s}$. In un campo magnetico uniforme e costante $\mathbf{B}$ il momento delle forze è il prodotto vettoriale del momento magnetico per il campo. L’equazione del moto del momento angolare assume quindi la forma

$$\frac{d\mathbf{s}}{dt} = \gamma\,\mathbf{s} \times \mathbf{B}.$$

La derivata è perpendicolare sia a $\mathbf{s}$ sia a $\mathbf{B}$, per cui si conservano il modulo del momento angolare e la sua proiezione lungo il campo. Se il momento angolare ha una componente trasversale, l’estremo del vettore descrive una circonferenza attorno alla direzione del campo. La pulsazione di Larmor $\omega_0 = \gamma B$ è indipendente dall’inclinazione del vettore e il segno del rapporto giromagnetico $\gamma$ determina il verso della **precessione**. Il rapporto $\gamma/2\pi$, espresso in valore assoluto, vale 28,0 gigahertz per tesla nel caso dell’elettrone e 42,6 megahertz per tesla in quello del protone.

## Spettro delle componenti del momento angolare {#due_valori}

Nella teoria quantistica le componenti del momento angolare sono i generatori delle rotazioni attorno ai tre assi coordinati. La dipendenza di una rotazione composta dall’ordine delle rotazioni elementari, studiata nella lezione A.8, si esprime nelle relazioni di commutazione fra i generatori. Per la regola di Dirac si ritrovano le parentesi di Poisson della lezione M.1 moltiplicate per $i\hbar$,

$$[S_x, S_y] = i\hbar S_z, \quad [S_y, S_z] = i\hbar S_x, \quad [S_z, S_x] = i\hbar S_y.$$

Fissato il valore del momento angolare totale, lo spettro di una componente si estende da $-j\hbar$ a $j\hbar$ a intervalli di $\hbar$, con $2j$ intero non negativo. Il primo problema ricava questa quantizzazione dalle (2) con un metodo analogo a quello della lezione M.8. Per il momento angolare orbitale $j$ assume soltanto valori interi, mentre per lo spin sono ammessi anche valori semiinteri. L’elettrone, il protone e il neutrone hanno tutti $j = 1/2$. Nella base degli autovettori della terza componente, con un’opportuna scelta delle fasi, gli operatori sono le matrici di Pauli moltiplicate per $\hbar/2$,

$$S_x = \frac{\hbar}{2}X, \quad S_y = \frac{\hbar}{2}Y, \quad S_z = \frac{\hbar}{2}Z.$$

Lungo un versore $\mathbf{n}$ la componente dello spin è $\frac{\hbar}{2}\,\mathbf{n} \cdot \boldsymbol{\sigma}$ e ha autovalori $\pm\hbar/2$. Se si prepara lo stato con proiezione positiva lungo $\mathbf{n}$ e si misura la componente lungo un asse inclinato di un angolo $\theta$ rispetto al primo, la probabilità del risultato positivo è $\cos^2(\theta/2)$. La media dei due possibili esiti, ponderata con le rispettive probabilità, vale $\frac{\hbar}{2}\cos\theta$ e varia quindi con continuità al variare dell’inclinazione.

## Evoluzione dei valori medi in un campo costante {#precessione}

L’energia di interazione di un dipolo magnetico con il campo è $-\boldsymbol{\mu} \cdot \mathbf{B}$. Per un campo diretto lungo l’asse $z$ si ottengono l’hamiltoniana e l’operatore di evoluzione

$$H = -\frac{\hbar\omega_0}{2}\,Z, \quad U(t) = e^{i\omega_0tZ/2}.$$

La differenza fra l’energia del secondo stato della base e quella del primo è $\hbar\omega_0$. L’operatore di evoluzione descrive una rotazione attorno all’asse $z$ di angolo $-\omega_0t$.

Per ricavare il moto dei valori medi si applichi il teorema di Ehrenfest a ciascuna componente dello spin. Poiché l’hamiltoniana è lineare in queste componenti, per le (2) anche i tre commutatori con l’hamiltoniana sono combinazioni lineari delle stesse componenti. Le derivate delle medie dipendono quindi soltanto dalle medie stesse e soddisfano l’equazione classica (1).

```figura nome=precessione
Il vettore dei valori medi forma con il campo un angolo di 60 gradi. Durante la precessione il suo estremo descrive una circonferenza su un piano perpendicolare al campo.
```

Nell’esempio della figura le probabilità dei due esiti di una misura lungo il campo restano pari a 3/4 e 1/4 durante l’intera precessione. Le componenti trasversali del valore medio oscillano alla frequenza di Larmor. Quando la precessione di molti spin avviene in fase, la magnetizzazione trasversale risultante induce in una bobina una tensione alternata.

Nel 1946 i gruppi di Felix Bloch e di Edward Purcell osservarono indipendentemente la risonanza magnetica dei nuclei. Nei tomografi a risonanza magnetica che operano a 3 tesla, la frequenza di Larmor dei protoni dell’acqua è circa 128 megahertz.

## Periodicità dello spinore e interferometria neutronica {#due_giri}

Quando $\omega_0t = 2\pi$, il vettore dei valori medi ha compiuto un giro, mentre per l’operatore di evoluzione la (4) dà $U = -I$. Il vettore a due componenti che rappresenta lo stato, detto *spinore*, cambia dunque segno e torna al valore iniziale dopo due giri. Per il primo postulato della lezione M.9, il segno comune alle due componenti è irrilevante per qualunque misura sullo spin isolato. Se però la rotazione avviene lungo uno solo dei due cammini di un interferometro, il cambiamento di segno modifica la fase relativa delle ampiezze che si ricombinano all’uscita.

Nel 1975 i gruppi di Helmut Rauch e di Samuel Werner realizzarono questo confronto mediante un interferometro a cristallo di silicio. Un fascio di neutroni veniva separato in due fasci coerenti, dei quali uno solo attraversava il campo magnetico prima della ricombinazione. Si consideri, per un interferometro ideale con uguali ampiezze lungo i due cammini, l’uscita che in assenza di campo riceve l’intero fascio. Normalizzata al suo valore massimo, l’intensità a questa uscita è

$$I(\theta) = \frac{1}{2}\left(1 + \cos\frac{\theta}{2}\right),$$

dove $\theta$ è l’angolo di precessione. L’intensità a questa uscita si annulla dopo un giro e torna al massimo dopo due. Una misura del 1978 diede per il periodo angolare 716,8 gradi con un’incertezza di 3,8 gradi, in accordo con la previsione di 720 gradi.

```figura nome=giri
Dopo un giro, la direzione dello spin vista dall’alto è quella iniziale e l’intensità è minima. Dopo due giri si ritrovano sia la direzione iniziale sia il massimo di intensità.
```

## Risonanza e oscillazioni di Rabi {#risonanza}

Il campo costante conserva le popolazioni dei due livelli della (4). Per indurre transizioni fra questi livelli, Isidor Rabi studiò nel 1937 l’effetto di un secondo campo, perpendicolare al primo e rotante nel piano trasversale. Scegliendo il verso di rotazione concorde con la precessione si ottiene

$$H = -\frac{\hbar\omega_0}{2}\,Z - \frac{\hbar\Omega}{2}\left(X\cos\omega t - Y\sin\omega t\right),$$

dove $\omega$ è la pulsazione del campo rotante e $\Omega$ la pulsazione di Rabi, proporzionale all’ampiezza del campo trasversale. Per descrivere il moto rispetto ad assi solidali con il campo rotante si sostituisca $\ket{\psi} = e^{i\omega tZ/2}\ket{\chi}$ nell’equazione di Schrödinger. Il campo trasversale ha ora direzione fissa e, per effetto della derivata del fattore di fase, alla pulsazione di Larmor si sottrae la pulsazione del campo rotante. Lo stato $\ket{\chi}$ evolve così secondo l’hamiltoniana indipendente dal tempo

$$H' = -\frac{\hbar}{2}\left(\delta Z + \Omega X\right), \quad \delta = \omega_0 - \omega.$$

Nel riferimento rotante la componente longitudinale è proporzionale allo scarto di pulsazione $\delta$. L’asse di rotazione ha direzione $(\Omega, 0, \delta)$ e il modulo della velocità angolare vale $\sqrt{\Omega^2 + \delta^2}$. Per trovare la probabilità di osservare lo stato $\ket{1}$ a partire da $\ket{0}$ basta calcolare il modulo quadrato dell’elemento fuori diagonale dell’operatore di evoluzione. Il ritorno al sistema di laboratorio ne modifica soltanto la fase, per cui

$$P_1(t) = \frac{\Omega^2}{\Omega^2 + \delta^2}\,\sin^2\frac{\sqrt{\Omega^2 + \delta^2}\;t}{2}.$$

Nella (8) lo scarto dalla risonanza ha lo stesso ruolo della differenza di energia fra gli stati localizzati nelle due buche asimmetriche di M.7. Alla risonanza, per $\delta = 0$, l’asse di rotazione giace nel piano trasversale e il trasferimento è completo dopo un tempo $\pi/\Omega$. Quando $\delta = 3\Omega$, il fattore che moltiplica il quadrato del seno vale un decimo. Per quanto si prolunghi l’impulso, la probabilità di transizione non può superare questo valore.

```figura nome=spirale
Nel riferimento del laboratorio la traiettoria dello spin combina la precessione attorno al campo statico e la rotazione indotta dal campo trasversale. Nella figura la pulsazione di Larmor è dieci volte quella di Rabi.
```

Nel 1938 Rabi e collaboratori individuarono le frequenze di risonanza di nuclei atomici osservando la diminuzione dell’intensità di un fascio molecolare al variare del campo statico. Nel controllo di un qubit si impiega un impulso risonante di durata $t$ per realizzare una rotazione di angolo $\Omega t$ attorno a un asse del piano trasversale scelto mediante la fase dell’impulso. Per uno spin elettronico in un campo di 0,18 tesla la frequenza di risonanza è circa 5 gigahertz. Un campo rotante di 36 microtesla provoca l’inversione dello spin in circa mezzo microsecondo.

Nell’esperimento si confrontino, a parità di durata dell’impulso, le probabilità di transizione alla risonanza e per uno scarto pari al triplo della pulsazione di Rabi. Si vari poi la durata per distinguere il valore istantaneo della probabilità dal massimo raggiungibile.

```esperimento nome=risonanza
```

## Sistemi a due livelli e metodo di Ramsey {#universale}

Le matrici $I$, $X$, $Y$ e $Z$ formano una base reale dello spazio delle matrici hermitiane di ordine due. L’hamiltoniana di qualsiasi sistema confinato a due livelli ammette pertanto la rappresentazione

$$H = E_0I - \frac{\hbar}{2}\,\boldsymbol{\omega} \cdot \boldsymbol{\sigma},$$

dove il termine proporzionale all’identità introduce una fase comune alle due ampiezze e il vettore $\boldsymbol{\omega}$ determina l’asse e la velocità angolare della rotazione sulla sfera di Bloch. Nel 1957 Richard Feynman, Frank Vernon e Robert Hellwarth svilupparono questa rappresentazione geometrica nello studio del maser. La tabella indica, per quattro sistemi, le grandezze che determinano la differenza di energia fra gli stati della base e l’accoppiamento fra essi.

| Sistema | $\ket{0}$ e $\ket{1}$ | Componente lungo $z$ | Componente lungo $x$ |
|---|---|---|---|
| Spin | proiezione positiva e negativa | campo statico | campo trasversale nel riferimento rotante |
| Doppia buca, lezione M.7 | stati localizzati a sinistra e a destra | dislivello fra i fondi | accoppiamento per effetto tunnel |
| Transmon, lezione M.8 | stato fondamentale e primo stato eccitato | separazione fra i livelli | impulso a microonde |
| Interferometro, modulo 1 | primo e secondo cammino | differenza di cammino ottico | specchio semiriflettente |

Per misurare lo scarto fra la frequenza di una sorgente e quella di una transizione, Norman Ramsey propose nel 1949 di separare due brevi interazioni con la sorgente mediante un intervallo di evoluzione libera. Il primo impulso ruota di un quarto di giro il vettore di Bloch e lo porta sul piano equatoriale. Durante l’intervallo $T$ lo spin accumula rispetto alla sorgente uno sfasamento $\delta T$, al quale corrisponde nel riferimento rotante una rotazione di segno opposto.

Alla fine dell’intervallo i due livelli sono ancora equiprobabili. Il secondo impulso, con la stessa fase del primo nel riferimento rotante, converte lo sfasamento accumulato in una differenza di popolazione fra i livelli. Per impulsi di durata trascurabile si ottiene $P_1 = \cos^2(\delta T/2)$. Nel programma $\delta T = 2\pi/3$, per cui il secondo impulso porta la probabilità dell’esito 1 da 1/2 a 1/4.

```esempio vista=spheres
// Simula una misura di Ramsey con due impulsi separati da un intervallo di evoluzione libera.

// Il qubit rappresenta lo spin preparato nello stato 0.
qubit spin;
// Il primo impulso porta il vettore di Bloch sul piano equatoriale.
rx(pi/2) spin;
// Nel riferimento rotante lo scarto di frequenza produce una rotazione di un terzo di giro in senso negativo.
rz(-2 * pi / 3) spin;
// Il secondo impulso converte la fase accumulata in una differenza di popolazione.
rx(pi/2) spin;
```
```uscita
0 3/4
1 1/4
```

La distanza in frequenza fra il massimo centrale e il primo minimo diminuisce all’aumentare dell’intervallo di evoluzione libera. Negli orologi al cesio le misure di Ramsey permettono di regolare la frequenza di un oscillatore sulla transizione fra due livelli iperfini dello stato fondamentale del cesio 133. Dal 1967 la definizione del secondo si basa sul valore di 9 192 631 770 hertz assegnato alla frequenza di questa transizione in assenza di perturbazioni.

## Costo della simulazione di sistemi di spin {#classico}

Per uno spin isolato le tre componenti del vettore di Bloch determinano lo stato e la (1) ne descrive l’evoluzione. Per $N$ spin preparati in uno stato prodotto e privi di interazioni bastano quindi $3N$ numeri reali. Se le interazioni generano entanglement, i vettori dei singoli spin non determinano più lo stato complessivo. La rappresentazione di uno stato puro generico nella base di calcolo richiede $2^N$ ampiezze complesse, sebbene particolari famiglie di stati ammettano descrizioni più compatte.

Fra il 1998 e il 2001 diversi esperimenti di calcolo quantistico impiegarono come qubit gli spin dei nuclei di molecole in soluzione. In un campo di 3 tesla, a temperatura ambiente, la differenza fra le probabilità di occupazione dei due livelli di un protone è dell’ordine di un centomillesimo. Per interpretare i risultati importa quindi stabilire quanto lo stato iniziale dell’insieme dei nuclei si avvicini allo stato massimamente misto discusso nella lezione A.10.

Nel 1999 Samuel Braunstein e collaboratori dimostrarono che, per ogni numero fissato di qubit, tutti gli stati sufficientemente vicini allo stato massimamente misto sono separabili, ossia miscele di stati prodotto. Poiché le trasformazioni unitarie conservano la distanza dallo stato massimamente misto, negli esperimenti che soddisfacevano le ipotesi del teorema la separabilità era garantita per tutta l’evoluzione unitaria. Il costo di una simulazione classica dipende anche dal numero di componenti della miscela da seguire e dalle operazioni necessarie per aggiornarle.

## Problema: Autovalori di una componente del momento angolare {#momento}

Per una rappresentazione irriducibile di dimensione finita delle (2) si dimostri che gli autovalori di $S_z$ sono $m\hbar$ con $m = -j, -j + 1, \ldots, j$ e che $2j$ è un intero non negativo.

```svolgimento
Si scelgano le unità in modo che $\hbar = 1$. Per dimostrare che $S^2 = S_x^2 + S_y^2 + S_z^2$ commuta con tutte le componenti basta esaminare il commutatore con $S_z$, poiché le altre due relazioni si ottengono per permutazione ciclica. I termini $[S_x^2, S_z] = -i(S_xS_y + S_yS_x)$ e $[S_y^2, S_z] = i(S_xS_y + S_yS_x)$ si cancellano. Gli operatori hermitiani $S^2$ e $S_z$ ammettono dunque una base comune di autovettori. Si indichi con $\ket{m}$ un autovettore comune di norma unitaria con autovalori rispettivamente $\lambda$ e $m$.

Si introducano gli operatori $S_+ = S_x + iS_y$ e $S_- = S_x - iS_y$, l’uno aggiunto dell’altro. Sostituendo le definizioni e applicando le (2) si ricavano le identità

$$[S_z, S_\pm] = \pm S_\pm, \quad S_-S_+ = S^2 - S_z^2 - S_z.$$

Dalla prima identità segue che $S_+\ket{m}$, se diverso dal vettore nullo, è autovettore di $S_z$ con autovalore $m + 1$. La seconda identità ne dà la norma al quadrato, pari a $\lambda - m(m + 1)$. Analogamente, se $S_-\ket{m}$ è diverso dal vettore nullo, il suo autovalore è $m - 1$ e il quadrato della sua norma è $\lambda - m(m - 1)$.

Poiché il quadrato della norma non può diventare negativo, le applicazioni successive dell’operatore di innalzamento devono arrestarsi a un valore massimo $j$ per il quale $\lambda = j(j + 1)$. Analogamente, al valore minimo $m'$ deve valere $\lambda = m'(m' - 1)$. L’equazione $m'(m' - 1) = j(j + 1)$ ammette le radici $m' = -j$ e $m' = j + 1$. La seconda supera il massimo e va quindi esclusa. Poiché a ogni applicazione dell’operatore di abbassamento l’autovalore diminuisce di un’unità, la differenza $2j$ fra i due estremi è un intero non negativo.

L’operatore di abbassamento porta ciascun vettore della successione nel successivo, fino ad annullare quello di indice minimo. L’operatore di innalzamento ripercorre la successione in senso inverso, a meno dei fattori di normalizzazione. Il sottospazio generato da questi vettori è dunque invariante per entrambi gli operatori e per la componente lungo il terzo asse, quindi anche per le tre componenti del momento angolare. Per irriducibilità coincide con l’intero spazio della rappresentazione.

Nel caso orbitale la periodicità della funzione d’onda scalare rispetto all’angolo azimutale impone che $m$ sia intero. Per uno spin con $j = 1/2$, invece, una rotazione di un giro cambia il segno dello spinore, come si è verificato con la (4).
```

## Problema: Larghezza della frangia di Ramsey {#orologio}

Un impulso rettangolare di pulsazione di Rabi $\Omega$ e durata $\pi/\Omega$ inverte lo spin alla risonanza. Si determini il più piccolo scarto positivo $\delta$ per cui la probabilità di transizione si annulla. Si confronti il risultato con quello di due impulsi di Ramsey di durata trascurabile separati da un intervallo $T$ e si calcoli la distanza in hertz fra il massimo centrale e il primo zero per $T$ pari a mezzo secondo.

```svolgimento
Per $t = \pi/\Omega$ il primo zero della (8) si incontra quando $\sqrt{\Omega^2 + \delta^2}\,\pi/2\Omega = \pi$. Si ottiene così $\delta^2 = 3\Omega^2$, da cui lo scarto positivo espresso in funzione della durata dell’impulso è $\delta = \sqrt{3}\,\pi/t$.

Per la sequenza di Ramsey la probabilità $P_1 = \cos^2(\delta T/2)$ si annulla per la prima volta a $\delta = \pi/T$. A parità di durata complessiva, trascurando il tempo occupato dai due impulsi, la distanza fra il massimo centrale e il primo zero si riduce quindi di un fattore pari alla radice quadrata di tre, circa 1,73.

Passando dalla pulsazione alla frequenza mediante $\delta = 2\pi\,\Delta\nu$ si trova per la distanza fra il massimo centrale e il primo zero $\Delta\nu = 1/(2T)$. Per $T = 0{,}5$ secondi la distanza è un hertz, pari a circa $10^{-10}$ della frequenza di transizione del cesio.

A parità di larghezza della frangia, il centro si può localizzare con precisione crescente ripetendo la misura. Per prove indipendenti in condizioni stabili, l’incertezza statistica diminuisce in proporzione all’inverso della radice quadrata del numero di prove.

Si possono confrontare due strategie ideali a parità di tempo di evoluzione libera. Si preparino $N$ spin in una sovrapposizione di due configurazioni equiprobabili, una con tutti gli spin paralleli al campo e l’altra con tutti gli spin antiparalleli. Fra le due componenti si accumula una fase $N\delta T$. Con una misura collettiva appropriata la sensibilità locale alla fase migliora di un fattore $N$ rispetto a un singolo spin. Per spin indipendenti il miglioramento statistico è invece di un fattore $\sqrt{N}$. Nella stima della fase del modulo 5 l’accumulo della fase si ottiene ripetendo l’operazione unitaria.
```

## Problema: Rotazione dello spin in un fascio di neutroni non polarizzati {#neutroni}

Un neutrone di lunghezza d’onda pari a 0,18 nanometri attraversa una regione lunga un centimetro in cui il campo magnetico è uniforme. Si determini il campo necessario per una rotazione di un giro, assumendo per il modulo del rapporto giromagnetico $\gamma = 1{,}83 \cdot 10^8$ radianti al secondo per tesla e ponendo $h/m = 3{,}96 \cdot 10^{-7}$ metri quadrati al secondo. Si ricavi poi l’intensità all’uscita dell’interferometro per un fascio non polarizzato.

```svolgimento
Dalla relazione di de Broglie si ricava la velocità $v = h/(m\lambda) = (3{,}96 \cdot 10^{-7})/(1{,}8 \cdot 10^{-10}) = 2200$ metri al secondo, alla quale il neutrone percorre un centimetro in circa 4,5 microsecondi. Imponendo che l’angolo di precessione $\theta = \gamma Bt$ sia pari a un giro si ottiene

$$B = \frac{2\pi v}{\gamma\ell} = \frac{2\pi \cdot 2200}{1{,}83 \cdot 10^8 \cdot 0{,}01} \approx 7{,}55 \cdot 10^{-3} \text{ tesla}.$$

Assumendo per il campo magnetico terrestre un valore di 50 microtesla, il campo richiesto per un giro completo, pari a 7,55 millitesla, risulta circa 150 volte più intenso.

Si consideri dapprima lo stato $\ket{0}$ con proiezione positiva lungo il campo. Per la (4), l’ampiezza relativa al cammino che attraversa il campo acquista il fattore $e^{i\theta/2}$. Ricombinando i due cammini con uguali ampiezze si ottiene l’intensità normalizzata $|1 + e^{i\theta/2}|^2/4 = \frac{1}{2}(1 + \cos\frac{\theta}{2})$. Per la proiezione opposta il fattore è $e^{-i\theta/2}$ e il risultato rimane invariato. Se lo spin è preparato nella sovrapposizione $\alpha\ket{0} + \beta\ket{1}$, le due componenti ortogonali contribuiscono all’intensità con pesi $|\alpha|^2$ e $|\beta|^2$. Poiché la loro somma vale uno, si ritrova la (5).

Un fascio non polarizzato si può descrivere come una miscela in parti uguali dei due stati con proiezioni opposte lungo il campo. La media delle due intensità restituisce ancora la (5) e in particolare si annulla dopo un giro. La possibilità di osservare il cambiamento di segno richiede che rimanga coerente la sovrapposizione dei due cammini anche quando il fascio incidente è privo di polarizzazione.
```
