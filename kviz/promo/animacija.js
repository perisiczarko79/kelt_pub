// =====================================================================
// Kelt Pub kviz — IZVOR promo videa (promo/promo.mp4). TV pušta video, ne ovu animaciju.
// Snimanje: otvori promo-snimi.html?kadar=0 i za svaki kadar pozovi window.promoKadar(sekunde).
// Vrti se u krug (oko 73 s). Pozornica je 1920×1080 i skalira se na ekran.
// Ekrani telefona su pravi snimci aplikacije (folder promo/), odigrani na
// izmišljenom setu — nijedno pitanje ni igra nisu iz pravih kvizova.
// Novi snimci: vidi README (Promo na TV-u).
// =====================================================================
const UVOD = 2.6; // naslovna rečenica prije svega ostalog
const SALA = 3.6, SALA_OD = 12.1; // šala „jedan telefon po ekipi“ poslije prijave
const TRAJANJE = 73.4 + UVOD + SALA;
let el = null, rafId = null, t0 = 0, render = null;

// scene s telefonom: [početak, kraj, naslov, podnaslov, [[slika, sekunda od početka scene], …]]
const F = (n) => 'promo/' + n;
const TEL = [
  [4.0, 12.2, 'Skenirajte QR', 'i prijavite ekipu', [['00a-prijava.jpg', 0], ['00b-prijava.jpg', 2.4], ['00c-prijava.jpg', 3.0], ['00d-dobrodosli.jpg', 4.4]], 'qr'],
  [12.0, 27.6, 'Pitanja', 'na vašem telefonu', [
    ['01-p1-prazno.jpg', 0], ['02-p1-kuca2.jpg', 1.0], ['03-p1-kuca4.jpg', 1.4], ['04-p1-poslano.jpg', 2.3], ['05-p1-odgovor.jpg', 3.6],
    ['06-p2-prazno.jpg', 5.4], ['07-p2-kuca1.jpg', 6.3], ['08-p2-poslano.jpg', 7.1], ['09-p2-odgovor.jpg', 8.4],
    ['10-p3-prazno.jpg', 10.2], ['11-p3-kuca2.jpg', 10.9], ['12-p3-kuca4.jpg', 11.2], ['13-p3-kuca6.jpg', 11.5], ['14-p3-kuca8.jpg', 11.8], ['15-p3-kuca9.jpg', 12.0], ['16-p3-poslano.jpg', 12.8], ['17-p3-odgovor.jpg', 14.0]]],
  [30.0, 37.6, 'Moj broj', 'složite traženi broj', [['18-mb-0.jpg', 0], ...Array.from({ length: 9 }, (_, i) => [`${19 + i}-mb.jpg`, 1.4 + i * .5])]],
  [37.4, 46.2, 'Spojnice', 'jedan pokušaj po pojmu', [['28-sp-0.jpg', 0], ...Array.from({ length: 16 }, (_, i) => [`${29 + i}-sp${i % 2 ? '' : '-sel'}.jpg`, 1.0 + Math.floor(i / 2) * .85 + (i % 2) * .4])]],
  [46.0, 55.2, 'Asocijacije', 'svaka ekipa otvara svoju tablu', [['45-as-0.jpg', 0], ...Array.from({ length: 6 }, (_, i) => [`${46 + i}-as.jpg`, 1.0 + i * .6]),
    ['52-as-unos.jpg', 4.8], ['53-as-rj.jpg', 5.4], ['54-as-unos.jpg', 6.1], ['55-as-rj.jpg', 6.7], ['56-as-unos.jpg', 7.4], ['57-as-kraj.jpg', 8.0]]],
  [55.0, 62.4, 'Otključaj sef', 'šifra od 4 simbola', [['58-sf-0.jpg', 0],
    ...[0, 1, 2].flatMap((r) => [...Array.from({ length: 4 }, (_, i) => [`${59 + r * 5 + i}-sf.jpg`, .9 + r * 2 + i * .25]), [`${63 + r * 5}-sf-rez.jpg`, 2.1 + r * 2]])], 'sef']
];

const CSS = `
#promo { position: fixed; inset: 0; z-index: 5; overflow: hidden; background: radial-gradient(ellipse at 50% 30%, #1d5a3c 0%, #0b2318 55%, #061209 100%); }
#promo .pz { position: absolute; left: 50%; top: 50%; width: 1920px; height: 1080px; transform-origin: 0 0; color: #f5efe0; font-family: "Roboto Condensed", "Arial Narrow", system-ui, sans-serif; }
#promo .sc { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; text-align: center; opacity: 0; }
#promo .zl { color: #e2b54a; }
#promo .b { position: absolute; border-radius: 50%; background: radial-gradient(circle, rgba(240,201,94,.45), rgba(240,201,94,0) 70%); }
#promo .big { font-weight: 800; letter-spacing: -.01em; line-height: .95; }
#promo .chip { display: inline-block; padding: 22px 44px; border-radius: 14px; background: linear-gradient(#1a5236, #0f3221); border: 3px solid #b8913a; box-shadow: 0 6px 0 #06140d; color: #f5efe0; font-weight: 800; font-size: 60px; margin: 14px; }
#promo .lijevo { width: 720px; text-align: left; }
#promo .lijevo .big { font-size: 150px; }
#promo .lijevo .pod { font-size: 64px; font-weight: 700; color: #e2b54a; margin-top: 18px; }
#promo .tel { position: relative; width: 504px; height: 1050px; border-radius: 66px; border: 14px solid #151515; background: #0b2318; box-shadow: 0 40px 90px rgba(0,0,0,.6), 0 0 0 3px #3a3a3a; overflow: hidden; }
#promo .tel img { position: absolute; left: 0; top: 0; width: 476px; height: 1030px; display: none; }
#promo .qr { width: 380px; height: 380px; margin-top: 50px; border-radius: 24px; background: #fff; padding: 18px; box-shadow: 0 20px 60px rgba(0,0,0,.45); }
#promo .qr img { width: 100%; height: 100%; display: block; }
#promo .leg { font-size: 46px; font-weight: 700; color: #c9d6cd; margin-top: 46px; line-height: 1.55; }
#promo .leg i { display: inline-block; width: 36px; height: 36px; border-radius: 50%; vertical-align: -4px; margin-right: 12px; }
#promo .broj { font-size: 260px; font-weight: 800; color: #e2b54a; line-height: 1; font-variant-numeric: tabular-nums; }
#promo .opis { font-size: 60px; font-weight: 800; }
`;

const telHtml = (i) => {
  const [, , nas, pod, , dod] = TEL[i];
  const extra = dod === 'qr' ? '<div class="qr"><img src="promo/qr.svg" alt=""></div>'
    : dod === 'sef' ? '<div class="leg"><i style="background:#34c759"></i>pravo mjesto<br><i style="background:#ffd60a"></i>postoji, drugo mjesto</div>' : '';
  return `<div class="sc" id="pT${i}" style="gap:150px"><div class="lijevo"><div class="big">${nas}</div><div class="pod">${pod}</div>${extra}</div><div class="tel" id="pTel${i}"></div></div>`;
};

const HTML = `<div class="pz" id="pz">
  <div id="pBok"></div>
  <div class="sc" id="p0">
    <div class="big" style="font-size:170px;line-height:1.02"><span id="h1">Kviz</span> <span id="h2">kakav</span> <span id="h3">do sad</span><br><span id="h4" class="zl">niste</span> <span id="h5" class="zl">igrali.</span></div>
  </div>
  <div class="sc" id="pJ" style="flex-direction:column">
    <div style="font-size:120px;line-height:1">📱</div>
    <div class="big" id="pJ1" style="font-size:130px;margin-top:20px;line-height:1.05">Jedan telefon po ekipi,<br><span class="zl">jedan telefon na stolu.</span></div>
    <div id="pJ2" style="font-size:60px;font-weight:700;line-height:1.3;margin-top:56px;max-width:1500px">Ostali u džep. Na pitanje „gdje&nbsp;si?“ odgovor se šalje samo jednom — razmislite dobro. 😉</div>
  </div>
  <div class="sc" id="p1" style="gap:90px">
    <img id="pKrigla" src="logo-krigla.png" alt="" style="height:560px">
    <div style="display:flex;flex-direction:column;align-items:center">
      <img id="pLogo" src="logo-kelt.png" alt="Kelt Pub" style="width:820px">
      <div class="big" id="pKviz" style="font-size:300px;margin-top:20px">KVIZ</div>
      <div class="big zl" id="pVece" style="font-size:140px">VEČE</div>
      <div id="pDatum" style="margin-top:30px;font-size:60px;font-weight:800;background:#e2b54a;color:#0b2318;padding:16px 44px;border-radius:99px">Subota, 26. decembar · 20h</div>
    </div>
  </div>
  ${TEL.map((_, i) => telHtml(i)).join('')}
  <div class="sc" id="p3" style="flex-direction:column">
    <div class="big" style="font-size:130px;margin-bottom:60px">+ igre iz <span class="zl">Slagalice</span></div>
    <div id="pChip" style="width:1500px"><span class="chip">Moj broj</span><span class="chip">Spojnice</span><span class="chip">Asocijacije</span><span class="chip">Otključaj sef</span></div>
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
      <div id="pC0" style="font-size:60px;font-weight:800;color:#e2b54a;margin-bottom:30px">Ovakav kviz još niste igrali — dođite!</div>
      <div class="big" id="pC1" style="font-size:190px">Skupi<br><span class="zl">ekipu!</span></div>
      <div id="pC5" style="margin-top:70px;font-size:56px;font-weight:800;color:#0b2318;background:#e2b54a;padding:26px 54px;border-radius:99px">Subota, 26. decembar · 20h</div>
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
  // slike telefona (učitaju se jednom)
  const slike = TEL.map(([, , , , kadrovi], i) => kadrovi.map(([f, s]) => { const im = new Image(); im.src = F(f); im.alt = ''; $('pTel' + i).append(im); return { im, s }; }));
  const kap = []; for (let i = 0; i < 16; i++) { const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); $('pKapice').append(c); kap.push(c); }
  const mjS = []; for (let i = 0; i < 24; i++) { const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('fill', 'rgba(255,255,255,.6)'); $('pMjeh').append(c); mjS.push({ c, x: 80 + r() * 240, f: r(), v: .35 + r() * .5, rr: 1.5 + r() * 2.5 }); }

  render = (tt) => {
    $('p0').style.opacity = Math.min(lin(tt, 0, .2), 1 - lin(tt, UVOD - .35, UVOD));
    ['h1', 'h2', 'h3', 'h4', 'h5'].forEach((id, i) => { const p = lin(tt, .1 + i * .22, .4 + i * .22); $(id).style.opacity = p; $(id).style.display = 'inline-block'; $(id).style.transform = `scale(${.4 + .6 * back(p)})`; });
    let t = Math.max(0, tt - UVOD);
    const uSali = t >= SALA_OD && t < SALA_OD + SALA, ts = t - SALA_OD;
    $('pJ').style.opacity = uSali ? Math.min(lin(ts, 0, .3), 1 - lin(ts, SALA - .35, SALA)) : 0;
    if (uSali) { const a = lin(ts, .05, .45); $('pJ1').style.transform = `scale(${.5 + .5 * back(a)})`; $('pJ1').style.opacity = a; $('pJ2').style.opacity = lin(ts, .9, 1.3); }
    if (uSali) t = SALA_OD; else if (t >= SALA_OD + SALA) t -= SALA;
    const T = t;
    for (const b of bok) { b.d.style.transform = `translate(${b.x - 100}px, ${((b.y - b.v * t * 4) % 1300 + 1300) % 1300 - 150}px)`; b.d.style.opacity = b.a; }
    // 1: logo, KVIZ VEČE (0 – 4.2)
    vis($('p1'), t, 0, 4.2, .3);
    $('pKrigla').style.transform = `scale(${.4 + .6 * back(lin(t, .05, .7))})`;
    $('pLogo').style.opacity = lin(t, .4, .9);
    const k = lin(t, 1.0, 1.35); $('pKviz').style.opacity = k; $('pKviz').style.transform = `scale(${2.2 - 1.2 * eo(k)})`;
    const d1 = lin(t, 1.9, 2.3); $('pDatum').style.opacity = d1; $('pDatum').style.transform = `scale(${.5 + .5 * back(d1)})`;
    const v = lin(t, 1.4, 1.8); $('pVece').style.opacity = v; $('pVece').style.transform = `translateY(${60 * (1 - eo(v))}px)`;
    // scene s telefonom: pravi ekrani aplikacije, smjenjuju se kao kad ekipa igra
    TEL.forEach(([a, b], i) => {
      vis($('pT' + i), t, a, b, .4);
      if (t < a - .1 || t > b + .1) return;
      const u = t - a - .5;
      let akt = 0; slike[i].forEach((x, j) => { if (u >= x.s) akt = j; });
      slike[i].forEach((x, j) => { x.im.style.display = j === akt ? 'block' : 'none'; });
      $('pTel' + i).style.transform = `translateY(${120 * (1 - eo(lin(t, a, a + .6)))}px)`;
    });
    if (uSali) TEL.forEach((_, i) => { $('pT' + i).style.opacity = 0; });
    // igre iz Slagalice (27.4 – 30.2)
    vis($('p3'), t, 27.4, 30.2);
    [...$('pChip').children].forEach((c, i) => { const p = lin(t, 27.6 + i * .25, 28.0 + i * .25); c.style.opacity = p; c.style.transform = `scale(${.3 + .7 * back(p)}) rotate(${(i % 2 ? 3 : -3) * (1 - p)}deg)`; });
    { // pivo, brojke i poziv (isti kao u story reklami), pomjereno za 49.4 s
      const t = T - 49.4;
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
      $('pC0').style.opacity = lin(t, 20.25, 20.6);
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
  if (mirno()) { render(71.8 + UVOD + SALA); return; }
  t0 = performance.now();
  const korak = (sad) => { render(((sad - t0) / 1000) % TRAJANJE); rafId = requestAnimationFrame(korak); };
  rafId = requestAnimationFrame(korak);
}
export function zaustaviPromo() {
  if (rafId) cancelAnimationFrame(rafId);
  rafId = null;
  if (el) el.style.display = 'none';
}
