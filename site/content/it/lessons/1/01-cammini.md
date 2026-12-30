---
titolo: Interferenza e ampiezze di probabilità
obiettivo: Ricostruire l’origine dell’interpretazione probabilistica dell’onda e ricavare le probabilità di uscita di un interferometro in funzione della fase relativa.
simbolo: fenditure
slide: 96
fonti: M. Planck, Zur Theorie des Gesetzes der Energieverteilung im Normalspectrum, 1900 | M. Born, Zur Quantenmechanik der Stoßvorgänge, 1926 | C. Davisson, L. H. Germer, Diffraction of Electrons by a Crystal of Nickel, 1927 | P. G. Merli, G. F. Missiroli, G. Pozzi, On the Statistical Aspect of Electron Interference Phenomena, 1976 | Mermin, §1.6 | Haroche, Raimond, §2.2
---
Quando si inviano elettroni uno alla volta verso due fenditure, ogni arrivo lascia sullo schermo una traccia localizzata. Con l’accumularsi delle tracce si distinguono fasce in cui gli arrivi sono frequenti e fasce in cui sono rari. La posizione dei massimi dipende dalla differenza di fase fra i contributi delle due fenditure, come per le onde luminose studiate in A.1. Per confrontare la previsione teorica con la frazione di tracce che cade in una data regione dello schermo, occorre calcolare la probabilità che vi giunga un singolo elettrone.

## Quanti di energia, onde di materia e interpretazione di Born {#storia}

Nell’ottobre del 1900 Max Planck propose una formula per lo spettro della radiazione di corpo nero. Nella deduzione che ne presentò in dicembre, suddivise l’energia di un insieme di oscillatori di frequenza $\nu$ in elementi di grandezza $h\nu$, dove $h$ è la costante che porta il suo nome. La suddivisione gli permise di contare le possibili distribuzioni degli elementi di energia fra gli oscillatori.

Nel 1905 Albert Einstein attribuì alla radiazione stessa una struttura discreta e ne ricavò la relazione fra la frequenza della luce incidente e l’energia massima degli elettroni emessi per effetto fotoelettrico. Rimaneva da conciliare lo scambio di energia in quanti con la descrizione ondulatoria della propagazione della luce, sulla quale si fondava la teoria dell’interferenza.

Fra il 1923 e il 1924 Louis de Broglie estese alla materia la relazione fra proprietà corpuscolari e ondulatorie. Indicando con $p$ il modulo della quantità di moto di una particella, le associò un’onda di lunghezza

$$\lambda = \frac{h}{p}.$$

Nel 1926 Erwin Schrödinger formulò l’equazione che descrive la propagazione delle onde di materia. Per l’elettrone propose inizialmente di interpretare la densità associata all’onda come una distribuzione continua di carica.

Nello stesso anno Max Born studiò la diffusione di elettroni da parte di un atomo. Nell’interpretazione che propose, il quadrato del modulo dell’ampiezza dell’onda diffusa in una data direzione misura la **probabilità** relativa di osservare l’elettrone in quella direzione.

Nell’esperimento di Clinton Davisson e Lester Germer del 1927, un fascio di elettroni incideva su un cristallo di nichel. Nota la quantità di moto degli elettroni, la lunghezza d’onda di de Broglie calcolata con la (1) permetteva di prevedere le direzioni dei massimi di diffrazione, in accordo con le osservazioni. La regola di Born consentiva di interpretare le intensità relative in termini delle frequenze con cui si rivelavano gli elettroni nelle diverse direzioni.

La formazione delle frange a partire da singoli eventi fu documentata a Bologna da Pier Giorgio Merli, Gian Franco Missiroli e Giulio Pozzi. Nel loro esperimento un biprisma montato su un microscopio elettronico sovrapponeva due parti dell’onda associata a ciascun elettrone. Le registrazioni successive, descritte in un lavoro inviato nel 1974 all’*American Journal of Physics* e pubblicato nel 1976, mostravano come dalle tracce isolate emergesse la figura di interferenza.

```figura nome=frange
Nella simulazione ogni punto corrisponde a un arrivo sullo schermo posto oltre le due fenditure. Nell’ultimo fotogramma la curva rappresenta la distribuzione teorica da cui si sono estratte le posizioni dei punti.
```

## Interferenza fra due cammini {#regola}

Si consideri un apparato in cui due cammini conducono a una stessa uscita. Nel modello classico ogni particella segue uno solo dei due cammini. Poiché i due modi di raggiungere l’uscita si escludono a vicenda, la probabilità che vi giunga la particella è la somma delle probabilità $p_1$ e $p_2$ di arrivarvi rispettivamente per il primo e per il secondo cammino.

Nella descrizione quantistica a ciascun percorso si associa un numero complesso, detto **ampiezza di probabilità**. Se i due contributi sono coerenti e confluiscono nello stesso stato finale, si sommano le ampiezze $A_1$ e $A_2$ dei due percorsi. Applicando alla somma la regola di Born si ottiene

$$P = |A_1 + A_2|^2 = |A_1|^2 + |A_2|^2 + 2\,|A_1|\,|A_2| \cos\varphi,$$

dove la **fase relativa** $\varphi$ è la differenza fra gli argomenti delle due ampiezze. I primi due addendi danno la probabilità di rivelazione in assenza di interferenza. Il terzo, detto **termine di interferenza**, accresce o riduce tale probabilità secondo il segno del coseno. Perché i due contributi si cancellino del tutto, le ampiezze devono avere lo stesso modulo e fasi che differiscono di mezzo giro.

## Probabilità alle uscite dell’interferometro di Mach e Zehnder {#interferometro}

Nell’interferometro di Mach e Zehnder un primo divisore di fascio prepara una sovrapposizione dei due cammini, lungo uno dei quali si introduce uno sfasamento regolabile. Un secondo divisore ricombina le ampiezze prima della rivelazione. Indicati i cammini con $\ket{0}$ e $\ket{1}$, si scelgono le fasi in modo da rappresentare ciascun divisore bilanciato con la porta di Hadamard H,

$$H\ket{0} = \frac{\ket{0} + \ket{1}}{\sqrt{2}}, \quad H\ket{1} = \frac{\ket{0} - \ket{1}}{\sqrt{2}}.$$

Il segno meno nella seconda delle (3) rende ortogonali i due vettori di uscita. Poiché entrambi hanno norma uno, il divisore conserva la norma di qualunque sovrapposizione in ingresso e quindi la probabilità totale. Lungo il cammino 1 si introduce lo sfasamento moltiplicando la sola ampiezza di quel cammino per $e^{i\varphi}$.

Per una particella che entra in $\ket{0}$, lo stato immediatamente prima del secondo divisore è $(\ket{0} + e^{i\varphi}\ket{1})/\sqrt{2}$. Applicando la (3) a ciascun termine e raccogliendo i contributi diretti alla medesima uscita si ottiene

$$\frac{1 + e^{i\varphi}}{2}\ket{0} + \frac{1 - e^{i\varphi}}{2}\ket{1}.$$

Le probabilità di rivelazione alle due uscite si ricavano dai moduli quadrati dei rispettivi coefficienti,

$$P(0) = \frac{1 + \cos\varphi}{2}, \quad P(1) = \frac{1 - \cos\varphi}{2}.$$

```figura nome=interferometro
L’altezza di ciascuna colonna indica la probabilità di rivelazione per particella incidente. Con uno sfasamento di 90° e con entrambi i cammini aperti, ciascuna uscita riceve metà del fascio. Se si chiude un cammino, metà del fascio viene assorbita. Le particelle rimaste si ripartiscono ancora in parti uguali fra le due uscite, per cui a ciascuna giunge un quarto del fascio incidente.
```

Il primo programma simula uno sfasamento di 180°. Per esaminare la ricombinazione nella scheda **Interferenza** si torni all’inizio con «Da capo» e si avanzi con «Passo» fino alla seconda porta H. All’uscita 0 i contributi hanno lo stesso modulo e segno opposto, per cui la loro somma è nulla. All’uscita 1 il secondo divisore cambia nuovamente il segno del contributo proveniente dal cammino 1 e le due ampiezze si sommano in fase.

```esempio vista=interference
// Simula un interferometro con uno sfasamento di 180 gradi fra i cammini.

// Gli stati 0 e 1 del qubit rappresentano i due cammini.
qubit q;
// Il bit registra quale rivelatore ha segnalato l’arrivo.
bit c;
// Il primo divisore assegna ampiezze uguali ai due cammini.
h q;
// La porta di fase cambia il segno dell’ampiezza del cammino 1.
p(pi) q;
// Il secondo divisore ricombina le ampiezze.
h q;
// La misura dà con certezza l’uscita 1.
c = measure q;
```
```uscita
1 1
```

Fra i due divisori una misura del cammino darebbe probabilità 1/2 per ciascun percorso, sia prima sia dopo la porta di fase. Nel programma i cammini si ricombinano senza che si sia eseguita questa misura. Dalla (5) si ricava che la differenza fra le probabilità di uscita è il coseno dello sfasamento.

Nel secondo programma lo sfasamento è di 90°. I due contributi a ciascuna uscita sono ora perpendicolari nel piano complesso, per cui il termine di interferenza della (2) si annulla e le due uscite sono equiprobabili.

```esempio vista=interference
// Ripete il calcolo con uno sfasamento di 90 gradi.

// Lo stato iniziale del qubit rappresenta l’ingresso 0.
qubit q;
// Il bit registra l’uscita dell’interferometro.
bit c;
// Il primo divisore prepara una sovrapposizione uniforme dei due cammini.
h q;
// La fase dell’ampiezza del cammino 1 aumenta di un quarto di giro.
p(pi/2) q;
// Il secondo divisore ricombina le ampiezze.
h q;
// In media ciascun rivelatore registra metà degli arrivi.
c = measure q;
```
```uscita
0 1/2
1 1/2
```

Nell’esperimento delle due fenditure la differenza di lunghezza fra i percorsi varia con la posizione sullo schermo. Anche la fase relativa varia quindi da un punto all’altro e la (2), applicata alle ampiezze che giungono in ciascun punto, dà il profilo delle frange.

Si mantengano fisse la lunghezza d’onda e la geometria delle fenditure e si vari l’angolo fra gli stati che il rivelatore assume al passaggio della particella per l’una o per l’altra fenditura. Per ciascuna delle tre regolazioni a 0°, 45° e 90° si azzeri il conteggio e si simulino 10 000 arrivi. Si confrontino le frequenze relative con la curva teorica e si osservi come varia il contrasto delle frange.

```esperimento nome=fenditure
```

## Divisori di fascio e transizioni probabilistiche classiche {#classico}

Per confrontare il circuito con un processo probabilistico classico, si supponga che ciascun divisore scelga a caso, con uguale probabilità, una delle due uscite, indipendentemente dall’ingresso. La matrice stocastica che trasforma le probabilità di ingresso in quelle di uscita è

$$S = \frac{1}{2}\pmatrix{1 & 1 \\ 1 & 1},$$

le cui colonne coincidono perché le due uscite sono equiprobabili per entrambi gli ingressi. Dopo il primo divisore la distribuzione è $(1/2, 1/2)$ e il secondo la lascia invariata. In questo modello basta che un percorso abbia probabilità positiva perché la sua uscita sia accessibile, dato che tutti i contributi alla probabilità sono non negativi.

Nell’interferometro senza sfasamento, invece, due applicazioni successive di H riportano la particella con certezza all’uscita corrispondente all’ingresso, poiché i contributi all’altra uscita si cancellano. Negli algoritmi quantistici la scelta delle fasi permette di ridurre in modo analogo la probabilità di determinati esiti a favore di altri.

Se lungo i due cammini si pone un rivelatore, il contrasto delle frange dipende dall’angolo fra i due stati che il rivelatore può assumere. In 1.4 si ricaverà questa dipendenza e si vedrà quando le probabilità di uscita dell’interferometro coincidono con quelle previste dalla matrice (6).

## Esercizio: Sfasamento fra i cammini dell’interferometro {#tre_su_quattro}

Si modifichi l’angolo della porta di fase affinché la probabilità di rivelazione all’uscita 0 sia pari a 3/4.

```inizio
qubit q;
bit c;
h q;
// Si modifichi lo sfasamento fra i due cammini.
p(pi) q;
h q;
c = measure q;
```
```soluzione confronta=uscita
qubit q;
bit c;
h q;
// Per uno sfasamento di 60 gradi il coseno vale 1/2 e la (5) dà probabilità 3/4 all’uscita 0.
p(pi/3) q;
h q;
c = measure q;
```
```sbagliata
qubit q;
bit c;
h q;
p(pi/4) q;
h q;
c = measure q;
```
```suggerimento
Si ponga la probabilità dell’uscita 0 uguale a 3/4 nella prima delle (5). Moltiplicando entrambi i membri per due si ottiene $1 + \cos\varphi = 3/2$.
```
```suggerimento
Il coseno assume il valore $1/2$ per un angolo di 60 gradi, che in radianti si scrive `pi/3` nel programma.
```
