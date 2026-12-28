# Collaudo manuale

Le prove automatiche usano Chromium. Prima di dare il sito a una classe conviene ripetere sui dispositivi veri i passi seguenti e annotare data, dispositivo, sistema, browser ed esito. Una verifica che manca resta segnata come mancante.

## Sul sito pubblicato

1. Aprire la pagina di ingresso e un modulo; nella console del browser non devono comparire errori o violazioni della politica.
2. Seguire una lezione dall’inizio alla fine: programma, rallentatore in ogni vista, esercizio sbagliato e poi giusto.
3. Copiare il collegamento di un programma e aprirlo su un altro dispositivo.
4. Scaricare un file `.qasm` e aprirlo con Qiskit: le probabilità devono coincidere, tenendo conto dell’ordine dei bit.
5. Dopo una prima visita togliere la rete e riaprire il sito.
6. Passare all’inglese e tornare indietro dalla stessa lezione.

## Dispositivi

| Ambiente | Aspetti da verificare |
|---|---|
| Windows e Linux, Chrome e Firefox | disposizione, tastiera, formule, file scaricati |
| macOS, Safari | formule MathML, service worker, cerchi delle fasi |
| iPad, verticale e orizzontale | tocco, tastiera virtuale nell’editor, cambio di orientamento |
| Telefono Android e iPhone | una parte alla volta, scorrimento del circuito, comandi raggiungibili con il pollice |
| Lettore di schermo (VoiceOver, NVDA) | frase di ogni passo annunciata, tabelle dei risultati, schede |
| Proiettore | leggibilità dei due temi dal fondo dell’aula, ingrandimento al 200% |
