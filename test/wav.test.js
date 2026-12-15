'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Audio = require('../console/audio');
const { encode } = require('../console/wav');

test('Il WAV completo contiene otto secondi di PCM mono a 8 kHz', () => {
  const bytes = encode(Audio.signal('clean'));
  assert.ok(bytes instanceof Uint8Array);
  const wav = Buffer.from(bytes);
  assert.equal(wav.length, 44 + 128000);
  assert.equal(wav.toString('ascii', 0, 4), 'RIFF');
  assert.equal(wav.readUInt32LE(4), wav.length - 8);
  assert.equal(wav.toString('ascii', 8, 16), 'WAVEfmt ');
  assert.equal(wav.readUInt32LE(16), 16);
  assert.equal(wav.readUInt16LE(20), 1);
  assert.equal(wav.readUInt16LE(22), 1);
  assert.equal(wav.readUInt32LE(24), 8000);
  assert.equal(wav.readUInt32LE(28), 16000);
  assert.equal(wav.readUInt16LE(32), 2);
  assert.equal(wav.readUInt16LE(34), 16);
  assert.equal(wav.toString('ascii', 36, 40), 'data');
  assert.equal(wav.readUInt32LE(40), wav.length - 44);
  assert.ok(wav.subarray(44).some(value => value !== 0));
});

test('La porzione salvata rispetta le pause, i campioni ai bordi e la durata disponibile', () => {
  const track = Audio.signal('gaps');
  const first = encode(track, -1, 0.6).subarray(44);
  const gap = encode(track, 0.6, 0.8).subarray(44);
  const last = encode(track, 0.8).subarray(44);
  assert.equal(first.length, 9600);
  assert.equal(gap.length, 3200);
  assert.ok(gap.every(value => value === 0));
  assert.deepEqual(last, encode(track, 0.8, 10).subarray(44));
  assert.deepEqual(new Uint8Array([...first, ...gap, ...last]), encode(track).subarray(44));
  assert.ok(encode(Audio.signal('silent')).subarray(44).every(value => value === 0));
});

test('Il PCM a 16 bit limita i picchi senza cambiare il segno né la traccia', () => {
  const samples = Float32Array.of(-2, -1, -0.5, 0, 0.5, 1, 2);
  const original = samples.slice();
  const wav = Buffer.from(encode({ samples, rate: 16000 }));
  assert.equal(wav.readUInt32LE(24), 16000);
  assert.deepEqual(Array.from(samples, (_, i) => wav.readInt16LE(44 + 2 * i)),
    [-32768, -32768, -16384, 0, 16384, 32767, 32767]);
  assert.deepEqual(samples, original);
});

test('Un intervallo vuoto produce solo l’intestazione e i tempi non validi sono rifiutati', () => {
  const track = Audio.signal('silent');
  for (const [first, end] of [[1, 1], [3, 2], [8, 10]]) {
    const wav = Buffer.from(encode(track, first, end));
    assert.equal(wav.length, 44);
    assert.equal(wav.readUInt32LE(40), 0);
  }
  assert.throws(() => encode(track, NaN), RangeError);
  assert.throws(() => encode(track, 0, Infinity), RangeError);
  assert.throws(() => encode({ ...track, rate: 0 }), RangeError);
});
