# Console VoIP

**[Apri la simulazione](https://deduzzo.github.io/voip-project-work/console/)** · [Segui una prova di tre minuti](docs/console.md) · [Consulta le verifiche](docs/verifica.md)

Il telefono sulla mia scrivania riceveva le chiamate destinate a me, ma sul display compariva ancora il nome di chi mi aveva preceduto. Cercando di capire chi potesse cambiarlo, ho cominciato a studiare come un telefono IP dialoga con la centrale e con i sistemi che lo gestiscono.

La console che ho sviluppato per il project work mi permetteva di passare dall’elenco dei telefoni alla scheda di un singolo apparecchio. In questa versione pubblica ho ripreso la struttura della pagina, i comandi e l’aspetto del pannello originale. Al posto dei dati della sede ci sono le cinque schede di esempio che ho usato per illustrare l’inventario nella tesi.

![Mappatura dei cinque telefoni, DEMO 03 selezionato e prova audio con il 10% di perdita.](docs/console.png)

## Che cosa vedeva chi era davanti al telefono?

Nella [console](https://deduzzo.github.io/voip-project-work/console/) lascia selezionato **DEMO 03**, abbassa il volume e premi **🎬 Show**. Partirà la stessa traccia di *Für Elise* che ho usato nella dimostrazione. Guarda il display del 6867i e confrontalo con l’anteprima verticale. Sul telefono comparivano due teschi affiancati. La fotografia nel capitolo 4 della tesi mostra proprio questa differenza.

![Il telefono virtuale mostra la grafica sdoppiata. L’anteprima verticale mostra un solo teschio.](docs/show.png)

Per ricostruire le due viste ho usato lo stesso file grafico del progetto. Anche dopo la fine del brano la scritta rimane visibile. Premi **Riavvia telefono** per tornare alla schermata iniziale. Il disegno dell’apparecchio e il lampeggio delle spie sono ricostruzioni nel browser.

## Una prova di ascolto

Scegli **Melodia completa** e premi **Avvia ascolto**. Ripeti la prova con **Silenzio digitale**. In otto secondi il contatore raggiunge 400 pacchetti in entrambi i casi. Che cosa puoi dire di una conversazione se conosci soltanto quel numero?

Nella [guida](docs/console.md) spiego come confrontare le tracce, salvarne un estratto e ritrovare i conteggi nel terminale. Le icone **i** collegano ogni funzione al capitolo pertinente della tesi. Le voci storiche contrassegnate da **ⓘ** aprono estratti del testo e non eseguono operazioni.

## Uso offline e verifiche

[Scarica lo ZIP](https://github.com/deduzzo/voip-project-work/archive/refs/heads/main.zip), estrailo e apri `console/index.html`. La pagina contiene tutto il necessario per la prova. Solo i collegamenti alle fonti esterne richiedono Internet. L’inventario è fisso, la shell ha un vocabolario chiuso e le registrazioni provengono dal segnale sintetico. La pagina non richiede microfono o fotocamera e non si collega ad alcun telefono.

Con Node.js 22 o successivo puoi eseguire `npm test` nella cartella estratta. La [scheda di verifica](docs/verifica.md) riporta i risultati attesi per le prove nel browser.

## Il project work

Ho realizzato questa simulazione per la tesi *Sicurezza delle Infrastrutture IT e IoT - Vulnerabilità e strategie di difesa nel campo della telefonia VoIP*, preparata nell’ambito del Master di II livello in *Cybersecurity and Critical Infrastructure Protection* dell’Università di Genova.

La sezione 5.4 racconta lo sviluppo della console utilizzata nella sede. Nell’allegato B descrivo il passaggio dalle osservazioni raccolte durante il progetto alla dimostrazione pubblica. I [sorgenti qui disponibili](console/) riguardano la simulazione. La console operativa, le configurazioni e le registrazioni originali restano riservate.
