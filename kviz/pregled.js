// =====================================================================
// Kelt Pub kviz — pregled pitanja prije igranja (dio panela voditelja)
// Otvara se iz kartice „Pregled pitanja“, preko cijelog ekrana. Ulazi se istom prijavom kao u panel, jer JESTE panel.
// Novi kviz prvo stoji kao nacrt (ne može se pokrenuti). Kad je svako pitanje „Dobro“, jednim dodirom ide u panel.
//   kvizPitanja/{kvizId}_nacrt/{broj}             → { naziv, tekst, vrijeme }
//   kvizPitanja/{kvizId}_pregled/{broj}/{oznaka}  → { v: 'da' | 'ne', n: napomena }
// Oba čvora su pod kvizPitanja, pa za njih važi isto pravilo baze: čita i piše samo prijavljeni voditelj.
// Skida se tek kad se otvori, pa ne može usporiti ni pokvariti panel dok se kviz igra.
// =====================================================================
import { P, esc, potvrdi, obavijest, provjeriSet } from './kviz-zajednicko.js';
import { procitajUvoz } from './setovi.js';

const TEZINE = { L: 'Lako', S: 'Srednje', T: 'Teško' };
const RAZLOZI = ['Prelako', 'Preteško', 'Nejasno', 'Već bilo', 'Ne sviđa mi se'];
const STIL = `
.prg { position: fixed; inset: 0; z-index: 40; overflow-y: auto; overscroll-behavior: contain; background: var(--zelena-tamna); }
.prg [hidden] { display: none !important; }
.prg-sir { max-width: 760px; margin: 0 auto; padding-left: calc(14px + env(safe-area-inset-left)); padding-right: calc(14px + env(safe-area-inset-right)); }
.prg-vrh { position: sticky; top: 0; z-index: 2; background: var(--zelena-tamna); border-bottom: 1px solid rgba(217,169,59,.3); padding: calc(10px + env(safe-area-inset-top)) 0 10px; }
.prg-red { display: flex; align-items: center; gap: 10px; justify-content: space-between; }
.prg-red h2 { margin: 0; font-size: 1.15rem; }
.prg-red button { padding: 10px 14px; min-height: 44px; }
.prg-traka { display: flex; height: 8px; border-radius: 9px; overflow: hidden; background: rgba(0,0,0,.35); margin: 8px 0; }
.prg-traka i { display: block; transition: width .25s; } .prg-traka i:first-child { background: var(--tacno); } .prg-traka i:last-child { background: var(--crvena); }
.prg-izbor { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: 8px; margin-top: 8px; }
.prg select { width: 100%; min-height: 46px; padding: 0 10px; font: inherit; font-size: 16px; border-radius: 12px; background: #143b28; color: var(--krem); border: 1px solid rgba(217,169,59,.4); }
.prg h3 { margin: 24px 0 10px; color: var(--zlatna-svijetla); } .prg h3 small { color: var(--siva); font-weight: 400; margin-left: 6px; }
.prg-k { background: rgba(18,56,38,.85); border: 2px solid transparent; border-radius: 14px; padding: 14px; margin-bottom: 10px; scroll-margin-top: 210px; }
.prg-k p { margin: 4px 0 0; } .prg-k .gl { display: flex; justify-content: space-between; color: var(--siva); font-size: .85rem; }
.prg-k .pi { font-weight: 700; font-size: 1.08rem; line-height: 1.35; } .prg-k .od { color: var(--zlatna-svijetla); font-weight: 700; font-size: 1.05rem; }
.prg-k .ob { font-size: .95rem; line-height: 1.4; } .prg-k .na { color: var(--siva); font-size: .88rem; overflow-wrap: anywhere; }
.prg-k[data-v=da] { border-color: var(--tacno); } .prg-k[data-v=ne] { border-color: var(--crvena); }
.prg-b { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 12px; }
.prg-b button, .prg-z button, .prg-pk, .prg-sve { min-height: 46px; background: transparent; color: var(--krem); border: 1px solid rgba(245,239,224,.3); }
.prg-k[data-v=da] .da { background: #1f7a49; border-color: var(--tacno); } .prg-k[data-v=ne] .ne { background: #a53d2e; border-color: var(--crvena); }
.prg-zamj { display: none; margin-top: 10px; } .prg-k[data-v=ne] .prg-zamj { display: block; }
.prg-z { display: flex; flex-wrap: wrap; gap: 8px; } .prg-z button { padding: 0 14px; min-height: 44px; font-size: .92rem; font-weight: 600; }
.prg textarea { margin-top: 8px; min-height: 74px; font-size: 16px; }
.prg-pk { display: none; width: 100%; margin-top: 10px; border-style: dashed; }
.prg-skr .prg-k:not(.ot) .sad { display: none; } .prg-skr .prg-k:not(.ot) .prg-pk { display: block; }
.prg-sve { width: 100%; font-weight: 600; }
.prg-sk { display: flex; align-items: center; gap: 10px; min-height: 48px; } .prg-sk input { width: 22px; height: 22px; accent-color: var(--zlatna); }
.prg-dno { display: grid; gap: 14px; padding-top: 20px; padding-bottom: calc(50px + env(safe-area-inset-bottom)); } .prg-dno h3 { margin: 0 0 6px; } .prg-dno p { margin: 0 0 12px; line-height: 1.45; }
`;

// Oznaka zavisi samo od onoga što se pregleda: promijenjeno pitanje se samo vrati kao nepregledano, ostalo ostaje ocijenjeno.
function oznaka(q) {
  const s = JSON.stringify([q.p, String(q.o), q.objasnjenje || '', q.ponudjeni || [], q.dijelovi || []]);
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
  return 'q' + (a >>> 0).toString(16).padStart(8, '0') + (b >>> 0).toString(16).padStart(8, '0');
}
// igre i točenje piva se ne pregledaju (samo pitanja s odgovorom)
const stavke = (RUNDE) => RUNDE.flatMap((R, r) => (R.pitanja || []).map((q, i) => ({ q, r, i })).filter((x) => x.q && !x.q.tip && x.q.p).map((x) => ({ ...x, id: oznaka(x.q), mjesto: `${R.naziv}, ${x.i + 1}` })));
const bezTezine = (RUNDE) => RUNDE.map((R) => ({ ...R, pitanja: R.pitanja.map(({ t, ...q }) => q) }));
const niz = (x) => (Array.isArray(x) ? x : x == null || x === '' ? [] : [x]); // fajl s „prihvati“ kao tekstom ne smije oboriti pregled
const izbroj = (S, O) => { const da = S.filter((s) => O[s.id]?.v === 'da').length, ne = S.filter((s) => O[s.id]?.v === 'ne').length; return { n: S.length, da, ne, ostalo: S.length - da - ne }; };
const opis = (b, nacrt) => (b.ostalo === b.n ? 'nije pregledan' : b.ostalo ? `${b.n - b.ostalo} od ${b.n}` : b.ne ? `za mijenjanje: ${b.ne}` : nacrt ? 'odobren, još nije u panelu' : 'odobren');

// Svi kvizovi za pregled: nacrti i uvezeni koji još nisu igrani. Nacrt istog broja ima prednost (nova verzija).
async function ucitaj(db, odigrani) {
  // bez veze Firebase čeka u nedogled: poslije 10 s odustani, da se pregled ne otvori sam kasnije, preko kviza koji traje
  const [u, n, o] = await Promise.race([Promise.all([db.procitaj(P.pitanja()), db.procitaj(P.nacrti()), db.procitaj(P.pregledi())]), new Promise((_, ne) => setTimeout(() => ne(new Error('istek')), 10000))]);
  const brojevi = [...new Set([...Object.keys(u || {}), ...Object.keys(n || {})])].sort((a, b) => a - b);
  const lista = [];
  for (const broj of brojevi) {
    const nacrt = !!(n && n[broj]), v = nacrt ? n[broj] : u[broj];
    if (!v || (!nacrt && odigrani().has(v.naziv))) continue;
    try { const RUNDE = JSON.parse(v.tekst); lista.push({ broj, naziv: v.naziv || `Kviz ${broj}`, nacrt, uPanelu: !!(u && u[broj]), tekst: v.tekst, RUNDE, S: stavke(RUNDE), O: { ...((o && o[broj]) || {}) } }); } catch (e) { /* oštećen kviz panel prijavi sam */ }
  }
  return lista;
}

// Kratko stanje za karticu u panelu
export async function stanjePregleda({ db, odigrani }) {
  return (await ucitaj(db, odigrani)).map((k) => ({ broj: k.broj, naziv: k.naziv, tekst: opis(izbroj(k.S, k.O), k.nacrt) }));
}

// db: baza · odigrani(): Set naziva već igranih kvizova · igraSe(broj): čita iz baze · zasticeno(): da li baza odbija čitanje bez prijave · zatvoreno(): panel osvježi karticu
export async function otvoriPregled({ db, odigrani, igraSe, zasticeno, zatvoreno, broj }) {
  if (document.querySelector('.prg')) return;
  if (!document.getElementById('prg-stil')) { const s = document.createElement('style'); s.id = 'prg-stil'; s.textContent = STIL; document.head.append(s); }
  let LISTA = await ucitaj(db, odigrani), K = null, ceka = 0;
  const red = {}, tajmer = {}, neuspjelo = new Map(); // ključ je kviz/pitanje, jer se isto pitanje može naći u dva kviza
  const el = document.createElement('div'); el.className = 'prg'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Pregled pitanja');
  el.innerHTML = `
  <div class="prg-vrh"><div class="prg-sir">
    <div class="prg-red"><h2>Pregled pitanja</h2><button type="button" class="sporedno" data-x="zatvori">Zatvori</button></div>
    <div data-x="alat"><div class="prg-traka" aria-hidden="true"><i></i><i></i></div>
      <select data-x="kviz" aria-label="Kviz"></select>
      <div class="prg-izbor"><select data-x="runda" aria-label="Runda"></select><select data-x="filter" aria-label="Prikaz"><option value="sve">Sva pitanja</option><option value="nema">Nepregledana</option><option value="ne">Za mijenjanje</option></select></div>
      <div class="mali sivo" data-x="stanje" role="status" style="margin-top:6px"></div></div>
  </div></div>
  <div class="prg-sir"><label class="prg-sk" data-x="skrijRed"><input type="checkbox" data-x="skrij"> Sakrij odgovore, da probam sam</label><div data-x="lista"></div><p class="sivo centar" data-x="prazno" hidden style="padding:30px 0"></p></div>
  <div class="prg-sir prg-dno">
    <section class="kartica" data-x="kraj"><h3 data-x="kn"></h3><p data-x="kt"></p><button type="button" class="puno" data-x="kd"></button><textarea data-x="kopija" rows="6" readonly hidden aria-label="Primjedbe za kopiranje"></textarea></section>
    <section class="kartica"><details data-x="dodaj"><summary>Dodaj ili zamijeni kviz</summary><div style="display:grid;gap:12px;margin-top:12px">
      <p class="sivo mali" style="margin:0">Izaberi fajl (npr. kviz-8.json) ili zalijepi njegov cijeli tekst. Kviz prvo ide samo u pregled. Ako šalješ popravljenu verziju, ocjene nepromijenjenih pitanja ostaju.</p>
      <input type="file" data-x="fajl" accept=".json,.txt,application/json,text/plain"><textarea data-x="tekst" rows="4" placeholder="… ili zalijepi tekst ovdje" spellcheck="false" autocapitalize="none" autocomplete="off"></textarea>
      <button type="button" data-x="dodajB">Dodaj u pregled</button><div class="mali" data-x="poruka" aria-live="polite"></div></div></details>
      <button type="button" class="sporedno puno" data-x="ukloni" style="margin-top:12px">Ukloni nacrt</button></section>
  </div>`;
  const X = (i) => el.querySelector(`[data-x="${i}"]`), karte = (id) => el.querySelectorAll(`[data-id="${id}"]`), karta = (id) => karte(id)[0]; // ponovljeno pitanje ima dvije karte

  const pitanjeHtml = ({ q, i, id }) => {
    const pr = niz(q.prihvati).filter((x) => String(x).toLowerCase() !== String(q.o).toLowerCase());
    return `<article class="prg-k" data-id="${id}"><div class="gl"><span>${i + 1}</span><span>${TEZINE[q.t] || ''}</span></div>
    <p class="pi">${esc(q.p)}</p>${q.ponudjeni ? `<p class="na">${q.ponudjeni.map(esc).join(' · ')}</p>` : ''}
    <div class="sad"><p class="od">${esc(q.o)}</p>${q.objasnjenje ? `<p class="ob">${esc(q.objasnjenje)}</p>` : ''}${pr.length ? `<p class="na">Priznaje se i: ${pr.map(esc).join(', ')}</p>` : ''}${q.pola ? `<p class="na">Pola boda: ${niz(q.pola).map(esc).join(', ')}</p>` : ''}</div>
    <button type="button" class="prg-pk">Pokaži odgovor</button>
    <div class="prg-b"><button type="button" class="da" data-b="da">Dobro</button><button type="button" class="ne" data-b="ne">Mijenjaj</button></div>
    <div class="prg-zamj"><div class="prg-z">${RAZLOZI.map((z) => `<button type="button" data-z="${z}">${z}</button>`).join('')}</div><textarea maxlength="400" aria-label="Šta da se promijeni" placeholder="Šta da se promijeni? (nije obavezno)"></textarea></div></article>`;
  };
  const boji = (id) => {
    const x = K.O[id] || {};
    for (const e of karte(id)) {
      e.dataset.v = x.v || '';
      e.querySelectorAll('[data-b]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.b === x.v));
      const t = e.querySelector('textarea'); if (t !== document.activeElement && t.value !== (x.n || '')) t.value = x.n || '';
    }
  };
  const broji = () => {
    if (!K) return;
    const b = izbroj(K.S, K.O), [d, n] = el.querySelectorAll('.prg-traka i');
    d.style.width = `${b.da / b.n * 100}%`; n.style.width = `${b.ne / b.n * 100}%`;
    for (const o of X('kviz').options) { const k = LISTA.find((l) => l.broj === o.value); o.textContent = `${k.naziv}: ${opis(izbroj(k.S, k.O), k.nacrt)}`; }
    X('stanje').innerHTML = neuspjelo.size ? '<span class="crveno">Nije sačuvano. Provjeri internet, pa dodirni ponovo.</span>' : `${b.n - b.ostalo} od ${b.n} · ${ceka || Object.keys(tajmer).length ? 'čuvam…' : 'sačuvano'}`;
    el.querySelectorAll('[data-r]').forEach((s) => { const l = K.S.filter((x) => x.r === +s.dataset.r), g = l.filter((x) => K.O[x.id]?.v).length; s.querySelector('small').textContent = `${g} od ${l.length}`; s.querySelector('.prg-sve').hidden = g === l.length; });
    const a = b.ostalo ? 'dalje' : b.ne ? 'primjedbe' : K.nacrt ? 'panel' : 'gotovo';
    X('kn').textContent = { dalje: `Ostalo je još ${b.ostalo}`, primjedbe: `Sve pregledano, za mijenjanje: ${b.ne}`, panel: `${K.naziv} je odobren`, gotovo: `${K.naziv} je odobren` }[a];
    X('kt').textContent = { dalje: 'Kad sve pregledaš, ovdje se pojavi sljedeći korak.', primjedbe: 'Kopiraj primjedbe i zalijepi ih Claudeu u razgovor. Popravljen kviz dodaš ovdje ispod, pa pregledaš samo nova pitanja.', panel: K.uPanelu ? 'Ovim zamjenjuješ verziju koja je sada u panelu.' : 'Ubaci ga i moći ćeš da ga pokreneš kad dođe vrijeme.', gotovo: 'Već je u panelu i spreman za igranje.' }[a];
    X('kd').textContent = { dalje: 'Idi na sljedeće nepregledano', primjedbe: 'Kopiraj primjedbe', panel: 'Ubaci u panel', gotovo: '' }[a];
    X('kd').hidden = a === 'gotovo'; X('kd').dataset.a = a; if (a !== 'primjedbe') X('kopija').hidden = true;
  };
  const filtriraj = (gore = true) => {
    const r = X('runda').value, f = X('filter').value; let n = 0;
    for (const s of K.S) { const v = K.O[s.id]?.v, ok = (r === '' || s.r === +r) && (f === 'sve' || (f === 'nema' ? !v : v === f)); karte(s.id).forEach((a) => { a.hidden = !ok; }); n += ok; }
    el.querySelectorAll('[data-r]').forEach((s) => { s.hidden = !s.querySelector('article:not([hidden])'); });
    X('prazno').hidden = n > 0; X('prazno').textContent = 'Ovdje nema pitanja.'; if (gore) el.scrollTop = 0;
  };
  const crtaj = (b) => {
    K = LISTA.find((l) => l.broj === String(b)) || LISTA[LISTA.length - 1] || null;
    for (const i of ['alat', 'skrijRed', 'kraj']) X(i).hidden = !K;
    X('ukloni').hidden = !K || !K.nacrt;
    if (!K) { X('lista').innerHTML = ''; X('prazno').hidden = false; X('prazno').textContent = 'Nema neodigranih kvizova. Dodaj kviz ispod.'; X('dodaj').open = true; return; }
    X('kviz').innerHTML = LISTA.map((l) => `<option value="${esc(l.broj)}"></option>`).join(''); X('kviz').value = K.broj;
    const r = K.RUNDE.map((R, i) => [i, R.naziv]).filter(([i]) => K.S.some((s) => s.r === i));
    X('runda').innerHTML = '<option value="">Sve runde</option>' + r.map(([i, n]) => `<option value="${i}">${esc(n)}</option>`).join('');
    X('lista').innerHTML = r.map(([i, n]) => `<section data-r="${i}"><h3>${esc(n)}<small></small></h3>${K.S.filter((s) => s.r === i).map(pitanjeHtml).join('')}<button type="button" class="prg-sve">Sve ostalo u ovoj rundi je dobro</button></section>`).join('');
    X('filter').value = 'sve'; K.S.forEach((s) => boji(s.id)); filtriraj(); broji();
  };
  // jedan upis po pitanju u isto vrijeme, uvijek zadnje stanje
  const kljuc = (id, k = K) => `${k.broj}/${id}`;
  const cuvaj = (id, k = K) => {
    const kl = kljuc(id, k);
    if (tajmer[kl]) clearTimeout(tajmer[kl].t); delete tajmer[kl]; ceka++; broji();
    red[kl] = (red[kl] || Promise.resolve()).then(() => { const x = k.O[id], put = `${P.pregledi()}/${kl}`; return x && x.v ? db.postavi(put, { v: x.v, n: x.v === 'ne' ? (x.n || '').slice(0, 400) : '' }) : db.obrisi(put); })
      .then(() => { neuspjelo.delete(kl); }, () => { neuspjelo.set(kl, [id, k]); }).finally(() => { ceka--; broji(); });
    return red[kl];
  };
  const ponovi = () => { for (const [id, k] of [...neuspjelo.values()]) cuvaj(id, k); };
  const snimiKucanje = () => { for (const { id, k } of Object.values(tajmer)) cuvaj(id, k); };
  // bez interneta Firebase upis čeka vezu, pa se ne smije čekati beskonačno; vraća da li je sve sačuvano
  const dovrsi = () => { snimiKucanje(); ponovi(); return Promise.race([Promise.all(Object.values(red)).then(() => !neuspjelo.size), new Promise((r) => setTimeout(() => r(false), 5000))]); };
  // izlaz iz aplikacije, osvježavanje ili „nazad“ usred kucanja: napomena ne čeka
  const kadOde = () => { if (document.hidden) snimiKucanje(); };
  document.addEventListener('visibilitychange', kadOde); window.addEventListener('pagehide', snimiKucanje);

  X('lista').addEventListener('click', (e) => {
    const a = e.target.closest('article'), id = a && a.dataset.id, b = e.target.closest('[data-b]'), z = e.target.closest('[data-z]');
    if (e.target.closest('.prg-pk')) return a.classList.add('ot');
    if (e.target.closest('.prg-sve')) { const r = +e.target.closest('[data-r]').dataset.r; for (const s of K.S) if (s.r === r && !K.O[s.id]?.v) { K.O[s.id] = { v: 'da' }; boji(s.id); cuvaj(s.id); } return; }
    if (b) { const x = K.O[id] || {}; if (neuspjelo.has(kljuc(id)) && x.v === b.dataset.b) return ponovi(); if (x.v === b.dataset.b) delete K.O[id]; else K.O[id] = { n: x.n || '', v: b.dataset.b }; boji(id); cuvaj(id); }
    if (z) { const n = (K.O[id].n || '').trim(); if (!n.includes(z.dataset.z)) K.O[id] = { v: 'ne', n: n ? `${n}, ${z.dataset.z}` : z.dataset.z }; a.querySelector('textarea').value = K.O[id].n; boji(id); cuvaj(id); }
  });
  X('lista').addEventListener('input', (e) => { const a = e.target.closest('article'); if (!a || e.target.tagName !== 'TEXTAREA') return; const id = a.dataset.id, k = K; k.O[id] = { v: 'ne', n: e.target.value }; const kl = kljuc(id, k); if (tajmer[kl]) clearTimeout(tajmer[kl].t); tajmer[kl] = { id, k, t: setTimeout(() => cuvaj(id, k), 700) }; broji(); });
  X('lista').addEventListener('focusout', (e) => { const a = e.target.closest('article'); if (a) snimiKucanje(); });
  X('kviz').onchange = async () => { const b = X('kviz').value; await dovrsi(); crtaj(b); };
  X('runda').onchange = X('filter').onchange = () => filtriraj();
  X('skrij').onchange = () => { X('lista').classList.toggle('prg-skr', X('skrij').checked); el.querySelectorAll('.ot').forEach((a) => a.classList.remove('ot')); };

  const provjeri = (RUNDE) => { try { return provjeriSet(bezTezine(RUNDE)); } catch (e) { return { greske: ['Kviz nije u ispravnom obliku.'], upozorenja: [] }; } };
  const NEZASTICENO = 'Zaustavljeno: nova pravila baze nisu objavljena, pa bi pitanja svako mogao vidjeti. Objavi pravila u Firebase konzoli.';
  const PROMIJENJENO = 'Kviz je u međuvremenu promijenjen na drugom uređaju. Učitano je novo stanje, pogledaj ga još jednom.';
  X('kd').onclick = async () => {
    const a = X('kd').dataset.a;
    if (a === 'dalje') { X('runda').value = ''; X('filter').value = 'sve'; filtriraj(false); const s = K.S.find((x) => !K.O[x.id]?.v); if (s) karta(s.id).scrollIntoView({ block: 'start' }); return; }
    if (a === 'primjedbe') {
      const l = K.S.filter((s) => K.O[s.id]?.v === 'ne');
      const t = `Pregledao sam ${K.naziv}. Za mijenjanje: ${l.length}\n` + l.map((s) => `- ${s.mjesto}: ${s.q.p} (${s.q.o})${K.O[s.id].n ? ` → ${K.O[s.id].n.trim()}` : ''}`).join('\n');
      X('kopija').value = t; X('kopija').hidden = false;
      try { await navigator.clipboard.writeText(t); X('kd').textContent = 'Kopirano'; setTimeout(broji, 2000); } catch (e) { X('kopija').focus(); X('kopija').select(); }
      return;
    }
    if (a !== 'panel') return;
    const pr = provjeri(K.RUNDE);
    if (pr.greske.length) return obavijest(`Kviz ima grešku i ne može u panel: ${pr.greske[0]}`);
    if (!(await potvrdi(`${K.uPanelu ? 'Zamijeniti' : 'Ubaciti'} „${K.naziv}“ u panel${K.uPanelu ? 'u' : ''}?`))) return;
    X('kd').disabled = true;
    try {
      if (!(await dovrsi())) return obavijest('Zadnje ocjene još nisu sačuvane. Provjeri internet, pa pokušaj ponovo.');
      if (!(await zasticeno())) return obavijest(NEZASTICENO);
      // drugi uređaj je u međuvremenu mogao dodati novu verziju ili promijeniti ocjenu: u panel ide samo ono što je zaista odobreno
      const L = await ucitaj(db, odigrani), s = L.find((l) => l.broj === K.broj), b = s && izbroj(s.S, s.O);
      if (!s || !s.nacrt || s.tekst !== K.tekst || b.ostalo || b.ne) { LISTA = L; crtaj(K.broj); return obavijest(PROMIJENJENO); }
      if (await igraSe(K.broj)) return obavijest('Ovaj kviz se upravo igra. Ubaci novu verziju kad završi.');
      // jedan upis za oba mjesta: ili je kviz u panelu i nacrta nema, ili se ništa nije promijenilo
      const [gore] = P.pitanja().split('/'), put = (p) => `${p.slice(gore.length + 1)}/${K.broj}`;
      await db.azuriraj(gore, { [put(P.pitanja())]: { naziv: K.naziv, tekst: JSON.stringify(bezTezine(K.RUNDE)), vrijeme: db.sad() }, [put(P.nacrti())]: null });
      await obavijest(`„${K.naziv}“ je u panelu.`); location.reload();
    } catch (e) { obavijest('Nije uspjelo. Provjeri internet, pa pokušaj ponovo.'); } finally { X('kd').disabled = false; }
  };

  const kaze = (t, boja) => { X('poruka').innerHTML = `<span class="${boja}">${t}</span>`; };
  X('fajl').onchange = async (e) => { const f = e.target.files[0]; if (f) { X('tekst').value = await f.text(); kaze(`Učitan fajl ${esc(f.name)}. Dodirni „Dodaj u pregled“.`, 'zlatno'); } };
  X('dodajB').onclick = async () => {
    let k; try { k = procitajUvoz(X('tekst').value); } catch (e) { return kaze(esc(e.message), 'crveno'); }
    const pr = provjeri(k.runde);
    if (pr.greske.length) return kaze(`<b>${esc(k.naziv)} nije dodan:</b><br>${pr.greske.slice(0, 12).map(esc).join('<br>')}`, 'crveno');
    X('dodajB').disabled = true;
    try {
      await dovrsi();
      if (!(await zasticeno())) return kaze(NEZASTICENO, 'crveno');
      await db.postavi(`${P.nacrti()}/${k.broj}`, { naziv: k.naziv, tekst: JSON.stringify(k.runde), vrijeme: db.sad() });
      LISTA = await ucitaj(db, odigrani); X('tekst').value = ''; X('fajl').value = ''; X('poruka').innerHTML = ''; X('dodaj').open = false; crtaj(k.broj);
      // ocjene pitanja kojih više nema u novoj verziji
      const ima = new Set(K.S.map((s) => s.id)); for (const id of Object.keys(K.O)) if (!ima.has(id)) { delete K.O[id]; cuvaj(id); }
    } catch (e) { kaze('Nije uspjelo. Provjeri internet, pa pokušaj ponovo.', 'crveno'); } finally { X('dodajB').disabled = false; }
  };
  X('ukloni').onclick = async () => {
    if (!(await potvrdi(`Ukloniti nacrt „${K.naziv}“?${K.uPanelu ? ' Verzija u panelu ostaje.' : ''}`))) return;
    try {
      const L = await ucitaj(db, odigrani), s = L.find((l) => l.broj === K.broj);
      if (s && s.nacrt && s.tekst !== K.tekst) { LISTA = L; crtaj(K.broj); return obavijest(PROMIJENJENO); }
      await db.obrisi(`${P.nacrti()}/${K.broj}`); LISTA = await ucitaj(db, odigrani); crtaj();
    } catch (e) { obavijest('Nije uspjelo. Provjeri internet.'); }
  };
  X('zatvori').onclick = async () => { if (!(await dovrsi()) && !(await potvrdi('Zadnje ocjene još nisu sačuvane (slab internet). Ipak zatvoriti?'))) return; document.removeEventListener('visibilitychange', kadOde); window.removeEventListener('pagehide', snimiKucanje); el.remove(); document.body.style.overflow = ''; if (zatvoreno) zatvoreno(); };

  document.body.append(el); document.body.style.overflow = 'hidden'; crtaj(broj);
}
