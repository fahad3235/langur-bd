# Test results — langur-bd (run #628, 2026-12-14)

## Unit tests — `node tests/run-tests.js`

19/19 passed. Covers: species/status data integrity, size-range ordering,
bilingual completeness, Bengali digits, EN/BN/scientific search, status
filter, identification ranking for all three species + all-unsure case,
decline calculator (246→204 = 17.1%) and guards, mixed-group calculator
(8/98 = 8.2%) and guards, date validation (impossible/future/pre-1900
rejected), strict sighting validation, quiz structure, no prices/phone
numbers in data.

## Smoke tests — `node tests/smoke.mjs`

28/28 passed (14 @1280px + 14 @390px, headless Chromium via raw CDP,
file://): title, 6 tabs, 6 fact + 5 timeline cards, hybrid fact present,
no horizontal overflow, 3 species cards, search filters to 1, identify
ranks Phayre's first, mixed-group calculator shows 8.2, sighting log adds
an entry, 10 quiz questions, Bangla toggle, 0 page errors, 0 http(s)
network requests.

Repairs: 1 test-expectation fix (smoke checked for a word that lives on the
Species tab, not the Guide tab); no app-logic bugs.
