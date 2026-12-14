# Langur BD — হনুমান

Offline bilingual (English / বাংলা) field guide to the three langurs of Bangladesh:
Phayre's langur (চশমাপরা হনুমান, *Trachypithecus phayrei*), capped langur
(মুখপোড়া হনুমান, *Trachypithecus pileatus*) and grey langur (হনুমান,
*Semnopithecus entellus*).

**Live:** https://fahad3235.github.io/langur-bd/

## Problem

Bangladesh's three langurs are all threatened — Phayre's is Critically Endangered
nationally with fewer than 500 left, and a 2018–2023 study found the two forest
species increasingly meeting and hybridising as forests shrink. Reliable,
Bangla-language, source-labelled information about them is scattered across
Banglapedia, the national Red List and journal papers. Langur BD puts it in one
offline page anyone can open on a phone in the forest.

## Features

- **Guide** — 6 source-labelled fact cards + a 5-step timeline (1847 → 2024).
- **Species** — all 3 species with national/global IUCN status, size ranges and
  bars, where they live, how to recognise them, diet and dated population
  estimates; search in English, বাংলা or scientific name; status filter;
  favourites.
- **Identify** — face / head hair / region / ground-vs-canopy answers rank the
  three species, with an honesty disclaimer (mixed groups and hybrids break
  the rules).
- **Hybrid Watch** — the 2018–2023 north-east study explained, plus
  mixed-group-share and population-decline calculators with input validation.
- **Sightings** — private on-device log (localStorage only): validated dates
  (future/impossible rejected), JSON export, strict import, typed-DELETE erase.
  Nothing is uploaded; exact locations are never shared.
- **Quiz** — 10 bilingual questions from the verified facts, explanations,
  persisted best score.
- EN/বাংলা toggle persisted, Bengali digits in Bangla mode, zero network
  requests, responsive down to 390px.

## Stack

Plain HTML + CSS + vanilla JavaScript. No build step, no dependencies, no
network calls. Pure logic (search, identify, calculators, validation) is
exported for Node unit tests.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/langur-bd.git
cd langur-bd
# open index.html in a browser, or serve it:
python3 -m http.server 8000   # then http://localhost:8000
```

## Testing

```bash
node tests/run-tests.js   # 19 unit tests
node tests/smoke.mjs      # 28 headless-Chromium smoke checks @1280 + @390
```

The smoke test needs a Playwright-cached Chromium headless shell
(`~/.cache/ms-playwright/chromium_headless_shell-*`).

## Environment

None. No secrets, no API keys, no environment variables.

## Deployment

GitHub Pages from `main` / root. Any static host works — copy the files as-is.

## Data & honesty notes

Facts verified 2026-12-14 against Banglapedia "Langur", IUCN Bangladesh Red
List Vol. 2: Mammals (2015), Ahmed et al. 2024 (*International Journal of
Primatology*, hybridisation study 2018–2023) and Mongabay (25 Oct 2024).
Population figures are dated estimates and are labelled as such in-app; where
sources disagree (e.g. grey langur ≤250 in 2015 vs under 200 in Banglapedia),
both are shown. Sizes are typical adult ranges. No prices, phone numbers or
exact animal locations anywhere.

## Limitations

- Identification ranking is a guide, not a confirmation — especially with
  mixed groups and hybrids.
- Population numbers will age; the guide names the source and year for each.
- Sightings are stored per-browser; clearing site data erases the log
  (export JSON to keep a copy).

## Status

Run #628 of the Muse Project Factory (2026-12-14, 09:00 slot).
19/19 unit + 28/28 smoke tests passing at build time — see TEST_RESULTS.md.
