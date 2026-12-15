'use strict';

(() => {
  const $ = id => document.getElementById(id);
  const telefoni = Demo.inventario();
  let corrente = Demo.seleziona(telefoni, 'demo-03');
  const riduci = matchMedia('(prefers-reduced-motion: reduce)');
  const eventi = [];
  const ora = new Intl.DateTimeFormat('it-IT', {hour:'2-digit', minute:'2-digit', second:'2-digit'});

  function nodo(tag, testo) {
    const n = document.createElement(tag);
    n.textContent = testo;
    return n;
  }

  function annota(testo, telefono = corrente.nome, stile = '') {
    const adesso = new Date();
    eventi.push({ istante: adesso.toISOString(), telefono, evento: testo });
    const riga = document.createElement('div');
    riga.className = stile;
    riga.append(nodo('time', ora.format(adesso)), nodo('b', telefono || 'Console'), nodo('span', testo));
    const log = $('log');
    log.append(riga);
    if (eventi.length > 200) {
      eventi.shift();
      log.firstChild.remove();
    }
    log.scrollTop = log.scrollHeight;
  }

  function salva(nome, dati, type) {
    const link = document.createElement('a');
    link.download = nome;
    link.href = URL.createObjectURL(new Blob([dati], {type}));
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 2000);
  }
  const campi = {indirizzo:'IP', modello:'Modello', nome:'Nome (display)', interno:'Interno', firmware:'Fw'};
  const valori = t => Object.keys(campi).map(k => t[k]);
  const origine = 'Console Audit VoIP · Simulazione';
  $('salva').onclick = () => salva('sessione-voip.json', JSON.stringify({origine, eventi}, null, 2), 'application/json');
  $('json').onclick = () => salva('telefoni.json', JSON.stringify({origine, telefoni}, null, 2), 'application/json');
  $('pdf').onclick = () => window.print();
  $('md').onclick = () => {
    const righe = [Object.values(campi), Object.keys(campi).map(() => '---'), ...telefoni.map(valori)];
    salva('telefoni.md', '# ' + origine + '\n\n' + righe.map(r => '| ' + r.join(' | ') + ' |').join('\n') + '\n', 'text/markdown');
  };
  document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => b.closest('dialog').close());
  for (const d of document.querySelectorAll('dialog:not(#dettaglio)')) {
    d.onclick = e => { if (e.target === d) d.close(); };
  }
  $('btnIntel').onclick = () => {
    $('dati').replaceChildren();
    for (const [k, nome] of Object.entries(campi)) {
      const r = document.createElement('div');
      r.className = 'kv';
      r.append(nodo('span', nome), nodo('b', corrente[k]));
      $('dati').append(r);
    }
    $('scheda').showModal();
    annota('Dati telefono · ' + corrente.modello + ' · ' + corrente.indirizzo);
  };
  $('btnShell').onclick = () => {
    $('shell').showModal();
    $('shellOut').scrollTop = $('shellOut').scrollHeight;
    $('shellIn').focus();
  };

  // Ogni telefono ha una sessione di terminale effimera, azzerata al cambio.
  const cronologia = [];
  let indice = 0;
  function nuovaShell() {
    cronologia.length = 0;
    indice = 0;
    $('shellIn').value = '';
    $('prompt').textContent = 'studente@' + corrente.id.toLowerCase() + ':~$';
    $('shellOut').replaceChildren(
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
    const esito = Demo.risposta(riga, corrente, prova);
    const righe = $('shellOut');
    if (esito === null) righe.replaceChildren();
    else {
      righe.append(nodo('strong', $('prompt').textContent + ' ' + riga), nodo('pre', esito));
      while (righe.children.length > 100) righe.firstChild.remove();
      righe.scrollTop = righe.scrollHeight;
    }
    $('shellIn').value = '';
    annota('Interazione con la shell simulata');
  }
  $('shellIn').onkeydown = e => {
    if (e.key === 'Enter') esegui(e.target.value);
    else if (['ArrowDown','ArrowUp'].includes(e.key)) {
      e.preventDefault();
      indice = Math.max(0, Math.min(cronologia.length, indice + (e.key === 'ArrowUp' ? -1 : 1)));
      e.target.value = cronologia[indice] || '';
    }
  };
  $('invia').onclick = () => { esegui($('shellIn').value); $('shellIn').focus(); };
  for (const b of document.querySelectorAll('.shortcuts button')) {
    b.onclick = () => esegui(b.textContent);
  }

  // Solo lo stato del telefono di fantasia è modificabile.
  let fase = 'idle', inizio = 0, muto = false, suoneria, timerVideo;
  const stati = {idle:'A riposo', ringing:'In arrivo', active:'In chiamata', ended:'Conclusa'};
  const musica = $('musica');
  const immagini = new Set();
  const conImmagine = () => immagini.has(corrente.id);
  let giro = 0, completato = false, avviso = '', cifre = '', ultimoLed = '';
  // Spie illustrative raggruppate come nella fotografia del capitolo 4.
  const spie = [];
  for (const nome of ['L1','L2','Mute','Speaker','1','2','3','4','5','6','Attesa','Trasf.','Messaggi']) {
    const led = document.createElement('div');
    led.className = 'led';
    const punto = document.createElement('span');
    punto.className = 'dot';
    const copia = punto.cloneNode();
    led.append(punto, nome);
    $('leds').append(led);
    $('spie').append(copia);
    spie.push([punto, copia]);
  }
  function indicatori(accesi) {
    const adesso = ora.format(new Date());
    if (ultimoLed === adesso + accesi) return;
    ultimoLed = adesso + accesi;
    $('ledTime').textContent = adesso;
    $('ledState').textContent = accesi ? spie.length : 0;
    for (const punti of spie) for (const p of punti) p.classList.toggle('on', accesi);
  }
  function disegna() {
    clearTimeout(timerVideo);
    const elapsed = (performance.now() - inizio) / 1000;
    if (fase === 'ringing' && elapsed >= 24) return cambia('ended', 'Chiamata senza risposta');
    if (fase === 'ended' && elapsed >= 3) return cambia('idle');
    // La cadenza luminosa è una ricostruzione agganciata al tempo del brano.
    const luce = giro > 0 && (riduci.matches || musica.currentTime % 0.6 < 0.32);
    indicatori(luce);
    const immagine = conImmagine() && $('grafica').naturalWidth ? $('grafica') : null;
    drawPhone($('schermo'), {
      id:corrente.nome, model:corrente.modello, extension:corrente.interno, now:new Date(),
      phase:fase, muted:false, elapsed:riduci.matches && fase === 'ringing' ? 0.5 : elapsed,
      luce, immagine, cifre
    });
    if ($('live').open) {
      const testo = giro ? '♪ Für Elise · ' + giro + '/2 · ' + musica.currentTime.toFixed(1).replace('.', ',') + ' / 13,5 s'
        : avviso || (conImmagine() ? 'Display: YOU ARE OWNED (resta finché non riavvii)' : stati[fase]);
      if ($('messaggio').textContent !== testo) $('messaggio').textContent = testo;
    }
    timerVideo = setTimeout(disegna, (giro || fase === 'ringing') && !riduci.matches ? 80 : 500);
  }
  function sincronizza() {
    const occupato = conImmagine();
    const inCorso = ['active','ringing'].includes(fase);
    $('tit-live').textContent = (occupato ? '🎬 Show ' : '📱 Display live · ') + corrente.indirizzo +
      (occupato && !giro && completato ? ' — COMPLETATO' : '');
    $('anteprima').hidden = !occupato;
    $('stopShow').hidden = !giro;
    $('riavviaShow').hidden = !occupato;
    $('btnShow').disabled = !!giro;
    $('btnStop').disabled = !giro && !player;
    $('btnListen').disabled = !!giro || !!player;
    $('scenario').disabled = !!giro;
    $('stato').textContent = corrente.nome + ' · ' + (occupato ? 'YOU ARE OWNED' : stati[fase]);
    $('schermo').setAttribute('aria-label', $('stato').textContent + ' · interno ' + corrente.interno +
      (inCorso ? ' · Portineria, 100' : '') + (cifre ? ' · ' + cifre : ''));
    for (const id of ['chiama','rispondi']) {
      $(id).hidden = fase === 'active' || occupato;
      $(id).textContent = fase === 'ringing' ? 'Rispondi' : 'Simula chiamata';
    }
    for (const id of ['chiudi','termina']) {
      $(id).hidden = !inCorso;
      $(id).textContent = fase === 'ringing' ? 'Rifiuta' : 'Termina';
    }
    $('apriTasti').disabled = occupato || !$('pad').hidden || fase !== 'idle';
    $('chiudiTasti').disabled = $('pad').hidden;
    $('cifre').textContent = cifre;
    disegna();
  }
  function apriVideo() {
    $('video').append($('schermo'));
    $('live').showModal();
    sincronizza();
  }
  $('btnLcd').onclick = apriVideo;
  $('live').onclose = () => $('baseVideo').append($('schermo'));
  function squillo() {
    suoneria?.stop();
    suoneria = fase === 'ringing' && !muto ? DemoAudio.ring() : null;
  }
  function cambia(stato, messaggio) {
    fase = stato;
    inizio = performance.now();
    squillo();
    cifre = '';
    $('pad').hidden = true;
    if (messaggio) annota(messaggio);
    if (avvisoSquillo) {
      avvisoSquillo = false;
      $('lettura').textContent = suggerimenti[$('scenario').value];
    }
    sincronizza();
  }
  $('chiama').onclick = $('rispondi').onclick = () => {
    if (fase === 'ringing') cambia('active', 'Risposta alla Portineria');
    else {
      fermaAudio();
      cambia('ringing', 'Chiamata dalla Portineria · 100');
    }
  };
  $('chiudi').onclick = $('termina').onclick = () => {
    const durata = Math.floor((performance.now() - inizio) / 1000);
    fermaAudio();
    cambia('ended', fase === 'active' ? 'Chiamata conclusa · ' + durata + ' s' : 'Chiamata rifiutata');
  };
  $('muto').onclick = () => {
    muto = !muto;
    $('muto').setAttribute('aria-pressed', String(muto));
    $('muto').textContent = muto ? 'Riattiva suoneria' : 'Silenzia suoneria';
    squillo();
    annota(muto ? 'Suoneria disattivata' : 'Suoneria attivata');
  };

  $('apriTasti').onclick = () => {
    $('pad').hidden = false;
    sincronizza();
    $('tasti').firstChild.focus();
  };
  $('chiudiTasti').onclick = () => cambia('idle');
  function digita(valore) {
    cifre = valore.slice(0, 16);
    sincronizza();
  }
  for (const [i, tasto] of [...'123456789*0#'].entries()) {
    const b = nodo('button', tasto);
    const lettere = ['','ABC','DEF','GHI','JKL','MNO','PQRS','TUV','WXYZ'][i];
    if (lettere) b.append(nodo('small', lettere));
    b.onclick = () => digita(cifre + tasto);
    $('tasti').append(b);
  }
  $('cancella').onclick = () => digita(cifre.slice(0,-1));

  // Le due letture del file grafico e la traccia WAV sono risorse statiche locali.
  let esecuzione = 0;
  function fineShow(messaggio) {
    if (!giro) return;
    esecuzione++;
    giro = 0;
    musica.pause();
    musica.currentTime = 0;
    avviso = messaggio;
    annota('🎬 Show · ' + messaggio.split('\n')[0]);
    sincronizza();
  }
  function suona() {
    const id = ++esecuzione;
    musica.currentTime = 0;
    musica.play().catch(() => {
      if (id === esecuzione) fineShow('Audio non disponibile nel browser.');
    });
  }
  musica.onended = () => {
    if (!giro) return;
    if (giro === 1) {
      giro = 2;
      suona();
    } else {
      completato = true;
      fineShow('Display: YOU ARE OWNED (resta finché non riavvii)\nLED: lampeggiati a tempo poi spenti\nAltoparlante: Für Elise x2');
    }
  };
  $('btnShow').onclick = () => {
    fermaAudio();
    immagini.add(corrente.id);
    giro = 1;
    completato = false;
    avviso = '';
    cambia('idle', '🎬 Show su ' + corrente.indirizzo + '...');
    apriVideo();
    suona();
  };
  function ferma() {
    fineShow('Show interrotto. L’immagine resta sul display fino al riavvio.');
    fermaAudio();
  }
  $('btnStop').onclick = $('stopShow').onclick = ferma;
  function ripristina(riavvio) {
    ferma();
    if (riavvio) immagini.delete(corrente.id);
    completato = false;
    avviso = '';
    preparaAudio();
    nuovaShell();
    cambia('idle', riavvio ? 'Riavvio simulato · ' + corrente.nome : 'Ripristino simulato · ' + corrente.nome);
    if ($('live').open) $('live').close();
  }
  $('btnRestore').onclick = () => ripristina($('rebootAfter').checked);
  $('btnReboot').onclick = $('riavviaShow').onclick = () => ripristina(true);

  let traccia, player, frame, avvisoSquillo = false;
  const prova = {};
  const onda = $('wave'), ctx = onda.getContext('2d');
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
    prova.persi = persi;
    prova.ricevuti = ricevuti;
    $('sPkts').textContent = ricevuti + ' ricevuti · ' + persi + ' persi';
    $('sKbps').textContent = t < 0.02 ? '—' :
      (ricevuti * 160 * 16 / t / 1000).toFixed(1).replace('.', ',') + ' kbit/s · PCM 16 bit';
    $('lvl').style.width = Math.min(100, picco * 500) + '%';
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
    azzeraWav();
    const modo = $('scenario').value;
    prova.scenario = $('scenario').selectedOptions[0].textContent;
    prova.stato = 'da avviare';
    traccia = DemoAudio.signal(modo);
    forma();
    mostraAudio(0);
    $('lettura').textContent = suggerimenti[modo];
  }
  let da = null, wav = null;
  function azzeraWav() {
    da = wav = null;
    $('btnRec').disabled = true;
    $('btnRec').textContent = '● Registra';
    $('btnSave').disabled = true;
    $('sRec').textContent = 'ferma';
  }
  function fineRegistrazione(t) {
    if (da === null) return;
    if (t > da + 1 / traccia.rate) {
      wav = DemoWav.encode(traccia, da, t);
      $('sRec').textContent = (t - da).toFixed(2).replace('.', ',') + ' s · WAV pronto';
      $('btnSave').disabled = false;
      annota('Registrazione · ' + prova.scenario + ' · ' + $('sRec').textContent);
    } else azzeraWav();
    $('btnRec').textContent = '● Registra';
    da = null;
  }
  $('btnRec').onclick = () => {
    if (!player) return;
    if (da !== null) return fineRegistrazione(player.elapsed());
    da = player.elapsed();
    $('btnSave').disabled = true;
    $('sRec').textContent = 'in corso';
    $('btnRec').textContent = '■ Fine registrazione';
  };
  $('btnSave').onclick = () => salva(corrente.id + '-' + $('scenario').value + '.wav', wav, 'audio/wav');
  function fermaAudio() {
    if (!player) return;
    cancelAnimationFrame(frame);
    player.stop();
    const secondi = player.elapsed();
    mostraAudio(secondi);
    fineRegistrazione(secondi);
    prova.stato = 'interrotta';
    player = null;
    $('lvl').style.width = '0%';
    $('btnRec').disabled = true;
    sincronizza();
    $('lettura').textContent = 'Prova interrotta. Premi Avvia ascolto per ricominciare.';
    annota('Prova audio interrotta');
  }
  $('scenario').onchange = preparaAudio;
  $('btnListen').onclick = () => {
    if (fase === 'ringing') {
      avvisoSquillo = true;
      $('lettura').textContent = 'Prima di avviare la prova, rispondi alla chiamata o rifiutala.';
      return;
    }
    const modo = $('scenario').value;
    const nome = prova.scenario;
    prova.stato = 'in corso';
    annota('Avvio audio · ' + nome);
    $('lettura').textContent = suggerimenti[modo];
    $('btnRec').disabled = false;
    player = DemoAudio.play(traccia, errore => {
      cancelAnimationFrame(frame);
      fineRegistrazione(errore ? player.elapsed() : 8);
      player = null;
      $('btnRec').disabled = true;
      sincronizza();
      if (errore) {
        prova.stato = 'non disponibile';
        $('lettura').textContent = 'Audio non disponibile. Controlla le impostazioni del browser.';
        return annota('Riproduzione non disponibile');
      }
      prova.stato = 'conclusa';
      const ricevuti = mostraAudio(8);
      $('lettura').textContent = {
        clean:'400 pacchetti ricevuti. Anche le pause fanno parte della traccia.',
        gaps:'Mancano 40 pacchetti. La melodia resta riconoscibile.',
        silent:'400 pacchetti ricevuti, tutti con campioni a zero. Il conteggio da solo non dimostra che ci sia voce.'
      }[modo];
      annota(nome + ' · ' + ricevuti + ' pacchetti su 400', corrente.nome, 'ok');
    });
    sincronizza();
    const aggiorna = () => {
      mostraAudio(player.elapsed());
      frame = requestAnimationFrame(aggiorna);
    };
    aggiorna();
  };

  const righe = new Map();
  function scegli(t) {
    ferma();
    if (fase === 'active' || fase === 'ringing') annota('Chiamata chiusa al cambio di telefono');
    corrente = t;
    completato = false;
    avviso = '';
    for (const [id, riga] of righe) {
      riga.classList.toggle('sel', id === t.id);
      riga.querySelector('input').checked = id === t.id;
    }
    $('sPhone').textContent = t.indirizzo + ' (' + t.modello + ' · ' + t.nome + ')';
    $('selezione').textContent = t.nome + ' · ' + t.modello + ' · interno ' + t.interno;
    preparaAudio();
    nuovaShell();
    cambia('idle');
    annota('Telefono selezionato · ' + t.indirizzo + ' · ' + t.modello + ' · interno ' + t.interno + ' · Fw ' + t.firmware);
  }
  for (const t of telefoni) {
    const tr = document.createElement('tr');
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'telefono';
    radio.setAttribute('aria-label', 'Seleziona ' + t.nome + ' · ' + t.modello);
    radio.onchange = () => scegli(t);
    tr.insertCell().append(radio);
    for (const v of valori(t)) tr.insertCell().textContent = v;
    tr.onclick = e => { if (e.target !== radio) radio.click(); };
    righe.set(t.id, tr);
    $('telefoni').append(tr);
  }
  $('modelli').textContent = telefoni.map(t => t.modello).join(' · ');
  function progresso(n) {
    $('scanBar').style.width = (100 * n / telefoni.length) + '%';
    $('totale').textContent = n + ' / ' + telefoni.length;
    $('scanState').textContent = n === telefoni.length ? n + ' telefoni simulati' : 'Scansione simulata · ' + n + '/' + telefoni.length;
  }
  // Nessun input di rete. Il pulsante ripresenta le righe della figura della tesi.
  $('btnScan').onclick = () => {
    $('btnScan').disabled = true;
    annota('Scansione simulata avviata', null, 'warn');
    for (const riga of righe.values()) riga.classList.add('attesa');
    let n = 0;
    progresso(n);
    const timer = setInterval(() => {
      const t = telefoni[n++];
      righe.get(t.id).classList.remove('attesa');
      annota([t.indirizzo, t.modello, t.nome, t.interno, 'Fw ' + t.firmware].join(' · '), null);
      progresso(n);
      if (n === telefoni.length) {
        clearInterval(timer);
        $('btnScan').disabled = false;
        annota('Inventario aggiornato · ' + n + ' telefoni simulati', null, 'ok');
      }
    }, riduci.matches ? 30 : 320);
  };
  window.addEventListener('pagehide', () => {
    ferma();
    cambia('idle');
    clearTimeout(timerVideo);
  });
  window.addEventListener('pageshow', e => { if (e.persisted) disegna(); });
  annota('Sessione simulata iniziata', null, 'ok');
  scegli(corrente);
})();
