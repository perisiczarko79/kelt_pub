// =====================================================================
// ŠABLON ZA NOVI KVIZ — prazna ljuštura; logika (bodovi, igre, TV, panel) radi sama.
//
// OVAJ FAJL JE SAMO OPIS FORMATA. Popunjen kviz NE stavljati u repo: repo je
// javan i svako može pročitati odgovore, čak i kad se fajl poslije obriše.
//
// 1. Pitanja se slažu u fajl kviz-N.json (N = broj kviza), van repoa:
//    { "kviz": N, "naziv": "Kviz N", "runde": [ … isto što i RUNDE ispod … ] }
// 2. U panelu: „Uvezi kviz“ → izaberi fajl → „Provjeri i uvezi“.
// 3. Ako nešto fali ili ne valja, panel napiše tačno koja runda i koje pitanje.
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
//   bodovi: 2                    — dvostruko pitanje (inače 1); sistem sve množi sa 2 (MNOZILAC), pa ekipe vide 4 odnosno 2 boda
//   objasnjenje: '…'             — kratko objašnjenje ispod tačnog odgovora
//
// IGRE:
//   Moj broj:   cilj (npr. 524), brojevi: 6 brojeva (4 jednocifrena, 10/15/20, 25/50/75/100),
//               rjesenje: kako se dobija (za prikaz) — panel provjeri da se cilj zaista može dobiti
//   Spojnice:   naslov („Spoji pisca i junaka“), 8 parova ['lijevo', 'desno']
//   Plus ili minus: obično pitanje s ponudjeni: ['A', 'B', 'C', 'D'] — o mora biti jedan od njih
//               (tačno +2, netačno −2, bez odgovora 0; bonus za brzinu važi; džoker duplira i minus)
//               npr. {"p": "Koliko srca ima hobotnica?", "ponudjeni": ["1", "2", "3", "8"], "o": "3"}
//   Sef:        sifra: 4 broja od 0 do 5 — 0 smajli, 1 tref, 2 pik, 3 srce, 4 karo, 5 zvijezda (mogu se ponavljati)
//   Asocijacija: 4 kolone × 4 polja + rješenje kolone, i konačno rješenje
//               (po želji prihvati: […] za kolonu i prihvatiKonacno: […])
//   trajanje = sekundi za igru (može se izostaviti)
//
// Runda s igrama i Runda veza ne primaju džoker. Ostale se isključuju s bezDzokera: true (pivo i finale).
// Redoslijed: dvije oblasti → Igre 1 → oblast → pivo → dvije oblasti → Igre 2 → runda veza → finale.
// =====================================================================
export const NAZIV = ''; // po želji, npr. 'Kviz 6 — Božićni'; prazno = „Kviz N“

export const RUNDE = [
  {
    naziv: 'Oblast 1',
    pitanja: [
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' }
    ]
  },
  {
    naziv: 'Oblast 2',
    pitanja: [
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' }
    ]
  },
  {
    naziv: 'Igre 1',
    opis: 'Prvi set igara iz Slagalice: Moj broj, Spojnice, Sef i Asocijacija — igraju se na telefonu, bodovi se računaju sami.',
    pitanja: [
      { tip: 'mojbroj', cilj: 0, brojevi: [], rjesenje: '', bodovi: 2, trajanje: 90 },
      { tip: 'spojnice', naslov: '', bodPoParu: 0.5, trajanje: 60, parovi: [
        ['', ''], ['', ''], ['', ''], ['', ''], ['', ''], ['', ''], ['', ''], ['', '']
      ] },
      { tip: 'sef', sifra: [], trajanje: 90 },
      { tip: 'asocijacija', trajanje: 150, konacno: '', kolone: [
        { polja: ['', '', '', ''], rjesenje: '' },
        { polja: ['', '', '', ''], rjesenje: '' },
        { polja: ['', '', '', ''], rjesenje: '' },
        { polja: ['', '', '', ''], rjesenje: '' }
      ] }
    ]
  },
  {
    naziv: 'Oblast 3',
    pitanja: [
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' }
    ]
  },
  {
    naziv: 'Natoči pivo za ekipu',
    opis: 'Pauza za šank: svaka ekipa jednom toči pivo na telefonu — pivo do zlatne linije, pjena do ruba. Najbolje natočeno pivo dobija turu na račun kuće! Bez bodova u kvizu.',
    bezDzokera: true,
    pitanja: [{ tip: 'pivo', trajanje: 75 }]
  },
  {
    naziv: 'Oblast 4',
    pitanja: [
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' }
    ]
  },
  {
    naziv: 'Oblast 5',
    pitanja: [
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' }
    ]
  },
  {
    naziv: 'Igre 2',
    opis: 'Drugi set igara iz Slagalice: Moj broj, Spojnice, Sef i Asocijacija — igraju se na telefonu, bodovi se računaju sami.',
    pitanja: [
      { tip: 'mojbroj', cilj: 0, brojevi: [], rjesenje: '', bodovi: 2, trajanje: 90 },
      { tip: 'spojnice', naslov: '', bodPoParu: 0.5, trajanje: 60, parovi: [
        ['', ''], ['', ''], ['', ''], ['', ''], ['', ''], ['', ''], ['', ''], ['', '']
      ] },
      { tip: 'sef', sifra: [], trajanje: 90 },
      { tip: 'asocijacija', trajanje: 150, konacno: '', kolone: [
        { polja: ['', '', '', ''], rjesenje: '' },
        { polja: ['', '', '', ''], rjesenje: '' },
        { polja: ['', '', '', ''], rjesenje: '' },
        { polja: ['', '', '', ''], rjesenje: '' }
      ] }
    ]
  },
  {
    naziv: 'Runda veza',
    opis: 'Odgovori 1–9 imaju nešto zajedničko; deseto pitanje traži tu vezu.',
    pitanja: [
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: '', o: '' },
      { p: 'Šta povezuje svih devet odgovora?', o: '', bodovi: 2 },
      { p: '', o: '' }
    ]
  },
  {
    naziv: 'Finale',
    opis: 'Svako pitanje nosi 4 boda. Džoker ne važi.',
    bezDzokera: true,
    pitanja: [
      { p: '', o: '', bodovi: 2 },
      { p: '', o: '', bodovi: 2 },
      { p: '', o: '', bodovi: 2 },
      { p: '', o: '', bodovi: 2 },
      { p: '', o: '', bodovi: 2 }
    ]
  }
];
