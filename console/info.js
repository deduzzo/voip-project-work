'use strict';

(() => {
  const links = {
    web: ['WebSocket nel browser', 'https://developer.mozilla.org/en-US/docs/Web/API/WebSocket'],
    json: ['Formato JSON · RFC 8259', 'https://www.rfc-editor.org/rfc/rfc8259.html'],
    ip: ['Indirizzi per la documentazione · RFC 5737', 'https://www.rfc-editor.org/rfc/rfc5737.html'],
    sip: ['Segnalazione SIP · RFC 3261', 'https://www.rfc-editor.org/rfc/rfc3261.html'],
    canvas: ['Canvas API', 'https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API'],
    rtp: ['Trasporto RTP · RFC 3550', 'https://www.rfc-editor.org/rfc/rfc3550.html'],
    cn: ['Rumore di conforto · RFC 3389', 'https://www.rfc-editor.org/rfc/rfc3389.html'],
    sound: ['Web Audio API', 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API'],
    unix: ['Manuale di whoami', 'https://man7.org/linux/man-pages/man1/whoami.1.html'],
    docs: ['Guida alla dimostrazione', 'https://github.com/deduzzo/voip-project-work/blob/main/docs/console.md']
  };
  const pagine = {
    guida: {
      titolo: 'Una prova con DEMO 03',
      voci: [
        ['1. Trova il telefono', 'Premi «Scansiona rete» e cerca DEMO 03. È il 6867i con interno 9003. Apri «Dati telefono» per confrontare la scheda con la riga selezionata.'],
        ['2. Guarda e ascolta', 'Abbassa il volume e premi «Show». Mentre suona Für Elise, guarda i LED e confronta l’anteprima con il display del telefono. Al termine, premi «Riavvia telefono» per tornare alla schermata iniziale.'],
        ['3. Segui una chiamata', 'Apri «Display live», premi «Simula chiamata» e rispondi. Il cronometro parte. Come puoi capire se nella traccia c’è qualcosa da ascoltare?'],
        ['4. Confronta due tracce', 'Con «Avvia ascolto» riproduci prima «Melodia completa», poi «Silenzio digitale». Confronta il livello del segnale e il conteggio finale. Ritrovi le due prove nel log eventi.'],
        ['Per approfondire', 'Le icone «i» spiegano come funziona ciascuna parte del pannello e rimandano alle sezioni della tesi. Tutte le prove si svolgono nel browser.']
      ],
      tesi: '§ 5.4 · La console che ho sviluppato per il progetto', fonti: ['docs']
    },
    inventario: {
      titolo: 'Dal nome sul display alla scheda del telefono',
      voci: [
        ['Nel progetto', 'Per risalire al telefono che avevo davanti dovevo mettere in relazione il nome sul display, l’interno e l’indirizzo IP. Annotavo anche il modello e la versione del firmware, indicata nella colonna «Fw».'],
        ['Nella demo', '«Scansiona rete» mostra in sequenza le cinque schede preparate per le figure della tesi. Gli indirizzi da 192.0.2.11 a 192.0.2.15 sono riservati alla documentazione. Il browser legge i dati dalla pagina senza contattare dispositivi.'],
        ['Che cosa osservare', 'Seleziona DEMO 03 e apri «Dati telefono». Alla riga del 6867i corrispondono l’indirizzo 192.0.2.13, l’interno 9003 e il firmware 6.3.0.73.']
      ],
      tesi: '§§ 3.3 e 5.4.2 · Perimetro e inventario dei telefoni', fonti: ['ip','docs']
    },
    stato: {
      titolo: 'I telefoni presenti nella simulazione',
      voci: [
        ['Che cosa conta il riepilogo', 'Le cinque schede rappresentano cinque modelli diversi. Hanno tutte la stessa versione illustrativa del firmware. I numeri si riferiscono soltanto agli esempi della pagina.'],
        ['Come conservare la tabella', 'Usa «Report PDF» e scegli il salvataggio in PDF nella finestra di stampa. Scegli Markdown per inserire la tabella in un documento o JSON per rileggere i campi con un programma.']
      ],
      tesi: '§ 5.4.2 e allegato B.3 · Inventario ed esportazione delle schede', fonti: ['json','docs']
    },
    diario: {
      titolo: 'Rileggere il log eventi',
      voci: [
        ['Nel progetto', 'Il servizio locale in Node.js aggiornava la pagina tramite WebSocket. Il log mi permetteva di ricostruire la sequenza delle prove anche dopo un cambio di schermata.'],
        ['Che cosa cercare', 'Ritrova sullo stesso telefono «Melodia completa» e «Silenzio digitale». Il conteggio finale coincide. Il nome della traccia permette di distinguere i due ascolti.']
      ],
      tesi: '§§ 3.4, 5.4.1 e 5.4.5 · Come collegare una prova alla sua sessione', fonti: ['web','docs']
    },
    audio: {
      titolo: 'Quanti pacchetti, quanto suono',
      voci: [
        ['Nel progetto', 'Guardavo insieme il numero di pacchetti ricevuti e il livello del segnale decodificato. Alcuni pacchetti descrivevano il rumore di conforto usato nelle pause.'],
        ['Nella demo', '«Avvia ascolto» riproduce otto secondi di audio generato nel browser. Il microfono resta escluso. Ogni blocco di 20 millisecondi contiene 160 campioni a 8 kHz e rappresenta un pacchetto.'],
        ['Che cosa osservare', 'Con la melodia completa e il silenzio digitale arrivano 400 pacchetti. Nel secondo caso tutti i campioni valgono zero. Con «Perdita del 10%» ne arrivano 360 e parte della melodia si sente ancora.']
      ],
      tesi: '§§ 5.1, 5.2 e 5.4.4 · Stato della chiamata e interpretazione dei contatori', fonti: ['rtp','cn','sound']
    },
    registrazione: {
      titolo: 'Salvare una parte della traccia',
      voci: [
        ['Prova con la melodia', 'Premi «Avvia ascolto» e poi «Registra». Lascia passare qualche secondo, premi «Ferma» e scegli «Salva WAV». Riascolta il file per riconoscere il punto da cui è iniziata la registrazione.'],
        ['Che cosa contiene il file', 'Il browser salva i campioni della traccia sintetica in formato PCM mono a 16 bit, 8 kHz. I suoni della stanza restano esclusi.']
      ],
      tesi: 'Allegato B, sezioni B.3 e B.4 · Ascolto e verifica delle tracce sintetiche', fonti: ['sound','docs']
    },
    show: {
      titolo: 'Show · Für Elise e il display del 6867i',
      voci: [
        ['La sequenza', '«Show» riproduce due volte il brano di 13,5 secondi della dimostrazione originale. I LED seguono la musica. «Ferma» interrompe la riproduzione.'],
        ['Perché compaiono due teschi?', 'Nell’anteprima verticale si vede un solo teschio. Sul telefono fotografato durante la prova la stessa immagine compariva sdoppiata. Ho mantenuto entrambe le viste per mostrare la differenza.'],
        ['Al termine', 'Finita la musica, la scritta «YOU ARE OWNED» resta sul display virtuale. Premi «Riavvia telefono» per tornare alla schermata iniziale. Se chiudi solo la finestra, puoi riaprirla con «Display live».']
      ],
      tesi: '§ 4.1 e allegato B.3 · Il display del telefono e la simulazione pubblica', fonti: ['canvas','sound','docs']
    },
    led: {
      titolo: 'Le spie del telefono',
      voci: [
        ['Durante «Show»', 'Segui l’accensione delle spie mentre suona il brano. Quando la musica finisce, confronta lo stato dei LED con l’immagine rimasta sul display.'],
        ['Come leggere gli indicatori', 'Le spie sono una ricostruzione visiva. Il ritmo segue il tempo della traccia nel browser. Per capire se una traccia contiene suoni, guarda anche il livello del segnale nella sezione di ascolto.']
      ],
      tesi: '§§ 4.1 e 5.4.4 · Indicatori del telefono e osservazioni sull’audio', fonti: ['canvas','docs']
    },
    video: {
      titolo: 'Il display durante una chiamata',
      voci: [
        ['Nel progetto', 'Per documentare ciò che vedeva la persona alla scrivania ho fotografato il telefono. Durante le prove seguivo i cambiamenti di stato dal browser.'],
        ['Nella demo', 'Apri «Display live» e premi «Simula chiamata». Osserva il nome del chiamante, rispondi e segui il cronometro. Il browser disegna la scena su un canvas senza accedere alla telecamera.'],
        ['Che cosa osservare', 'Il cronometro indica da quanto tempo è attiva la chiamata. Per sapere se c’è un segnale udibile, confronta le tracce nella sezione di ascolto.']
      ],
      tesi: '§§ 5.3, 5.4.1 e 5.4.5 · Display, interno e aggiornamenti durante la sessione', fonti: ['sip','web','canvas']
    },
    tastiera: {
      titolo: 'Comporre un interno sul display virtuale',
      voci: [
        ['Una prova', 'Digita 9003, cancella l’ultima cifra e sostituiscila con 4. Segui il cambio sul display e confronta il numero composto con l’interno assegnato al telefono.'],
        ['Dove finiscono le cifre', 'La tastiera aggiorna soltanto il display virtuale. Le cifre rimangono nella pagina e non parte alcuna chiamata.']
      ],
      tesi: '§§ 5.3 e 5.4.2 · Interno e identificazione del telefono', fonti: ['canvas','docs']
    },
    shell: {
      titolo: 'La scheda vista dal terminale',
      voci: [
        ['Nella demo', 'La shell riconosce un piccolo insieme di comandi. Le risposte provengono dalla scheda selezionata e dalla prova audio. Il browser non esegue programmi e non legge file dal computer.'],
        ['Una prova', 'Usa help per l’elenco, cat telefono per rileggere la scheda e cat audio per i conteggi della traccia. Le frecce su e giù richiamano le righe precedenti.'],
        ['Identità e interno', 'Con whoami compare l’utente fittizio studente. Se cambi telefono, cambia l’interno nella scheda e l’utente rimane lo stesso.']
      ],
      tesi: '§§ 4.1 e 5.4.3 · Identità del processo e versioni del software', fonti: ['unix','docs']
    },
    confronto: {
      titolo: 'Test exploit · Due schede con lo stesso nome di modello',
      voci: [
        ['Dalla tesi', '«All’inizio del lavoro mi sarebbe sembrato sufficiente comunicare al produttore il modello e chiedergli quale aggiornamento installare. Dopo il confronto delle sessioni, sotto la voce 6867i avevo due versioni del kernel.»'],
        ['Come leggere la tabella', 'La colonna Fw indica la versione del firmware. Il confronto nella tesi riguarda il kernel dei due esemplari esaminati. I dati della tabella pubblica sono illustrativi.']
      ],
      tesi: '§ 5.4.3 · Due schede con lo stesso nome di modello', fonti: ['docs']
    },
    privilegi: {
      titolo: 'Privesc (DirtyCow) · Il ruolo del sistema operativo',
      voci: [
        ['Dalla tesi', '«Uno degli effetti più visibili dell’accesso amministrativo riguardava proprio il display da cui ero partito. Durante una prova autorizzata ho modificato il contenuto dello schermo e lo stato degli indicatori luminosi.»'],
        ['La fotografia', 'Nel capitolo 4 si vede il telefono sulla scrivania. La fotografia documenta ciò che appariva sullo schermo in quel momento. Qui la voce apre soltanto questa nota storica.']
      ],
      tesi: '§ 4.1 · Il ruolo del sistema operativo', fonti: ['docs']
    },
    identita: {
      titolo: 'Shell ROOT · I permessi del servizio',
      voci: [
        ['Dalla tesi', '«La scelta di una suoneria offre un esempio concreto del principio del minimo privilegio. Il programma può aggiornare quella preferenza anche se gli è precluso l’accesso al microfono.»'],
        ['La domanda di progetto', 'Di quali permessi ha davvero bisogno il servizio che gestisce le preferenze del telefono? All’inizio del capitolo 4 confronto le identità con cui veniva avviato su due esemplari.']
      ],
      tesi: 'Capitolo 4 · Privilegi e protezione del sistema operativo', fonti: ['docs']
    },
    file: {
      titolo: 'Dump filesystem · Il controllo sui file ricostruiti',
      voci: [
        ['Dalla tesi', '«Al termine del controllo potevo precisare su che cosa si fondasse la mia fiducia nella copia. Avevo preso come riferimento gli elenchi distribuiti insieme alle immagini.»'],
        ['Il confronto', 'Nella sezione B.2 ho riportato il numero di percorsi e quello delle impronte distinte. Due file uguali possono comparire in posizioni diverse. Per questo i due conteggi possono differire.']
      ],
      tesi: '§ 4.2 e allegato B.2 · Il confronto fra gli elenchi dei file', fonti: ['docs']
    }
  };

  const dialogo = document.getElementById('dettaglio');
  const note = document.getElementById('note');
  function aggiungi(tag, testo) {
    const nodo = document.createElement(tag);
    nodo.textContent = testo;
    note.append(nodo);
    return nodo;
  }
  for (const pulsante of document.querySelectorAll('[data-info]')) {
    pulsante.setAttribute('aria-haspopup', 'dialog');
    pulsante.onclick = () => {
      const pagina = pagine[pulsante.dataset.info];
      document.getElementById('tit-info').textContent = pagina.titolo;
      note.replaceChildren();
      for (const [titolo, testo] of pagina.voci) {
        aggiungi('h3', titolo);
        aggiungi('p', testo);
      }
      aggiungi('h3', 'Rimandi alla tesi e alle fonti');
      aggiungi('p', pagina.tesi);
      for (const chiave of pagina.fonti) {
        const [nome, url] = links[chiave];
        const link = aggiungi('a', nome + ' ↗');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      dialogo.showModal();
      note.scrollTop = 0;
    };
  }
  document.getElementById('chiudi-info').onclick = () => dialogo.close();
  dialogo.onclick = e => { if (e.target === dialogo) dialogo.close(); };
})();
