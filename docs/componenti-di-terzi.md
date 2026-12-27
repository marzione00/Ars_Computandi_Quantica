# Provenienza e licenze dei componenti

Il sito non carica librerie: linguaggio, simulatore, viste ed esperimenti sono codice originale. Sono ripresi da altri progetti degli stessi autori, o distribuiti con la licenza di altri, i materiali seguenti.

## Da Ars Programmandi

Marzio De Corato, 2026, <https://github.com/marzione00/Ars_Programmandi>, versione 5.0.1, licenza [CC BY-NC-SA 4.0](../LICENSE).

| File | Che cosa cambia |
|---|---|
| `site/assets/common/theme.css`, `fonts.css`, `signature.css` | colori per la fase, intestazione divisa in tre sezioni |
| `site/assets/common/markdown.mjs`, `math.mjs` | formule con ket, bra, matrici |
| `site/assets/common/i18n.mjs`, `dom.mjs`, `theme.js`, `theme-button.mjs`, `guard.js` | ridotti a ciò che serve qui |
| `site/assets/lab/page/lab.css`, `site/assets/lab/lessons/lessons.css`, `notes.mjs` | adattati a un solo linguaggio |
| `tools/translations.mjs`, `english_pages.mjs`, `version.mjs`, `verify_release.py`, `check.py` | adattati alle pagine di questo sito |
| configurazione di Prettier, ESLint, Ruff; flussi in `.github/workflows/`; impianto delle prove e dei documenti | adattati |

## Da SistemiLab

Marzio De Corato e Danilo Bruschi, 2026, <https://github.com/marzione00/Archittetura_PUB_>, licenza [CC BY-NC-SA 4.0](../LICENSE): lo sfondo a esagoni, `site/assets/common/background.js`.

I simboli in `site/assets/images/symbols.svg` sono originali e vengono disegnati da `tools/symbols.py` nello stile di quelli di SistemiLab. Il marchio `mark.svg` e le icone che ne derivano sono originali.

## Caratteri

I caratteri in `site/assets/fonts/` (Chakra Petch, IBM Plex Sans, IBM Plex Mono) sono distribuiti con licenza SIL Open Font License 1.1; i testi si trovano nella stessa cartella e in [LICENSES/](../LICENSES).

## Strumenti di sviluppo

I pacchetti elencati in `package.json` e `tests/requirements.txt` servono soltanto a chi modifica il codice e non fanno parte della repository né del sito. axe-core, usato dalle prove di accessibilità, ha licenza MPL 2.0.

## Marchi

OpenQASM è un progetto indipendente. I nomi citati nelle lezioni appartengono ai rispettivi titolari, che non hanno approvato questo sito.
