// =====================================================================
// Kelt Pub kviz — SET 3 (pitanja i igre)
// Isti format kao pitanja.js — opis polja je tamo.
// =====================================================================

export const RUNDE = [
  {
    naziv: 'Opšte znanje',
    pitanja: [
      {"p": "Koji hemijski element ima simbol W?", "o": "Volfram", "prihvati": ["volfram", "wolfram", "tungsten"]},
      {"p": "U kojoj državi se nalazi drevni grad Petra, uklesan u stijene?", "o": "Jordan", "prihvati": ["jordan"]},
      {"p": "Ko je napisao roman „Majstor i Margarita“?", "o": "Mihail Bulgakov", "prihvati": ["bulgakov", "mihail bulgakov"]},
      {"p": "Kako se zove nauka koja proučava gljive?", "o": "Mikologija", "prihvati": ["mikologija"]},
      {"p": "Koji je jedini sisar sposoban za aktivan let, a ne samo za jedrenje?", "o": "Šišmiš", "prihvati": ["šišmiš", "sismis", "slijepi miš", "šišmiši"]},
      {"p": "Koje dvije vodene površine povezuje Gibraltarski moreuz? (svaka nosi pola boda)", "o": "Atlantski okean i Sredozemno more", "dijelovi": [["atlantski", "atlantik", "atlantsk"], ["sredozemno", "mediteran", "sredozemlje", "mediteransko"]]},
      {"p": "Koji je najveći organ ljudskog tijela?", "o": "Koža", "prihvati": ["koža", "koza"]},
      {"p": "Kako se zove najveća živuća vrsta guštera?", "o": "Komodski varan (komodo zmaj)", "prihvati": ["komodski varan", "komodo", "komodo zmaj", "varan"]},
      {"p": "U kojoj državi se nalazi najviši vodopad na svijetu, Anđeoski vodopad?", "o": "Venecuela", "prihvati": ["venecuela", "venezuela"]},
      {"p": "Koji hemijski element je nazvan po grčkoj riječi za Sunce?", "o": "Helijum", "prihvati": ["helijum", "helij", "helium"]}
    ]
  },
  {
    naziv: 'BiH i region',
    pitanja: [
      {"p": "U kom gradu je 1943. održano prvo zasjedanje ZAVNOBiH-a?", "o": "Mrkonjić Grad", "prihvati": ["mrkonjić grad", "mrkonjic grad", "mrkonjić", "varcar vakuf", "varcar"]},
      {"p": "U kom selu kod Travnika je rođen Ivo Andrić?", "o": "Dolac", "prihvati": ["dolac"]},
      {"p": "U kom selu u današnjoj Hrvatskoj je rođen Nikola Tesla?", "o": "Smiljan", "prihvati": ["smiljan"]},
      {"p": "Ko je komponovao „Marš na Drinu“?", "o": "Stanislav Binički", "prihvati": ["binički", "binicki", "stanislav binički"]},
      {"p": "Koje je jezero, računajući i vještačka, najveće po površini u BiH?", "o": "Buško jezero", "prihvati": ["buško", "busko", "buško jezero", "buskoblato", "buško blato"]},
      {"p": "Na kojoj rijeci je vodopad Kravica?", "o": "Trebižat", "prihvati": ["trebižat", "trebizat"]},
      {"p": "Kod kog grada se nalazi nekropola stećaka Radimlja?", "o": "Stolac", "prihvati": ["stolac", "stocu", "stoca", "stocem"]},
      {"p": "Na kojoj planini su Orlovačko i Donje bare jezero?", "o": "Zelengora", "prihvati": ["zelengora"]},
      {"p": "Kako se zvalo područje na kom je nastalo Sarajevo, po kom je nazvana i katolička nadbiskupija?", "o": "Vrhbosna", "prihvati": ["vrhbosna"]},
      {"p": "Kako se zove zaliv u Crnoj Gori koji se često naziva jedinim fjordom na Mediteranu?", "o": "Boka Kotorska", "prihvati": ["boka kotorska", "boka", "kotorski zaliv"]}
    ]
  },
  {
    naziv: "Igre 1",
    opis: "Prvi set igara iz Slagalice: Moj broj, Spojnice, Sef i Asocijacija — igraju se na telefonu, bodovi se računaju sami.",
    pitanja: [
      {"tip": "mojbroj", "cilj": 729, "brojevi": [3, 8, 6, 2, 15, 75], "rjesenje": "(6 + 75) × ((3 + 8) − 2)", "bodovi": 2, "trajanje": 90},
      {"tip": "spojnice", "naslov": "Spoji izumitelja i izum", "bodPoParu": 0.5, "trajanje": 60, "parovi": [["Tesla", "Naizmjenična struja"], ["Bel", "Telefon"], ["Gutenberg", "Štamparska presa"], ["Volta", "Baterija"], ["Braća Rajt", "Avion"], ["Benc", "Automobil"], ["Nobel", "Dinamit"], ["Edison", "Fonograf"]]},
      {"tip": "sef", "sifra": [3, 1, 4, 2], "trajanje": 90},
      {"tip": "asocijacija", "trajanje": 150, "kolone": [{"polja": ["Penjačica", "Šišarka", "Gorčina", "Žatec"], "rjesenje": "Hmelj", "prihvati": ["hmelj"]}, {"polja": ["Hrast", "Barut", "Bačvar", "Diogen"], "rjesenje": "Bure", "prihvati": ["bure", "bačva", "burad"]}, {"polja": ["More", "Brijanje", "Kupka", "Kapućino"], "rjesenje": "Pjena", "prihvati": ["pjena", "pena"]}, {"polja": ["Stolnjak", "Pjevaljka", "Konobar", "Račun"], "rjesenje": "Kafana", "prihvati": ["kafana", "birtija", "krčma", "gostionica"]}], "konacno": "Pivo", "prihvatiKonacno": ["pivo", "piva", "beer"]}
    ]
  },
  {
    naziv: 'Sport',
    pitanja: [
      {"p": "Koja teniserka je 1988. osvojila sva četiri Grend slema i olimpijsko zlato?", "o": "Štefi Graf", "prihvati": ["graf", "štefi graf", "steffi graf"]},
      {"p": "Koji brazilski fudbaler je nosio nadimak „Fenomen“?", "o": "Ronaldo (Nazario)", "prihvati": ["ronaldo", "ronaldo nazario", "nazario"], "ne": ["kristijano", "cristiano"]},
      {"p": "Kako se zove tehnika skoka u vis koju je proslavio Dik Fosberi?", "o": "Fosberi flop", "prihvati": ["fosberi flop", "fosbury flop", "flop", "fosberi"]},
      {"p": "Koji finski vozač Formule 1 je nosio nadimak „Iceman“?", "o": "Kimi Raikonen", "prihvati": ["raikonen", "räikkönen", "raikkonen", "kimi", "kimi raikonen"]},
      {"p": "Koje su dvije discipline olimpijskog dizanja tegova? (svaka nosi pola boda)", "o": "Trzaj i izbačaj", "dijelovi": [["trzaj"], ["izbačaj", "izbacaj"]]},
      {"p": "Koji košarkaš iz Šibenika je nosio nadimak „Mozart košarke“?", "o": "Dražen Petrović", "prihvati": ["petrović", "petrovic", "dražen petrović", "drazen"]},
      {"p": "Na kojoj visini (u metrima) je košarkaški obruč?", "o": "3,05 m", "prihvati": ["3,05", "3.05", "305", "3 05"]},
      {"p": "U kojoj državi je izmišljena odbojka?", "o": "SAD", "prihvati": ["sad", "amerika", "usa", "sjedinjene američke države", "sjedinjene drzave"]},
      {"p": "Na kom Grend slem turniru igrači moraju nositi bijelu opremu?", "o": "Vimbldon", "prihvati": ["vimbldon", "wimbledon"]},
      {"p": "Koliko rupa ima standardni golf teren?", "o": "18", "prihvati": ["18", "osamnaest"]}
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
      {"p": "Koji bend je 1973. objavio album „The Dark Side of the Moon“?", "o": "Pink Floyd", "prihvati": ["pink floyd", "pink flojd"]},
      {"p": "Ko je režirao film „Pakleni šund“ (Pulp Fiction)?", "o": "Kventin Tarantino", "prihvati": ["tarantino", "kventin tarantino", "quentin tarantino"]},
      {"p": "Ko u seriji „Breaking Bad“ igra Džesija Pinkmana?", "o": "Aron Pol", "prihvati": ["aron pol", "aaron paul", "pol"]},
      {"p": "Koji glumac je posthumno dobio Oskara za Džokera u filmu „Mračni vitez“?", "o": "Hit Ledžer", "prihvati": ["ledžer", "ledger", "hit ledžer", "heath ledger"]},
      {"p": "Na kom albumu Haustora iz 1985. se nalazi pjesma „Ena“?", "o": "Bolero", "prihvati": ["bolero"]},
      {"p": "Kako se zove izmišljeni kontinent na kom se odvija „Igra prijestolja“?", "o": "Vesteros", "prihvati": ["vesteros", "westeros"]},
      {"p": "Koji kompozitor je napisao „Četiri godišnja doba“?", "o": "Antonio Vivaldi", "prihvati": ["vivaldi", "antonio vivaldi"]},
      {"p": "Ko je bio pjevač grupe Nirvana?", "o": "Kurt Kobejn", "prihvati": ["kobejn", "cobain", "kurt kobejn", "kurt cobain"]},
      {"p": "Koji film je osvojio prvog Oskara za najbolji film, 1929. godine?", "o": "Krila (Wings)", "prihvati": ["krila", "wings"]},
      {"p": "Ko je bio pjevač sarajevskih Indexa?", "o": "Davorin Popović", "prihvati": ["davorin popović", "davorin", "popović", "popovic"]}
    ]
  },
  {
    naziv: 'Hrana, piće i pub',
    pitanja: [
      {"p": "Od koje žitarice se pravi japanski sake?", "o": "Pirinač", "prihvati": ["pirinač", "pirinča", "riža", "riza", "rice"]},
      {"p": "Koja država je najveći proizvođač kafe na svijetu?", "o": "Brazil", "prihvati": ["brazil"]},
      {"p": "Iz koje francuske pokrajine mora doći pjenušavo vino da bi se smjelo zvati šampanjac?", "o": "Šampanja", "prihvati": ["šampanja", "sampanja", "champagne"]},
      {"p": "Koji koktel se pravi od ruma, limete, mente, šećera i soda vode?", "o": "Mohito", "prihvati": ["mohito", "mojito"]},
      {"p": "Koje žestoko piće ide u Negroni, uz kampari i crveni vermut?", "o": "Džin", "prihvati": ["džin", "dzin", "gin"]},
      {"p": "Koji začin se dobija od osušenih cvjetnih pupoljaka tropskog drveta?", "o": "Klinčić", "prihvati": ["klinčić", "klincic", "karanfilić", "karanfilic"]},
      {"p": "Koji italijanski desert u nazivu znači „podigni me“?", "o": "Tiramisu", "prihvati": ["tiramisu", "tiramisù"]},
      {"p": "Koja vrsta piva fermentiše na višim temperaturama — ale ili lager?", "o": "Ale", "prihvati": ["ale", "ejl", "el"]},
      {"p": "Od koje mahunarke se pravi humus?", "o": "Leblebija (slanutak)", "prihvati": ["leblebija", "leblebije", "slanutak", "naut"]},
      {"p": "Koji začin je unutrašnja kora drveta i često ide u kuvano vino?", "o": "Cimet", "prihvati": ["cimet"]}
    ]
  },
  {
    naziv: "Igre 2",
    opis: "Drugi set igara iz Slagalice: Moj broj, Spojnice, Asocijacija i Sef — igraju se na telefonu, bodovi se računaju sami.",
    pitanja: [
      {"tip": "mojbroj", "cilj": 461, "brojevi": [5, 9, 1, 7, 10, 100], "rjesenje": "(100 × (5 − 1)) + ((7 × 10) − 9)", "bodovi": 2, "trajanje": 90},
      {"tip": "spojnice", "naslov": "Spoji rijeku i vodu u koju se ulijeva", "bodPoParu": 0.5, "trajanje": 60, "parovi": [["Neretva", "Jadransko more"], ["Dunav", "Crno more"], ["Volga", "Kaspijsko jezero"], ["Nil", "Sredozemno more"], ["Temza", "Sjeverno more"], ["Amazon", "Atlantski okean"], ["Gang", "Bengalski zaliv"], ["Jordan", "Mrtvo more"]]},
      {"tip": "asocijacija", "trajanje": 150, "kolone": [{"polja": ["Život", "Prijatelj", "Izložba", "Kost"], "rjesenje": "Pas", "prihvati": ["pas", "psi", "kuče"]}, {"polja": ["Svjedok", "Ljekar", "Vojnik", "Predsjednik"], "rjesenje": "Zakletva", "prihvati": ["zakletva", "zakletve", "zakleti"]}, {"polja": ["Tajni", "Matičar", "Vjenčanje", "Razvod"], "rjesenje": "Brak", "prihvati": ["brak", "brakovi"]}, {"polja": ["Sveti", "Spomenik", "Cvijeće", "Mjesto"], "rjesenje": "Grob", "prihvati": ["grob", "groblje", "grobovi"]}], "konacno": "Vjernost", "prihvatiKonacno": ["vjernost", "vernost", "odanost", "vjeran"]},
      {"tip": "sef", "sifra": [0, 2, 2, 5], "trajanje": 90}
    ]
  },
  {
    naziv: 'Runda veza',
    opis: 'Svih devet odgovora ima nešto zajedničko. Zadnje pitanje — šta ih povezuje — nosi 4 boda.',
    pitanja: [
      {"p": "Kako se zove Šekspirova drama o ostarjelom vladaru i njegove tri kćeri?", "o": "Kralj Lir", "prihvati": ["kralj lir", "king lear", "lir"]},
      {"p": "Kako se zove Diznijev crtani film o lavu Simbi?", "o": "Kralj lavova", "prihvati": ["kralj lavova", "lion king", "the lion king"]},
      {"p": "Kako se zove treći dio Tolkinovog „Gospodara prstenova“?", "o": "Povratak kralja", "prihvati": ["povratak kralja", "return of the king"]},
      {"p": "Koja šahovska figura se mora zaštititi da se ne izgubi partija?", "o": "Kralj", "prihvati": ["kralj"]},
      {"p": "Kako se zove film iz 2010. o mucanju britanskog kralja Džordža VI?", "o": "Kraljev govor", "prihvati": ["kraljev govor", "the king's speech", "kings speech"]},
      {"p": "Koji grad u Srbiji je dobio ime po krunisanju kralja Milana Obrenovića u manastiru Žiča?", "o": "Kraljevo", "prihvati": ["kraljevo"]},
      {"p": "Kako se zove junak narodnih pjesama, sin kralja Vukašina?", "o": "Kraljević Marko", "prihvati": ["kraljević marko", "marko kraljević", "kraljevic marko", "marko kraljevic"]},
      {"p": "Kako se zove druga po veličini vrsta pingvina?", "o": "Kraljevski pingvin", "prihvati": ["kraljevski pingvin", "kraljevski", "king penguin"]},
      {"p": "Kako se zove najduža otrovna zmija na svijetu?", "o": "Kraljevska kobra", "prihvati": ["kraljevska kobra", "king cobra"]},
      {"p": "Šta povezuje svih devet odgovora?", "o": "Kralj", "prihvati": ["kralj", "kraljevi", "king"], "bodovi": 2}
    ]
  },
  {
    naziv: 'Finale',
    opis: 'Svako pitanje nosi 4 boda. Džoker ne važi.',
    bezDzokera: true,
    pitanja: [
      {"p": "Kako se zove najmanja kost u ljudskom tijelu?", "o": "Uzengija (stremen)", "prihvati": ["uzengija", "stremen", "stapes", "stremenac"], "bodovi": 2},
      {"p": "Koji je najviši vrh Afrike?", "o": "Kilimandžaro", "prihvati": ["kilimandžaro", "kilimandzaro", "kilimanjaro", "kibo", "uhuru"], "bodovi": 2},
      {"p": "Koja planeta Sunčevog sistema se okreće „na boku“, s osom nagnutom oko 98°?", "o": "Uran", "prihvati": ["uran", "uranus"], "bodovi": 2},
      {"p": "Koje godine je potonuo Titanik?", "o": "1912", "prihvati": ["1912"], "bodovi": 2},
      {"p": "Koliko zuba ima odrastao čovjek s umnjacima?", "o": "32", "prihvati": ["32", "trideset dva", "tridesetdva"], "bodovi": 2}
    ]
  }
];
