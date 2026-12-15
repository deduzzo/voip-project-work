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
      titolo: 'Una prova con T-02',
      voci: [
        ['Il punto di partenza', 'Se il contatore dei pacchetti sale, posso concludere che dal telefono arrivi una voce? Per rispondere ho affiancato il display, il livello del segnale e il diario della sessione.'],
        ['1. Riconosci il telefono', 'Avvia la scansione simulata e confronta T-01 e T-02. I due telefoni hanno lo stesso modello e versioni diverse del firmware. Seleziona T-02.'],
        ['2. Segui la chiamata', 'Premi «Simula chiamata» e rispondi alla Portineria. Osserva il cambio sul display e l’avvio del cronometro.'],
        ['3. Ascolta e confronta', 'Riproduci prima la melodia completa e poi il silenzio digitale. In entrambi i casi arrivano 400 pacchetti. Con «Perdita del 10%» ne arrivano 360. Quanto riesci ancora a sentire?'],
        ['4. Rileggi la prova', 'Scegli «cat audio» nella shell per leggere i conteggi dello scenario corrente. Termina la chiamata e usa «Scarica diario» per conservare la sequenza degli eventi.'],
        ['Le icone informative', 'Apri l’icona «i» accanto a ogni titolo per leggere come ho lavorato, che cosa riproduce la demo e dove ne parlo nella tesi.']
      ],
      tesi: '§ 5.4 · La console che ho sviluppato per il progetto', fonti: ['docs']
    },
    inventario: {
      titolo: 'Dall’inventario al singolo apparecchio',
      voci: [
        ['Nel progetto', 'Riunivo nella stessa scheda modello, versione del firmware, interno e indirizzo osservato. In due telefoni dello stesso modello ho trovato versioni diverse del kernel. Per confrontarli dovevo poter risalire al singolo esemplare.'],
        ['Nella demo', 'La scansione scorre dodici schede incluse nella pagina. Gli indirizzi appartengono alla serie riservata alla documentazione. Il browser non invia richieste ai telefoni.'],
        ['Che cosa osservare', 'Confronta il firmware di T-01 con quello di T-02. Il codice del telefono distingue i due esemplari anche quando condividono il nome del modello.']
      ],
      tesi: '§§ 3.3, 5.4.2 e 5.4.3 · Perimetro, inventario e confronto tra esemplari', fonti: ['ip','docs']
    },
    video: {
      titolo: 'Il display durante una chiamata',
      voci: [
        ['Nel progetto', 'Per documentare ciò che vedeva la persona alla scrivania ho fotografato il telefono. Durante le prove seguivo i cambiamenti di stato dal browser, che riceveva gli aggiornamenti dal servizio locale Node.js tramite WebSocket.'],
        ['Nella demo', 'Il browser disegna ogni fotogramma su un canvas. Il nome del chiamante, i LED e il cronometro seguono le tue azioni. Puoi ingrandire la scena e silenziare la suoneria. Tutti i comandi si trovano sotto il video.'],
        ['Che cosa osservare', 'Quando rispondi, il cronometro indica che la chiamata è attiva. Per sapere se c’è un segnale udibile serve una seconda osservazione. Prova il pannello audio.']
      ],
      tesi: '§§ 4.1, 5.3, 5.4.1 e 5.4.5 · Display, interno e aggiornamenti durante la sessione', fonti: ['sip','web','canvas']
    },
    audio: {
      titolo: 'Quanti pacchetti, quanto suono',
      voci: [
        ['Nel progetto', 'Guardavo insieme il numero di pacchetti ricevuti e il livello del segnale decodificato. Con Web Audio e canvas seguivo la traccia nel tempo. Alcuni pacchetti descrivevano il rumore di conforto usato nelle pause.'],
        ['Nella demo', 'Il browser sintetizza otto secondi di audio PCM mono a 8 kHz. A ogni pacchetto simulato corrispondono 20 ms, cioè 160 campioni. Le bande arancioni segnano le lacune. Il picco in dBFS si riferisce agli ultimi 100 ms.'],
        ['Che cosa osservare', 'La melodia completa e il silenzio producono lo stesso conteggio. Con il 10% di perdita mancano 40 pacchetti, eppure senti ancora parte della melodia. Il silenzio digitale qui è composto da campioni a zero. Il microfono resta escluso.']
      ],
      tesi: '§§ 5.1, 5.2 e 5.4.4 · Stato della chiamata e interpretazione dei contatori', fonti: ['rtp','cn','sound','canvas']
    },
    shell: {
      titolo: 'La scheda vista dal terminale',
      voci: [
        ['Nel progetto', 'Quando confrontavo due prove mi serviva sapere con quale identità lavorava il processo e a quale telefono appartenesse la versione del software annotata. L’interno telefonico e l’utente del sistema operativo sono due informazioni distinte.'],
        ['Nella demo', 'La shell riconosce un piccolo insieme di comandi. Le risposte provengono dalla scheda selezionata. Non vengono avviati programmi né letti file. Usa help per l’elenco e le frecce su e giù per richiamare una riga.'],
        ['Che cosa osservare', 'whoami restituisce l’utente fittizio studente. Confronta uname -a su T-01 e T-02. Con cat audio leggi lo stato della prova e i conteggi nel momento in cui chiedi la risposta.']
      ],
      tesi: '§§ 4.1 e 5.4.3 · Identità del processo e versioni del software', fonti: ['unix','docs']
    },
    diario: {
      titolo: 'Che cosa resta di una sessione',
      voci: [
        ['Nel progetto', 'Il servizio Node.js affiancava alle richieste HTTP gli aggiornamenti via WebSocket. Potevo così tornare agli eventi della sessione quando la schermata era già cambiata.'],
        ['Nella demo', 'Il diario associa orario e telefono alle azioni di questa pagina. Puoi esportare gli ultimi 200 eventi in JSON. La digitazione resta fuori dal file. Ricaricando la pagina si ricomincia da capo.'],
        ['Che cosa osservare', 'Ritrova le prove audio dello stesso telefono. Il numero dei pacchetti coincide per la melodia completa e per il silenzio. Solo il nome dello scenario permette di distinguere i due esiti nel diario.']
      ],
      tesi: '§§ 3.4, 5.4.1 e 5.4.5 · Come collegare una prova alla sua sessione', fonti: ['web','json']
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
