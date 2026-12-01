// Checks the measurement operation of a block over all its schedule logs
// (assessment.js scheduleSpan, DECISIONS.md 5.14), in particular a block
// resumed after an interruption, a log without schedule_finished and logs
// given out of order.
// Run with: node --test tools/orchestrate/test/operation.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scheduleSpan } from '../assessment.js';

const log = (start, end, open = []) => [
  { t: start, event: 'schedule_started' },
  { t: start, event: 'campaign_started', campaign: 'x' },
  ...(end ? [{ t: end, event: 'schedule_finished', interrupted: false, open }] : []),
];

test('one log without interruption', () => {
  const s = scheduleSpan([log('2026-11-23T16:00:00.000Z', '2026-11-30T10:00:00.000Z')]);
  assert.equal(s.logs, 1);
  assert.equal(s.start, '2026-11-23T16:00:00.000Z');
  assert.equal(s.end, '2026-11-30T10:00:00.000Z');
  assert.equal(s.hours, 162);
  assert.deepEqual(s.gaps, []);
  assert.equal(s.hours_without_gaps, 162);
});

test('a block resumed after an interruption spans both logs and reports the gap', () => {
  const s = scheduleSpan([
    log('2026-11-23T08:00:00.000Z', '2026-11-23T16:00:00.000Z'),
    log('2026-11-16T14:00:00.000Z', '2026-11-23T02:00:00.000Z', ['b1-c02-baseline', 'b1-c12-medium']),
  ]);
  assert.equal(s.logs, 2);
  assert.equal(s.start, '2026-11-16T14:00:00.000Z');
  assert.equal(s.end, '2026-11-23T16:00:00.000Z');
  assert.equal(s.hours, 170);
  assert.equal(s.gaps.length, 1);
  assert.deepEqual(s.gaps[0], { from: '2026-11-23T02:00:00.000Z', to: '2026-11-23T08:00:00.000Z', hours: 6, open: ['b1-c02-baseline', 'b1-c12-medium'] });
  assert.equal(s.hours_without_gaps, 164);
});

test('a log without schedule_finished ends at its last event', () => {
  const crashed = [
    { t: '2026-11-16T14:00:00.000Z', event: 'schedule_started' },
    { t: '2026-11-16T20:00:00.000Z', event: 'campaign_finished', campaign: 'x', exit_code: 0 },
  ];
  const s = scheduleSpan([crashed, log('2026-11-17T08:00:00.000Z', '2026-11-17T10:00:00.000Z')]);
  assert.equal(s.gaps[0].from, '2026-11-16T20:00:00.000Z');
  assert.equal(s.gaps[0].hours, 12);
  assert.equal(s.gaps[0].open, null);
  assert.equal(s.hours, 20);
});

test('no log gives no duration', () => {
  assert.deepEqual(scheduleSpan([]), { logs: 0, start: null, end: null, hours: null, gaps: [], hours_without_gaps: null });
  assert.equal(scheduleSpan([[{ t: '2026-11-16T14:00:00.000Z', event: 'campaign_started' }]]).logs, 0);
});
