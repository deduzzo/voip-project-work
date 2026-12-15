# Come verificare la simulazione

## Nel browser

Apri la [console VoIP](https://deduzzo.github.io/voip-project-work/console/) e segui la [prova guidata](console.md). La stessa pagina si può aprire offline dal file `console/index.html` dopo aver estratto l’archivio.

| Azione | Risultato atteso |
| --- | --- |
| Ripeti la scansione | L’inventario contiene sempre dodici telefoni distinti. |
| Seleziona un altro telefono | Il display e la shell riportano i dati della nuova scheda. |
| Simula una chiamata, rispondi e termina | Al nome della Portineria si affianca il cronometro. Poco dopo la chiusura ricompare l’orologio. |
| Riproduci la traccia con perdite | Alla fine compaiono 360 pacchetti ricevuti e 40 persi. |
| Riproduci il silenzio digitale | Il livello resta a zero anche quando il contatore avanza. |
| Scegli `cat audio` | La risposta riprende i conteggi della prova corrente. |
| Scarica il diario | Nel JSON gli eventi sono in ordine cronologico. Nella pagina l’evento più recente compare in alto. |

## Test automatici

Con Node.js 22 o successivo apri un terminale nella cartella che contiene `package.json` ed esegui `npm test`. La suite usa le librerie incluse in Node.js. Puoi anche eseguirla con `node --test test/console.test.js`.

I [test](../test/console.test.js) controllano i dati dell’inventario, le risposte della shell e i campioni sintetici. Per verificare la perdita del 10% si confrontano le due tracce campione per campione. Negli intervalli previsti la versione con perdite contiene zeri. Fuori da quegli intervalli deve coincidere con la melodia completa.

Questi controlli riguardano il comportamento del simulatore. Per osservare i cambiamenti del display e ascoltare le tracce serve la prova nel browser.

[Torna alla presentazione](../README.md)
