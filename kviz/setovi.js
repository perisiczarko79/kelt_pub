// =====================================================================
// Kelt Pub kviz — setovi pitanja
// NOVI KVIZ: kopiraj sablon-kviza.js u novi fajl pitanja-6.js (pa pitanja-7.js …),
// popuni pitanja i sačuvaj. Panel ga sam pronađe i ponudi kao „Kviz 6“ —
// ovaj fajl se ne mijenja. Panel svaki kviz sam i provjeri (vidi provjeriSet).
// Brojevi moraju ići redom (6, 7, 8 …): traži se dok ne nedostanu dva zaredom.
// =====================================================================
const fajl = (n) => (n === 1 ? './pitanja.js' : `./pitanja-${n}.js`);

const cekaj = (ms) => new Promise((r) => setTimeout(r, ms));
async function stanjeFajla(f) {
  for (let i = 0; i < 4; i++) {
    if (i) await cekaj(i * 700);
    try {
      const r = await fetch(new URL(f, import.meta.url), { method: 'HEAD', cache: 'no-cache' });
      if (r.ok) return /javascript/i.test(r.headers.get('content-type') || '') ? 'ima' : 'nema';
      if (r.status === 404) return 'nema';
    } catch (e) { /* prekid veze: probaj ponovo */ }
  }
  return 'mreza';
}
// import koji padne zbog veze pregledač ponekad zapamti, zato drugi pokušaj ide s drugom adresom
async function uvezi(f) {
  let g;
  for (let i = 0; i < 3; i++) {
    try { return await import(i ? `${f}?p=${i}` : f); } catch (e) { g = e; if (e instanceof SyntaxError) throw e; await cekaj(700); }
  }
  throw g;
}
const citljiv = async (f) => { try { return (await fetch(new URL(f, import.meta.url), { cache: 'no-store' })).ok; } catch (e) { return false; } };

// Pronađi sve kvizove: { id, naziv, fajl, RUNDE } ili { …, greska } ako fajl ima grešku u pisanju.
export async function nadjiSetove() {
  const setovi = [];
  let promasaja = 0;
  for (let n = 1; n <= 60 && promasaja < 2; n++) {
    const f = fajl(n);
    // 404 = tog kviza nema; prekid interneta NIJE isto: probaj još 3 puta, pa javi panelu (mreza: true)
    const st = await stanjeFajla(f);
    if (st === 'mreza') { setovi.push({ id: String(n), naziv: `Kviz ${n}`, fajl: f, greska: 'nije se učitao (internet)', mreza: true }); break; }
    if (st === 'nema') { promasaja++; continue; }
    promasaja = 0;
    try {
      const m = await uvezi(f);
      setovi.push({ id: String(n), naziv: m.NAZIV || `Kviz ${n}`, fajl: f, RUNDE: m.RUNDE });
    } catch (e) {
      setovi.push({ id: String(n), naziv: `Kviz ${n}`, fajl: f, greska: String(e && e.message || e), mreza: !(e instanceof SyntaxError || e instanceof ReferenceError) && !(await citljiv(f)) });
    }
  }
  return setovi;
}
