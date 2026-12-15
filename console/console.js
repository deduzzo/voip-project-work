'use strict';

(() => {
  const $ = id => document.getElementById(id);
  const telefoni = Demo.inventario(Registro.elenca(Esempio));
  let corrente = Demo.seleziona(telefoni, new URLSearchParams(location.search).get('telefono'));
  const riduci = matchMedia('(prefers-reduced-motion: reduce)');
  const eventi = [];
  const ora = new Intl.DateTimeFormat('it-IT', {hour:'2-digit', minute:'2-digit', second:'2-digit'});

  function nodo(tag, testo) {
    const n = document.createElement(tag);
    n.textContent = testo;
    return n;
  }

  function annota(testo, telefono = corrente.id) {
    const adesso = new Date();
    eventi.push({ istante: adesso.toISOString(), telefono, evento: testo });
    const li = document.createElement('li');
    li.append(nodo('time', ora.format(adesso)), nodo('strong', telefono || 'Demo'), nodo('span', testo));
    $('eventi').prepend(li);
    if (eventi.length > 200) {
      eventi.shift();
      $('eventi').lastChild.remove();
    }
    $('eventi').scrollTop = 0;
  }
  $('salva').onclick = () => {
    const dati = {origine:'Simulazione VoIP · dati sintetici', eventi};
    const link = document.createElement('a');
    link.download = 'sessione-voip.json';
    link.href = URL.createObjectURL(new Blob([JSON.stringify(dati, null, 2)], {type:'application/json'}));
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 2000);
  };

  // Ogni telefono ha una sessione di terminale effimera, azzerata al cambio.
  const cronologia = [];
  let indice = 0;
  function nuovaShell() {
    cronologia.length = 0;
    indice = 0;
    $('comando').value = '';
    $('prompt').textContent = 'studente@' + corrente.id.toLowerCase() + ':~$';
    $('righe').replaceChildren(
      nodo('p', 'DemoOS  ' + corrente.firmware + '   /   ' + corrente.id),
      nodo('p', 'Digita help o scegli un comando.'),
      nodo('strong', $('prompt').textContent + ' cat telefono'),
      nodo('pre', Demo.risposta('cat telefono', corrente))
    );
  }
  function esegui(input) {
    const riga = input.trim();
    if (!riga) return;
    if (cronologia.at(-1) !== riga) cronologia.push(riga);
    if (cronologia.length > 50) cronologia.shift();
    indice = cronologia.length;
    const esito = Demo.risposta(riga, corrente);
    const righe = $('righe');
    if (esito === null) righe.replaceChildren();
    else {
      righe.append(nodo('strong', $('prompt').textContent + ' ' + riga), nodo('pre', esito));
      while (righe.children.length > 100) righe.firstChild.remove();
      righe.scrollTop = righe.scrollHeight;
    }
    $('comando').value = '';
    annota(riga === 'cat profilo' ? 'Confronto dei profili nella shell' : 'Interazione con la shell simulata');
  }
  $('comando').onkeydown = e => {
    if (e.key === 'Enter') esegui(e.target.value);
    else if (['ArrowDown','ArrowUp'].includes(e.key)) {
      e.preventDefault();
      indice = Math.max(0, Math.min(cronologia.length, indice + (e.key === 'ArrowUp' ? -1 : 1)));
      e.target.value = cronologia[indice] || '';
    }
  };
  $('invia').onclick = () => { esegui($('comando').value); $('comando').focus(); };
  for (const b of document.querySelectorAll('.shortcuts button')) {
    b.onclick = () => esegui(b.textContent);
  }

  // La chiamata è una sequenza di stati disegnati, indipendente dal registro.
  let fase = 'idle', inizio = 0, muto = false, suoneria, timerVideo;
  const stati = {idle:'A riposo', ringing:'In arrivo', active:'In chiamata', ended:'Conclusa'};
  function disegna() {
    clearTimeout(timerVideo);
    const elapsed = (performance.now() - inizio) / 1000;
    if (fase === 'ringing' && elapsed >= 24) return cambia('ended', 'Chiamata senza risposta');
    if (fase === 'ended' && elapsed >= 3) return cambia('idle');
    drawPhone($('schermo'), {
      id:corrente.id, model:corrente.modello, extension:corrente.interno, now:new Date(),
      phase:fase, muted:false, elapsed:riduci.matches && fase === 'ringing' ? 0.5 : elapsed
    });
    timerVideo = setTimeout(disegna, fase === 'ringing' && !riduci.matches ? 80 : 500);
  }
  function squillo() {
    suoneria?.stop();
    suoneria = fase === 'ringing' && !muto ? DemoAudio.ring() : null;
  }
  function cambia(stato, messaggio) {
    fase = stato;
    inizio = performance.now();
    squillo();
    if (messaggio) annota(messaggio);
    if (avvisoSquillo) {
      avvisoSquillo = false;
      $('lettura').textContent = suggerimenti[$('scenario').value];
    }
    $('stato').textContent = stati[fase];
    $('stato').dataset.fase = fase;
    $('schermo').setAttribute('aria-label', 'Telefono ' + corrente.id + ', interno ' + corrente.interno +
      '. ' + stati[fase] + (['active','ringing'].includes(fase) ? ' · Portineria, 100' : ''));
    $('chiama').hidden = fase === 'active';
    $('chiama').querySelector('span').textContent = fase === 'ringing' ? 'Rispondi' : 'Simula chiamata';
    $('chiudi').hidden = !['active','ringing'].includes(fase);
    $('chiudi').querySelector('span').textContent = fase === 'ringing' ? 'Rifiuta' : 'Termina';
    disegna();
  }
  $('chiama').onclick = () => {
    if (fase === 'ringing') {
      cambia('active', 'Risposta alla Portineria');
      $('chiudi').focus({preventScroll:true});
    } else {
      fermaAudio();
      cambia('ringing', 'Chiamata dalla Portineria · 100');
    }
  };
  $('chiudi').onclick = () => {
    const durata = Math.floor((performance.now() - inizio) / 1000);
    fermaAudio();
    cambia('ended', fase === 'active' ? 'Chiamata conclusa · ' + durata + ' s' : 'Chiamata rifiutata');
    $('chiama').focus({preventScroll:true});
  };
  function commuta(b, attivo, testo) {
    b.setAttribute('aria-pressed', String(attivo));
    b.setAttribute('aria-label', testo);
    b.title = testo;
  }
  $('muto').onclick = () => {
    muto = !muto;
    commuta($('muto'), muto, muto ? 'Riattiva suoneria' : 'Silenzia suoneria');
    squillo();
    annota(muto ? 'Suoneria disattivata' : 'Suoneria attivata');
  };
  const grande = $('grande');
  const sede = $('video').parentElement;
  $('espandi').onclick = () => {
    if (grande.open) return grande.close();
    grande.append($('video'));
    grande.showModal();
    commuta($('espandi'), true, 'Riduci video');
    $('espandi').focus();
  };
  grande.onclose = () => {
    sede.prepend($('video'));
    commuta($('espandi'), false, 'Ingrandisci video');
    $('espandi').focus({preventScroll:true});
  };
  grande.onclick = e => { if (e.target === grande) grande.close(); };

  let traccia, player, frame, avvisoSquillo = false;
  const onda = $('onda'), ctx = onda.getContext('2d');
  const W = onda.width, H = onda.height;
  const base = document.createElement('canvas');
  base.width = W;
  base.height = H;
  function forma() {
    const g = base.getContext('2d');
    g.fillStyle = '#09121b';
    g.fillRect(0,0,W,H);
    g.fillStyle = '#1c303c';
    for (let x = 0; x < W; x += W / 16) g.fillRect(x,0,1.5,H);
    for (let y = H / 4; y < H; y += H / 4) g.fillRect(0,y,W,1.5);
    g.fillStyle = '#995d31';
    for (const i of traccia.missing) g.fillRect(i * W / 400,0,W / 400 + 0.5,H);
    g.fillStyle = '#59ddc4';
    const campioni = traccia.samples;
    for (let x = 0; x < W; x += 4) {
      const a = Math.floor(x * campioni.length / W);
      const b = Math.floor((x+4) * campioni.length / W);
      let picco = 0;
      for (let i = a; i < b; i++) picco = Math.max(picco, Math.abs(campioni[i]));
      const h = Math.max(2, picco * H * 4.65);
      g.fillRect(x,H/2 - h/2,3,h);
    }
  }
  function mostraAudio(t) {
    const {persi, ricevuti, picco} = Demo.misura(traccia, t);
    $('ricevuti').textContent = ricevuti;
    $('persi').textContent = persi;
    $('picco').textContent = (picco ? Math.round(20 * Math.log10(picco)) : '−∞') + ' dBFS';
    $('tempo').textContent = t.toFixed(1).replace('.',',') + ' / 8 s';
    ctx.drawImage(base,0,0);
    if (t > 0 && t < 8) {
      const x = t * W / 8;
      ctx.fillStyle = '#04101a80';
      ctx.fillRect(x,0,W-x,H);
      ctx.fillStyle = '#fff';
      ctx.fillRect(x,0,3,H);
    }
    return ricevuti;
  }
  const suggerimenti = {
    clean:'Ascolta la melodia, poi confrontala con il silenzio digitale.',
    gaps:'Le bande arancioni indicano i pacchetti mancanti.',
    silent:'Osserva il contatore dei pacchetti mentre il livello rimane a zero.'
  };
  function preparaAudio() {
    avvisoSquillo = false;
    fermaAudio();
    const modo = $('scenario').value;
    traccia = DemoAudio.signal(modo);
    forma();
    mostraAudio(0);
    $('lettura').textContent = suggerimenti[modo];
  }
  function pulsanteAudio(attivo) {
    $('riproduci').dataset.attivo = String(attivo);
    $('riproduci').querySelector('span').textContent = attivo ? 'Ferma' : 'Riproduci';
  }
  function fermaAudio() {
    if (!player) return;
    cancelAnimationFrame(frame);
    player.stop();
    player = null;
    pulsanteAudio(false);
    $('lettura').textContent = 'Prova interrotta. Premi Riproduci per ricominciare.';
    annota('Prova audio interrotta');
  }
  $('scenario').onchange = preparaAudio;
  $('riproduci').onclick = () => {
    if (player) return fermaAudio();
    if (fase === 'ringing') {
      avvisoSquillo = true;
      $('lettura').textContent = 'Prima di avviare la prova, rispondi alla chiamata o rifiutala.';
      return;
    }
    const modo = $('scenario').value;
    const nome = $('scenario').selectedOptions[0].textContent;
    annota('Avvio audio · ' + nome);
    $('lettura').textContent = suggerimenti[modo];
    pulsanteAudio(true);
    player = DemoAudio.play(traccia, errore => {
      player = null;
      cancelAnimationFrame(frame);
      pulsanteAudio(false);
      if (errore) {
        $('lettura').textContent = 'Audio non disponibile. Controlla le impostazioni del browser.';
        return annota('Riproduzione non disponibile');
      }
      const ricevuti = mostraAudio(8);
      $('lettura').textContent = {
        clean:'400 pacchetti ricevuti. Anche le pause fanno parte della traccia.',
        gaps:'Mancano 40 pacchetti. La melodia resta riconoscibile.',
        silent:'400 pacchetti ricevuti, tutti con campioni a zero. Il conteggio da solo non dimostra che ci sia voce.'
      }[modo];
      annota(nome + ' · ' + ricevuti + ' pacchetti su 400');
    });
    const aggiorna = () => {
      mostraAudio(player.elapsed());
      frame = requestAnimationFrame(aggiorna);
    };
    aggiorna();
  };

  const righe = new Map();
  function scegli(t) {
    fermaAudio();
    if (fase === 'active' || fase === 'ringing') annota('Chiamata chiusa al cambio di telefono');
    corrente = t;
    $('scelta').value = t.id;
    for (const [id, riga] of righe) riga.setAttribute('aria-pressed', String(id === t.id));
    $('nome').textContent = t.id + ' · ' + t.modello;
    $('interno').textContent = t.interno;
    $('ip').textContent = t.indirizzo;
    $('fw').textContent = t.firmware;
    $('scheda').href = $('registro').href = '../index.html?telefono=' + t.id;
    $('scheda').textContent = 'Apri la scheda di ' + t.id + ' ↗';
    $('esito').textContent = {
      confermato:'Il profilo e il servizio sono confermati al rinnovo.',
      da_rivedere:'Il profilo è corretto. La seconda prova di servizio è fallita.',
      difforme:'Il servizio funziona anche dopo il cambio di profilo.',
      in_attesa:'Per questo telefono manca la verifica al primo rinnovo.'
    }[t.stato];
    cambia('idle');
    preparaAudio();
    nuovaShell();
    annota('Scheda aperta · ' + t.modello + ', gruppo ' + t.gruppo);
  }
  for (const t of telefoni) {
    const b = document.createElement('button');
    b.append(nodo('strong', t.id), nodo('span', t.modello), nodo('span', t.indirizzo));
    b.onclick = () => { if (corrente.id !== t.id) scegli(t); };
    righe.set(t.id, b);
    $('telefoni').append(b);
    $('scelta').add(new Option([t.id, t.modello, t.indirizzo].join(' · '), t.id));
  }
  $('scelta').onchange = e => scegli(Demo.seleziona(telefoni, e.target.value));
  $('contati').textContent = telefoni.length;

  // La scansione rilegge l'elenco incluso, senza destinazioni o richieste di rete.
  $('scansiona').onclick = () => {
    const lista = [...righe.values()];
    $('scansiona').disabled = true;
    $('scansiona').querySelector('span').textContent = 'Scansione in corso';
    annota('Scansione simulata avviata', null);
    lista.forEach(b => b.classList.add('attesa'));
    let n = 0;
    function passo() {
      const finita = n === lista.length;
      $('avanzamento').style.transform = 'scaleX(' + n / lista.length + ')';
      $('contati').textContent = n + '/' + lista.length;
      $('stato-scan').textContent = finita ? n + ' telefoni simulati censiti' : 'Scheda ' + (n + 1) + ' di ' + lista.length;
      if (finita) {
        $('scansiona').disabled = false;
        $('scansiona').querySelector('span').textContent = 'Ripeti scansione';
        annota('Inventario aggiornato · ' + n + ' telefoni', null);
        return;
      }
      const b = lista[n];
      b.classList.add('corrente');
      setTimeout(() => {
        b.classList.remove('attesa','corrente');
        n++;
        passo();
      }, 240);
    }
    passo();
  };

  window.addEventListener('pagehide', () => {
    fermaAudio();
    cambia('idle');
    clearTimeout(timerVideo);
  });
  window.addEventListener('pageshow', e => { if (e.persisted) disegna(); });
  annota('Sessione simulata iniziata', null);
  scegli(corrente);
})();
