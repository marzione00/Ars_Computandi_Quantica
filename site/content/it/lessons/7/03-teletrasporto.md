---
titolo: Il teletrasporto quantistico
obiettivo: Trasferire uno stato ignoto mediante una coppia di Bell e due bit.
simbolo: teletrasporto
fonti: C. H. Bennett e altri, Teleporting an Unknown Quantum State via Dual Classical and Einstein–Podolsky–Rosen Channels, 1993 | D. Bouwmeester e altri, Experimental Quantum Teleportation, 1997 | D. Boschi e altri, Experimental Realization of Teleporting an Unknown Pure Quantum State, 1998 | Mermin, §6.5 | Wilde, §6.2
---
Si supponga che Alice possieda un qubit in uno stato a lei ignoto, e debba consegnarlo a Bob disponendo soltanto di un canale classico. Se lo misurasse ne ricaverebbe un bit e distruggerebbe le ampiezze, mentre la copia è impossibile per il teorema dimostrato nella prima lezione di questo modulo. Nel 1993 Charles Bennett, Gilles Brassard, Claude Crépeau, Richard Jozsa, Asher Peres e William Wootters dimostrarono che il trasferimento riesce se i due condividono una coppia entangled. I primi esperimenti furono compiuti con fotoni nel 1997, a Innsbruck dal gruppo di Anton Zeilinger e a Roma da quello di Francesco De Martini, e il **teletrasporto** è oggi un’operazione ordinaria nelle architetture dei calcolatori quantistici.

## Il protocollo di teletrasporto {#protocollo}

Sia $\ket{\psi} = \alpha\ket{0} + \beta\ket{1}$ lo stato del qubit `m`, e siano `a` e `b` i qubit della coppia di Bell, il primo di Alice e il secondo di Bob. Lo stato complessivo si può scrivere, senza che alcuna operazione sia stata compiuta, raggruppando i primi due qubit secondo gli stati di Bell $\ket{B_{ij}}$ della lezione precedente:

$$\ket{\psi}_m \ket{B_{00}}_{ab} = \frac{1}{2} \sum_{i,j} \ket{B_{ij}}_{ma} \otimes X^j Z^i \ket{\psi}_b.$$

L’identità si verifica sviluppando i due membri. Essa mostra che, se Alice misura i propri qubit nella base degli stati di Bell, ottiene uno dei quattro esiti con probabilità 1/4, e il qubit di Bob si trova in $X^j Z^i \ket{\psi}$: lo stato originario, modificato da un’operazione che dipende dall’esito. Alice comunica i due bit $i$ e $j$; Bob applica $X$ se $j = 1$, poi $Z$ se $i = 1$, e ottiene $\ket{\psi}$.

```figura nome=teletrasporto
Quando la misura di Alice dà esito 10, i due bit corrispondenti raggiungono il destinatario attraverso il canale classico.
```

La misura nella base di Bell si realizza come nella codifica superdensa, con una porta CNOT e una porta H seguite dalla lettura dei due qubit. Nel programma l’ultima parte serve da controllo: Bob applica al proprio qubit l’inversa della preparazione, e l’esito deve essere 0 in ogni caso.

```esempio vista=spheres
// Trasferisce lo stato di ampiezze 3/5 e 4/5 dal qubit m al qubit b.

// Il qubit contiene lo stato da trasferire.
qubit m;
// Il qubit appartiene alla coppia ed è in possesso di Alice.
qubit a;
// Il qubit appartiene alla coppia ed è in possesso di Bob.
qubit b;
// Due bit conservano la comunicazione di Alice.
bit[2] c;
// Il bit conserva l’esito del controllo finale.
bit r;
// Prepara lo stato da trasferire.
ry(2 * arccos(0.6)) m;
// Comincia la preparazione della coppia di Bell.
h a;
// Completa la coppia.
cx a, b;
// Da questo momento Alice e Bob sono lontani.
barrier m, a, b;
// Alice comincia la misura nella base di Bell.
cx m, a;
// Alice completa il cambio di base.
h m;
// Il primo bit riguarda il segno relativo.
c[1] = measure m;
// Il secondo bit riguarda la parità.
c[0] = measure a;
// Bob riceve i due bit, e se il secondo vale 1 inverte il proprio qubit.
if (c[0] == 1) x b;
// Se il primo vale 1 Bob cambia il segno relativo.
if (c[1] == 1) z b;
// Il controllo applica l’inversa della preparazione.
ry(-2 * arccos(0.6)) b;
// L’esito del controllo è sempre 0.
r = measure b;
```
```uscita
000 1/4
010 1/4
100 1/4
110 1/4
```

La scheda **Sfere** mostra la freccia di `m` ricomparire su `b` dopo le correzioni, qualunque sia l’esito estratto. Il qubit `m` è rimasto in uno stato di base, poiché la misura ha distrutto l’originale, in accordo con il teorema che vieta la copia.

## Il ruolo della comunicazione classica {#due_bit}

Prima di ricevere la comunicazione Bob possiede uno dei quattro stati della (1) con uguale probabilità, e la loro mescolanza è il qubit completamente casuale, indipendente da $\ket{\psi}$. Nessuna misura gli permette di ricavarne alcunché, e il trasferimento si completa quando arrivano i due bit, che non possono viaggiare più rapidamente della luce. Il protocollo è quindi compatibile con la teoria della relatività, giacché l’entanglement, senza un canale classico, non trasmette informazioni.

La codifica superdensa e il teletrasporto sono protocolli reciproci.

| Protocollo | Risorse consumate | Risultato |
|---|---|---|
| codifica superdensa | una coppia di Bell, un qubit inviato | due bit trasmessi |
| teletrasporto | una coppia di Bell, due bit inviati | un qubit trasmesso |

Nella teoria dell’informazione quantistica le due righe della tabella sono disuguaglianze fra risorse, e il testo di Wilde ne fa il fondamento di una teoria generale della comunicazione.

## Le applicazioni {#applicazioni}

Se il qubit teletrasportato è a sua volta entangled con un altro, il legame si trasferisce insieme allo stato, e due qubit che non hanno mai interagito risultano entangled. Questa operazione, chiamata scambio di entanglement, è alla base dei **ripetitori quantistici**, che dovrebbero estendere la distribuzione delle chiavi e dell’entanglement oltre la distanza consentita dall’attenuazione delle fibre.

Nel calcolo protetto dagli errori il teletrasporto permette inoltre di applicare porte difficili. Si prepara separatamente uno stato ausiliario, lo si controlla scartandolo quando è difettoso, e si trasferisce l’effetto della porta sui dati mediante una misura e una correzione. Le porte T, necessarie all’universalità, vengono realizzate in questo modo nella maggior parte dei progetti.

## Informazione condivisa e cifrario di Vernam {#classico}

L’analogo classico del teletrasporto è il cifrario di Vernam, nel quale Alice somma al proprio bit $m$ un bit $k$ di una coppia di bit casuali identici e comunica pubblicamente $m \oplus k$, e Bob ricostruisce $m$ sommando il proprio $k$. In entrambi i casi una correlazione preparata in anticipo viene consumata, la comunicazione pubblica è casuale e priva di informazioni sul dato, e la correzione finale dipende da essa. La (1) è, sotto questo aspetto, la versione quantistica della relazione $m = (m \oplus k) \oplus k$, nella quale due bit di comunicazione sostituiscono uno, perché gli errori possibili su un qubit sono di due specie, l’inversione e il cambio di segno. Su questa analogia si fonda la cifratura degli stati quantistici, che richiede due bit di chiave per ciascun qubit.

## Esercizio: Correzioni senza misure {#rinviata}

Le correzioni di Bob possono essere comandate direttamente dai qubit di Alice, sostituendo alle misure porte controllate. Si completi il circuito in modo che `b` riceva lo stato di `m`. Si inseriscano soltanto le correzioni su `b`, con `m` e `a` come controlli. La verifica considera anche stati iniziali diversi da quello proposto.

```inizio
qubit m;
qubit a;
qubit b;
bit r;
ry(2 * arccos(0.6)) m;
h a;
cx a, b;
cx m, a;
h m;
// Le due correzioni.

ry(-2 * arccos(0.6)) b;
r = measure b;
```
```soluzione confronta=uscita
qubit m;
qubit a;
qubit b;
bit r;
ry(2 * arccos(0.6)) m;
h a;
cx a, b;
cx m, a;
h m;
// Il valore di a comanda l’inversione, quello di m il cambio di segno.
cx a, b;
cz m, b;
ry(-2 * arccos(0.6)) b;
r = measure b;
```
```sbagliata
qubit m;
qubit a;
qubit b;
bit r;
ry(2 * arccos(0.6)) m;
h a;
cx a, b;
cx m, a;
h m;
cx a, b;
ry(-2 * arccos(0.6)) b;
r = measure b;
```
```sbagliata
qubit m;
qubit a;
qubit b;
bit r;
r = measure b;
```
```regola dopo=5 bersaglio=b controlli="m a"
Mantieni il circuito iniziale. Le correzioni su b devono funzionare per ogni ingresso e per ciascuna coppia di valori di m e a.
```
```suggerimento
L’istruzione `if (c[0] == 1) x b;`, eseguita dopo la misura di `a`, equivale a una porta `cx` con controllo `a`.
```
