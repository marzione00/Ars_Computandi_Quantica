---
titolo: Dai quanti all’ampiezza di probabilità
obiettivo: Ricostruire l’origine dell’interpretazione probabilistica dell’onda e ricavare le probabilità di uscita di un interferometro in funzione della fase relativa.
simbolo: fenditure
slide: 96
fonti: M. Planck, Zur Theorie des Gesetzes der Energieverteilung im Normalspectrum, 1900 | M. Born, Zur Quantenmechanik der Stoßvorgänge, 1926 | C. Davisson, L. H. Germer, Diffraction of Electrons by a Crystal of Nickel, 1927 | P. G. Merli, G. F. Missiroli, G. Pozzi, On the Statistical Aspect of Electron Interference Phenomena, 1976 | Mermin, §1.6 | Haroche, Raimond, §2.2
---
Quando si inviano elettroni uno alla volta verso due fenditure, ogni arrivo lascia sullo schermo una traccia localizzata. Dopo molte rivelazioni, nella distribuzione delle tracce si riconoscono i massimi e i minimi della figura di interferenza. Come per le onde luminose della lezione A.1, la posizione dei massimi dipende dalla differenza di fase fra i due contributi. Per gli elettroni la grandezza da calcolare è la probabilità che una singola particella raggiunga una data regione dello schermo.

## Dai quanti di energia all’interpretazione di Born {#storia}

Nell’ottobre del 1900 Max Planck propose una formula per lo spettro della radiazione di corpo nero. Per dedurla, nel dicembre dello stesso anno, ripartì l’energia di un insieme di oscillatori di frequenza $\nu$ in elementi di grandezza $h\nu$, dove $h$ è la costante che porta il suo nome. Come si è visto nella parte sulle origini, la suddivisione interveniva nel conteggio dei modi di distribuire l’energia fra gli oscillatori.

Nel 1905 Albert Einstein attribuì alla radiazione stessa una struttura discreta e ne ricavò la relazione fra la frequenza della luce incidente e l’energia massima degli elettroni emessi per effetto fotoelettrico. Rimaneva da conciliare lo scambio di energia in quanti con la descrizione ondulatoria della propagazione della luce, sulla quale si fondava la teoria dell’interferenza.

Fra il 1923 e il 1924 Louis de Broglie estese alla materia la relazione fra proprietà corpuscolari e ondulatorie. Indicando con $p$ il modulo della quantità di moto di una particella, le associò un’onda di lunghezza

$$\lambda = \frac{h}{p}.$$

Nel 1926 Erwin Schrödinger formulò l’equazione che descrive la propagazione di queste onde e cercò inizialmente di interpretare la densità associata all’onda di un elettrone come una distribuzione continua di carica. Nello stesso anno, studiando la diffusione di elettroni da parte di un atomo, Max Born propose di interpretare il quadrato del modulo dell’ampiezza dell’onda diffusa in una data direzione come una misura della **probabilità** relativa di osservare l’elettrone in quella direzione.

Nel 1927 Clinton Davisson e Lester Germer osservarono che i massimi di diffrazione degli elettroni da parte di un cristallo di nichel cadevano nelle direzioni previste dalla teoria ondulatoria per la lunghezza d’onda di de Broglie. La relazione (1) permetteva così di interpretare la posizione dei massimi e la regola di Born di dare significato statistico alla distribuzione delle intensità.

La formazione delle frange a partire da singoli eventi fu documentata a Bologna da Pier Giorgio Merli, Gian Franco Missiroli e Giulio Pozzi. Nel loro esperimento un biprisma montato su un microscopio elettronico sovrapponeva due parti dell’onda associata a ciascun elettrone. Le registrazioni successive, descritte in un lavoro inviato nel 1974 all’*American Journal of Physics* e pubblicato nel 1976, mostravano come dalle tracce isolate emergesse la figura di interferenza.

```figura nome=frange
Nella simulazione delle due fenditure i punti rappresentano gli arrivi sullo schermo. La curva dell’ultimo fotogramma mostra la distribuzione teorica da cui sono estratte le posizioni dei singoli punti.
```

## Ampiezza di probabilità e termine di interferenza {#regola}

Si consideri una particella che può raggiungere una data uscita lungo due cammini. Nel modello classico in cui ogni particella segue uno solo dei due percorsi, la probabilità di raggiungere l’uscita è la somma delle probabilità $p_1$ e $p_2$ di raggiungerla lungo il primo e il secondo cammino rispettivamente.

Nella descrizione quantistica a ciascun percorso si associa un numero complesso, detto **ampiezza di probabilità**. Se i due contributi sono coerenti e confluiscono nello stesso stato finale, si sommano le ampiezze $A_1$ e $A_2$ dei due percorsi. Applicando alla somma la regola di Born si ottiene

$$P = |A_1 + A_2|^2 = |A_1|^2 + |A_2|^2 + 2\,|A_1|\,|A_2| \cos\varphi,$$

dove la **fase relativa** $\varphi$ è la differenza fra gli argomenti delle due ampiezze. I primi due addendi danno la probabilità che si otterrebbe sommando i contributi dei cammini senza interferenza. Rispetto a questa somma, il **termine di interferenza** aumenta la probabilità quando il coseno è positivo e la diminuisce quando è negativo. Perché la probabilità si annulli occorre che le ampiezze abbiano lo stesso modulo e differiscano in fase di mezzo giro.

## Probabilità alle uscite dell’interferometro di Mach e Zehnder {#interferometro}

Nell’interferometro di Mach e Zehnder un primo divisore di fascio prepara una sovrapposizione dei due cammini, lungo uno dei quali si introduce uno sfasamento regolabile. Un secondo divisore ricombina le ampiezze prima della rivelazione. Indicati i cammini con $\ket{0}$ e $\ket{1}$, si scelgono le fasi in modo da rappresentare ciascun divisore bilanciato con la porta di Hadamard H,

$$H\ket{0} = \frac{\ket{0} + \ket{1}}{\sqrt{2}}, \quad H\ket{1} = \frac{\ket{0} - \ket{1}}{\sqrt{2}}.$$

Nella convenzione adottata, il segno meno nella seconda relazione rende ortogonali i due stati in uscita. Come si vedrà nel modulo 2, l’ortogonalità e la normalizzazione di questi stati garantiscono la conservazione della probabilità totale per qualunque sovrapposizione in ingresso. Lo sfasamento moltiplica per $e^{i\varphi}$ la sola ampiezza del cammino 1.

Per una particella che entra in $\ket{0}$, lo stato immediatamente prima del secondo divisore è $(\ket{0} + e^{i\varphi}\ket{1})/\sqrt{2}$. Applicando la (3) a ciascun termine e raccogliendo i contributi diretti alla medesima uscita si ottiene

$$\frac{1 + e^{i\varphi}}{2}\ket{0} + \frac{1 - e^{i\varphi}}{2}\ket{1}.$$

Le probabilità di rivelazione alle due uscite si ricavano dai moduli quadrati dei rispettivi coefficienti,

$$P(0) = \frac{1 + \cos\varphi}{2}, \quad P(1) = \frac{1 - \cos\varphi}{2}.$$

```figura nome=interferometro
Le colonne indicano le probabilità di rivelazione per particella incidente. Con entrambi i cammini aperti la loro somma è uno, mentre la chiusura di un cammino comporta l’assorbimento di metà del fascio. In questo caso ciascuna uscita riceve un quarto delle particelle incidenti.
```

Il primo programma simula uno sfasamento di 180°. Nella scheda **Interferenza** i due contributi all’uscita 0 hanno lo stesso modulo e segno opposto, per cui la loro somma è nulla. All’uscita 1 i due segni negativi, introdotti dallo sfasamento e dal secondo divisore, si compensano e le ampiezze si sommano in fase.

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

Una misura del cammino eseguita prima o dopo la porta di fase darebbe in entrambi i casi probabilità 1/2 per ciascun percorso. Lo sfasamento diventa osservabile nelle probabilità di uscita quando il secondo divisore ricombina le ampiezze.

Con uno sfasamento di 90° i due contributi a ciascuna uscita sono perpendicolari nel piano complesso. Il termine di interferenza della (2) si annulla e le uscite diventano equiprobabili.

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

Nell’esperimento delle due fenditure la differenza di lunghezza fra i percorsi, e quindi la fase relativa, varia con la posizione sullo schermo. Applicando la (2) punto per punto si ottiene la distribuzione degli arrivi. Nella simulazione si mantengano fisse la lunghezza d’onda e la geometria delle fenditure e si confronti il contrasto delle frange per tre regolazioni del rivelatore di cammino, a 0°, 45° e 90°.

```esperimento nome=fenditure
```

## Divisori di fascio e transizioni probabilistiche classiche {#classico}

Per confrontare il circuito con un processo probabilistico classico, si supponga che ciascun divisore scelga a caso, con uguale probabilità, una delle due uscite, indipendentemente dall’ingresso. La matrice stocastica che trasforma le probabilità di ingresso in quelle di uscita è

$$S = \frac{1}{2}\pmatrix{1 & 1 \\ 1 & 1},$$

Dopo il primo divisore la distribuzione è $(1/2, 1/2)$ e il secondo la lascia invariata. Poiché ogni percorso contribuisce con una probabilità non negativa, basta che un solo percorso abbia probabilità positiva perché sia possibile raggiungere la relativa uscita.

Nell’interferometro senza sfasamento, invece, due applicazioni successive di H riportano la particella con certezza all’uscita corrispondente all’ingresso, poiché i contributi all’altra uscita si cancellano. Negli algoritmi quantistici la scelta delle fasi permette di ridurre in modo analogo la probabilità di determinati esiti a favore di altri.

Il calcolo presuppone che i due cammini possano interferire. Se al passaggio della particella un rivelatore cambia stato in modo diverso a seconda del cammino, il contrasto delle frange dipende da quanto siano distinguibili i due stati finali del rivelatore. La lezione 1.4 ricava questa dipendenza.

## Esercizio: Regolazione della fase per una probabilità assegnata {#tre_su_quattro}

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
Sostituendo nella prima delle (5) la probabilità richiesta si ottiene $1 + \cos\varphi = 3/2$.
```
```suggerimento
Il coseno assume il valore $1/2$ per un angolo di 60 gradi, che in radianti si scrive `pi/3` nel programma.
```
