// =====================================================================
// Kelt Pub kviz — reklama na TV-u dok igra nije pokrenuta
// TV pušta gotov video (promo/promo.mp4, u krug, bez zvuka) jer video
// ide glatko i na slabijim TV pregledačima. Izvor videa: promo/animacija.js.
// =====================================================================
let el = null, video = null;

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
  document.body.append(el);
}

export function pokreniPromo() {
  if (!el) napravi();
  el.style.display = 'flex';
  const p = video.play();
  if (p && p.catch) p.catch(() => {}); // neki TV pregledači traže dodir prije puštanja; video ostaje na prvom kadru
}

export function zaustaviPromo() {
  if (!el) return;
  video.pause();
  el.style.display = 'none';
}
