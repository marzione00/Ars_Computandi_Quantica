## The laboratory

The page is divided into three parts: on the left the texts, in the centre the program, on the right the circuit and the state of the qubits. The button **Run** calculates the exact probabilities of all the results, beside which it sets a sample of simulated measurements, such as a device would provide. The buttons **Slow motion** and **Step** follow instead a single execution, one gate at a time, and the tabs show the same instant of it from different points of view.

- **Results**: the probabilities of the outcomes, calculated and obtained by sampling.
- In **Amplitudes**, each arrow’s length represents the modulus and its direction indicates the phase. If more than 128 final states have nonzero probability, this view shows the 128 most probable states and reports the total probability of the others.
- **Interference**: the contributions that form each new amplitude, and the way in which they add up.
- **Spheres**: the Bloch vector of every qubit considered separately from the others.
- **Matrix**: the operator corresponding to the gate in progress.
- **Bonds**: the entropy of each qubit and the information shared by every pair.

When a measurement admits two outcomes the laboratory draws one according to their probabilities, and makes it possible to follow the other as well. Pressing a gate in the drawing leads directly to the corresponding step.

## The lessons and the exercises

A lesson can be read beside the program or, with the **Reading mode**, on the whole page. Every example has the buttons that open it in the laboratory, and can be modified freely, since the text of the lesson keeps the original. The animated figures proceed by themselves or one moment at a time.

The check of an exercise compares what the program calculates with what is required, that is, the final state, the probabilities of the outcomes or the whole transformation, according to the case. The checker accepts equivalent solutions that meet the stated constraints, such as the allowed gates, the part of the circuit to complete and the number of layers. When you change lessons, your edited program remains in the editor. You can download your changes before opening another example or switching languages. The programs remain in the page and are not sent to any server; to keep them or pass them on one can download the file or copy a link that contains them.

## The order of the qubits

The label of a state is read in the order of the drawing, from top to bottom: the registers declared first come first and, inside a register, the highest indices. With `qubit[3] q;` the state is therefore written $\ket{q_2 q_1 q_0}$, and qubit 0 corresponds to the last digit, as in the slides of modules 5, 6 and 7. With `qubit a; qubit b;` it is written $\ket{a\,b}$, as in those of modules 3 and 4. The classical bits follow the same rule.

## The language

The programs are written in the part of **OpenQASM 3** that concerns circuits. Every instruction ends with a semicolon, and the two signs `//` introduce a comment.

| Written as | Meaning |
|---|---|
| `qubit[2] q;` | declares two qubits, initially in 0 |
| `bit[2] c;` | declares two classical bits |
| `h q;` | applies the gate to all the qubits of the register |
| `cx q[1], q[0];` | applies a CNOT with control `q[1]` and target `q[0]` |
| `rz(pi/4) q[0];` | applies a gate that depends on an angle |
| `ctrl(2) @ z a, b, d;` | adds two controls to a gate |
| `negctrl @ x a, b;` | adds a control that acts when `a` is 0 |
| `inv @ s q;` | applies the inverse of a gate |
| `gate name(t) a, b { … }` | defines a gate by means of other gates |
| `for int i in [0:2] { … }` | repeats the instructions, extremes included |
| `c = measure q;` | measures the qubits and keeps the outcomes |
| `if (c == 1) { … }` | chooses a branch once, using the bit values at the start of the block |
| `reset q[0];` | takes a qubit back to 0 |

Up to 12 qubits can be simulated. A downloaded program can be read with the other tools that accept OpenQASM 3, among them Qiskit.
