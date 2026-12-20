// Izmišljeni set samo za snimanje ekrana reklame (promo/*.jpg). Za nove snimke privremeno dodaj u setovi.js: { id: 'p', naziv: 'Promo', fajl: './promo/pitanja-promo.js' }
export const RUNDE = [
  { naziv: 'Opšte znanje', pitanja: [
    { p: 'U kom gradu je Kelt Pub?', o: 'Foča', prihvati: ['foča'] },
    { p: 'Koliko nogu ima pauk?', o: '8', prihvati: ['8', 'osam'] },
    { p: 'Koji list je simbol Irske?', o: 'Djetelina', objasnjenje: 'Trolisna djetelina (shamrock) — po legendi je njom sveti Patrik objašnjavao Trojstvo.', prihvati: ['djetelina', 'detelina', 'trolist'] }
  ] },
  { naziv: 'Igre', bezDzokera: true, pitanja: [
    { tip: 'mojbroj', cilj: 524, brojevi: [5, 3, 7, 2, 25, 100], rjesenje: '5 × 100 + 25 − 3 + 2', bodovi: 2, trajanje: 90 },
    { tip: 'spojnice', naslov: 'Spoji životinju i mladunče', bodPoParu: 0.5, trajanje: 60,
      parovi: [['Krava', 'Tele'], ['Konj', 'Ždrijebe'], ['Ovca', 'Jagnje'], ['Koza', 'Jare'], ['Svinja', 'Prase'], ['Kokoš', 'Pile'], ['Pas', 'Štene'], ['Mačka', 'Mače']] },
    { tip: 'asocijacija', trajanje: 150,
      kolone: [
        { polja: ['Bombarder', 'Legija', 'Adam', 'Mačak'], rjesenje: 'Crno', prihvati: ['crno', 'crna', 'crni'] },
        { polja: ['Kraljica', 'Dugme', 'Lađa', 'Luk'], rjesenje: 'Bijelo', prihvati: ['bijelo', 'bijela', 'bijeli', 'belo'] },
        { polja: ['Biljka', 'Piće', 'Parket', 'Šećer'], rjesenje: 'Bambus', prihvati: ['bambus'] },
        { polja: ['Stolni tenis', 'Kompas', 'Korona', 'Barut'], rjesenje: 'Kina', prihvati: ['kina'] }
      ], konacno: 'Panda', prihvatiKonacno: ['panda'] },
    { tip: 'sef', sifra: [3, 5, 0, 1], trajanje: 90 }
  ] }
];
