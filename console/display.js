'use strict';

// Il telefono e il suo display sono disegnati interamente nel browser.
(function () {
  const W = 1280, H = 720;
  const lcd = { x: 340, y: 128, w: 704, h: 412 };
  const giorni = ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'];
  const mesi = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno',
    'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
  const due = n => String(Math.floor(n)).padStart(2, '0');
  let scocca;

  function sfuma(c, x1, y1, x2, y2, colori) {
    const g = c.createLinearGradient(x1, y1, x2, y2);
    colori.forEach((v, i) => g.addColorStop(i / (colori.length - 1), v));
    return g;
  }

  function riquadro(c, x, y, w, h, r, colore) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fillStyle = colore;
    c.fill();
  }

  function cerchio(c, x, y, r, colore) {
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fillStyle = colore;
    c.fill();
  }

  function testo(c, valore, x, y, dimensione, peso, colore, allinea = 'center') {
    c.fillStyle = colore;
    c.font = peso + ' ' + dimensione + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
    c.textAlign = allinea;
    c.textBaseline = 'middle';
    c.fillText(valore, x, y);
  }

  function tasto(c, x, y, w, h) {
    riquadro(c, x - 5, y - 4, w + 10, h + 13, 17, '#5d6670');
    riquadro(c, x - 5, y - 5, w + 10, h + 12, 17, '#080d12');
    riquadro(c, x, y, w, h + 4, 13, '#171b20');
    riquadro(c, x, y, w, h, 13, sfuma(c, x, y, x + 8, y + h,
      ['#a0a9b0', '#606970', '#4b545d', '#353d46']));
    riquadro(c, x + 2, y + 3, w - 4, h - 6, 11, sfuma(c, x, y, x + 4, y + h,
      ['#606a73', '#48525c', '#404851']));
    riquadro(c, x + w / 2 - 20, y + h / 2 - 2, 40, 4, 2, '#c6ced3');
  }

  function cornetta(c) {
    const profilo = new Path2D('M 128 23 Q 65 26 60 97 L 51 228 Q 49 278 77 332 ' +
      'C 113 412 108 582 90 680 L 72 766 H 286 L 267 665 C 252 556 253 411 285 331 ' +
      'Q 306 288 305 198 L 300 102 Q 295 30 242 24 Q 193 18 128 23 Z');
    c.save();
    c.shadowColor = '#000c';
    c.shadowBlur = 32;
    c.shadowOffsetX = 15;
    c.shadowOffsetY = 26;
    c.fillStyle = '#0a0c0f';
    c.fill(profilo);
    c.restore();
    c.save();
    c.clip(profilo);
    c.fillStyle = sfuma(c, 50, 0, 306, 0,
      ['#11171d', '#454e57', '#363f48', '#303840', '#262f37', '#1d262e', '#0b1118', '#20272f']);
    c.fillRect(48, 15, 264, H);
    c.fillStyle = sfuma(c, 0, 20, 0, 386,
      ['#bdc9d5a6', '#49556247', '#434c5320', '#191f2c30', '#00081850', '#a8bed20d']);
    c.fillRect(48, 15, 264, H);
    c.lineWidth = 6;
    c.strokeStyle = sfuma(c, 55, 45, 196, 500, ['#c5ced7b0', '#394651a1', '#060a10a0']);
    c.stroke(profilo);
    const archetto = new Path2D('M 84 54 Q 79 74 75 174 Q 70 241 100 311 ' +
      'C 145 417 135 630 109 750 L 241 750 C 224 598 208 397 266 287 ' +
      'Q 294 218 275 89 Q 266 33 240 30 L 124 30 Q 103 31 84 54');
    c.fillStyle = sfuma(c, 84, 0, 280, 0,
      ['#eff8ff0b', '#a2b3c019', '#818fa20e', '#00192e0d', '#070e170a']);
    c.fill(archetto);
    c.strokeStyle = '#0b121976';
    c.lineWidth = 3;
    c.stroke(new Path2D('M 60 261 Q 66 302 94 355 C 122 447 124 572 98 722'));
    c.restore();
  }

  // La parte fissa, comprese le ombre e la grana della plastica, viene
  // composta una volta sola. Durante la chiamata cambiano solo LCD e spie.
  function disegnaScocca() {
    const base = document.createElement('canvas');
    base.width = W;
    base.height = H;
    const c = base.getContext('2d');
    c.fillStyle = sfuma(c, 120, 0, W, H, ['#233546', '#0b1521', '#13212e']);
    c.fillRect(0, 0, W, H);
    c.shadowColor = '#000c';
    c.shadowBlur = 40;
    c.shadowOffsetY = 23;
    riquadro(c, 122, 42, 1095, 808, 70, '#10151c');
    c.shadowColor = 'transparent';
    riquadro(c, 124, 37, 1090, 808, 70, sfuma(c, 208, 35, 1000, 697,
      ['#acb8c2', '#4d5862', '#212b33', '#13191f']));
    riquadro(c, 128, 42, 1081, 800, 66, sfuma(c, 300, 30, 674, 790,
      ['#4e5862', '#343d46', '#262f37', '#1e262e']));
    riquadro(c, 317, 106, 750, 458, 24, '#636d75');
    riquadro(c, 317, 104, 750, 458, 24, '#10161b');
    riquadro(c, 321, 108, 742, 450, 21, sfuma(c, 350, 110, 771, 579,
      ['#222b31', '#0c1218', '#080d13']));
    for (let i = 0; i < 4; i++) tasto(c, 362 + 176 * i, 587, 132, 47);
    for (let i = 0; i < 3; i++) {
      const y = 164 + i * 139;
      tasto(c, 1097, y, 81, 65);
      riquadro(c, 1079, y + 8, 11, 51, 5, '#14191f');
    }
    // Griglia sopra lo schermo e prima fila di tasti in basso.
    for (let i = 0; i < 19; i++) {
      const x = 611 + i * 9;
      riquadro(c, x, 66, 4, 18, 2, '#69747f');
      riquadro(c, x, 65, 4, 17, 2, '#11171d');
    }
    riquadro(c, 1076, 72, 92, 15, 8, '#12171d');
    riquadro(c, 313, 662, 883, 2, 1, '#11191f');
    riquadro(c, 313, 664, 883, 1, 0, '#4d5864');
    for (let i = 0; i < 3; i++) {
      tasto(c, 355 + i * 131, 696, 102, 71);
      testo(c, String(i + 1), 406 + i * 131, 730, 34, 500, '#e1e6e9');
    }
    cerchio(c, 901, 789, 107, '#141c23');
    cerchio(c, 901, 789, 101, '#75808a');
    cerchio(c, 901, 789, 98, '#414d57');
    tasto(c, 1064, 696, 101, 69);
    cornetta(c);

    // La grana resta identica da un fotogramma all'altro.
    const pixels = c.getImageData(0, 0, W, H);
    let seme = 19;
    for (let i = 0; i < pixels.data.length; i += 4) {
      seme = (Math.imul(seme, 1664525) + 1013904223) >>> 0;
      const grana = (seme >>> 29) - 3;
      for (let j = 0; j < 3; j++) pixels.data[i + j] += grana;
    }
    c.putImageData(pixels, 0, 0);
    return base;
  }

  function spia(c, x, y, w, h, colore) {
    c.save();
    c.shadowColor = colore;
    c.shadowBlur = 16;
    riquadro(c, x, y, w, h, 5, colore);
    c.restore();
  }

  function iconaTelefono(c, x, y, scala, colore, fine = false) {
    c.save();
    c.translate(x, y);
    c.scale(scala, scala);
    if (fine) c.rotate(3 * Math.PI / 4);
    c.fillStyle = colore;
    c.fill(new Path2D('M -11 -19 Q -9 -19 -8 -16 L -5 -8 Q -4 -6 -6 -5 L -10 -2 ' +
      'Q -6 6 2 10 L 5 6 Q 6 4 9 5 L 17 8 Q 20 9 19 12 L 17 17 Q 15 21 9 19 ' +
      'C -8 16 -18 3 -20 -10 Q -21 -16 -18 -17 Z'));
    c.restore();
  }

  function vetro(c) {
    // Riflesso obliquo sulla protezione del display.
    c.fillStyle = sfuma(c, 180, 0, 450, 370, ['#d6eeff0b', '#d2eeff02', '#00071100']);
    c.fillRect(0, 0, lcd.w, lcd.h);
    c.strokeStyle = '#b7e5ff45';
    c.lineWidth = 2;
    c.strokeRect(0, 0, lcd.w, lcd.h);
  }

  function fondo(c, idle) {
    c.fillStyle = sfuma(c, 65, -50, 617, 435, ['#112944', '#0c4468', '#006e85']);
    c.fillRect(0, 0, lcd.w, lcd.h);
    c.save();
    c.globalAlpha = idle ? 1 : 0.38;
    for (let i = 0; i < 21; i++) {
      c.beginPath();
      c.moveTo(-2, 244 + i * 6);
      c.bezierCurveTo(219, 364 + i * 2, 488, 331 + i * 7, 710, 149 + i * 8);
      c.lineTo(710, 420);
      c.lineTo(-2, 420);
      c.closePath();
      c.fillStyle = '#48cdb812';
      c.fill();
      c.strokeStyle = '#6fe8ed1c';
      c.lineWidth = 1.3;
      c.stroke();
    }
    c.restore();
  }

  function chiamata(c, phase, elapsed, muted, pulse) {
    const inArrivo = phase === 'ringing';
    const conclusa = phase === 'ended';
    const accent = inArrivo ? '#ffda82' : conclusa ? '#ffb2a7' : '#81f4d0';
    if (inArrivo) cerchio(c, 123, 204, 70 + 14 * pulse, '#ffda8220');
    cerchio(c, 123, 204, 62, accent);
    iconaTelefono(c, 123, 204, 1.42, '#0f3247', conclusa);
    const stato = inArrivo ? 'Chiamata in arrivo' : conclusa ? 'Chiamata conclusa' : 'In conversazione';
    testo(c, stato, 229, 130, 32, 500, accent, 'left');
    testo(c, 'Portineria', 225, 203, 70, 600, '#fff', 'left');
    let dettaglio = 'Interno 100';
    if (phase === 'active') {
      const durata = due(elapsed / 60) + ':' + due(elapsed % 60);
      dettaglio = durata + (muted ? '    Audio disattivato' : '    Interno 100');
    }
    testo(c, dettaglio, 229, 277, 32, 500, '#e2f6ff', 'left');
  }

  const menu = {
    idle: ['Chiamate', 'Rubrica', 'Devia', 'Menu'],
    ringing: ['Rispondi', 'Silenzia', 'Devia', 'Rifiuta'],
    active: ['Attesa', 'Trasferisci', 'Rubrica', 'Termina'],
    ended: ['Richiama', 'Rubrica', '', 'Chiudi']
  };

  window.drawPhone = function (canvas, { id, model, extension, phase, elapsed, now, muted, immagine, cifre, luce }) {
    if (!scocca) scocca = disegnaScocca();
    const c = canvas.getContext('2d');
    c.save();
    c.scale(canvas.width / W, canvas.height / H);
    c.drawImage(scocca, 0, 0);
    testo(c, id + '    /    ' + model.toUpperCase(), 340, 75, 22, 600, '#d7e0e6', 'left');
    const pulse = (1 - Math.cos(elapsed * Math.PI * 2)) / 2;
    const lampeggio = luce || (phase === 'ringing' && pulse > 0.33);
    spia(c, 1080, 75, 84, 9, lampeggio ? '#ff9862' : '#392c2b');
    for (let i = 0; i < 3; i++) {
      if (luce || (i === 0 && !immagine)) {
        spia(c, 1081, 175 + 139 * i, 7, 45, lampeggio ? '#ffd06b' : '#52edb7');
      }
    }

    c.translate(lcd.x, lcd.y);
    c.beginPath();
    c.roundRect(0, 0, lcd.w, lcd.h, 7);
    c.clip();
    if (immagine) {
      c.imageSmoothingEnabled = false;
      c.fillStyle = '#000';
      c.fillRect(0, 0, lcd.w, lcd.h);
      const larghezza = Math.round(lcd.h * 4 / 3);
      c.drawImage(immagine, (lcd.w - larghezza) / 2, 0, larghezza, lcd.h);
      c.restore();
      return;
    }
    fondo(c, phase === 'idle');
    riquadro(c, 0, 0, lcd.w, 65, 0, '#061e34aa');
    iconaTelefono(c, 42, 32, 0.7, '#acffdf');
    testo(c, 'Interno ' + extension, 75, 35, 29, 600, '#fff', 'left');
    cerchio(c, 607, 33, 7, '#75f7bd');
    testo(c, 'SIP', 677, 35, 26, 600, '#dbf4ff', 'right');

    if (cifre) {
      testo(c, cifre, 352, 185, cifre.length > 10 ? 39 : 58, 500, '#fff');
    } else if (phase === 'idle') {
      testo(c, due(now.getHours()) + ':' + due(now.getMinutes()), 352, 178, 113, 500, '#fff');
      const data = giorni[now.getDay()] + ' ' + now.getDate() + ' ' + mesi[now.getMonth()];
      testo(c, data, 352, 270, 34, 500, '#e0f6ff');
    } else {
      chiamata(c, phase, elapsed, muted, pulse);
    }

    riquadro(c, 0, 345, lcd.w, 67, 0, '#041c30cf');
    riquadro(c, 0, 345, lcd.w, 2, 0, '#b7f4ff50');
    menu[phase].forEach((label, i) => {
      if (i) riquadro(c, i * 176, 360, 2, 38, 0, '#c4e7ef46');
      testo(c, label, 88 + i * 176, 381, 27, 500, '#eefbff');
    });
    vetro(c);
    c.restore();
  };
})();
