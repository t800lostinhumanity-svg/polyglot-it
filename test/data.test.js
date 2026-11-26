const test = require('node:test');
const assert = require('node:assert');
const D = require('../data.js');
const L = Object.keys(D.LANGS);

test('every term and phrase exists in the 5 languages', () => {
  for (const item of [...D.terms, ...D.phrases]) for (const l of L) assert.ok(item[l] && item[l].trim(), `${item.fr} missing ${l}`);
});
test('categories are known', () => {
  for (const t of D.terms) assert.ok(D.CATEGORIES[t.cat], t.fr);
  for (const p of D.phrases) assert.ok(['support', 'security', 'interview'].includes(p.cat), p.fr);
});
test('no duplicate French terms, enough for a quiz in every category', () => {
  assert.strictEqual(new Set(D.terms.map(t => t.fr)).size, D.terms.length);
  for (const c of Object.keys(D.CATEGORIES)) assert.ok(D.terms.filter(t => t.cat === c).length >= 4, c);
});
test('questions end with a question mark in every language when the French one does', () => {
  for (const p of D.phrases.filter(p => p.fr.endsWith('?'))) for (const l of L) assert.ok(p[l].trim().endsWith('?'), `${l}: ${p[l]}`);
});
test('voices defined for each language', () => { for (const l of L) assert.match(D.VOICE[l], /^[a-z]{2}-[A-Z]{2}$/); });
