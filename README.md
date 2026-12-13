# Spillerom

[![Bygg og deploy Spillerom](https://github.com/navikt/sp-spillerom/actions/workflows/deploy.yml/badge.svg)](https://github.com/navikt/sp-spillerom/actions/workflows/deploy.yml)

Spillerom er en saksbehandlingsflate for sykepenger som teamet bruker i produktutviklingen. Her prøver vi ut hvordan saksbehandleren skal jobbe med en behandling, før tilsvarende støtte bygges inn i Speil. Spillerom skal ikke i produksjon.

## Hva appen gjør

Spillerom er en Next.js-app. Saksbehandleren kan søke opp en person, opprette og jobbe med en behandling og sende den til beslutning. All forretningslogikk og alle data ligger i backenden [sp-bakrommet](https://github.com/navikt/sp-bakrommet). Spillerom sender kallene videre dit og slipper bare gjennom API-er den kjenner til.

Appen kjører bare som demo i dev-gcp, på https://spillerom.ekstern.dev.nav.no. Demoen bruker testpersoner og testscenarioer fra Bakrommet.

## Integrasjoner

- **Henter** alle data fra og **sender** alle endringer til Bakrommet. Demoen bruker `bakrommet-demo`. Med `pnpm run lokal` bruker appen en Bakrommet som kjører på `localhost:8080`.

## Kjør lokalt

`pnpm run dev`

Installer pre-commit-hooken med `pnpm run install-precommit-hooks`. Den retter og formaterer filene du committer, og kjører typesjekken.

### Tilgang til Github Package Registry

Siden vi bruker avhengigheter som ligger i GPR, så må man sette opp tilgang til GPR med en PAT (personal access token) som har `read:packages`. Du kan [opprette PAT her](https://github.com/settings/tokens). Dersom du har en PAT som du bruker for tilgang til maven-packages i github kan du gjenbruke denne.

Legg tokenet i `~/.npmrc`. pnpm leser ikke miljøvariabler fra `.npmrc` i prosjektet.

`//npm.pkg.github.com/:_authToken=<din PAT med read:packages>`

## Henvendelser

Spørsmål knyttet til koden eller prosjektet kan stilles som issues her på GitHub.

### For NAV-ansatte

Interne henvendelser kan sendes via Slack i kanalen [#sykepenger-værsågod](https://nav-it.slack.com/archives/C019637N90X).

## Kode generert av GitHub Copilot

Dette repoet bruker GitHub Copilot til å generere kode.
