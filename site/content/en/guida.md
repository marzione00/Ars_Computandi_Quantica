## Using the laboratory

**Run** calculates the exact probabilities of all the results and a sample of simulated measurements. **Slow motion** and **Step** follow a single execution instead, one gate at a time: the tabs show the same instant from different points of view.

- **Amplitudes**: the whole state, an arrow for each basis state.
- **Interference**: where each new amplitude comes from.
- **Spheres**: each qubit taken by itself.
- **Matrix**: the operation in progress.
- **Bonds**: how much the qubits depend on one another.

When a measurement can give two outcomes, the laboratory draws one and offers to follow the other. Pressing a gate in the drawing jumps to that point.

## The order of the qubits

The label of a state is read like the drawing, from top to bottom: first the registers declared first and, inside a register, the highest index. With `qubit[3] q;` the state is written $\ket{q_2 q_1 q_0}$ and qubit 0 is the last digit, as in the slides of modules 5, 6 and 7. With `qubit a; qubit b;` it is written $\ket{a\,b}$, as in modules 3 and 4.

## The language

The programs are written in the part of **OpenQASM 3** that concerns circuits. Every instruction ends with a semicolon; `//` begins a comment.

| Written as | Meaning |
|---|---|
| `qubit[2] q;` | two qubits, which start from 0 |
| `bit[2] c;` | two classical bits |
| `h q;` | the gate on all the qubits of the register |
| `cx q[1], q[0];` | control `q[1]`, target `q[0]` |
| `rz(pi/4) q[0];` | a gate with an angle |
| `ctrl(2) @ z a, b, d;` | two more controls |
| `negctrl @ x a, b;` | acts when `a` is 0 |
| `inv @ s q;` | the inverse gate |
| `gate name(t) a, b { … }` | a new gate |
| `for int i in [0:2] { … }` | a loop, both ends included |
| `c = measure q;` | measures and writes the result |
| `if (c == 1) { … }` | depends on the bits already read |
| `reset q[0];` | brings a qubit back to 0 |

Up to 12 qubits are simulated. A downloaded file can be read by other tools that accept OpenQASM 3, for example Qiskit.
