// =====================================================================
// Kelt Pub kviz — reklama na TV-u dok igra nije pokrenuta
// TV pušta gotov video (promo/promo.mp4, u krug, bez zvuka) jer video
// ide glatko i na slabijim TV pregledačima. Bez datuma i bez QR koda (QR se pojavi kad se kviz pokrene).
// =====================================================================
import { PAUZA_SALE } from './kviz-zajednicko.js';

let el = null, video = null, traka = null, pauzaT = null;

function napravi() {
  el = document.createElement('div');
  el.id = 'promo';
  el.setAttribute('aria-label', 'Kelt kviz — uskoro počinje');
  el.style.cssText = 'position:fixed;inset:0;z-index:5;background:#0b2318;display:flex;align-items:center;justify-content:center';
  video = document.createElement('video');
  video.src = 'promo/promo.mp4';
  video.muted = true; video.loop = true; video.autoplay = true; video.playsInline = true;
  video.setAttribute('muted', ''); video.setAttribute('playsinline', '');
  video.style.cssText = 'width:100%;height:100%;object-fit:contain;background:#0b2318';
  el.append(video);
  // traka za pauzu (ispod videa): odbrojavanje i šale koje klize
  traka = document.createElement('div');
  traka.id = 'pauzaTraka';
  traka.style.cssText = 'display:none;flex:0 0 auto;width:100%;background:#071a11;border-top:.25vh solid #d9a93b;font-family:"Roboto Condensed",system-ui,sans-serif;color:#f3ead2';
  const sala = PAUZA_SALE.join('   🍺   ');
  traka.innerHTML = `<style>@keyframes pauzaKlizi{from{transform:translateX(0)}to{transform:translateX(-50%)}}</style>
    <div style="display:flex;align-items:center;justify-content:center;gap:3vw;padding:1.6vh 3vw 1vh">
      <span style="font-size:6vh;font-weight:800;letter-spacing:.06em;color:#f0c95e">☕ PAUZA</span>
      <span id="pauzaPoruka" style="font-size:4vh;font-weight:700">nastavljamo za</span>
      <span id="pauzaSat" style="font-size:7vh;font-weight:800;font-variant-numeric:tabular-nums;color:#0b2318;background:#e2b54a;padding:0 2.2vw;border-radius:99px;line-height:1.25">5:00</span>
    </div>
    <div style="overflow:hidden;white-space:nowrap;padding:.6vh 0 1.8vh">
      <div style="display:inline-block;font-size:3.6vh;font-weight:700;animation:pauzaKlizi ${Math.round(sala.length / 5)}s linear infinite">
        <span style="padding-right:6vw">${sala}</span><span style="padding-right:6vw">${sala}</span></div>
    </div>`;
  el.append(traka);
  document.body.append(el);
}

function prikazi(pauza) {
  if (!el) napravi();
  el.style.display = 'flex';
  el.style.flexDirection = 'column';
  traka.style.display = pauza ? 'block' : 'none';
  video.style.height = pauza ? 'auto' : '100%';
  video.style.flex = pauza ? '1 1 0' : '';
  video.style.minHeight = '0';
}

export function pokreniPromo() {
  clearInterval(pauzaT); pauzaT = null;
  prikazi(false);
  const p = video.play();
  if (p && p.catch) p.catch(() => {}); // neki TV pregledači traže dodir prije puštanja; video ostaje na prvom kadru
}

// pauza: isti video, a ispod traka „PAUZA · nastavljamo za m:ss“ i šale koje klize
export function pokreniPauzu(doKada, sad) {
  prikazi(true);
  const p = video.play();
  if (p && p.catch) p.catch(() => {});
  const osvjezi = () => {
    const ost = Math.max(0, Math.ceil((doKada - sad()) / 1000));
    const sat = document.getElementById('pauzaSat'), por = document.getElementById('pauzaPoruka');
    sat.textContent = `${Math.floor(ost / 60)}:${String(ost % 60).padStart(2, '0')}`;
    sat.style.display = ost > 0 ? '' : 'none';
    por.textContent = ost > 0 ? 'nastavljamo za' : 'Vraćajte se za stolove — nastavljamo! 🍀';
  };
  clearInterval(pauzaT); osvjezi(); pauzaT = setInterval(osvjezi, 250);
}

export function zaustaviPromo() {
  clearInterval(pauzaT); pauzaT = null;
  if (!el) return;
  video.pause();
  el.style.display = 'none';
}
