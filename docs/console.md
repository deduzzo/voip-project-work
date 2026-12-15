# Tre minuti nella console VoIP

[Apri il pannello](https://deduzzo.github.io/voip-project-work/console/). Puoi seguire l’intera prova con il telefono **T-02**. Le icone **i** accanto ai titoli aprono le spiegazioni tecniche e i rimandi alla tesi.

## 1. Riconosci il telefono

Premi **Avvia scansione**. La pagina scorre le dodici schede incluse nella simulazione. Confronta T-01 e T-02. Appartengono entrambi alla Linea A, ma hanno versioni diverse del firmware. Nella sezione 5.4.3 della tesi racconto come il confronto fra due esemplari dello stesso modello abbia cambiato la mia richiesta al fornitore.

## 2. Segui la chiamata

Torna su **T-02** e premi **Simula chiamata**. Sul display dell’interno 202 compare la Portineria. Osserva la spia, premi **Rispondi** e guarda quando parte il cronometro. Con **Termina** il telefono torna a riposo. Puoi ingrandire il video per mostrare il display a chi segue la presentazione.

## 3. Confronta le tracce

In **Prova audio** scegli uno scenario alla volta e premi **Riproduci**. Ogni traccia dura otto secondi. Il browser raggruppa i campioni in blocchi da 20 millisecondi, ciascuno dei quali rappresenta un pacchetto.

| Scenario | Ricevuti | Persi | Che cosa si sente |
| --- | ---: | ---: | --- |
| Melodia completa | 400 | 0 | Tutte le note |
| Perdita del 10% | 360 | 40 | La melodia si interrompe in più punti |
| Silenzio digitale | 400 | 0 | Silenzio |

Nella prima e nell’ultima prova il contatore arriva a 400. La differenza si vede nella forma d’onda. Nel terzo scenario tutti i campioni valgono zero. I numeri di questa dimostrazione sono costruiti per il confronto e vanno tenuti separati dalle osservazioni sul campo descritte nella sezione 5.4.4.

## 4. Ritrova il risultato

Digita `whoami` nella shell. La risposta è `studente`, l’utente di fantasia della sessione. Scegli `cat audio` e confronta i valori con quelli nel pannello audio. Con `help` trovi gli altri comandi disponibili.

Scarica il diario in formato JSON. Dall’orario e dall’identificativo del telefono puoi ricostruire la sequenza delle prove anche dopo aver chiuso il browser. Il file esclude il testo digitato nella shell.

[Torna alla presentazione](../README.md) · [Verifica i risultati](verifica.md)
