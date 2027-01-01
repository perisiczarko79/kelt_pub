# Kelt Pub kviz — upute za rad

Pročitaj `README.md` u ovom folderu za opis projekta, fajlove i model baze.

## Kako vlasnik radi
- Žarko radi isključivo s telefona preko GitHub web UI-ja (bez terminala i DevToolsa). Isporučuj kompletne fajlove, ne diffove.
- Komunikacija na bosanskom/srpskom (ijekavica, latinica).
- Vanilla HTML/CSS/JS, ES moduli, bez build koraka i frameworka. Firebase SDK 10.x s gstatic CDN-a.
- `main` se automatski objavljuje na https://kelt-pub.vercel.app — mijenjaj na posebnoj grani i spajaj tek uz njegovu potvrdu.

## Pitanja koja se još nisu igrala (repo je JAVAN)
Sve što jednom uđe u repo ostaje vidljivo u granama, istoriji i PR-ovima i kad se poslije obriše. Zato:
1. **Kviz 4 i svi od 6 pa dalje nikad ne ulaze u repo**: ni kao fajl, ni na probnu granu, ni u demo set, ni u opis PR-a, poruku commita, komentar u kodu ili snimak ekrana. Isto važi za rezervna pitanja i veze za naredne kvizove.
2. **Radna verzija je `kviz-N.json`** u fajlovima Claude projekta „Kelt Pub kviz“ (privatno). Tu se dopunjava poslije svake odobrene izmjene, a rezerva je u `rezerva.md`. Ako projekat nije dostupan, fajl se šalje Žarku u razgovoru. Format: README, „Novi kviz“.
3. **Kviz stiže u panel samo preko Žarka:** doda fajl u kartici „Pregled pitanja“, pregleda svako pitanje, pa „Ubaci u panel“ (ili, bez pregleda, „Uvezi kviz“). Primjedbe kopira u razgovor; popravljeni `kviz-N.json` doda ponovo.
4. **Probe s novim kvizom rade se van foldera repoa.** Za sve što se objavljuje ili snima koristi se Kviz 1.
5. **Prije svakog commita** pogledaj `git status` i `git diff --cached`: nijedno neodigrano pitanje ne smije biti unutra. `.gitignore` hvata uobičajena imena fajlova, ali ne i pitanja zalijepljena u drugi fajl.
6. **Odigran kviz ostaje u bazi.** U repo ili solo kviz ide samo ako Žarko to izričito kaže.
7. **Ponavljanje** se provjerava prema kvizovima u repou i prema `kviz-N.json` fajlovima iz projekta.
8. Ako pitanja ipak dospiju u repo, odmah reci Žarku u razgovoru (ne u repou) i zamijeni ih prije igranja; brisanje fajla ih ne sakriva.

## Pravila koda
- Zajednička logika (bodovanje, provjera odgovora, putanje baze) ide u `kviz-zajednicko.js`; stranice je samo koriste.
- Tajne igara (šifra sefa, polja asocijacije, tačni odgovori) nikad ne idu u `stanje` niti na telefon ekipe — samo panel voditelja ih zna.
- Bez `alert`/`confirm`/`prompt` (ne rade u nekim okvirima) — koristi `potvrdi()` i `obavijest()` iz `kviz-zajednicko.js`.
- Odgovore ekipa piši preko `azuriraj` (multi-path), jer pravila baze provjeravaju svaki dio posebno (`!data.exists()`).
- Kad dodaješ novi čvor u bazu, dodaj ga i u `pravila-baze.json` i reci Žarku da pravila spoji u Firebase konzoli (postojeća pravila projekta se ne smiju dirati; čvorovi kviza idu prije `$other`).
- Prije slanja testiraj u demo režimu (`?demo`, ili `demo.html`) u headless Chromeu: cijeli tok voditelj → TV → 2–3 ekipe, i provjeri bodove.
