'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Demo = require('../console/demo');
const Audio = require('../console/audio');
const anagrafica = require('../esempio');
const {elenca} = require('../core');

const telefoni = Demo.inventario(elenca(anagrafica));
const scegli = id => Demo.seleziona(telefoni, id);

test('La console conserva le 12 identità e usa solo indirizzi di documentazione', () => {
  assert.deepEqual(telefoni.map(t => t.id), anagrafica.map(t => t.id));
  assert.equal(new Set(telefoni.map(t => t.interno)).size, 12);
  for (const t of telefoni) assert.match(t.indirizzo, /^192\.0\.2\.(1[1-9]|2[0-2])$/);
});

test('Il rimando a un telefono ignoto riapre il caso guidato', () => {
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

test('La risposta rispecchia profilo difforme, servizio fallito e rinnovo assente', () => {
  const profilo = id => Demo.risposta('cat   profilo', scegli(id));
  assert.match(profilo('T-02'), /Collaudo +P-02.*OK\nRinnovo +P-01.*OK/);
  assert.match(profilo('T-04'), /Rinnovo +P-01.*KO/);
  assert.match(profilo('T-09'), /Rinnovo +in attesa/);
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
