## Usare il laboratorio

**Esegui** calcola le probabilità esatte di tutti i risultati e un campione di misure simulate. **Al rallentatore** e **Passo** seguono invece una sola esecuzione, una porta alla volta: le schede mostrano lo stesso istante da punti di vista diversi.

- **Ampiezze**: tutto lo stato, una freccia per ogni stato di base.
- **Interferenza**: da dove viene ciascuna nuova ampiezza.
- **Sfere**: ogni qubit preso da solo.
- **Matrice**: l’operazione in corso.
- **Legami**: quanto i qubit dipendono l’uno dall’altro.

Quando una misura può dare due esiti, il laboratorio ne sorteggia uno e offre di seguire l’altro. Premendo una porta nel disegno si salta a quel punto.

## L’ordine dei qubit

L’etichetta di uno stato si legge come il disegno, dall’alto in basso: prima i registri dichiarati per primi e, dentro un registro, l’indice più alto. Con `qubit[3] q;` lo stato si scrive $\ket{q_2 q_1 q_0}$ e il qubit 0 è l’ultima cifra, come nelle slide dei moduli 5, 6 e 7. Con `qubit a; qubit b;` si scrive $\ket{a\,b}$, come nei moduli 3 e 4.

## Il linguaggio

I programmi sono scritti nella parte di **OpenQASM 3** che riguarda i circuiti. Ogni istruzione finisce con un punto e virgola; `//` comincia un commento.

| Scrittura | Significato |
|---|---|
| `qubit[2] q;` | due qubit, che partono da 0 |
| `bit[2] c;` | due bit classici |
| `h q;` | la porta su tutti i qubit del registro |
| `cx q[1], q[0];` | controllo `q[1]`, bersaglio `q[0]` |
| `rz(pi/4) q[0];` | una porta con un angolo |
| `ctrl(2) @ z a, b, d;` | due controlli in più |
| `negctrl @ x a, b;` | agisce quando `a` vale 0 |
| `inv @ s q;` | la porta inversa |
| `gate nome(t) a, b { … }` | una porta nuova |
| `for int i in [0:2] { … }` | un ciclo, estremi compresi |
| `c = measure q;` | misura e scrive il risultato |
| `if (c == 1) { … }` | dipende dai bit già letti |
| `reset q[0];` | riporta un qubit a 0 |

Si simulano fino a 12 qubit. Un file scaricato si può leggere con altri strumenti che accettano OpenQASM 3, per esempio Qiskit.
