/* =========================================================
   YyY — core: utilities, sound, clock, window manager, icons
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pick = a => a[Math.floor(Math.random() * a.length)];
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const sess = {
  get(k, d) { try { const v = sessionStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const KAO = ['( ᵔ ᴗ ᵔ )', '(ᴗ˳ᴗ)', '(¬_¬ )', '(@_@)', '(@ᴗ@)', '⊂(・﹏・⊂)', '( ᵘ ᵕ ᵘ ⁎)', '(¦3[▓▓])', '( ˘ ᵕ ˘ )', '(・o・)', '( ˙꒳˙ )', '(>ᴗ<)', '(・_・;)', '٩( ᐛ )و'];
const ICONSVG = {
  close: '<svg viewBox="0 0 10 10"><path d="M1 1l8 8M9 1L1 9"/></svg>',
  min: '<svg viewBox="0 0 10 10"><path d="M1 8h8"/></svg>',
  max: '<svg viewBox="0 0 10 10"><rect x="1" y="1" width="8" height="8"/></svg>',
  rest: '<svg viewBox="0 0 10 10"><rect x="1" y="3" width="6" height="6"/><path d="M3 3V1h6v6H7"/></svg>'
};

/* ---------- UI sound (tiny synthesized blips, after first interaction) ---------- */
const SND = {
  on: store.get('yyy.snd', true), ctx: null,
  ac() { if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } } if (this.ctx.state !== 'running' && this.ctx.state !== 'closed') { try { this.ctx.resume(); } catch (e) {} } return this.ctx; },
  tone(f = 880, d = .05, type = 'square', vol = .04, slide = 0) {
    if (!this.on) return; const c = this.ac(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain(), t = c.currentTime;
    o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(f * slide, t + d);
    g.gain.setValueAtTime(Math.min(vol * 1.8, .25), t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + d + .02);
  },
  click() { this.tone(1400, .025, 'square', .025); },
  open() { this.tone(660, .06, 'triangle', .06, 1.5); },
  close() { this.tone(700, .06, 'triangle', .05, .6); },
  err() { this.tone(180, .16, 'square', .05); setTimeout(() => this.tone(140, .2, 'square', .05), 120); }
};

/* Browsers pause audio until a click/keypress, and Safari/Chrome can pause it again (tab switch, sleep, headphones).
   Wake it on every user gesture so effects never go silent. */
['pointerdown', 'keydown', 'touchend'].forEach(ev => document.addEventListener(ev, () => {
  if (!SND.on) return;
  const c = SND.ac(); if (!c) return;
  if (!SND._primed) { SND._primed = true; try { const b = c.createBuffer(1, 1, 22050), s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.start(0); } catch (e) {} }
}, { capture: true, passive: true }));
document.addEventListener('visibilitychange', () => { if (!document.hidden && SND.ctx && SND.ctx.state !== 'running') { try { SND.ctx.resume(); } catch (e) {} } });

/* ---------- Click note: one small ♪ floats up from every mouse click ---------- */
document.head.insertAdjacentHTML('beforeend', `<style>
.clickNote{position:fixed;z-index:99999;width:16px;height:22px;margin:-20px 0 0 -4px;pointer-events:none;animation:clickNote .9s cubic-bezier(.2,.7,.3,1) forwards}
.clickNote svg{display:block;width:100%;height:100%;fill:#000}
@keyframes clickNote{0%{opacity:0;transform:translate(0,4px) scale(.6) rotate(var(--r))}18%{opacity:1;transform:translate(0,-6px) scale(1) rotate(var(--r))}100%{opacity:0;transform:translate(var(--dx),-42px) scale(.9) rotate(var(--r))}}
@media (prefers-reduced-motion:reduce){.clickNote{animation-duration:.01s}}
</style>`);
const NOTE_SVG = '<svg viewBox="0 0 16 22" aria-hidden="true"><path d="M6.4 1.2c0-.7.9-.9 1.3-.3.6 1 1.4 1.8 2.4 2.7 2 1.8 3.6 3.6 3.6 6.4 0 1.3-.4 2.5-1.1 3.5-.3.4-.9.1-.8-.4.2-.7.3-1.3.3-2 0-2-1.4-3.4-3.3-4.4v11.1c0 2.4-2.1 4-4.4 4C2.6 21.8 1 20.6 1 18.9c0-2 2-3.6 4.3-3.6.4 0 .8 0 1.1.1z"/></svg>';
document.addEventListener('pointerdown', e => {
  if (e.button !== 0 || e.pointerType === 'touch' && !e.isPrimary) return;
  const n = document.createElement('div');
  n.className = 'clickNote'; n.innerHTML = NOTE_SVG;
  n.style.left = e.clientX + 'px'; n.style.top = e.clientY + 'px';
  n.style.setProperty('--r', (Math.random() * 24 - 12).toFixed(1) + 'deg');
  n.style.setProperty('--dx', (Math.random() * 20 - 10).toFixed(1) + 'px');
  document.body.appendChild(n);
  n.addEventListener('animationend', () => n.remove());
  setTimeout(() => n.remove(), 1500);
}, { capture: true, passive: true });

/* ---------- Clock (HH:MM, 24h, minute-aligned) ---------- */
function startClock() {
  const A = $('#clkA'), T = $('#clkT'), C = $('#clock');
  const p = n => String(n).padStart(2, '0');
  const draw = () => {
    const n = new Date(), h = n.getHours(), h12 = h % 12 === 0 ? 12 : h % 12;
    A.textContent = h < 12 ? '오전' : '오후';
    T.textContent = p(h12) + ' : ' + p(n.getMinutes());
    C.title = n.getFullYear() + '.' + p(n.getMonth() + 1) + '.' + p(n.getDate()) + ' ' + p(h) + ':' + p(n.getMinutes());
  };
  draw();
  const n = new Date();
  setTimeout(() => { draw(); setInterval(draw, 60000); }, (60 - n.getSeconds()) * 1000 - n.getMilliseconds() + 30);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) draw(); });
}

/* ---------- Window manager ---------- */
const WM = { wins: new Map(), z: 20, active: null, n: 0 };
const deskRect = () => $('#wins').getBoundingClientRect();

function openWin(id, o) {
  const ex = WM.wins.get(id);
  if (ex) { if (ex.min) restoreWin(id); focusWin(id); return ex.api; }
  const R = deskRect();
  const el = document.createElement('div');
  el.className = 'win' + (o.cls ? ' ' + o.cls : '') + (o.noMax ? ' nomax' : '');
  el.dataset.id = id;
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', o.title);
  let w = Math.min(o.w || 420, R.width - 8);
  el.style.width = w + 'px';
  if (o.h) el.style.height = Math.min(o.h, R.height - 8) + 'px';
  el.innerHTML = `<div class="tb"><span class="tt"></span><div class="wb">
    <button class="bmin" aria-label="최소화">${ICONSVG.min}</button>
    <button class="bmax" aria-label="최대화">${ICONSVG.max}</button>
    <button class="bcls" aria-label="닫기">${ICONSVG.close}</button></div></div>
    <div class="wc"></div>${o.resizable === false ? '' : '<div class="rs"></div>'}`;
  $('.tt', el).textContent = o.title;
  el.tabIndex = -1;
  $('#wins').appendChild(el);
  const rec = { id, el, o, min: false, max: false, prev: null, onKey: o.onKey || null, onClose: [], onFocus: null };
  const api = {
    id, el, wc: $('.wc', el),
    close: () => closeWin(id), focus: () => focusWin(id),
    setTitle: t => { $('.tt', el).textContent = t; renderTabs(); },
    onKey: fn => { rec.onKey = fn; },
    onClose: fn => { rec.onClose.push(fn); }
  };
  rec.api = api;
  WM.wins.set(id, rec);
  // drag
  const tb = $('.tb', el);
  tb.addEventListener('pointerdown', e => {
    if (e.target.closest('.wb') || rec.max || e.button !== 0) return;
    const sx = e.clientX, sy = e.clientY, ox = el.offsetLeft, oy = el.offsetTop, RR = deskRect();
    tb.setPointerCapture(e.pointerId);
    const mv = ev => {
      el.style.left = clamp(ox + ev.clientX - sx, -el.offsetWidth + 80, RR.width - 60) + 'px';
      el.style.top = clamp(oy + ev.clientY - sy, 0, RR.height - 26) + 'px';
    };
    const up = () => { tb.removeEventListener('pointermove', mv); tb.removeEventListener('pointerup', up); tb.removeEventListener('pointercancel', up); };
    tb.addEventListener('pointermove', mv); tb.addEventListener('pointerup', up); tb.addEventListener('pointercancel', up);
  });
  tb.addEventListener('dblclick', e => { if (!e.target.closest('.wb') && !o.noMax) toggleMax(id); });
  // resize
  const rs = $('.rs', el);
  if (rs) rs.addEventListener('pointerdown', e => {
    e.stopPropagation(); rs.setPointerCapture(e.pointerId);
    const sx = e.clientX, sy = e.clientY, ow = el.offsetWidth, oh = el.offsetHeight;
    const mv = ev => { el.style.width = Math.max(o.minW || 220, ow + ev.clientX - sx) + 'px'; el.style.height = Math.max(o.minH || 140, oh + ev.clientY - sy) + 'px'; };
    const up = () => { rs.removeEventListener('pointermove', mv); rs.removeEventListener('pointerup', up); };
    rs.addEventListener('pointermove', mv); rs.addEventListener('pointerup', up);
  });
  $('.bmin', el).onclick = () => minWin(id);
  $('.bmax', el).onclick = () => toggleMax(id);
  $('.bcls', el).onclick = () => closeWin(id);
  el.addEventListener('pointerdown', () => { if (WM.active !== id) focusWin(id); }, true);
  if (o.render) o.render(api.wc, api);
  const h = el.offsetHeight;
  let x = o.x, y = o.y;
  if (typeof x === 'function') x = x(R, w, h);
  if (typeof y === 'function') y = y(R, w, h);
  if (x == null) { const k = WM.n++ % 8; x = R.width / 2 - w / 2 - 120 + k * 30; y = 40 + k * 28; }
  el.style.left = clamp(x, 0, Math.max(0, R.width - w)) + 'px';
  el.style.top = clamp(y, 0, Math.max(0, R.height - h)) + 'px';
  focusWin(id);
  if (!o.silent) SND.open();
  return api;
}
function focusWin(id) {
  const r = WM.wins.get(id); if (!r) return;
  r.el.style.zIndex = ++WM.z; WM.active = id;
  WM.wins.forEach(x => x.el.classList.toggle('inactive', x.id !== id));
  if (r.onFocus) r.onFocus();
  if (!r.el.contains(document.activeElement)) r.el.focus({ preventScroll: true });
  renderTabs();
}
function closeWin(id) {
  const r = WM.wins.get(id); if (!r) return;
  r.onClose.forEach(f => { try { f(); } catch (e) {} });
  WM.wins.delete(id);
  r.el.classList.add('closing');
  setTimeout(() => r.el.remove(), 140);
  SND.close();
  if (WM.active === id) { WM.active = null; topVisible(); }
  renderTabs();
}
function minWin(id) {
  const r = WM.wins.get(id); if (!r) return;
  r.min = true; r.el.classList.add('min'); SND.click();
  if (WM.active === id) { WM.active = null; topVisible(); }
  renderTabs();
}
function restoreWin(id) { const r = WM.wins.get(id); if (!r) return; r.min = false; r.el.classList.remove('min'); }
function toggleMax(id) {
  const r = WM.wins.get(id); if (!r || r.o.noMax) return;
  r.max = !r.max; r.el.classList.toggle('max', r.max);
  $('.bmax', r.el).innerHTML = r.max ? ICONSVG.rest : ICONSVG.max;
  $('.bmax', r.el).setAttribute('aria-label', r.max ? '이전 크기로' : '최대화');
  SND.click();
}
function topVisible() {
  let best = null, z = -1;
  WM.wins.forEach(r => { if (!r.min && +r.el.style.zIndex > z) { z = +r.el.style.zIndex; best = r.id; } });
  if (best) focusWin(best); else { WM.wins.forEach(x => x.el.classList.add('inactive')); renderTabs(); }
}
function renderTabs() {
  const T = $('#tabs'); T.innerHTML = '';
  WM.wins.forEach(r => {
    const b = document.createElement('button');
    b.className = 'tab' + (WM.active === r.id ? ' act' : '') + (r.min ? ' mn' : '');
    const lab = document.createElement('span'); lab.textContent = $('.tt', r.el).textContent; b.appendChild(lab);
    b.setAttribute('role', 'tab');
    b.onclick = () => {
      SND.click();
      if (r.min) { restoreWin(r.id); focusWin(r.id); }
      else if (WM.active === r.id) minWin(r.id);
      else focusWin(r.id);
    };
    T.appendChild(b);
  });
}
function activeRec() { const r = WM.wins.get(WM.active); return r && !r.min ? r : null; }

/* small dialog helper */
function dialog(title, html, opt = {}) {
  const id = 'dlg' + Date.now() + Math.random().toString(36).slice(2, 5);
  const R = deskRect();
  return openWin(id, {
    title, w: opt.w || 300, noMax: true, resizable: false,
    x: opt.x ?? (R.width / 2 - (opt.w || 300) / 2 + (Math.random() * 60 - 30)), y: opt.y ?? (R.height / 2 - 90 + (Math.random() * 40 - 20)),
    render(wc, api) {
      wc.innerHTML = `<div style="padding:18px 18px 14px;display:grid;gap:12px">
        ${opt.face ? `<div style="font:28px var(--mono);text-align:center">${esc(opt.face)}</div>` : ''}
        <div class="kr" style="font-size:13px;text-align:${opt.face ? 'center' : 'left'}">${html}</div>
        <div style="display:flex;justify-content:center;gap:8px"><button class="btn ok">${esc(opt.ok || 'OK')}</button></div></div>`;
      $('.ok', wc).onclick = () => api.close();
      setTimeout(() => $('.ok', wc).focus(), 30);
      if (opt.after) opt.after(wc, api);
    }
  });
}

/* kaomoji pop at a point on the desktop */
function popAt(x, y, text) {
  const s = document.createElement('div'); s.className = 'pop'; s.textContent = text || pick(KAO);
  s.style.left = x + 'px'; s.style.top = (y - 10) + 'px';
  $('#desk').appendChild(s); setTimeout(() => s.remove(), 1500);
}

/* ---------- Wallpaper face (recreated graphic; click to change expression) ---------- */
const FACES = {
  happy: '<path d="M285 268 Q335 196 385 268"/><path d="M615 268 Q665 196 715 268"/><path d="M462 318 Q500 368 538 318"/>',
  dots: '<circle cx="335" cy="245" r="19" class="f"/><circle cx="665" cy="245" r="19" class="f"/><path d="M462 335 H538"/>',
  side: '<path d="M280 232 H385 V272"/><path d="M610 232 H715 V272"/><path d="M462 340 H538"/>',
  squint: '<path d="M295 212 L378 245 L295 278"/><path d="M705 212 L622 245 L705 278"/><path d="M462 318 Q500 368 538 318"/>',
  sleepy: '<path d="M285 232 Q335 296 385 232"/><path d="M615 232 Q665 296 715 232"/><circle cx="500" cy="340" r="11"/>',
  dizzy: '<circle cx="335" cy="245" r="36"/><circle cx="335" cy="245" r="14"/><circle cx="665" cy="245" r="36"/><circle cx="665" cy="245" r="14"/><path d="M462 345 H538"/>'
};
function drawFace(kind) {
  $('#wallFace').innerHTML = `<svg viewBox="0 0 1000 560" aria-label="kaomoji face">
    <style>.fx path,.fx circle{fill:none;stroke:#000;stroke-width:7;stroke-linecap:round;stroke-linejoin:round}.fx .f{fill:#000;stroke:none}.fx .bl{stroke:#000;stroke-width:4}</style>
    <g class="fx"><path d="M190 40 C70 170 70 390 190 520"/><path d="M810 40 C930 170 930 390 810 520"/>
    ${FACES[kind]}
    <path class="bl" d="M268 330 l-14 22 M292 330 l-14 22 M316 330 l-14 22"/><path class="bl" d="M708 330 l-14 22 M732 330 l-14 22 M756 330 l-14 22"/></g></svg>`;
  $('#wallFace').dataset.kind = kind;
}
