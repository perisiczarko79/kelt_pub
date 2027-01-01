# Kelt Pub kviz

Digitalni pub kviz za Kelt Pub u Foči. Ekipe igraju na svojim telefonima, voditelj vodi kviz s telefona, a TV u pubu prikazuje pitanja, igre i poredak uživo. Sve je vanilla HTML/CSS/JS na Firebase Realtime Database (projekat `kelt-pub-menu-2df61`, isti kao KlikHub), hostovano na Vercelu zajedno s ostatkom `kelt_pub` repoa.

## Adrese

| Ko | Adresa |
|---|---|
| TV u pubu | https://kelt-pub.vercel.app/kviz/ekran.html |
| Voditelj | https://kelt-pub.vercel.app/kviz/voditelj.html (email i lozinka; PIN samo u demu) |
| Ekipe | https://kelt-pub.vercel.app/kviz/igra.html — do nje se dolazi QR kodom s TV-a |
| Demo bez baze | https://kelt-pub.vercel.app/kviz/demo.html — TV, voditelj i tri ekipe na jednoj stranici |

Bilo koja stranica s `?demo` na kraju adrese radi bez Firebasea (podaci samo u tom pregledaču).

## Kako teče veče

1. TV otvori `ekran.html`, voditelj `voditelj.html` → **Pokreni novu igru**.
2. Ekipe skeniraju QR i upišu ime (jedan telefon po ekipi; može i pojedinac).
3. Voditelj ide velikim dugmetom: najavi rundu → pitanje → (vrijeme ističe samo) → prikaži odgovor → … → poredak → sljedeća runda.
4. Na kraju **Proglasi pobjednika** — sažetak večeri ide u arhivu.

## Fajlovi

| Fajl | Šta je |
|---|---|
| `igra.html` | Telefon ekipe: prijava, džoker, odgovori, sve igre |
| `voditelj.html` | Panel voditelja: vođenje kviza, ocjenjivanje, „sudija“ za asocijacije i sef, arhiva i čišćenje |
| `ekran.html` | TV: QR za prijavu, pitanja, odbrojavanje, trke, poredak, podij |
| `demo.html` | Demo svih ekrana u okvirima, bez baze |
| `kviz-zajednicko.js` | Konfiguracija (PIN, Firebase, trajanje, čuvanje), adapter baze (Firebase + demo), provjera odgovora, bodovanje igara |
| `pitanja.js` … `pitanja-5.js` | Setovi pitanja (Kvizovi 1, 2, 3 i 5; Kviz 4 je u bazi): runde, odgovori i igre |
| `natoci-pivo.html` | Igra „Natoči pivo za ekipu“ — telefon je otvara preko cijelog ekrana (`?kviz=1&seed=N`), rezultat šalje porukom |
| `setovi.js` | Spisak setova — voditelj bira set u panelu (Podešavanja → Set pitanja) |
| `pregled.js` | Pregled pitanja prije igranja, u panelu (kartica „Pregled pitanja“) |
| `kviz.css` | Zajednički izgled (Green & Gold) |
| `logo-kelt.png`, `logo-krigla.png`, `ikona.png` | Logo, krigla, ikona za tab i početni ekran |
| `pravila-baze.json` | Pravila za Realtime Database (dio za kviz — spojiti s postojećim pravilima projekta) |

## Pitanja i igre (`pitanja.js`, `pitanja-2.js` …)

Novi kviz se **ne** pravi kao fajl u repou, nego kao `kviz-N.json` koji se uvozi u panelu (vidi „Novi kviz“ i pravila u `CLAUDE.md`). Izbor seta se pamti na telefonu voditelja; arhiva bilježi koji set je igran.

Runde su niz `RUNDE`; svaka ima `naziv`, po želji `opis` i `bezDzokera`, i niz `pitanja`.

Obično pitanje:

```js
{ p: 'Koja rijeka teče kroz Foču?', o: 'Drina', prihvati: ['drina'] }
```

- `prihvati` — varijante koje se priznaju automatski (velika slova, kvačice i sitne greške se ne gledaju)
- `pola` — varijante za pola boda · `dijelovi` — odgovor iz više dijelova · `raspon: [min, max]` — broj u rasponu · `bodovi` — ako nosi više od 1

Igre (`tip`):

Bodovi u tabeli su oni koje ekipe dobiju (već ×2, vidi `MNOZILAC`). U `pitanja-N.js` se za Moj broj i dalje piše `bodovi: 2`.

| Tip | Polja | Bodovanje |
|---|---|---|
| `mojbroj` | `cilj`, `brojevi` (6), `rjesenje` | tačno 4; najbliži 2 ako niko ne pogodi |
| `spojnice` | `naslov`, `parovi` [[lijevo, desno]…], `bodPoParu` | 1 po paru (`bodPoParu` 0,5 × 2) |
| `asocijacija` | `kolone` (4 × `polja`, `rjesenje`, `prihvati`), `konacno`, `prihvatiKonacno` | svaka ekipa svoja tabla; kolona 1 + 0,5 po neotvorenom polju; konačno 3 + neriješene kolone po istom pravilu (kao u TV Slagalici); pogrešan odgovor zaključa tablu 5 s |
| `sef` | `sifra` (4 indeksa simbola: 0 smajli, 1 tref, 2 pik, 3 srce, 4 karo, 5 zvijezda — kao u Skočku) | 1–3 pokušaja 6, 4–5 → 4, 6. → 2 |

U svim igrama prvi, drugi i treći po brzini (među tačnima) dobijaju **+3 / +2 / +1** (u asocijaciji samo za konačno). Bonus se čuva odvojeno od ocjene (`brzina/{kljuc}`), pa ga džoker ne duplira. `trajanje` (sekunde) se može zadati po igri.

Džoker: svaka ekipa jednom bira rundu s duplim bodovima (dok je runda najavljena). Ne važi u rundama s igrama (svako pitanje s `tip`), u Rundi veza (za sad, od 29. 12. 2026), ni gdje je `bezDzokera: true` (`dzokerVazi`).

## Baza (Realtime Database)

```
kvizAktivna/kelt            → id aktivne igre
kvizIndeks/kelt/{igra}      → vrijeme početka (za čišćenje)
kvizArhiva/kelt/{igra}      → sažetak: datum, broj ekipa, poredak (trajno)
kvizPitanja/kelt/{broj}      → kvizovi u panelu — samo voditelj
kvizPitanja/kelt_nacrt/{broj} → kvizovi koji čekaju pregled, ne mogu se pokrenuti — samo voditelj
kvizPitanja/kelt_pregled/{broj}/{oznaka} → ocjena pitanja: v (da / ne), n (napomena) — samo voditelj
kvizMemorija/kelt/pitanja    → pitanja koja niko nije znao (stanje: novo / iskoristeno / izbaceno) — samo voditelj
kvizMemorija/kelt/igre/{igra} → uspješnost po pitanju (trajno) — samo voditelj
kvizIgre/{igra}/
  stanje                    → faza, trenutno pitanje/igra, kraj vremena (piše voditelj)
  ekipe/{e}                 → ime
  odgovori/{pitanje}/{e}    → odgovor ekipe (jednom, do isteka vremena)
  ocjene/{pitanje}/{e}      → bodovi (voditelj)
  dzokeri/{e}, izlasci, skrivene, poredak
  zahtjevi, polja, pokusaji, presude, rijeseno, kazne   → asocijacija i sef
```

Šifra sefa i sadržaj polja asocijacije nikad nisu u `stanje` — zna ih samo panel voditelja, koji ekipama šalje polja i ocjenjuje pokušaje. **Zato panel voditelja mora biti otvoren dok traju asocijacija i sef.**

**Memorija:** pri „Proglasi pobjednika“ panel (`sakupi`) upiše obična pitanja koja nijedna ekipa nije znala (ni pola boda), s opisom i priznatim odgovorima. Ne računaju se igre, Runda veza, „Plus ili minus“, runda „Memorija“, pitanja koja nisu pokrenuta igre s manje od `MEMORIJA_EKIPA` (3) ekipe i kvizovi iz `MEMORIJA_BEZ` (1, 2 i 3: Memorija kreće od Kviza 5, a proba s Kvizom 1 ništa ne upisuje). Kartica „Memorija“ u panelu nudi izbacivanje, kopiranje runde od `MEMORIJA_PITANJA` (5) pitanja i ručno „Pokupi“ za starije igre (dok im podaci nisu obrisani). Runda mora imati „Memorija“ u nazivu: kad se kviz s njom uveze, pitanja se sama označe kao iskorištena. Isto pitanje se prepoznaje po tekstu (`kljucPitanja`) i vraća se samo jednom.

**Arhiva i čišćenje:** pri „Proglasi pobjednika“ i pri novoj igri upisuje se sažetak; igre starije od `cuvajDana` (30) brišu se pri pokretanju nove igre ili ručno u panelu (odjeljak „Arhiva i čišćenje“).

## Protiv varanja

Kratko vrijeme za odgovor, jedan odgovor po pitanju (pravila baze), i oznaka ⚠ „izašli iz aplikacije“ u panelu kad ekipa prije odgovora pređe u drugu aplikaciju ili tab. Ne hvata drugi telefon ni podijeljeni ekran na Androidu.

## Poznata ograničenja i ideje

- Repo je javan: kvizovi 1, 2, 3 i 5 su čitljivi svima. Kviz 4 (nije igran), 6 i dalje NIKAD ne stavljati u repo — uvoze se u panelu.
- Čitanje i upis pitanja (`kvizPitanja`) smije samo voditelj (`voditeljUid`). Tok igre (`stanje`, `ocjene` …) je u pravilima i dalje otvoren za upis; sad kad postoji prijava, može se zaključati.
- Pravila baze imaju `kelt` upisano za aktivnu igru — ako se mijenja `kvizId`, promijeniti i tamo.
- Demo igre izvan kviza (zasebni artifakti): **Rafting na Tari** (trka splavova, telefon kao veslo) i **Natoči Jelena** (točenje piva, nagrada: tura na račun kuće). Još nisu spojene s kvizom.

## Rezultat runde
Poslije zadnjeg pitanja runde panel nudi „Rezultat runde“ (faza `runda`, `stanje/lista` = `[{ id, ime, bodovi, mjesto }]`), pa „Ukupni poredak“ (faza `poredak`, `stanje/pomak` = `{ ekipa: +2 / −1 }` za strelice). Bodovi runde uključuju džoker, bonus i minuse; ručna ispravka ih odmah mijenja. Nema ga poslije piva, finala i u solo kvizu (`imaRezultat`).

## Natoči pivo za ekipu
Runda u sredini kviza (poslije Muzike i filma) u sva tri seta: `{ tip: 'pivo', trajanje: 75 }`.
Svaka ekipa toči jednom, svi imaju iste uslove (sjeme iz stanja). Odgovor ekipe je `{ ocjena: 0–100, vrijeme }`.
Ne nosi bodove u kvizu — najbolje natočeno pivo (više od 0%) dobija turu na račun kuće. Igra se sama zatvara 4 s poslije zadnje ekipe.

## Objašnjenje uz odgovor
Svako obično pitanje može imati `objasnjenje: '…'` — kratku zanimljivost koja se prikaže ispod tačnog odgovora na TV-u, telefonima i u panelu (npr. od čega se pravi koktel).

## Pravila i izjednačenje
Pravila su u `kviz-zajednicko.js` (`PRAVILA_KRATKO`, `pravilaHtml()`, `PRAVILA_NAJAVA`): TV ih smjenjuje dok se ekipe prijavljuju, telefon ima dugme „📜 Pravila“, a panel podsjetnik šta reći na početku.
Isti broj bodova: prednost ima bolji rezultat u finalu (zadnja runda), zatim bolje natočeno pivo, inače dijele mjesto (polje `izj` u poretku).

## Popravke po pregledu koda (decembar 2026)
- Ocjenjivanje: ćirilica, prijedlozi i padeži („Na Durmitoru“, „U Ženevi“), stroži uslovi za pun bod (višak riječi, više brojeva, kucanje tek od 6 slova), polje `ne: [...]` za zamke, decimale/litre u `raspon`.
- Set pitanja se upisuje u `stanje.set`; panel se sam prebaci na set igre koja je u toku.
- Jedan telefon po ekipi od početka do kraja: prijave se zatvaraju kad kviz počne (faza nije `cekanje`), i u aplikaciji i u `pravila-baze.json`.
- Traka „nema interneta“ na telefonu; čuvar za stare pregledače; autokorekcija isključena.
- Otkucaj panela (`stanje.otkucaj`): ako panel stane, telefoni i TV pokažu „Čekamo voditelja“, a vrijeme se produži.
- Izjednačenje: finale, pa pivo, pa dijele mjesto (`mjesto` u poretku). Asocijacija: konačno donosi i neriješene kolone po 2 boda.
- Pivo se toči jednom: `odgovori/<k>/<e>/pocetak`; osvježavanje usred točenja = 0 %.
- Skrivene ekipe ne utiču na bonus za brzinu; zaključana tabla važi i u panelu; džoker ne na već odigranu rundu.
Ostaje: prijava (Firebase Auth) i nova pravila baze, zaštita pitanja na Vercelu.

## Izgled igara (Slagalica, Kelt boje)
- Zajednički stilovi polja su u `kviz.css` (`.sl-p` i stanja `ok`, `ne`, `sel`/`zlato`, `ceka`, `iskor`, `otv`, `upit`); font Roboto Condensed.
- Asocijacija na telefonu: A i B gore, KONAČNO u sredini, C i D dolje; ekipa dodirne `A ?`…`D ?` ili KONAČNO pa upiše rješenje u jedno polje. Na TV-u: A i B lijevo, konačno u sredini, C i D desno.
- Sef: simboli kao u Skočku (`SIMBOLI` su SVG, `SIMBOLI_IME` imena); zeleni krug = pravo mjesto, žuti = simbol postoji drugdje.
- Pogrešna spojnica pocrveni samo lijevi pojam; desni ostaje slobodan.

## Početak igre i TV prije početka
- Panel: kad nema aktivne igre (i na kraju igre) voditelj bira kviz sa spiska — uz svaki piše koje teme ima i kad je zadnji put igran (iz arhive); predložen je onaj koji se najduže nije igrao. „Pokreni Kviz N“ pravi novu igru s tim setom i panel se sam prebaci na njega.
- TV: dok nema aktivne igre, vrti se reklama — gotov video `promo/promo.mp4` (1920×1080, oko 80 s, u krug, bez zvuka; `promo.js`). Video ide glatko i na slabijim TV pregledačima. Izvor videa je animacija `promo/animacija.js` (stranica `promo-snimi.html?kadar=N` + snimanje kadar po kadar); ekrani telefona u njoj su pravi snimci aplikacije (`promo/*.jpg`) odigrani na izmišljenom setu `promo/pitanja-promo.js`. `promo/qr.svg` je ukrasni uzorak, ne pravi QR — pravi QR se pokazuje samo na TV-u tokom igre.
- Panel: „Završi igru — TV vrti reklamu“ (na kraju igre, i u Podešavanjima) arhivira igru i ugasi aktivnu igru, pa TV prelazi na reklamu. „Ili odmah sljedeća igra“ pokreće novu igru i TV odmah pokaže QR.

## Primjedbe testnih igrača (21.12.)
- Moj broj: telefon više ne pokazuje rezultat izraza ni koliko fali do cilja — samo „Izraz je ispravan / nije završen“; rezultat se vidi tek uz odgovor.
- Sef: zeleni krug = pravo mjesto, žuti = simbol postoji na drugom mjestu.
- Asocijacija: kad ekipa pogodi konačno, panel joj pošalje sva polja i rješenja neriješenih kolona (`polja/{pitanje}/{ekipa}/r0…r3`, samo prikaz, ne boduje se kao riješena kolona).
- Redoslijed rundi u svim kvizovima: dvije oblasti → **Igre 1** (Moj broj, Spojnice, Sef, Asocijacija) → oblast → Natoči pivo → dvije oblasti → **Igre 2** → Runda veza → Finale (10 rundi).

## Novi kviz (prazna ljuštura)
- **Kviz 4 i kvizovi od broja 6 idu u bazu, ne u repo.** Fajl `kviz-N.json` = `{ "kviz": 6, "naziv": "Kviz 6", "runde": [ … ] }` (`runde` su isto što i `RUNDE` u `sablon-kviza.js`). Panel → „Uvezi kviz“ → izaberi fajl ili zalijepi tekst. Panel ga provjeri, pa upiše u `kvizPitanja/{kvizId}/{broj}` kao jedan tekst. Ponovni uvoz istog broja zamjenjuje stari.
- Prije upisa panel provjeri da baza odbija čitanje pitanja bez prijave; ako ne odbija (pravila nisu objavljena), uvoz se zaustavi.
- Prijava voditelja: Firebase email/lozinka, aplikacija `kelt-kviz` (odvojeno od prijave na digitalni meni). Demo i solo rade s PIN-om, bez Firebasea.
- Dovoljno je `p` i `o`: bez spiska `prihvati` sistem priznaje sam odgovor (i dio u zagradi i bez nje, i dijelove razdvojene sa /), uz uobičajenu toleranciju (velika slova, kvačice, ćirilica, padeži, sitne greške).
- Panel svaki kviz sam provjeri (`provjeriSet` u `kviz-zajednicko.js`): prazna pitanja i odgovori, Moj broj (6 brojeva, da li se cilj zaista može dobiti, da li prikazano rješenje daje cilj), spojnice (parovi, ponavljanja), asocijacija (4×4, rješenja), sef (4 broja 0–5), ponovljena pitanja, odgovor koji se ne bi priznao sam sebi, greška u pisanju fajla. Kviz s greškom se vidi u izboru sa „⚠“ i spiskom grešaka i ne može se pokrenuti; napomene ne blokiraju.
- Reklama: za nove snimke ekrana privremeno kopiraj `promo/pitanja-promo.js` kao sljedeći `pitanja-N.js`, pa ga obriši.


## Pregled pitanja prije igranja (`pregled.js`, u panelu)
Kartica „Pregled pitanja“ u panelu, ista prijava. Vide se svi neodigrani kvizovi: nacrti i uvezeni koji nisu u arhivi s bar `MEMORIJA_EKIPA` (3) ekipe.
1. „Dodaj ili zamijeni kviz“: fajl `kviz-N.json` ili njegov tekst. Provjeri ga `provjeriSet` i upiše kao nacrt; nacrt se ne nudi za pokretanje.
2. Uz svako pitanje „Dobro“ ili „Mijenjaj“ (razlog, napomena). Igre i pivo se ne prikazuju. Može i sa skrivenim odgovorima.
3. Ima li „Mijenjaj“: „Kopiraj primjedbe“ daje tekst za Claudea. Popravljeni fajl se doda ponovo; ocjene ostaju na nepromijenjenim pitanjima.
4. Sve „Dobro“: „Ubaci u panel“ upiše kviz u `kvizPitanja/kelt/{broj}` i ukloni nacrt.
- Pitanje smije imati polje `t` (`L`, `S` ili `T` = težina). Vidi se samo u pregledu i izbaci se pri ubacivanju u panel.
- Oznaka pitanja zavisi od teksta, odgovora, objašnjenja i ponuđenih odgovora. Promjena spiska `prihvati` ne traži novi pregled.
- `pregled.js` se skida odvojeno od panela, pa greška u njemu ne zaustavlja kviz. Nova pravila baze nisu potrebna (sve je pod `kvizPitanja`).
- „Uvezi kviz“ i dalje radi i preskače pregled.
- „Ubaci u panel“ je jedan upis (kviz u panel + brisanje nacrta), pa ne može ostati na pola. Prije upisa ponovo pročita nacrt i ocjene: ako ih je drugi uređaj promijenio ili se taj kviz upravo igra, ne upisuje ništa.
- Ocjena koju baza odbije ostaje označena kao „Nije sačuvano“ i šalje se ponovo pri sljedećem dodiru iste ocjene ili pri zatvaranju.

## Solo kviz: solo.html
- https://kelt-pub.vercel.app/kviz/solo.html — cijeli kviz za jednog igrača, bez voditelja (izbor između kvizova iz spiska `JAVNI`): 20 s po pitanju, igre traju 3/4 vremena, bez bonusa za brzinu, rezultat i poziv na kviz na kraju.
- Koristi prave `igra.html` i `voditelj.html` u okvirima (`?demo=solo`); `solo.html` umjesto voditelja pritiska dugmad panela. Ako se promijeni natpis glavnog dugmeta na panelu, promijeni i `DUGME` u `solo.html`; rečenice o TV-u i ekipama se mijenjaju u `ZAMJENE`.
- Igre se uklapaju u jedan ekran (`UKLOPI` u `solo.html`), a „Počni kviz“ na Androidu otvara cijeli ekran. Test: visina 560–830 px.
- Sve ostaje u tabu (sessionStorage), ništa ne ide u bazu i skida se samo izabrani kviz. **Novi kviz u solo:** dodaj njegov broj u `JAVNI` u `solo.html`, tek kad je odigran u pubu i kad Žarko odobri. `solo.html?kviz=2` otvara određeni kviz. Datum u pozivu: `KVIZ` na vrhu skripte (poslije datuma se sam skloni).

## Prava igra preko cijelog ekrana: igra2.html
- https://kelt-pub.vercel.app/kviz/igra2.html — okvir oko obične `igra.html`: cijeli ekran, zaključana rotacija, okvir se smanji kad se otvori tastatura, igre staju u jedan ekran (`uklapanje.js`, isto koristi i solo). `igra.html` se ne mijenja.
- Podijeljen ekran (kviz na pola, pretraga na drugoj polovini) igraču pokaže upozorenje, a panelu se javi kao izlazak iz aplikacije.
  Hvata se i ekran podijeljen prije otvaranja kviza (nizak prozor uspravnog telefona). Tastatura, okretanje, zum, traka s
  obavještenjima i izlaz iz cijelog ekrana ne dižu uzbunu.
- Mozilla na telefonu ne može prijaviti ekipu (tu se pretraga preko kviza ne vidi): umjesto prijave stoji „Kviz se igra u Chromeu“ i kopiranje linka. Isto i preko `igra.html`. Ko je već prijavljen igra dalje, solo radi. Oznaka `preg: 'Mozilla'` na panelu ostaje za računare i slično.
- Huawei Browser se sam prebaci na `igra.html` (`igra2.html?nova` ga zadrži na novoj, za probu).
- Ista baza i ista ekipa na telefonu: ako nešto zapne, ekipa na istom telefonu i u istom pregledniku otvori `igra.html` i nastavlja. QR na TV-u i link u panelu vode na `igra2.html` (`igraUrl` u `ekran.html` i `voditelj.html`).

## Stranica za goste: upoznaj.html
- https://kelt-pub.vercel.app/kviz/upoznaj.html — link za reklamu (story): kako izgleda veče, 10 rundi, bodovanje, česta pitanja i proba svih igara (pitanje, Moj broj, spojnice, asocijacija, sef, točenje piva). Radi bez Firebasea, ništa ne čuva. Koristi pitanja iz Kviza 1 (probni, javni) i `pravilaHtml()`, pa su pravila uvijek ista kao u igri. Nigdje nema pravog QR koda.

## Pauza između rundi
Poslije svake runde (osim zadnje), na ekranu poretka voditelj ima dugme **☕ Pauza 5 min**.
- TV vrti promotivni video, a ispod je traka „PAUZA · nastavljamo za m:ss“ i šale koje klize (`PAUZA_SALE` u `kviz-zajednicko.js`).
- Telefoni pokazuju odbrojavanje iznad poretka.
- Panel: **+5 min** produžava, **Prekini pauzu** vraća TV na poredak; najava sljedeće runde sama završava pauzu.
- Kad odbrojavanje dođe do nule, TV piše „Vraćajte se za stolove — nastavljamo!“ i čeka voditelja.
- Trajanje: `PAUZA_MIN` u `kviz-zajednicko.js`. Upisuje se samo `stanje/pauzaDo` (pravila baze se ne mijenjaju).

## Upozorenje kad ekipa izađe iz aplikacije
Kad ekipa tokom pitanja (prije slanja odgovora) napusti stranicu, iskoči crvena poruka:
- u panelu: „⚠ Ekipa X je izašla iz aplikacije · runda · pitanje N“ (9 s), plus oznaka u tabeli odgovora (i kod Asocijacije i Sefa);
- na TV-u: „👀 Ekipa X je izašla iz aplikacije!“ (8 s).
Poruke iskaču samo za nove izlaske, ne pri osvježavanju stranice. Pomoćne funkcije: `iskoci` i `pratiIzlaske` u `kviz-zajednicko.js`.

## Bodovanje (od 22.12.2026, udvostručeno + bonus za brzinu)
- `MNOZILAC = 2` u `kviz-zajednicko.js`: u `pitanja-N.js` se i dalje piše stari broj (`bodovi: 2` za finale/vezu), sistem ga množi. Tačno 2, djelimično 1, finale 4. Zadnje pitanje Runde veza u solo kvizu nosi 4, a u pravom kvizu 1, jer se veza može pogoditi ranije.
- **Runda veza** (`jeVeza`: naziv sadrži „veza“): od 2. pitanja telefon nudi „Znamo vezu“, jedan pokušaj po pitanju. Pokušaj ide u `pokusaji/{r}-{q}/{ekipa}/veza`, panel ga provjeri (`sudiVezu`), upiše `presude`, `rijeseno/{r}-{zadnje}/{ekipa}/veza` i odmah ocjenu zadnjeg pitanja (`bodVeze`: 9, 8, 7 … 2). Vrijednost ide po stvarno prikazanim odgovorima (`ocjene/{r}-prikazano/p{q}`), pa skok ili povratak na rundu ne vraća bodove, a kad je veza otkrivena dugmeta više nema. U solo kvizu svega ovoga nema. Pogrešan pokušaj nosi −2 (`KAZNA_VEZE`), upisan kao `ocjene/{r}-{q}k/{ekipa}`; džoker ga ne duplira. Voditelj pogrešan pokušaj može priznati ručno, pa se briše ta kazna i sve poslije nje; ako ekipa ima raniji pogrešan pokušaj, i on se može priznati.
- **Bonus za brzinu na pitanjima iz oblasti** (`BONUS_PITANJA`): prva tri *potpuno* tačna odgovora po vremenu slanja (strogo, u milisekundama) dobijaju +1,5 / +1 / +0,5. Ne važi u Rundi veza i finalu (`rundaBezBonusa`; može i `bezBonusa: true` na rundi). Džoker ga ne duplira. Računa se uživo iz ocjena, pa ručna ispravka ✓/✗ odmah mijenja ko je dobio bonus (i na TV-u).
- Igre ×2: Moj broj 4 (najbliži 2), Spojnice 1 po paru, Sef 6/4/2, Asocijacija kolona 2 (1), konačno 4/3/2 + 2 po neriješenoj koloni; bonus u igrama +3/+2/+1, za kolonu +2/+1/+0,5.
- Panel prikazuje vrijeme u desetinkama i ⚡ mjesto; TV pokazuje ko je dobio bonus (vrijeme u stotinkama), telefon u desetinkama. Isto i za igre: Moj broj (najbrži tačni), Spojnice (najbrži sa svim parovima), Sef, Asocijacija (najbrži do konačnog). U igrama je bonus već u bodovima igre.
- `pravila-baze.json`: vrijeme koje šalje telefon (odgovori, pokušaji) mora biti između 15 s prije i 3 s poslije vremena servera — **objaviti u Firebase konzoli**.

## Popravke po pregledu koda (22.12.2026)
- Panel računa i upisuje poredak tek kad učita sve početne podatke (`POTREBNO`), pa TV ne bljesne nulama ni pogrešnim pobjednikom.
- Panel u pozadini preko kraja pitanja: zatvaranje čeka da otkucaj prvo produži vrijeme.
- „Ponovi pitanje“: početak svakog pokretanja se čuva u `pocetci/{kljuc}`; bonus za brzinu dobijaju samo odgovori poslije zadnjeg pokretanja.
- Igre: u `ocjene` ide samo osnovni broj bodova, a vrijeme za bonus (`{v}`) ili gotov bonus asocijacije (`{b}`) u `brzina/{kljuc}`. Bonus za Moj broj, Spojnice i Sef računa se uživo: ručna ispravka ocjene pomjera bonus drugima. Džoker nikad ne duplira bonus.
- `stanje.bonusi` (bonus svake ekipe za trenutno pitanje/igru) i `stanje.brzi` (prva tri) za TV i telefone.
- Kazne asocijacije se čitaju iz baze (`kazne/`) i poslije osvježavanja panela.
- Pravila baze: vrijeme odgovora/pokušaja/otvorenog polja mora biti poslije početka pitanja (−2 s) i najviše 3 s u budućnosti; novi čvorovi `brzina`, `pocetci`.
- Drugi pregled (PR #32): produženje radi i kad se panel zaključa odmah po pokretanju (`ucitanOd`, `prviOtkucaj`); poništena asocijacija (ocjena 0) nema bonus; upis `brzina` ne može spriječiti upis ocjena; poređenje stanja ne zavisi od redoslijeda ključeva.
- Poznato, nije za subotu: vrijeme za bonus šalje telefon (može se lažirati iz konzole unutar trajanja pitanja); „Ponovi“ ne skida stari bonus u asocijaciji.

## Isti sat na svim uređajima (28.12.2026)
- Panel, TV i telefoni računaju po vremenu servera (`napraviSat` u `kviz-zajednicko.js`, `db.sad()`). Firebase to vrijeme mjeri samo pri spajanju i ne odbija put kroz mrežu: ko se spojio dok je veza bila spora, ostane iza ostalih i pokazuje više vremena (npr. TV 13 s, telefon 6 s).
- `stanje/satServera` zato nosi vrijeme servera (`serverTimestamp`): uz svako pokrenuto pitanje i uz otkucaje panela, svake 4 s dok pitanje traje. TV i telefoni ga daju satu (`db.uskladi`) prije crtanja, pa je vrijeme isto od prve sekunde; panel se uskladi kad server potvrdi upis (`db.otkucaj`).
- `stanje/otkucaj` ostaje vrijeme po satu panela u trenutku otkucaja. Ne pretvarati ga u vrijeme servera: otkucaj koji čeka vezu bi dobio vrijeme kad se veza vratila, pa panel ne bi znao da je stajao i ne bi produžio pitanje.
- Svaki uzorak kasni za put kroz mrežu, pa važi onaj koji pokaže najkasnije vrijeme. Nazad se sat vraća samo ako više uzoraka zaredom kaže da je ispred (8 za najmanje 28 s i više od 5 s razlike, da loša veza ne vrati ispravan sat; poslije buđenja 3 za 6 s i više od 0,5 s).
- Između uzoraka broji `performance.now()`: promjena sata na telefonu usred kviza ne mijenja ništa. Poslije buđenja telefona vrijeme se nadoknadi po sistemskom satu.
- Ako se popravi sat panela koji je pokrenuo pitanje (`db.naPomak`), pomjeri se i `stanje/kraj`, da ekipama ostane puno vrijeme. `pocetak` i `pocetci` se pomjeraju samo odmah pri pokretanju, da već poslani odgovori ne izgube bonus za brzinu.
- Pravila baze se ne mijenjaju. Demo i solo rade na jednom uređaju, pa usklađivanje tamo ne postoji.

## Provjera veze (`veza.html`)
https://kelt-pub.vercel.app/kviz/veza.html — otvori na telefonu za stolom ili na TV-u. Mjeri spajanje na bazu i kašnjenje (čitanje `kvizAktivna/kelt`), prekide i promet; daje 🟢/🟡/🔴. Dugme „kao 20 ekipa“ otvara 20 veza prema bazi i ~90 KB/s prometa (2× najteži dio kviza, pivo). Ništa ne upisuje u bazu.

## Runda „Plus ili minus“ (ponuđeni odgovori)
- Obično pitanje (bez `tip`) s poljem `ponudjeni` (3 ili 4 odgovora); `o` mora biti jedan od ponuđenih.
- Telefon: velika dugmad A–D, tap šalje odmah (bez mijenjanja). Ispod je „Preskoči“: kao odgovor se upiše `PRESKOCENO` (0 bodova), pa ekipa ulazi u brojač i TV može javiti da su svi odgovorili; poslije rješenja `stanje/preskocilo` kaže koliko ih je. TV: ponuđeni odgovori u mreži 2×2; poslije rješenja tačan zeleno i uz svaki koliko ga je ekipa izabralo.
- Bodovi: tačno +2, netačno −2, bez odgovora 0. Bonus za brzinu (+1,5/+1/+0,5) kao na pitanjima iz oblasti. Džoker duplira i plus i minus (netačno sa džokerom = −4).
- Panel: ručna ispravka ✓ / 0 / ✗ −2. Tačan odgovor ne ide u `stanje` dok voditelj ne prikaže rješenje.

## Loš internet (čuvar učitavanja)
- Ako se Firebase, zajednički fajl ili fajl kviza ne skine, stranica pokaže „📶 Slab internet — povezujem se ponovo…“, provjerava svake 3 s baš taj fajl (ne stranicu) i sama se osvježi kad proradi (`window.kvizCuvar`). Ako ni 4 osvježavanja ne pomognu, provjerava svakih 15 s — nema vrtnje u krug.
- `setovi.js`: 404 = tog kviza nema; prekid veze nije isto — 4 pokušaja, pa `mreza: true`. Import koji padne iako se fajl čita proba se još jednom s novom adresom (pregledač pamti prekid). Panel ne radi dok se svi kvizovi ne skinu.
- Panel nikad ne ocjenjuje igru po kvizu koji nije njen (`nepoznatSet`): sam pokušava skinuti taj kviz svakih 5 s i osvježi se čim uspije. „Završi tu igru“ arhivira poredak iz baze.
- Vrijeme pitanja se produži za onoliko koliko je panel stajao (pozadina, zatvoren, bez interneta duže od 12 s); obično osvježavanje ga ne mijenja. Mjeri se po `stanje/otkucaj` iz baze.
- Ručni bodovi (✓ ½ ✗, odnosno − / +) mogu se dati i ekipi koja nije poslala odgovor; bez bonusa za brzinu.
- Asocijacija: telefon ne šalje novi pokušaj dok prethodni nema presudu.
