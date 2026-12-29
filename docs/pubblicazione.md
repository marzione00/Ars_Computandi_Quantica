# Pubblicazione e controlli

## Pubblicazione su GitHub Pages

Il flusso [Pubblica](../.github/workflows/pubblica.yml) si avvia a ogni aggiornamento di `main`. Prima di pubblicare la cartella `site/`, GitHub Actions controlla lo stile del codice, esegue le prove unitarie e verifica l’integrità dei file. Se uno dei controlli fallisce, rimane disponibile la versione precedente.

Alla prima configurazione del repository aprire **Settings → Pages** e, nella sezione **Build and deployment**, selezionare **GitHub Actions** come **Source**. Dalla scheda **Actions** si può avviare manualmente il flusso **Pubblica**.

## Consultazione locale

Dalla cartella principale del progetto avviare il server HTTP e aprire <http://127.0.0.1:8000/> nel browser.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

L’apertura diretta dei file con `file://` impedisce il normale caricamento dei moduli. Il server HTTP locale permette di consultare il sito. Per la copia senza rete il laboratorio registra il *service worker* soltanto su HTTPS. La prova `offline` avvia un server HTTPS locale per verificare questa funzione.

## Verifiche

Dopo la [preparazione dell’ambiente](sviluppo.md#preparazione), il comando seguente esegue le prove unitarie e verifica le impronte SHA-256 e gli attributi di integrità delle risorse (SRI).

```sh
python3 tools/check.py
```

L’opzione `--style` aggiunge i controlli di Prettier, ESLint e Ruff. Con `--browser` si eseguono anche le prove in Chromium, che richiedono Playwright e OpenSSL. Se manca un programma necessario, la verifica si interrompe e ne indica il nome.

[Esiti e limiti del collaudo](collaudo/rapporto.md) · [Protocollo manuale](collaudo/protocollo.md)

## Preparazione di una versione

1. Aggiornare i sorgenti in `site/` e le corrispondenti traduzioni secondo le [convenzioni del progetto](struttura.md#le-due-lingue).
2. Eseguire `node tools/version.mjs X.Y.Z` sostituendo `X.Y.Z` con il nuovo numero di versione. Il comando aggiorna `package.json`, `CITATION.cff`, il README, `site/sw.js` e i crediti italiani. Allineare anche i due campi `version` del progetto in `package-lock.json`, uno alla radice e l’altro in `packages[""]`. Registrare le modifiche nella [cronologia](cronologia.md).
3. Eseguire prima `npm run format` e poi `npm run refresh`. Il secondo comando rigenera anche i crediti inglesi e calcola le impronte sul contenuto definitivo dei file.
4. Eseguire `python3 tools/check.py --style --browser` e riportare i risultati nel [rapporto di collaudo](collaudo/rapporto.md).
5. Aprire una pull request verso `main`. Dopo il merge, controllare l’esito del flusso **Pubblica** e confrontare il numero di versione nei crediti delle due lingue con quello di `package.json`.

Se il browser ha già una copia per l’uso senza rete, continua a usare la versione attiva mentre scarica la nuova. Una volta completato il download, chiudere tutte le schede del sito e riaprirlo per passare alla versione aggiornata.
