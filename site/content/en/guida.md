## Probabilities and measured frequencies

**Run** calculates the outcome distribution for the entire circuit and simulates a series of measurements. In the **Results** table, the length of the bar represents the calculated probability, the vertical mark indicates the relative frequency in the sample and the rightmost column gives the number of occurrences.

To compare these quantities, run `qubit q; bit c; h q; c = measure q;` with **Repetitions** set to 100. The probability of reading 1 is 1/2. With the other settings unchanged, the outcome 1 occurs 47 times in the first sample and 51 times in the second, obtained by selecting **Draw again**.

For up to 16 outcomes, the results appear in a table. When more than one outcome is possible, the table uses bounds for percentages that would round to 0% or 100% at two decimal places. It displays less than 0.01% or greater than 99.99%, respectively. For larger distributions, a chart shows all the outcomes and its caption lists the eight most probable ones. If the program records no measurements, the probabilities refer to measuring all qubits at the end of the calculation.

## How the state changes during a run

To follow a single run, advance one operation at a time with **Step**, start automatic playback with **Slow motion** or select a gate in the diagram. The other five tabs all refer to the selected step.

- In **Amplitudes**, the radius of each disc represents the magnitude of the amplitude. The direction of the arrow and the colour indicate its phase. For registers of more than five qubits, the display treats probabilities of one billionth or less as zero. If more than 128 basis states exceed this threshold at the end of the step, the tab shows the 128 most probable states and reports the total probability of the others.
- In **Interference**, arrows represent the contributions that add up to an output amplitude. The tab shows up to 16 basis states, giving priority to those that receive two contributions.
- In **Spheres**, each Bloch vector describes the state of one qubit considered separately from the rest of the register.
- For gates acting on up to three qubits, including controls, **Matrix** displays the full gate matrix. Each column corresponds to an input basis state and each row to an output basis state.
- For registers of up to eight qubits, **Bonds** displays the entropy of each qubit and the mutual information of each pair.

At each measurement the simulator draws an outcome according to the probabilities at that step. If each outcome has a probability of at least one in a billion, you can also follow the other branch. After a result of 0, select **Follow outcome 1** to continue from the state corresponding to 1. After a result of 1, the button reads **Follow outcome 0**.

## Lessons and exercises

**Reading mode** expands the lesson to fill the page. You can play an animated figure or advance one frame at a time. Opening an example in the laboratory places a copy in the editor, where you can modify the circuit and compare it with the original in the lesson.

Depending on the task, **Check exercise** checks the final state, the outcome distribution or the full transformation performed by the circuit. Two circuits with the same outcome probabilities can produce amplitudes with different phases. Agreement on probabilities alone may therefore be insufficient when an exercise specifies a particular state. Equivalent solutions must also meet any constraints on the gates, the part to complete and the number of layers.

## Saving and sharing programs

Your program stays in the editor when you change lessons. Before opening another example, switching languages or closing the page, save your changes with **Download .qasm** or **Copy link**. The laboratory runs your program in the browser. The link contains the full program, which anyone who receives the address can read.

## Order of qubits and classical bits

To read a state label, follow the circuit wires from top to bottom. Registers appear in declaration order, with the qubits in each register listed in descending index order. With `qubit[3] q;`, the label is therefore $\ket{q_2 q_1 q_0}$, as in the slides for Modules 5, 6 and 7. In the state `001`, the qubit with value 1 is `q[0]`.

With two separate declarations, `qubit a; qubit b;`, the label becomes $\ket{a\,b}$, following the convention in Modules 3 and 4. The same rule determines the order of classical bits in the results.

## OpenQASM 3 instructions

The laboratory simulates ideal circuits of up to 12 qubits and interprets a subset of **OpenQASM 3**. Each simple statement ends with a semicolon. The characters `//` begin a comment that extends to the end of the line. The rows below are independent examples of syntax.

| Instruction | Effect |
|---|---|
| `qubit[2] q;` | declares two qubits, both in state 0 |
| `bit[2] c;` | declares a register of two classical bits |
| `h q;` | applies a Hadamard gate to each qubit of `q` |
| `cx q[1], q[0];` | applies a CNOT with control `q[1]` and target `q[0]` |
| `rz(pi/4) q[0];` | rotates `q[0]` by π/4 radians about the z axis |
| `ctrl(2) @ z a, b, d;` | applies Z to `d` in the component where `a` and `b` are both 1 |
| `negctrl @ x a, b;` | applies X to `b` in the component where `a` is 0 |
| `inv @ s q;` | applies the inverse of S to each qubit of `q` |
| `gate name(t) a, b { … }` | defines a gate with parameter `t` acting on qubits `a` and `b` |
| `for int i in [0:2] { … }` | runs the block three times, with `i` taking the values 0, 1 and 2 in turn |
| `c = measure q;` | measures each qubit of `q` and stores the result in the bit of `c` with the same index |
| `if (c == 1) { … }` | tests the condition once on entry and runs the block if the value of `c` is 1 |
| `reset q[0];` | returns `q[0]` to state 0 |

The downloaded file includes the OpenQASM 3 header and a reference to the standard gate library. Before running it in another environment, check that the interpreter supports the instructions used in your circuit.
