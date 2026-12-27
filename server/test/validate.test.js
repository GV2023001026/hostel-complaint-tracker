import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateComplaint, canChangeStatus } from '../src/validate.js';

const valid = {
  title: 'Fan not working',
  room: 'B-204',
  description: 'The ceiling fan does not start.',
  category: 'Electrical',
};

test('accepts a valid complaint', () => {
  assert.deepEqual(validateComplaint(valid).errors, []);
});

test('rejects an empty body', () => {
  assert.equal(validateComplaint({}).errors.length, 4);
});

test('rejects blank text and unknown category', () => {
  const { errors } = validateComplaint({ ...valid, title: '   ', category: 'Food' });
  assert.equal(errors.length, 2);
});

test('ignores a status sent by the client', () => {
  assert.equal(validateComplaint({ ...valid, status: 'Resolved' }).data.status, undefined);
});

test('status only moves one step forward', () => {
  assert.equal(canChangeStatus('Open', 'In Progress'), true);
  assert.equal(canChangeStatus('In Progress', 'Resolved'), true);
  assert.equal(canChangeStatus('Open', 'Resolved'), false);
  assert.equal(canChangeStatus('Resolved', 'Open'), false);
  assert.equal(canChangeStatus('Open', 'Done'), false);
});
