---
titolo: Leggere un errore senza leggere il dato
obiettivo: Correggere un’inversione di bit con due parità.
simbolo: scudo
slide: 57
fonti: Mermin, §5.2
---
Per proteggere un bit classico lo si ripete tre volte e si decide a maggioranza. Un qubit ignoto non si può copiare, e guardarlo ne cambia lo stato. Il codice a tre qubit aggira entrambi gli ostacoli: distribuisce le due ampiezze su tre qubit,

$$\alpha\ket{0} + \beta\ket{1} \mapsto \alpha\ket{000} + \beta\ket{111},$$

e legge soltanto **relazioni** fra i qubit. Le due parità $s_{21} = x_2 \oplus x_1$ e $s_{10} = x_1 \oplus x_0$ sono uguali nei due termini, quindi misurarle non dice quale dei due sia presente.

| Errore | Sindrome $s_{21}\,s_{10}$ | Recupero |
|---|---|---|
| nessuno | 00 | nessuno |
| X su `q[0]` | 01 | X su `q[0]` |
| X su `q[1]` | 11 | X su `q[1]` |
| X su `q[2]` | 10 | X su `q[2]` |

Il programma codifica lo stato $(3, 4i)/5$, inverte il qubit centrale, misura le parità su due ausiliari e ripara.

```esempio vista=amplitudes
// Codice a tre qubit con un errore X sul qubit centrale.

// I tre qubit che portano lo stato logico.
qubit[3] q;
// I due ausiliari per le parità.
qubit[2] a;
// La sindrome.
bit[2] c;
// Lo stato da proteggere: ampiezze 3/5 e 4/5.
ry(2 * arccos(0.6)) q[2];
// La seconda ampiezza diventa 4i/5.
s q[2];
// La codifica: il valore si estende a q[1].
cx q[2], q[1];
// Si estende a q[0]: lo stato è 3/5 |000⟩ + 4i/5 |111⟩.
cx q[2], q[0];
// Fine della codifica.
barrier q;
// L’errore: cambia questa riga.
x q[1];
// Comincia la ricerca dell’errore.
barrier q;
// La prima parità, su a[1]: aggiunge q[2]…
cx q[2], a[1];
// …e q[1].
cx q[1], a[1];
// La seconda parità, su a[0]: aggiunge q[1]…
cx q[1], a[0];
// …e q[0].
cx q[0], a[0];
// Legge la sindrome, senza leggere i dati.
c = measure a;
// Il recupero. Sindrome 01: solo la seconda parità è violata, l’errore è su q[0].
if (c == 1) x q[0];
// Sindrome 11: entrambe violate, l’errore è su q[1].
if (c == 3) x q[1];
// Sindrome 10: l’errore è su q[2].
if (c == 2) x q[2];
```
```uscita
11 1
```

La sindrome 11 compare con certezza. Durante la misura le due ampiezze restano 3/5 e 4i/5: il laboratorio lo mostra nella scheda **Ampiezze**, dove i due dischi si spostano senza cambiare dimensione.

## Un errore a metà {#continuo}

Gli errori reali sono spesso piccole rotazioni. La misura della sindrome li costringe a scegliere: con una certa probabilità non è accaduto nulla, altrimenti è accaduta un’inversione completa, che si sa riparare.

```esempio vista=amplitudes
// Una rotazione parziale del qubit centrale.

// I tre qubit che portano lo stato logico.
qubit[3] q;
// I due ausiliari per le parità.
qubit[2] a;
// La sindrome.
bit[2] c;
// Lo stato da proteggere: 0 + 1.
h q[2];
// Il valore si estende a q[1].
cx q[2], q[1];
// Si estende a q[0]: lo stato è 000 + 111.
cx q[2], q[0];
// Un errore piccolo e continuo.
rx(pi/5) q[1];
// La prima parità, su a[1]: aggiunge q[2]…
cx q[2], a[1];
// …e q[1].
cx q[1], a[1];
// La seconda parità, su a[0]: aggiunge q[1]…
cx q[1], a[0];
// …e q[0].
cx q[0], a[0];
// Dopo questa misura l’errore è intero oppure assente.
c = measure a;
// Se è intero, una X lo corregge.
if (c == 3) x q[1];
```
```uscita
00 0.904508
11 0.095492
```

## Dove il codice fallisce {#limiti}

Due inversioni producono la sindrome di un errore singolo diverso, e il recupero completa il danno. Un cambio di fase, Z, non altera le parità e passa inosservato. Nell’esperimento si vedono entrambi i casi.

```esperimento nome=codici
```

## Esercizio: Codificare {#codifica}

Scrivi le porte che trasformano $\alpha\ket{000} + \beta\ket{100}$ in $\alpha\ket{000} + \beta\ket{111}$.

```inizio
qubit[3] q;
ry(1.1) q[2];
// La codifica.
```
```soluzione confronta=stato
qubit[3] q;
ry(1.1) q[2];
// q[2] trascina con sé gli altri due.
cx q[2], q[1];
cx q[2], q[0];
```
```sbagliata
qubit[3] q;
ry(1.1) q[2];
ry(1.1) q[1];
ry(1.1) q[0];
```
```suggerimento
La codifica crea un legame fra i tre qubit: tre copie indipendenti avrebbero otto termini.
```
