// =====================================================================
// Kelt Pub kviz — SET 2 (pitanja i igre)
// Isti format kao pitanja.js — opis polja je tamo.
// =====================================================================

export const RUNDE = [
  {
    naziv: 'Opšte znanje',
    pitanja: [
      { p: 'Koji organ u ljudskom tijelu proizvodi inzulin?', o: 'Gušterača (pankreas)', prihvati: ['gušterača', 'pankreas', 'guštarača'] },
      { p: 'Koja je najveća pustinja na svijetu, ako se računaju i hladne pustinje?', o: 'Antarktik', prihvati: ['antarktik', 'antarktika', 'antarktida'] },
      { p: 'Koliko nogu ima pauk?', o: '8', prihvati: ['8', 'osam'] },
      { p: 'Koji je glavni grad Novog Zelanda?', o: 'Velington', prihvati: ['velington', 'wellington'] },
      { p: 'Koji je najmanji kontinent?', o: 'Australija', prihvati: ['australija', 'okeanija', 'australia'] },
      { p: 'Ko je napisao roman „Zločin i kazna“?', o: 'Fjodor Dostojevski', prihvati: ['dostojevski', 'dostojevskij', 'fjodor dostojevski'] },
      { p: 'Koji je hemijski simbol za natrijum?', o: 'Na', prihvati: ['na'] },
      { p: 'Koliko minuta ima jedan dan?', o: '1440', prihvati: ['1440', '1 440'] },
      { p: 'U kojoj državi se nalazi Machu Picchu?', o: 'Peru', prihvati: ['peru'] },
      { p: 'Koji vitamin tijelo stvara izlaganjem suncu?', o: 'Vitamin D', prihvati: ['d', 'vitamin d', 'd vitamin', 'd3'] }
    ]
  },
  {
    naziv: 'BiH i region',
    pitanja: [
      { p: 'Na kojoj rijeci leži Banja Luka?', o: 'Vrbas', prihvati: ['vrbas'] },
      { p: 'Koji je najstariji nacionalni park u BiH?', o: 'Sutjeska', prihvati: ['sutjeska', 'np sutjeska'] },
      { p: 'Ko je dao izgraditi most na Drini u Višegradu?', o: 'Mehmed-paša Sokolović', prihvati: ['sokolović', 'mehmed paša sokolović', 'mehmed pasa sokolovic', 'mehmed-paša'] },
      { p: 'Na kojoj planini su na Olimpijadi 1984. održane muške alpske discipline (spust)?', o: 'Bjelašnica', prihvati: ['bjelašnica', 'belašnica'] },
      { p: 'Koji vodopad se nalazi u samom centru Jajca?', o: 'Plivski vodopad', prihvati: ['pliva', 'plivski', 'plivski vodopad', 'vodopad plive'] },
      { p: 'Ispod kojih planina u Crnoj Gori izvire rijeka Tara?', o: 'Komovi', prihvati: ['komovi', 'kom', 'komova'] },
      { p: 'U kom gradu je 1914. izvršen atentat na Franca Ferdinanda?', o: 'Sarajevo', prihvati: ['sarajevo'] },
      { p: 'Koja rijeka teče kroz Goražde?', o: 'Drina', prihvati: ['drina'] },
      { p: 'Koja rijeka se ulijeva u Drinu kod Broda na Drini?', o: 'Bistrica', prihvati: ['bistrica'] },
      { p: 'Kroz koji grad u Crnoj Gori protiče Tara, poznat po bici 1916?', o: 'Mojkovac', prihvati: ['mojkovac'] }
    ]
  },
  {
    naziv: 'Sport',
    pitanja: [
      { p: 'Koja reprezentacija je osvojila Svjetsko prvenstvo u fudbalu 2010?', o: 'Španija', prihvati: ['španija', 'spanija', 'spain'] },
      { p: 'Koliko traje regularno vrijeme rukometne utakmice?', o: '60 minuta (2 × 30)', prihvati: ['60', 'šezdeset'] },
      { p: 'Kako se zove najpoznatija biciklistička trka koja se vozi kroz Francusku?', o: 'Tour de France', prihvati: ['tour de france', 'tur de frans', 'tur d frans'] },
      { p: 'Koliko setova treba osvojiti za pobjedu u odbojci?', o: '3', prihvati: ['3', 'tri'] },
      { p: 'U kom sportu se rezultat od tri udarca ispod para zove „albatros“?', o: 'Golf', prihvati: ['golf'] },
      { p: 'Koja država je bila domaćin Zimskih olimpijskih igara 2026?', o: 'Italija (Milano – Kortina)', prihvati: ['italija', 'italy'] },
      { p: 'Koliko igrača jedne ekipe je na terenu u odbojci?', o: '6', prihvati: ['6', 'šest'] },
      { p: 'U kojoj zemlji je nastao kriket?', o: 'Engleska', prihvati: ['engleska', 'england', 'velika britanija', 'britanija'] },
      { p: 'Koliko je dug olimpijski bazen?', o: '50 m', prihvati: ['50', 'pedeset'] },
      { p: 'Koliko igrača ima jedna fudbalska ekipa na terenu?', o: '11', prihvati: ['11', 'jedanaest'] }
    ]
  },
  {
    naziv: 'Muzika i film',
    pitanja: [
      { p: 'Koji bend je snimio album „The Dark Side of the Moon“?', o: 'Pink Floyd', prihvati: ['pink floyd', 'pink flojd'] },
      { p: 'Ko je režirao film „Pulp Fiction“?', o: 'Kventin Tarantino', prihvati: ['tarantino', 'kventin tarantino', 'quentin tarantino'] },
      { p: 'Koji bend je 1988. snimio pjesmu „Đurđevdan“?', o: 'Bijelo dugme', prihvati: ['bijelo dugme', 'belo dugme', 'dugme'] },
      { p: 'Kako se zove film Emira Kusturice iz 1988. o mladom Romu Perhanu?', o: 'Dom za vješanje', prihvati: ['dom za vješanje', 'dom za vesanje'] },
      { p: 'Koja pjevačica je poznata kao „kraljica popa“?', o: 'Madona', prihvati: ['madona', 'madonna'] },
      { p: 'U kojoj državi je rođen Bob Marli?', o: 'Jamajka', prihvati: ['jamajka', 'jamaica'] },
      { p: 'Koji irski bend izvodi pjesmu „Zombie“?', o: 'The Cranberries', prihvati: ['cranberries', 'the cranberries', 'krenberis'] },
      { p: 'Koji superheroj je u stvari Brus Vejn?', o: 'Betmen', prihvati: ['betmen', 'batman'] },
      { p: 'Ko je izveo pjesmu i album „Thriller“?', o: 'Majkl Džekson', prihvati: ['majkl džekson', 'michael jackson', 'džekson', 'jackson'] },
      { p: 'Koji muzički instrument najčešće ima 88 tipki?', o: 'Klavir', prihvati: ['klavir', 'piano', 'pijanino', 'glasovir'] }
    ]
  },
  {
    naziv: 'Hrana, piće i pub',
    pitanja: [
      { p: 'Iz koje države potiče pivo tipa „pilsner“, nazvano po gradu Plzeň?', o: 'Češka', prihvati: ['češka', 'ceska', 'czech', 'čehoslovačka'] },
      { p: 'Koji je glavni sastojak humusa?', o: 'Slanutak (leblebija)', prihvati: ['slanutak', 'leblebija', 'leblebije', 'naut'] },
      { p: 'Irski liker Baileys pravi se od viskija i …?', o: 'Pavlake (kreme)', prihvati: ['pavlaka', 'pavlake', 'krema', 'kreme', 'vrhnje', 'slatka pavlaka'] },
      { p: 'Od koje žitarice se pravi japanski sake?', o: 'Pirinač (riža)', prihvati: ['pirinač', 'riža', 'riza', 'rice'] },
      { p: 'Od kog voća se peče viljamovka?', o: 'Kruška', prihvati: ['kruška', 'kruške', 'kruska'] },
      { p: 'Šta znači skraćenica IPA u nazivu piva?', o: 'India Pale Ale', prihvati: ['india pale ale', 'indian pale ale'], pola: ['pale ale'] },
      { p: 'Od čega se pravi tofu?', o: 'Soja', prihvati: ['soja', 'soje', 'sojino mlijeko'] },
      { p: 'U kom italijanskom gradu je nastala pica Margarita?', o: 'Napulj', prihvati: ['napulj', 'napoli', 'naples'] },
      { p: 'Kako se zove tradicionalno irsko jelo od janjetine, krompira i luka?', o: 'Irski gulaš (Irish stew)', prihvati: ['irish stew', 'irski gulaš', 'irski gulas', 'gulaš', 'stew'] },
      { p: 'Kako se zove alat kojim se vadi čep iz flaše vina?', o: 'Vadičep', prihvati: ['vadičep', 'vadicep', 'otvarač'] }
    ]
  },
  {
    naziv: 'Igre',
    opis: 'Moj broj, Spojnice, Sef i Asocijacije — igraju se na telefonu, bodovi se računaju sami.',
    pitanja: [
      {
        tip: 'mojbroj', cilj: 834, brojevi: [4, 4, 9, 1, 20, 50],
        rjesenje: '50 + 4 × (20 × (9 + 1) − 4)', bodovi: 2, trajanje: 90
      },
      {
        tip: 'spojnice', naslov: 'Spoji grad i rijeku', bodPoParu: 0.5, trajanje: 60,
        parovi: [['Mostar', 'Neretva'], ['Banja Luka', 'Vrbas'], ['Sarajevo', 'Miljacka'], ['Zenica', 'Bosna'],
          ['Bihać', 'Una'], ['Tuzla', 'Jala'], ['Trebinje', 'Trebišnjica'], ['Goražde', 'Drina']]
      },
      {
        tip: 'sef', sifra: [1, 3, 0, 4], trajanje: 90
      },
      {
        tip: 'asocijacija', trajanje: 150,
        kolone: [
          { polja: ['Penjačica', 'Šišarka', 'Gorčina', 'Žatec'], rjesenje: 'Hmelj', prihvati: ['hmelj'] },
          { polja: ['Drška', 'Staklo', 'Pola litre', 'Bavarska'], rjesenje: 'Krigla', prihvati: ['krigla', 'čaša'] },
          { polja: ['More', 'Brijanje', 'Kupka', 'Kruna'], rjesenje: 'Pjena', prihvati: ['pjena', 'pena'] },
          { polja: ['Barmen', 'Stolica', 'Točionik', 'Lokal'], rjesenje: 'Šank', prihvati: ['šank', 'sank', 'bar'] }
        ],
        konacno: 'Pivo', prihvatiKonacno: ['pivo', 'piva', 'beer']
      },
      {
        tip: 'mojbroj', cilj: 196, brojevi: [2, 9, 2, 7, 10, 25],
        rjesenje: '(2 × 7) × (25 − (2 + 9))', bodovi: 2, trajanje: 90
      },
      {
        tip: 'spojnice', naslov: 'Spoji državu i glavni grad', bodPoParu: 0.5, trajanje: 60,
        parovi: [['Australija', 'Kanbera'], ['Kanada', 'Otava'], ['Brazil', 'Brazilija'], ['Turska', 'Ankara'],
          ['Švicarska', 'Bern'], ['Maroko', 'Rabat'], ['Nigerija', 'Abudža'], ['Vijetnam', 'Hanoj']]
      },
      {
        tip: 'asocijacija', trajanje: 150,
        kolone: [
          { polja: ['Andrić', 'Mehmed-paša', 'Ćuprija', 'Kapija'], rjesenje: 'Višegrad', prihvati: ['višegrad', 'visegrad'] },
          { polja: ['Mojkovac', 'Đurđevića', 'Rafting', 'Kanjon'], rjesenje: 'Tara', prihvati: ['tara'] },
          { polja: ['Plužine', 'Manastir', 'Hidroelektrana', 'Jezero'], rjesenje: 'Piva', prihvati: ['piva'] },
          { polja: ['Ljubljana', 'Brčko', 'Beograd', 'Dunav'], rjesenje: 'Sava', prihvati: ['sava'] }
        ],
        konacno: 'Drina', prihvatiKonacno: ['drina']
      },
      {
        tip: 'sef', sifra: [5, 5, 2, 1], trajanje: 90
      }
    ]
  },
  {
    naziv: 'Runda veza',
    opis: 'Svih devet odgovora ima nešto zajedničko. Zadnje pitanje — šta ih povezuje — nosi 2 boda.',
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
    opis: 'Svako pitanje nosi 2 boda. Džoker ne važi.',
    bezDzokera: true,
    pitanja: [
      { p: 'Koja je jedina država čija zastava nije pravougaonog oblika?', o: 'Nepal', prihvati: ['nepal'], bodovi: 2 },
      { p: 'Koliko kostiju ima ljudska šaka, računajući i ručni zglob?', o: '27', prihvati: ['27'], bodovi: 2 },
      { p: 'Koji grčki naučnik je, prema legendi, u kadi uzviknuo „Eureka!“?', o: 'Arhimed', prihvati: ['arhimed', 'archimedes', 'arhimedes'], bodovi: 2 },
      { p: 'Koja je najduža rijeka u Evropi?', o: 'Volga', prihvati: ['volga'], bodovi: 2 },
      { p: 'Koji slikar je naslikao „Zvjezdanu noć“?', o: 'Vinsent van Gog', prihvati: ['van gog', 'van gogh', 'vinsent van gog', 'gogh'], bodovi: 2 }
    ]
  }
];
