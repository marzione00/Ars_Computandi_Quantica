# Il linguaggio

I programmi sono scritti nella parte di [OpenQASM 3](https://openqasm.com) che riguarda i circuiti. Il lettore è in `site/assets/circuit/compile.mjs`; un file scaricato dal laboratorio si apre con gli altri strumenti che accettano OpenQASM 3.

## Istruzioni

| Scrittura | Significato |
|---|---|
| `OPENQASM 3.0;` `include "stdgates.inc";` | ammesse e ignorate: le porte sono sempre disponibili |
| `qubit q;` `qubit[3] q;` | dichiara qubit, che partono da 0 |
| `bit c;` `bit[3] c;` | dichiara bit classici, che partono da 0 |
| `qreg q[3];` `creg c[3];` | la forma di OpenQASM 2 |
| `const float t = pi/3;` | un valore con un nome; i tipi sono `int`, `uint`, `float`, `angle` |
| `h q[0];` `cx q[1], q[0];` | una porta; con un registro intero agisce su ogni suo qubit |
| `q[0:2]` `q[{0, 2}]` | una parte di un registro |
| `gate nome(a) x, y { … }` | definisce una porta con altre porte |
| `ctrl @` `ctrl(2) @` `negctrl @` | aggiunge controlli, da 1 o da 0 |
| `inv @` `pow(3) @` | porta inversa, ripetizione intera |
| `for int k in [0:3] { … }` `for int k in {5, 1} { … }` | ciclo, con gli estremi compresi |
| `c = measure q;` `measure q -> c;` `bit c = measure q;` | misura |
| `if (c == 1) { … } else { … }` | sceglie un ramo all’ingresso nel blocco. Le misure successive possono cambiare il bit senza cambiare il ramo scelto |
| `reset q[0];` | riporta un qubit a 0 |
| `barrier q;` | una linea nel disegno, senza effetto sul calcolo |
| `// …` `/* … */` | commenti |

Le espressioni ammettono `+ - * / % **`, parentesi, `pi`, `tau` e le funzioni `sin`, `cos`, `tan`, `arcsin`, `arccos`, `arctan`, `sqrt`, `exp`, `ln`.

## Porte

| Un qubit | Con un angolo | Con controlli | Scambi |
|---|---|---|---|
| `id x y z h s sdg t tdg` | `p rx ry rz`, `U` con tre angoli | `cx cy cz ch cp crx cry crz ccx` | `swap cswap` |

`phase`, `cphase` e `CX` sono altri nomi di `p`, `cp` e `cx`.

## Differenze da OpenQASM 3

- Il segno `/` dà sempre il quoziente esatto. In OpenQASM 3 fra due interi scarta il resto: per questo le lezioni scrivono `arccos(0.6)`.
- Mancano le sottoprocedure (`def`), gli array, il tempo (`delay`, `duration`, `box`), le calibrazioni, i cicli `while` e gli interi modificabili.
- Una condizione dentro un’altra viene respinta.
- Manca `gphase`: nessuna misura può rivelare una fase comune a tutto lo stato.

## Limiti

Un programma ha al massimo 12 qubit, 32 bit classici e 3000 operazioni, contate dopo avere svolto i cicli e le porte definite. Le misure a metà programma dividono il calcolo in casi: quando sono troppi, il laboratorio lo dice e indica la riga.

## Ordine delle cifre

L’etichetta di uno stato si legge come il disegno, dall’alto in basso: prima i registri dichiarati per primi e, dentro un registro, l’indice più alto. Con `qubit[3] q;` lo stato si scrive |q₂q₁q₀⟩ e il qubit 0 è l’ultima cifra, come nelle slide dei moduli 5, 6 e 7. Con `qubit a; qubit b;` si scrive |ab⟩, come nei moduli 3 e 4. I risultati classici seguono la stessa regola.
