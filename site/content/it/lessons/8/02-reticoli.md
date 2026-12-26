---
titolo: Reticoli e basi
obiettivo: Vedere perché una base corta è un segreto.
simbolo: reticolo
fonti: D. Micciancio, O. Regev, Lattice-based Cryptography, 2009
---
Un **reticolo** è l’insieme dei punti che si raggiungono sommando multipli interi di alcuni vettori, la base. Nel piano ne bastano due: $\mathbf{b}_1$ e $\mathbf{b}_2$ generano tutti i punti $p\,\mathbf{b}_1 + q\,\mathbf{b}_2$ con $p$ e $q$ interi.

Lo stesso reticolo ha infinite basi. Alcune sono corte e quasi perpendicolari, altre lunghe e quasi parallele. Passare da una base corta a una lunga è facile: basta combinare i vettori con coefficienti interi. Il percorso inverso, quando le dimensioni sono centinaia, è il problema difficile su cui poggia questa parte della crittografia.

## Il punto più vicino {#vicino}

Si prende un punto del reticolo e lo si sposta un poco. Chi riceve il punto spostato deve ritrovare quello di partenza. Il metodo più semplice scrive la posizione nelle coordinate della base e arrotonda agli interi.

```esperimento nome=reticolo
```

Con la base corta le celle dell’arrotondamento sono compatte e il punto trovato è quasi sempre quello giusto. Con la base lunga sono strisce sottili: uno spostamento minimo attraversa il bordo e porta lontano. I punti disegnati sono gli stessi; cambia soltanto il modo di descriverli.

Una base corta si comporta quindi come una **chiave segreta** e una base lunga come una **chiave pubblica**. Chiunque può scegliere un punto e aggiungere un disturbo; solo chi conosce la base corta sa toglierlo.

## Dalla figura alla pratica {#dimensioni}

In due dimensioni il segreto non regge: un procedimento già noto a Lagrange e Gauss riduce subito qualunque base alla più corta. Al crescere della dimensione i metodi conosciuti, come LLL e BKZ, trovano basi sempre meno buone, oppure richiedono un tempo che cresce in modo esponenziale.

Il calcolo quantistico non cambia il quadro. L’algoritmo di Shor sfrutta un periodo legato a una struttura di gruppo commutativo, e nessuno ha trovato un modo di ricondurvi questi problemi. I miglioramenti quantistici noti per la ricerca di vettori corti riducono l’esponente senza eliminarlo.

I sistemi in uso non pubblicano direttamente una base: nascondono il segreto in un sistema di equazioni leggermente sbagliate, che è l’argomento della prossima lezione. Trovarlo equivale a cercare un punto vicino in un reticolo di dimensione alta.
