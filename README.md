# Console VoIP e registro dei collaudi

**[Apri la console simulata](https://deduzzo.github.io/voip-project-work/console/)** · **[Apri il registro dei collaudi](https://deduzzo.github.io/voip-project-work/)** · [Segui la dimostrazione di tre minuti](docs/console.md)

Il telefono sulla mia scrivania riceveva le chiamate destinate a me, ma sul display compariva ancora il nome di chi mi aveva preceduto. Volevo capire dove fosse memorizzato quel nome e chi potesse cambiarlo una volta per tutte.

Da quella domanda è nato il mio project work sulla sicurezza della telefonia aziendale su rete IP (VoIP, *Voice over IP*). Qui puoi ripercorrere una sessione di prova e vedere perché una chiamata riuscita, da sola, dice poco sulla configurazione di un telefono.

## Una sessione nella console

[Apri la console](https://deduzzo.github.io/voip-project-work/console/) e avvia la scansione simulata. Nell’inventario trovi dodici telefoni di fantasia. Seleziona **T-02**, fai squillare l’interno 202 e rispondi alla Portineria. Sul display vedrai cambiare gli indicatori e partire il cronometro.

![La console con l’inventario, il display di T-02, la prova audio, la shell e il diario della sessione.](docs/console.png)

Per la prova audio ti suggerisco di ascoltare la melodia e poi selezionare **Silenzio digitale**. Il contatore arriva a 400 in entrambi i casi. Eppure nella seconda prova ogni campione è a zero. Quando preparavo la tesi, confrontare il conteggio con la traccia mi ha aiutato a capire fin dove potevo spingermi nell’interpretazione di un risultato.

Nella shell simulata scegli `cat profilo` e apri la [scheda di T-02 nel registro](https://deduzzo.github.io/voip-project-work/?telefono=T-02). Qui puoi confrontare le due verifiche già incluse nell’esempio. Le tue azioni restano separate nel **diario di sessione**, che puoi scaricare in formato JSON. Le icone **i** rimandano alle tecniche utilizzate, alle fonti e ai paragrafi della tesi.

## Come provarli offline

[Scarica il progetto in formato ZIP](https://github.com/deduzzo/voip-project-work/archive/refs/heads/main.zip) ed estrai la cartella. Apri `console/index.html` per la console oppure `index.html` per il registro. Le due applicazioni funzionano nel browser senza installazioni. I collegamenti esterni alle fonti richiedono Internet.

La scansione rilegge l’elenco incluso nella demo. Il browser disegna il telefono e sintetizza l’audio senza accedere a microfoni o telecamere. La shell interpreta solo i comandi didattici previsti e non comunica con un sistema operativo.

## Perché controllare il telefono due volte

In un impianto aziendale, un server può distribuire a ogni telefono un **profilo**, cioè l’insieme delle impostazioni assegnate alla postazione. Quando il telefono le riceve di nuovo, si parla di **rinnovo del profilo**. Se sul server è rimasta una vecchia configurazione, una modifica eseguita sul singolo apparecchio può andare persa. Chi usa il telefono potrebbe continuare a fare e ricevere chiamate senza accorgersene.

Ho costruito il registro per confrontare due momenti della manutenzione. Al **collaudo** il tecnico verifica il servizio e annota il profilo presente sul telefono. Al **primo rinnovo** ripete le stesse verifiche. La scheda conserva entrambi gli esiti, così si può vedere che cosa è cambiato nel frattempo.

![Scheda di T-02. Il profilo passa da P-02 a P-01 mentre la prova di servizio riesce in entrambe le fasi.](docs/registro.png)

## Come leggere il registro

Nel [registro](https://deduzzo.github.io/voip-project-work/) puoi passare da una scheda all’altra e confrontare tre casi.

1. **Seleziona T-02.** Al collaudo il profilo era P-02. Al rinnovo è diventato P-01. Entrambe le prove di servizio sono riuscite. Prima di correggere il profilo, vorrei sapere se qualcuno ha autorizzato un cambio di assegnazione.
2. **Passa a T-04.** Il profilo è rimasto quello previsto, ma la seconda prova di servizio è fallita. Qui la priorità è capire se la postazione riesca ancora a ricevere chiamate.
3. **Scegli Linea C nel filtro Modello.** Tutti e quattro i telefoni hanno superato il collaudo. Per nessuno dei quattro è disponibile il controllo successivo.

Nell’intero registro **8 telefoni su 12** sono stati controllati due volte. Di questi, **5** hanno mantenuto il profilo previsto e superato entrambe le prove di servizio. Se dovessi scegliere da dove riprendere i controlli, partirei dalla Linea C. È l’unico modello per cui manca del tutto il riscontro dopo il rinnovo.

## Il rapporto con la tesi

Ho realizzato il registro per la tesi *Sicurezza delle Infrastrutture IT e IoT - Vulnerabilità e strategie di difesa nel campo della telefonia VoIP*, preparata nell’ambito del Master di II livello in *Cybersecurity and Critical Infrastructure Protection* dell’Università di Genova.

Ho studiato che cosa può accadere ai servizi aziendali se un telefono viene compromesso e come la rete e la centrale possano limitarne le conseguenze. Una parte del lavoro riguarda la manutenzione degli apparecchi mentre gli uffici e i reparti continuano a ricevere chiamate.

Per documentare le prove ho sviluppato una console che mi permetteva di risalire da ogni risultato al telefono e alla sessione in cui l’avevo ottenuto. La simulazione pubblica riprende il percorso descritto nel capitolo 5. Il registro illustra il piano di monitoraggio del capitolo 8.

I dati della demo sono **interamente sintetici**. La console operativa, le configurazioni e i risultati delle sessioni reali restano riservati. L’allegato B della tesi rimanda alla [versione 1.0.0](https://github.com/deduzzo/voip-project-work/tree/v1.0.0).

## Documentazione e sorgenti

| Per approfondire | Dove leggere |
| --- | --- |
| Perché registrare due osservazioni per telefono e come funziona l’applicazione | [Dal collaudo al rinnovo](docs/percorso.md) |
| Che cosa significano i quattro esiti e come si contano i telefoni | [Dati e regole di classificazione](docs/dati.md) |
| Come seguire la chiamata e leggere i contatori | [Guida alla console](docs/console.md) |
| Come ripetere i 25 test e confrontare il report con i risultati attesi | [Guida alla verifica](docs/verifica.md) |

L’[interfaccia web](app.js) e il [report da terminale](report.js) usano lo stesso [modulo di calcolo](core.js) e gli stessi [dati di esempio](esempio.js). La [console simulata](console/) legge lo stesso inventario. Per eseguire tutti i test usa `npm test` con Node.js 22 o successivo.
