---
titolo: Stati e vettori
obiettivo: Esprimere gli stati come vettori e calcolare le probabilità mediante il prodotto scalare.
simbolo: vettori
slide: 319
fonti: W. Heisenberg, Über quantentheoretische Umdeutung, 1925 | E. Schrödinger, Quantisierung als Eigenwertproblem, 1926 | P. A. M. Dirac, The Principles of Quantum Mechanics, 1930 | P. A. M. Dirac, A New Notation for Quantum Mechanics, 1939 | J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | Mermin, app. A
---
La meccanica quantistica fu formulata due volte nell’arco di pochi mesi, dapprima nel 1925 da Werner Heisenberg, con Max Born e Pascual Jordan, che rappresentarono le grandezze fisiche mediante tabelle di numeri il cui prodotto dipende dall’ordine dei fattori, cioè matrici, e poi nel 1926 da Erwin Schrödinger, che descrisse gli stessi fenomeni con un’equazione per le onde. Le due teorie davano risultati identici nonostante la diversità del formalismo, e la spiegazione fu trovata nella struttura che hanno in comune, poiché in entrambe gli stati sono vettori e le grandezze sono operatori lineari che agiscono su di essi. Paul Dirac ne trasse nel 1930 una formulazione unitaria, John von Neumann la rese rigorosa nel 1932, e la notazione che Dirac propose nel 1939 è quella tuttora in uso.

Per il calcolo quantistico sono sufficienti spazi con un numero finito di dimensioni, e la matematica necessaria si riduce all’algebra lineare. Questo modulo la espone nella forma richiesta dal seguito del corso, e si può leggere senza altri preliminari. Le dimostrazioni complete, le dimensioni superiori a 2 e la storia delle nozioni si trovano nella parte dedicata all’Algebra, alla quale le lezioni rinviano; chi l’abbia già studiata troverà qui gli stessi strumenti applicati ai qubit e verificati con i programmi.

## Vettori colonna e vettori riga {#ket}

Lo stato di un qubit è un vettore con due componenti complesse. Il simbolo $\ket{\psi}$, detto **ket**, lo indica come vettore colonna, e i due stati della lettura formano la **base computazionale**:

$$\ket{0} = \pmatrix{1 \\ 0}, \quad \ket{1} = \pmatrix{0 \\ 1}, \quad \alpha\ket{0} + \beta\ket{1} = \pmatrix{\alpha \\ \beta}.$$

Il simbolo $\bra{\psi}$, detto **bra**, indica il vettore riga che si ottiene coniugando le componenti. Accostando il bra di uno stato al ket di un altro si forma il **prodotto scalare**, un numero complesso:

$$\braket{\phi}{\psi} = \pmatrix{\gamma^* & \delta^*}\pmatrix{\alpha \\ \beta} = \gamma^*\alpha + \delta^*\beta,$$

dove $\gamma$ e $\delta$ sono le componenti di $\ket{\phi}$. Scambiando i due stati si ottiene il numero coniugato, e il prodotto di uno stato per sé stesso è la somma dei quadrati dei moduli delle ampiezze, cosicché la condizione di normalizzazione si scrive $\braket{\psi}{\psi} = 1$. Due stati il cui prodotto scalare è nullo si dicono **ortogonali**; $\ket{0}$ e $\ket{1}$ lo sono, e formano una base **ortonormale**.

## La regola di Born {#born}

Le ampiezze di uno stato sono i suoi prodotti scalari con i vettori della base, poiché $\braket{0}{\psi} = \alpha$ e $\braket{1}{\psi} = \beta$. La regola che assegna le probabilità si enuncia quindi senza riferimento a una base particolare: in una misura i cui esiti corrispondono ai vettori ortonormali $\ket{e_1}, \ldots, \ket{e_d}$, l’esito $k$ si presenta con probabilità

$$P(k) = |\braket{e_k}{\psi}|^2.$$

Che le probabilità abbiano somma 1 è una conseguenza del teorema di Pitagora, valido in ogni dimensione: il quadrato della lunghezza di un vettore è la somma dei quadrati delle sue proiezioni su assi ortogonali.

```figura nome=quadrati
Uno stato con ampiezze reali nel piano dei vettori |0⟩ e |1⟩. Le aree dei quadrati costruiti sulle proiezioni sono le probabilità.
```

## Lo stesso vettore in due basi {#base}

Si calcolino le probabilità dello stato $\ket{\psi} = (3\ket{0} + 4\ket{1})/5$ in una misura i cui esiti corrispondano a $\ket{+}$ e $\ket{-}$. I prodotti scalari sono

$$\braket{+}{\psi} = \frac{1}{\sqrt{2}}\left(\frac{3}{5} + \frac{4}{5}\right) = \frac{7}{5\sqrt{2}}, \quad \braket{-}{\psi} = \frac{1}{\sqrt{2}}\left(\frac{3}{5} - \frac{4}{5}\right) = -\frac{1}{5\sqrt{2}},$$

e le probabilità 49/50 e 1/50. Il medesimo stato, che nella base computazionale produce esiti piuttosto incerti, è quasi prevedibile nella seconda base. Poiché la lettura avviene sempre nella base computazionale, il programma applica prima la porta H, che trasforma $\ket{+}$ in $\ket{0}$ e $\ket{-}$ in $\ket{1}$.

```esempio vista=amplitudes
// Misura lo stato di ampiezze 3/5 e 4/5 nella base formata dagli stati più e meno.

// Il qubit si trova inizialmente nello stato 0.
qubit q;
// Il bit conserva l’esito: 0 corrisponde allo stato più, 1 allo stato meno.
bit c;
// Prepara le ampiezze 3/5 e 4/5.
ry(2 * arccos(0.6)) q;
// Trasforma la seconda base in quella della lettura.
h q;
// Le probabilità sono i quadrati dei prodotti scalari della formula (4).
c = measure q;
```
```uscita
0 49/50
1 1/50
```

## La distinguibilità {#distinguibilita}

Il prodotto scalare misura quanto due stati si possano distinguere. Se è nullo la distinzione avviene con certezza, perché esiste una misura che li ha entrambi fra i propri esiti. Se il prodotto scalare è diverso da zero nessuna misura riesce sempre: secondo un risultato ottenuto da Carl Helstrom negli anni Sessanta, che un esercizio della lezione 10 di Algebra dimostra, la probabilità massima di riconoscere quale di due stati equiprobabili sia stato preparato è

$$P_{\text{max}} = \frac{1}{2}\left(1 + \sqrt{1 - |\braket{\phi}{\psi}|^2}\right).$$

Il limite vale 1 per stati ortogonali e 1/2, cioè la risposta a caso, per stati coincidenti. L’impossibilità di distinguere stati non ortogonali è il principio su cui si fonda la distribuzione quantistica delle chiavi del modulo 7.

## Il corrispettivo classico {#classico}

Anche lo stato di una macchina probabilistica è un vettore, le cui componenti sono le probabilità delle configurazioni, e la differenza rispetto al caso quantistico riguarda la quantità che si conserva.

| | Macchina probabilistica | Sistema quantistico |
|---|---|---|
| Componenti | reali non negative | complesse |
| Normalizzazione | somma delle componenti uguale a 1 | somma dei quadrati dei moduli uguale a 1 |
| Trasformazioni ammesse | matrici stocastiche | matrici unitarie |
| Probabilità di un esito | la componente | il quadrato del modulo della componente |

Le due colonne corrispondono a due diverse misure della lunghezza di un vettore, la somma dei moduli e la radice della somma dei quadrati. Quest’ultima, la lunghezza euclidea, è conservata da un insieme continuo di trasformazioni, le rotazioni, mentre le trasformazioni che, insieme alla propria inversa, conservano la prima e mantengono non negative le componenti sono soltanto le permutazioni. La maggiore varietà delle operazioni elementari disponibili nel caso quantistico ha origine in questa differenza.

## Esercizio: Lo stato ortogonale {#ortogonale}

Si prepari uno stato ortogonale a $(3\ket{0} + 4\ket{1})/5$. Per i vettori del piano esso è unico, a meno di un segno comune.

```inizio
qubit q;
// Prepara lo stato assegnato.
ry(2 * arccos(0.6)) q;
// Le porte che lo trasformano in quello ortogonale.

```
```soluzione confronta=stato
qubit q;
ry(2 * arccos(0.6)) q;
// Scambia le due ampiezze, che diventano 4/5 e 3/5.
x q;
// Cambia il segno della seconda, e il prodotto scalare diventa 12/25 − 12/25 = 0.
z q;
```
```sbagliata
qubit q;
ry(2 * arccos(0.6)) q;
x q;
```
```suggerimento
Il vettore $(a, b)$ è ortogonale al vettore $(b, -a)$.
```
