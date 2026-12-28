// =====================================================================
// Kelt Pub kviz — SET 5 (pitanja i igre)
// Isti format kao pitanja.js — opis polja je tamo.
// =====================================================================

export const RUNDE = [
  {
    naziv: "Geografija",
    pitanja: [
      {"p": "Koja je međunarodna auto-oznaka Mađarske?", "o": "H", "objasnjenje": "Od latinskog imena Hungaria.", "prihvati": ["h"], "ne": ["hu"]},
      {"p": "Koja država u službenom imenu ima „Veliko Vojvodstvo“?", "o": "Luksemburg", "objasnjenje": "Jedino veliko vojvodstvo na svijetu.", "prihvati": ["luksemburg", "luxembourg"]},
      {"p": "Koja zvijer (Panthera uncia) je nacionalni simbol Kirgistana?", "o": "Snježni leopard", "prihvati": ["snježni leopard", "snjezni leopard", "snežni leopard", "irbis"], "pola": ["leopard"]},
      {"p": "Koji mađarski grad zovu „kalvinistički Rim“?", "o": "Debrecin", "objasnjenje": "Centar mađarskog protestantizma, sa Velikom reformatskom crkvom.", "prihvati": ["debrecin", "debrecen"]},
      {"p": "Koji glavni grad se nekad na njemačkom zvao Presburg?", "o": "Bratislava", "objasnjenje": "U njoj su od 1563. do 1830. krunisani ugarski kraljevi.", "prihvati": ["bratislava", "požun", "pozun"]},
      {"p": "Na kom ostrvu je, prema mitu, Reja sakrila malog Zevsa od Krona?", "o": "Krit", "objasnjenje": "Zevsa je sakrila u pećinu, a Kronu dala da proguta kamen umotan u pelene.", "prihvati": ["krit", "kreta", "crete"]},
      {"p": "Na kom ruskom poluostrvu je grad Murmansk?", "o": "Kola", "prihvati": ["kola", "kolsko", "kolski", "kolskom", "kolsko poluostrvo", "kolskom poluostrvu"]},
      {"p": "Koje more nema nijednu obalu?", "o": "Sargaško more", "objasnjenje": "Usred je Atlantika i umjesto obala ga omeđuju okeanske struje.", "prihvati": ["sargaško", "sargasko", "sargaško more", "sargasko more"]},
      {"p": "Koje je najveće ostrvo na svijetu?", "o": "Grenland", "objasnjenje": "Australija se računa kao kontinent, pa je Grenland najveće ostrvo.", "prihvati": ["grenland", "greenland", "grenlend"]},
      {"p": "U koje dvije države EU je engleski službeni jezik? (svaka nosi 1 bod)", "o": "Irska i Malta", "dijelovi": [["irska", "irskoj"], ["malta", "malti"]]}
    ]
  },
  {
    naziv: "Nauka",
    pitanja: [
      {"p": "Kako se zove geometrijsko tijelo omeđeno samo mnogouglovima?", "o": "Poliedar", "prihvati": ["poliedar", "poliedri", "polieder"]},
      {"p": "Koji britanski pisac je prvi razradio ideju geostacionarnih satelita?", "o": "Artur Klark", "objasnjenje": "Napisao je i „2001: Odiseja u svemiru“.", "prihvati": ["klark", "artur klark", "arthur clarke", "clarke", "arthur c clarke", "artur c klark"]},
      {"p": "Ko je „otac“ World Wide Weba?", "o": "Tim Berners-Li", "objasnjenje": "Smislio ga je 1989. dok je radio u CERN-u.", "prihvati": ["berners li", "berners-li", "tim berners li", "berners lee", "berners"]},
      {"p": "Koji plemeniti gas je prvi po abecedi?", "o": "Argon", "objasnjenje": "Ima ga skoro 1% u vazduhu koji dišemo.", "prihvati": ["argon"]},
      {"p": "Kojim latinskim izrazom se označavaju procesi izvan živog organizma, u laboratoriji?", "o": "In vitro", "prihvati": ["in vitro", "invitro", "vitro"]},
      {"p": "Kako se zovu dvije najsjajnije zvijezde u sazviježđu Blizanci? (svaka nosi 1 bod)", "o": "Kastor i Poluks", "dijelovi": [["kastor", "castor"], ["poluks", "pollux", "poluk"]]},
      {"p": "Koji je prvi otkriveni asteroid (Pjaci, 1801)?", "o": "Ceres", "objasnjenje": "Danas se vodi kao patuljasta planeta.", "prihvati": ["ceres", "cerera"]},
      {"p": "Po kom italijansko-američkom fizičaru je nazvan hemijski element s atomskim brojem 100?", "o": "Enriko Fermi", "objasnjenje": "Element se zove fermijum.", "prihvati": ["fermi", "enriko fermi", "enrico fermi"]},
      {"p": "Koji veliki divlji sisar ubija najviše ljudi u Africi?", "o": "Nilski konj", "objasnjenje": "Na kopnu je brz i agresivan, ne samo u vodi.", "prihvati": ["nilski konj", "vodenkonj", "hipopotamus", "nilskog konja"]},
      {"p": "Koja ptica nosi najmanja jaja u odnosu na veličinu svog tijela?", "o": "Noj", "objasnjenje": "Nojevo jaje je najveće, ali je u odnosu na nojevo tijelo najmanje.", "prihvati": ["noj", "nojevi"]}
    ]
  },
  {
    naziv: "Igre 1",
    opis: "Prvi set igara iz Slagalice: Moj broj, Spojnice, Sef i Asocijacija — igraju se na telefonu, bodovi se računaju sami.",
    pitanja: [
      {"tip": "mojbroj", "cilj": 348, "brojevi": [3, 9, 1, 6, 10, 25], "rjesenje": "(3 + 9) × (10 + 25 − 1 × 6)", "bodovi": 2, "trajanje": 90},
      {"tip": "spojnice", "naslov": "Spoji pisca i junaka", "bodPoParu": 0.5, "trajanje": 60, "parovi": [["Servantes", "Don Kihot"], ["Konan Dojl", "Šerlok Holms"], ["Agata Kristi", "Herkul Poaro"], ["Tolkin", "Frodo"], ["Rouling", "Hari Poter"], ["Mark Tven", "Tom Sojer"], ["Dostojevski", "Raskoljnikov"], ["Ijan Fleming", "Džejms Bond"]]},
      {"tip": "sef", "sifra": [5, 3, 0, 2], "trajanje": 90},
      {"tip": "asocijacija", "trajanje": 150, "kolone": [{"polja": ["Gramofon", "Uši", "Krojač", "Kravata"], "rjesenje": "Igla", "prihvati": ["igla", "igle"]}, {"polja": ["Stablo", "Čvor", "Sječa", "Hrast"], "rjesenje": "Drvo", "prihvati": ["drvo", "drveće", "drva"]}, {"polja": ["Svadba", "Mašna", "Rođendan", "Traka"], "rjesenje": "Poklon", "prihvati": ["poklon", "pokloni", "dar"]}, {"polja": ["Neonska", "Mliječna", "Halogena", "Rezervna"], "rjesenje": "Sijalica", "prihvati": ["sijalica", "sijalice", "lampica", "lampice", "lampa", "lampe", "žarulja", "žarulje"]}], "konacno": "Jelka", "prihvatiKonacno": ["jelka", "jelke", "novogodišnja jelka", "božićna jelka", "bor", "borić", "božićno drvce", "novogodišnje drvce"]}
    ]
  },
  {
    naziv: "Književnost",
    pitanja: [
      {"p": "Koji roman počinje rečenicom „Sve srećne porodice liče jedna na drugu“?", "o": "Ana Karenjina", "prihvati": ["ana karenjina", "anna karenjina", "karenjina"]},
      {"p": "Kako se preziva austrijska književnica, nobelovka 2004, autorka „Pijanistkinje“?", "o": "Elfride Jelinek", "prihvati": ["jelinek", "elfride jelinek", "elfriede jelinek"]},
      {"p": "Ko je napisao „Malog princa“?", "o": "Antoan de Sent Egziperi", "objasnjenje": "Bio je i pilot; nestao je u letu iznad Sredozemlja 1944.", "prihvati": ["egziperi", "sent egziperi", "antoan sent egziperi", "saint exupery", "antoan de sent egziperi", "eksziperi", "antoine de saint exupery", "exupery"]},
      {"p": "Kakvo je stvorenje Bakbik (Buckbeak) iz „Harija Potera“?", "o": "Hipogrif", "objasnjenje": "Pola orao, pola konj.", "prihvati": ["hipogrif", "hippogriff", "hipogrifon"]},
      {"p": "Kako se preziva djevojčica Doroti iz „Čarobnjaka iz Oza“?", "o": "Gejl", "prihvati": ["gejl", "gale", "gejl"]},
      {"p": "Kako se zove grad u kom živi Čarobnjak iz Oza?", "o": "Smaragdni grad", "prihvati": ["smaragdni grad", "smaragdni", "emerald city"]},
      {"p": "Ko u „Oliveru Tvistu“ uči dječake da kradu?", "o": "Fejgin", "prihvati": ["fejgin", "fagin", "fegin"]},
      {"p": "Koji padež je prvi po abecedi?", "o": "Akuzativ", "objasnjenje": "Po abecedi: akuzativ, dativ, genitiv, instrumental, lokativ, nominativ, vokativ.", "prihvati": ["akuzativ"]},
      {"p": "U kom gradu se odvija radnja Džojsovog „Uliksa“?", "o": "Dablin", "objasnjenje": "Radnja traje jedan dan, 16. jun 1904. — taj dan se slavi kao Blumsdej.", "prihvati": ["dablin", "dublin"]},
      {"p": "Kako glasi ime grofa Vronskog iz Tolstojevog romana?", "o": "Aleksej", "prihvati": ["aleksej", "alexei", "aleksij"]}
    ]
  },
  {
    naziv: 'Natoči pivo za ekipu',
    opis: 'Pauza za šank: svaka ekipa jednom toči pivo na telefonu — pivo do zlatne linije, pjena do ruba. Najbolje natočeno pivo dobija turu na račun kuće! Bez bodova u kvizu.',
    bezDzokera: true,
    pitanja: [{ tip: 'pivo', trajanje: 75 }]
  },
  {
    naziv: "Film, strip i TV",
    pitanja: [
      {"p": "Kako se zove najmanji i najzločestiji od braće Dalton?", "o": "Džo", "objasnjenje": "Braća su Džo, Vilijam, Džek i Averel; Averel je najviši i najsmušeniji.", "prihvati": ["džo", "dzo", "joe", "džon", "džo dalton", "džon dalton", "joe dalton"]},
      {"p": "Kako se zove druid iz Asteriksa koji pravi čarobni napitak?", "o": "Aspiriniks (Panoramiks)", "prihvati": ["aspiriniks", "panoramiks", "čudomiks", "getafiks", "panoramix", "getafix", "aspirinix", "čudomix"]},
      {"p": "Kog superheroja su glumili Erik Bana, Edvard Norton i Mark Rafalo?", "o": "Hulk", "prihvati": ["hulk", "halk"]},
      {"p": "U kojoj državi se nalazi grad Batman, čiji je gradonačelnik prijetio tužbom autorima filma „Mračni vitez“ jer su uzeli ime njegovog grada?", "o": "Turska", "objasnjenje": "Ime nosi od 1957, po rijeci Batman, pritoci Tigra.", "prihvati": ["turska", "turkey"]},
      {"p": "Koji superheroj je u svakodnevnom životu Bili Batson?", "o": "Kapetan Marvel (Šazam)", "objasnjenje": "Kad izgovori „Šazam!“, pretvara se u superheroja.", "prihvati": ["šazam", "sazam", "shazam", "kapetan marvel", "captain marvel"]},
      {"p": "Koji strip-lik je 1962. u Italiji pokrenuo „crne stripove“ (fumeti neri)?", "o": "Diabolik", "prihvati": ["diabolik", "diabolic"]},
      {"p": "Kako glasi ime doktora Hausa iz istoimene serije?", "o": "Gregori", "prihvati": ["gregori", "gregory", "greg"]},
      {"p": "Kako se zove dječak iz „Pokemona“ koji ima Pikačua?", "o": "Eš Kečam", "prihvati": ["eš", "es", "ash", "eš kečam", "ash kečam", "ash ketchum"]},
      {"p": "Kako se zove serijski ubica kog u Finčerovom filmu „Sedam“ glumi Kevin Spejsi?", "o": "Džon Dou", "prihvati": ["džon dou", "dzon dou", "john doe"]},
      {"p": "Koji Diznijev film gremlini gledaju u bioskopu u „Gremlinima“?", "o": "Snježana i sedam patuljaka", "prihvati": ["snježana", "snjezana", "snjeguljica", "snežana", "snow white", "snježana i sedam patuljaka", "snjeguljica i sedam patuljaka", "snow white and the seven dwarfs"]}
    ]
  },
  {
    naziv: "Sport",
    pitanja: [
      {"p": "Ko je kao tinejdžer dao gol u finalu SP 2018 (Francuska 4:2), prvi poslije Pelea?", "o": "Kilijan Mbape", "objasnjenje": "Imao je 19 godina.", "prihvati": ["mbape", "mbappe", "kilijan mbape"]},
      {"p": "Kako se Muhamed Ali zvao prije prelaska na islam?", "o": "Kasijus Klej", "objasnjenje": "Ime je promijenio 1964, odmah nakon što je postao svjetski prvak.", "prihvati": ["kasijus klej", "cassius clay", "klej", "kasijus"]},
      {"p": "Za koji klub je Andrij Ševčenko igrao 2006–2008, između dva perioda u Milanu?", "o": "Čelsi", "prihvati": ["čelsi", "celsi", "chelsea", "čelzi"]},
      {"p": "Kog svjetskog šahovskog šampiona je računar Deep Blue 1996. prvi put pobijedio u partiji?", "o": "Gari Kasparov", "objasnjenje": "Kasparov je taj meč ipak dobio, a revanš 1997. izgubio.", "prihvati": ["kasparov", "gari kasparov", "garry kasparov"]},
      {"p": "U kom gradu je održana borba „Rumble in the Jungle“ Ali–Foreman?", "o": "Kinšasa", "objasnjenje": "Bilo je to 1974. u Zairu; Ali je nokautom vratio titulu.", "prihvati": ["kinšasa", "kinsasa", "kinshasa"]},
      {"p": "Ko je 2024. srušio 37 godina star rekord Štefke Kostadinove u skoku u vis?", "o": "Jaroslava Mahučih", "objasnjenje": "Skočila je 2,10 m na mitingu u Parizu 2024.", "prihvati": ["mahučih", "mahucih", "mahuchikh", "jaroslava mahučih"]},
      {"p": "U kom gradu je Vladimir Kličko osvojio olimpijsko zlato u boksu?", "o": "Atlanta", "objasnjenje": "Bilo je to 1996, u superteškoj kategoriji.", "prihvati": ["atlanta", "atlanti"]},
      {"p": "Kakav nadimak ima sprinter Usejn Bolt?", "o": "Munja", "objasnjenje": "Drži svjetske rekorde na 100 m (9,58) i 200 m (19,19).", "prihvati": ["munja", "lightning bolt", "lightning", "munja bolt"]},
      {"p": "Na kojoj Olimpijadi je Muhamed Ali kao amater osvojio zlato?", "o": "Rim 1960", "prihvati": ["rim", "rim 1960", "1960", "rome", "rim 60", "olimpijada u rimu", "olimpijske igre u rimu"]},
      {"p": "Koji sarajevski fudbalski klub igra na Grbavici?", "o": "Željezničar", "objasnjenje": "Klub je osnovan 1921.", "prihvati": ["željezničar", "zeljeznicar", "željo", "zeljo", "fk željezničar"]}
    ]
  },
  {
    naziv: "Igre 2",
    opis: "Drugi set igara iz Slagalice: Moj broj, Spojnice, Asocijacija i Sef — igraju se na telefonu, bodovi se računaju sami.",
    pitanja: [
      {"tip": "mojbroj", "cilj": 706, "brojevi": [8, 4, 2, 7, 15, 100], "rjesenje": "7 × 100 + 2 × (15 − (8 + 4))", "bodovi": 2, "trajanje": 90},
      {"tip": "spojnice", "naslov": "Spoji državu i valutu", "bodPoParu": 0.5, "trajanje": 60, "parovi": [["Japan", "Jen"], ["Švajcarska", "Franak"], ["Velika Britanija", "Funta"], ["Rusija", "Rubalj"], ["Indija", "Rupija"], ["Poljska", "Zlot"], ["Turska", "Lira"], ["Mađarska", "Forinta"]]},
      {"tip": "asocijacija", "trajanje": 150, "kolone": [{"polja": ["Pamćenje", "Afrički", "Surla", "Kikiriki"], "rjesenje": "Slon", "prihvati": ["slon", "slonovi"]}, {"polja": ["Ruski", "Maglev", "Ekspres", "Plavi"], "rjesenje": "Voz", "prihvati": ["voz", "vozovi", "vlak"]}, {"polja": ["Obi", "Gidra", "Piksi", "Cune"], "rjesenje": "Nadimak", "prihvati": ["nadimak", "nadimci"]}, {"polja": ["Parohija", "Crkva", "Brada", "Mantija"], "rjesenje": "Pop", "prihvati": ["pop", "sveštenik", "svestenik", "popovi"]}], "konacno": "Ćira", "prihvatiKonacno": ["ćira", "cira", "ćiro", "ciro"]},
      {"tip": "sef", "sifra": [1, 1, 4, 0], "trajanje": 90}
    ]
  },
  {
    naziv: "Runda veza",
    opis: 'Svih devet odgovora ima nešto zajedničko. Zadnje pitanje — šta ih povezuje — nosi 4 boda.',
    pitanja: [
      {"p": "U kom marokanskom gradu se odvija radnja filma s Hamfrijem Bogartom iz 1942?", "o": "Kazablanka", "prihvati": ["kazablanka", "casablanca", "kasablanka"]},
      {"p": "Kako se preziva Volter, profesor hemije iz serije „Breaking Bad“?", "o": "Vajt", "prihvati": ["vajt", "white", "wajt", "vait", "volter vajt", "walter white"]},
      {"p": "Kako se preziva Loran, francuski fudbaler koji je na SP 1998. prije utakmica ljubio Barteza u ćelavu glavu?", "o": "Blan", "prihvati": ["blan", "blanc", "blank", "loran blan", "laurent blanc"]},
      {"p": "Kog kita je proganjao kapetan Ahab?", "o": "Mobi Dik", "prihvati": ["mobi dik", "moby dick", "mobidik", "mobi dick", "mobi", "moby"], "pola": ["bijeli", "bijelog", "bijeli kit", "bijelog kita", "beli", "belog", "beli kit", "belog kita"]},
      {"p": "Kako se starinski i poetski zove Velika Britanija?", "o": "Albion", "prihvati": ["albion", "albija"]},
      {"p": "Koji glavni grad leži na ušću Save u Dunav?", "o": "Beograd", "prihvati": ["beograd", "belgrade", "beograda"]},
      {"p": "Koji rok bend Dejvida Koverdejla pjeva hit „Here I Go Again“?", "o": "Vajtsnejk", "prihvati": ["vajtsnejk", "whitesnake", "vajt snejk", "white snake", "vajtsnek", "vajt snek", "vajtsneik"]},
      {"p": "Na kojoj planini je na Olimpijadi u Sarajevu 1984. održan muški spust?", "o": "Bjelašnica", "prihvati": ["bjelašnica", "bjelasnica", "belašnica", "belasnica"], "ne": ["jahorina"]},
      {"p": "Koja je najveća kopnena grabljivica na svijetu?", "o": "Polarni medvjed", "prihvati": ["polarni medvjed", "polarni medved", "bijeli medvjed", "beli medved", "polarni medo"], "pola": ["medvjed", "medved"]},
      {"p": "Šta povezuje svih devet odgovora?", "o": "Bijelo", "objasnjenje": "Kazablanka = „bijela kuća“ · Vajt i Blan znače „bijeli“ · Vajtsnejk = „bijela zmija“ · Mobi Dik je bijeli kit · Albion po bijelim liticama Dovera.", "prihvati": ["bijelo", "bijela", "bijeli", "belo", "bela", "beli", "bijela boja", "bela boja"], "ne": ["kuća", "crno", "crna", "crni"], "bodovi": 2}
    ]
  },
  {
    naziv: "Finale",
    opis: 'Svako pitanje nosi 4 boda. Džoker ne važi.',
    bezDzokera: true,
    pitanja: [
      {"p": "U kojoj državi je Liepaja, evropska prijestonica kulture 2027?", "o": "Letonija", "objasnjenje": "Liepaja je prijestonica kulture zajedno s portugalskom Evorom.", "prihvati": ["letonija", "latvija", "latvia"], "bodovi": 2},
      {"p": "Koje je najveće i najdublje Plitvičko jezero?", "o": "Kozjak", "objasnjenje": "Površina mu je oko 0,83 km², a dubina do 46 m.", "prihvati": ["kozjak"], "bodovi": 2},
      {"p": "Kako se pravim imenom zvao Aki Rahimovski, pjevač Parnog valjka?", "o": "Aleksandar", "objasnjenje": "Rođen je u Nišu 1955, a odrastao u Skoplju.", "prihvati": ["aleksandar", "aleksandra", "saša", "sasa"], "bodovi": 2},
      {"p": "Ko je režirao film „Lovac na jelene“ (1978)?", "o": "Majkl Čimino", "objasnjenje": "Film je dobio pet Oskara, među njima i za najbolji film.", "prihvati": ["čimino", "cimino", "majkl čimino", "michael cimino"], "bodovi": 2},
      {"p": "Uz koji egipatski grad je Dolina kraljeva?", "o": "Luksor", "objasnjenje": "Antička Teba; Dolina kraljeva je na zapadnoj obali Nila.", "prihvati": ["luksor", "luxor", "teba", "tebe"], "bodovi": 2}
    ]
  }
];
