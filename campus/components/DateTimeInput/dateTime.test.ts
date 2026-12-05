// Tests for the Date & time input helpers. Run: npm run test:components
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addDays, addMinutes, addMonths, formatDate, formatDateLong, formatDuration, formatTime, monthGrid, parseDate, parseTime, timeOptions, weekdayIndex } from './dateTime.ts';

const today = '2026-10-19';

test('formats a date with the month as a word', () => {
  assert.equal(formatDate('2026-10-21'), '21 Oct 2026');
  assert.equal(formatDateLong('2026-10-21'), 'Wednesday, 21 October 2026');
});

test('parses the typed forms from the spec, day first', () => {
  assert.deepEqual(parseDate('21/10/2026', today), { ok: true, value: '2026-10-21' });
  assert.deepEqual(parseDate('21-10', today), { ok: true, value: '2026-10-21' });
  assert.deepEqual(parseDate('21 oct', today), { ok: true, value: '2026-10-21' });
  assert.deepEqual(parseDate('21 October 2026', today), { ok: true, value: '2026-10-21' });
  assert.deepEqual(parseDate('tomorrow', today), { ok: true, value: '2026-10-20' });
  assert.deepEqual(parseDate('14 mar 1998', today), { ok: true, value: '1998-03-14' });
});

test('says whether a date is unreadable or does not exist', () => {
  assert.deepEqual(parseDate('31/02/2026', today), { ok: false, reason: 'nonexistent' });
  assert.deepEqual(parseDate('soon', today), { ok: false, reason: 'unreadable' });
  assert.deepEqual(parseDate('  ', today), { ok: false, reason: 'empty' });
});

test('parses the typed times from the spec', () => {
  for (const [text, clock] of [['10', '10:00'], ['10:15', '10:15'], ['1015', '10:15'], ['2pm', '14:00'], ['2:30 pm', '14:30'], ['12am', '00:00'], ['12pm', '12:00'], ['14:00', '14:00']] as const) {
    assert.deepEqual(parseTime(text), { ok: true, value: clock }, text);
  }
  assert.equal(parseTime('25:00').ok, false);
  assert.equal(parseTime('13pm').ok, false);
  assert.equal(parseTime('ten').ok, false);
});

test('formats a time on the 12 hour clock', () => {
  assert.equal(formatTime('10:00'), '10:00 AM');
  assert.equal(formatTime('00:15'), '12:15 AM');
  assert.equal(formatTime('13:00'), '1:00 PM');
});

test('lists times in steps', () => {
  const list = timeOptions(15, '09:00', '10:00');
  assert.deepEqual(list, ['09:00', '09:15', '09:30', '09:45', '10:00']);
  assert.equal(timeOptions().length, 96);
});

test('builds the October 2026 month starting on Thursday, Monday first', () => {
  const weeks = monthGrid(2026, 10);
  assert.equal(weekdayIndex('2026-10-01'), 3);
  assert.deepEqual(weeks[0], [null, null, null, '2026-10-01', '2026-10-02', '2026-10-03', '2026-10-04']);
  assert.equal(weeks.length, 5);
  assert.deepEqual(weeks[4]?.slice(0, 6), ['2026-10-26', '2026-10-27', '2026-10-28', '2026-10-29', '2026-10-30', '2026-10-31']);
});

test('moves by days and months without leaving the calendar', () => {
  assert.equal(addDays('2026-10-31', 1), '2026-11-01');
  assert.equal(addMonths('2026-01-31', 1), '2026-02-28');
  assert.equal(addMonths('2026-01-15', -1), '2025-12-15');
});

test('works out the end of a slot', () => {
  assert.deepEqual(addMinutes('2026-10-21', '10:00', 180), { date: '2026-10-21', time: '13:00' });
  assert.deepEqual(addMinutes('2026-10-21', '23:00', 120), { date: '2026-10-22', time: '01:00' });
  assert.equal(formatDuration(180), '3h');
  assert.equal(formatDuration(90), '1h 30m');
});
