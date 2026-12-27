// =====================================================================
// KVIZ 6 — sva pitanja popunjena.
// Napravljen iz sablon-kviza.js; uputstvo ispod važi isto.
//
// 1. Na GitHubu otvori ovaj fajl → Copy raw → Add file → Create new file
//    u folderu kviz, ime: pitanja-6.js (sljedeći je pitanja-7.js …), zalijepi.
// 2. Popuni prazna mjesta '' (naziv rundi slobodno promijeni). Commit.
// 3. U panelu se kviz sam pojavi kao „Kviz 6“ i sam se provjeri: ako nešto
//    fali ili ne valja, panel napiše tačno koja runda i koje pitanje.
//
// OBIČNO PITANJE — dovoljno je p (pitanje) i o (odgovor):
//   { p: 'U kom gradu je Kelt Pub?', o: 'Foča' }
//   Sistem sam priznaje odgovor bez obzira na velika slova, kvačice (č/c),
//   ćirilicu, padeže i sitne greške u kucanju. Iz „Aspiriniks (Panoramiks)“
//   priznaje oba imena. Po želji još:
//   prihvati: ['varijanta', …]   — sve što se priznaje (onda samo to)
//   pola: ['…']                  — za pola boda
//   ne: ['…']                    — česti pogrešni odgovori koji liče na tačan
//   raspon: [od, do]             — broj koji se priznaje ako je između
//   dijelovi: [['a'], ['b']]     — odgovor iz više dijelova (sve = 1, jedan manje = 0,5)
//   bodovi: 2                    — koliko nosi (inače 1)
//   objasnjenje: '…'             — kratko objašnjenje ispod tačnog odgovora
//
// IGRE:
//   Moj broj:   cilj (npr. 524), brojevi: 6 brojeva (4 jednocifrena, 10/15/20, 25/50/75/100),
//               rjesenje: kako se dobija (za prikaz) — panel provjeri da se cilj zaista može dobiti
//   Spojnice:   naslov („Spoji pisca i junaka“), 8 parova ['lijevo', 'desno']
//   Sef:        sifra: 4 broja od 0 do 5 — 0 smajli, 1 tref, 2 pik, 3 srce, 4 karo, 5 zvijezda (mogu se ponavljati)
//   Asocijacija: 4 kolone × 4 polja + rješenje kolone, i konačno rješenje
//               (po želji prihvati: […] za kolonu i prihvatiKonacno: […])
//   trajanje = sekundi za igru (može se izostaviti)
//
// Runda s bezDzokera: true ne može se igrati s džokerom (pivo i finale).
// Redoslijed: dvije oblasti → Igre 1 → oblast → pivo → dvije oblasti → Igre 2 → runda veza → finale.
// =====================================================================
export const NAZIV = 'Kviz 6';

export const RUNDE = [
  {
    naziv: 'Opšte znanje',
    pitanja: [
      { p: 'Koje uho je sebi odsjekao Vinsent van Gog?', o: 'Lijevo', prihvati: ['lijevo', 'levo', 'lijevo uho', 'levo uvo'], ne: ['desno'], objasnjenje: 'Bilo je to u Arlu 1888, poslije svađe s Goganom.' },
      { p: 'Koje povrće je glavni sastojak grčke musake?', o: 'Patlidžan', prihvati: ['patlidzan', 'plavi patlidzan', 'melancan'], ne: ['krompir'], objasnjenje: 'Kod nas se musaka obično pravi s krompirom.' },
      {"p": "NASA-in uređaj MOXIE prvi je proizveo kiseonik na drugoj planeti, izdvajajući ga iz gasa koji čini najveći dio Marsove atmosfere. Koji je to gas?", "o": "Ugljen-dioksid (CO₂)", "prihvati": ["ugljen-dioksid", "ugljen dioksid", "ugljendioksid", "co2", "ugljikov dioksid", "ugljični dioksid", "ugljen-dioksida"], "objasnjenje": "Marsova atmosfera je oko 95% ugljen-dioksid."},
      {"p": "Kako se u fizici zove direktan prijelaz čvrste materije u gas, bez prijelaza u tečnost?", "o": "Sublimacija", "prihvati": ["sublimacija", "sublimiranje"], "objasnjenje": "Tako „suvi led“ (smrznuti CO₂) nestaje bez lokve."},
      {"p": "Koji protein je glavni gradivni sastojak kose i noktiju?", "o": "Keratin", "prihvati": ["keratin"], "objasnjenje": "Od keratina su i rogovi i kopita."},
      {"p": "Ko tuži i ko sudi u poznatoj narodnoj poslovici?", "o": "Kadija", "prihvati": ["kadija", "kadiija", "kadije"], "objasnjenje": "„Kadija te tuži, kadija ti sudi“ — kad je onaj koji optužuje ujedno i sudija."},
      {"p": "Koji časopis je 1982. objavio prvi spisak 400 najbogatijih Amerikanaca?", "o": "Forbs (Forbes)", "prihvati": ["forbs", "forbes"], "objasnjenje": "Na vrhu prvog spiska bio je brodar Danijel Ludvig, sa 2 milijarde dolara."},
      {"p": "Kako se zove australijski divlji pas?", "o": "Dingo", "prihvati": ["dingo", "dingoi"], "objasnjenje": "Potiče od domaćih pasa koje su ljudi doveli iz Azije prije više hiljada godina."},
      {"p": "Koji pridjev povezuje male medvjediće iz crtaća i cirkus Montija Pajtona?", "o": "Leteći", "prihvati": ["leteći", "leteci", "letećí", "letećih", "flying"], "objasnjenje": "„Leteći medvjedići“ i „Leteći cirkus Montija Pajtona“."},
      {"p": "U kojoj igri se koristi izraz „en passant“?", "o": "Šah", "prihvati": ["šah", "sah", "šahu", "sahu", "chess"], "objasnjenje": "Uzimanje pješaka „u prolazu“."},
    ]
  },
  {
    naziv: 'Plus ili minus',
    opis: 'Ponuđena su 4 odgovora — tapnite jedan. Tačno +2, netačno −2, bez odgovora 0. Džoker duplira i plus i minus.',
    pitanja: [
      {"p": "Život kog muzičara prikazuje film „Rocketman“ (2019)?", "ponudjeni": ["Fredi Merkjuri", "Elton Džon", "Dejvid Bouvi", "Rod Stjuart"], "o": "Elton Džon", "objasnjenje": "U filmu ga glumi Taron Edžerton, koji je sam otpjevao i pjesme."},
      {"p": "Koja Appleova funkcija bežično šalje fajlove između iPhonea i Maca?", "ponudjeni": ["AirPlay", "AirDrop", "Handoff", "iCloud"], "o": "AirDrop", "objasnjenje": "AirPlay šalje sliku i zvuk, a ne fajlove."},
      {"p": "Kako se zove najveće jezero finske Laponije?", "ponudjeni": ["Inari", "Saimaa", "Ladoga", "Onjega"], "o": "Inari", "objasnjenje": "Saimaa je najveće jezero u cijeloj Finskoj, ali je na jugu zemlje."},
      {"p": "Andamanska i koja ostrva čine indijsku teritoriju u Bengalskom zalivu?", "ponudjeni": ["Lakadivska", "Nikobarska", "Maldivska", "Sejšelska"], "o": "Nikobarska", "objasnjenje": "Nikobari su samo oko 150 km od indonežanskog ostrva Sumatra."},
      {"p": "Koji je treći stepen evolucije Pokemona Čarmandera?", "ponudjeni": ["Čarmelion", "Čarizard", "Dragonajt", "Blastojz"], "o": "Čarizard", "objasnjenje": "Redoslijed je: Čarmander, Čarmelion, Čarizard."},
      {"p": "Ko je pjevao „Zvona moga grada“?", "ponudjeni": ["Oliver Dragojević", "Vice Vukov", "Ivo Robić", "Arsen Dedić"], "o": "Vice Vukov", "objasnjenje": "Vukov je dvaput predstavljao Jugoslaviju na Evroviziji, 1963. i 1965."},
      {"p": "Kako se preziva mađarski pisac, nobelovac 2002, autor romana „Čovjek bez sudbine“?", "ponudjeni": ["Kertes", "Esterhazi", "Krasnahorkai", "Marai"], "o": "Kertes", "objasnjenje": "Imre Kertes je kao dječak preživio Aušvic i Buhenvald."},
      {"p": "Kako se zove podzemni svijet u mitologiji Maja?", "ponudjeni": ["Miktlan", "Šibalba", "Tartar", "Nifelhajm"], "o": "Šibalba", "objasnjenje": "Miktlan je podzemni svijet Asteka."},
      {"p": "U kom sazviježđu je Sirijus, najsjajnija zvijezda noćnog neba?", "ponudjeni": ["Orion", "Veliki pas", "Mali pas", "Bik"], "o": "Veliki pas", "objasnjenje": "Zato Sirijus zovu i Pasja zvijezda."},
      {"p": "Ko je usred Potsdamske konferencije 1945. zamijenio Čerčila kao britanski premijer?", "ponudjeni": ["Klement Atli", "Entoni Idn", "Nevil Čemberlen", "Harold Makmilan"], "o": "Klement Atli", "objasnjenje": "Čerčil je izgubio izbore, a rezultat je objavljen dok je konferencija trajala."}
    ]
  },
  {
    naziv: 'Geografija',
    pitanja: [
      { p: 'Na kom novozelandskom ostrvu su glavni grad Velington i najveći grad Okland?', o: 'Sjeverno ostrvo', prihvati: ['sjeverno ostrvo', 'sjeverno', 'severno ostrvo', 'sjeverni otok', 'north island'], objasnjenje: 'Novi Zeland čine dva velika ostrva, Sjeverno i Južno; na Sjevernom živi oko tri četvrtine stanovnika.' },
      {"p": "Koja južnoamerička država ima ustavni glavni grad Sukre, a sjedište vlade u La Pazu, visoko u Andima?", "o": "Bolivija", "prihvati": ["bolivija", "bolivia"], "objasnjenje": "La Paz je na oko 3.600 m — najviše sjedište vlade na svijetu."},
      {"p": "U kom pojasu vegetacije se najčešće nalazi permafrost — tlo koje je stalno zamrznuto?", "o": "Tundra", "prihvati": ["tundra", "tundri", "tundre"], "objasnjenje": "Permafrost ima i u tajgi, ali je najrašireniji u tundri."},
      {"p": "Samo dvije južnoameričke države ne graniče sa Brazilom. Koje su to? (svaka nosi 1 bod)", "o": "Čile i Ekvador", "dijelovi": [["čile", "cile", "chile"], ["ekvador", "ecuador"]], "objasnjenje": "Brazil zauzima skoro polovinu kontinenta."},
      {"p": "Kmerski jezik se govori u više država, ali je službeni samo u jednoj. U kojoj?", "o": "Kambodža", "prihvati": ["kambodža", "kambodza", "cambodia", "kampučija"], "objasnjenje": "Kmeri su sagradili i čuveni hram Angkor Vat."},
      {"p": "Koji grad Evropske unije ima najviše stanovnika u granicama samog grada?", "o": "Berlin", "prihvati": ["berlin"], "objasnjenje": "Oko 3,7 miliona; Pariz je veći samo kad se računa cijelo šire gradsko područje."},
      {"p": "Koja država ima najdužu kopnenu granicu na svijetu, preko 22.000 km?", "o": "Kina", "prihvati": ["kina", "china", "narodna republika kina"], "objasnjenje": "Graniči sa 14 država — kao i Rusija."},
      {"p": "Sa kojom državom Švajcarska ima najdužu granicu?", "o": "Italija", "prihvati": ["italija", "italijom", "italy"], "objasnjenje": "Oko 740 km, dobrim dijelom kroz Alpe."},
      {"p": "Koji je najstariji grad u Francuskoj, koji su oko 600. godine p.n.e. osnovali Grci?", "o": "Marsej", "prihvati": ["marsej", "marseille", "marselj", "masalija"], "objasnjenje": "Grci su ga zvali Masalija."},
      { p: 'Koji evropski glavni grad leži na 14 ostrva?', o: 'Stokholm', prihvati: ['stokholm', 'stockholm', 'štokholm'], objasnjenje: 'Ostrva povezuje 57 mostova.' },
    ]
  },
  {
    naziv: 'Igre 1',
    opis: 'Prvi set igara iz Slagalice: Moj broj, Spojnice, Sef i Asocijacija — igraju se na telefonu, bodovi se računaju sami.',
    pitanja: [
      { tip: 'mojbroj', cilj: 990, brojevi: [6, 3, 4, 9, 10, 25], rjesenje: '10 × (6 + 3) + 25 × 4 × 9', bodovi: 2, trajanje: 90 },
      { tip: 'spojnice', naslov: 'Spoji naučnika i otkriće', bodPoParu: 0.5, trajanje: 60, parovi: [
        ['Njutn', 'Gravitacija'], ['Ajnštajn', 'Teorija relativnosti'], ['Mendeljejev', 'Periodni sistem'], ['Kopernik', 'Heliocentrični sistem'],
        ['Paster', 'Vakcina protiv bjesnila'], ['Marija Kiri', 'Radijum'], ['Fleming', 'Penicilin'], ['Darvin', 'Teorija evolucije']
      ] },
      { tip: 'sef', sifra: [3, 0, 2, 4], trajanje: 90 },
      { tip: 'asocijacija', trajanje: 150, konacno: 'Marlon Brando', prihvatiKonacno: ['marlon brando', 'brando', 'marlon'], kolone: [
        { polja: ['Krštenje', 'Burma', 'Svadba', 'Mafija'], rjesenje: 'Kum', prihvati: ['kum', 'kumovi', 'kuma', 'the godfather'] },
        { polja: ['Hilton', 'Troja', 'Reli', 'Moda'], rjesenje: 'Pariz', prihvati: ['pariz', 'paris'] },
        { polja: ['2012', '666', 'Zombi', 'Jahač'], rjesenje: 'Apokalipsa', prihvati: ['apokalipsa', 'apokalipse', 'smak svijeta', 'smak sveta'] },
        { polja: ['Pjacola', 'Argentina', 'Za dvoje', 'Posljednji'], rjesenje: 'Tango', prihvati: ['tango'] }
      ] }
    ]
  },
  {
    naziv: 'Sport',
    pitanja: [
      { p: 'U kom gradu je Novak Đoković osvojio olimpijsko zlato?', o: 'Pariz', prihvati: ['pariz', 'parizu', 'paris'], objasnjenje: 'Imao je 37 godina kad je 2024. u finalu dobio Alkaraza — najstariji olimpijski prvak u singlu od 1908.' },
      { p: 'Ko je 1997. odgrizao komad uha Evanderu Holifildu?', o: 'Majk Tajson', prihvati: ['majk tajson', 'tajson', 'mike tyson', 'tyson'], objasnjenje: 'Ugrizao ga je dvaput, za oba uha, i diskvalifikovan je u trećoj rundi.' },
      { p: 'U kom ekipnom sportu je Srbija olimpijski prvak tri puta zaredom, od 2016. do 2024?', o: 'Vaterpolo', prihvati: ['vaterpolo', 'vaterpolu', 'water polo'], objasnjenje: 'U finalu 2024. pobijedili su Hrvatsku 13:11.' },
      { p: 'Koliko najviše poena možeš skinuti s tri strelice u pikadu, u igri 501?', o: '180', prihvati: ['180', 'sto osamdeset'], objasnjenje: 'Tri puta trostruka dvadesetica. Centar nosi samo 50, pa je to najvrednije polje na tabli.' },
      { p: 'U kom sportu igrači metlama glancaju led ispred kamena?', o: 'Karling', prihvati: ['karling', 'karlingu', 'kerling', 'curling'], objasnjenje: 'Granit za olimpijsko kamenje dolazi sa škotskog ostrvceta Ejlsa Krejg.' },
      { p: 'Ko je 1992. u Istanbulu, u zadnjim sekundama, trojkom donio Partizanu titulu prvaka Evrope?', o: 'Saša Đorđević', prihvati: ['saša đorđević', 'aleksandar đorđević', 'aleksandar saša đorđević', 'sale đorđević', 'đorđević', 'djordjevic'], objasnjenje: 'Partizan je pobijedio Huventud 71:70.' },
      { p: 'Koja rumunska gimnastičarka je 1976. prva na Olimpijadi dobila čistu desetku?', o: 'Nađa Komaneči', prihvati: ['nađa komaneči', 'nadja komaneci', 'nadia comaneci', 'komaneči', 'comaneci'], objasnjenje: 'Imala je 14 godina. Semafor je pokazao 1.00, jer nije imao mjesta za desetku.' },
      { p: 'Kako se preziva čehoslovački fudbaler po kom je nazvan lagano podignut penal po sredini gola?', o: 'Panenka', prihvati: ['panenka', 'antonin panenka'], objasnjenje: 'Tako je 1976. riješio finale Evropskog prvenstva, na stadionu Zvezde u Beogradu.' },
      { p: 'Na kojoj stazi je 1994. poginuo vozač Formule 1 Ajrton Sena (Ayrton Senna)?', o: 'Imola', prihvati: ['imola', 'imoli', 'enco i dino ferari'], pola: ['san marino'], objasnjenje: 'Vodio je trku kad je u krivini Tamburelo udario u betonski zid. Dan ranije je na istoj stazi poginuo i Roland Racenberger.' },
      { p: 'Koji je jedini fudbaler koji je na svjetskim prvenstvima igrao za tri reprezentacije?', o: 'Dejan Stanković', prihvati: ['dejan stanković', 'stanković', 'stankovic'], objasnjenje: 'Nije on mijenjao reprezentaciju, nego je država mijenjala ime: Jugoslavija 1998, Srbija i Crna Gora 2006, Srbija 2010.' }
    ]
  },
  {
    naziv: 'Natoči pivo za ekipu',
    opis: 'Pauza za šank: svaka ekipa jednom toči pivo na telefonu — pivo do zlatne linije, pjena do ruba. Najbolje natočeno pivo dobija turu na račun kuće! Bez bodova u kvizu.',
    bezDzokera: true,
    pitanja: [{ tip: 'pivo', trajanje: 75 }]
  },
  {
    naziv: 'Film i muzika',
    pitanja: [
      { p: 'Za koji film je Kevin Kostner dobio Oskara za režiju?', o: 'Ples s vukovima', prihvati: ['ples s vukovima', 'ples sa vukovima', 'plesovi s vukovima', 'plesač s vukovima', 'dances with wolves'], objasnjenje: 'Film je osvojio sedam Oskara, među njima i onaj za najbolji film.' },
      {"p": "Pod kojim „psećim“ imenom nastupa američki reper Armando Kristijan Perez?", "o": "Pitbul", "prihvati": ["pitbul", "pitbull", "pit bull", "pit bul"], "objasnjenje": "Rođen je u Majamiju, u porodici kubanskih doseljenika."},
      {"p": "Koji član Bitlsa je za album „Abbey Road“ napisao i „Something“ i „Here Comes the Sun“?", "o": "Džordž Harison", "prihvati": ["džordž harison", "george harrison", "harison", "harrison", "dzordz harison"], "objasnjenje": "Harison je obično imao samo jednu-dvije pjesme po albumu — ovo su mu dvije najpoznatije."},
      { p: 'Kako se zove autobuska firma iz filma „Ko to tamo peva“?', o: 'Krstić i sin', prihvati: ['krstić i sin', 'krstic & sin', 'krstić sin'], pola: ['krstić'], objasnjenje: 'Konduktera Krstića glumi Pavle Vuisić, a sina Miška, vozača, Aleksandar Berček.' },
      {"p": "Liverpulova himna „You'll Never Walk Alone“ je pjesma iz kog mjuzikla?", "o": "Karusel (Carousel)", "prihvati": ["karusel", "carousel", "karusel carousel", "vrtuljak", "ringišpil"], "objasnjenje": "Mjuzikl Rodžersa i Hamerstina iz 1945; navijači su je preuzeli 60-ih, u verziji grupe Gerry and the Pacemakers."},
      { p: 'Šta je Vilson, jedini „prijatelj“ Toma Henksa na pustom ostrvu?', o: 'Lopta', prihvati: ['lopta', 'odbojkaška lopta', 'lopta za odbojku'], objasnjenje: 'Odbojkaška lopta iz filma „Cast Away“ (2000); ime je dobila po proizvođaču.' },
      {"p": "Koji isti naziv nose Bouvijev singl i balada grupe Blek Sabat, oba iz 1972?", "o": "Changes", "prihvati": ["changes", "čendžiz", "cendziz", "čejndžiz", "promjene"], "objasnjenje": "Bouvijeva je s albuma „Hunky Dory“, a pjesma Blek Sabata s albuma „Vol. 4“."},
      { p: 'Iz kog grada je grupa Zoster?', o: 'Mostar', prihvati: ['mostar'], objasnjenje: 'Grupa je osnovana 2000. godine.' },
      { p: 'Koji instrument Ijan Anderson iz grupe Jethro Tull svira stojeći na jednoj nozi?', o: 'Flauta', prihvati: ['flauta', 'flute'], objasnjenje: 'Grupa nosi ime engleskog poljoprivrednika iz 18. vijeka, izumitelja sijačice.' },
      { p: 'U kom engleskom gradu se dešava serija „Piki Blajnders“?', o: 'Birmingem', prihvati: ['birmingem', 'birmingham', 'birmingen'], objasnjenje: 'Radnja počinje 1919, a Tomija Šelbija glumi Kilijan Marfi.' },
    ]
  },
  {
    naziv: 'Igre 2',
    opis: 'Drugi set igara iz Slagalice: Moj broj, Spojnice, Sef i Asocijacija — igraju se na telefonu, bodovi se računaju sami.',
    pitanja: [
      { tip: 'mojbroj', cilj: 188, brojevi: [9, 2, 3, 5, 10, 50], rjesenje: '50 − 5 + (9 + 2) × (3 + 10)', bodovi: 2, trajanje: 90 },
      { tip: 'spojnice', naslov: 'Spoji državu i glavni grad', bodPoParu: 0.5, trajanje: 60, parovi: [
        ['Australija', 'Kanbera'], ['Kanada', 'Otava'], ['Turska', 'Ankara'], ['Švajcarska', 'Bern'],
        ['Pakistan', 'Islamabad'], ['Maroko', 'Rabat'], ['Kazahstan', 'Astana'], ['Nigerija', 'Abudža']
      ] },
      { tip: 'sef', sifra: [5, 1, 4, 0], trajanje: 90 },
      { tip: 'asocijacija', trajanje: 150, konacno: 'Panama', prihvatiKonacno: ['panama'], kolone: [
        { polja: ['Sueski', 'La Manš', 'Televizija', 'Odvodni'], rjesenje: 'Kanal', prihvati: ['kanal', 'kanali'] },
        { polja: ['Dama', 'Kauboj', 'Mađioničar', 'Ludi'], rjesenje: 'Šešir', prihvati: ['sesir', 'šešir', 'šeširi'] },
        { polja: ['Hrabri', 'Igla', 'Metar', 'Makaze'], rjesenje: 'Krojač', prihvati: ['krojac', 'krojač', 'krojaci'] },
        { polja: ['Honduras', 'Kostarika', 'Maje', 'Karibi'], rjesenje: 'Srednja Amerika', prihvati: ['srednja amerika', 'centralna amerika', 'latinska amerika', 'amerika'] }
      ] }
    ]
  },
  {
    naziv: 'Runda veza',
    opis: 'Odgovori 1–9 imaju nešto zajedničko; deseto pitanje traži tu vezu.',
    pitanja: [
      { p: 'Koji španski grad, nekadašnja prijestonica, je vijekovima poznat po čeliku i mačevima?', o: 'Toledo', prihvati: ['toledo'] },
      { p: 'Kako se na španskom kaže zabava ili proslava?', o: 'Fiesta', prihvati: ['fiesta', 'fijesta'] },
      { p: 'Koja je najveća divlja mačka Amerike?', o: 'Jaguar', prihvati: ['jaguar'] },
      { p: 'Koja muza je u grčkoj mitologiji zaštitnica istorije?', o: 'Klio', prihvati: ['klio', 'klia', 'clio'] },
      { p: 'Koje ostrvo Balearskog arhipelaga je poznato po noćnom životu i DJ-evima?', o: 'Ibica', prihvati: ['ibica', 'ibiza', 'ibisa'] },
      { p: 'Kako se završava latinska izreka „Per aspera ad …“ (kroz trnje do zvijezda)?', o: 'Astra', prihvati: ['astra', 'ad astra'] },
      { p: 'Koji sport igraju jahači na konjima, udarajući lopticu dugim palicama?', o: 'Polo', prihvati: ['polo'] },
      { p: 'Koji sport je Tajger Vuds učinio svjetski popularnim?', o: 'Golf', prihvati: ['golf'] },
      { p: 'Kako se zove divlji konj sjevernoameričkih prerija?', o: 'Mustang', prihvati: ['mustang', 'mustanzi'] },
      { p: 'Šta povezuje svih devet odgovora?', o: 'Automobili', bodovi: 2, objasnjenje: 'Seat Toledo, Ford Fiesta, Jaguar, Renault Clio, Seat Ibiza, Opel Astra, VW Polo, VW Golf, Ford Mustang.', prihvati: ['modeli automobila', 'automobili', 'auta', 'modeli auta', 'imena automobila', 'nazivi automobila', 'auto', 'kola', 'modeli kola', 'marke automobila', 'marke auta', 'marke kola', 'vozila'] }
    ]
  },
  {
    naziv: 'Finale',
    opis: 'Svako pitanje nosi 4 boda. Džoker ne važi.',
    bezDzokera: true,
    pitanja: [
      {"p": "U kojoj evropskoj državi je pivo bilo zabranjeno od 1915. sve do 1989. godine?", "o": "Island", "prihvati": ["island", "iceland"], "bodovi": 2, "objasnjenje": "Zabrana je ukinuta 1. marta 1989 — Islanđani taj dan i danas slave kao Dan piva."},
      { p: 'Koji skijaš je Jugoslaviji donio prvu zimsku olimpijsku medalju, u Sarajevu 1984?', o: 'Jure Franko', prihvati: ['jure franko', 'franko', 'jure franco'], bodovi: 2, objasnjenje: 'Srebro u veleslalomu; Sarajevo je skandiralo „Volimo Jureka više od bureka“.' },
      { p: 'Kojoj planeti jedan okret oko ose traje duže nego put oko Sunca?', o: 'Venera', prihvati: ['venera', 'venus'], bodovi: 2, objasnjenje: 'Okret traje 243 zemaljska dana, a put oko Sunca 225.' },
      { p: 'Koje je boje „crna kutija“ u avionu?', o: 'Narandžasta', prihvati: ['narandžasta', 'narandzasta', 'narančasta', 'narancasta', 'oranž', 'orange'], bodovi: 2, objasnjenje: 'Da se lakše nađe poslije nesreće.' },
      {"p": "Svi znaju gdje se prave Mercedes, Audi i Folksvagen. A u kom gradu se pravio istočnonjemački Vartburg?", "o": "Ajzenah (Eisenach)", "prihvati": ["ajzenah", "eisenach", "ajzenach", "ajsenah"], "bodovi": 2, "objasnjenje": "Auto je dobio ime po dvorcu Vartburg iznad Ajzenaha."}
    ]
  }
];

// ---------------------------------------------------------------------
// REZERVA za sljedeću rundu „Plus ili minus“ (kviz 7) — Žarkova pitanja s ponuđenim odgovorima
// { p: 'Koji od ponuđenih gradova NIJE glavni grad?', ponudjeni: ['Kito', 'Karakas', 'Medeljin', 'Bogota'], o: 'Medeljin' }
// { p: 'S kojim sastavom je Doris Dragović snimila album „Tigrica“ prije solo karijere?', ponudjeni: ['Magazin', 'Novi fosili', 'More', 'Stijene'], o: 'More' }
// { p: 'Kako se zove električna gitara koju je Brajan Mej napravio s ocem i svirao je u Kvinu?', ponudjeni: ['Lucille', 'Red Special', 'Frankenstrat', 'Black Beauty'], o: 'Red Special' }
// { p: 'Pisac O. Henri skovao je izraz „banana republika“ prema boravku u kojoj državi?', ponudjeni: ['Ekvadoru', 'Hondurasu', 'Liberiji', 'Boliviji'], o: 'Hondurasu' }
// { p: 'U kojoj od ovih država arapski NIJE službeni jezik?', ponudjeni: ['Iran', 'Irak', 'Egipat', 'Sirija'], o: 'Iran' }
// { p: 'Iz koje kuhinje je jelo baati?', ponudjeni: ['Korejske', 'Indijske', 'Japanske', 'Kineske'], o: 'Indijske' }  (možda preteško)
// { p: 'Čime se bavio Antoan Lavoazje?', ponudjeni: ['Biologijom', 'Matematikom', 'Fizikom', 'Hemijom'], o: 'Hemijom' }

// ---------------------------------------------------------------------
// REZERVA za kviz 7 — obična pitanja (film), provjerena, Žarko ih je sačuvao 25.12.2026.
// { p: 'Koji jugoslovenski partizanski film iz 1972. je postao ogroman hit u Kini?', o: 'Valter brani Sarajevo', prihvati: ['valter brani sarajevo', 'valter'], objasnjenje: 'Bata Živojinović je zbog njega postao velika zvijezda u Kini.' }
// { p: 'Koje boje je pilula koju Neo popije u filmu „Matriks“?', o: 'Crvena', prihvati: ['crvena', 'crvene', 'crvenu', 'red'], objasnjenje: 'Plava bi ga vratila u stari život, bez sjećanja na istinu.' }
// { p: 'Iz kog grada potiče klavijaturista grupe Zoster?', o: 'Foča', prihvati: ['foča', 'foca'], objasnjenje: 'Adis Sirbubalo rođen je u Foči 1980, a džez klavir je završio u Čikagu.' }

// ---------------------------------------------------------------------
// REZERVA: runde veza za kvizove 7, 8 i 9 (sačuvano 25.12.2026; Žarko razmišlja o težim pitanjima — pitati prije ubacivanja)
// KVIZ 7 — veza: PIVA
//  1. Kako se zove ćerka Pola Makartnija, poznata modna dizajnerka? — Stela
//  2. U koju životinju je boginja Artemida pretvorila lovca Akteona, pa su ga rastrgli vlastiti psi? — Jelen
//  3. Kako se zove vanjski sloj Sunčeve atmosfere, koji vidimo samo pri potpunom pomračenju? — Korona
//  4. Kako se preziva Petar, dječak iz Nedođije koji ne želi da odraste? — Pan
//  5. Kako se zove berlinski fudbalski klub, gradski rival Herte? — Union
//  6. Po kojoj rijeci je Amsterdam dobio ime? — Amstel
//  7. Kako se zove bijeli divojarac sa zlatnim rogovima iz slovenačke legende o Triglavu? — Zlatorog
//  8. Kako se zvalo piće grčkih bogova? — Nektar
//  9. U kom horoskopskom znaku su rođeni ljudi od 23. jula do 22. avgusta? — Lav
// 10. Šta povezuje svih devet odgovora? — Piva
// KVIZ 8 — veza: SLATKIŠI (priznati i: čokolade, čokoladice, bombone)
//  1. Kako se zove renesansni slikar „Atinske škole“? — Rafaelo
//  2. Na kom brodu je 1789. izbila pobuna protiv kapetana Blaja? — Baunti
//  3. Kako se na njemačkom kaže „djeca“? — Kinder
//  4. Kako se zove Minkusov balet o indijskoj hramskoj plesačici? — Bajadera
//  5. Kako se zvao rimski bog rata? — Mars
//  6. Kako se na francuskom kaže „hvala“? — Mersi
//  7. Kako se zove galaksija u kojoj živimo? — Mliječni put
//  8. U koje carstvo živih bića biologija svrstava čovjeka? — Životinjsko carstvo
//  9. Kako se zove berlinski noćni klub iz mjuzikla „Kabare“? — Kit Ket   (lakša zamjena: Kako se na španskom kaže „crno“? — Negro)
// 10. Šta povezuje svih devet odgovora? — Slatkiši
// KVIZ 9 — veza: VALUTE, današnje i bivše (priznati i: novac, pare)
//  1. Kako se preziva Ana, djevojčica čiji je dnevnik iz Amsterdama poznat u cijelom svijetu? — Frank
//  2. Kako glasi ime Jašina, jedinog golmana koji je osvojio Zlatnu loptu? — Lev
//  3. Koja noćna grabljivica s brkovima i bez krljušti živi u Dunavu i Savi? — Som
//  4. Kako se preziva Simon, oslobodilac Južne Amerike? — Bolivar
//  5. Koji žičani instrument je svirao Orfej? — Lira
//  6. Koja šumska zvjerka, srodnik lasice, je lovljena zbog krzna? — Kuna
//  7. Kako se zove Netfliksova serija o kraljici Elizabeti II? — Kruna
//  8. Koja mjera za težinu iznosi oko 454 grama? — Funta
//  9. Šta se lijepi na pismo da bi se platila poštarina? — Marka
// 10. Šta povezuje svih devet odgovora? — Valute
