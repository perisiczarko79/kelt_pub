// =====================================================================
// Kelt Pub kviz — setovi pitanja
// Kvizovi 1, 2, 3 i 5 su fajlovi pitanja.js … pitanja-5.js (odigrani, smiju biti javni).
// KVIZ 4 (još nije igran) I NOVI KVIZOVI (6, 7 …) SE NE STAVLJAJU U REPO: uvoze se u panelu („Uvezi kviz“) i stoje u bazi
// (kvizPitanja/{kvizId}/{broj}), gdje ih čita samo prijavljeni voditelj. Panel svaki kviz sam provjeri (provjeriSet).
// =====================================================================
import { DEMO, SOLO, baza, P } from './kviz-zajednicko.js';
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

// ---------- uvezeni kvizovi (baza) ----------
// U bazi je jedan tekst (JSON), pa se nizovi vraćaju tačno kakvi su uvezeni.
const raspakuj = (id, v) => {
  try { return { id, naziv: v.naziv || `Kviz ${id}`, fajl: `uvezeni kviz ${id}`, uvezen: true, RUNDE: JSON.parse(v.tekst) }; }
  catch (e) { return { id, naziv: `Kviz ${id}`, fajl: `uvezeni kviz ${id}`, uvezen: true, greska: 'podaci u bazi su oštećeni — uvezi ga ponovo' }; }
};
async function izBaze() {
  const db = await baza();
  for (let i = 0; i < 4; i++) {
    if (i) await cekaj(i * 700);
    try {
      const v = await Promise.race([db.procitaj(P.pitanja()), cekaj(10000).then(() => { throw new Error('istek'); })]);
      return Object.keys(v || {}).sort((a, b) => a - b).filter((k) => v[k]).map((k) => raspakuj(k, v[k]));
    } catch (e) {
      if (/permission/i.test(`${e && e.code} ${e && e.message}`)) return [{ id: 'baza', naziv: 'Uvezeni kvizovi', fajl: 'baza', greska: 'baza ne dozvoljava čitanje pitanja (provjeri pravila u Firebase konzoli)' }];
    }
  }
  // prekid interneta: panel ne smije raditi bez kviza koji se možda baš igra
  return [{ id: 'baza', naziv: 'Uvezeni kvizovi', fajl: './kviz-zajednicko.js', greska: 'nije se učitalo (internet)', mreza: true }];
}

// Tekst fajla kviz-N.json → { broj, naziv, runde } ili Error s porukom za voditelja
export function procitajUvoz(tekst) {
  const t = String(tekst || '').trim().replace(/^\uFEFF/, '');
  if (!t) throw new Error('Nema teksta. Izaberi fajl ili zalijepi cijeli tekst kviza.');
  let v; try { v = JSON.parse(t); } catch (e) { throw new Error('Tekst nije cijeli ili je promijenjen pri kopiranju. Najsigurnije je izabrati fajl.'); }
  const broj = Number(v && v.kviz);
  if (!Number.isInteger(broj) || broj < 4 || broj === 5 || broj > 999) throw new Error('Broj kviza mora biti 4, 6 ili veći (1, 2, 3 i 5 su već na sajtu).');
  if (!Array.isArray(v.runde) || !v.runde.length) throw new Error('U tekstu nema rundi.');
  return { broj, naziv: typeof v.naziv === 'string' && v.naziv.trim() ? v.naziv.trim().slice(0, 60) : `Kviz ${broj}`, runde: v.runde };
}

// Pronađi sve kvizove: { id, naziv, fajl, RUNDE } ili { …, greska } ako fajl ima grešku u pisanju.
export async function nadjiSetove() {
  const setovi = [];
  let promasaja = 0;
  // solo.html: skida se samo kviz koji je igrač izabrao; pitanja za naredne kvizove ne smiju na telefon gosta
  let prvi = 1, zadnji = 60;
  if (new URLSearchParams(location.search).get('demo') === 'solo') {
    prvi = 1; try { prvi = parseInt(sessionStorage.getItem('kviz-set')) || 1; } catch (e) {}
    zadnji = prvi;
  }
  for (let n = prvi; n <= zadnji && promasaja < 2; n++) {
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
      const uPisanju = e instanceof SyntaxError || e instanceof ReferenceError;
      // fajl se čita, a import je pao: pregledač je zapamtio prekid — još jednom, s potpuno novom adresom,
      // da se dobar kviz zbog trenutnog prekida ne proglasi „greškom u pisanju“ (panel bi ga izbacio)
      let m = null;
      if (!uPisanju && (await citljiv(f))) { try { m = await import(`${f}?p=${Date.now()}`); } catch (e2) { e = e2; } }
      if (m) setovi.push({ id: String(n), naziv: m.NAZIV || `Kviz ${n}`, fajl: f, RUNDE: m.RUNDE });
      else setovi.push({ id: String(n), naziv: `Kviz ${n}`, fajl: f, greska: String(e && e.message || e), mreza: !uPisanju && !(await citljiv(f)) });
    }
  }
  if (!SOLO && !setovi.some((x) => x.mreza)) setovi.push(...(await izBaze()).filter((x) => !setovi.some((y) => y.id === x.id)));
  setovi.sort((x, y) => (parseInt(x.id) || 1e9) - (parseInt(y.id) || 1e9)); // uvezeni Kviz 4 dolazi između 3 i 5
  // samo u demo režimu: kratki probni kviz s rundom „Plus ili minus“ (na pravoj igri se ne nudi)
  if (DEMO) {
    try { const m = await import('./pitanja-demo.js'); setovi.push({ id: 'demo', naziv: m.NAZIV, fajl: './pitanja-demo.js', RUNDE: m.RUNDE }); } catch (e) { /* nema demo fajla */ }
  }
  return setovi;
}

// Jedan kviz po broju, svježe skinut (panel ga traži kad aktivna igra koristi kviz koji se pri učitavanju nije skinuo)
export async function ucitajSet(id) {
  const n = parseInt(id); if (!(n >= 1)) return null;
  if (n > 3 && !SOLO) { const x = (await izBaze()).find((s) => s.id === String(n)); if (x) return x.RUNDE ? x : null; }
  try { const m = await import(`${fajl(n)}?p=${Date.now()}`); return m.RUNDE ? { id: String(n), RUNDE: m.RUNDE } : null; } catch (e) { return null; }
}
