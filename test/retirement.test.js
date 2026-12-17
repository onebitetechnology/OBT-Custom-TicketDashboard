const test = require('node:test');
const assert = require('node:assert/strict');
const { noticeFor } = require('../lib/retirement');
const at = (day, hour) => new Date(2026, 11, day, hour);
test('morning notice catches late starts and avoids duplicates across restarts', () => {
  assert.equal(noticeFor(at(17, 7)), null);
  assert.equal(noticeFor(at(17, 8)), '2026-12-17');
  assert.equal(noticeFor(at(17, 19)), '2026-12-17');
  assert.equal(noticeFor(at(17, 19), '2026-12-17'), null);
  assert.equal(noticeFor(at(18, 8), '2026-12-17'), '2026-12-18');
});
test('notice ends after retirement day without disabling the app', () => {
  assert.equal(noticeFor(at(16, 10)), null);
  assert.equal(noticeFor(at(31, 10)), '2026-12-31');
  assert.equal(noticeFor(at(32, 10)), null);
});
