// =====================================================================
// Kelt Pub kviz — setovi pitanja
// NOVI KVIZ: kopiraj sablon-kviza.js u novi fajl pitanja-6.js (pa pitanja-7.js …),
// popuni pitanja i sačuvaj. Panel ga sam pronađe i ponudi kao „Kviz 6“ —
// ovaj fajl se ne mijenja. Panel svaki kviz sam i provjeri (vidi provjeriSet).
// Brojevi moraju ići redom (6, 7, 8 …): traži se dok ne nedostanu dva zaredom.
// =====================================================================
import { DEMO } from './kviz-zajednicko.js';
const fajl = (n) => (n === 1 ? './pitanja.js' : `./pitanja-${n}.js`);

// Pronađi sve kvizove: { id, naziv, fajl, RUNDE } ili { …, greska } ako fajl ima grešku u pisanju.
export async function nadjiSetove() {
  const setovi = [];
  let promasaja = 0;
  for (let n = 1; n <= 60 && promasaja < 2; n++) {
    const f = fajl(n);
    let postoji = true;
    try { const r = await fetch(new URL(f, import.meta.url), { method: 'HEAD', cache: 'no-cache' }); postoji = r.ok && /javascript/i.test(r.headers.get('content-type') || ''); } catch (e) { postoji = false; }
    if (!postoji) { promasaja++; continue; }
    promasaja = 0;
    try {
      const m = await import(f);
      setovi.push({ id: String(n), naziv: m.NAZIV || `Kviz ${n}`, fajl: f, RUNDE: m.RUNDE });
    } catch (e) {
      setovi.push({ id: String(n), naziv: `Kviz ${n}`, fajl: f, greska: String(e && e.message || e) });
    }
  }
  // samo u demo režimu: kratki probni kviz s rundom „Plus ili minus“ (na pravoj igri se ne nudi)
  if (DEMO) {
    try { const m = await import('./pitanja-demo.js'); setovi.push({ id: 'demo', naziv: m.NAZIV, fajl: './pitanja-demo.js', RUNDE: m.RUNDE }); } catch (e) { /* nema demo fajla */ }
  }
  return setovi;
}
