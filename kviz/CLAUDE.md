# Kelt Pub kviz — upute za rad

Pročitaj `README.md` u ovom folderu za opis projekta, fajlove i model baze.

## Kako vlasnik radi
- Žarko radi isključivo s telefona preko GitHub web UI-ja (bez terminala i DevToolsa). Isporučuj kompletne fajlove, ne diffove.
- Komunikacija na bosanskom/srpskom (ijekavica, latinica).
- Vanilla HTML/CSS/JS, ES moduli, bez build koraka i frameworka. Firebase SDK 10.x s gstatic CDN-a.
- `main` se automatski objavljuje na https://kelt-pub.vercel.app — mijenjaj na posebnoj grani i spajaj tek uz njegovu potvrdu.

## Pravila koda
- Zajednička logika (bodovanje, provjera odgovora, putanje baze) ide u `kviz-zajednicko.js`; stranice je samo koriste.
- Tajne igara (šifra sefa, polja asocijacije, tačni odgovori) nikad ne idu u `stanje` niti na telefon ekipe — samo panel voditelja ih zna.
- Bez `alert`/`confirm`/`prompt` (ne rade u nekim okvirima) — koristi `potvrdi()` i `obavijest()` iz `kviz-zajednicko.js`.
- Odgovore ekipa piši preko `azuriraj` (multi-path), jer pravila baze provjeravaju svaki dio posebno (`!data.exists()`).
- Kad dodaješ novi čvor u bazu, dodaj ga i u `pravila-baze.json` i reci Žarku da pravila spoji u Firebase konzoli (postojeća pravila projekta se ne smiju dirati; čvorovi kviza idu prije `$other`).
- Prije slanja testiraj u demo režimu (`?demo`, ili `demo.html`) u headless Chromeu: cijeli tok voditelj → TV → 2–3 ekipe, i provjeri bodove.
