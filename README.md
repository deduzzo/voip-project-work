# Registro dei collaudi VoIP

Il telefono sulla mia scrivania riceveva le chiamate destinate a me, ma sul display compariva ancora il nome di chi mi aveva preceduto. Volevo capire dove fosse memorizzato quel nome e chi potesse cambiarlo una volta per tutte.

Da quella domanda è nato il mio project work sulla sicurezza della telefonia aziendale su rete IP (VoIP, *Voice over IP*). In questo repository trovi il **registro dei collaudi**, un’applicazione web che mostra come verificare se un telefono conserva le impostazioni assegnate dopo un intervento. Puoi provarla offline con i dati di dodici telefoni fittizi.

[Scarica il registro in formato ZIP](https://github.com/deduzzo/voip-project-work/archive/refs/heads/main.zip) · [Leggi la guida al progetto](docs/percorso.md) · [Consulta i test](docs/verifica.md)

## Perché controllare il telefono due volte

In un impianto aziendale, un server può distribuire a ogni telefono un **profilo**, cioè l’insieme delle impostazioni assegnate alla postazione. Quando il telefono le riceve di nuovo, si parla di **rinnovo del profilo**. Se sul server è rimasta una vecchia configurazione, una modifica eseguita sul singolo apparecchio può andare persa. Chi usa il telefono potrebbe continuare a fare e ricevere chiamate senza accorgersene.

Ho costruito il registro per confrontare due momenti della manutenzione. Al **collaudo** il tecnico verifica il servizio e annota il profilo presente sul telefono. Al **primo rinnovo** ripete le stesse verifiche. La scheda conserva entrambi gli esiti, così si può vedere che cosa è cambiato nel frattempo.

![Scheda di T-02. Il profilo passa da P-02 a P-01 mentre la prova di servizio riesce in entrambe le fasi.](docs/registro.png)

## Come leggere la demo

Estrai lo ZIP e apri `index.html` nel browser. Tutte le osservazioni sono già incluse nell’esempio. Il registro elabora i dati sul tuo computer, senza collegarsi a telefoni o centrali.

1. **Seleziona T-02.** Al collaudo il profilo era P-02. Al rinnovo è diventato P-01. Entrambe le prove di servizio sono riuscite. Prima di correggere il profilo, vorrei sapere se qualcuno ha autorizzato un cambio di assegnazione.
2. **Passa a T-04.** Il profilo è rimasto quello previsto, ma la seconda prova di servizio è fallita. Qui la priorità è capire se la postazione riesca ancora a ricevere chiamate.
3. **Scegli Linea C nel filtro Modello.** Tutti e quattro i telefoni hanno superato il collaudo. Per nessuno dei quattro è disponibile il controllo successivo.

Nell’intero registro **8 telefoni su 12** sono stati controllati due volte. Di questi, **5** hanno mantenuto il profilo previsto e superato entrambe le prove di servizio. Se dovessi scegliere da dove riprendere i controlli, partirei dalla Linea C. È l’unico modello per cui manca del tutto il riscontro dopo il rinnovo.

## Il rapporto con la tesi

Ho realizzato il registro per la tesi *Sicurezza delle Infrastrutture IT e IoT - Vulnerabilità e strategie di difesa nel campo della telefonia VoIP*, preparata nell’ambito del Master di II livello in *Cybersecurity and Critical Infrastructure Protection* dell’Università di Genova.

Ho studiato che cosa può accadere ai servizi aziendali se un telefono viene compromesso e come la rete e la centrale possano limitarne le conseguenze. Una parte del lavoro riguarda la manutenzione degli apparecchi mentre gli uffici e i reparti continuano a ricevere chiamate.

Per documentare le prove ho sviluppato una console che mi permetteva di risalire da ogni risultato al telefono e alla sessione in cui l’avevo ottenuto. Ho ripreso questa idea nel registro pubblico, sviluppato separatamente per illustrare il piano di monitoraggio del capitolo 8.

I dati della demo sono **interamente sintetici**. La console operativa, le configurazioni e i risultati delle sessioni reali restano riservati. L’allegato B della tesi fa riferimento alla [versione 1.0.0](https://github.com/deduzzo/voip-project-work/tree/v1.0.0).

## Documentazione e sorgenti

| Per approfondire | Dove leggere |
| --- | --- |
| Perché registrare due osservazioni per telefono e come funziona l’applicazione | [Dal collaudo al rinnovo](docs/percorso.md) |
| Che cosa significano i quattro esiti e come si contano i telefoni | [Dati e regole di classificazione](docs/dati.md) |
| Come ripetere i 15 test e confrontare il report con i risultati attesi | [Guida alla verifica](docs/verifica.md) |

L’[interfaccia web](app.js) e il [report da terminale](report.js) usano lo stesso [modulo di calcolo](core.js) e gli stessi [dati di esempio](esempio.js).
