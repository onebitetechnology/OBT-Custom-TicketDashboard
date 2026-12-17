'use strict';

// Local calendar days keep the notice aligned with the display's morning.
function noticeFor(now, lastShown) {
  const day = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map(value => String(value).padStart(2, '0')).join('-');
  if (day < '2026-12-17' || day > '2026-12-31' || now.getHours() < 8) return null;
  return day === lastShown ? null : day;
}

module.exports = { noticeFor };
