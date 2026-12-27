// =====================================================================
// Kelt Pub kviz — pitanja i odgovori (učitava ih SAMO voditelj i TV ekran)
// p        = pitanje
// o        = odgovor koji se prikazuje
// prihvati = varijante koje se automatski priznaju (velika slova, kvačice
//            i sitne greške u kucanju se ne gledaju)
// pola     = varijante za pola boda
// dijelovi = odgovor iz više dijelova (sve = 1 bod, jedan manje = pola)
// raspon   = broj koji se priznaje ako je između dvije vrijednosti
// bodovi   = koliko nosi (podrazumijevano 1)
// Runda s bezDzokera: true ne može se igrati s džokerom.
// Redoslijed: dvije oblasti → Igre 1 → oblast → pivo → dvije oblasti → Igre 2 → runda veza → finale.
// Igre (tip):
//   mojbroj     cilj, brojevi (6), rjesenje (prikaz), bodovi za tačan broj; najbliži dobija pola ako niko ne pogodi
// U svim igrama prvi, drugi i treći po brzini (među tačnim) dobijaju +2 / +1 / +0,5 (kolona asocijacije +1 / +0,5 / +0,25)
//   spojnice    naslov, parovi [lijevo, desno], bodPoParu
//   asocijacija kolone (4 × {polja: 4, rjesenje, prihvati}), konacno, prihvatiKonacno
//               svaka ekipa otvara svoja polja; pogrešan odgovor = tabla zaključana 5 s
//               kolona 1 (0,5 ako su otvorena 3–4 polja), prvi +1; konačno 2 / 1,5 / 1 po broju otvorenih polja, prvi +2, drugi +1, treći +0,5
//   sef         sifra = 4 indeksa simbola (0 smajli, 1 tref, 2 pik, 3 srce, 4 karo, 5 zvijezda), mogu se ponavljati; 6 pokušaja
//               1–3 pokušaja 3 boda, 4–5 → 2, 6. → 1; prvi koji otključa +2, drugi +1, treći +0,5
// trajanje = sekundi za tu igru (inače važi podešavanje voditelja)
// =====================================================================

export const RUNDE = [
  {
    naziv: 'Opšte znanje',
    pitanja: [
      { p: 'Koji je jedini metal koji je tečan na sobnoj temperaturi?', o: 'Živa', prihvati: ['živa', 'mercury', 'hg'] },
      { p: 'Koliko srca ima hobotnica?', o: '3', prihvati: ['3', 'tri'] },
      { p: 'Koji je glavni grad Kazahstana?', o: 'Astana', prihvati: ['astana', 'nur sultan', 'nursultan'] },
      { p: 'Koji gas čini najveći dio Zemljine atmosfere?', o: 'Azot (oko 78%)', prihvati: ['azot', 'dušik', 'nitrogen', 'n2'] },
      { p: 'Ko je napisao roman „Sto godina samoće“?', o: 'Gabrijel Garsija Markes', prihvati: ['markes', 'marquez', 'gabo', 'garsija markes', 'gabrijel garsija markes', 'gabriel garcia marquez', 'garcia marquez'] },
      { p: 'Koja je jedina kost u ljudskom tijelu koja nije zglobno spojena ni sa jednom drugom kosti?', o: 'Podjezična (hioidna) kost', prihvati: ['podjezična', 'podjezicna kost', 'hioidna', 'hioid', 'hyoid', 'jezična kost'] },
      { p: 'Koja planeta Sunčevog sistema ima najkraći dan?', o: 'Jupiter (oko 10 sati)', prihvati: ['jupiter'] },
      { p: 'Koliko je godina zapravo trajao Stogodišnji rat?', o: '116 (1337–1453)', prihvati: ['116'] },
      { p: 'Koji je glavni grad Mongolije?', o: 'Ulan Bator', prihvati: ['ulan bator', 'ulanbator', 'ulaanbaatar', 'ulan batar'] },
      { p: 'Koja država ima najviše vremenskih zona, računajući prekomorske teritorije?', o: 'Francuska (12)', prihvati: ['francuska', 'france'] }
    ]
  },
  {
    naziv: 'BiH i region',
    pitanja: [
      { p: 'U kojoj bici je 1943. poginuo Sava Kovačević?', o: 'Bitka na Sutjesci', prihvati: ['sutjeska', 'sutjesci', 'na sutjesci', 'peta ofanziva', 'operacija švarc'] },
      { p: 'Kako se zove vodopad od oko 75 m u prašumi Perućici?', o: 'Skakavac', prihvati: ['skakavac'] },
      { p: 'Kanjon koje rijeke se smatra najdubljim u Evropi?', o: 'Tara', prihvati: ['tara', 'tare'] },
      { p: 'Kako se zove akumulaciono jezero na rijeci Pivi?', o: 'Pivsko jezero', prihvati: ['pivsko', 'pivsko jezero'] },
      { p: 'Koja je najduža rijeka koja cijelim tokom teče kroz BiH?', o: 'Bosna (oko 280 km)', prihvati: ['bosna'] },
      { p: 'Kako se zove graditelj Starog mosta u Mostaru (1566)?', o: 'Mimar Hajrudin', prihvati: ['hajrudin', 'hajrudin mimar', 'mimar hajrudin', 'hajredin'] },
      { p: 'Povelja Kulina bana iz 1189. je trgovinski ugovor s kojim gradom?', o: 'Dubrovnik', prihvati: ['dubrovnik', 'dubrovčani', 'ragusa'] },
      { p: 'Koji dobitnik Nobelove nagrade za hemiju je rođen u Sarajevu?', o: 'Vladimir Prelog', prihvati: ['prelog'] },
      { p: 'Koja rijeka čini veći dio sjeverne granice BiH i Hrvatske?', o: 'Sava', prihvati: ['sava'] },
      { p: 'Kako se zove jedini primorski grad u BiH?', o: 'Neum', prihvati: ['neum'] }
    ]
  },
  {
    naziv: "Igre 1",
    opis: "Prvi set igara iz Slagalice: Moj broj, Spojnice, Sef i Asocijacija — igraju se na telefonu, bodovi se računaju sami.",
    pitanja: [
      {"tip": "mojbroj", "cilj": 683, "brojevi": [6, 5, 2, 6, 15, 25], "rjesenje": "(6 + 2) + 5 × (6 × 25 − 15)", "bodovi": 2, "trajanje": 90},
      {"tip": "spojnice", "naslov": "Spoji pivo i zemlju porijekla", "bodPoParu": 0.5, "trajanje": 60, "parovi": [["Guinness", "Irska"], ["Heineken", "Holandija"], ["Pilsner Urquell", "Češka"], ["Stella Artois", "Belgija"], ["Peroni", "Italija"], ["Corona", "Meksiko"], ["Tuborg", "Danska"], ["Asahi", "Japan"]]},
      {"tip": "sef", "sifra": [2, 0, 5, 0], "trajanje": 90},
      {"tip": "asocijacija", "trajanje": 150, "kolone": [{"polja": ["Bred Pit", "Nebo", "Loto", "Svjetska čuda"], "rjesenje": "Sedam", "prihvati": ["sedam", "7"]}, {"polja": ["Ljudi", "Dusi", "Poručnik", "Gospodar"], "rjesenje": "Zli", "prihvati": ["zli", "zlo", "zao", "zla"]}, {"polja": ["Berić", "Dakić", "Mišković", "Sneki"], "rjesenje": "Snježana", "prihvati": ["snježana", "snjezana", "snežana", "snjeguljica"]}, {"polja": ["Mrav", "Princ", "Radojica", "Oglasi"], "rjesenje": "Mali", "prihvati": ["mali", "mala", "malo"]}], "konacno": "Patuljak", "prihvatiKonacno": ["patuljak", "patuljci", "patuljaka", "sedam patuljaka"]}
    ]
  },
  {
    naziv: 'Sport',
    pitanja: [
      { p: 'Koja država je osvojila prvo Svjetsko prvenstvo u fudbalu 1930?', o: 'Urugvaj', prihvati: ['urugvaj', 'uruguay'] },
      { p: 'Koja je jedina reprezentacija koja je igrala na svim svjetskim prvenstvima u fudbalu?', o: 'Brazil', prihvati: ['brazil'] },
      { p: 'Na kojoj visini je košarkaški obruč?', o: '3,05 m', prihvati: ['3,05', '3.05', '305', '10 stopa'] },
      { p: 'Koliki je maksimalni brejk u snukeru?', o: '147', prihvati: ['147'] },
      { p: 'U kom sportu se osvaja Stenli kup?', o: 'Hokej na ledu', prihvati: ['hokej', 'hokej na ledu', 'hockey', 'nhl'] },
      { p: 'Koliko traje runda u profesionalnom boksu?', o: '3 minute', prihvati: ['3', 'tri', 'tri minute'] },
      { p: 'Koji grad je domaćin Ljetnih olimpijskih igara 2028?', o: 'Los Anđeles', prihvati: ['los anđeles', 'los angeles', 'la'] },
      { p: 'Koji klub ima najviše titula Kupa šampiona / Lige šampiona?', o: 'Real Madrid', prihvati: ['real madrid', 'real'] },
      { p: 'Koliko poena donosi „safety“ u američkom fudbalu?', o: '2', prihvati: ['2', 'dva'] },
      { p: 'Koji tradicionalni irski sport se igra drvenom palicom (hurley) i malom loptom?', o: 'Hurling', prihvati: ['hurling', 'harling'] }
    ]
  },
  {
    naziv: 'Plus ili minus',
    opis: 'Ponuđena su 4 odgovora — tapnite jedan. Tačno +2, netačno −2, bez odgovora 0. Džoker duplira i plus i minus.',
    pitanja: [
      { p: 'Koja planeta je najbliža Suncu?', ponudjeni: ['Venera', 'Merkur', 'Mars', 'Zemlja'], o: 'Merkur', objasnjenje: 'Ipak, najtoplija je Venera, zbog guste atmosfere.' },
      { p: 'Koji okean je najveći?', ponudjeni: ['Atlantski', 'Indijski', 'Tihi', 'Sjeverni ledeni'], o: 'Tihi', objasnjenje: 'Pokriva skoro trećinu Zemlje, više nego sva kopna zajedno.' },
      { p: 'Koliko zvjezdica ima zastava Evropske unije?', ponudjeni: ['10', '12', '15', '27'], o: '12', objasnjenje: 'Broj zvjezdica nema veze s brojem država članica.' },
      { p: 'Koliko tipki ima standardni klavir?', ponudjeni: ['76', '80', '88', '96'], o: '88', objasnjenje: 'Od toga su 52 bijele i 36 crnih.' },
      { p: 'Koji sisar jedini zaista leti?', ponudjeni: ['Leteća vjeverica', 'Slijepi miš', 'Leteći lemur', 'Leteći oposum'], o: 'Slijepi miš', objasnjenje: 'Ostali samo jedre s drveta na drvo.' }
    ]
  },
  {
    naziv: 'Natoči pivo za ekipu',
    opis: 'Pauza za šank: svaka ekipa jednom toči pivo na telefonu — pivo do zlatne linije, pjena do ruba. Najbolje natočeno pivo dobija turu na račun kuće! Bez bodova u kvizu.',
    bezDzokera: true,
    pitanja: [{ tip: 'pivo', trajanje: 75 }]
  },
  {
    naziv: 'Muzika i film',
    pitanja: [
      { p: 'Koji je prvi film na neengleskom jeziku koji je osvojio Oskara za najbolji film?', o: 'Parazit', prihvati: ['parazit', 'parasite', 'paraziti'] },
      { p: 'Kako se pravim imenom zove Lepa Brena?', o: 'Fahreta Jahić', prihvati: ['fahreta jahić', 'jahić', 'fahreta živojinović', 'živojinović'], pola: ['fahreta'] },
      { p: 'Za koji film je Emir Kusturica 1995. dobio Zlatnu palmu?', o: 'Underground (Bila jednom jedna zemlja)', prihvati: ['underground', 'andergraund', 'bila jednom jedna zemlja'] },
      { p: 'Koje je pravo ime Fredija Merkjurija?', o: 'Farokh Bulsara', prihvati: ['bulsara', 'farokh bulsara', 'farrokh bulsara'] },
      { p: 'Ko je komponovao „Četiri godišnja doba“?', o: 'Antonio Vivaldi', prihvati: ['vivaldi'] },
      { p: 'Koji dio trilogije „Gospodar prstenova“ je osvojio Oskara za najbolji film?', o: 'Povratak kralja', prihvati: ['povratak kralja', 'return of the king', 'treći', 'treći dio'] },
      { p: 'Ko je u filmu „Kum“ (1972) igrao Vita Korleonea?', o: 'Marlon Brando', prihvati: ['brando', 'marlon brando'] },
      { p: 'Iz kog grada je bend Joy Division?', o: 'Mančester', prihvati: ['mančester', 'manchester', 'mencester', 'salford'] },
      { p: 'Ko je bio frontmen irskog benda The Pogues?', o: 'Šejn Makgauen', prihvati: ['makgauen', 'macgowan', 'mcgowan', 'shane macgowan', 'šejn'] },
      { p: 'Bodhrán je tradicionalni irski instrument. Koja je to vrsta instrumenta?', o: 'Okvirni bubanj', prihvati: ['bubanj', 'okvirni bubanj', 'drum', 'udaraljke', 'tamburin', 'def', 'daire'] }
    ]
  },
  {
    naziv: 'Hrana, piće i pub',
    pitanja: [
      { p: 'Koji je najskuplji začin na svijetu po težini?', o: 'Šafran', prihvati: ['šafran', 'saffron'] },
      { p: 'Koja država je najveći proizvođač kafe na svijetu?', o: 'Brazil', prihvati: ['brazil'] },
      { p: 'Koja žitarica mora činiti najmanje 51% burbona?', o: 'Kukuruz', prihvati: ['kukuruz', 'corn', 'maize'] },
      { p: 'Od koje biljke se pravi tekila?', o: 'Plava agava', prihvati: ['agava', 'plava agava', 'agave'] },
      { p: 'Riječ „viski“ dolazi iz galskog jezika. Šta znači izvorni izraz?', o: 'Voda života', prihvati: ['voda života', 'water of life', 'uisce beatha', 'usquebaugh'] },
      { p: 'Bavarski zakon o čistoći piva iz 1516. dozvoljavao je samo tri sastojka. Koja?', o: 'Voda, ječam (slad) i hmelj', dijelovi: [['voda'], ['ječam', 'slad', 'jecam'], ['hmelj']] },
      { p: 'Od kojeg voća se pravi francuski kalvados?', o: 'Od jabuke', prihvati: ['jabuka', 'jabuke', 'jabuka'] },
      { p: 'Od čijeg mlijeka se pravi pravi rokfor?', o: 'Ovčijeg', prihvati: ['ovčije', 'ovčijeg', 'ovca', 'ovce', 'ovčje', 'ovčiji'] },
      { p: 'Koji koktel se pravi od Guinnessa i šampanjca?', o: 'Black Velvet', prihvati: ['black velvet', 'blek velvet', 'crni somot', 'crni baršun'] },
      { p: 'Koliko mililitara ima britanska pinta?', o: '568 ml', raspon: [560, 570] }
    ]
  },
  {
    naziv: "Igre 2",
    opis: "Drugi set igara iz Slagalice: Moj broj, Spojnice, Asocijacija i Sef — igraju se na telefonu, bodovi se računaju sami.",
    pitanja: [
      {"tip": "mojbroj", "cilj": 855, "brojevi": [2, 1, 5, 4, 10, 50], "rjesenje": "(5 + 10) × (2 + 1 + 4 + 50)", "bodovi": 2, "trajanje": 90},
      {"tip": "spojnice", "naslov": "Spoji pisca i djelo", "bodPoParu": 0.5, "trajanje": 60, "parovi": [["Ivo Andrić", "Na Drini ćuprija"], ["Meša Selimović", "Derviš i smrt"], ["Branko Ćopić", "Orlovi rano lete"], ["Petar Kočić", "Jazavac pred sudom"], ["Aleksa Šantić", "Emina"], ["Džejms Džojs", "Uliks"], ["Oskar Vajld", "Slika Dorijana Greja"], ["Ernest Hemingvej", "Starac i more"]]},
      {"tip": "asocijacija", "trajanje": 150, "kolone": [{"polja": ["Škola", "Radna", "List", "Linije"], "rjesenje": "Sveska", "prihvati": ["sveska", "teka", "sveske"]}, {"polja": ["Manastir", "Vino", "Boja", "Snijeg"], "rjesenje": "Bijelo", "prihvati": ["bijelo", "bijela", "bijeli", "belo", "bela", "beli"]}, {"polja": ["Peking", "Chery", "Azija", "Jao Ming"], "rjesenje": "Kina", "prihvati": ["kina", "kinez", "kineski"]}, {"polja": ["Bajka", "Motorni", "Vatra", "Pećina"], "rjesenje": "Zmaj", "prihvati": ["zmaj", "zmajevi"]}], "konacno": "Papir", "prihvatiKonacno": ["papir", "papira", "papirni"]},
      {"tip": "sef", "sifra": [4, 1, 1, 3], "trajanje": 90}
    ]
  },
  {
    naziv: 'Runda veza',
    opis: 'Svih devet odgovora ima nešto zajedničko. Zadnje pitanje — šta ih povezuje — nosi 4 boda.',
    pitanja: [
      { p: 'Koje more razdvaja Afriku i Arapsko poluostrvo?', o: 'Crveno more', prihvati: ['crveno', 'crveno more', 'red sea'] },
      { p: 'Na kojoj planini kod Foče se nalaze Orlovačko jezero i Donje Bare?', o: 'Zelengora', prihvati: ['zelengora'] },
      { p: 'Koji sarajevski rok bend je osnovao Goran Bregović 1974?', o: 'Bijelo dugme', prihvati: ['bijelo dugme', 'belo dugme', 'dugme'] },
      { p: 'Koja država ima glavni grad Podgoricu?', o: 'Crna Gora', prihvati: ['crna gora', 'montenegro'] },
      { p: 'Koja rijeka izvire iz jezera Tana u Etiopiji?', o: 'Plavi Nil', prihvati: ['plavi nil', 'blue nile'], pola: ['nil'] },
      { p: 'Kako se zove pjesma Beatlesa o podmornici?', o: 'Yellow Submarine (Žuta podmornica)', prihvati: ['yellow submarine', 'žuta podmornica', 'jelou submarin'] },
      { p: 'Kako se zove mirna revolucija u Ukrajini 2004?', o: 'Narandžasta revolucija', prihvati: ['narandžasta', 'narančasta', 'narandzasta revolucija', 'orange revolution'] },
      { p: 'Kako se zove crtani lik, otmjeni ružičasti mačak uz muziku Henrija Mančinija?', o: 'Pink Panter', prihvati: ['pink panter', 'pink panther', 'ružičasti panter'] },
      { p: 'Kako se zove glavna nagrada filmskog festivala u Kanu?', o: 'Zlatna palma', prihvati: ['zlatna palma', 'palme d or', 'palme dor'] },
      { p: 'Šta povezuje svih devet odgovora?', o: 'Boje', prihvati: ['boje', 'boja', 'colors', 'colours', 'boje u nazivu'], bodovi: 2 }
    ]
  },
  {
    naziv: 'Finale',
    opis: 'Svako pitanje nosi 4 boda. Džoker ne važi.',
    bezDzokera: true,
    pitanja: [
      { p: 'Koliko elemenata ima periodni sistem?', o: '118', prihvati: ['118'], bodovi: 2 },
      { p: 'Koji je glavni grad Butana?', o: 'Timpu', prihvati: ['timpu', 'thimphu', 'thimpu', 'timphu'], bodovi: 2 },
      { p: 'Koji irski pisac je napisao roman „Drakula“?', o: 'Brem Stoker', prihvati: ['stoker', 'brem stoker', 'bram stoker'], bodovi: 2 },
      { p: 'Koji naučnik je slučajno otkrio penicilin, kad je prije godišnjeg odmora ostavio neopranu posudu s bakterijama?', o: 'Aleksandar Fleming', prihvati: ['fleming'], bodovi: 2 },
      { p: 'Kako se zove najdublja tačka Marijanskog rova?', o: 'Čelendžerov ponor (Challenger Deep)', prihvati: ['čelendžer', 'čelendžerov ponor', 'challenger', 'challenger deep'], bodovi: 2 }
    ]
  }
];
