'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const leggi = nome => fs.readFileSync(path.resolve(__dirname, '../console', nome));
const impronta = file => crypto.createHash('sha256').update(file).digest('hex');

test('Le due letture della grafica di Show sono distinte e conservano i pixel di riferimento', () => {
  for (const [nome, altezza, sha] of [
    ['telefono.png', 240, '2b4478ce89d8ce4977e6367ab6828805160b4bb09ceb89537aab0106426f8e68'],
    ['lcd.png', 480, 'dede2bce36074928961cc13100f12dcceb1510caa40013dad81064b076c49c65']
  ]) {
    const file = leggi(nome);
    assert.equal(file.readUInt32BE(16), 320);
    assert.equal(file.readUInt32BE(20), altezza);
    assert.equal(impronta(file), sha);
  }
});

test('Il brano dello Show conserva 108000 campioni mono, pari a 13,5 secondi', () => {
  const wav = leggi('fur-elise.wav');
  assert.equal(wav.toString('ascii', 0, 4), 'RIFF');
  assert.equal(wav.readUInt16LE(20), 1);
  assert.equal(wav.readUInt16LE(22), 1);
  assert.equal(wav.readUInt32LE(24), 8000);
  assert.equal(wav.readUInt16LE(34), 16);
  assert.equal(wav.readUInt32LE(40), 108000 * 2);
  assert.equal(impronta(wav), '446aad5085558faa59d4a5ff1e165036b3048b985a1c214020d7c2fb0b54169d');
});

test('La pagina usa risorse incluse nella cartella e vieta le connessioni applicative', () => {
  const html = leggi('index.html').toString();
  assert.ok(html.includes("connect-src 'none'"));
  assert.ok(html.includes("media-src 'self'"));
  assert.ok(html.includes("form-action 'none'"));
  for (const [,nome] of html.matchAll(/(?:src|rel="stylesheet" href)="([^"?]+)/g)) {
    assert.match(nome, /^[a-z0-9-]+\.(?:png|css|js|wav)$/);
    assert.ok(leggi(nome).length);
  }
});
