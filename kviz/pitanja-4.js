// =====================================================================
// Kelt Pub kviz — SET 4 (pitanja i igre)
// Isti format kao pitanja.js — opis polja je tamo.
// =====================================================================

export const RUNDE = [
  {
    naziv: "Trivija",
    pitanja: [
      {"p": "Ko je glavni neprijatelj boga Peruna u slovenskoj mitologiji?", "o": "Veles", "objasnjenje": "Bog podzemlja, stoke i bogatstva. U mitu krade Perunovu stoku, a Perun ga goni munjama.", "prihvati": ["veles", "volos"]},
      {"p": "Kako se zove rimska boginja ognjišta (grčka Hestija)?", "o": "Vesta", "prihvati": ["vesta"]},
      {"p": "Koja je jedina apsolutna izborna monarhija u Evropi?", "o": "Vatikan", "objasnjenje": "Papa ima svu vlast, a biraju ga kardinali na konklavi.", "prihvati": ["vatikan", "sveta stolica"]},
      {"p": "S glavom koje životinje se prikazuje hinduistički bog Hanuman?", "o": "Majmun", "objasnjenje": "Hanuman je bog-majmun iz epa Ramajana, simbol snage i odanosti.", "prihvati": ["majmun", "majmuna"]},
      {"p": "Koji začin daje ukus pastisu, apsintu, uzu i sambuki?", "o": "Anis", "objasnjenje": "Daje im ukus sladića, a kad im se doda voda, postanu mutni.", "prihvati": ["anis", "aniš"], "pola": ["komorač"]},
      {"p": "Kako se zove japanska vještina uzgoja malog drveća, čiji naziv znači „zasađeno u posudi“?", "o": "Bonsai", "objasnjenje": "Drvo ostaje malo stalnim orezivanjem grana i korijena; neka žive stotinama godina.", "prihvati": ["bonsai", "bonsaj"]},
      {"p": "Koji engleski grad povezuje Benksija, Konkord i pirata Crnobradog?", "o": "Bristol", "objasnjenje": "Benksi je odatle, Konkord je sklapan kod Bristola, a Crnobradi je, prema predanju, rođen u Bristolu.", "prihvati": ["bristol"]},
      {"p": "Ako je procenat stoti dio, kako se zove hiljaditi dio?", "o": "Promil", "objasnjenje": "Oznaka ‰ — u promilima se mjeri i alkohol u krvi.", "prihvati": ["promil", "promila"]},
      {"p": "Iz koje zemlje potiče koktel kaipirinja?", "o": "Brazil", "objasnjenje": "Kaipirinja se pravi od kašase (rakije od šećerne trske), limete i šećera, sa puno leda.", "prihvati": ["brazil"]},
      {"p": "Koji švajcarski brend satova iz Le Lokla (1853) ima malu zastavicu iznad imena?", "o": "Tisot", "objasnjenje": "Danas je dio švajcarske grupe Svoč.", "prihvati": ["tisot", "tissot"]}
    ]
  },
  {
    naziv: "Geografija",
    pitanja: [
      {"p": "Kako se popularno zove Šuto Orizari u Skoplju, najveće romsko naselje u Evropi?", "o": "Šutka", "objasnjenje": "Jedina opština u Evropi u kojoj Romi čine većinu; romski je tamo službeni jezik.", "prihvati": ["šutka", "sutka"]},
      {"p": "Koji narod sa sjevera Norveške, Švedske, Finske i Rusije je poznat po uzgoju irvasa?", "o": "Sami (Laponci)", "objasnjenje": "Njihovi jezici su u srodstvu s finskim, a ne sa skandinavskim jezicima.", "prihvati": ["sami", "laponci", "saami", "lapanci"]},
      {"p": "Na kom ostrvu, nazvanom po kralju Džordžu III, je sahranjen istraživač Ernest Šeklton?", "o": "Južna Džordžija", "objasnjenje": "Šeklton je umro 1922. na brodu u luci Gritviken i tu je sahranjen.", "prihvati": ["južna džordžija", "juzna dzordzija", "south georgia"], "pola": ["džordžija"]},
      {"p": "U kom švajcarskom gradu je djelovao reformator Žan Kalvin?", "o": "Ženeva", "objasnjenje": "Zbog Kalvina su Ženevu zvali „protestantski Rim“.", "prihvati": ["ženeva", "zeneva", "geneva", "genf"]},
      {"p": "Preko koje rijeke prelazi Bruklinski most?", "o": "Ist River", "objasnjenje": "Zove se rijeka, a zapravo je morski tjesnac između Menhetna i Bruklina.", "prihvati": ["ist river", "east river", "istočna rijeka", "ist rivr"]},
      {"p": "Koje je jedino od pet Velikih jezera cijelo u SAD (na njemu su Čikago i Milvoki)?", "o": "Mičigen", "objasnjenje": "Ostala četiri Velika jezera dijele SAD i Kanada.", "prihvati": ["mičigen", "michigan", "micigen"]},
      {"p": "Koja njujorška rijeka nosi ime moreplovca po kom je nazvan i veliki zaliv u Kanadi?", "o": "Hadson", "objasnjenje": "Henri Hadson ju je istražio 1609. ploveći u službi Holanđana.", "prihvati": ["hadson", "hudson"]},
      {"p": "Koja grčka planina, posvećena Apolonu i muzama, je simbol pjesništva?", "o": "Parnas", "objasnjenje": "U njegovom podnožju je bilo Delfsko proročište.", "prihvati": ["parnas", "parnasos"]},
      {"p": "Na kojim planinama, na granici Poljske i Slovačke, je skijalište Zakopane?", "o": "Tatre", "objasnjenje": "Najviši vrh je Gerlahovski štit (2655 m), u Slovačkoj.", "prihvati": ["tatre", "tatri", "visoke tatre"]},
      {"p": "Ispod kog planinskog masiva prolazi tunel između Šamonija i Kurmajera?", "o": "Mon Blan", "objasnjenje": "Tunel je dug oko 11,6 km i otvoren je 1965.", "prihvati": ["mon blan", "mont blanc", "monblan"]}
    ]
  },
  {
    naziv: "Igre 1",
    opis: "Prvi set igara iz Slagalice: Moj broj, Spojnice, Sef i Asocijacija — igraju se na telefonu, bodovi se računaju sami.",
    pitanja: [
      {"tip": "mojbroj", "cilj": 577, "brojevi": [4, 7, 3, 8, 15, 50], "rjesenje": "15 × (50 − (4 + 7)) − 8", "bodovi": 2, "trajanje": 90},
      {"tip": "spojnice", "naslov": "Spoji pjevača i bend", "bodPoParu": 0.5, "trajanje": 60, "parovi": [["Bono", "U2"], ["Mik Džeger", "Rolingstonsi"], ["Fredi Merkjuri", "Kvin"], ["Kurt Kobejn", "Nirvana"], ["Džim Morison", "Dorsi"], ["Bora Đorđević", "Riblja čorba"], ["Davorin Popović", "Indexi"], ["Momčilo Bajagić", "Bajaga i instruktori"]]},
      {"tip": "sef", "sifra": [2, 5, 1, 3], "trajanje": 90},
      {"tip": "asocijacija", "trajanje": 150, "kolone": [{"polja": ["Trend", "Visoka", "Manekeni", "Kolekcija"], "rjesenje": "Moda", "prihvati": ["moda", "modna"]}, {"polja": ["Karlov most", "Pruga", "Češka", "Sparta"], "rjesenje": "Prag", "prihvati": ["prag", "praha"]}, {"polja": ["Crijep", "Dimnjak", "Prozor", "Greda"], "rjesenje": "Krov", "prihvati": ["krov", "krovovi"]}, {"polja": ["Drvo", "Ulaz", "Kvaka", "Brava"], "rjesenje": "Vrata", "prihvati": ["vrata", "kapija"]}], "konacno": "Kuća", "prihvatiKonacno": ["kuća", "kuca", "kuće", "dom"]}
    ]
  },
  {
    naziv: "Istorija i tehnika",
    pitanja: [
      {"p": "Koje nacionalnosti su bili članovi „Crnog septembra“, koji je napao Olimpijadu u Minhenu 1972?", "o": "Palestinci", "objasnjenje": "U napadu na Olimpijadi u Minhenu ubijeno je 11 izraelskih sportista i trenera.", "prihvati": ["palestinci", "palestinac", "palestina"]},
      {"p": "Koji general je komandovao američkim ekspedicionim snagama u Prvom svjetskom ratu?", "o": "Džon Peršing", "objasnjenje": "Po njemu je nazvan i američki tenk M26 Peršing.", "prihvati": ["peršing", "persing", "pershing", "džon peršing"]},
      {"p": "Vojvoda kog grada je bio britanski princ Filip?", "o": "Edinburg", "objasnjenje": "Titulu vojvode od Edinburga danas nosi njegov sin, princ Edvard.", "prihvati": ["edinburg", "edinburgh", "edinburga"]},
      {"p": "Kako se zove mlađi brat i nasljednik Fidela Kastra?", "o": "Raul", "objasnjenje": "Raul Kastro je preuzeo vlast od Fidela 2006, a zvanično 2008.", "prihvati": ["raul", "raúl", "raul kastro"]},
      {"p": "Kojom bitkom na Solomonovim ostrvima počinje saveznička kontraofanziva na Pacifiku?", "o": "Gvadalkanal", "objasnjenje": "Borbe su trajale od avgusta 1942. do februara 1943.", "prihvati": ["gvadalkanal", "guadalcanal", "gvadalkanalu"]},
      {"p": "U kojoj državi je 1944. izvedena saveznička operacija Market Garden?", "o": "Holandija", "objasnjenje": "Saveznici su pokušali zauzeti mostove do Arnhema — o tome je film „Most predaleko“.", "prihvati": ["holandija", "nizozemska", "netherlands"]},
      {"p": "Po kom grčkom bogu je nazvan NASA-in program spuštanja ljudi na Mjesec?", "o": "Apolo", "objasnjenje": "Apolo 11 je 1969. spustio Armstronga i Oldrina na Mjesec.", "prihvati": ["apolo", "apollo", "apolon"]},
      {"p": "Na kom brodu je Čarls Darvin plovio do Galapagosa?", "o": "Bigl", "objasnjenje": "Na Galapagosu je bio 1835; tamošnje zebe i kornjače su mu pomogle u teoriji evolucije.", "prihvati": ["bigl", "beagle", "hms beagle"]},
      {"p": "Koje piće je u Drugom svjetskom ratu smislila njemačka podružnica Koka-Kole?", "o": "Fanta", "objasnjenje": "Ime dolazi od njemačke riječi Fantasie — mašta.", "prihvati": ["fanta"]},
      {"p": "Koji program za dopisivanje, sa zelenim cvijetom i zvukom „uh-oh“, je ugašen 2024?", "o": "ICQ", "objasnjenje": "Ime se čita kao engleski „I seek you“ — tražim te.", "prihvati": ["icq", "aj si kju"]}
    ]
  },
  {
    naziv: 'Natoči pivo za ekipu',
    opis: 'Pauza za šank: svaka ekipa jednom toči pivo na telefonu — pivo do zlatne linije, pjena do ruba. Najbolje natočeno pivo dobija turu na račun kuće! Bez bodova u kvizu.',
    bezDzokera: true,
    pitanja: [{ tip: 'pivo', trajanje: 75 }]
  },
  {
    naziv: "Muzika i umjetnost",
    pitanja: [
      {"p": "Koji glas je pjevala operska diva Montserat Kabalje?", "o": "Sopran", "prihvati": ["sopran", "soprano"]},
      {"p": "Pod kojim imenom je poznat bubnjar Bitlsa Ričard Starki?", "o": "Ringo Star", "prihvati": ["ringo", "ringo star", "ringo starr"]},
      {"p": "Kako se Eminem zove pravim imenom?", "o": "Maršal Mejters", "prihvati": ["maršal mejters", "marshall mathers", "mejters", "mathers", "marsal mejters"]},
      {"p": "Koji čuveni album elektronske muzike je Žan-Mišel Žar izdao 1976?", "o": "Oxygène", "objasnjenje": "Jedan od najprodavanijih francuskih albuma svih vremena.", "prihvati": ["oxygene", "oksižen", "oksigen", "oxygène", "oxigen"]},
      {"p": "Koji instrument je Net King Kol svirao na početku karijere?", "o": "Klavir", "prihvati": ["klavir", "piano", "pijanino"]},
      {"p": "Ko je pjevač i frontmen grupe Daleka obala?", "o": "Marijan Ban", "prihvati": ["marijan ban", "ban"]},
      {"p": "Ko je komponovao balet „Uspavana ljepotica“?", "o": "Čajkovski", "prihvati": ["čajkovski", "cajkovski", "tchaikovsky", "petar iljič čajkovski"]},
      {"p": "Koliko je godina imao Mocart kad je napisao svoju prvu simfoniju?", "o": "8", "objasnjenje": "Simfoniju br. 1 napisao je 1764. u Londonu.", "prihvati": ["8", "osam"]},
      {"p": "S kim je Mark Ronson 2014. snimio hit „Uptown Funk“?", "o": "Bruno Mars", "prihvati": ["bruno mars", "mars"]},
      {"p": "Pod kojim imenom je nastupala Ana Mej Bulok?", "o": "Tina Tarner", "objasnjenje": "Prvo je pjevala u duetu Ajk i Tina Tarner.", "prihvati": ["tina tarner", "tina turner", "tarner"]}
    ]
  },
  {
    naziv: "Nauka i priroda",
    pitanja: [
      {"p": "Koji stimulans iz kafe, čaja i guarane ima formulu C₈H₁₀N₄O₂?", "o": "Kofein", "objasnjenje": "Isti spoj je i „tein“ u čaju i „guaranin“ u guarani.", "prihvati": ["kofein", "kafein", "caffeine"]},
      {"p": "Kako se zovu organizmi nastali zajednicom gljive i alge, pokazatelji čistoće vazduha?", "o": "Lišajevi", "objasnjenje": "Ne rastu tamo gdje je vazduh zagađen, pa su prirodni mjerač čistoće.", "prihvati": ["lišajevi", "lisajevi", "lišaj", "lisaj", "lišaji"]},
      {"p": "Kako se zovu šume na slanim tropskim obalama s isprepletenim korijenjem?", "o": "Mangrove", "prihvati": ["mangrove", "mangrov", "mangrova"]},
      {"p": "Koje dlakavo govedo uzgajaju nomadi na Tibetu?", "o": "Jak", "objasnjenje": "Maslac od jakovog mlijeka ide u tradicionalni tibetanski čaj.", "prihvati": ["jak", "jaka", "yak"]},
      {"p": "Koji element s atomskim brojem 9 se dodaje pastama za zube?", "o": "Fluor", "objasnjenje": "Fluoridi jačaju zubnu gleđ.", "prihvati": ["fluor", "fluorid"]},
      {"p": "Koje ime dijele pasmina kunića i pasmina koza s dugom bijelom dlakom?", "o": "Angora", "objasnjenje": "Ime dolazi od Angore, starog imena Ankare.", "prihvati": ["angora", "angorski"]},
      {"p": "Kako se zove pojas četinarskih šuma između tundre i umjerenih šuma (ruska riječ)?", "o": "Tajga", "objasnjenje": "Najveći kopneni biom na svijetu — proteže se kroz Rusiju, Skandinaviju i Kanadu.", "prihvati": ["tajga", "taiga"]},
      {"p": "Kako se kod nas zovu Plejade, zvjezdano jato u Biku?", "o": "Vlašići", "objasnjenje": "Golim okom se vidi šest-sedam zvijezda.", "prihvati": ["vlašići", "vlasici", "vlašić"]},
      {"p": "Na kom kontinentu živi kopneni tajpan, najotrovnija kopnena zmija?", "o": "Australija", "objasnjenje": "Jedan ugriz ima otrova za oko stotinu ljudi, ali je zmija plašljiva i rijetko ujeda.", "prihvati": ["australija", "australia"]},
      {"p": "Kako se zovu legure žive s drugim metalima (i zubne plombe)?", "o": "Amalgami", "objasnjenje": "Stare „crne“ plombe su amalgam žive, srebra, kalaja i bakra.", "prihvati": ["amalgam", "amalgami", "amalgama"]}
    ]
  },
  {
    naziv: "Igre 2",
    opis: "Drugi set igara iz Slagalice: Moj broj, Spojnice, Asocijacija i Sef — igraju se na telefonu, bodovi se računaju sami.",
    pitanja: [
      {"tip": "mojbroj", "cilj": 912, "brojevi": [6, 2, 9, 5, 20, 75], "rjesenje": "6 × 2 + 20 × 9 × 5", "bodovi": 2, "trajanje": 90},
      {"tip": "spojnice", "naslov": "Spoji grad i rijeku", "bodPoParu": 0.5, "trajanje": 60, "parovi": [["Pariz", "Sena"], ["London", "Temza"], ["Rim", "Tibar"], ["Prag", "Vltava"], ["Firenca", "Arno"], ["Lisabon", "Taho"], ["Varšava", "Visla"], ["Keln", "Rajna"]]},
      {"tip": "asocijacija", "trajanje": 150, "kolone": [{"polja": ["Zeleno", "Svjetlo", "Stadion", "Raskrsnica"], "rjesenje": "Semafor", "prihvati": ["semafor", "semafori"]}, {"polja": ["Tabela", "Šalter", "Broj", "Zakon"], "rjesenje": "Red", "prihvati": ["red", "redovi", "u redu"]}, {"polja": ["Ljekovi", "Top", "Crna", "Kurs"], "rjesenje": "Lista", "prihvati": ["lista", "liste", "spisak"]}, {"polja": ["Žurka", "Čestitka", "Vatromet", "Jelka"], "rjesenje": "Nova godina", "prihvati": ["nova godina", "novu godinu", "doček", "docek"]}], "konacno": "Čekanje", "prihvatiKonacno": ["čekanje", "cekanje", "čekati", "čekaonica"]},
      {"tip": "sef", "sifra": [4, 0, 4, 1], "trajanje": 90}
    ]
  },
  {
    naziv: "Runda veza",
    opis: 'Svih devet odgovora ima nešto zajedničko. Zadnje pitanje — šta ih povezuje — nosi 4 boda.',
    pitanja: [
      {"p": "Kako se zove trg u Moskvi pored Kremlja?", "o": "Crveni trg", "prihvati": ["crveni trg", "krasnaja ploščad"]},
      {"p": "Koju djevojčicu u bajci prevari vuk?", "o": "Crvenkapa", "prihvati": ["crvenkapa", "crvenkapica"]},
      {"p": "Kako se zove luk ljubičaste kore koji se najčešće jede svjež u salati?", "o": "Crveni luk", "prihvati": ["crveni luk", "crveni", "ljubičasti luk"]},
      {"p": "Koja humanitarna organizacija je osnovana 1863. u Ženevi na poticaj Anrija Dinana?", "o": "Crveni krst", "prihvati": ["crveni krst", "crveni križ", "međunarodni crveni krst"]},
      {"p": "Kako se zvala vojska Sovjetskog Saveza u Drugom svjetskom ratu?", "o": "Crvena armija", "prihvati": ["crvena armija", "crvena vojska"]},
      {"p": "Po čemu hodaju zvijezde na dodjeli Oskara?", "o": "Crveni tepih", "prihvati": ["crveni tepih", "tepih"]},
      {"p": "Čime sudija isključuje igrača iz igre?", "o": "Crveni karton", "prihvati": ["crveni karton", "crveni", "karton"]},
      {"p": "Koje krvne ćelije prenose kiseonik?", "o": "Crvena krvna zrnca (eritrociti)", "prihvati": ["crvena krvna zrnca", "eritrociti", "crvena zrnca", "crvene krvne ćelije"]},
      {"p": "Kakav nadimak je imao njemački pilot Manfred fon Rihthofen?", "o": "Crveni baron", "prihvati": ["crveni baron", "red baron"]},
      {"p": "Šta povezuje svih devet odgovora?", "o": "Crveno", "prihvati": ["crveno", "crvena", "crveni", "crvena boja"], "bodovi": 2}
    ]
  },
  {
    naziv: "Finale",
    opis: 'Svako pitanje nosi 4 boda. Džoker ne važi.',
    bezDzokera: true,
    pitanja: [
      {"p": "U kojoj državi je Ramsar, grad po kom je nazvana konvencija o zaštiti močvara?", "o": "Iran", "objasnjenje": "Konvencija je potpisana 1971. na obali Kaspijskog jezera.", "prihvati": ["iran", "persija"], "bodovi": 2},
      {"p": "Na kom ostrvu je umro Napoleon?", "o": "Sveta Jelena", "objasnjenje": "Ostrvo u južnom Atlantiku; tamo je bio prognan od 1815. do smrti 1821.", "prihvati": ["sveta jelena", "sv jelena", "sveta helena", "saint helena", "jelena"], "bodovi": 2},
      {"p": "Koje godine je počela proizvodnja kućnog računara Komodor 64?", "o": "1982", "objasnjenje": "Najprodavaniji kućni računar svih vremena.", "prihvati": ["1982"], "bodovi": 2},
      {"p": "U kom indijskom gradu je umrla Majka Tereza?", "o": "Kalkuta", "objasnjenje": "Tamo je osnovala red Misionarke ljubavi; dobila je Nobelovu nagradu za mir 1979.", "prihvati": ["kalkuta", "kolkata", "calcutta"], "bodovi": 2},
      {"p": "Koji keltski bog mora je imao djecu pretvorenu u labudove?", "o": "Lir", "objasnjenje": "Po irskoj legendi, njegovo četvoro djece je 900 godina živjelo kao labudovi.", "prihvati": ["lir", "lear", "ler"], "bodovi": 2}
    ]
  }
];
