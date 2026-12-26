# 1.7.1 · Stato delle verifiche

Verifica del 26 dicembre 2026, con Node.js, Python e Chromium in Linux.

## Verifiche

| Verifica | Esito e perimetro |
|---|---|
| Forma del codice | Prettier, ESLint e Ruff senza segnalazioni. |
| Prove unitarie | 81 superate: linguaggio, porte, risultati esatti, esperimenti, figure, parte storica, contenuti, glossario e indici, traduzioni, pagine, dipendenze fra moduli, robustezza. |
| Lezioni ed esempi | 78 programmi e 35 esercizi per ciascuna lingua. I risultati scritti nel testo coincidono con quelli calcolati; ogni soluzione è accettata, ogni testo di partenza e ogni risposta sbagliata sono respinti. In tre esempi i risultati sono troppi per essere scritti: viene controllata la sola esecuzione. |
| Laboratorio | `tests/browser/laboratory.py`: tutte le lezioni aperte, tutti i programmi eseguiti dalla pagina, passi in cinque viste, editor, file, collegamenti, esercizi, 30 domande con risposta, esperimenti, larghezza di telefono. |
| Figure | `tests/browser/figures.py`: 71 figure e 306 momenti per ciascuna lingua, disegnati per intero dentro la cornice; avvio, pausa e ripresa. |
| Glossario | `tests/browser/glossary.py`: 109 voci per ciascuna lingua, con 89 figure, 357 momenti e 20 circuiti; ricerca, moduli, indice analitico e indice dei nomi, rinvii al paragrafo della lezione e ritorno, larghezza di telefono. |
| Inglese | `tests/browser/english.py`: nessuna parola italiana in pagine, lezioni, viste, esercizi, guida ed esperimenti. |
| Accessibilità | `tests/browser/accessibility.py`: axe-core 4.14.1 in 33 situazioni, due temi e due larghezze, senza violazioni; schede, passi ed editor con la tastiera. |
| Sicurezza | `tests/browser/attacks.py`: testo ostile, 11 valori in cinque parti dell’indirizzo, cornici, script modificati. |
| Uso senza rete | `tests/browser/offline.py`, su HTTPS locale: apertura senza rete dopo la prima visita, copie alterate sostituite, passaggio a una versione nuova. |
| Sito pubblicato | Controlli e pubblicazione su GitHub riusciti; la pagina di ingresso e una lezione si aprono dall’indirizzo pubblico. |
| Integrità | SHA-256 di 296 file pubblicati e SRI di 80 risorse locali verificati. |

## Difetti trovati e corretti durante il collaudo

- Un programma interrotto a metà di `OPENQASM` o con decine di migliaia di segni consecutivi causava un errore interno: ora riceve un messaggio.
- Tre tabelle e una serie di pulsanti avevano nomi mancanti o discordanti per i lettori di schermo.
- Sul telefono i nomi dei moduli sparivano dall’intestazione.
- Sul telefono la pagina dei crediti era più larga dello schermo. La prova non se ne accorgeva, perché confrontava la pagina con una larghezza che cresceva insieme a essa.
- Le scritte incise nelle figure avevano tutte la stessa dimensione, perché il foglio di stile prevaleva su quella indicata da ciascuna.
- In due figure del glossario le scritte dei termini non ancora trattati avevano un contrasto insufficiente.
- La sigla `s` e la sigla `t`, già nomi di porte, impedivano la compilazione di due circuiti del glossario: ora una prova li esegue tutti.
- Sul telefono il numero di una formula lunga si sovrapponeva alla formula: ora questa scorre e il numero la segue.
- Con una voce in più nel menu, fra 1430 e 1520 pixel di larghezza l’intestazione occupava due righe.

## Limiti noti e parti non verificate

- La parte storica è fondata sulle opere indicate fra le fonti di ogni lezione, consultate in parte direttamente e in parte attraverso le voci della Stanford Encyclopedia of Philosophy, riassunti e rassegne storiografiche. Le posizioni degli storici su Planck provengono dalla rassegna di Olivier Darrigol; i libri di Klein, Kuhn, Bachelard e Lakatos non sono stati letti.
- Firefox, Safari e dispositivi veri: i passi sono nel [protocollo](protocollo.md).
- Le suite del browser sul sito pubblicato: sono state eseguite su un server locale con gli stessi file.
- La lettura dei file scaricati con Qiskit.
- I collegamenti alle slide e alle altre pagine esterne.
- axe-core decide soltanto una parte dei criteri di accessibilità.
