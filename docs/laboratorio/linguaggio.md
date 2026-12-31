# Il linguaggio del laboratorio

Per descrivere i circuiti si usa un sottoinsieme di [OpenQASM 3](https://openqasm.com). Il [compilatore](../../site/assets/circuit/compile.mjs) espande i cicli e le chiamate alle porte definite nel programma fino a ottenere la sequenza di operazioni che il laboratorio disegna ed esegue.

Nell’editor si possono omettere le direttive `OPENQASM 3.0;` e `include "stdgates.inc";`. Il comando **Scarica .qasm** le inserisce in testa al file. Per eseguire il circuito in un altro ambiente occorre verificare che l’interprete di destinazione riconosca le istruzioni impiegate.

## Istruzioni

Gli esempi che compaiono sulla stessa riga della tabella si leggono separatamente.

| Scrittura | Significato |
|---|---|
| `OPENQASM 3.0;` `include "stdgates.inc";` | Il laboratorio accetta entrambe le direttive. Le porte standard sono disponibili anche se si omette l’intestazione. |
| `qubit q;` `qubit[3] q;` | Dichiara un qubit o un registro di tre qubit. Ogni qubit parte dallo stato zero. |
| `bit c;` `bit[3] c;` | Dichiara un bit classico o un registro di tre bit, inizialmente a zero. |
| `qreg q[3];` `creg c[3];` | Dichiara rispettivamente un registro quantistico e un registro classico nella sintassi di OpenQASM 2. |
| `const float t = pi/3;` | Assegna un nome a una costante. Sono ammessi i tipi `int`, `uint`, `float` e `angle`. |
| `h q[0];` `cx q[1], q[0];` | Applica H a un qubit oppure una CNOT con controllo su `q[1]` e bersaglio su `q[0]`. Una porta a un qubit applicata all’intero registro agisce su ciascun qubit. |
| `q[0:2]` `q[{0, 2}]` | L’intervallo comprende gli indici 0, 1 e 2. L’insieme fra graffe seleziona soltanto 0 e 2. |
| `gate nome(a) x, y { … }` | Definisce una porta con parametro `a` sui qubit `x` e `y`. Il corpo della definizione usa i nomi dei qubit dichiarati nell’intestazione. |
| `ctrl @` `ctrl(2) @` `negctrl @` | Aggiunge un controllo sul valore 1, due controlli sul valore 1 oppure un controllo sul valore 0. |
| `inv @` `pow(3) @` | Applica la porta inversa oppure ripete la porta tre volte. |
| `for int k in [0:3] { … }` `for int k in {5, 1} { … }` | Nel primo ciclo `k` assume i valori da 0 a 3, estremi compresi. Nel secondo assume prima il valore 5 e poi il valore 1. |
| `c = measure q;` `measure q -> c;` `bit c = measure q;` | Misura `q` e registra l’esito in `c`. La terza forma dichiara anche il bit di destinazione. |
| `if (c == 1) { … } else { … }` | Valuta la condizione all’ingresso nel blocco. Se una misura successiva modifica `c`, l’esecuzione prosegue nel ramo già scelto. |
| `reset q[0];` | Riporta il qubit nello stato zero. |
| `barrier q;` | Disegna una linea di separazione nel circuito senza modificare lo stato. |
| `// …` `/* … */` | Delimita un commento su una riga o su più righe. |

Se una porta ha più operandi, il compilatore associa i qubit che occupano la stessa posizione nelle rispettive selezioni. Con `qubit[4] q;`, per esempio, `cx q[0:1], q[2:3];` equivale alla successione di `cx q[0], q[2];` e `cx q[1], q[3];`. Un singolo qubit può ricorrere in tutte le applicazioni della porta. Così `cx q[0], q[1:3];` usa sempre lo stesso controllo e cambia bersaglio a ogni operazione. In ciascuna applicazione gli operandi devono indicare qubit distinti.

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

Nel laboratorio la divisione `/` avviene in virgola mobile anche fra interi. Per esempio, `3/5` vale `0.6`. Nelle lezioni si scrive `arccos(0.6)` per ottenere lo stesso angolo anche negli ambienti in cui la divisione fra interi scarta la parte frazionaria.

Il sottoinsieme ammesso esclude le sottoprocedure (`def`), gli array, i costrutti temporali (`delay`, `duration`, `box`), le calibrazioni, i cicli `while`, le variabili intere modificabili e le condizioni annidate. Il laboratorio non implementa `gphase`. Una fase globale comune a tutte le componenti dello stato lascia invariate le probabilità di misura.

## Limiti

Il laboratorio ammette fino a 12 qubit e 32 bit classici. Nel conteggio delle 3.000 operazioni consentite rientrano tutte le applicazioni di una porta, comprese quelle che il compilatore ricava dai cicli, dalle definizioni di altre porte e dalle selezioni di più qubit. A parità di numero di operazioni, il costo del [calcolo delle probabilità](calcoli.md) dipende anche dal numero di rami generati dalle misure intermedie e dai ripristini. Se il calcolo supera i limiti del simulatore, l’esecuzione si interrompe e il laboratorio ne segnala la causa.

## Ordine delle cifre

Per leggere l’etichetta di uno stato si percorrono i fili del circuito dall’alto verso il basso. I registri si susseguono nell’ordine di dichiarazione, mentre all’interno di ciascun registro gli indici decrescono.

Con `qubit[3] q;` si scrive quindi |q₂q₁q₀⟩. Nello stato |001⟩ il qubit in |1⟩ è `q[0]`, come nelle diapositive dei moduli 5, 6 e 7. Le dichiarazioni `qubit a; qubit b;` introducono invece due registri distinti di un solo qubit ciascuno, per cui l’etichetta è |ab⟩, come nei moduli 3 e 4. La medesima convenzione vale per i bit classici.
