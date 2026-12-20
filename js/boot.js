/* =========================================================
   YyY — boot, desktop icons, START menu, keyboard, easter eggs
   ========================================================= */
const APPS = {
  graphic: openGraphic, branding: openBranding, motion: openMotion, about: openAbout, archive: openArchive,
  playroom: openPlayRoom, music: openMusicRoom, apple: openImage, guestbook: openGuestbook, howto: () => { SND.open(); openIntro('howto'); }
};
const ICONS = [
  { id: 'graphic', label: 'GRAPHIC', art: 'pencil', col: 0 },
  { id: 'branding', label: 'BRANDING', art: 'stamp', col: 0 },
  { id: 'motion', label: 'MOTION', art: 'vhs', col: 0 },
  { id: 'about', label: 'ABOUT ME', art: 'brush', col: 0 },
  { id: 'archive', label: 'ARCHIVE', art: 'polaroid', col: 0 },
  { id: 'playroom', label: 'PLAY ROOM', art: 'console', col: 2 },
  { id: 'music', label: 'MUSIC ROOM', art: 'radio', col: 2 },
  { id: 'apple', label: 'apple.jpg', art: 'apple', col: 1 },
  { id: 'guestbook', label: 'GUESTBOOK', art: 'notebook', col: 1 }   // replaces clip.tmp — same slot
];

/* ---------- Icons ---------- */
let selIcon = null;
function iconDefaults() {
  const W = innerWidth, H = innerHeight - 42, step = 100, cap = Math.max(1, Math.floor((H - 20) / step));
  const pos = {}, cnt = [0, 0, 0];
  ICONS.forEach(ic => {
    let k = cnt[ic.col]++;
    let x, y;
    if (ic.col === 0) { x = 14 + Math.floor(k / cap) * 96; y = 14 + (k % cap) * step; }
    else if (ic.col === 1) { x = 14 + Math.ceil(5 / cap) * 96; y = 14 + k * step; }
    else { x = W - 108; y = Math.max(70, H * .2) + k * step; }
    pos[ic.id] = { x, y };
  });
  return pos;
}
function buildIcons() {
  const box = $('#icons'), saved = sess.get('yyy.icons', {}), def = iconDefaults();
  box.innerHTML = '';
  ICONS.forEach((ic, n) => {
    const el = document.createElement('div');
    el.className = 'ic'; el.tabIndex = 0; el.dataset.id = ic.id; el.setAttribute('role', 'button'); el.setAttribute('aria-label', ic.label + ' 열기');
    el.innerHTML = `<div class="im">${ic.art === 'apple' ? appleEl() : OBJ[ic.art].replace(/id="(\w+)"/g, 'id="$1i' + n + '"').replace(/url\(#(\w+)\)/g, 'url(#$1i' + n + ')')}</div><div class="lb">${esc(ic.label)}</div>`;
    const p = saved[ic.id] || def[ic.id];
    el.style.left = clamp(p.x, 0, innerWidth - 92) + 'px'; el.style.top = clamp(p.y, 0, innerHeight - 42 - 96) + 'px';
    let lastClick = 0;
    el.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      e.stopPropagation(); closeStart();
      select(el);
      const sx = e.clientX, sy = e.clientY, ox = el.offsetLeft, oy = el.offsetTop; let moved = false;
      el.setPointerCapture(e.pointerId);
      const mv = ev => {
        if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 5) return;
        moved = true; el.classList.add('drag');
        el.style.left = clamp(ox + ev.clientX - sx, 0, innerWidth - 92) + 'px';
        el.style.top = clamp(oy + ev.clientY - sy, 0, innerHeight - 42 - 96) + 'px';
      };
      const up = ev => {
        el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
        el.classList.remove('drag');
        if (moved) { const s = sess.get('yyy.icons', {}); s[ic.id] = { x: el.offsetLeft, y: el.offsetTop }; sess.set('yyy.icons', s); lastClick = 0; return; }
        const now = performance.now();
        if (ev.pointerType === 'touch' || now - lastClick < 380) { lastClick = 0; clearTimeout(el._bite); launch(ic.id); }
        else {
          lastClick = now; SND.click();
          if (ic.id === 'apple') { clearTimeout(el._bite); const bx = ev.clientX, by = ev.clientY; el._bite = setTimeout(() => biteApple(bx, by), 380); }
        }
      };
      el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    });
    el.addEventListener('keydown', e => { if (e.key === 'Enter' && document.activeElement === el) { e.preventDefault(); e.stopPropagation(); launch(ic.id); } });
    box.appendChild(el);
  });
}
function select(el) { $$('.ic.sel').forEach(x => x.classList.remove('sel')); selIcon = el; if (el) el.classList.add('sel'); }
function launch(id) {
  const ic = $(`.ic[data-id="${id}"]`);
  if (ic) { ic.animate([{ transform: 'scale(1)' }, { transform: 'scale(.92)' }, { transform: 'scale(1)' }], { duration: 180 }); }
  if (document.activeElement && document.activeElement.classList.contains('ic')) document.activeElement.blur();
  (APPS[id] || (() => {}))();
}

/* ---------- START menu ---------- */
const START_ITEMS = [
  ['Desktop', 'desk', '⌂'], ['Graphic', 'graphic'], ['Branding', 'branding'], ['Motion', 'motion'], ['About Me', 'about'], ['Archive', 'archive'],
  '-', ['Play Room', 'playroom'], ['Music Room', 'music'], '-', ['How To Use', 'howto', '?'], ['Shut Down…', 'off', '⏻']
];
const SUBMENU = {   // titles come straight from DATA in js/content.js
  graphic: () => DATA.graphic.map(x => x.title),
  branding: () => DATA.branding.map(x => x.name),
  motion: () => DATA.motion.map(x => x.title)
};
function openWork(cat, i) {
  if (cat === 'graphic') { openProject(i); return; }
  launch(cat);
  const sel = cat === 'branding' ? `.win[data-id=branding] .side button[data-i="${i}"]` : `.win[data-id=motion] .card[data-i="${i}"]`;
  const el = $(sel); if (el) el.click();
}
function buildStart() {
  let n = 0;
  $('#startList').innerHTML = START_ITEMS.map(it => it === '-' ? '<li><hr></li>' :
    `<li${SUBMENU[it[1]] ? ' class="has"' : ''}><button role="menuitem" data-a="${it[1]}"${SUBMENU[it[1]] ? ' aria-haspopup="menu" aria-expanded="false"' : ''}>${it[0]}<small>${it[2] || String(++n).padStart(2, '0')}</small></button></li>`).join('');
  const sub = $('#startSub');
  let cur = null, openT = 0, closeT = 0;
  const placeSub = btn => {
    const m = $('#start').getBoundingClientRect(), r = btn.getBoundingClientRect(), w = sub.offsetWidth, h = sub.offsetHeight;
    const maxBottom = innerHeight - 42 - 6;
    let left = m.right - 1;
    if (left + w > innerWidth - 6) left = Math.max(6, innerWidth - w - 6);      // not enough room → stay fully visible
    let top = r.top - 5;                                                       // align first title with the category
    top = Math.max(6, Math.min(top, maxBottom - h));
    sub.style.left = left + 'px'; sub.style.top = top + 'px';
  };
  const showSub = cat => {
    clearTimeout(openT); clearTimeout(closeT);
    const li = cat && $(`#startList button[data-a="${cat}"]`).parentElement;
    $$('#startList li.has').forEach(x => { const on = x === li; x.classList.toggle('open', on); $('button', x).setAttribute('aria-expanded', on); });
    cur = cat;
    if (!cat) { sub.classList.remove('open'); return; }
    const label = START_ITEMS.find(x => x[1] === cat)[0];
    sub.innerHTML = `<button class="sh" data-open="${cat}">${esc(label.toUpperCase())}</button><ul>${SUBMENU[cat]().map((t, i) =>
      `<li><button role="menuitem" data-cat="${cat}" data-i="${i}"><i>${String(i + 1).padStart(2, '0')}.</i><span>${esc(t)}</span></button></li>`).join('')}</ul>`;
    sub.classList.add('open'); placeSub(li.querySelector('button'));
  };
  window.closeStartSub = () => showSub(null);
  const later = fn => { clearTimeout(closeT); closeT = setTimeout(fn, 280); };
  $$('#startList button[data-a]').forEach(b => {
    const a = b.dataset.a, has = !!SUBMENU[a];
    b.addEventListener('pointerenter', e => {
      if (e.pointerType === 'touch') return;
      clearTimeout(openT); clearTimeout(closeT);
      if (has) openT = setTimeout(() => showSub(a), cur ? 120 : 60);   // small intent delay so diagonal moves don't flip panels
      else if (cur) later(() => showSub(null));
    });
    b.addEventListener('click', e => {
      if (has && (e.pointerType === 'touch' || b._touch)) { b._touch = false; showSub(cur === a ? null : a); return; }   // touch: tap toggles flyout
      closeStart();
      if (a === 'desk') { WM.wins.forEach(r => { if (!r.min) minWin(r.id); }); popAt(innerWidth / 2, innerHeight / 2, 'all clear ( ˘ ᵕ ˘ )'); }
      else if (a === 'off') shutDown();
      else launch(a);
    });
    b.addEventListener('pointerdown', e => { b._touch = e.pointerType === 'touch'; });
  });
  sub.addEventListener('pointerenter', () => { clearTimeout(closeT); clearTimeout(openT); });
  sub.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') later(() => showSub(null)); });
  $('#start').addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') { clearTimeout(openT); later(() => showSub(null)); } });
  $('#start').addEventListener('pointerenter', () => { if (cur) clearTimeout(closeT); });
  sub.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.open) { const c = b.dataset.open; closeStart(); launch(c); return; }
    const c = b.dataset.cat, i = +b.dataset.i; closeStart(); openWork(c, i);
  });
  sub.addEventListener('pointerdown', e => e.stopPropagation());
  // keyboard: → opens flyout and enters it, ← returns to the category
  $('#start').addEventListener('keydown', e => {
    const b = document.activeElement;
    if (e.key === 'ArrowRight' && b && SUBMENU[b.dataset.a]) { showSub(b.dataset.a); const f = $('#startSub li button'); if (f) f.focus(); e.preventDefault(); e.stopPropagation(); }
  });
  sub.addEventListener('keydown', e => {
    const bs = $$('#startSub button'), i = bs.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { bs[(i + (e.key === 'ArrowDown' ? 1 : bs.length - 1)) % bs.length].focus(); }
    else if (e.key === 'ArrowLeft' || e.key === 'Escape') { const c = cur; showSub(null); const t = $(`#startList button[data-a="${c}"]`); if (t) t.focus(); }
    else return;
    e.preventDefault(); e.stopPropagation();
  });
  $('#startList').addEventListener('focusin', e => { const a = e.target.dataset.a; if (a && cur && a !== cur) showSub(SUBMENU[a] ? a : null); });
  $('#startBtn').onclick = e => { e.stopPropagation(); toggleStart(); };
  $('#start').addEventListener('pointerdown', e => e.stopPropagation());
}
function toggleStart() { const o = !$('#start').classList.contains('open'); $('#start').classList.toggle('open', o); $('#startBtn').classList.toggle('on', o); SND.click(); if (o) setTimeout(() => $('#startList button').focus(), 20); }
function closeStart() { $('#start').classList.remove('open'); $('#startBtn').classList.remove('on'); if (window.closeStartSub) closeStartSub(); }
function shutDown() {
  $('#off').classList.add('on'); SND.close();
  $('#off').onclick = () => { $('#off').classList.remove('on'); showBoot(); };
}

/* ---------- Boot ---------- */
let booted = false, bootFaceT = 0;
function showBoot() {
  const b = $('#boot'); b.classList.remove('out'); b.style.display = ''; $('#bootBar').style.width = '0';
  let i = 0; clearInterval(bootFaceT); bootFaceT = setInterval(() => { $('#bootFace').textContent = KAO[i++ % KAO.length]; }, 700);
  setTimeout(() => $('#enterBtn').focus(), 50);
}
function enter() {
  const b = $('#boot'); if (b.classList.contains('out') || b.dataset.busy) return;
  b.dataset.busy = 1; SND.ac(); SND.tone(520, .08, 'triangle', .06, 2);
  $('#bootBar').style.width = '100%';
  setTimeout(() => {
    b.classList.add('out'); delete b.dataset.busy; clearInterval(bootFaceT);
    setTimeout(() => { b.style.display = 'none'; }, 500);
    if (!booted) booted = true;
    {
      $$('#intro .ipop').forEach(x => x.remove());
      openIntros();
      SND.tone(784, .1, 'triangle', .05); setTimeout(() => SND.tone(1046, .14, 'triangle', .05), 110);
    }
  }, 950);
}

/* ---------- Init ---------- */
(function init() {
  buildIcons(); buildStart(); startClock();
  const sb = $('#sndBtn'); const sSnd = () => { $('.bl', sb).textContent = SND.on ? 'SND ON' : 'SND OFF'; sb.classList.toggle('off', !SND.on); };
  sSnd(); sb.onclick = () => { SND.on = !SND.on; store.set('yyy.snd', SND.on); sSnd(); SND.click(); };
  $('#enterBtn').onclick = enter;
  showBoot();

  // character: click to hop and hum
  const ch = $('#chara');
  ch.addEventListener('click', e => {
    ch.classList.remove('hop'); void ch.offsetWidth; ch.classList.add('hop');
    const notes = [784, 880, 988, 1175]; SND.tone(pick(notes), .12, 'triangle', .05);
    popAt(e.clientX, e.clientY, pick(['♪', '♪ ♪', '( ˘ ᵕ ˘ )♪', 'la la ~']));
  });
  ch.addEventListener('dragstart', e => e.preventDefault());
  // taskbar kaomoji: changes mood when clicked
  const bf = $('#barFace'), moods = ['( ˘ ᵕ ˘ )', '( ˘ ᴗ ˘ )♪', '(ᴗ˳ᴗ)', '(¬_¬ )', '(@ᴗ@)', '( ᵔ ᴗ ᵔ )'];
  let mi = 0; bf.addEventListener('click', () => { bf.textContent = moods[++mi % moods.length]; SND.click(); });
  // desktop: click empty = deselect, dblclick = kaomoji, right-click = playful error
  const desk = $('#desk');
  desk.addEventListener('pointerdown', e => { if (!e.target.closest('.ic')) { select(null); closeStart(); } });
  desk.addEventListener('dblclick', e => { if (!e.target.closest('.ic') && !e.target.closest('.chara')) popAt(e.clientX, e.clientY); });
  desk.addEventListener('contextmenu', e => {
    e.preventDefault(); SND.err();
    dialog('ERROR 404-R', '오른쪽 클릭은 지금 휴가 중이에요.<br><span class="note">right-click is on vacation.</span>', { face: '(ᴗ˳ᴗ)', ok: '쉬게 해 줄게요', x: Math.min(e.clientX, innerWidth - 310), y: Math.min(e.clientY - 40, innerHeight - 260) });
  });
  document.addEventListener('pointerdown', e => { if (!e.target.closest('#start') && !e.target.closest('#startSub') && !e.target.closest('#startBtn')) closeStart(); });
  // clock easter egg
  let ck = 0; $('#clock').addEventListener('click', e => { if (++ck % 5 === 0) popAt(e.clientX - 40, innerHeight - 70, 'time flies (@_@)'); });

  // keyboard: active window first (games), then desktop shortcuts
  document.addEventListener('keydown', e => {
    if ($('#boot').style.display !== 'none' && !$('#boot').classList.contains('out')) { if (e.key === 'Enter') { e.preventDefault(); enter(); } return; }
    if ($('#start').classList.contains('open')) {
      if (e.key === 'Escape') { closeStart(); $('#startBtn').focus(); e.preventDefault(); return; }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const bs = $$('#startList button'), i = bs.indexOf(document.activeElement);
        bs[(i + (e.key === 'ArrowDown' ? 1 : bs.length - 1)) % bs.length].focus(); e.preventDefault(); return;
      }
      return;
    }
    const r = activeRec();
    if (r && r.onKey) { let h = false; try { h = r.onKey(e); } catch (er) { console.error(er); } if (h) { e.preventDefault(); return; } }
    if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.target.isContentEditable) return;
    if (e.key === 'Escape' && selIcon) { select(null); return; }
    if (e.key === 'Enter' && selIcon && !r) { launch(selIcon.dataset.id); return; }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'w' && r) { /* leave browser shortcut alone */ return; }
  });
  addEventListener('resize', () => {
    $$('.ic').forEach(el => { el.style.left = clamp(el.offsetLeft, 0, innerWidth - 92) + 'px'; el.style.top = clamp(el.offsetTop, 0, innerHeight - 42 - 96) + 'px'; });
  });
})();
