---
titolo: Equazioni con errori
obiettivo: Cifrare un bit con un sistema lineare leggermente sbagliato.
simbolo: equazioni
fonti: O. Regev, On Lattices, Learning with Errors, 2005 | NIST, FIPS 203, 2024
---
Un sistema di equazioni lineari si risolve per eliminazione, anche con migliaia di incognite. Se però ogni equazione contiene un piccolo errore, l’eliminazione somma gli errori fra loro e il risultato non significa più nulla. Ritrovare la soluzione è il problema delle **equazioni con errori**, in inglese *learning with errors*, proposto da Oded Regev nel 2005.

Il segreto è un vettore $\mathbf{s}$ di numeri modulo $q$. La chiave pubblica è un elenco di righe

$$b_i = \mathbf{a}_i \cdot \mathbf{s} + e_i \pmod{q},$$

con $\mathbf{a}_i$ scelti a caso ed errori $e_i$ piccoli.

## Cifrare un bit {#cifrare}

1. Chi scrive sceglie a caso alcune righe e le somma, ottenendo $\mathbf{u}$ e $v$.
2. Se il bit è 1 aggiunge $q/2$ a $v$.
3. Chi conosce $\mathbf{s}$ calcola $v - \mathbf{u} \cdot \mathbf{s}$. Le parti grandi si cancellano e resta la somma degli errori, più eventualmente $q/2$.
4. Un risultato vicino a 0 vuol dire 0, uno vicino a $q/2$ vuol dire 1.

```esperimento nome=equazioni
```

Porta l’errore a 0: le prime quattro equazioni bastano per ricavare il segreto. Riportalo a 2: la stessa eliminazione dà un vettore senza rapporto con $\mathbf{s}$. Aumentandolo ancora, la decifrazione comincia a sbagliare. I parametri di un sistema reale stanno in mezzo: errori abbastanza grandi da nascondere il segreto e abbastanza piccoli da permettere la lettura.

## Fino a ML-KEM {#mlkem}

ML-KEM, lo standard FIPS 203, usa lo stesso principio con due modifiche. Al posto dei singoli numeri ci sono polinomi di 256 coefficienti modulo 3329, che riducono molto la dimensione delle chiavi. Lo schema viene poi rinforzato perché resista anche a chi invia cifrati costruiti apposta e osserva la risposta.

Il suo compito è l’**incapsulamento** di una chiave. Bob pubblica una chiave; Alice ne ricava un cifrato e un segreto di 32 byte; Bob, dal cifrato, ottiene lo stesso segreto. Da lì in poi i due usano un cifrario simmetrico come AES.

| Versione | Dimensione del reticolo | Chiave pubblica | Cifrato |
|---|---|---|---|
| ML-KEM-512 | 512 | 800 byte | 768 byte |
| ML-KEM-768 | 768 | 1184 byte | 1088 byte |
| ML-KEM-1024 | 1024 | 1568 byte | 1568 byte |

Una chiave pubblica su curva ellittica occupa 32 byte: la resistenza si paga in dimensioni, molto meno in tempo di calcolo.

ML-KEM stabilisce una chiave e non dice con chi. Per l’identità servono le firme, come ML-DSA. È la stessa distinzione incontrata con BB84: segretezza e autenticità sono due problemi separati.
