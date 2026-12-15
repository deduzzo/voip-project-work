# Tre minuti nella console VoIP

[Apri il pannello](https://deduzzo.github.io/voip-project-work/console/). Puoi seguire l’intera prova con **DEMO 03**. Le icone **i** aprono le spiegazioni tecniche e i rimandi alla tesi.

## 1. Dal nome sul display al telefono

Premi **Scansiona rete**. Nel log ricompaiono in sequenza le cinque righe preparate per la figura dell’inventario. Seleziona quella con il nome **DEMO 03** e apri **Dati telefono**.

| IP | Modello | Nome (display) | Interno | Fw |
| --- | --- | --- | --- | --- |
| 192.0.2.13 | 6867i | DEMO 03 | 9003 | 6.3.0.73 |

Nella tesi racconto come il confronto fra due esemplari dello stesso modello abbia cambiato la mia richiesta al fornitore. Il nome del modello da solo non mi diceva quale software fosse installato sull’esemplare che avevo davanti. Qui tutti i valori sono illustrativi. La pagina legge le schede incluse nella demo.

## 2. Il display e la musica

Abbassa il volume e premi **🎬 Show**. La traccia originale di *Für Elise* dura 13,5 secondi e viene riprodotta due volte. I LED seguono un’animazione sincronizzata con il tempo di riproduzione.

![Due letture della stessa immagine nella finestra Show.](show.png)

Lo stesso file grafico è leggibile come una matrice di 320 × 480 pixel a 16 bit oppure come una di 320 × 240 pixel a 32 bit. Nella prima vista compare un solo teschio. Nella seconda si ritrova l’immagine sdoppiata visibile nella fotografia del capitolo 4. Le due viste permettono di confrontare ciò che appariva sulla console con ciò che vedeva la persona alla scrivania.

**Ferma** interrompe la musica. Se chiudi solo la finestra, la riproduzione prosegue e **Display live** riapre la vista. Quando il brano finisce i LED si spengono. Premi **Riavvia telefono** per cancellare l’immagine sul telefono selezionato.

## 3. La chiamata e la tastiera

In **Display live** premi **Simula chiamata**. Sul display dell’interno 9003 compare la Portineria. Premi **Rispondi** e guarda quando parte il cronometro. Con **Termina** il telefono torna a riposo dopo qualche secondo. Chiudi la finestra e scegli **Apri sessione** nella sezione della tastiera. Prova a comporre 9004 e a correggere l’ultima cifra. I tasti aggiornano soltanto il display.

## 4. Una melodia, tre tracce

Scegli uno scenario nel riquadro di ascolto e premi **Avvia ascolto**. La forma d’onda rappresenta tutta la traccia, mentre il cursore indica il punto di ascolto. Il browser raggruppa i campioni in blocchi da 20 millisecondi, ciascuno dei quali rappresenta un pacchetto.

| Scenario | Ricevuti | Persi | Che cosa si sente |
| --- | ---: | ---: | --- |
| Melodia completa | 400 | 0 | Quattro frasi musicali intervallate da pause |
| Perdita del 10% | 360 | 40 | Interruzioni nei tratti indicati in arancione |
| Silenzio digitale | 400 | 0 | Tutti i campioni sono a zero |

Premi **Registra** durante la melodia, lascia passare qualche secondo e premi **Ferma**. Scegli **Salva WAV** prima di cambiare scenario. Il file contiene solo il tratto selezionato della traccia sintetica. Le tre prove durano otto secondi e sono indipendenti dalla musica dello Show.

## 5. Rileggere la sessione

Apri **Shell** e scegli `cat telefono`, poi `cat audio`. La prima risposta descrive la scheda selezionata, la seconda riporta i contatori della prova corrente. Con `help` puoi leggere le frasi riconosciute dal terminale didattico. Il browser non esegue comandi di sistema.

**Scarica diario** salva gli ultimi 200 eventi in ordine cronologico. I tre comandi sotto **Stato telefoni** riguardano invece l’inventario. Per il PDF scegli il salvataggio nella finestra di stampa.

Le voci storiche **ⓘ** rimandano a quattro passi della tesi sul confronto fra esemplari, sul display, sui permessi e sul controllo dei file. Ogni estratto riporta la sezione da cui proviene.

[Torna alla console](https://deduzzo.github.io/voip-project-work/console/) · [Verifiche](verifica.md)
