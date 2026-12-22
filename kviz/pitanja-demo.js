// =====================================================================
// Kelt Pub kviz — DEMO set (nudi se SAMO u ?demo režimu, npr. na demo.html)
// Služi da se proba runda „Plus ili minus“ (ponuđeni odgovori: tačno +2, netačno −2).
// =====================================================================
export const NAZIV = 'Demo: Plus ili minus';
export const RUNDE = [
  {
    naziv: 'Plus ili minus',
    opis: 'Ponuđena su 4 odgovora — tapnite jedan. Tačno +2, netačno −2, bez odgovora 0. Džoker duplira i plus i minus.',
    pitanja: [
      { p: 'Koji je hemijski simbol za zlato?', ponudjeni: ['Ag', 'Au', 'Zn', 'Fe'], o: 'Au', objasnjenje: 'Od latinskog aurum.' },
      { p: 'Koliko srca ima hobotnica?', ponudjeni: ['1', '2', '3', '8'], o: '3' },
      { p: 'Koja planeta je najbliža Suncu?', ponudjeni: ['Venera', 'Merkur', 'Mars', 'Zemlja'], o: 'Merkur' },
      { p: 'Koliko igrača jedne ekipe je na terenu u fudbalu?', ponudjeni: ['9', '10', '11', '12'], o: '11' }
    ]
  },
  {
    naziv: 'Finale',
    opis: 'Svako pitanje nosi 4 boda. Džoker ne važi.',
    bezDzokera: true,
    pitanja: [
      { p: 'Koja rijeka protiče kroz Foču?', o: 'Drina', prihvati: ['drina', 'drinu'], bodovi: 2 }
    ]
  }
];
