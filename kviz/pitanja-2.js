// =====================================================================
// Kelt Pub kviz — SET 2 (pitanja i igre)
// Isti format kao pitanja.js — opis polja je tamo.
// =====================================================================

export const RUNDE = [
  {
    naziv: 'Opšte znanje',
    pitanja: [
      {"p": "Koji je jedini nemetal koji je tečan na sobnoj temperaturi?", "o": "Brom", "prihvati": ["brom", "bromine"]},
      {"p": "Koliko srca ima hobotnica?", "o": "3", "prihvati": ["3", "tri"]},
      {"p": "Koji je glavni grad Kazahstana?", "o": "Astana", "prihvati": ["astana", "nur-sultan", "nursultan", "nur sultan"]},
      {"p": "Koja planeta Sunčevog sistema ima najviše poznatih mjeseci?", "o": "Saturn", "prihvati": ["saturn"]},
      {"p": "Kako se zove najdublje mjesto u okeanima?", "o": "Marijanska brazda (Čelendžerov ponor)", "prihvati": ["marijanska brazda", "marijanski rov", "marijanska", "čelendžerov ponor", "challenger deep", "marijanska jama"]},
      {"p": "Koji pisac je stvorio Šerloka Holmsa?", "o": "Artur Konan Dojl", "prihvati": ["konan dojl", "conan doyle", "artur konan dojl", "dojl", "doyle"]},
      {"p": "Koja afrička država ima najviše stanovnika?", "o": "Nigerija", "prihvati": ["nigerija", "nigeria"]},
      {"p": "Koliko stepeni iznosi zbir unutrašnjih uglova petougla?", "o": "540°", "prihvati": ["540"]},
      {"p": "Koji hemijski element ima simbol K?", "o": "Kalijum", "prihvati": ["kalijum", "kalij", "potassium"], "ne": ["kalcijum", "kalcij"]},
      {"p": "Koja je najmanja država Južne Amerike po površini?", "o": "Surinam", "prihvati": ["surinam", "suriname"]}
    ]
  },
  {
    naziv: 'BiH i region',
    pitanja: [
      {"p": "Ispod koje planine se nalazi Vrelo Bosne?", "o": "Igman", "prihvati": ["igman"]},
      {"p": "Ko je napisao roman „Derviš i smrt“?", "o": "Meša Selimović", "prihvati": ["selimović", "meša selimović", "mesa selimovic", "selimovic"]},
      {"p": "U blizini kog grada je rođen Ivo Andrić?", "o": "Travnik (Dolac)", "prihvati": ["travnik", "dolac"]},
      {"p": "Kako se zove prašuma u Nacionalnom parku Sutjeska?", "o": "Perućica", "prihvati": ["perućica", "perucica"]},
      {"p": "Koji crnogorski grad je bio prijestonica Knjaževine Crne Gore i kralja Nikole?", "o": "Cetinje", "prihvati": ["cetinje"]},
      {"p": "Kako se zvao graditelj Starog mosta u Mostaru?", "o": "Mimar Hajrudin", "prihvati": ["hajrudin", "mimar hajrudin", "hajrudin mimar"]},
      {"p": "Koja je najduža rijeka koja cijelim tokom teče kroz BiH?", "o": "Bosna", "prihvati": ["bosna"]},
      {"p": "Koji klub iz BiH je 1985. igrao polufinale Kupa UEFA?", "o": "Željezničar", "prihvati": ["željezničar", "zeljeznicar", "željo", "zeljo", "fk željezničar"]},
      {"p": "Na kojoj planini se nalazi Bobotov kuk?", "o": "Durmitor", "prihvati": ["durmitor"]},
      {"p": "Na kojoj planini iznad Sarajeva je olimpijska bob staza iz 1984?", "o": "Trebević", "prihvati": ["trebević", "trebevic"]}
    ]
  },
  {
    naziv: "Igre 1",
    opis: "Prvi set igara iz Slagalice: Moj broj, Spojnice, Sef i Asocijacija — igraju se na telefonu, bodovi se računaju sami.",
    pitanja: [
      {"tip": "mojbroj", "cilj": 834, "brojevi": [4, 4, 9, 1, 20, 50], "rjesenje": "50 + 4 × (20 × (9 + 1) − 4)", "bodovi": 2, "trajanje": 90},
      {"tip": "spojnice", "naslov": "Spoji hemijski element i simbol", "bodPoParu": 0.5, "trajanje": 60, "parovi": [["Zlato", "Au"], ["Srebro", "Ag"], ["Olovo", "Pb"], ["Kalaj", "Sn"], ["Živa", "Hg"], ["Volfram", "W"], ["Gvožđe", "Fe"], ["Antimon", "Sb"]]},
      {"tip": "sef", "sifra": [1, 3, 0, 4], "trajanje": 90},
      {"tip": "asocijacija", "trajanje": 150, "kolone": [{"polja": ["Postolje", "Lenta", "Odlikovanje", "Olimpijada"], "rjesenje": "Medalja", "prihvati": ["medalja", "medalje"]}, {"polja": ["Subota", "Temperatura", "Kalifornija", "Drhtavica"], "rjesenje": "Groznica", "prihvati": ["groznica", "zlatna groznica"]}, {"polja": ["Frigija", "Dionis", "Uši", "Dodir"], "rjesenje": "Midas", "prihvati": ["midas", "kralj midas"]}, {"polja": ["Pedeset", "Kum", "Šator", "Muzika"], "rjesenje": "Svadba", "prihvati": ["svadba", "pir", "vjenčanje", "venčanje", "zlatna svadba"]}], "konacno": "Zlato", "prihvatiKonacno": ["zlato", "zlatno", "zlatna", "zlatan"]}
    ]
  },
  {
    naziv: 'Sport',
    pitanja: [
      {"p": "Koja država je osvojila prvo Svjetsko prvenstvo u fudbalu 1930?", "o": "Urugvaj", "prihvati": ["urugvaj", "uruguay"]},
      {"p": "Kako se zove trofej za prvaka NHL lige?", "o": "Stenli kup", "prihvati": ["stenli kup", "stanley cup", "stenli"]},
      {"p": "Koliko kilometara je dug maraton?", "o": "42,195 km", "prihvati": ["42,195", "42.195", "42195", "42"]},
      {"p": "U kom gradu su održane prve moderne Olimpijske igre 1896?", "o": "Atina", "prihvati": ["atina", "athens", "atena"]},
      {"p": "Koji klub je 1991. osvojio Kup evropskih šampiona u Bariju?", "o": "Crvena zvezda", "prihvati": ["crvena zvezda", "zvezda", "crvena zvijezda"]},
      {"p": "Koja je jedina šahovska figura koja može preskakati druge figure?", "o": "Skakač (konj)", "prihvati": ["skakač", "skakac", "konj"]},
      {"p": "Ko je najbolji strijelac u istoriji fudbalske reprezentacije BiH?", "o": "Edin Džeko", "prihvati": ["džeko", "dzeko", "edin džeko"]},
      {"p": "Koliko poena donosi touchdown u američkom fudbalu?", "o": "6", "prihvati": ["6", "šest"]},
      {"p": "Kako se u odbojci zove igrač u dresu druge boje koji igra samo u odbrani?", "o": "Libero", "prihvati": ["libero"]},
      {"p": "U kom sportu je Mikaela Šifrin rekorderka po broju pobjeda u Svjetskom kupu?", "o": "Alpsko skijanje", "prihvati": ["skijanje", "alpsko skijanje", "ski"]}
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
      {"p": "Koji je bio prvi film na stranom jeziku koji je osvojio Oskara za najbolji film?", "o": "Parazit (2019)", "prihvati": ["parazit", "parasite", "gisaengchung"]},
      {"p": "Kako se zvao Fredi Merkjuri po rođenju?", "o": "Farukh Bulsara", "prihvati": ["bulsara", "farukh bulsara", "farrokh bulsara", "farokh bulsara"]},
      {"p": "Koji film Danisa Tanovića je 2002. osvojio Oskara?", "o": "Ničija zemlja", "prihvati": ["ničija zemlja", "nicija zemlja", "no man's land"]},
      {"p": "Koji kompozitor je skoro potpuno gluv napisao Devetu simfoniju?", "o": "Betoven", "prihvati": ["betoven", "beethoven"]},
      {"p": "Kako se zove grad u kom živi Betmen?", "o": "Gotam", "prihvati": ["gotam", "gotham"]},
      {"p": "Ko je režirao film „Psiho“ iz 1960?", "o": "Alfred Hičkok", "prihvati": ["hičkok", "hickok", "hitchcock", "alfred hičkok"]},
      {"p": "Kako se zove brod kojim love ajkulu u filmu „Ralje“?", "o": "Orka", "prihvati": ["orka", "orca"]},
      {"p": "Koja pjesma Bitlsa se smatra najobrađivanijom pjesmom svih vremena?", "o": "Yesterday", "prihvati": ["yesterday", "jesterdej"]},
      {"p": "Kako se zove lik koga Marlon Brando igra u „Kumu“?", "o": "Vito Korleone", "prihvati": ["vito korleone", "korleone", "corleone", "vito corleone", "don vito"]},
      {"p": "Ko je pjevač i frontmen grupe Riblja čorba?", "o": "Bora Đorđević", "prihvati": ["bora đorđević", "bora djordjevic", "bora čorba", "bora", "đorđević"]}
    ]
  },
  {
    naziv: 'Hrana, piće i pub',
    pitanja: [
      {"p": "Koji začin je najskuplji na svijetu po kilogramu?", "o": "Šafran", "prihvati": ["šafran", "safran", "saffron"]},
      {"p": "Iz koje države potiče Jägermeister?", "o": "Njemačka", "prihvati": ["njemačka", "nemačka", "njemacka", "germany"]},
      {"p": "Od koje biljke se pravi tekila?", "o": "Plava agava", "prihvati": ["agava", "plava agava", "agave"]},
      {"p": "Na koliko godina je Artur Ginis 1759. zakupio pivaru u Dablinu?", "o": "9000", "prihvati": ["9000", "9 000", "devet hiljada"]},
      {"p": "Od kog voća se pravi francuska rakija kalvados?", "o": "Jabuka", "prihvati": ["jabuka", "jabuke", "jabuka i kruška"]},
      {"p": "Šta doslovno znači italijanski izraz „al dente“?", "o": "Na zub", "prihvati": ["na zub", "za zub", "zub"]},
      {"p": "Koja žitarica čini najmanje 51% burbona?", "o": "Kukuruz", "prihvati": ["kukuruz", "corn"]},
      {"p": "Koji koktel se pravi od tekile, likera od narandže i soka limete?", "o": "Margarita", "prihvati": ["margarita", "margarida"]},
      {"p": "Iz koje zemlje potiče sir gauda?", "o": "Holandija", "prihvati": ["holandija", "nizozemska", "netherlands"]},
      {"p": "U kom gradu je pivara u kojoj se pravi pivo Jelen?", "o": "Apatin", "prihvati": ["apatin"]}
    ]
  },
  {
    naziv: "Igre 2",
    opis: "Drugi set igara iz Slagalice: Moj broj, Spojnice, Asocijacija i Sef — igraju se na telefonu, bodovi se računaju sami.",
    pitanja: [
      {"tip": "mojbroj", "cilj": 196, "brojevi": [2, 9, 2, 7, 10, 25], "rjesenje": "(2 × 7) × (25 − (2 + 9))", "bodovi": 2, "trajanje": 90},
      {"tip": "spojnice", "naslov": "Spoji sliku i slikara", "bodPoParu": 0.5, "trajanje": 60, "parovi": [["Krik", "Munk"], ["Postojanost pamćenja", "Dali"], ["Gernika", "Pikaso"], ["Rođenje Venere", "Botičeli"], ["Noćna straža", "Rembrant"], ["Djevojka s bisernom minđušom", "Vermer"], ["Poljubac", "Klimt"], ["Lokvanji", "Mone"]]},
      {"tip": "asocijacija", "trajanje": 150, "kolone": [{"polja": ["Strune", "Gudalo", "Paganini", "Vrat"], "rjesenje": "Violina", "prihvati": ["violina", "violinski", "violine"]}, {"polja": ["Revolucija", "Poljubac", "Krompirići", "Legija"], "rjesenje": "Francuska", "prihvati": ["francuska", "francuski", "francuz"]}, {"polja": ["Zidine", "Kapija", "Trg", "Opština"], "rjesenje": "Grad", "prihvati": ["grad", "gradski"]}, {"polja": ["Rame", "Prelom", "Skelet", "Pas"], "rjesenje": "Kost", "prihvati": ["kost", "kosti", "ključna kost"]}], "konacno": "Ključ", "prihvatiKonacno": ["ključ", "kljuc", "ključevi"]},
      {"tip": "sef", "sifra": [5, 5, 2, 1], "trajanje": 90}
    ]
  },
  {
    naziv: 'Runda veza',
    opis: 'Svih devet odgovora ima nešto zajedničko. Zadnje pitanje — šta ih povezuje — nosi 4 boda.',
    pitanja: [
      { p: 'Kakav nadimak je imao engleski kralj Ričard I?', o: 'Lavlje Srce', prihvati: ['lavlje srce', 'lavljeg srca', 'lionheart'] },
      { p: 'Kako se zove film Mela Gibsona iz 1995. o Vilijamu Volasu?', o: 'Hrabro srce', prihvati: ['hrabro srce', 'braveheart'] },
      { p: 'Kako se zove glavna nagrada Sarajevo Film Festivala?', o: 'Srce Sarajeva', prihvati: ['srce sarajeva', 'heart of sarajevo'] },
      { p: 'Koji organ pumpa krv kroz tijelo?', o: 'Srce', prihvati: ['srce'] },
      { p: 'Kako se zove pjesma Selin Dion iz filma „Titanik“?', o: 'My Heart Will Go On', prihvati: ['my heart will go on', 'maj hart vil go on'] },
      { p: 'Kako se zove bazilika na vrhu Monmartra u Parizu?', o: 'Sacré-Cœur (Sveto srce)', prihvati: ['sacre coeur', 'sakre ker', 'sveto srce', 'sacre-coeur', 'srce isusovo'] },
      { p: 'Kako se zove kratka priča Edgara Alana Poa o ubici kog izda kucanje ispod poda?', o: 'Izdajničko srce (The Tell-Tale Heart)', prihvati: ['izdajničko srce', 'izdajnicko srce', 'tell tale heart', 'the tell-tale heart', 'srce izdajica'] },
      { p: 'Kako se zove roman Džozefa Konrada o putovanju uz rijeku Kongo?', o: 'Srce tame', prihvati: ['srce tame', 'heart of darkness'] },
      { p: 'Kako se zove karta crvene boje sa znakom ♥?', o: 'Herc (srce)', prihvati: ['herc', 'srce', 'hearts'] },
      { p: 'Šta povezuje svih devet odgovora?', o: 'Srce', prihvati: ['srce', 'heart', 'srca'], bodovi: 2 }
    ]
  },
  {
    naziv: 'Finale',
    opis: 'Svako pitanje nosi 4 boda. Džoker ne važi.',
    bezDzokera: true,
    pitanja: [
      { p: 'Koja je jedina država čija zastava nije pravougaonog oblika?', o: 'Nepal', prihvati: ['nepal'], bodovi: 2 },
      { p: 'Koliko kostiju ima ljudska šaka, računajući i ručni zglob?', o: '27', prihvati: ['27'], bodovi: 2 },
      { p: 'Koji je najmanji prost broj veći od 100?', o: '101', prihvati: ['101'], bodovi: 2 },
      { p: 'Koja je najduža rijeka u Evropi?', o: 'Volga', prihvati: ['volga'], bodovi: 2 },
      { p: 'Sa koliko država graniči Njemačka?', o: '9', prihvati: ['9', 'devet'], bodovi: 2 }
    ]
  }
];
