'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Demo = require('../console/demo');
const Audio = require('../console/audio');

const telefoni = Demo.inventario();
const scegli = id => Demo.seleziona(telefoni, id);

test('La console presenta 12 telefoni distinti con indirizzi di documentazione', () => {
  assert.equal(telefoni.length, 12);
  assert.equal(new Set(telefoni.map(t => t.id)).size, 12);
  assert.equal(new Set(telefoni.map(t => t.indirizzo)).size, 12);
  assert.equal(new Set(telefoni.map(t => t.modello)).size, 3);
  assert.equal(new Set(telefoni.map(t => t.interno)).size, 12);
  for (const t of telefoni) assert.match(t.indirizzo, /^192\.0\.2\.(1[1-9]|2[0-2])$/);
});

test('Il telefono predefinito è T-02, anche quando manca la selezione', () => {
  assert.equal(scegli('T-08').interno, '208');
  assert.equal(scegli('assente').id, 'T-02');
  assert.equal(scegli(null).id, 'T-02');
});

test('Due telefoni della stessa linea mostrano firmware diversi', () => {
  assert.equal(scegli('T-01').modello, scegli('T-02').modello);
  assert.notEqual(Demo.risposta('uname -a', scegli('T-01')), Demo.risposta('uname -a', scegli('T-02')));
});

test('La shell distingue l’utente di fantasia dall’interno selezionato', () => {
  assert.equal(Demo.risposta(' whoami ', scegli('T-02')), 'studente');
  assert.match(Demo.risposta('cat telefono', scegli('T-02')), /Interno 202/);
  assert.equal(Demo.risposta('clear', scegli('T-02')), null);
});

test('La shell riconosce solo frasi complete del vocabolario', () => {
  for (const input of ['cat file', 'echo testo', 'whoami altro', 'toString', 'ls e poi pwd']) {
    assert.match(Demo.risposta(input, scegli('T-02')), /non previsto/);
  }
});

test('La shell distingue gli scenari anche quando hanno lo stesso conteggio', () => {
  const t = scegli('T-02');
  assert.match(Demo.risposta('help', t), /cat audio/);
  assert.match(Demo.risposta('cat audio', t), /da avviare/);
  for (const [modo, scenario] of [['clean','Melodia completa'], ['silent','Silenzio digitale']]) {
    const prova = { scenario, stato: 'conclusa', ...Demo.misura(Audio.signal(modo), 8) };
    const output = Demo.risposta('cat   audio', t, prova);
    assert.ok(output.includes(scenario));
    assert.match(output, /Prova conclusa\nRicevuti 400 · Persi 0/);
  }
});

test('La shell legge i contatori parziali e finali del telefono selezionato', () => {
  const t = scegli('T-09');
  const s = Audio.signal('gaps');
  const prova = {scenario:'Perdita del 10%', stato:'in corso', ...Demo.misura(s, 0.8)};
  const prima = Demo.risposta('cat audio', t, prova);
  assert.match(prima, /T-09 · Perdita del 10%\nProva in corso\nRicevuti 30 · Persi 10/);
  const fine = Demo.risposta('cat audio', t, {...prova, stato:'conclusa', ...Demo.misura(s, 8)});
  assert.match(fine, /Prova conclusa\nRicevuti 360 · Persi 40/);
});

test('Le tre tracce PCM durano 8 secondi e rispettano il fondo scala', () => {
  for (const tipo of ['clean','gaps','silent']) {
    const s = Audio.signal(tipo);
    assert.equal(s.rate, 8000);
    assert.equal(s.samples.length, 64000);
    assert.ok(s.samples.every(v => Math.abs(v) <= 1));
  }
  assert.throws(() => Audio.signal('ignoto'), RangeError);
});

test('Il conteggio riguarda i blocchi completi di 20 ms', () => {
  const s = Audio.signal('clean');
  assert.equal(Demo.misura(s, 0.019).ricevuti, 0);
  assert.equal(Demo.misura(s, 0.020).ricevuti, 1);
  assert.equal(Demo.misura(s, 12).ricevuti, 400);
});

test('Il silenzio e la melodia hanno lo stesso conteggio ma picchi diversi', () => {
  const melodia = Audio.signal('clean');
  const silenzio = Audio.signal('silent');
  assert.equal(Demo.misura(melodia, 8).ricevuti, 400);
  assert.equal(Demo.misura(silenzio, 8).ricevuti, 400);
  assert.ok(Demo.misura(melodia, 0.1).picco > 0);
  assert.ok(silenzio.samples.every(v => v === 0));
});

test('Con il 10% di perdita cambiano soltanto i 40 blocchi mancanti', () => {
  const s = Audio.signal('gaps');
  const originale = Audio.signal('clean');
  assert.equal(new Set(s.missing).size, 40);
  assert.deepEqual(Demo.misura(s, 8), {attesi:400, persi:40, ricevuti:360, picco:0});
  assert.equal(Demo.misura(s, 0.60).persi, 0);
  assert.equal(Demo.misura(s, 0.80).persi, 10);
  assert.ok(s.samples.every((v, i) => v === (s.missing.includes(Math.floor(i/160)) ? 0 : originale.samples[i])));
});
