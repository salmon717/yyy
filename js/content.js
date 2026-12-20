/* =========================================================
   YyY — content: icon objects, portfolio data, content windows
   ★ 실제 내용은 아래 DATA 객체만 수정하면 됩니다.
   ========================================================= */

/* ---------- Object-photo style icons (inline SVG stand-ins; replace `img` with a photo path if you like) ---------- */
const OBJ = {
  pencil: `<svg viewBox="0 0 64 64">
   <ellipse cx="33" cy="55" rx="23" ry="3" fill="#F2F2F2"/>
   <g transform="rotate(-36 32 32)"><rect x="1" y="27.5" width="6" height="9" rx="2" fill="#F2F2F2" stroke="#000" stroke-width="1"/><rect x="6" y="27" width="6" height="10" fill="#F2F2F2" stroke="#000" stroke-width="1"/><path d="M7.5 27v10M10 27v10" stroke="#000" stroke-width="1"/>
   <rect x="12" y="27" width="32" height="10" fill="#F2F2F2" stroke="#000" stroke-width="1"/><path d="M12 30.4h32M12 33.6h32" stroke="#000" stroke-width="1"/>
   <path d="M44 27 L57 32 L44 37 Z" fill="#F2F2F2" stroke="#000" stroke-width="1"/><path d="M44 27 L57 32 L44 32 Z" fill="#fff" stroke="#000" stroke-width="1"/><path d="M53.2 30.5 L57 32 L53.2 33.5Z" fill="#000"/></g></svg>`,
  stamp: `<svg viewBox="0 0 64 64">
   <ellipse cx="32" cy="55" rx="22" ry="3.2" fill="#F2F2F2"/><circle cx="32" cy="13" r="9" fill="#F2F2F2" stroke="#000" stroke-width="1"/><path d="M28 20h8l2 12H26z" fill="#F2F2F2" stroke="#000" stroke-width="1"/>
   <rect x="13" y="31" width="38" height="14" rx="1.5" fill="#000"/><rect x="13" y="31" width="38" height="2" fill="#fff" stroke="#000" stroke-width="1"/><rect x="15" y="45" width="34" height="5" fill="#000"/><rect x="15" y="49" width="34" height="1.5" fill="#000"/></svg>`,
  vhs: `<svg viewBox="0 0 64 64">
   <ellipse cx="32" cy="54" rx="26" ry="3" fill="#F2F2F2"/><rect x="5" y="15" width="54" height="36" rx="2" fill="#000"/><rect x="5" y="15" width="54" height="1.5" fill="#fff" stroke="#000" stroke-width="1"/>
   <rect x="11" y="19" width="42" height="9" fill="#fff" stroke="#000" stroke-width="1"/><path d="M14 22h22M14 25h14" stroke="#000" stroke-width="1"/><text x="51" y="26" font-size="5" text-anchor="end" font-family="SUITE" font-weight="700" fill="#000">YyY</text>
   <rect x="17" y="31" width="30" height="13" fill="#F2F2F2" stroke="#000" stroke-width="1"/><circle cx="25" cy="37.5" r="4.5" fill="#000" stroke="#000" stroke-width="1"/><circle cx="39" cy="37.5" r="4.5" fill="#000" stroke="#000" stroke-width="1"/><circle cx="25" cy="37.5" r="1.3" fill="#F2F2F2" stroke="#000" stroke-width="1"/><circle cx="39" cy="37.5" r="1.3" fill="#F2F2F2" stroke="#000" stroke-width="1"/></svg>`,
  brush: `<svg viewBox="0 0 64 64">
   <ellipse cx="33" cy="54" rx="24" ry="2.8" fill="#F2F2F2"/>
   <g transform="rotate(-34 32 32)"><rect x="0" y="29" width="40" height="8" rx="4" fill="#F2F2F2" stroke="#000" stroke-width="1"/><rect x="5" y="30.5" width="22" height="1.4" rx=".7" fill="#fff" stroke="#000" stroke-width="1"/><rect x="11" y="31.5" width="12" height="3.5" rx="1.75" fill="#F2F2F2" stroke="#000" stroke-width="1"/>
   <path d="M39 31h9v4h-9z" fill="#F2F2F2" stroke="#000" stroke-width="1"/><rect x="47" y="29.5" width="15" height="7" rx="3.5" fill="#F2F2F2" stroke="#000" stroke-width="1"/>
   <g fill="#fff" stroke="#000" stroke-width="1"><rect x="48.5" y="21.5" width="2.4" height="8.5"/><rect x="51.5" y="21" width="2.4" height="9"/><rect x="54.5" y="21.5" width="2.4" height="8.5"/><rect x="57.5" y="22.5" width="2.4" height="7.5"/></g>
   <g fill="#F2F2F2"><rect x="50" y="23" width="1.2" height="7"/><rect x="56" y="23" width="1.2" height="7"/></g></g></svg>`,
  polaroid: `<svg viewBox="0 0 64 64">
   <ellipse cx="33" cy="56" rx="22" ry="3" fill="#F2F2F2"/>
   <g transform="rotate(9 34 30)"><rect x="17" y="7" width="34" height="41" fill="#fff" stroke="#000" stroke-width="1"/><rect x="20" y="10" width="28" height="27" fill="#F2F2F2" stroke="#000" stroke-width="1"/></g>
   <g transform="rotate(-7 30 32)"><rect x="12" y="11" width="34" height="41" fill="#fff" stroke="#000" stroke-width="1"/><rect x="15" y="14" width="28" height="27" fill="#F2F2F2" stroke="#000" stroke-width="1"/><circle cx="35" cy="21" r="4" fill="#fff" stroke="#000" stroke-width="1"/><path d="M15 41 L24 30 L30 36 L35 31 L43 41Z" fill="#000"/><rect x="18" y="45" width="14" height="1.3" fill="#F2F2F2" stroke="#000" stroke-width="1"/></g></svg>`,
  console: `<svg viewBox="0 0 64 64">
   <ellipse cx="32" cy="58" rx="19" ry="2.8" fill="#F2F2F2"/><path d="M14 6a3 3 0 0 1 3-3h30a3 3 0 0 1 3 3v46a6 6 0 0 1-6 6H17a3 3 0 0 1-3-3z" fill="#F2F2F2" stroke="#000" stroke-width="1"/>
   <rect x="18" y="8" width="28" height="23" rx="2" fill="#000"/><rect x="22" y="11" width="20" height="16" fill="#F2F2F2" stroke="#000" stroke-width="1"/><g fill="#000"><rect x="25" y="20" width="3" height="3"/><rect x="28" y="17" width="3" height="3"/><rect x="31" y="20" width="3" height="3"/><rect x="35" y="14" width="3" height="3"/></g>
   <path d="M21 41h4v-4h4v4h4v4h-4v4h-4v-4h-4z" fill="#000"/><circle cx="44" cy="41" r="3" fill="#000"/><circle cx="38" cy="45" r="3" fill="#000"/><g stroke="#000" stroke-width="1.2" stroke-linecap="round"><path d="M27 52l3-1M33 52l3-1"/><path d="M41 55l5-3M43 56l5-3"/></g></svg>`,
  radio: `<svg viewBox="0 0 64 64">
   <ellipse cx="32" cy="55" rx="26" ry="3" fill="#F2F2F2"/><path d="M44 19 L57 2" stroke="#000" stroke-width="1.6" stroke-linecap="round"/><circle cx="57" cy="2.5" r="1.4" fill="#000"/>
   <path d="M20 19 Q32 9 44 19" fill="none" stroke="#000" stroke-width="2"/><rect x="5" y="18" width="54" height="34" rx="4" fill="#F2F2F2" stroke="#000" stroke-width="1"/>
   <circle cx="21" cy="35" r="11" fill="#000"/><circle cx="21" cy="35" r="10" fill="#000"/><rect x="37" y="23" width="17" height="9" fill="#fff" stroke="#000" stroke-width="1"/><path d="M39 28h13" stroke="#000" stroke-width="1"/><path d="M46 24v7" stroke="#000" stroke-width="1"/>
   <circle cx="41" cy="42" r="4.2" fill="#000"/><circle cx="51" cy="42" r="4.2" fill="#000"/><circle cx="40" cy="40.6" r="1" fill="#F2F2F2" stroke="#000" stroke-width="1"/><circle cx="50" cy="40.6" r="1" fill="#F2F2F2" stroke="#000" stroke-width="1"/></svg>`,
  notebook: `<svg viewBox="0 0 64 64"><ellipse cx="33" cy="57" rx="20" ry="3" fill="#F2F2F2"/><g transform="rotate(-7 32 32)">
   <rect x="16" y="11" width="35" height="44" rx="2" fill="#F2F2F2" stroke="#000" stroke-width="1"/><rect x="13" y="8" width="35" height="44" rx="2" fill="#fff" stroke="#000" stroke-width="1"/>
   <path d="M19 21h23M19 27h23M19 33h23M19 39h15" stroke="#000" stroke-width="1"/><path d="M36 41.5c1.4-1.9 4.2-1.2 4.2.9 0 1.8-2.4 3.1-4.2 4.4-1.8-1.3-4.2-2.6-4.2-4.4 0-2.1 2.8-2.8 4.2-.9z" fill="#000" transform="translate(13 9) scale(.8)"/>
   <g fill="#fff" stroke="#000" stroke-width="1"><circle cx="19" cy="8" r="2.3"/><circle cx="25" cy="8" r="2.3"/><circle cx="31" cy="8" r="2.3"/><circle cx="37" cy="8" r="2.3"/><circle cx="43" cy="8" r="2.3"/></g></g></svg>`
};

/* ---------- Monochrome generative plates (thumbnail placeholders) ---------- */
function plate(seed, label = '') {
  const k = seed % 6, s = seed * 37;
  const g = [];
  if (k === 0) g.push(`<rect width="400" height="300" fill="#F2F2F2"/><text x="200" y="232" font-size="250" text-anchor="middle" font-family="'Relationship of Melodrame',serif" fill="#000">${'YyRAMO'[seed % 6]}</text>`);
  if (k === 1) { g.push('<rect width="400" height="300" fill="#fff"/>'); for (let i = 0; i < 11; i++) for (let j = 0; j < 8; j++) g.push(`<circle cx="${30 + i * 34}" cy="${32 + j * 34}" r="${(i * 7 + j * 3 + s) % 9 === 0 ? 14 : 4}" fill="#000"/>`); }
  if (k === 2) { g.push('<rect width="400" height="300" fill="#fff"/>'); let y = 12; for (let i = 0; y < 300; i++) { const h = 2 + ((i * 13 + s) % 18); g.push(`<rect x="0" y="${y}" width="400" height="${h}" fill="#000"/>`); y += h + 6 + (i % 4) * 3; } }
  if (k === 3) g.push(`<rect width="400" height="300" fill="#000"/><text x="200" y="165" font-size="44" text-anchor="middle" font-family="SUITE" fill="#fff">${esc(KAO[seed % KAO.length])}</text>`);
  if (k === 4) { g.push('<rect width="400" height="300" fill="#F2F2F2"/>'); for (let r = 140; r > 4; r -= 12) g.push(`<circle cx="${200 + (s % 40) - 20}" cy="150" r="${r}" fill="none" stroke="#000" stroke-width="${1 + (r % 3)}"/>`); }
  if (k === 5) { g.push('<rect width="400" height="300" fill="#000"/>'); for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) if ((i + j + seed) % 3 === 0) g.push(`<rect x="${i * 50}" y="${j * 50}" width="50" height="50" fill="${(i * j + s) % 7 ? '#F2F2F2' : '#3E33ED'}"/>`); }
  if (label) g.push(`<text x="14" y="288" font-size="11" font-family="SUITE" letter-spacing="1" fill="${k === 3 || k === 5 ? '#fff' : '#000'}">${esc(label)}</text>`);
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block">${g.join('')}</svg>`;
}

/* ---------- DATA (샘플 — 실제 프로젝트로 교체하세요) ---------- */
const DATA = {
  graphic: [
    { title: 'Quiet Objects', year: 2026, cat: 'Poster', desc: '일상 사물의 실루엣을 흑백 그리드 위에 배치한 포스터 시리즈.' },
    { title: 'Small Faces', year: 2026, cat: 'Typography', desc: '특수문자만으로 표정을 조합한 카오모지 타이포그래피 실험.' },
    { title: 'Y Index', year: 2025, cat: 'Editorial', desc: '알파벳 Y를 주제로 한 소책자. 판형과 여백의 리듬을 탐구.' },
    { title: 'Grey Matter', year: 2025, cat: 'Book design', desc: '회색 단계만으로 구성한 표지 디자인과 내지 시스템.' },
    { title: 'Room Tone', year: 2024, cat: 'Exhibition', desc: '소리 없는 방의 소리를 시각화한 전시 그래픽.' },
    { title: 'Soft Error', year: 2024, cat: 'Poster', desc: '오류 메시지의 문법을 빌려온 행사 포스터.' }
  ],
  branding: [
    { name: 'Brand A', year: 2026, desc: '' },
    { name: 'Brand B', year: 2025, desc: '' },
    { name: 'Brand C', year: 2024, desc: '' }
  ],
  brandSections: ['Brand identity', 'Logo', 'Visual system', 'Packaging', 'Mockups'],
  motion: [
    // src: 'media/film.mp4' 처럼 영상 파일 경로, yt: 'https://youtu.be/...' 처럼 링크를 넣으면 연결됩니다.
    { title: 'Coseio Snail Girl', year: '', desc: '', src: 'media/motion-01.mp4', thumb: 'img/motion-01.jpg', yt: '' },
    { title: 'Motion 02', year: 2025, desc: '', src: '', yt: '' },
    { title: 'Motion 03', year: 2024, desc: '', src: '', yt: '' }
  ],
  about: {
    photo: '', nameEn: 'Yoo Hyunkyung', name: 'yyy',
    intro: '귀엽고 재미있는 디자인을 좋아합니다.',
    interests: ['Graphic', 'Typography'],
    skills: ['Photoshop', 'Illustrator', 'Premiere Pro', 'After Effects', 'Figma'],
    education: ['가천대학교 시각디자인과 재학중'],
    contact: { email: 'salmonnn717@gmail.com', instagram: 'yyy.71o' }
  },
  archive: [
    // [제목, 크기, 이미지 경로] — 이미지가 있으면 사진이, 없으면 패턴이 표시됩니다
    ['All About Lily Chou-Chou', 'w2 h2', 'img/archive-01.jpg'], ['scrap', ''], ['type specimen', 'h2'], ['found photo', ''], ['ticket', ''],
    ['texture', 'w2'], ['receipt', ''], ['sketch', 'w2 h2'], ['memo', ''], ['label', ''], ['window', 'w2'], ['tape', '']
  ]
};

/* ---------- Initial windows ---------- */
/* ---------- Green apple: one 4×3 sprite sheet (img/apple-sprite.webp), 12 bite frames ---------- */
const APPLE = { f: clamp(+sess.get('yyy.apple', 0) || 0, 0, 11), N: 12 };
const applePos = f => `${(f % 4) * 100 / 3}% ${Math.floor(f / 4) * 50}%`;
const appleEl = () => `<div class="apl" role="img" aria-label="green apple, bite ${APPLE.f + 1} of 12" style="background-position:${applePos(APPLE.f)}"></div>`;
document.head.insertAdjacentHTML('beforeend', `<style>
.apl{width:100%;aspect-ratio:344/320;background:url('img/apple-sprite.webp') 0 0/400% 300% no-repeat;will-change:transform}
.apl.chomp{animation:chomp .28s cubic-bezier(.3,1.4,.5,1)}
@keyframes chomp{0%{transform:scale(1)}30%{transform:scale(.9) rotate(-4deg);filter:brightness(1.06)}100%{transform:scale(1) rotate(0)}}
.ic .im .apl{width:64px}
.ic.sel .im .apl{outline:1px dotted var(--k);outline-offset:3px}
</style>`);
function biteApple(x, y) {
  const reset = APPLE.f >= APPLE.N - 1;
  APPLE.f = reset ? 0 : APPLE.f + 1;
  sess.set('yyy.apple', APPLE.f);
  $$('.apl').forEach(el => {
    el.classList.remove('chomp'); void el.offsetWidth; el.classList.add('chomp');
    el.style.backgroundPosition = applePos(APPLE.f);
    el.setAttribute('aria-label', `green apple, bite ${APPLE.f + 1} of 12`);
  });
  SND.tone(reset ? 660 : 260 + APPLE.f * 45, .06, 'triangle', .05, reset ? 1.5 : .7);
  const msg = reset ? 'a new apple appears ( ᵔ ᴗ ᵔ )' : APPLE.f === APPLE.N - 1 ? 'only the core left (ᴗ˳ᴗ)' : pick(['crunch.', 'crunch crunch.', 'munch.', 'nom.']);
  if (x != null) { const t = document.createElement('div'); t.className = 'pop'; t.style.cssText = `position:fixed;left:${x}px;top:${y - 10}px;z-index:99999;font-size:11px;font-family:var(--ui)`; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 1400); }
}
function openImage(intro) {
  const P = intro ? introPoint() : null;
  openWin('image', {
    title: 'apple.jpg', w: 236, noMax: true, resizable: false, silent: true,
    x: R => P ? P.x : R.width * .6, y: R => P ? P.y : R.height * .08,
    render(wc) {
      wc.innerHTML = `<div style="aspect-ratio:1;display:grid;place-items:center;background:var(--w);position:relative;cursor:pointer" id="appleBox">
        <div style="width:70%" id="appleImg">${appleEl()}</div></div>`;
      $('#appleBox', wc).onclick = e => biteApple(e.clientX, e.clientY);
    }
  });
}
/* =========================================================
   INTRO POPUPS — separate component (not WM windows)
   No title bar, no drag, no min/max, no taskbar tab. Close (X) only.
   Layout is measured from the reference frame (1472 × 718 desktop units)
   and scaled uniformly with --k so the composition stays identical.
   ========================================================= */
/* Composition from the 1656 × 885 reference desktop: three objects in a staggered row
   between the left icon column and the right icons — WELCOME (low), HOW TO USE (high), apple.jpg (middle).
   Popups keep their designed size (never shrink below 1×); only the gaps and positions flex. */
const INTRO = {
  size: { welcome: [360, 170], howto: [480, 0], apple: [236, 262] },   // howto height follows its content
  top: { welcome: .385, howto: .175, apple: .31 },                       // fraction of desktop height
  gaps: [34, 131, 42, 104]                                               // left / welcome→howto / howto→apple / right, as ratios
};
function introPlan() {
  const W = innerWidth, H = innerHeight - 42;
  const L = 200, R = W - 120;                     // keep clear of the left icon columns and the right icons
  const aw = INTRO.size.apple[0], ah = INTRO.size.apple[1];
  let s = clamp(Math.min(W / 1656, H / 885), 1, 1.2);
  const row = INTRO.size.welcome[0] + INTRO.size.howto[0];
  if (R - L - (row * s + aw) >= 0) {
    // wide: staggered row — WELCOME (low) · HOW TO USE (high) · apple.jpg (middle)
    const ww = INTRO.size.welcome[0] * s, hw = INTRO.size.howto[0] * s, free = R - L - (ww + hw + aw), g = INTRO.gaps, gs = g.reduce((x, y) => x + y, 0);
    const gap = i => free * g[i] / gs;
    const wx = L + gap(0), hx = wx + ww + gap(1), ax = hx + hw + gap(2);
    return { s, W, H, mode: 'row',
      welcome: { x: wx, y: H * INTRO.top.welcome, w: ww, h: INTRO.size.welcome[1] * s },
      howto: { x: hx, y: H * INTRO.top.howto, w: hw },
      apple: { x: ax, y: H * INTRO.top.apple } };
  }
  // medium: apple.jpg top-left, WELCOME under it, HOW TO USE on the right — nothing overlaps, kaomoji stays clear
  s = clamp((R - L - 28) / row, .8, 1);
  const ww = INTRO.size.welcome[0] * s, wh = INTRO.size.welcome[1] * s, hw = INTRO.size.howto[0] * s, hh = 330 * s;
  const ch = $('#chara'), charTop = ch ? ch.getBoundingClientRect().top : H;
  const ax = L + 8, ay = 10;
  const wx = L, wy = Math.min(Math.max(H * .4, ay + ah + 14), H - wh - 12);
  const hx = Math.max(wx + ww + 28, R - hw), hy = Math.max(10, Math.min(H * .175, charTop - hh - 14));
  return { s, W, H, mode: 'stack2',
    welcome: { x: wx, y: wy, w: ww, h: wh },
    howto: { x: hx, y: hy, w: hw },
    apple: { x: ax, y: ay } };
}
document.head.insertAdjacentHTML('beforeend', `<style>
#intro{position:absolute;inset:0;pointer-events:none}
.ipop{position:absolute;pointer-events:auto;cursor:grab;user-select:none;-webkit-user-select:none;touch-action:none;background:#fff;border:1px solid #000;box-sizing:border-box;animation:ipIn .28s ease-out both}
.ipop.drag{cursor:grabbing}
#intro.stack .ipop{cursor:auto;touch-action:auto}
.ipop .ix{cursor:pointer}
.ipop.out{animation:ipOut .18s ease-in forwards}
@keyframes ipIn{from{opacity:0;transform:translateY(8px)}}
@keyframes ipOut{to{opacity:0;transform:translateY(4px)}}
.ipop .ix{position:absolute;width:calc(26px*var(--k));height:calc(26px*var(--k));display:grid;place-items:center}
.ipop .ix svg{width:calc(15px*var(--k));height:calc(15px*var(--k));stroke:#000;stroke-width:1.4;fill:none}
.ipop .ix:hover svg{stroke-width:2}
.ip-w .ix{right:calc(10px*var(--k));top:calc(10px*var(--k))}
.ip-h .ix{right:calc(12px*var(--k));top:calc(12px*var(--k))}
.ip-w{display:grid;place-items:center}
.ip-w p{margin:0;font:400 calc(38px*var(--k))/1 var(--serif);letter-spacing:-.005em;white-space:nowrap}
.ip-h{display:flex;flex-direction:column;padding:calc(30px*var(--k)) calc(38px*var(--k)) calc(26px*var(--k))}
.ip-h h2{margin:0 0 calc(22px*var(--k));text-align:center;font:400 calc(22px*var(--k))/1.2 var(--serif)}
.ip-h .en{margin:0 0 calc(20px*var(--k));font:400 calc(13.5px*var(--k))/calc(20px*var(--k)) var(--ui);letter-spacing:.012em;text-align:justify;text-align-last:left}
.ip-h .ko{margin:0;font:400 calc(13px*var(--k))/calc(21px*var(--k)) var(--kr);letter-spacing:-.02em;text-align:justify;text-align-last:left;word-break:keep-all}
.ip-h img{display:block;margin:calc(24px*var(--k)) auto 0;height:calc(17px*var(--k));width:auto}
#intro.stack .ipop{position:relative;left:auto!important;top:auto!important;width:auto!important;height:auto!important;margin:12px}
#intro.stack{overflow:auto;pointer-events:auto;display:flex;flex-direction:column}
#intro.stack .ip-w{padding:44px 20px}
#intro.stack .ip-w p{white-space:normal;text-align:center}
#intro.stack:empty{pointer-events:none}
#intro.stack .ip-h img{margin-top:calc(34px*var(--k))}
#intro.stack .ip-h .en,#intro.stack .ip-h .ko{text-align:left}
</style>`);
const XSVG = '<svg viewBox="0 0 22 22"><path d="M1 1l20 20M21 1L1 21"/></svg>';
function introLayer() {
  let L = $('#intro');
  if (!L) { L = document.createElement('div'); L.id = 'intro'; $('#wins').prepend(L); }
  return L;
}
function layoutIntro() {
  const L = $('#intro'); if (!L) return;
  const P = introPlan(), stack = P.W < 760;
  L.classList.toggle('stack', stack);
  L.style.setProperty('--k', (stack ? 1 : P.s).toFixed(4));
  $$('.ipop', L).forEach(el => {
    const r = P[el.dataset.id];
    el.style.width = r.w + 'px'; el.style.height = r.h ? r.h + 'px' : 'auto';
    if (el.dataset.moved && !stack) { el.style.left = clamp(parseFloat(el.style.left), -r.w + 80, P.W - 60) + 'px'; el.style.top = clamp(parseFloat(el.style.top), 0, P.H - 40) + 'px'; }
    else { el.style.left = r.x + 'px'; el.style.top = r.y + 'px'; }
  });
  L.style.pointerEvents = stack && L.children.length ? 'auto' : '';
}
function openIntro(id) {
  const L = introLayer();
  const ex = $(`.ipop[data-id="${id}"]`, L);
  if (ex) { ex.style.zIndex = ++WM.z; return; }
  const el = document.createElement('section');
  el.className = 'ipop ' + (id === 'welcome' ? 'ip-w' : 'ip-h'); el.dataset.id = id;
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', id === 'welcome' ? 'Welcome' : 'How to use');
  el.innerHTML = id === 'welcome'
    ? `<p>Welcome to YyY website :)</p><button class="ix" aria-label="닫기">${XSVG}</button>`
    : `<button class="ix" aria-label="닫기">${XSVG}</button><h2>&lt; HOW TO USE &gt;</h2>
       <p class="en">Click the desktop icons to explore different rooms, open windows, and discover what's inside. You can drag the windows around, minimize or close them, and switch between open tabs using the taskbar. Feel free to explore, play around, and make yourself at home!</p>
       <p class="ko">바탕화면의 아이콘을 클릭해 다양한 공간을 둘러보세요. 창은 드래그해서 자유롭게 이동할 수 있고, 최소화하거나 닫을 수도 있어요. 작업 표시줄에서 열려 있는 창을 전환할 수도 있답니다. 이것저것 눌러보고 자유롭게 구경해 보세요!</p>
       <img src="img/logo.png" alt="YyY">`;
  el.style.zIndex = ++WM.z;
  el.addEventListener('pointerdown', e => {
    el.style.zIndex = ++WM.z;
    if (e.button !== 0 || e.target.closest('.ix') || $('#intro').classList.contains('stack')) return;
    const sx = e.clientX, sy = e.clientY, ox = el.offsetLeft, oy = el.offsetTop, R = deskRect();
    let moved = false; el.setPointerCapture(e.pointerId);
    const mv = ev => {
      if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 3) return;
      moved = true; el.classList.add('drag'); el.dataset.moved = 1;
      el.style.left = clamp(ox + ev.clientX - sx, -el.offsetWidth + 80, R.width - 60) + 'px';
      el.style.top = clamp(oy + ev.clientY - sy, 0, R.height - 40) + 'px';
    };
    const up = () => { el.classList.remove('drag'); el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); };
    el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  });
  $('.ix', el).onclick = () => closeIntro(id);
  if (id === 'welcome' && $('.ipop[data-id="howto"]', L)) L.insertBefore(el, L.firstChild); else L.appendChild(el);
  layoutIntro();
}
function closeIntro(id) {
  const el = $(`#intro .ipop[data-id="${id}"]`); if (!el) return;
  SND.close(); el.classList.add('out');
  setTimeout(() => { el.remove(); layoutIntro(); }, 180);
}
function introPoint() {
  const P = introPlan();
  return P.W < 760 ? { x: P.W - 250, y: 12 } : P.apple;
}
function openIntros() { openIntro('welcome'); openIntro('howto'); if (innerWidth >= 760) openImage(true); }
addEventListener('resize', layoutIntro);
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || WM.active && activeRec()) return;
  const top = $$('#intro .ipop').sort((a, b) => +b.style.zIndex - +a.style.zIndex)[0];
  if (top) closeIntro(top.dataset.id);
});

/* ---------- Shared styles for content windows ---------- */
document.head.insertAdjacentHTML('beforeend', `<style>
.ch{padding:20px 22px 14px;border-bottom:1px solid var(--k);display:flex;justify-content:space-between;align-items:end;gap:12px;flex-wrap:wrap}
.ch .ttl{font-size:40px}
.gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:1px;background:var(--k);border-bottom:1px solid var(--k)}
.card{background:var(--w);text-align:left;display:grid;align-content:start}
.card .th{aspect-ratio:4/3;overflow:hidden;border-bottom:1px solid var(--lg);transition:filter .2s}
.card:hover .th{outline:2px solid #3E33ED;outline-offset:-2px}
.card .mt{padding:10px 12px 14px;display:grid;gap:3px}
.card .mt b{font:400 21px/1.1 var(--serif)}
.card .mt .r{display:flex;justify-content:space-between;font:600 10px var(--ui);letter-spacing:.08em;color:var(--dg)}
.card .mt p{margin:2px 0 0;font-size:12.5px;color:var(--dg)}
.mo{display:flex;flex-direction:column;height:100%;min-height:0}
.mo .ch{flex:none}
.mo .scr{flex:1 1 auto;min-height:180px;position:relative;background:#000;color:#fff;border-bottom:1px solid var(--k);overflow:hidden}
.mo .scr video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000;display:block}
.mo .scr .empty{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:10px;padding:20px;text-align:center}
.mstrip{flex:none;display:flex;background:var(--w);overflow-x:auto;scroll-snap-type:x proximity}
.mstrip .card{flex:0 0 220px;scroll-snap-align:start;border-right:1px solid var(--k)}
.mstrip .card .th{position:relative;aspect-ratio:16/9}
.mstrip .card .th img{width:100%;height:100%;object-fit:cover;display:block}
.mstrip .card .pl{position:absolute;inset:0;display:grid;place-items:center}
.mstrip .card.on{outline:2px solid var(--k);outline-offset:-2px}
.mstrip .card.on .th{filter:none}
.split{display:grid;grid-template-columns:180px 1fr;height:100%}
.side{border-right:1px solid var(--k);display:flex;flex-direction:column}
.side button{text-align:left;padding:12px 14px;border-bottom:1px solid var(--lg);display:grid;gap:2px}
.side button b{font:400 22px/1 var(--serif)}.side button small{font:600 10px var(--ui);letter-spacing:.08em;color:var(--mg)}
.side button.on{background:var(--k);color:var(--w)}
.plates{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:0 20px 24px}
.plates figure{margin:0;display:grid;gap:6px}
.plates .pl{aspect-ratio:4/3;border:1px solid var(--k);overflow:hidden}
.plates figcaption{font:700 10px var(--ui);letter-spacing:.1em}
.plates figure:first-child{grid-column:1/-1}.plates figure:first-child .pl{aspect-ratio:16/7}
.meta{display:grid;grid-template-columns:90px 1fr;font-size:12px;border-top:1px solid var(--k)}
.meta dt,.meta dd{margin:0;padding:6px 0;border-bottom:1px solid var(--lg)}
.meta dt{font:700 10px/21px var(--ui);letter-spacing:.1em;color:var(--mg)}
.arch{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));grid-auto-rows:92px;gap:10px;padding:18px 20px 24px;grid-auto-flow:dense;background:var(--ow)}
.arch button{position:relative;border:1px solid var(--k);overflow:hidden;background:var(--w);transition:transform .2s}
.arch button:hover{transform:rotate(-1deg) scale(1.02);z-index:2}
.arch .w2{grid-column:span 2}.arch .h2{grid-row:span 2}
.arch .cap{position:absolute;left:0;bottom:0;background:var(--w);font:600 9.5px var(--ui);letter-spacing:.08em;padding:2px 6px;border-top:1px solid var(--k);border-right:1px solid var(--k)}
.arch .tape{position:absolute;top:-4px;left:50%;width:46px;height:14px;background:#F2F2F2;border:1px solid #000;transform:translateX(-50%) rotate(-4deg)}
@media(max-width:640px){.split{grid-template-columns:1fr}.side{flex-direction:row;overflow-x:auto;border-right:0;border-bottom:1px solid var(--k)}.side button{flex:none}.arch{grid-template-columns:repeat(3,minmax(0,1fr))}}
</style>`);

/* ---------- GRAPHIC ---------- */
function openGraphic() {
  openWin('graphic', {
    title: 'GRAPHIC', w: 760, h: 560,
    render(wc) {
      wc.innerHTML = `<div class="ch"><div><h2 class="ttl">Graphic</h2></div></div>
        <div class="gal">${DATA.graphic.map((p, i) => `<button class="card" data-i="${i}"><div class="th">${plate(i)}</div>
        <div class="mt"><div class="r"><span>${esc(p.cat)}</span><span>${p.year}</span></div><b>${esc(p.title)}</b><p class="kr">${esc(p.desc)}</p></div></button>`).join('')}</div>`;
      $$('.card', wc).forEach(b => b.onclick = () => openProject(+b.dataset.i));
    }
  });
}
function openProject(i) {
  const p = DATA.graphic[i];
  openWin('proj' + i, {
    title: p.title.toUpperCase() + '.prj', w: 560, h: 600,
    render(wc) {
      wc.innerHTML = `<div style="border-bottom:1px solid var(--k);aspect-ratio:16/10">${plate(i)}</div>
        <div style="padding:20px 22px 8px"><h2 class="ttl">${esc(p.title)}</h2>
        <p class="kr" style="font-size:13px;margin:12px 0 16px">${esc(p.desc)}</p>
        <dl class="meta"><dt>YEAR</dt><dd>${p.year}</dd><dt>CATEGORY</dt><dd>${esc(p.cat)}</dd>${p.role ? `<dt>ROLE</dt><dd>${esc(p.role)}</dd>` : ''}${p.tools ? `<dt>TOOLS</dt><dd>${esc(p.tools)}</dd>` : ''}</dl></div>
        <div class="plates" style="padding-top:12px"><figure><div class="pl">${plate(i + 2)}</div></figure><figure><div class="pl">${plate(i + 3)}</div></figure><figure><div class="pl">${plate(i + 4)}</div></figure></div>`;
    }
  });
}

/* ---------- BRANDING ---------- */
function openBranding() {
  openWin('branding', {
    title: 'BRANDING', w: 780, h: 560,
    render(wc) {
      wc.innerHTML = `<div class="split"><div class="side">${DATA.branding.map((b, i) => `<button data-i="${i}"><small>${b.year}</small><b>${esc(b.name)}</b></button>`).join('')}</div><div class="bd" style="overflow:auto"></div></div>`;
      const show = i => {
        const b = DATA.branding[i];
        $$('.side button', wc).forEach(x => x.classList.toggle('on', +x.dataset.i === i));
        $('.bd', wc).innerHTML = `<div style="padding:20px 20px 16px"><h2 class="ttl">${esc(b.name)}</h2>
          ${b.desc ? `<p class="kr" style="font-size:13px;margin:10px 0 0;max-width:520px">${esc(b.desc)}</p>` : ''}</div>
          <div class="plates">${DATA.brandSections.map((s, j) => `<figure><div class="pl">${plate(i * 5 + j + 1)}</div><figcaption>${String(j + 1).padStart(2, '0')} ${esc(s.toUpperCase())}</figcaption></figure>`).join('')}</div>`;
        $('.bd', wc).scrollTop = 0;
      };
      $$('.side button', wc).forEach(x => x.onclick = () => show(+x.dataset.i));
      show(0);
    }
  });
}

/* ---------- MOTION ---------- */
function openMotion() {
  openWin('motion', {
    title: 'MOTION', w: 720, h: 700, minW: 360, minH: 360,
    render(wc, api) {
      let objUrl = null;
      api.onClose(() => objUrl && URL.revokeObjectURL(objUrl));
      // column layout: title / stage (takes the free height) / one row of works that scrolls sideways
      wc.style.overflow = 'hidden';
      wc.innerHTML = `<div class="mo">
        <div class="ch"><div><h2 class="ttl">Motion</h2></div></div>
        <div class="scr"></div>
        <div class="mstrip">${DATA.motion.map((m, i) => `<button class="card" data-i="${i}"><div class="th">${m.thumb ? `<img src="${esc(m.thumb)}" alt="">` : plate(i + 3)}<span class="pl"><svg width="34" height="34" viewBox="0 0 38 38"><circle cx="19" cy="19" r="18" fill="#fff" stroke="#000"/><path d="M15 12l11 7-11 7z"/></svg></span></div>
        <div class="mt"><div class="r"><span>VIDEO</span><span>${esc(m.year)}</span></div><b>${esc(m.title)}</b>${m.desc ? `<p class="kr">${esc(m.desc)}</p>` : ''}</div></button>`).join('')}</div></div>`;
      const scr = $('.scr', wc);
      const vid = (attrs, src) => `<video controls playsinline ${attrs}${src ? ` src="${esc(src)}"` : ''}></video>`;
      const play = i => {
        const m = DATA.motion[i];
        $$('.card', wc).forEach(c => c.classList.toggle('on', +c.dataset.i === i));
        if (m.src) { scr.innerHTML = vid(`preload="metadata"${m.thumb ? ` poster="${esc(m.thumb)}"` : ''}`, m.src); $('video', scr).onerror = () => fallback(m); return; }
        fallback(m);
      };
      const fallback = m => {
        scr.innerHTML = `<div class="empty">
          <div style="font:30px var(--mono)">(・_・;)</div>
          <div class="kr" style="font-size:13px;color:#F2F2F2">${esc(m.title)} — 아직 등록된 영상이 없어요.</div>
          ${m.yt ? `<a href="${esc(m.yt)}" target="_blank" rel="noopener" style="color:#fff;font:600 11px var(--ui)">YOUTUBE에서 보기 ↗</a>` : ''}
          <label class="btn" style="background:#000;color:#fff;border-color:#fff;cursor:pointer">로컬 영상으로 미리보기<input type="file" accept="video/*" hidden></label></div>`;
        $('input', scr).onchange = e => {
          const f = e.target.files[0]; if (!f) return;
          if (objUrl) URL.revokeObjectURL(objUrl); objUrl = URL.createObjectURL(f);
          scr.innerHTML = vid('autoplay'); $('video', scr).src = objUrl;
        };
      };
      $$('.card', wc).forEach(c => c.onclick = () => play(+c.dataset.i));
      play(0);
    }
  });
}

/* ---------- ABOUT ME ---------- */
function openAbout() {
  const A = DATA.about, ph = (v, t) => v ? esc(v) : `<span class="ph">${t}</span>`;
  const list = (a, t) => a.length ? a.map(x => `<li>${esc(x)}</li>`).join('') : `<li class="ph">${t}</li>`;
  openWin('about', {
    title: 'ABOUT ME', w: 600, h: 600,
    render(wc) {
      wc.innerHTML = `<div style="display:grid;grid-template-columns:minmax(0,190px) minmax(0,1fr);gap:22px;padding:22px">
        <div style="display:grid;gap:8px;align-content:start"><div style="aspect-ratio:3/4;border:1px dashed var(--k);display:grid;place-items:center;background:var(--ow)"><div style="text-align:center"><div style="font:26px var(--mono)">( ᵔ ᴗ ᵔ )</div><div class="note" style="margin-top:6px">profile.jpg</div></div></div>
          <span class="note">프로필 이미지 자리</span></div>
        <div><p class="eyebrow" style="margin:0 0 6px">ABOUT ME</p><h2 class="ttl" style="font-size:38px">${A.nameEn ? esc(A.nameEn) : '<span class="ph">Your Name</span>'}</h2>
          <p class="kr" style="margin:4px 0 14px;font-size:15px;font-weight:600">${ph(A.name, '이름')}</p>
          <p class="kr" style="margin:0 0 18px;font-size:13px">${ph(A.intro, '짧은 자기소개를 입력하세요. 어떤 디자인을 좋아하고, 무엇을 만들고 싶은지 2–3문장으로.')}</p>
          <dl class="meta"><dt>INTERESTS</dt><dd><ul style="margin:0;padding:0;list-style:none" class="kr">${list(A.interests, '디자인 관심 분야')}</ul></dd>
          <dt>SKILLS</dt><dd><ul style="margin:0;padding:0;list-style:none" class="kr">${list(A.skills, '툴 / 스킬')}</ul></dd>
          <dt>EDUCATION</dt><dd><ul style="margin:0;padding:0;list-style:none" class="kr">${list(A.education, '학력')}</ul></dd>
          <dt>CONTACT</dt><dd class="kr">${ph(A.contact.email, 'email')}<br>${A.contact.instagram ? `<a href="https://www.instagram.com/${encodeURIComponent(A.contact.instagram)}/" target="_blank" rel="noopener" style="color:inherit">${esc(A.contact.instagram)}</a>` : ph('', 'instagram')}</dd></dl>
          <div class="robot" style="margin-top:22px;border:1px solid var(--k);display:flex;align-items:center;gap:12px;padding:10px 12px;max-width:290px;background:var(--ow)">
            <button class="rb" aria-label="I'm not a robot" style="width:22px;height:22px;border:1px solid var(--k);background:var(--w);display:grid;place-items:center;flex:none"></button>
            <span class="rt" style="font:600 12px var(--ui)">I'm not a robot</span><span style="margin-left:auto;font:9px var(--mono);color:var(--mg);text-align:right">yyyCAPTCHA<br>privacy · terms</span></div>
        </div></div>`;
      let st = 0;
      const rb = $('.rb', wc), rt = $('.rt', wc);
      rb.onclick = () => {
        if (st === 3) return;
        rb.innerHTML = '<span style="width:12px;height:12px;border:2px solid var(--k);border-right-color:transparent;border-radius:50%;animation:spin .6s linear infinite"></span>';
        setTimeout(() => {
          if (st === 0) { rb.innerHTML = '✓'; rt.textContent = 'hmm… are you sure? (¬_¬ )'; st = 1; setTimeout(() => { rb.innerHTML = ''; st = 2; rt.textContent = 'please verify again, human.'; }, 1300); }
          else { rb.innerHTML = '✓'; rt.textContent = 'verified human ( ᵔ ᴗ ᵔ )'; st = 3; SND.tone(990, .08, 'triangle', .06, 1.4); }
        }, 700);
      };
      if (wc.clientWidth < 460) wc.firstElementChild.style.gridTemplateColumns = '1fr';
    }
  });
}

/* ---------- ARCHIVE ---------- */
function openArchive() {
  openWin('archive', {
    title: 'ARCHIVE', w: 780, h: 580,
    render(wc) {
      wc.innerHTML = `<div class="ch"><div><h2 class="ttl">Archive</h2></div></div>
        <div class="arch">${DATA.archive.map(([c, sz, src], i) => `<button class="${sz}" data-i="${i}">${src ? `<img src="${esc(src)}" alt="${esc(c)}" style="width:100%;height:100%;object-fit:cover;display:block">` : plate(i * 7 + 1)}${i % 4 === 1 ? '<span class="tape"></span>' : ''}<span class="cap">${String(i + 1).padStart(2, '0')} ${esc(c.toUpperCase())}</span></button>`).join('')}</div>`;
      $$('.arch button', wc).forEach(b => b.onclick = () => {
        const i = +b.dataset.i, [c, , src] = DATA.archive[i];
        openWin('arc' + i, { title: src ? c : 'scrap_' + String(i + 1).padStart(2, '0') + '.jpg', w: src ? 560 : 420, render(w2) { w2.innerHTML = src ? `<img src="${esc(src)}" alt="${esc(c)}" style="width:100%;height:auto;display:block">` : `<div style="aspect-ratio:4/3">${plate(i * 7 + 1)}</div>`; } });
      });
    }
  });
}

