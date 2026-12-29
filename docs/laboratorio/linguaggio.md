# Il linguaggio

Il laboratorio interpreta un sottoinsieme di [OpenQASM 3](https://openqasm.com) per la descrizione dei circuiti. Il [compilatore](../../site/assets/circuit/compile.mjs) traduce il programma in una sequenza di operazioni. Il comando **Scarica .qasm** aggiunge al file l’intestazione della versione e l’inclusione della libreria standard. Per eseguire il file in un altro ambiente occorre che il relativo interprete supporti le istruzioni impiegate.

## Istruzioni

Le forme riportate sulla stessa riga della tabella sono esempi indipendenti.

| Scrittura | Significato |
|---|---|
| `OPENQASM 3.0;` `include "stdgates.inc";` | Il laboratorio accetta entrambe le direttive. Le porte standard sono disponibili anche se si omette l’intestazione. |
| `qubit q;` `qubit[3] q;` | Dichiara un qubit o un registro di tre qubit. Ogni qubit parte dallo stato zero. |
| `bit c;` `bit[3] c;` | Dichiara un bit classico o un registro di tre bit, inizialmente a zero. |
| `qreg q[3];` `creg c[3];` | Dichiara rispettivamente un registro quantistico e un registro classico nella sintassi di OpenQASM 2. |
| `const float t = pi/3;` | Assegna un nome a una costante. Sono ammessi i tipi `int`, `uint`, `float` e `angle`. |
| `h q[0];` `cx q[1], q[0];` | Applica H a un qubit oppure una CNOT con controllo su `q[1]` e bersaglio su `q[0]`. Una porta a un qubit applicata all’intero registro agisce su ciascun qubit. |
| `q[0:2]` `q[{0, 2}]` | Seleziona rispettivamente gli indici 0, 1, 2 oppure i soli indici 0 e 2. |
| `gate nome(a) x, y { … }` | Definisce una porta con parametro `a` sui qubit `x` e `y`. Il corpo della definizione usa i nomi dei qubit dichiarati nell’intestazione. |
| `ctrl @` `ctrl(2) @` `negctrl @` | Aggiunge un controllo sul valore 1, due controlli sul valore 1 oppure un controllo sul valore 0. |
| `inv @` `pow(3) @` | Applica la porta inversa oppure ripete la porta tre volte. |
| `for int k in [0:3] { … }` `for int k in {5, 1} { … }` | Nel primo ciclo `k` assume i valori da 0 a 3, estremi compresi. Nel secondo assume prima il valore 5 e poi il valore 1. |
| `c = measure q;` `measure q -> c;` `bit c = measure q;` | Misura `q` e registra l’esito in `c`. La terza forma dichiara anche il bit di destinazione. |
| `if (c == 1) { … } else { … }` | Valuta la condizione all’ingresso nel blocco. Se una misura successiva modifica `c`, l’esecuzione prosegue nel ramo già scelto. |
| `reset q[0];` | Riporta il qubit nello stato zero. |
| `barrier q;` | Disegna una linea di separazione nel circuito senza modificare lo stato. |
| `// …` `/* … */` | Delimita un commento su una riga o su più righe. |

Le espressioni ammettono gli operatori `+ - * / % **`, le parentesi, le costanti `pi` e `tau` e le funzioni `sin`, `cos`, `tan`, `arcsin`, `arccos`, `arctan`, `sqrt`, `exp` e `ln`.

## Porte

| Famiglia | Nomi |
|---|---|
| Porte a un qubit senza parametri | `id x y z h s sdg t tdg` |
| Porte a un qubit con un angolo | `p rx ry rz` |
| Porta a un qubit con tre angoli | `U` |
| Porte controllate | `cx cy cz ch cp crx cry crz ccx` |
| Scambio e scambio controllato | `swap cswap` |

I nomi `phase`, `cphase` e `CX` sono sinonimi rispettivamente di `p`, `cp` e `cx`.

## Differenze da OpenQASM 3

Il laboratorio esegue la divisione `/` in virgola mobile anche quando entrambi gli operandi sono interi. Per evitare che un interprete con divisione intera scarti la parte frazionaria, nelle lezioni si usa, per esempio, `arccos(0.6)`.

Il sottoinsieme ammesso esclude le sottoprocedure (`def`), gli array, i costrutti temporali (`delay`, `duration`, `box`), le calibrazioni, i cicli `while`, le variabili intere modificabili e le condizioni annidate. Il laboratorio non implementa `gphase`. Una fase globale comune a tutte le componenti dello stato lascia invariate le probabilità di misura.

## Limiti

Un programma può dichiarare fino a 12 qubit e 32 bit classici. Il limite di 3000 operazioni si applica alla sequenza ottenuta dopo l’espansione dei cicli e delle porte definite nel programma. Il calcolo delle probabilità esatte richiede di seguire i rami generati dalle misure intermedie e dalle operazioni di `reset`. Se il loro numero o il costo del calcolo supera i limiti del simulatore, il laboratorio interrompe il calcolo e ne segnala la causa.

## Ordine delle cifre

Nell’etichetta di uno stato le cifre seguono l’ordine dei fili nel disegno, dall’alto verso il basso. I registri compaiono nell’ordine di dichiarazione e gli indici di ciascun registro in ordine decrescente. Per esempio, con `qubit[3] q;` lo stato si scrive |q₂q₁q₀⟩ e il qubit di indice zero corrisponde alla cifra di destra, come nelle slide dei moduli 5, 6 e 7. Con `qubit a; qubit b;` si scrive |ab⟩, come nei moduli 3 e 4. La stessa convenzione vale per i bit classici.
