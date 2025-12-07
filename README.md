## Videoforklaring

**Forklaring av:** hvordan man henter brukere  
[![Se på YouTube](https://img.youtube.com/vi/afGevgu2V9A/hqdefault.jpg)](https://www.youtube.com/watch?v=afGevgu2V9A)

---

## 1. Brukerdokumentasjon (Hvordan bruke appen)

Denne delen forklarer de viktigste stegene for en sluttbruker:

### Autentisering

-   **Registrering:** Du må **velge en avatar** ved å klikke på et bilde før du kan registrere deg. Passordene må stemme overens. Ved suksess lagres brukerdata i nettleserens `localStorage`.
-   **Innlogging:** Du logger inn med brukernavn og passord. Ved suksess lagres din `userId`, `brukernavn` og `avatar` i `localStorage`.
-   **Avlogging:** `Logg ut`-knappen fjerner alle disse dataene fra `localStorage` og sender deg til innloggingssiden.

### Oppgaver

-   Når du oppretter en ny oppgave, må **alle feltene fylles ut**.
-   Poengsummen må være **minst 10** for å godkjennes.
-   Oppgaver og brukere hentes automatisk fra serveren via rutene `/hentOppgaver` og `/hentBrukere` når sidene lastes.

---

## 2. Struktur og oppsett

Dette beskriver hvordan Clean Hero er bygget opp.

### Struktur og Teknologi

-   **Arkitektur:** Backend kjører på **Node.js** og **Express** i filen `server.js`.
-   **Frontend:** (HTML, JavaScript, CSS) ligger i `/public/`-mappen.
-   **Database:** Prosjektet bruker **SQLite**, og data lagres i filen `database/cleanHero.db`.

### Hovedruter

De viktigste endepunktene som styrer det meste er:

-   **`/login` og `/registrer` (POST):** Håndterer innlogging og oppretting av nye brukere.
-   **`/oppretteOppgave` (POST):** Lagrer nye oppgaver i databasen etter å ha sjekket at alle feltene er fylt ut.
-   **`/hentOppgaver` og `/hentBrukere` (GET):** Henter data fra databasen for visning på Frontend.

### Autentiseringsvalg

-   Applikasjonen bruker **`localStorage`** for å lagre brukerdata på klientsiden etter innlogging, noe som holder brukeren logget inn.

---

## 3. Kodedokumentasjon

Koden er dokumentert direkte i JavaScript-filene med `//`-kommentarer som forklarer hvordan ting fungerer, godkjenning av input og andre viktige ting å sjekke f.eks. sjekk av felter, lagring i databasen og lagring i localStorage.
