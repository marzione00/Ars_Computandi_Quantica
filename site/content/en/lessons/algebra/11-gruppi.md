---
titolo: Groups and modular arithmetic
obiettivo: Define groups starting from the arithmetic of remainders, prove the theorems of Lagrange and Euler and recognise the structure common to the algorithms of Simon and Shor.
simbolo: periodo
fonti: P. de Fermat, letter to B. Frénicle de Bessy, 1640 | L. Euler, Theorematum quorundam ad numeros primos spectantium demonstratio, 1741 | L. Euler, Theoremata arithmetica nova methodo demonstrata, 1763 | J.-L. Lagrange, Réflexions sur la résolution algébrique des équations, 1770 | C. F. Gauss, Disquisitiones arithmeticae, 1801 | G. Lamé, Note sur la limite du nombre des divisions, 1844 | A. Cayley, On the Theory of Groups, 1854 | J. Håstad, On Using RSA with Low Exponent in a Public Key Network, 1985 | A. Yu. Kitaev, Quantum Measurements and the Abelian Stabilizer Problem, 1995 | M. Ettinger, P. Høyer, On Quantum Algorithms for Noncommutative Hidden Subgroups, 2000 | O. Regev, Quantum Computation and Lattice Problems, 2004 | J. J. O’Connor, E. F. Robertson, The Development of Group Theory, MacTutor | Zee, pp. 37–54, 64–66, 150–153 | Mermin, §§3.2–3.3, app. I, J
---
In 1640 Pierre de Fermat communicated in a letter, declaring that he possessed the proof and omitting it, a property of powers divided by a prime number. Leonhard Euler presented a proof of it in 1736 and in 1763 extended the result to composite divisors. Carl Friedrich Gauss gave these studies a systematic form in the *Disquisitiones arithmeticae* of 1801, where he introduced the sign of congruence that is still in use. For more than a century and a half the subject was regarded as devoid of applications; since 1977 the RSA cipher has been founded on it, and since 1994 the quantum algorithm that makes the cipher insecure.

The general definition that comprises these particular cases became established slowly. Joseph-Louis Lagrange studied in 1770 the permutations of the roots of an equation, Évariste Galois made them the principal object of his theory, and Arthur Cayley attempted in 1854 an abstract definition, which long remained at the margins of research, whereas today a **group** is one of the simplest structures of algebra. This lesson introduces it through remainders, and shows that two quantum algorithms apparently different perform the same operation on different groups.

## Remainders {#resti}

Two integers are said to be **congruent modulo** $N$ when their difference is a multiple of $N$:

$$a \equiv b \pmod{N} \quad \text{if} \quad N \text{ divides } a - b.$$

Every integer is congruent to one and only one remainder between 0 and $N - 1$. If $a \equiv a'$ and $b \equiv b'$, the differences $(a + b) - (a' + b')$ and $ab - a'b' = a(b - b') + b'(a - a')$ are multiples of $N$, and hence sums and products are computed directly on the remainders. The set of remainders with these operations is denoted by $\mathbb{Z}_N$.

Division is subject to a condition, since from $3 \cdot 1 \equiv 3 \cdot 8 \pmod{21}$ one cannot deduce that 1 and 8 are congruent. A remainder $a$ has an inverse if there exists $b$ with $ab \equiv 1$, that is if there exist integers such that $ab + kN = 1$. A common divisor of $a$ and $N$ would divide 1, so that the condition $\gcd(a, N) = 1$ is necessary. It is also sufficient, because Euclid’s algorithm, followed backwards, writes the greatest common divisor as a combination of the two numbers. For $a = 5$ and $N = 21$ one has $21 = 4 \cdot 5 + 1$, therefore $5 \cdot (-4) \equiv 1$, and the inverse of 5 is 17.

Gabriel Lamé proved in 1844 that the number of divisions is at most five times that of the decimal digits of the smaller number. For integers of 600 digits 3000 are enough, and the calculation of the inverse is immediate.

## Groups {#gruppi}

A group is a set with an operation that satisfies four conditions: the result belongs to the set, the operation is associative, there exists a neutral element, every element has an inverse. If moreover the order of the factors is indifferent the group is called **commutative**. Among the examples already met are the remainders $\mathbb{Z}_N$ with addition, which form a group of $N$ elements. The invertible remainders with the product form another, denoted by $\mathbb{Z}_N^*$, and the number $\phi(N)$ of its elements is called Euler’s function. The strings of $n$ bits with the XOR are a group of $2^n$ elements, in which each is its own inverse. The unitary matrices of order $N$ are an infinite group, and for $N > 1$ a non-commutative one.

A **subgroup** is a part of the group that in its turn forms a group with the same operation. In a finite group the powers of an element $a$ repeat, and since one can divide by $a$ the first repetition is the neutral element. If $r$ is the smallest positive exponent with $a^r = 1$, called the **order** of $a$, the powers $1, a, \ldots, a^{r-1}$ are distinct and constitute a subgroup of $r$ elements.

```figura nome=orbita
The remainders modulo 21 arranged on a circle. The powers of 2 form a subgroup, their multiples by 5 occupy the remaining places among the invertible remainders.
```

## Lagrange’s theorem {#lagrange}

**Theorem.** The number of elements of a subgroup $H$ divides that of the elements of the finite group $G$.

For every $g$ consider the **coset** $gH$, formed by the products of $g$ with the elements of $H$. It has as many elements as $H$, because from $gh = gh'$ there follows $h = h'$. Two cosets that have an element in common coincide: if $gh = g'h'$ then $g = g'h'h^{-1}$, and every product $gk$ belongs to $g'H$. The cosets therefore divide $G$ into disjoint parts of the same size, and

$$|G| = |H| \cdot (\text{number of cosets}).$$

Applied to the subgroup of the powers, the theorem says that the order of an element divides $|G|$. Raising to the exponent $|G|$ one therefore always obtains the neutral element, and in the group $\mathbb{Z}_N^*$ this is Euler’s theorem:

$$a^{\phi(N)} \equiv 1 \pmod{N} \quad \text{for} \quad \gcd(a, N) = 1.$$

For $N$ prime $\phi(N) = N - 1$, and one finds Fermat’s statement again. Modulo 21 the invertible remainders are 12, and the possible orders are the divisors of 12. That of 2 is 6, and the cosets are two.

The experiment allows the two numbers to be changed. Every invertible remainder is joined by a chord to its own product by $a$, and the cosets appear as polygons travelled separately.

```esperimento nome=congruenze
```

## The Chinese remainder theorem {#cinese}

Suppose $N = pq$, with $p$ and $q$ without common divisors. With every remainder modulo $N$ associate the pair of its remainders modulo $p$ and modulo $q$. If two numbers give the same pair, their difference is a multiple of $p$ and of $q$, and hence of $N$: to different remainders there correspond different pairs. The pairs are $pq$, as many as the remainders, and the correspondence is complete. It preserves sums and products, so that

$$\mathbb{Z}_{pq} \cong \mathbb{Z}_p \times \mathbb{Z}_q, \quad \phi(pq) = \phi(p)\,\phi(q).$$

The name recalls a problem of the Chinese mathematician Sun Zi, who asked for a number of which the remainders by 3, by 5 and by 7 are known. The most important consequence for factoring concerns square roots. Modulo an odd prime the equation $x^2 \equiv 1$ has two solutions, 1 and $-1$, because $p$ must divide one of the factors of the product $(x - 1)(x + 1)$. Modulo $pq$ the solutions are four, one for every choice of sign in the two components.

```figura nome=quadro
The 21 remainders arranged according to the remainders by 3 and by 7. In amber the four square roots of 1.
```

From the two roots in which the signs differ, 8 and 13 in the case of 21, the factors are obtained: $8 - 1$ is a multiple of 7 and $8 + 1$ of 3, and two greatest common divisors extract them. Shor’s algorithm produces one of these roots as $a^{r/2}$, after having found the order $r$. The third exercise proves that the random choice of $a$ succeeds at least one time in two.

## Characters {#caratteri}

To find a subgroup with a quantum computer one needs the notion of **character**, which for a commutative group $G$ is a function with values on the unit circle that turns the operation into a product, $\chi(x + y) = \chi(x)\chi(y)$. For the two principal groups the characters are

$$\chi_k(x) = e^{2\pi ikx/N} \quad \text{on } \mathbb{Z}_N, \quad \chi_k(x) = (-1)^{k \cdot x} \quad \text{on strings of bits},$$

and are as many as the elements. The property from which the subsequent results are derived is the following: for every subgroup $H$

$$\sum_{x \in H} \chi(x) = |H| \text{ if } \chi = 1 \text{ on } H, \quad 0 \text{ otherwise}.$$

If in fact there exists $h$ in $H$ with $\chi(h) \neq 1$, replacing $x$ with $x + h$ the sum runs over the same terms in another order and turns out to be multiplied by $\chi(h)$, which is possible only if it is zero. With $H = G$ one obtains the orthogonality of the characters, on which the Fourier transform of lesson 4 is founded.

Now prepare a state that is the superposition of the elements of a coset $c + H$. The amplitude of the character $\chi$ in the transform is

$$\frac{1}{\sqrt{|G|\,|H|}} \sum_{x \in H} \chi(c + x) = \frac{\chi(c)}{\sqrt{|G|\,|H|}} \sum_{x \in H} \chi(x).$$

The coset appears only in the phase $\chi(c)$, and disappears from the probabilities. The characters that equal 1 on $H$, and no others, are therefore observed with equal frequency, so that a few readings are enough to identify $H$.

```figura nome=duale
The group of the remainders modulo 8. In blue the superposed elements, in amber the probabilities after the Fourier transform.
```

```esempio vista=amplitudes
// Applies the Fourier transform to the coset formed by 1 and 5, in the group of the remainders modulo 8.

// The digit on the left, which is worth 4.
qubit a;
// The central digit, which is worth 2.
qubit b;
// The digit on the right, which is worth 1.
qubit c;
// Gives the digit on the right the value 1.
x c;
// Superposes the two values of the digit on the left: the state contains 001 and 101.
h a;
// Begins the transform from the digit on the left.
h a;
// Adds a quarter turn when the first two digits are 1.
cp(pi / 2) b, a;
// Adds an eighth of a turn when the first and the third are 1.
cp(pi / 4) c, a;
// Continues with the central digit.
h b;
// Adds a quarter turn when the last two are 1.
cp(pi / 2) c, b;
// Ends with the digit on the right.
h c;
// Puts the digits back in the usual order: the outcomes are the even numbers.
swap a, c;
```
```uscita
000 1/4
010 1/4
100 1/4
110 1/4
```

The outcomes are the numbers $k$ for which $e^{2\pi i \cdot 4k/8} = 1$, and they identify the subgroup $\{0, 4\}$. Starting from 2 and 6 one would obtain the same frequencies.

## The classical counterpart {#classico}

In the groups of arithmetic an ordinary computer rapidly carries out products, inverses and powers. To find the order of an element no efficient classical method is known, although Lagrange’s theorem limits its values: to use it one would need $\phi(N)$, and whoever knows $\phi(pq) = pq - p - q + 1$ at once obtains the sum and the product of the two primes, and with them the factors.

The quantum procedure is the same for every commutative group. A function that takes a different value on each coset of an unknown subgroup prepares the state, the Fourier transform eliminates the dependence on the coset, and the readings give the characters. With strings of bits one obtains Simon’s algorithm, with the integers Shor’s. Alexei Kitaev gave in 1995 a formulation that comprises all commutative groups.

For non-commutative groups the characters are too few, and are replaced by unitary matrices of various orders. It is often known how to carry out the corresponding Fourier transform, and the difficulty shifts to the interpretation of the readings. Two cases are of practical interest: the group of permutations, from which one would obtain an algorithm to establish whether two networks are equal up to the names of the nodes, and that of the symmetries of a polygon, which Oded Regev connected with the short vectors of lattices. In neither of the two is an efficient method known, and on the absence of a method for the second is partly founded the confidence in the ciphers of module 8.

## Problem: The key of a cipher {#chiave}

In the RSA cipher choose $p = 11$, $q = 17$, with public exponent $e = 7$. Find with Euclid’s algorithm the exponent $d$ that deciphers, and prove that deciphering succeeds also for the messages divisible by $p$ or by $q$.

```svolgimento
The group $\mathbb{Z}_{187}^*$ has $10 \cdot 16 = 160$ elements, and the inverse of 7 modulo 160 is needed. The successive divisions are

$$160 = 22 \cdot 7 + 6, \quad 7 = 1 \cdot 6 + 1.$$

Going backwards, $1 = 7 - 6 = 7 - (160 - 22 \cdot 7) = 23 \cdot 7 - 160$. Therefore $d = 23$, and in fact $7 \cdot 23 = 161$.

If $m$ is invertible, Euler’s theorem gives $m^{161} = m \cdot m^{160} \equiv m$. If $m$ is divisible by 11 the theorem does not apply, and one reasons on the two components. Modulo 11 both $m$ and $m^{161}$ are zero. Modulo 17, if $m$ is not divisible by 17, Fermat’s theorem gives $m^{16} \equiv 1$, and since 160 is a multiple of 16 one has $m^{161} \equiv m$. The two numbers have the same remainders by 11 and by 17, and by the Chinese theorem they are congruent modulo 187.

The reasoning extends to every product of distinct primes. If a prime appeared squared, deciphering would fail for some messages: with $N = 9$ the message 3 has all its successive powers equal to zero, and no exponent restores it.
```

## Problem: A message to three recipients {#destinatari}

The same message $m$ is sent to three persons, who all use the exponent $e = 3$ with the moduli 55, 391 and 1189. Whoever intercepts it reads the ciphertexts 23, 164 and 539. Find $m$ without factoring any modulus.

```svolgimento
The three moduli are two by two without common divisors, as is verified with Euclid’s algorithm. The number $m^3$ has remainders 23, 164 and 539 with respect to them, and by the Chinese theorem it is determined modulo their product, 25 569 445. The message is smaller than the smallest modulus, 55, and therefore $m^3$ is smaller than $55^3 = 166\,375$, far below the product. The number sought is therefore exactly $m^3$, and one need only extract its ordinary cube root.

To find it one combines two congruences at a time. The numbers with remainder 23 modulo 55 are $23 + 55t$, and one requires $23 + 55t \equiv 164 \pmod{391}$, that is $55t \equiv 141$. The inverse of 55 modulo 391 is 64, since $55 \cdot 64 = 3520 = 9 \cdot 391 + 1$, and hence $t \equiv 141 \cdot 64 = 9024 \equiv 31$. The number is $23 + 55 \cdot 31 = 1728$, up to multiples of $55 \cdot 391 = 21\,505$. Divided by 1189 the number 1728 gives remainder 539, as required. It follows that

$$m^3 = 1728, \quad m = 12.$$

The attack was already known when Johan Håstad, in 1985, proved a general form of it, valid even if to every message a known datum is added, such as the time of sending. It leaves intact the difficulty of factoring the moduli and strikes the way in which the cipher is employed, and for this reason random digits are always added to messages before raising them to a power.
```

## Problem: One favourable choice in two {#favorevole}

Let $N = pq$ be the product of two distinct odd primes, and choose $a$ at random in $\mathbb{Z}_N^*$. Prove that with probability at least 1/2 the order $r$ is even and $a^{r/2}$ is different from $-1$ modulo $N$. Use the fact, proved by Gauss, that for $p$ prime $\mathbb{Z}_p^*$ is formed by the powers of a single element.

```svolgimento
By the Chinese theorem choosing $a$ is equivalent to choosing at random and independently its remainders $a_p$ and $a_q$. Let $r_p$ and $r_q$ be their orders. The power $a^x$ is 1 when $x$ is a multiple of both, and hence $r$ is their least common multiple. Denote by $2^\alpha$ and $2^\beta$ the greatest powers of 2 that divide $r_p$ and $r_q$.

If $\alpha < \beta$, the order $r$ is even, and $r/2$ is a multiple of $r_p$ and not of $r_q$. Then $a^{r/2}$ is 1 modulo $p$; modulo $q$ it is a square root of 1 different from 1, therefore $-1$. The choice is favourable, and the same happens if $\alpha > \beta$. If instead $\alpha = \beta$ the choice is unfavourable: when the two exponents are zero $r$ is odd, when they are positive $r/2$ is a multiple neither of $r_p$ nor of $r_q$, and $a^{r/2}$ is $-1$ in both components.

It remains to estimate the probability that $\alpha = \beta$. To this end let $g$ be an element whose powers give the whole of $\mathbb{Z}_p^*$, and let $2^s$ be the greatest power of 2 that divides $p - 1$. The element $g^x$ has $\alpha = s$ if and only if $x$ is odd, which happens for half of the exponents. The value $\alpha = s$ therefore has probability 1/2, and all the others together have the remaining probability. No value of $\alpha$ has probability greater than 1/2, and whatever $\beta$ may be

$$P(\alpha = \beta) \leq \frac{1}{2}.$$

The limit is attained modulo 21, where the favourable choices are 6 out of 12, while modulo 15 they are 6 out of 8.
```
