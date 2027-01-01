// =====================================================================
// Kelt Pub kviz — zajednički kod (Firebase Realtime Database + demo režim)
// =====================================================================
// Firebase podaci su već upisani (projekat kelt-pub-menu-2df61, kao KlikHub).
// Za probu bez Firebasea dodaj ?demo na kraj adrese (npr. voditelj.html?demo).
// =====================================================================

export const CONFIG = {
  kvizId: 'kelt',            // naziv kviza u bazi (kvizAktivna/kelt)
  pinVoditelja: '1234',      // samo za ?demo i solo; na pravom kvizu se ulazi emailom i lozinkom (Firebase)
  // Firebase nalog koji smije voditi kviz i čitati pitanja iz baze. UID nije tajna; isti stoji i u pravila-baze.json
  voditeljUid: 'J2tgvEp222S7m0P4eIT80abxvKA3',
  trajanjePitanja: 30,       // sekundi po pitanju (voditelj može mijenjati)
  cuvajDana: 30,             // igre starije od ovoga se brišu (sažetak ostaje u arhivi)
  firebase: {
    // isti projekat kao KlikHub (preuzeto iz kelt_pub/index.html)
    apiKey: 'AIzaSyALY3oKvPW_mDZiaBl0EdFCkTjd6fqwisQ',
    authDomain: 'kelt-pub-menu-2df61.firebaseapp.com',
    databaseURL: 'https://kelt-pub-menu-2df61-default-rtdb.europe-west1.firebasedatabase.app',
    projectId: 'kelt-pub-menu-2df61',
    storageBucket: 'kelt-pub-menu-2df61.firebasestorage.app'
  }
};

const fb = CONFIG.firebase;
export const DEMO =
  new URLSearchParams(location.search).has('demo') ||
  !fb.apiKey || fb.apiKey === 'UPISI' ||
  !fb.databaseURL || fb.databaseURL === 'UPISI';
// solo.html (?demo=solo): jedan igrač, bez voditelja. Sve ostaje u tom tabu (sessionStorage), pa ne dira ni demo ni
// podešavanja pravog panela na istom telefonu. Bonusa za brzinu nema jer nema protivnika.
export const SOLO = DEMO && new URLSearchParams(location.search).get('demo') === 'solo';
const spremiste = () => (SOLO ? sessionStorage : localStorage);

// ---------- putanje u bazi ----------
export const P = {
  aktivna: () => `kvizAktivna/${CONFIG.kvizId}`,
  pitanja: () => `kvizPitanja/${CONFIG.kvizId}`, // uvezeni kvizovi: samo prijavljeni voditelj
  nacrti: () => `kvizPitanja/${CONFIG.kvizId}_nacrt`,    // kvizovi koji čekaju pregled (još nisu u panelu)
  pregledi: () => `kvizPitanja/${CONFIG.kvizId}_pregled`, // ocjene Dobro / Mijenjaj po pitanju
  igra: (g) => `kvizIgre/${g}`,
  stanje: (g) => `kvizIgre/${g}/stanje`,
  ekipe: (g) => `kvizIgre/${g}/ekipe`,
  odgovori: (g) => `kvizIgre/${g}/odgovori`,
  ocjene: (g) => `kvizIgre/${g}/ocjene`,
  dzokeri: (g) => `kvizIgre/${g}/dzokeri`,
  izlasci: (g) => `kvizIgre/${g}/izlasci`,
  skrivene: (g) => `kvizIgre/${g}/skrivene`,
  poredak: (g) => `kvizIgre/${g}/poredak`,
  indeks: () => `kvizIndeks/${CONFIG.kvizId}`,       // spisak igara s vremenom početka (za čišćenje)
  arhiva: () => `kvizArhiva/${CONFIG.kvizId}`,       // trajni sažeci večeri
  memorija: () => `kvizMemorija/${CONFIG.kvizId}`,   // pitanja koja niko nije znao i uspješnost po igri: samo prijavljeni voditelj
  // asocijacija (svaka ekipa svoja tabla)
  zahtjevi: (g) => `kvizIgre/${g}/zahtjevi`,   // ekipa traži polje
  polja: (g) => `kvizIgre/${g}/polja`,         // voditelj šalje sadržaj polja samo toj ekipi
  pokusaji: (g) => `kvizIgre/${g}/pokusaji`,   // ekipa pogađa kolonu ili konačno
  presude: (g) => `kvizIgre/${g}/presude`,     // voditelj označi obrađen pokušaj
  rijeseno: (g) => `kvizIgre/${g}/rijeseno`,   // tačno riješene kolone / konačno
  brzina: (g) => `kvizIgre/${g}/brzina`,      // igre: vrijeme za bonus {v} ili gotov bonus asocijacije {b}
  pocetci: (g) => `kvizIgre/${g}/pocetci`,    // kad je pitanje (zadnji put) pokrenuto
  kazne: (g) => `kvizIgre/${g}/kazne`          // do kada je tabla zaključana
};

// ---------- pomoćne funkcije za objekte ----------
function dijelovi(path) { return String(path).split('/').filter(Boolean); }
function uzmi(obj, path) {
  let o = obj;
  for (const k of dijelovi(path)) { if (o == null || typeof o !== 'object') return null; o = o[k]; }
  return o === undefined ? null : o;
}
function upisi(obj, path, val) {
  const d = dijelovi(path);
  let o = obj;
  for (let i = 0; i < d.length - 1; i++) {
    if (o[d[i]] == null || typeof o[d[i]] !== 'object') { if (val == null) return; o[d[i]] = {}; }
    o = o[d[i]];
  }
  const zadnji = d[d.length - 1];
  if (val == null) delete o[zadnji]; else o[zadnji] = val;
}
const klon = (v) => (v == null ? null : JSON.parse(JSON.stringify(v)));

// najviši prozor iste stranice (demo.html sa okvirima); preko tuđeg domena ne ide
function najvisiProzor() {
  let w = window;
  try { while (w.parent !== w && w.parent.document) w = w.parent; } catch (e) {}
  return w;
}

// ---------- demo baza ----------
// Dijeli stanje između tabova (localStorage) i između okvira iste stranice (demo.html).
function lokalnaBaza() {
  const K = 'kviz-demo-baza';
  const citaj = () => { try { return JSON.parse(spremiste().getItem(K)) || {}; } catch (e) { return {}; } };
  const vrh = najvisiProzor();
  if (!vrh.__kvizDemo) {
    const z = citaj();
    vrh.__kvizDemo = { s: z.s || {}, t: z.t || 0, slusaci: new Set() };
  }
  const D = vrh.__kvizDemo;
  const obavijesti = () => D.slusaci.forEach((l) => {
    try { l.cb(klon(uzmi(D.s, l.path))); } catch (e) { console.error(e); }
  });
  const sacuvaj = () => {
    D.t = Math.max(Date.now(), D.t + 1);
    try { spremiste().setItem(K, JSON.stringify({ t: D.t, s: D.s })); } catch (e) {}
    obavijesti();
  };
  // promjene iz drugih tabova; okviri iste stranice dijele D pa njihove (starije) poruke preskačemo
  window.addEventListener('storage', (e) => {
    if (e.key !== K) return;
    let z; try { z = JSON.parse(e.newValue) || {}; } catch (er) { return; }
    if (!z.t || z.t <= D.t) return;
    D.s = z.s || {}; D.t = z.t;
    obavijesti();
  });
  const moji = new Set();
  window.addEventListener('pagehide', () => moji.forEach((l) => D.slusaci.delete(l)));
  return {
    slusaj(path, cb) {
      const l = { path, cb }; D.slusaci.add(l); moji.add(l);
      setTimeout(() => { if (D.slusaci.has(l)) cb(klon(uzmi(D.s, path))); }, 0);
      return () => { D.slusaci.delete(l); moji.delete(l); };
    },
    async postavi(path, val) { upisi(D.s, path, klon(val)); sacuvaj(); },
    async azuriraj(path, obj) { for (const k in obj) upisi(D.s, `${path}/${k}`, klon(obj[k])); sacuvaj(); },
    async obrisi(path) { upisi(D.s, path, null); sacuvaj(); },
    async procitaj(path) { return klon(uzmi(D.s, path)); },
    otkucaj(path, obj, novo) { return novo ? this.postavi(path, obj) : this.azuriraj(path, obj); },
    uskladi() {},
    naPomak() {},
    sad: () => Date.now()
  };
}

// ---------- sat ----------
// Svi uređaji (panel, TV, telefoni) računaju po vremenu servera. Svako vrijeme servera koje stigne (uzorak) već malo kasni,
// jer je putovalo kroz mrežu, pa pravo vrijeme ne može biti iza njega: važi uzorak koji pokaže najkasnije vrijeme.
// Firebase sam mjeri samo pri spajanju: ako je baš tad veza bila spora, uređaj ostane iza ostalih i pokazuje više vremena
// (npr. TV 13 s, a telefon 6 s). Zato svako pitanje i otkucaji panela nose novo vrijeme servera (stanje.satServera).
// Između uzoraka broji štoperica (performance.now), da promjena sata na uređaju usred kviza ne pomjeri vrijeme pitanja.
export function napraviSat(sistem = () => Date.now(), stoperica = () => performance.now()) {
  let pomak = sistem() - stoperica(); // vrijeme servera − štoperica
  let zadnji = null;                  // zadnji uzorak; isti ne govori ništa novo
  let odSistema = 0;                  // koliko je vrijeme servera ispred sistemskog sata uređaja
  let budjenje = false;               // vrijeme je nadoknađeno po sistemskom satu, pa ga treba brže provjeriti
  let provjera = null;                // uzorci zaredom koji kažu da je sat ispred
  const javi = [];
  const zapamti = () => { odSistema = stoperica() + pomak - sistem(); };
  return {
    sad: () => Math.round(stoperica() + pomak),
    naPomak(cb) { javi.push(cb); },
    uzorak(vrijeme) {
      if (typeof vrijeme !== 'number' || !(vrijeme > 0) || vrijeme === zadnji) return;
      const prvi = zadnji === null, t = stoperica(), p = vrijeme - t, d = p - pomak;
      zadnji = vrijeme;
      if (prvi) { pomak = p; budjenje = false; zapamti(); return; }
      if (d > 0) { pomak = p; budjenje = false; provjera = null; javi.forEach((cb) => cb(d)); return; }
      // osigurač: ako je sat ipak ispred, a pokaže to više uzoraka zaredom, vraća se nazad
      if (!provjera) provjera = { n: 0, max: -Infinity, od: t };
      provjera.n++; provjera.max = Math.max(provjera.max, p);
      const [uzoraka, trajanje, razlika] = budjenje ? [3, 6000, 500] : [8, 28000, 5000]; // strogo, da loša veza ne vrati ispravan sat
      if (provjera.n < uzoraka || t - provjera.od < trajanje) return;
      if (pomak - provjera.max > razlika) pomak = provjera.max;
      budjenje = false; provjera = null;
    },
    // dok telefon spava štoperica može stajati, pa se poslije buđenja vrijeme nadoknadi po sistemskom satu
    spava: zapamti,
    budan() {
      const p = sistem() + odSistema - stoperica();
      if (p - pomak > 500) { pomak = p; budjenje = true; provjera = null; }
    }
  };
}

// ---------- Firebase baza ----------
const FBV = '10.12.2';
const fbModul = (ime) => import(`https://www.gstatic.com/firebasejs/${FBV}/firebase-${ime}.js`);
let _app = null;
// svoje ime aplikacije: prijava za kviz je odvojena od prijave na digitalni meni na istom telefonu
const fbApp = ({ initializeApp }) => _app || (_app = initializeApp(CONFIG.firebase, 'kelt-kviz'));

// Prijava voditelja (samo panel). Poziva se prije baza(), pa baza od početka radi kao prijavljen korisnik.
export async function prijavaVoditelja() {
  let a, auth;
  try {
    const [m, x] = await Promise.all([fbModul('app'), fbModul('auth'), fbModul('database')]);
    a = x; auth = a.getAuth(fbApp(m));
  } catch (e) {
    if (window.kvizCuvar) { window.kvizCuvar.mreza(`https://www.gstatic.com/firebasejs/${FBV}/firebase-auth.js`); return new Promise(() => {}); }
    throw e;
  }
  await auth.authStateReady();
  const moj = () => !!auth.currentUser && auth.currentUser.uid === CONFIG.voditeljUid;
  return {
    prijavljen: moj,
    async prijavi(email, lozinka) {
      await a.signInWithEmailAndPassword(auth, email, lozinka);
      if (!moj()) { await a.signOut(auth); throw Object.assign(new Error('nalog'), { code: 'kviz/pogresan-nalog' }); }
    },
    zaboravljena: (email) => a.sendPasswordResetEmail(auth, email),
    odjavi: () => a.signOut(auth)
  };
}

async function firebaseBaza() {
  // oba modula odjednom (ne jedan pa drugi) — brže na slabom internetu
  const [m, f] = await Promise.all([fbModul('app'), fbModul('database')]);
  const app = fbApp(m);
  const d = f.getDatabase(app);
  const sat = napraviSat();
  f.onValue(f.ref(d, '.info/serverTimeOffset'), (s) => { if (s.val()) sat.uzorak(Date.now() + s.val()); });
  document.addEventListener('visibilitychange', () => (document.hidden ? sat.spava() : sat.budan()));
  let ceka = 0; // upisi s vremenom servera koje server još nije potvrdio
  return {
    slusaj: (path, cb) => f.onValue(f.ref(d, path), (s) => cb(s.val())),
    postavi: (path, val) => f.set(f.ref(d, path), val),
    azuriraj: (path, obj) => f.update(f.ref(d, path), obj),
    obrisi: (path) => f.remove(f.ref(d, path)),
    procitaj: async (path) => (await f.get(f.ref(d, path))).val(),
    // upis stanja koji nosi i vrijeme servera (samo panel); kad server potvrdi upis, po istom vremenu se uskladi i sat panela
    async otkucaj(path, obj, novo) {
      const nosi = novo || !ceka; // na sporoj vezi otkucaj ide i bez vremena servera, dok se prethodni ne potvrdi
      if (nosi) ceka++;
      try { await (novo ? f.set : f.update)(f.ref(d, path), nosi ? { ...obj, satServera: f.serverTimestamp() } : obj); } finally { if (nosi) ceka--; }
      if (!nosi || ceka) return; // dok upis čeka potvrdu, čita se procjena ovog uređaja, a ne vrijeme servera
      try { const v = (await f.get(f.ref(d, `${path}/satServera`))).val(); if (!ceka) sat.uzorak(v); } catch (e) {}
    },
    uskladi: sat.uzorak, // TV i telefoni: vrijeme servera iz stanja (stanje.satServera)
    naPomak: sat.naPomak,
    sad: sat.sad
  };
}

let _baza = null;
export async function baza() {
  if (_baza) return _baza;
  if (DEMO) return (_baza = lokalnaBaza());
  try { _baza = await firebaseBaza(); }
  catch (e) {
    // Firebase se nije skinuo (slab internet): poruka i samo osvježavanje kad veza proradi, umjesto vječnog „Učitavam…“
    if (window.kvizCuvar) { window.kvizCuvar.mreza('https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js'); return new Promise(() => {}); }
    throw e;
  }
  return _baza;
}

// ---------- razno ----------
export function noviId(duzina = 8) {
  const z = 'abcdefghijkmnpqrstuvwxyz23456789';
  let s = '';
  const a = new Uint32Array(duzina);
  crypto.getRandomValues(a);
  for (const n of a) s += z[n % z.length];
  return s;
}

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export const ls = {
  get(k) { try { return spremiste().getItem(k); } catch (e) { return null; } },
  set(k, v) { try { spremiste().setItem(k, v); } catch (e) {} },
  del(k) { try { spremiste().removeItem(k); } catch (e) {} }
};

// ---------- dijalozi u stranici (alert/confirm ne rade svuda) ----------
function modal(tekst, dugmad) {
  return new Promise((res) => {
    const o = document.createElement('div');
    o.className = 'modal';
    o.innerHTML = `<div class="kartica"><p></p><div class="red"></div></div>`;
    o.querySelector('p').textContent = tekst;
    const red = o.querySelector('.red');
    dugmad.forEach(([t, v, k]) => {
      const b = document.createElement('button'); b.textContent = t; if (k) b.className = k;
      b.onclick = () => { o.remove(); res(v); };
      red.append(b);
    });
    document.body.append(o);
    red.lastElementChild.focus();
  });
}
export const potvrdi = (tekst, da = 'Da') => modal(tekst, [['Odustani', false, 'sporedno'], [da, true]]);
export const obavijest = (tekst) => modal(tekst, [['U redu', true]]);

// iskačuća poruka koja sama nestane (ne traži klik) — npr. ekipa izašla iz aplikacije
export function iskoci(html, { trajanje = 7000, velicina = '1rem', boja = '' } = {}) {
  let k = document.getElementById('iskoci');
  if (!k) {
    k = document.createElement('div'); k.id = 'iskoci';
    k.style.cssText = 'position:fixed;left:50%;top:1em;transform:translateX(-50%);z-index:200;display:flex;flex-direction:column;gap:.5em;width:min(92vw,40em);pointer-events:none';
    const st = document.createElement('style');
    st.textContent = '@keyframes iskociU{from{transform:translateY(-120%);opacity:0}}#iskoci>div{animation:iskociU .35s ease-out;transition:opacity .5s,transform .5s}';
    document.head.append(st); document.body.append(k);
  }
  const d = document.createElement('div');
  d.style.cssText = `font-size:${velicina};background:#c0392b;color:#fff;font-weight:800;padding:.7em 1em;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.5);border:2px solid #ffb4a8;text-align:center;line-height:1.25`;
  if (boja) { d.style.background = boja; d.style.borderColor = '#8fd6ab'; }
  d.innerHTML = html; k.append(d);
  setTimeout(() => { d.style.opacity = '0'; d.style.transform = 'translateY(-30%)'; }, trajanje);
  setTimeout(() => d.remove(), trajanje + 600);
}

// prati izlaske iz aplikacije: pozove fn(ekipaId, kljuc) samo za NOVE izlaske (ne za stare pri učitavanju)
export function pratiIzlaske() {
  let vidjeno = null;
  return (izlasci, fn) => {
    const sve = [];
    for (const [k, red] of Object.entries(izlasci || {})) for (const e of Object.keys(red || {})) sve.push(`${k}|${e}`);
    if (vidjeno === null) { vidjeno = new Set(sve); return; }
    for (const x of sve) if (!vidjeno.has(x)) { vidjeno.add(x); const [k, e] = x.split('|'); fn(e, k); }
  };
}

export function demoTraka() {
  if (najvisiProzor() !== window) return; // u demo.html traka je već na vrhu
  if (!DEMO) return;
  const t = document.createElement('div');
  t.className = 'demo-traka';
  t.textContent = 'DEMO režim — bez Firebasea, radi samo u ovom pregledaču (otvori igru, voditelja i ekran u tabovima)';
  document.body.prepend(t);
}

// ---------- provjera odgovora ----------
// ćirilica → latinica (mnogi telefoni u Foči imaju ćiriličnu tastaturu)
const CIR = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ђ: 'đ', е: 'e', ж: 'ž', з: 'z', и: 'i', ј: 'j', к: 'k', л: 'l', љ: 'lj', м: 'm', н: 'n', њ: 'nj', о: 'o', п: 'p', р: 'r', с: 's', т: 't', ћ: 'ć', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'č', џ: 'dž', ш: 'š' };
export function normalizuj(s) {
  return String(s ?? '')
    .toLowerCase()
    .replace(/[а-шђјљњћџ]/g, (c) => CIR[c] ?? c)
    .replace(/dž/g, 'dz').replace(/đ/g, 'd').replace(/dj/g, 'd')
    .replace(/[čć]/g, 'c').replace(/š/g, 's').replace(/ž/g, 'z')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9 ]+/g, ' ')
    .replace(/\b(the|a|an)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function lev(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let pret = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const tek = [i];
    for (let j = 1; j <= n; j++) {
      tek[j] = Math.min(pret[j] + 1, tek[j - 1] + 1, pret[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    pret = tek;
  }
  return pret[n];
}

// „Na Durmitoru“, „U Stocu“, „Iz Brazila“ → skini prijedlog s početka
const PRIJEDLOZI = /^(na|u|iz|kod|ispod|iznad|od|sa|s|po|za|pod|uz|do|kroz|prema|pored|blizu|oko) /;
const bezPrijedloga = (a) => a.replace(PRIJEDLOZI, '');
// padežni nastavci: Durmitor-u, Ženev-i, Riž-u, Brazil-a, Australij-om …
const NASTAVCI = ['', 'a', 'e', 'i', 'o', 'u', 'om', 'em', 'ju', 'ji', 'oj', 'ama', 'ima', 'ovi', 'evi', 'ova', 'eva'];
function padez(rijec, b) {
  const osnove = [b];
  if (/[aeiou]$/.test(b) && b.length >= 4) osnove.push(b.slice(0, -1));
  return osnove.some((o) => rijec.startsWith(o) && NASTAVCI.includes(rijec.slice(o.length)));
}
const brojeviU = (a) => [...new Set(a.match(/\d+/g) || [])];

function odgovara(a0, p) {
  const b = normalizuj(p);
  const a = bezPrijedloga(a0);
  if (!a || !b) return false;
  if (a === b || a0 === b) return true;
  const rA = a.split(' '), rB = b.split(' ');
  // brojevi: tačan broj, i to samo jedan broj u odgovoru („1911 1912 1913“ ne prolazi)
  if (/^\d+$/.test(b)) return brojeviU(a).length === 1 && rA.includes(b);
  // jedna riječ u padežu
  if (rA.length === 1 && rB.length === 1 && padez(a, b)) return true;
  // više riječi: svaka riječ cilja u padežu, istim redom
  if (rA.length === rB.length && rB.length > 1 && rB.every((w, i) => padez(rA[i], w) || rA[i] === w)) return true;
  // sadrži cijeli izraz, ali najviše jedna riječ viška („rijeka Sava“ da, „Sava Una Drina“ ne)
  if (b.length >= 4 && rA.length <= rB.length + 1 && ` ${a} `.includes(` ${b} `)) return true;
  // sitne greške u kucanju: tek od 6 slova, i dužina se razlikuje najviše za 1
  if (Math.abs(a.length - b.length) > 1) return false;
  const tol = b.length <= 5 ? 0 : b.length <= 9 ? 1 : 2;
  return tol > 0 && lev(a, b) <= tol;
}

// iste riječi drugim redom: „kobra kraljevska“ = „Kraljevska kobra“, „Klark Artur“ = „Artur Klark“ (svaka riječ tačna ili u padežu)
function obrnutRed(a0, p) {
  const rA = bezPrijedloga(a0).split(' '), rB = normalizuj(p).split(' ');
  if (rB.length < 2 || rB.length > 5 || rA.length !== rB.length) return false;
  const slozi = (i, ostalo) => i === rB.length || ostalo.some((w, j) =>
    (w === rB[i] || (!/\d/.test(rB[i]) && padez(w, rB[i]))) && slozi(i + 1, ostalo.filter((_, k) => k !== j)));
  return slozi(0, rA);
}

// broj iz odgovora za „raspon“: decimale sa zarezom ili tačkom, razmak kao hiljade, litre → ml
function brojIzOdgovora(sirovo, raspon) {
  const t = String(sirovo).replace(/(\d)[ .](?=\d{3}\b)/g, '$1');
  const m = t.match(/\d+(?:[.,]\d+)?/);
  if (!m) return null;
  let n = parseFloat(m[0].replace(',', '.'));
  if (raspon[0] >= 100 && n < 10 && /\d\s*(l\b|lit)/i.test(t)) n *= 1000;
  return n;
}

// Vraća 1 (tačno), 0.5 (pola) ili 0. Za nesigurno voditelj ručno ispravlja.
// pitanje.ne = poznate zamke koje se nikad ne priznaju (npr. „kalcijum“ za simbol K)
// Ako pitanje nema svoj spisak „prihvati“, priznaje se sam odgovor (o), i dio u zagradi i dio bez nje:
// „Aspiriniks (Panoramiks)“ → Aspiriniks, Panoramiks; „Kastor / Poluks“ → oba dijela.
export function varijanteOdgovora(o) {
  if (o == null || o === '') return [];
  const s = String(o), v = new Set([s]);
  const bez = s.replace(/\s*\([^)]*\)\s*/g, ' ').trim(); if (bez) v.add(bez);
  (s.match(/\(([^)]+)\)/g) || []).forEach((z) => v.add(z.slice(1, -1).trim()));
  if (s.includes('/')) s.split('/').map((x) => x.trim()).filter(Boolean).forEach((x) => v.add(x));
  return [...v];
}

export function ocijeni(odgovor, pitanje) {
  const a = normalizuj(odgovor);
  if (!a) return 0;
  if (pitanje.o != null && normalizuj(pitanje.o) === a) return 1; // cijeli službeni odgovor, i sa zagradom
  if (!pitanje.prihvati && !pitanje.dijelovi && !pitanje.raspon && pitanje.o != null) pitanje = { ...pitanje, prihvati: varijanteOdgovora(pitanje.o) };
  if ((pitanje.prihvati || []).some((p) => normalizuj(p) === a)) return 1; // tačno kao prihvaćeno (i „Palme d'Or“)
  if (/\b(ili|or)\b/.test(a)) return 0; // dva odgovora odjednom ne priznajemo automatski
  if (pitanje.raspon) {
    const n = brojIzOdgovora(odgovor, pitanje.raspon);
    return n != null && n >= pitanje.raspon[0] && n <= pitanje.raspon[1] ? 1 : 0;
  }
  if ((pitanje.ne || []).some((z) => ` ${a} `.includes(` ${normalizuj(z)} `))) return 0;
  if (pitanje.dijelovi) {
    const rijeci = bezPrijedloga(a).split(' ');
    const pogodak = pitanje.dijelovi.filter((grupa) => grupa.some((p) => rijeci.some((rijec) => odgovara(rijec, p)) || odgovara(a, p))).length;
    if (pogodak === pitanje.dijelovi.length) return 1;
    if (pogodak === pitanje.dijelovi.length - 1 && pogodak > 0) return 0.5;
    return 0;
  }
  if ((pitanje.prihvati || []).some((p) => odgovara(a, p) || obrnutRed(a, p))) return 1;
  if ((pitanje.pola || []).some((p) => odgovara(a, p))) return 0.5;
  return 0;
}

// Veza se često napiše rečenicom („sve je bijelo“, „bijela stvar u svakom“, „boje u nazivu“): ako cijeli odgovor ne prolazi,
// probaj bez riječi koje ništa ne govore. Ostalo mora proći običnu provjeru.
const PRAZNE_U_VEZI = new Set('u svakom svakoj svaki svaka svako svim svima svi sve je su ima imaju naziv nazivu nazivima ime imenu imenima stvar stvari nesto odgovor odgovori odgovoru odgovorima rijec rijeci pojam pojmovi'.split(' '));
export function ocijeniVezu(odgovor, pitanje) {
  const v = ocijeni(odgovor, pitanje);
  if (v) return v;
  const sve = normalizuj(odgovor).split(' ').filter(Boolean), bitne = sve.filter((w) => !PRAZNE_U_VEZI.has(w));
  return bitne.length && bitne.length < sve.length ? ocijeni(bitne.join(' '), pitanje) : 0;
}

// ---------- Moj broj: računanje izraza ----------
// Dozvoljeno: + - × ÷ ( ) i zadani brojevi, svaki najviše jednom. Dijeljenje mora biti bez ostatka.
export function izracunaj(izraz, dozvoljeni) {
  const t = String(izraz || '').replace(/−/g, '-').replace(/\*/g, '×').replace(/[\/:]/g, '÷').match(/\d+|[+\-×÷()]/g) || [];
  let i = 0;
  const brojevi = [];
  const greska = (p) => { throw new Error(p); };
  function faktor() {
    const x = t[i];
    if (x === '(') { i++; const v = zbir(); if (t[i] !== ')') greska('zagrada'); i++; return v; }
    if (/^\d+$/.test(x || '')) { i++; brojevi.push(+x); return +x; }
    return greska('izraz');
  }
  function proizvod() {
    let v = faktor();
    while (t[i] === '×' || t[i] === '÷') {
      const op = t[i++]; const d = faktor();
      if (op === '×') v *= d;
      else { if (d === 0 || v % d !== 0) greska('dijeljenje'); v /= d; }
    }
    return v;
  }
  function zbir() {
    let v = proizvod();
    while (t[i] === '+' || t[i] === '-') { const op = t[i++]; const d = proizvod(); v = op === '+' ? v + d : v - d; }
    return v;
  }
  try {
    if (!t.length) return { ok: false, razlog: 'prazno' };
    const v = zbir();
    if (i !== t.length) return { ok: false, razlog: 'izraz' };
    if (dozvoljeni) {
      const ostalo = [...dozvoljeni];
      for (const b of brojevi) { const k = ostalo.indexOf(b); if (k < 0) return { ok: false, razlog: 'broj' }; ostalo.splice(k, 1); }
    }
    return { ok: true, v, brojevi };
  } catch (e) {
    return { ok: false, razlog: e.message };
  }
}

// ---------- Bodovanje i bonus za brzinu ----------
// igre: prvi +3, drugi +2, treći +1 · pitanja iz oblasti: +1,5 / +1 / +0,5 · džoker nikad ne duplira bonus
// Bodovanje je udvostručeno (decembar 2026): tačan odgovor 2, djelimičan 1, finale 4 …
// U pitanja-N.js se i dalje piše „stari“ broj (bodovi: 2 za finale), a MNOZILAC ga pretvara.
export const MNOZILAC = 2;
// osnovni bodovi pitanja ili igre Moj broj (bez bonusa)
export const osnovniBodovi = (Q) => (Q.bodovi || (Q.tip === 'mojbroj' ? 2 : 1)) * MNOZILAC;
export const bodPoParu = (Q) => (Q.bodPoParu || 0.5) * MNOZILAC;
// bonus za brzinu u igrama (Moj broj, Spojnice, Sef, konačno u Asocijaciji): prvi, drugi, treći
export const bonusBrzine = (mjesto) => (SOLO ? 0 : [0, 3, 2, 1][mjesto] || 0);
// bonus za brzinu na pitanjima iz oblasti (samo potpuno tačni; ne u Rundi veza ni finalu; džoker ga ne duplira)
export const BONUS_PITANJA = [0, 1.5, 1, 0.5];
export const bonusPitanja = (mjesto) => BONUS_PITANJA[mjesto] || 0;
// runde bez bonusa za brzinu na pitanjima: finale (zadnja), Runda veza, ili runda s bezBonusa: true
export const rundaBezBonusa = (RUNDE, r) => SOLO || r === RUNDE.length - 1 || !!(RUNDE[r] && (RUNDE[r].bezBonusa || /veza/i.test(RUNDE[r].naziv || '')));
// džoker ne važi u rundama s igrama (Moj broj, Spojnice, Sef, Asocijacija), ni gdje piše bezDzokera: true (pivo, finale)
// Runda veza: za sad bez džokera (29. 12. 2026). Da se vrati, obrisati „&& !jeVeza(R)“ i ispraviti tekst pravila.
export const dzokerVazi = (R) => !!R && !R.bezDzokera && !(R.pitanja || []).some((q) => q.tip) && !jeVeza(R);
// Runda veza: zadnje pitanje je „šta povezuje odgovore“, a ekipa vezu može pogoditi i ranije, jednom po pitanju.
// otkriveno = koliko je odgovora već prikazano (redni broj tekućeg pitanja od nule); na zadnjem pitanju vrijedi 1
export const jeVeza = (R) => !!R && /veza/i.test(R.naziv || '') && (R.pitanja || []).length > 2;
export const bodVeze = (otkriveno) => Math.max(1, 10 - otkriveno); // poslije prvog odgovora 9, drugog 8 … na zadnjem pitanju 1
export const BOD_VEZE_KRAJ = 1;
export const KAZNA_VEZE = 2; // pogrešna veza prije zadnjeg pitanja: toliko bodova manje (džoker je ne duplira)
export const PRAVILA_VEZA = 'Ko vezu pogodi ranije, dobija više: poslije prvog odgovora 9 bodova, poslije drugog 8, i tako redom do 1 na zadnjem pitanju. Pogrešna veza prije zadnjeg pitanja: −2 boda';
// mjesto ekipe među onima koje ispunjavaju uslov, po vremenu (1 = prvi), 0 ako ne ispunjava
export function mjestoPoBrzini(svi, eid, uslov) {
  const red = Object.entries(svi || {}).filter(([id, o]) => o && typeof o.vrijeme === 'number' && uslov(o, id)).sort((a, b) => a[1].vrijeme - b[1].vrijeme).map(([id]) => id);
  return red.indexOf(eid) + 1;
}

// ---------- Ekran se ne gasi ----------
// Dok je stranica otvorena, telefon/TV ne smije zatamniti ni zaključati ekran sam od sebe.
// Wake Lock (Chrome, Android, Safari 16.4+); gdje ga nema, mali nečujni video u petlji (stari iPhone, neki TV pregledači).
// Napomena: dugme za zaključavanje na telefonu i dalje radi — ovo samo sprečava automatsko gašenje.
export function budanEkran() {
  let lock = null, video = null;
  async function trazi() {
    if (document.hidden) return;
    if ('wakeLock' in navigator) {
      try { if (!lock) { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); } return; } catch (e) { /* pada na video */ }
    }
    try {
      if (!video) {
        video = document.createElement('video');
        Object.assign(video, { muted: true, loop: true, playsInline: true, src: new URL('budan.mp4', import.meta.url).href });
        video.setAttribute('playsinline', ''); video.setAttribute('muted', '');
        video.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:0;top:0';
        document.body.append(video);
      }
      if (video.paused) await video.play();
    } catch (e) {}
  }
  trazi();
  document.addEventListener('visibilitychange', trazi);
  ['pointerdown', 'keydown'].forEach((t) => document.addEventListener(t, trazi, { passive: true }));
}

// ---------- Natoči pivo za ekipu ----------
// Igra spretnosti (natoci-pivo.html). Ne nosi bodove u kvizu — najbolje natočeno pivo dobija turu na račun kuće.
export const PRAVILA_PIVO = 'Pivo do zlatne linije, pjena do ruba čaše · jedno točenje po ekipi · najbolje pivo = tura na račun kuće 🍺';

// ---------- Asocijacije ----------
// „Plus ili minus“: dugme „Preskoči“ upiše ovaj tekst kao odgovor (0 bodova, ulazi u brojač „odgovorilo“)
export const PRESKOCENO = '⏭ Preskočeno';
// 1 ekipa, 2–4 ekipe, 5–20 ekipa, 21 ekipa, 22 ekipe …
export const rijecEkipa = (n) => { const j = n % 10, d = n % 100; return j >= 2 && j <= 4 && (d < 12 || d > 14) ? 'ekipe' : 'ekipa'; };
export const SLOVA = ['A', 'B', 'C', 'D'];
export const PAUZA_ASOC = 5000; // ms zaključane table nakon pogrešnog odgovora
// Bodovanje kao u TV Slagalici (decembar 2026), samo s manjim brojevima:
//   kolona:  1 bod + 0,5 za svako njeno neotvoreno polje (u trenutku kad je riješena)
//   konačno: 3 boda + bodovi svih neriješenih kolona po istom pravilu
//   bonus za brzinu samo za konačno: prva ekipa +3, druga +2, treća +1
export const bodKolone = (otvoreno) => 1 + 0.5 * Math.max(0, 4 - (otvoreno || 0));
export const BOD_KONACNO = 3;
export const PRAVILA_ASOC = 'Kolona 1 bod + 0,5 za svako neotvoreno polje · Konačno 3 boda + bodovi neriješenih kolona · brzina se računa samo za konačno: prvi +3, drugi +2, treći +1';

function redoslijed(rijeseno, dio) {
  return Object.entries(rijeseno || {}).filter(([, x]) => x && x[dio])
    .sort((a, b) => a[1][dio].vrijeme - b[1][dio].vrijeme).map(([id]) => id);
}
export function bodoviAsocijacije(rijeseno, eid) {
  const r = (rijeseno || {})[eid] || {};
  let osnovno = 0, bonus = 0, mjesto = 0;
  const opis = [];
  for (let k = 0; k < 4; k++) {
    const x = r[`k${k}`]; if (!x) continue;
    osnovno += bodKolone(x.otvKol);
    opis.push(`${SLOVA[k]} ✓`);
  }
  if (r.konacno) {
    mjesto = redoslijed(rijeseno, 'konacno').indexOf(eid) + 1;
    const x = r.konacno;
    osnovno += BOD_KONACNO;
    bonus += bonusBrzine(mjesto);
    // kao u Slagalici: konačno donosi i kolone koje ekipa nije riješila, svaku po njenim neotvorenim poljima
    const nerijesene = [0, 1, 2, 3].filter((k) => !r[`k${k}`]);
    osnovno += nerijesene.reduce((z, k) => z + bodKolone(x.otvPoKol ? x.otvPoKol[k] : Math.ceil((x.otvUk || 0) / 4)), 0);
    opis.push(`Konačno ✓ ${mjesto}. (${x.otvUk} polja)${nerijesene.length ? ` + ${nerijesene.length} kolone` : ''}`);
  }
  // bonus za brzinu se čuva odvojeno jer ga džoker ne duplira
  return { bodovi: osnovno + bonus, osnovno, bonus, opis: opis.join(' · ') || '—', mjesto };
}
// redovi za tabelu trke (TV i voditelj)
export function trkaAsocijacije(ekipe, zahtjevi, rijeseno) {
  return Object.entries(ekipe || {}).map(([id, e]) => {
    const r = (rijeseno || {})[id] || {};
    const kolone = [0, 1, 2, 3].map((k) => !!r[`k${k}`]);
    return {
      id, ime: e.ime, kolone,
      otvoreno: Object.keys((zahtjevi || {})[id] || {}).length,
      konacno: r.konacno ? r.konacno.vrijeme : null,
      ...bodoviAsocijacije(rijeseno, id)
    };
  }).sort((a, b) => (a.konacno ?? Infinity) - (b.konacno ?? Infinity)
    || b.kolone.filter(Boolean).length - a.kolone.filter(Boolean).length
    || a.otvoreno - b.otvoreno);
}

// sekunde u prikaz: 45 → "45", 238 → "3:58"
export const fmtSek = (s) => (s >= 60 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : String(s));

// ---------- Sef (pogađanje šifre od simbola) ----------
// simboli sefa kao u Skočku (SVG, veličina = font-size roditelja)
export const SIMBOLI_IME = ['smajli', 'tref', 'pik', 'srce', 'karo', 'zvijezda'];
export const SIMBOLI = [
  '<svg class="simb" viewBox="0 0 24 24" role="img" aria-label="smajli"><circle cx="12" cy="12" r="9.5" fill="#ffd84a" stroke="#a87400" stroke-width="1.5"/><circle cx="8.7" cy="10" r="1.4" fill="#1a1300"/><circle cx="15.3" cy="10" r="1.4" fill="#1a1300"/><path d="M7.5 14c1.2 2.2 2.7 3.2 4.5 3.2s3.3-1 4.5-3.2" fill="none" stroke="#1a1300" stroke-width="1.6" stroke-linecap="round"/></svg>',
  '<svg class="simb" viewBox="0 0 24 24" role="img" aria-label="tref"><g fill="#111"><circle cx="12" cy="7" r="4.2"/><circle cx="7" cy="13" r="4.2"/><circle cx="17" cy="13" r="4.2"/><path d="M10.6 12h2.8c.2 3.8 1.2 6.8 3 8.9H7.6c1.8-2.1 2.8-5.1 3-8.9z"/></g></svg>',
  '<svg class="simb" viewBox="0 0 24 24" role="img" aria-label="pik"><path fill="#111" d="M12 2C9 6 3 9.5 3 13.5 3 16 5 18 7.4 18c1.6 0 2.9-.8 3.6-2-.3 2.4-1.2 4.2-2.6 5.5h7.2c-1.4-1.3-2.3-3.1-2.6-5.5.7 1.2 2 2 3.6 2C19 18 21 16 21 13.5 21 9.5 15 6 12 2z"/></svg>',
  '<svg class="simb" viewBox="0 0 24 24" role="img" aria-label="srce"><path fill="#e0242b" d="M12 21s-7.5-4.6-9.5-9.3C1.2 8.4 3.3 5 6.6 5c2 0 3.4 1.1 5.4 3.2C14 6.1 15.4 5 17.4 5c3.3 0 5.4 3.4 4.1 6.7C19.5 16.4 12 21 12 21z"/></svg>',
  '<svg class="simb" viewBox="0 0 24 24" role="img" aria-label="karo"><path fill="#e0242b" d="M12 2l8 10-8 10-8-10z"/></svg>',
  '<svg class="simb" viewBox="0 0 24 24" role="img" aria-label="zvijezda"><path fill="#f7c315" stroke="#a87400" stroke-width="1.2" stroke-linejoin="round" d="M12 2.5l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.4l-6.1 3.5 1.5-6.8L2.2 9.5l6.9-.7z"/></svg>'
];
export const SEF_POKUSAJA = 6;
export const PRAVILA_SEF = '🟢 tačan simbol na tačnom mjestu · 🟡 simbol postoji, ali na drugom mjestu · 1–3 pokušaja 6 bodova, 4–5 → 4, 6. → 2 · prvi +3, drugi +2, treći +1';
// povratna informacija za pokušaj (niz indeksa simbola) prema šifri
export function sefPovratno(pokusaj, sifra) {
  let n = 0; const ostP = {}, ostS = {};
  pokusaj.forEach((x, i) => { if (x === sifra[i]) n++; else { ostP[x] = (ostP[x] || 0) + 1; ostS[sifra[i]] = (ostS[sifra[i]] || 0) + 1; } });
  let s = 0; for (const x in ostP) s += Math.min(ostP[x], ostS[x] || 0);
  return { n, s };
}
export function bodoviSefa(rijeseno, eid) {
  const r = ((rijeseno || {})[eid] || {}).sef;
  if (!r) return { bodovi: 0, osnovno: 0, bonus: 0, mjesto: 0, opis: 'nije otključao' };
  const mjesto = redoslijed(rijeseno, 'sef').indexOf(eid) + 1;
  const osnovno = r.pokusaj <= 3 ? 6 : r.pokusaj <= 5 ? 4 : 2, bonus = bonusBrzine(mjesto);
  return { bodovi: osnovno + bonus, osnovno, bonus, mjesto, opis: `otključao u ${r.pokusaj}. pokušaju, ${mjesto}. po redu` };
}
// tabela trke: najbolji pokušaj (samo lampice), broj pokušaja, redoslijed otključavanja
export function trkaSefa(ekipe, presude, rijeseno) {
  return Object.entries(ekipe || {}).map(([id, e]) => {
    const pr = Object.values((presude || {})[id] || {}).filter((x) => x && typeof x === 'object' && !x.odbijeno);
    const naj = pr.reduce((m, x) => (x.n * 10 + x.s > m.n * 10 + m.s ? x : m), { n: 0, s: 0 });
    const r = ((rijeseno || {})[id] || {}).sef;
    return { id, ime: e.ime, pokusaja: pr.length, naj, otkljucan: r ? r.vrijeme : null, ...bodoviSefa(rijeseno, id) };
  }).sort((a, b) => (a.otkljucan ?? Infinity) - (b.otkljucan ?? Infinity) || (b.naj.n * 10 + b.naj.s) - (a.naj.n * 10 + a.naj.s) || a.pokusaja - b.pokusaja);
}
export const lampice = (p) => '🟢'.repeat(p.n) + '🟡'.repeat(p.s) + '⚫'.repeat(Math.max(0, 4 - p.n - p.s));

export const PRAVILA_MOJBROJ = 'Tačan broj 4 boda · najbliži 2 ako niko ne pogodi · od tačnih: prvi +3, drugi +2, treći +1';
export const PRAVILA_SPOJNICE = 'Jedan pokušaj po pojmu — zeleno tačno, crveno pogrešno · 1 bod po tačnom paru · od onih koji spoje sve tačno: prvi +3, drugi +2, treći +1';

// ---------- Pravila kviza (TV dok se ekipe prijavljuju, dugme „Pravila“ na telefonu, podsjetnik voditelju) ----------
// pauza između rundi: koliko traje i šta ide u traci na TV-u
export const PAUZA_MIN = 5;
export const PAUZA_SALE = [
  'Pauza za pivo — šank je otvoren, konobari na pozicije!',
  'Ko nije naručio, sad je trenutak. Ko jeste — vrijeme je za još jedno.',
  'Prijave novih ekipa su zatvorene, ali prijave novih tura su otvorene.',
  'Telefon ostaje na stolu. Guglanje u toaletu se ne računa kao pauza. 😉',
  'Džoker duplira bodove, ne i pivo. Za to postoji šank.',
  'Ako vas je neko zvao — ovo je vaših pet minuta da smislite gdje ste.',
  'Poredak se u pauzi ne mijenja. Žeđ se mijenja.',
  'Naučno dokazano: svako pivo diže znanje za pola boda. Niko nije provjeravao.',
  'Zadnja ekipa na tabeli tradicionalno časti. Mi samo kažemo…',
  'Pet minuta za pivo, cigaretu ili svađu oko prošlog odgovora.'
];

export const PRAVILA_KRATKO = [
  '📱 Jedan telefon po ekipi, od početka do kraja — prijave se zatvaraju kad kviz počne',
  '⏱️ Na pitanje imate 30 sekundi, a odgovor se šalje samo jednom',
  '✅ Tačan odgovor 2 boda · djelimično tačan 1 · u finalu 4 boda',
  '⚡ Brzina se isplati: prva tri potpuno tačna odgovora dobijaju +1,5 · +1 · +0,5 (ne u rundi veza i finalu)',
  '🔗 Runda veza: devet odgovora krije jednu vezu — što je prije pogodite, dobijate više (9 · 8 · 7 … 1), ali promašaj košta 2 boda',
  '🃏 Jedan džoker po kvizu — duplira bodove cijele runde, bez bonusa za brzinu (ne važi u igrama, rundi veza i finalu)',
  '🎮 U igrama najbrži dobijaju bonus: prvi +3, drugi +2, treći +1',
  '🍺 Najbolje natočeno pivo dobija turu na račun kuće',
  '🚫 Ne izlazite iz aplikacije tokom pitanja — voditelj vidi ko je izašao',
  '⚖️ Kod istog broja bodova odlučuje finale, pa bolje natočeno pivo'
];
// podsjetnik voditelju, po dijelovima: prvi se kaže dok se ekipe prijavljuju, ostali kad su svi tu, prije prve runde
export const PRAVILA_NAJAVA = [
  ['Dok se prijavljuju', [
    ['📷 Prijava', 'Skenirajte QR kod sa TV-a i upišite ime ekipe. Ime se poslije ne može mijenjati.'],
    ['🌐 Pregledač', 'Kviz se igra u Chromeu, a na ajfonu u Safariju. Ako vam se otvori Mozilla, kopirajte link u Chrome.'],
    ['📱 Telefon', 'Jedan telefon po ekipi, od početka do kraja. Uzmite onaj s najviše baterije, isključite štednju baterije i uključite „Ne uznemiravaj“. Ako vam je internet slab, spojite se na naš WiFi.']
  ]],
  ['Kad su svi tu', [
    ['👋 Dobrodošlica', 'Dobro veče i dobro došli na Kelt kviz! Igramo oko dva sata, uz kratke pauze. Kad najavim prvu rundu, prijave se zatvaraju. Jesu li sve ekipe unutra?'],
    ['⏱️ Pitanja', 'Pitanje je na TV-u i na telefonu. Imate 30 sekundi, odgovor kucate i šaljete samo jednom, pa ga provjerite prije slanja. Sitne greške u kucanju se priznaju.'],
    ['✅ Bodovi', 'Tačan odgovor nosi 2 boda, djelimično tačan 1, a u finalu 4. Prve tri ekipe s tačnim odgovorom dobijaju i bonus za brzinu, osim u Rundi veza i finalu.'],
    ['🃏 Džoker', 'Imate jedan za cijeli kviz i duplira bodove te runde. Igrate ga kad najavim rundu, prije prvog pitanja. Ne važi u igrama, u Rundi veza ni u finalu, zato ga ne čuvajte za kraj.'],
    ['🎮 Igre', 'Čekaju vas moj broj, spojnice, sef i asocijacija. I tu najbrži dobijaju bonus, a pravila svake igre pišu na telefonu.'],
    ['🔗 Runda veza', 'Devet odgovora krije jednu vezu. Ne morate čekati kraj: čim je vidite, dodirnite „Znamo vezu“ na telefonu. Poslije prvog odgovora nosi 9 bodova, poslije drugog 8, i tako sve manje, do jednog boda na kraju. Imate jedan pokušaj po pitanju, ali pazite: svaka pogrešna veza vam odnosi 2 boda.'],
    ['🍺 Pivo', 'U sredini kviza točite pivo na telefonu, samo jednom. Najbolje natočeno dobija turu na račun kuće.'],
    ['🚫 Fer igra', 'Dok traje pitanje, ne izlazite iz kviza i ne tražite odgovore. Ja to vidim, a vidi se i na TV-u. I ne dobacujte odgovore, čuje vas susjedni sto.'],
    ['🙋 Ako nešto zapne', 'Osvježite stranicu, ostajete u igri. Ako ne pomogne, podignite ruku. Ako mislite da vam je odgovor trebalo priznati, recite odmah.'],
    ['⚖️ Isti broj bodova', 'Odlučuje finale, a ako je i tu isto, bolje natočeno pivo.'],
    ['🍀 Krećemo', 'Naručite piće, telefon na sto i sretno!']
  ]]
];
const NAJAVA_PLUS_MINUS = ['➕➖ Plus ili minus', 'Jedna runda ima ponuđene odgovore. Tačan nosi 2 boda, a pogrešan odnosi 2. Ako ne znate, tapnite „Preskoči“, to je nula. Džoker duplira i plus i minus.'];
// RUNDE izabranog kviza: „Plus ili minus“ se pominje samo ako ga taj kviz ima
export const najavaHtml = (RUNDE = []) => PRAVILA_NAJAVA.map(([dio, l]) => [dio, RUNDE.some((R) => R.pitanja.some((q) => q.ponudjeni)) ? l.flatMap((x) => (x[0] === '🔗 Runda veza' ? [NAJAVA_PLUS_MINUS, x] : [x])) : l]).map(([dio, l]) => `<p class="mali zlatno" style="margin:14px 0 6px;font-weight:800">${esc(dio)}</p>` +
  l.map(([n, t]) => `<p style="margin:0 0 10px;line-height:1.45"><b>${esc(n)}</b><br>${esc(t)}</p>`).join('')).join('');
export function pravilaHtml() {
  return `<h2 style="margin-top:0">📜 Pravila kviza</h2>
  <h3>Osnovno</h3><ul>
    <li>Jedan telefon po ekipi, od početka do kraja kviza. Ne mijenjajte telefon ni pregledač.</li>
    <li>Prijave se zatvaraju kad voditelj najavi prvu rundu. Ime ekipe se ne može mijenjati.</li>
    <li>Na pitanje imate 30 sekundi (igre traju duže). Odgovor se šalje samo jednom.</li>
    <li>Odgovor se kuca — sitne greške u kucanju i naša/strana slova se priznaju.</li></ul>
  <h3>Bodovanje</h3><ul>
    <li>Tačan odgovor <b>2 boda</b>, djelimično tačan <b>1</b> (npr. jedan od dva dijela).</li>
    <li>⚡ <b>Bonus za brzinu:</b> prva tri potpuno tačna odgovora dobijaju <b>+1,5</b>, <b>+1</b> i <b>+0,5</b>, po vremenu slanja odgovora. Ne važi u Rundi veza i finalu, a džoker ga ne duplira.</li>
    <li>Svako pitanje u finalu nosi <b>4 boda</b>.</li>
    <li>➕➖ <b>Plus ili minus</b> (ponuđeni odgovori): tapnete jedan od ponuđenih — tačno <b>+2</b>, netačno <b>−2</b>, „Preskoči“ ili bez odgovora <b>0</b>. Bonus za brzinu važi; džoker duplira i plus i minus.</li></ul>
  <h3>🔗 Runda veza</h3><ul>
    <li>Svi odgovori u rundi imaju nešto zajedničko. ${esc(PRAVILA_VEZA)}.</li>
    <li>Vezu možete pogađati od drugog pitanja, <b>jednom po pitanju</b>, dugmetom „Znamo vezu“. Svaki promašaj odnosi 2 boda. Na zadnjem pitanju kazne nema.</li></ul>
  <h3>🃏 Džoker</h3><ul>
    <li>Jedan po kvizu. Igra se dok je runda najavljena, prije prvog pitanja.</li>
    <li>Duplira bodove te runde, ali ne i bonus za brzinu. Ne važi u igrama, Rundi veza i finalu.</li></ul>
  <h3>🎮 Igre</h3><ul>
    <li><b>Moj broj:</b> ${esc(PRAVILA_MOJBROJ)}</li>
    <li><b>Spojnice:</b> ${esc(PRAVILA_SPOJNICE)}</li>
    <li><b>Otključaj sef:</b> ${esc(PRAVILA_SEF)}</li>
    <li><b>Asocijacija:</b> svaka ekipa otvara polja na svom telefonu; pogrešan pokušaj zaključava tablu ${PAUZA_ASOC / 1000} s. ${esc(PRAVILA_ASOC)}</li></ul>
  <h3>🍺 Natoči pivo za ekipu</h3><ul>
    <li>${esc(PRAVILA_PIVO)}. Toči se samo jednom — osvježavanje stranice ne daje novo točenje. Ne donosi bodove u kvizu.</li></ul>
  <h3>⚖️ Isti broj bodova</h3><ul>
    <li>Prednost ima ekipa s boljim rezultatom u finalu. Ako su i tu jednake — ekipa koja je bolje natočila pivo. Ako je i to isto, dijele mjesto.</li></ul>
  <h3>🚫 Fer igra</h3><ul>
    <li>Tokom pitanja ne izlazite iz aplikacije — voditelj vidi ko je izašao.</li>
    <li>Ekran telefona se sam ne gasi dok je kviz otvoren.</li></ul>`;
}

// =====================================================================
// Provjera seta pitanja — panel je pokreće sam za svaki kviz, da se greške
// u fajlu vide prije večeri. Vraća { greske: [...], upozorenja: [...] }.
// Greška = nešto što bi pokvarilo igru; upozorenje = vrijedi pogledati.
// =====================================================================
// Moj broj: može li se cilj tačno dobiti od zadanih brojeva (svaki najviše jednom)
export function mojBrojMoguc(cilj, brojevi) {
  const vidjeno = new Set();
  const trazi = (lista) => {
    if (lista.includes(cilj)) return true;
    if (lista.length < 2) return false;
    const kljuc = [...lista].sort((a, b) => a - b).join(',');
    if (vidjeno.has(kljuc)) return false; vidjeno.add(kljuc);
    for (let i = 0; i < lista.length; i++) for (let j = i + 1; j < lista.length; j++) {
      const a = lista[i], b = lista[j], ostali = lista.filter((_, k) => k !== i && k !== j);
      const moguci = [a + b, a * b, Math.abs(a - b)];
      if (b && a % b === 0) moguci.push(a / b);
      if (a && b % a === 0) moguci.push(b / a);
      for (const x of moguci) if (x > 0 && trazi([...ostali, x])) return true;
    }
    return false;
  };
  return trazi(brojevi);
}

// ---------- Memorija: pitanja koja niko nije znao ----------
export const MEMORIJA_EKIPA = 3;   // manje ekipa = probna igra, ne sakuplja se
export const MEMORIJA_PITANJA = 5; // toliko pitanja ima runda „Memorija“
export const MEMORIJA_BEZ = ['1', '2', '3']; // Memorija kreće od Kviza 5; iz ovih (starih i probnih) se ništa ne sakuplja
export const jeMemorija = (R) => !!R && /memorija/i.test(R.naziv || '');
// stalna oznaka pitanja (isto pitanje iz dva kviza ili dvije igre = isti zapis)
export function kljucPitanja(p) {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (const c of normalizuj(p)) { const n = c.charCodeAt(0); a = Math.imul(a ^ n, 2654435761); b = Math.imul(b ^ n, 1597334677); }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return 'm' + (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
}
// Pregled odigrane igre: samo obična pitanja koja su stvarno pokrenuta (bez igara, Runde veza, „Plus ili minus“ i same Memorije).
// tacnih = ekipe s bar pola boda; skrivene ekipe se ne broje.
export function pregledIgre(RUNDE, { ekipe, skrivene, ocjene, odgovori, pocetci }) {
  const ids = Object.keys(ekipe || {}).filter((id) => !(skrivene || {})[id]);
  const pitanja = [];
  RUNDE.forEach((R, r) => {
    if (jeVeza(R) || jeMemorija(R)) return;
    R.pitanja.forEach((Q, q) => {
      const k = `${r}-${q}`;
      if (Q.tip || Q.ponudjeni || !(pocetci || {})[k]) return;
      const oc = (ocjene || {})[k] || {}, od = (odgovori || {})[k] || {};
      pitanja.push({ k, runda: R.naziv, Q, tacnih: ids.filter((id) => oc[id] > 0).length, odgovorilo: ids.filter((id) => od[id]).length });
    });
  });
  return { ekipa: ids.length, pitanja };
}

export function provjeriSet(RUNDE) {
  const greske = [], upozorenja = [];
  if (!Array.isArray(RUNDE) || !RUNDE.length) return { greske: ['Fajl nema nijednu rundu (RUNDE je prazan).'], upozorenja };
  const tekstovi = new Map();
  const str = (x) => typeof x === 'string' && x.trim() !== '';
  RUNDE.forEach((R, ri) => {
    const gdje0 = `Runda ${ri + 1}${R && R.naziv ? ` (${R.naziv})` : ''}`;
    if (!R || !str(R.naziv)) greske.push(`${gdje0}: nema naziv.`);
    if (!R || !Array.isArray(R.pitanja) || !R.pitanja.length) { greske.push(`${gdje0}: nema nijedno pitanje.`); return; }
    R.pitanja.forEach((q, qi) => {
      const gdje = `${gdje0}, pitanje ${qi + 1}`;
      if (!q || typeof q !== 'object') { greske.push(`${gdje}: prazno.`); return; }
      const tip = q.tip;
      if (!tip) {
        if (!str(q.p)) greske.push(`${gdje}: nema tekst pitanja (p).`);
        if (q.o == null || String(q.o).trim() === '') greske.push(`${gdje}: nema odgovor (o).`);
        if (q.ponudjeni != null) {
          if (!Array.isArray(q.ponudjeni) || q.ponudjeni.length < 3 || q.ponudjeni.length > 4 || !q.ponudjeni.every(str)) greske.push(`${gdje} (Plus ili minus): ponuđeni moraju biti 3 ili 4 odgovora.`);
          else if (!q.ponudjeni.includes(q.o)) greske.push(`${gdje} (Plus ili minus): tačan odgovor „${q.o}“ nije među ponuđenima.`);
          else if (new Set(q.ponudjeni.map(normalizuj)).size !== q.ponudjeni.length) greske.push(`${gdje} (Plus ili minus): neki ponuđeni odgovor se ponavlja.`);
        }
        if (q.raspon && !(Array.isArray(q.raspon) && q.raspon.length === 2 && q.raspon[0] <= q.raspon[1])) greske.push(`${gdje}: raspon mora biti [od, do].`);
        if (q.prihvati && q.o != null && q.prihvati.length && !varijanteOdgovora(q.o).some((v) => ocijeni(v, q) === 1)) upozorenja.push(`${gdje}: ekipa koja napiše tačno „${q.o}“ ne bi dobila bod — dodaj to u prihvati.`);
        if (str(q.p)) { const k = normalizuj(q.p); if (tekstovi.has(k)) upozorenja.push(`${gdje}: isto pitanje kao ${tekstovi.get(k)}.`); else tekstovi.set(k, gdje); }
      } else if (tip === 'mojbroj') {
        const b = q.brojevi;
        if (!Array.isArray(b) || b.length !== 6 || !b.every((x) => Number.isInteger(x) && x > 0)) greske.push(`${gdje} (Moj broj): treba tačno 6 cijelih brojeva.`);
        else if (!Number.isInteger(q.cilj) || q.cilj < 1) greske.push(`${gdje} (Moj broj): cilj mora biti cijeli broj.`);
        else {
          if (!mojBrojMoguc(q.cilj, b)) greske.push(`${gdje} (Moj broj): ${q.cilj} se ne može dobiti od ${b.join(', ')}.`);
          if (q.rjesenje) { const r = izracunaj(q.rjesenje, b); if (!r.ok || r.v !== q.cilj) upozorenja.push(`${gdje} (Moj broj): prikazano rješenje „${q.rjesenje}“ ne daje ${q.cilj}.`); }
          else upozorenja.push(`${gdje} (Moj broj): nema rješenje za prikaz (rjesenje).`);
        }
      } else if (tip === 'spojnice') {
        const pr = q.parovi;
        if (!str(q.naslov)) upozorenja.push(`${gdje} (Spojnice): nema naslov.`);
        if (!Array.isArray(pr) || pr.length < 4 || !pr.every((x) => Array.isArray(x) && x.length === 2 && str(x[0]) && str(x[1]))) greske.push(`${gdje} (Spojnice): parovi moraju biti [lijevo, desno], najmanje 4.`);
        else {
          const l = new Set(pr.map((x) => normalizuj(x[0]))), d = new Set(pr.map((x) => normalizuj(x[1])));
          if (l.size !== pr.length) greske.push(`${gdje} (Spojnice): neki pojam lijevo se ponavlja.`);
          if (d.size !== pr.length) greske.push(`${gdje} (Spojnice): neki pojam desno se ponavlja.`);
        }
      } else if (tip === 'asocijacija') {
        const K = q.kolone;
        if (!Array.isArray(K) || K.length !== 4) greske.push(`${gdje} (Asocijacija): trebaju tačno 4 kolone.`);
        else K.forEach((k, i) => {
          if (!k || !Array.isArray(k.polja) || k.polja.length !== 4 || !k.polja.every(str)) greske.push(`${gdje} (Asocijacija): kolona ${SLOVA[i]} treba 4 polja.`);
          if (!k || !str(k.rjesenje)) greske.push(`${gdje} (Asocijacija): kolona ${SLOVA[i]} nema rješenje.`);
        });
        if (!str(q.konacno)) greske.push(`${gdje} (Asocijacija): nema konačno rješenje.`);
      } else if (tip === 'sef') {
        const s = q.sifra;
        if (!Array.isArray(s) || s.length !== 4 || !s.every((x) => Number.isInteger(x) && x >= 0 && x <= 5)) greske.push(`${gdje} (Sef): šifra treba 4 broja od 0 do 5.`);
      } else if (tip !== 'pivo') greske.push(`${gdje}: nepoznat tip „${tip}“.`);
    });
  });
  return { greske, upozorenja };
}
