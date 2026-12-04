# M&M Retro

Retro waarbij de kleur van een M&M de vraag bepaalt. Statische site voor GitHub Pages, geen build nodig.

Live: https://machaelb.github.io/mm-retro/

## Per team of klant aanpassen

**Snel (ad-hoc):** vul op het startscherm team, klant, sprint en datum in en klik *Kopieer link*. Die link bevat alles, bijvoorbeeld:

    https://machaelb.github.io/mm-retro/?team=Team%20Cloud&klant=Klant&sprint=Sprint%203&datum=11-12-2026

**Blijvend:** voeg een retro toe aan `retros` in `config.js` en open hem met `?retro=<id>`. Gaat het om echte team- of klantnamen, zet hem dan versleuteld in `retros.enc.json` (zie hieronder). Per retro kun je elk veld uit `defaults` overschrijven: `title`, `subtitle`, `goals`, `notGoal`, `agreements`, `thanks`, `facilitator`, plus `questions`, `flavours` en `weights` per kleur.

Placeholders in alle teksten: `{team}` `{klant}` `{sprint}` `{datum}` `{facilitator}`.

## Tijdens de retro

- Pijltjestoetsen of de navigatie bovenin om door de stappen te gaan.
- **Schaal:** *Pak een M&M* (of spatiebalk) trekt een willekeurige kleur. Bij fysieke M&M's klik je de kleur die iemand pakte.
- Antwoorden vastleggen met naam en tekst (Cmd+Enter). Ze blijven in je browser bewaard per retro.
- **Overzicht:** alles per kleur, te kopiëren of downloaden als Markdown voor Confluence/Teams.

Lokaal openen: dubbelklik `index.html`.

## Animaties

Gebaseerd op het originele deck: een morph-overgang van 2 seconden tussen dia's (de stapel snoepjes zoomt, draait en verschuift, en de achtergrond krijgt de kleur van de dia), wipe-animaties op tekst en tijdlijn, en een push omhoog naar de overzichtsdia's. Elke kleur heeft een eigen dia, in de volgorde van `colors` in `config.js`. De achtergrond van de overige dia's stel je in met `themeColor`. Wie in macOS "Verminder beweging" aan heeft staan, krijgt de site zonder animaties.

## Versleutelde retro's

De repo is openbaar. Opgeslagen retro's met echte team- of klantnamen staan daarom **versleuteld** in `retros.enc.json` (AES-256-GCM, sleutel uit een wachtwoord via PBKDF2, 600.000 rondes). Op het startscherm vraagt de site om het wachtwoord en ontsleutelt alles in de browser. Het wachtwoord blijft alleen bewaard tot je het tabblad sluit, en geldt in dat tabblad ook voor je andere retro-tools.

```bash
# leesbare versie in private/ (staat in .gitignore, nooit committen): een JSON-lijst met retro's zoals in config.js
RETRO_PASSWORD='je lange wachtzin' node scripts/crypt.mjs encrypt private/retros.json retros.enc.json
RETRO_PASSWORD='je lange wachtzin' node scripts/crypt.mjs decrypt retros.enc.json private/retros.json
```

Ad-hoc links (`?team=…&klant=…`) staan niet in de repo, maar wel in de link zelf: deel die alleen binnen het team.
