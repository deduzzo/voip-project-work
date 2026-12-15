'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Demo = require('../console/demo');
const Audio = require('../console/audio');

const telefoni = Demo.inventario();
const scegli = id => Demo.seleziona(telefoni, id);

test('Le cinque righe coincidono con l’inventario illustrativo riportato nella tesi', () => {
  assert.deepEqual(telefoni.map(t => [t.nome, t.indirizzo, t.modello, t.interno, t.firmware]), [
    ['DEMO 01', '192.0.2.11', '6863i', '9001', '6.3.0.73'],
    ['DEMO 02', '192.0.2.12', '6865i', '9002', '6.3.0.73'],
    ['DEMO 03', '192.0.2.13', '6867i', '9003', '6.3.0.73'],
    ['DEMO 04', '192.0.2.14', '6869i', '9004', '6.3.0.73'],
    ['DEMO 05', '192.0.2.15', '6940', '9005', '6.3.0.73']
  ]);
});

test('Il telefono predefinito è il 6867i', () => {
  assert.equal(scegli('demo-05').interno, '9005');
  assert.equal(scegli('assente').id, 'demo-03');
  assert.equal(scegli(null).modello, '6867i');
});

test('La scheda del terminale segue la selezione', () => {
  for (const t of telefoni) {
    const scheda = Demo.risposta('cat telefono', scegli(t.id));
    for (const k of ['nome','modello','indirizzo','interno','firmware']) assert.ok(scheda.includes(t[k]));
  }
});

test('La shell distingue l’utente di fantasia dall’interno selezionato', () => {
  assert.equal(Demo.risposta(' whoami ', scegli('demo-02')), 'studente');
  assert.match(Demo.risposta('cat telefono', scegli('demo-02')), /Interno 9002/);
  assert.equal(Demo.risposta('clear', scegli('demo-02')), null);
});

test('La shell riconosce solo frasi complete del vocabolario', () => {
  for (const input of ['cat file', 'echo testo', 'whoami altro', 'toString', 'ls e poi pwd']) {
    assert.match(Demo.risposta(input, scegli('demo-02')), /non previsto/);
  }
});

test('La shell distingue gli scenari anche quando hanno lo stesso conteggio', () => {
  const t = scegli('demo-02');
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
  const t = scegli('demo-04');
  const s = Audio.signal('gaps');
  const prova = {scenario:'Perdita del 10%', stato:'in corso', ...Demo.misura(s, 0.8)};
  const prima = Demo.risposta('cat audio', t, prova);
  assert.match(prima, /demo-04 · Perdita del 10%\nProva in corso\nRicevuti 30 · Persi 10/);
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
