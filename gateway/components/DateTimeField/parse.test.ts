import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatDate, formatTime, offsetOf } from './dates.ts';
import { readDate, readTime } from './parse.ts';

const today = '2026-11-03';
const date = (text: string) => { const r = readDate(text, today); return 'iso' in r ? formatDate(r.iso) : r.error; };
const time = (text: string) => { const t = readTime(text); return t === null ? null : formatTime(t); };

test('dates: the ways people type them', () => {
  for (const text of ['5 nov', '5 November', 'nov 5', '5/11/2026', '5-11-26', 'Thu, 5 Nov 2026']) assert.equal(date(text), 'Thu, 5 Nov 2026', text);
});
test('dates: no year means the next one coming up', () => {
  assert.equal(date('2 nov'), 'Tue, 2 Nov 2027');
  assert.equal(date('3 nov'), 'Tue, 3 Nov 2026');
});
test('dates: what cannot be read or does not exist', () => {
  assert.equal(date('soon'), 'Type a date like 5 Nov 2026');
  assert.equal(date('31 nov'), 'November has 30 days');
  assert.equal(date('5/13/2026'), 'Type a date like 5 Nov 2026');
});
test('times: the ways people type them', () => {
  for (const text of ['10', '10am', '1000']) assert.equal(time(text), '10:00 AM', text);
  for (const text of ['22:15', '10.15 pm']) assert.equal(time(text), '10:15 PM', text);
  assert.equal(time('12'), '12:00 PM');
  assert.equal(time('6'), '6:00 PM');
  assert.equal(time('7'), '7:00 AM');
  assert.equal(time('soon'), null);
  assert.equal(time('25:00'), null);
});
test('the offset saved with a value', () => {
  assert.equal(offsetOf('2026-11-05', 600, 'Asia/Kolkata'), '+05:30');
});
