// =====================================================================
// Kelt Pub kviz — promotivna animacija za TV dok igra nije pokrenuta
// Ista priča kao story reklama (oko 31 s, vrti se u krug), položena za TV 16:9.
// Pozornica je 1920×1080 i skalira se na veličinu ekrana.
// =====================================================================
import { SIMBOLI } from './kviz-zajednicko.js';
// Primjeri su izmišljeni i ne ponavljaju se ni u jednom pravom kvizu.
const TRAJANJE = 34.8;
let el = null, rafId = null, t0 = 0, render = null;

const CSS = `
#promo { position: fixed; inset: 0; z-index: 5; overflow: hidden; background: radial-gradient(ellipse at 50% 30%, #1d5a3c 0%, #0b2318 55%, #061209 100%); }
#promo .pz { position: absolute; left: 50%; top: 50%; width: 1920px; height: 1080px; transform-origin: 0 0; color: #f5efe0; font-family: "Roboto Condensed", "Arial Narrow", system-ui, sans-serif; }
#promo .sc { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; text-align: center; opacity: 0; }
#promo .zl { color: #e2b54a; }
#promo .b { position: absolute; border-radius: 50%; background: radial-gradient(circle, rgba(240,201,94,.45), rgba(240,201,94,0) 70%); }
#promo .big { font-weight: 800; letter-spacing: -.01em; line-height: .95; }
#promo .chip { display: inline-block; padding: 22px 44px; border-radius: 14px; background: linear-gradient(#1a5236, #0f3221); border: 3px solid #b8913a; box-shadow: 0 6px 0 #06140d; color: #f5efe0; font-weight: 800; font-size: 60px; margin: 14px; }
#promo .tel { width: 460px; height: 830px; border-radius: 60px; border: 12px solid #1a1a1a; background: #0f2e1f; box-shadow: 0 40px 90px rgba(0,0,0,.6), 0 0 0 3px #3a3a3a; padding: 54px 34px; display: flex; flex-direction: column; gap: 26px; text-align: left; }
#promo .tel .z { background: rgba(217,169,59,.2); color: #f0c95e; font-weight: 800; font-size: 24px; padding: 8px 18px; border-radius: 99px; align-self: flex-start; }
#promo .tel .p { font-size: 40px; font-weight: 800; line-height: 1.2; }
#promo .tel .unos { border: 3px solid rgba(217,169,59,.6); border-radius: 20px; padding: 20px 24px; font-size: 40px; font-weight: 700; min-height: 92px; }
#promo .tel .dug { background: #e2b54a; color: #0b2318; border-radius: 20px; padding: 22px; font-size: 36px; font-weight: 800; text-align: center; }
#promo .t { border-radius: 12px; display: grid; place-items: center; font-weight: 800; background: linear-gradient(#1a5236, #0f3221); border: 3px solid #b8913a; box-shadow: 0 4px 0 #06140d; color: #f0c95e; }
#promo .t.o { background: #0b2318; border-color: #f5efe0; color: #f5efe0; box-shadow: none; }
#promo .t.ok { background: linear-gradient(#2f9c58, #1c703c); border-color: #8ff0b0; color: #fff; }
#promo .g { display: grid; grid-template-columns: repeat(2, 250px); gap: 12px 16px; }
#promo .g .t { height: 76px; font-size: 32px; }
#promo .g .rj { height: 84px; font-size: 36px; }
#promo .kon { width: 340px; height: 130px; font-size: 52px; background: linear-gradient(#f0c95e, #d9a93b); border-color: #f7e2a4; color: #1a1300; box-shadow: 0 6px 0 #6e5010; }
#promo .mbc { font-size: 200px; font-weight: 800; color: #1a1300; padding: 0 60px; border-radius: 24px; background: linear-gradient(#f0c95e, #d9a93b); border: 6px solid #f7e2a4; box-shadow: 0 10px 0 #6e5010, 0 0 60px rgba(240,201,94,.35); line-height: 1.1; }
#promo .mbn { display: flex; gap: 18px; margin-top: 46px; }
#promo .mbn .t { width: 150px; height: 120px; font-size: 64px; color: #f5efe0; }
#promo .mbn .t.w { width: 210px; }
#promo .mbn .t.u { background: #0f2c1e; border-color: #24463a; color: #5f7d6d; box-shadow: none; }
#promo .mbe { margin-top: 46px; min-width: 1100px; padding: 24px 40px; border-radius: 22px; background: #0b2318; border: 4px solid #1d5a3c; display: flex; justify-content: space-between; align-items: center; font-size: 72px; font-weight: 800; }
#promo .mbe b { color: #f0c95e; }
#promo .sf { display: grid; gap: 18px; padding: 28px 34px; border-radius: 30px; background: #0b2318; border: 4px solid #1d5a3c; }
#promo .sfr { display: flex; align-items: center; gap: 18px; }
#promo .sfs { width: 120px; height: 120px; border-radius: 18px; background: linear-gradient(#fbf7ec, #e9dfc4); border: 4px solid #b8913a; box-shadow: 0 6px 0 #06140d; display: grid; place-items: center; font-size: 78px; }
#promo .sfs .simb { width: 1em; height: 1em; display: block; }
#promo .sfl { display: grid; grid-template-columns: repeat(2, 34px); gap: 10px; margin-left: 16px; }
#promo .sfl i { width: 34px; height: 34px; border-radius: 50%; background: #0b2318; border: 3px solid #24463a; box-sizing: border-box; }
#promo .sfl i.c { background: #ff3b30; border-color: #ffffff55; box-shadow: 0 0 16px #ff3b30; }
#promo .sfl i.y { background: #ffd60a; border-color: #ffffff55; box-shadow: 0 0 16px #ffd60a; }
#promo .spj { display: grid; grid-template-columns: repeat(2, 380px); gap: 16px 70px; }
#promo .spj .t { height: 92px; font-size: 44px; color: #f5efe0; }
#promo .t.sel { background: linear-gradient(#f0c95e, #d9a93b); border-color: #f7e2a4; color: #1a1300; }
#promo .t.ne { background: linear-gradient(#d65a48, #a3352a); border-color: #ffb4a8; color: #fff; }
#promo .broj { font-size: 260px; font-weight: 800; color: #e2b54a; line-height: 1; font-variant-numeric: tabular-nums; }
#promo .opis { font-size: 60px; font-weight: 800; }
`;

const HTML = `<div class="pz" id="pz">
  <div id="pBok"></div>
  <div class="sc" id="p1" style="gap:90px">
    <img id="pKrigla" src="logo-krigla.png" alt="" style="height:560px">
    <div style="display:flex;flex-direction:column;align-items:center">
      <img id="pLogo" src="logo-kelt.png" alt="Kelt Pub" style="width:820px">
      <div class="big" id="pKviz" style="font-size:300px;margin-top:20px">KVIZ</div>
      <div class="big zl" id="pVece" style="font-size:140px">VEČE</div>
    </div>
  </div>
  <div class="sc" id="p2" style="gap:140px">
    <div class="big" style="font-size:130px;text-align:left">Igra se<br><span class="zl">na telefonu</span></div>
    <div class="tel" id="pTel">
      <div class="z">Opšte znanje · 3/10 · 0:21</div>
      <div class="p">U kom gradu je Kelt Pub?</div>
      <div class="unos" id="pUnos"></div>
      <div class="dug" id="pDug">Pošalji odgovor</div>
    </div>
  </div>
  <div class="sc" id="p3" style="flex-direction:column">
    <div class="big" style="font-size:130px;margin-bottom:60px">+ igre iz <span class="zl">Slagalice</span></div>
    <div id="pChip" style="width:1500px"><span class="chip">Moj broj</span><span class="chip">Spojnice</span><span class="chip">Asocijacije</span><span class="chip">Otključaj sef</span></div>
  </div>
  <div class="sc" id="pM" style="flex-direction:column">
    <div class="big" style="font-size:90px;margin-bottom:40px">Moj broj</div>
    <div class="mbc" id="pMc">524</div>
    <div class="mbn" id="pMn"><div class="t">5</div><div class="t">3</div><div class="t">7</div><div class="t">2</div><div class="t w">25</div><div class="t w">100</div></div>
    <div class="mbe"><span id="pMe"></span><b id="pMr"></b></div>
  </div>
  <div class="sc" id="pJ" style="flex-direction:column">
    <div class="big" style="font-size:90px;margin-bottom:46px">Spojnice <span class="zl">· životinja i mladunče</span></div>
    <div class="spj" id="pJg"></div>
  </div>
  <div class="sc" id="pS" style="gap:110px">
    <div style="text-align:left">
      <div class="big" style="font-size:130px">Otključaj<br><span class="zl">sef</span></div>
      <div style="font-size:46px;font-weight:700;color:#c9d6cd;margin-top:40px;line-height:1.5"><i style="display:inline-block;width:34px;height:34px;border-radius:50%;background:#ff3b30;vertical-align:-4px"></i> pravo mjesto<br><i style="display:inline-block;width:34px;height:34px;border-radius:50%;background:#ffd60a;vertical-align:-4px"></i> postoji, drugo mjesto</div>
      <div id="pSo" style="margin-top:46px;display:inline-block;font-size:64px;font-weight:800;color:#fff;background:linear-gradient(#2f9c58,#1c703c);border:4px solid #8ff0b0;padding:16px 40px;border-radius:20px">🔓 Otključano!</div>
    </div>
    <div class="sf" id="pSf"></div>
  </div>
  <div class="sc" id="pA" style="flex-direction:column">
    <div class="big" style="font-size:100px;margin-bottom:50px">Asocijacije <span class="zl">na svom telefonu</span></div>
    <div style="display:flex;align-items:center;gap:50px">
      <div class="g" id="pG1"></div>
      <div class="t kon" id="pKon">KONAČNO</div>
      <div class="g" id="pG2"></div>
    </div>
  </div>
  <div class="sc" id="p4" style="gap:120px">
    <svg width="560" height="960" viewBox="0 -70 400 790" style="overflow:visible" aria-hidden="true">
      <defs>
        <linearGradient id="pgPivo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7c04a"/><stop offset=".6" stop-color="#e09a1c"/><stop offset="1" stop-color="#b8700e"/></linearGradient>
        <linearGradient id="pgPjena" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#f1dfb5"/></linearGradient>
        <linearGradient id="pgHrom" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d9493"/><stop offset=".45" stop-color="#f2f5f4"/><stop offset="1" stop-color="#6f7675"/></linearGradient>
        <linearGradient id="pgMlaz" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c98516"/><stop offset=".5" stop-color="#ffd36a"/><stop offset="1" stop-color="#c98516"/></linearGradient>
        <clipPath id="pcCasa"><path id="pCasaClip" d="M55,150 L345,150 Q366,180 360,212 L306,700 L94,700 L40,212 Q34,180 55,150 Z"/></clipPath>
      </defs>
      <rect x="150" y="0" width="100" height="26" rx="8" fill="url(#pgHrom)"/>
      <rect x="186" y="-60" width="28" height="70" rx="10" fill="#2e7d4f"/>
      <circle cx="200" cy="-60" r="16" fill="#e2b54a"/>
      <path d="M182,26 L218,26 L214,66 Q214,74 206,74 L194,74 Q186,74 186,66 Z" fill="url(#pgHrom)"/>
      <rect id="pMlaz" x="194" y="74" width="12" height="0" rx="6" fill="url(#pgMlaz)" opacity=".95"/>
      <g id="pCasa1"><path d="M55,150 L345,150 Q366,180 360,212 L306,700 L94,700 L40,212 Q34,180 55,150 Z" fill="rgba(255,255,255,.07)"/></g>
      <g clip-path="url(#pcCasa)">
        <rect id="pPivo" x="-200" y="760" width="800" height="800" fill="url(#pgPivo)"/>
        <g id="pMjeh"></g>
        <rect id="pPjena" x="-200" y="760" width="800" height="0" fill="url(#pgPjena)"/>
        <g id="pKapice"></g>
      </g>
      <g id="pCasa2">
        <path d="M55,150 L345,150 Q366,180 360,212 L306,700 L94,700 L40,212 Q34,180 55,150 Z" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="7"/>
        <path d="M70,215 L118,680" stroke="rgba(255,255,255,.28)" stroke-width="14" stroke-linecap="round"/>
        <rect x="36" y="295" width="328" height="6" fill="#e2b54a" opacity=".95"/>
        <ellipse cx="200" cy="702" rx="108" ry="10" fill="rgba(255,255,255,.18)"/>
      </g>
    </svg>
    <div style="text-align:left">
      <div class="big" style="font-size:130px">Natoči pivo<br><span class="zl">za ekipu</span></div>
      <div id="pTura" style="margin-top:60px">
        <div style="font-size:54px;font-weight:700;color:#c9d6cd">najbolje natočeno pivo dobija</div>
        <div class="big zl" style="font-size:116px;margin-top:12px">TURU NA<br>RAČUN KUĆE</div>
      </div>
    </div>
  </div>
  <div class="sc" id="p5" style="gap:170px">
    <div id="pN1"><div class="broj">9</div><div class="opis">rundi</div></div>
    <div id="pN2"><div class="broj" id="pB2">50</div><div class="opis">pitanja</div></div>
    <div id="pN3"><div class="broj">1</div><div class="opis zl">pobjednik večeri</div></div>
  </div>
  <div class="sc" id="p6" style="gap:110px">
    <div style="display:flex;flex-direction:column;align-items:flex-start;text-align:left">
      <div class="big" id="pC1" style="font-size:190px">Skupi<br><span class="zl">ekipu!</span></div>
      <div id="pC5" style="margin-top:70px;font-size:56px;font-weight:800;color:#0b2318;background:#e2b54a;padding:26px 54px;border-radius:99px">Kviz uskoro počinje</div>
    </div>
    <div style="display:flex;flex-direction:column;align-items:center">
      <img id="pC2" src="logo-krigla.png" alt="" style="height:380px">
      <img id="pC3" src="logo-kelt.png" alt="Kelt Pub" style="width:680px;margin-top:10px">
      <div id="pC4" style="font-size:64px;font-weight:800;margin-top:24px;letter-spacing:.3em">FOČA</div>
    </div>
  </div>
</div>`;

function napravi() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
  el = document.createElement('div'); el.id = 'promo'; el.setAttribute('aria-label', 'Kelt kviz — uskoro počinje'); el.innerHTML = HTML;
  document.body.append(el);
  const $ = (id) => el.querySelector('#' + id);
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lin = (t, a, b) => cl((t - a) / (b - a));
  const eo = (x) => 1 - Math.pow(1 - x, 3);
  const back = (x) => { const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const vis = (e, t, a, b, u = .35) => { e.style.opacity = Math.min(lin(t, a, a + u), 1 - lin(t, b - u, b)); };
  let sj = 11; const r = () => (sj = (sj * 16807) % 2147483647) / 2147483647;
  const bok = []; for (let i = 0; i < 14; i++) { const d = document.createElement('div'); d.className = 'b'; const s = 80 + r() * 240; d.style.width = d.style.height = s + 'px'; $('pBok').append(d); bok.push({ d, x: r() * 1920, y: r() * 1080, v: 20 + r() * 40, a: .15 + r() * .3 }); }
  // asocijacija: A,B lijevo · konačno · C,D desno
  const AS = [['Bombarder', 'Legija', 'Adam', 'Mačak', 'CRNO'], ['Kraljica', 'Dugme', 'Lađa', 'Luk', 'BIJELO'], ['Biljka', 'Piće', 'Parket', 'Šećer', 'BAMBUS'], ['Stolni tenis', 'Kompas', 'Korona', 'Barut', 'KINA']];
  const polja = [[], [], [], []], rjs = [];
  [[0, 1, 'pG1'], [2, 3, 'pG2']].forEach(([a, b, g]) => {
    for (let i = 0; i < 4; i++) for (const k of [a, b]) { const d = document.createElement('div'); d.className = 't'; d.dataset.t = AS[k][i]; d.dataset.o = 'ABCD'[k] + (i + 1); $(g).append(d); polja[k][i] = d; }
    for (const k of [a, b]) { const d = document.createElement('div'); d.className = 't rj'; $(g).append(d); rjs[k] = d; }
  });
  const OTV = [[0, 0], [1, 1], [2, 0], [3, 2], [0, 3], [1, 0], [3, 3], [2, 2]];
  const kap = []; for (let i = 0; i < 16; i++) { const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); $('pKapice').append(c); kap.push(c); }
  const mjS = []; for (let i = 0; i < 24; i++) { const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('fill', 'rgba(255,255,255,.6)'); $('pMjeh').append(c); mjS.push({ c, x: 80 + r() * 240, f: r(), v: .35 + r() * .5, rr: 1.5 + r() * 2.5 }); }
  const ODG = 'Foča';
  const SEF = [[1, 1, 4, 2, 0, 1], [3, 0, 5, 1, 2, 2], [3, 5, 0, 1, 4, 0]]; // 4 simbola, crvenih, žutih
  const sfRed = SEF.map((g) => { const d = document.createElement('div'); d.className = 'sfr';
    d.innerHTML = g.slice(0, 4).map((x) => `<div class="sfs">${SIMBOLI[x]}</div>`).join('') + `<div class="sfl">${'<i class="c"></i>'.repeat(g[4])}${'<i class="y"></i>'.repeat(g[5])}${'<i></i>'.repeat(4 - g[4] - g[5])}</div>`;
    $('pSf').append(d); return d; });
  const SPL = ['Krava', 'Konj', 'Ovca', 'Koza', 'Svinja', 'Kokoš'], SPD = ['Pile', 'Jagnje', 'Tele', 'Prase', 'Ždrijebe', 'Jare'];
  const SPP = [[0, 2], [2, 1], [1, 3, 'ne'], [4, 3], [5, 0], [3, 5]]; // [lijevo, desno, pogrešno?] redom poteza; Konj ostaje crven (jedan pokušaj)
  const spL = [], spD = [];
  for (let i = 0; i < 6; i++) { const a = document.createElement('div'); a.className = 't'; a.textContent = SPL[i]; const b = document.createElement('div'); b.className = 't'; b.textContent = SPD[i]; $('pJg').append(a, b); spL.push(a); spD.push(b); }
  const MB = ['5', '×', '100', '+', '25', '−', '3', '+', '2'], MBV = [5, 500, 500, 500, 525, 525, 522, 522, 524];
  const MBI = { 0: 0, 2: 5, 4: 4, 6: 1, 8: 3 }; // token → indeks broja koji se troši

  render = (t) => {
    const T = t;
    for (const b of bok) { b.d.style.transform = `translate(${b.x - 100}px, ${((b.y - b.v * t * 4) % 1300 + 1300) % 1300 - 150}px)`; b.d.style.opacity = b.a; }
    // 1: logo, KVIZ VEČE
    vis($('p1'), t, 0, 3.4, .3);
    $('pKrigla').style.transform = `scale(${.4 + .6 * back(lin(t, .05, .7))})`;
    $('pLogo').style.opacity = lin(t, .4, .9);
    const k = lin(t, 1.0, 1.35); $('pKviz').style.opacity = k; $('pKviz').style.transform = `scale(${2.2 - 1.2 * eo(k)})`;
    const v = lin(t, 1.4, 1.8); $('pVece').style.opacity = v; $('pVece').style.transform = `translateY(${60 * (1 - eo(v))}px)`;
    // 2: telefon
    vis($('p2'), t, 3.2, 6.8);
    $('pTel').style.transform = `translateY(${300 * (1 - eo(lin(t, 3.2, 3.9)))}px)`;
    $('pUnos').textContent = ODG.slice(0, Math.floor(ODG.length * lin(t, 4.3, 5.1))) + (t > 4.2 && t < 5.4 && Math.floor(t * 3) % 2 ? '|' : '');
    const ok = t > 5.6; $('pDug').textContent = ok ? '✓ Tačno! +1 bod' : 'Pošalji odgovor'; $('pDug').style.background = ok ? '#2f9c58' : '#e2b54a'; $('pDug').style.color = ok ? '#fff' : '#0b2318';
    // 3: igre
    vis($('p3'), t, 6.6, 8.8);
    [...$('pChip').children].forEach((c, i) => { const p = lin(t, 6.8 + i * .2, 7.15 + i * .2); c.style.opacity = p; c.style.transform = `scale(${.3 + .7 * back(p)}) rotate(${(i % 2 ? 3 : -3) * (1 - p)}deg)`; });
    // 3c: moj broj (8.6 – 12.4)
    vis($('pM'), t, 8.6, 12.4);
    const nT = Math.floor(lin(t, 9.2, 11.0) * MB.length + .0001);
    $('pMe').textContent = MB.slice(0, nT).join(' ');
    [...$('pMn').children].forEach((e, i) => e.classList.toggle('u', Object.entries(MBI).some(([tok, bi]) => bi === i && +tok < nT)));
    $('pMr').textContent = nT ? (t > 11.2 ? '= 524 🎯' : '= ' + MBV[nT - 1]) : '';
    $('pMc').style.transform = `scale(${t > 11.2 ? 1 + .08 * Math.sin(Math.PI * lin(t, 11.2, 11.5)) : 1})`;
    // 3e: spojnice (12.2 – 15.8)
    vis($('pJ'), t, 12.2, 15.8);
    spL.forEach((e) => { e.className = 't'; }); spD.forEach((e) => { e.className = 't'; });
    const crveni = new Set();
    SPP.forEach(([l, d, ne], n) => {
      const a = 12.7 + n * .4;
      if (t >= a + .3) { if (ne) crveni.add(l); else { crveni.delete(l); spL[l].className = 't ok'; spD[d].className = 't ok'; } }
      else if (t >= a) { spL[l].className = 't sel'; if (t >= a + .15) spD[d].className = 't sel'; }
    });
    crveni.forEach((l) => { if (spL[l].className === 't') spL[l].className = 't ne'; });
    { // asocijacija, pomjerena za 7 s
      const t = T - 7.0;
      // 3b: asocijacija
      vis($('pA'), t, 8.6, 13.0);
      polja.forEach((K) => K.forEach((p) => { p.className = 't'; p.textContent = p.dataset.o; p.style.transform = ''; }));
      OTV.forEach(([kk, i], n) => { const f = lin(t, 9.0 + n * .28, 9.2 + n * .28); const p = polja[kk][i]; if (f > 0) { p.style.transform = `scaleY(${Math.abs(1 - 2 * f)})`; if (f >= .5) { p.className = 't o'; p.textContent = p.dataset.t; } } });
      rjs.forEach((e, kk) => { e.className = 't rj'; e.textContent = 'ABCD'[kk] + ' ?'; e.style.transform = ''; });
      [[0, 11.3], [1, 11.55], [2, 11.8], [3, 12.05]].forEach(([kk, a]) => { if (t > a) { rjs[kk].className = 't rj ok'; rjs[kk].textContent = AS[kk][4]; polja[kk].forEach((p) => { p.className = 't ok'; p.textContent = p.dataset.t; }); rjs[kk].style.transform = `scale(${1 + .12 * Math.sin(Math.PI * lin(t, a, a + .25))})`; } });
      const ko = t > 12.3; $('pKon').className = ko ? 't kon ok' : 't kon'; $('pKon').textContent = ko ? 'PANDA' : 'KONAČNO';
      $('pKon').style.transform = `scale(${ko ? 1 + .12 * Math.sin(Math.PI * lin(t, 12.3, 12.6)) : 1})`;
    }
    // 3d: sef (19.8 – 23.8)
    vis($('pS'), t, 19.8, 23.8);
    sfRed.forEach((d, i) => { const p = lin(t, 20.3 + i * .9, 20.6 + i * .9); d.style.opacity = p; d.style.transform = `translateX(${120 * (1 - eo(p))}px)`; });
    const so = lin(t, 22.7, 23.0); $('pSo').style.opacity = so; $('pSo').style.transform = `scale(${.5 + .5 * back(so)})`;
    { // pivo, brojke i poziv, pomjereno za 10.8 s
      const t = T - 10.8;
      // 4: natoči pivo
      vis($('p4'), t, 12.8, 18.0);
      const rot = `rotate(${24 * (1 - eo(lin(t, 14.6, 15.4)))} 200 165)`;
      $('pCasa1').setAttribute('transform', rot); $('pCasa2').setAttribute('transform', rot); $('pCasaClip').setAttribute('transform', rot);
      const toci = t > 13.3 && t < 16.4, nivo = .74 * eo(lin(t, 13.4, 15.4)), pj = .26 * eo(lin(t, 15.2, 16.3));
      const yP = 700 - nivo * 550, yJ = yP - pj * 550;
      $('pPivo').setAttribute('y', yP); $('pPjena').setAttribute('y', yJ); $('pPjena').setAttribute('height', Math.max(0, yP - yJ + 2));
      kap.forEach((c, i) => { c.setAttribute('cx', 40 + i * 21); c.setAttribute('cy', yJ + 2 + 3 * Math.sin(i * 1.7 + t * 2)); c.setAttribute('r', pj > .01 ? 13 + 3 * Math.sin(i * 2.3) : 0); c.setAttribute('fill', '#fffdf6'); });
      $('pMlaz').setAttribute('height', toci ? Math.max(0, (nivo + pj > .02 ? yJ : 690) - 74) : 0);
      mjS.forEach((m) => { m.c.setAttribute('cx', m.x); m.c.setAttribute('cy', yP + (700 - yP) * (1 - ((m.f + t * m.v) % 1))); m.c.setAttribute('r', nivo > .05 ? m.rr : 0); });
      const tu = lin(t, 16.4, 16.8); $('pTura').style.opacity = tu; $('pTura').style.transform = `scale(${.6 + .4 * back(tu)})`;
      // 5: brojke
      vis($('p5'), t, 17.8, 20.4);
      ['pN1', 'pN2', 'pN3'].forEach((id, i) => { const p = lin(t, 17.95 + i * .35, 18.3 + i * .35); $(id).style.opacity = p; $(id).style.transform = `translateY(${200 * (1 - eo(p))}px)`; });
      $('pB2').textContent = Math.round(50 * eo(lin(t, 18.3, 19.1)));
      // 6: poziv
      $('p6').style.opacity = Math.min(lin(t, 20.2, 20.6), 1 - lin(t, 23.6, 24));
      const c1 = lin(t, 20.3, 20.7); $('pC1').style.opacity = c1; $('pC1').style.transform = `scale(${.5 + .5 * back(c1)})`;
      $('pC2').style.opacity = lin(t, 20.8, 21.2); $('pC2').style.transform = `scale(${.6 + .4 * back(lin(t, 20.8, 21.3))}) rotate(${-6 * Math.sin(t * 3)}deg)`;
      $('pC3').style.opacity = lin(t, 21.1, 21.5); $('pC4').style.opacity = lin(t, 21.4, 21.8);
      const c5 = lin(t, 21.8, 22.2); $('pC5').style.opacity = c5; $('pC5').style.transform = `scale(${(.6 + .4 * back(c5)) * (1 + .04 * Math.sin(t * 6) * (t > 22.2))})`;
    }
  };
  const skaliraj = () => { const s = Math.min(innerWidth / 1920, innerHeight / 1080); $('pz').style.transform = `scale(${s}) translate(-50%, -50%)`; };
  addEventListener('resize', skaliraj); skaliraj();
}

// TV s uključenim "smanji pokrete" dobija mirnu sliku (zadnji kadar), bez animacije
const mirno = () => matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

export function pokreniPromo() {
  if (!el) napravi();
  el.style.display = '';
  if (rafId) return;
  const kadar = new URLSearchParams(location.search).get('kadar'); // ?kadar=12.5 → jedan mirni kadar (za provjeru)
  if (kadar != null) { window.promoKadar = render; render(parseFloat(kadar) || 0); return; }
  if (mirno()) { render(22.5); return; }
  t0 = performance.now();
  const korak = (sad) => { render(((sad - t0) / 1000) % TRAJANJE); rafId = requestAnimationFrame(korak); };
  rafId = requestAnimationFrame(korak);
}
export function zaustaviPromo() {
  if (rafId) cancelAnimationFrame(rafId);
  rafId = null;
  if (el) el.style.display = 'none';
}
