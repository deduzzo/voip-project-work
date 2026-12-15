# Dalla chiamata al collaudo di T-02

Se il telefono squilla e riesco a rispondere, posso dire che ha conservato le impostazioni assegnate? Per capirlo seguo l’interno **202** dalla [console VoIP](https://deduzzo.github.io/voip-project-work/console/) al registro.

La dimostrazione richiede circa tre minuti. Le icone **i** spiegano come ho lavorato nel progetto e che cosa ho simulato nel browser.

## 1. Riconoscere il telefono

In **Inventario** premi **Avvia scansione**. Tra i dodici telefoni fittizi seleziona prima **T-01** e poi **T-02**. Entrambi appartengono alla Linea A. Il primo usa il firmware `A.2.1`, il secondo `A.2.3`. Se avessi annotato solo il modello, avrei perso questa differenza.

## 2. Seguire la chiamata e ascoltare il segnale

Con **T-02** selezionato, premi **Simula chiamata**. Sul display compare «Portineria». Premi **Rispondi**, osserva il tempo di conversazione e poi scegli **Termina**. Il browser disegna il telefono e i suoi indicatori su un *canvas* e genera la suoneria.

In **Prova audio** seleziona a turno i tre scenari e premi ogni volta **Riproduci**. Ogni traccia dura otto secondi. A 8 kHz, ciascun pacchetto simulato contiene 20 millisecondi di audio, pari a 160 campioni.

| Scenario | Pacchetti ricevuti | Che cosa si sente |
| --- | ---: | --- |
| Melodia completa | 400 | Tutte le note |
| Perdita del 10% | 360 | Brevi interruzioni |
| Silenzio digitale | 400 | Nessun suono |

Nella prima e nell’ultima prova il contatore arriva a 400. La forma d’onda mostra la differenza che hai appena ascoltato.

## 3. Confrontare il collaudo con il rinnovo

Nella **Shell Unix** digita `whoami`. La risposta è `studente`, l’utente fittizio della simulazione. Prova poi `cat profilo` e apri la [scheda di T-02 nel registro](https://deduzzo.github.io/voip-project-work/?telefono=T-02). Le due viste leggono gli stessi [dati di esempio](../esempio.js).

Al collaudo il telefono aveva il profilo previsto, **P-02**. Al primo rinnovo ha ricevuto **P-01**. Entrambe le prove di servizio sono riuscite. È il confronto tra i profili a spiegare l’esito **Difforme**.

La scheda contiene gli esiti prestabiliti dell’esempio. Il **Diario di sessione** raccoglie le azioni svolte durante la dimostrazione. Puoi scaricarlo in formato JSON. Il file esclude il testo digitato nella shell.

Nella tesi riprendo il ruolo del sistema operativo nel § 4.1, la console e la lettura delle prove nei §§ 5.4.1–5.4.5 e il controllo al rinnovo nei §§ 8.2–8.3.

[Torna alla presentazione del progetto](../README.md)
