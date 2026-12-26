---
titolo: Lattices and bases
obiettivo: See why a short basis is a secret.
simbolo: reticolo
fonti: D. Micciancio, O. Regev, Lattice-based Cryptography, 2009
---
A **lattice** is the set of the points reached by adding whole multiples of some vectors, the basis. In the plane two are enough: $\mathbf{b}_1$ and $\mathbf{b}_2$ generate all the points $p\,\mathbf{b}_1 + q\,\mathbf{b}_2$ with $p$ and $q$ whole numbers.

The same lattice has infinitely many bases. Some are short and almost perpendicular, others long and almost parallel. Going from a short basis to a long one is easy: it is enough to combine the vectors with whole coefficients. The way back, when the dimensions are hundreds, is the hard problem on which this part of cryptography rests.

## The nearest point {#vicino}

Take a point of the lattice and move it a little. Whoever receives the moved point must find the original one. The simplest method writes the position in the coordinates of the basis and rounds to whole numbers.

```esperimento nome=reticolo
```

With the short basis the cells of the rounding are compact and the point found is almost always the right one. With the long basis they are thin strips: a tiny shift crosses the border and leads far away. The points drawn are the same; only the way of describing them changes.

A short basis therefore behaves like a **secret key** and a long basis like a **public key**. Anyone can choose a point and add some noise; only those who know the short basis can remove it.

## From the picture to practice {#dimensioni}

In two dimensions the secret does not hold: a procedure already known to Lagrange and Gauss reduces any basis to the shortest one at once. As the dimension grows the known methods, such as LLL and BKZ, find bases that are less and less good, or require a time that grows exponentially.

Quantum computing does not change the picture. Shor's algorithm exploits a period linked to the structure of a commutative group, and nobody has found a way of bringing these problems back to it. The known quantum improvements in the search for short vectors reduce the exponent without removing it.

The systems in use do not publish a basis directly: they hide the secret in a system of slightly wrong equations, which is the subject of the next lesson. Finding it is equivalent to looking for a nearby point in a lattice of high dimension.
