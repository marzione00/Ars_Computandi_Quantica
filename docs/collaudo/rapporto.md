# 1.9.4 · Stato delle verifiche

Verifica del 27 dicembre 2026, con Node.js, Python e Chromium in Linux. Prima della pubblicazione sono state ripetute la forma del codice, le prove unitarie, l’integrità e tutte le suite del browser.

## Verifiche

| Verifica | Esito e perimetro |
|---|---|
| Forma del codice | Prettier, ESLint e Ruff senza segnalazioni. |
| Prove unitarie | 104 superate: linguaggio, porte, risultati esatti, esperimenti, figure, parte storica, Algebra e Meccanica, contenuti, glossario e indici, bibliografia, traduzioni, pagine, dipendenze fra moduli, robustezza. |
| Lezioni ed esempi | 103 programmi e 35 esercizi per ciascuna lingua. I risultati scritti nel testo coincidono con quelli calcolati; ogni soluzione è accettata, ogni testo di partenza e ogni risposta sbagliata sono respinti. In tre esempi i risultati sono troppi per essere scritti: viene controllata la sola esecuzione. |
| Laboratorio | `tests/browser/laboratory.py`: tutte le lezioni aperte, tutti i programmi eseguiti dalla pagina, passi in cinque viste, editor, file, collegamenti, esercizi, 30 domande con risposta, 66 esercizi teorici con lo svolgimento, 19 esperimenti, larghezza di telefono. |
| Figure | `tests/browser/figures.py`: 142 figure e 559 momenti per ciascuna lingua, disegnati per intero dentro la cornice; avvio, pausa e ripresa. |
| Glossario | `tests/browser/glossary.py`: 141 voci per ciascuna lingua, con 121 figure, 471 momenti e 20 circuiti; ricerca, moduli, indice analitico e indice dei nomi, rinvii al paragrafo della lezione e ritorno, larghezza di telefono. |
| Inglese | `tests/browser/english.py`: nessuna parola italiana in pagine, lezioni, viste, esercizi, guida ed esperimenti. |
| Accessibilità | `tests/browser/accessibility.py`: axe-core 4.14.1 in 44 situazioni, due temi e due larghezze, senza violazioni; schede, passi ed editor con la tastiera. |
| Sicurezza | `tests/browser/attacks.py`: testo ostile, 11 valori in cinque parti dell’indirizzo, script modificati; il laboratorio non si avvia dentro un’altra pagina e si avvia nella finestra del sito personale di Marzio De Corato. |
| Uso senza rete | `tests/browser/offline.py`, su HTTPS locale: apertura senza rete dopo la prima visita, copie alterate sostituite, passaggio a una versione nuova. |
| Sito pubblicato | Dopo la pubblicazione si aprono dall’indirizzo pubblico la pagina di ingresso e una lezione per lingua, e si confronta il numero di versione. |
| Integrità | SHA-256 di 394 file pubblicati e SRI di 98 risorse locali verificati. |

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
- Con i gruppi del menu, sul telefono il nome della parte aperta non era più al centro.
- Nell’indice dei nomi Reinhard Werner compariva nelle lezioni che nominano Werner Heisenberg.

## Limiti noti e parti non verificate

- La revisione della prosa delle versioni 1.9.1 e 1.9.2 è stata controllata automaticamente su programmi, formule isolate, tabelle, fonti e anni, che coincidono con quelli della 1.9.0. Con la 1.9.2 tutti i testi in italiano sono stati letti per esteso; di quelli in inglese sono stati riletti i soli passi modificati. I testi attendono la lettura degli autori.
- Con la 1.9.4 le lezioni italiane sono state rilette insieme a formule, dimostrazioni, programmi ed esercizi, confrontando i rinvii fra le parti. Sono stati ricalcolati con un programma separato i valori delle tabelle di Algebra 8 e di Meccanica 6 e 7, i salti del transmon, i tempi di decadimento, la polarizzazione dei nuclei; gli altri valori numerici sono stati controllati a mano o dalle prove unitarie. I passi modificati sono i soli riletti in inglese.
- La parte storica è fondata sulle opere indicate fra le fonti di ogni lezione, consultate in parte direttamente e in parte attraverso le voci della Stanford Encyclopedia of Philosophy, riassunti e rassegne storiografiche. Le posizioni degli storici su Planck provengono dalla rassegna di Olivier Darrigol; i libri di Klein, Kuhn, Bachelard e Lakatos non sono stati letti.
- Per «Origini» e per i moduli da 0 a 8 il controllo delle voci bibliografiche e delle notizie, con ciò che resta senza riscontro, è in [fonti/storia.md](../fonti/storia.md).
- Delle 77 opere della bibliografia sono stati controllati autori, titolo, anno e pagine, per le 65 che hanno un DOI sui dati di Crossref. I commenti si fondano sulle lezioni, sui riassunti e sulla conoscenza generale delle opere: la maggior parte non è stata riletta per intero, e i giudizi attendono la lettura degli autori.
- In Algebra e Meccanica le notizie storiche sono state riscontrate in parte sulle opere e in parte su fonti secondarie; quelle sul problema di Sun Zi e sull’attacco di Håstad provengono da fonti secondarie. Le lezioni attendono la lettura degli autori.
- Firefox, Safari e dispositivi veri: i passi sono nel [protocollo](protocollo.md).
- Le suite del browser sul sito pubblicato: sono state eseguite su un server locale con gli stessi file.
- La lettura dei file scaricati con Qiskit.
- I collegamenti alle slide e alle altre pagine esterne.
- axe-core decide soltanto una parte dei criteri di accessibilità.
