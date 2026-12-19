/* =========================================================
   YyY — PLAY ROOM: arcade menu + TETRIS + RHYTHM + KAOMOJI MAKER
   ========================================================= */
document.head.insertAdjacentHTML('beforeend', `<style>
.arc{background:#000;color:#fff;font:12px/1.5 var(--px);height:100%;display:flex;flex-direction:column;image-rendering:pixelated}
.arc .top{display:flex;justify-content:space-between;align-items:center;padding:7px 12px;border-bottom:2px solid #fff;font-size:11px;letter-spacing:.06em;flex:none}
.arc .scrn{flex:1;position:relative;overflow:auto;min-height:0}
.pb{border:2px solid #fff;padding:5px 12px;font:11px var(--px);background:#000;color:#fff;min-height:30px}
.pb:hover,.pb.sel,.pb:focus-visible{background:#fff;color:#000;outline:0}
.pb:active{transform:translate(1px,1px)}
.menu{display:grid;place-items:center;height:100%;padding:24px;text-align:center}
.menu h3{font:700 34px/1 var(--px);margin:0 0 6px;letter-spacing:.04em;text-shadow:3px 3px 0 #3E33ED}
.blink{animation:blink 1s steps(2) infinite}@keyframes blink{50%{opacity:0}}
.gl{display:grid;gap:10px;margin-top:26px;width:min(380px,100%)}
.gl button{display:grid;grid-template-columns:34px 1fr auto;align-items:center;text-align:left;gap:10px;padding:10px 12px;border:2px solid #fff;font:12px var(--px)}
.gl button.sel{background:#fff;color:#000}
.gl button small{color:#F2F2F2;font-size:10px}.gl button.sel small{color:#000}
.tet{display:flex;gap:18px;justify-content:center;align-items:flex-start;align-content:center;min-height:100%;box-sizing:border-box;padding:16px;flex-wrap:wrap}
.tw{position:relative;border:2px solid #fff;line-height:0}
.tw canvas{display:block}
.ov{position:absolute;inset:0;background:#000;display:none;place-items:center;text-align:center;line-height:1.6;padding:10px}
.ov.on{display:grid}.ov b{font-size:20px;display:block;margin-bottom:6px}
.tside{display:grid;gap:8px;width:150px}
.pbx{border:2px solid #fff;padding:5px 8px;display:grid}.pbx small{font-size:9px;color:#F2F2F2;letter-spacing:.1em}.pbx b{font-size:16px;font-weight:700}
.keys{font-size:9.5px;color:#F2F2F2;line-height:1.7}
.rh{display:flex;gap:16px;justify-content:center;padding:14px;flex-wrap:wrap;align-items:flex-start}
.songs{padding:18px;display:grid;gap:10px;max-width:520px;margin:0 auto}
.songs .s{display:grid;grid-template-columns:1fr auto;gap:4px 12px;border:2px solid #fff;padding:10px 12px;text-align:left}
.songs .s.sel,.songs .s:hover{background:#fff;color:#000}
.songs input{background:#000;color:#fff;border:2px solid #fff;font:12px var(--px);padding:6px 8px;width:100%;min-height:32px}
.res{display:grid;gap:4px;text-align:left;font-size:12px;min-width:200px}.res .rk{font-size:46px;text-align:center;line-height:1.1;margin:6px 0}
.km{background:#F2F2F2;color:#000;height:100%;display:grid;grid-template-columns:minmax(0,1fr) 200px;font:13px var(--mono)}
.km .ed{display:flex;flex-direction:column;border-right:1px solid #000;min-height:0;overflow:auto}
.km .fn{display:flex;justify-content:space-between;padding:5px 10px;border-bottom:1px solid #000;background:#F2F2F2;font:600 10.5px var(--mono)}
.km .pv{min-height:120px;display:grid;place-items:center;font:clamp(28px,5vw,46px)/1.2 var(--mono);padding:14px;border-bottom:1px solid #000;background:#fff;word-break:break-all;text-align:center}
.km .in{display:flex;border-bottom:1px solid #000}.km .in span{padding:8px 10px;color:#000;border-right:1px solid #F2F2F2;background:#fff}
.km .in input{flex:1;border:0;font:16px var(--mono);padding:8px 10px;background:#fff;outline:0}
.km .tools{display:flex;gap:6px;flex-wrap:wrap;padding:8px 10px;border-bottom:1px solid #000}
.km .tools button,.km .sv button{border:1px solid #000;padding:3px 9px;font:600 11px var(--mono);background:#fff;min-height:26px}
.km .tools button:hover,.km .sv button:hover{background:#000;color:#fff}
.km .grp{padding:6px 10px 2px}.km .grp small{font:600 10px var(--mono);color:#000}
.km .chs{display:flex;flex-wrap:wrap;gap:3px;padding:3px 0 6px}
.km .chs button{min-width:28px;height:28px;border:1px solid #F2F2F2;background:#fff;font:14px var(--mono)}
.km .chs button:hover{border-color:#000}
.km .lst{overflow:auto;display:flex;flex-direction:column;min-height:0}
.km .lst h4{margin:0;padding:6px 10px;font:700 10.5px var(--mono);border-bottom:1px solid #000;background:#F2F2F2;position:sticky;top:0}
.km .pre{display:flex;flex-wrap:wrap;gap:4px;padding:8px}
.km .pre button{border:1px solid #F2F2F2;background:#fff;padding:3px 6px;font:12px var(--mono)}.km .pre button:hover{border-color:#000}
.km .sv{padding:7px 8px;border-bottom:1px solid #F2F2F2;display:grid;gap:4px}.km .sv div{font-size:15px;word-break:break-all}
.km .sv nav{display:flex;gap:4px}.km .sv button{padding:1px 6px;font-size:10px;min-height:22px}
.toast{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);background:#000;color:#fff;font:600 11px var(--mono);padding:5px 10px;pointer-events:none;animation:popup 1.4s forwards}
@media(max-width:560px){.km{grid-template-columns:1fr}.km .ed{border-right:0}}
</style>`);

const BEST = { get: k => store.get('yyy.best.' + k, 0), set: (k, v) => store.set('yyy.best.' + k, v) };

function openPlayRoom() {
  openWin('playroom', {
    title: 'PLAY ROOM', w: 700, h: 610, minW: 360, minH: 300,
    render(wc, api) {
      wc.innerHTML = `<div class="arc"><div class="top"><span class="tl">PLAY ROOM</span><span class="tr"></span></div><div class="scrn"></div></div>`;
      const scrn = $('.scrn', wc), tl = $('.tl', wc);
      let cur = null, sel = 0;
      const GAMES = [
        ['01', 'TETRIS', 'tetris', mountTetris],
        ['02', 'RHYTHM', 'rhythm', mountRhythm],
        ['03', 'KAOMOJI MAKER', null, mountKaomoji]
      ];
      const menu = () => {
        if (cur && cur.destroy) cur.destroy();
        tl.textContent = 'PLAY ROOM';
        scrn.innerHTML = `<div class="menu"><div><h3>PLAY ROOM</h3>
          <div class="gl">${GAMES.map((g, i) => `<button data-i="${i}" class="${i === sel ? 'sel' : ''}"><span>${g[0]}</span><span>${g[1]}</span><small>${g[2] ? 'BEST ' + BEST.get(g[2]) : 'SAVE ' + store.get('yyy.kao', []).length}</small></button>`).join('')}</div>
          <p style="margin:22px 0 0;font-size:10px;color:#F2F2F2">↑↓ SELECT · ENTER START · ESC BACK</p></div></div>`;
        $$('.gl button', scrn).forEach(b => { b.onclick = () => go(+b.dataset.i); b.onmouseenter = () => { sel = +b.dataset.i; mark(); }; });
        cur = { key(e) {
          if (e.code === 'ArrowDown') { sel = (sel + 1) % 3; mark(); SND.click(); return true; }
          if (e.code === 'ArrowUp') { sel = (sel + 2) % 3; mark(); SND.click(); return true; }
          if (e.code === 'Enter' || e.code === 'Space') { go(sel); return true; }
          return false;
        } };
      };
      const mark = () => $$('.gl button', scrn).forEach(b => b.classList.toggle('sel', +b.dataset.i === sel));
      const go = i => { if (cur && cur.destroy) cur.destroy(); const g = GAMES[i]; tl.textContent = 'PLAY ROOM / ' + g[1]; SND.tone(520, .08, 'square', .04, 2); cur = g[3](scrn, menu, api); };
      api.onKey(e => {
        if (!cur) return false;
        const typing = /INPUT|TEXTAREA/.test(document.activeElement && document.activeElement.tagName);
        if (e.code === 'Escape' && !typing && cur.esc !== false) { if (cur.onEsc && cur.onEsc()) return true; menu(); return true; }
        if (typing && !cur.allowTyping) return false;
        return cur.key ? cur.key(e) : false;
      });
      api.onClose(() => cur && cur.destroy && cur.destroy());
      menu();
    }
  });
}

/* ================= TETRIS ================= */
function mountTetris(root, back) {
  const C = 10, RW = 20, S = 18;
  root.innerHTML = `<div class="tet"><div class="tw"><canvas width="${C * S}" height="${RW * S}"></canvas><div class="ov on"></div></div>
    <div class="tside"><div class="pbx"><small>SCORE</small><b class="sc">0</b></div><div class="pbx"><small>LEVEL</small><b class="lv">1</b></div>
    <div class="pbx"><small>LINES</small><b class="ln">0</b></div><div class="pbx"><small>BEST</small><b class="bs">${BEST.get('tetris')}</b></div>
    <div class="pbx"><small>NEXT</small><canvas class="nx" width="${4 * S}" height="${3 * S}" style="margin-top:4px"></canvas></div>
    <div style="display:flex;gap:6px"><button class="pb rst">RESTART</button><button class="pb bk">BACK</button></div>
    <div class="keys">← → MOVE<br>↑ ROTATE<br>↓ SOFT DROP<br>SPACE HARD DROP<br>P PAUSE</div></div></div>`;
  const cv = $('canvas', root), g = cv.getContext('2d'), nx = $('.nx', root), ng = nx.getContext('2d'), ov = $('.ov', root);
  const SH = { I: [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]], J: [[1, 0, 0], [1, 1, 1], [0, 0, 0]], L: [[0, 0, 1], [1, 1, 1], [0, 0, 0]], O: [[1, 1], [1, 1]], S: [[0, 1, 1], [1, 1, 0], [0, 0, 0]], T: [[0, 1, 0], [1, 1, 1], [0, 0, 0]], Z: [[1, 1, 0], [0, 1, 1], [0, 0, 0]] };
  const COL = { I: '#FFFFFF', J: '#F2F2F2', L: '#FFFFFF', O: '#F2F2F2', S: '#FFFFFF', Z: '#F2F2F2', T: '#3E33ED' };
  const MARK = { J: 'sq', L: 'dot', S: 'dot', Z: 'sq' };   // shape marks keep pieces distinct inside a 4-colour palette
  const rot = m => m[0].map((_, i) => m.map(r => r[i]).reverse());
  let board, cur, nxt, bag = [], score = 0, lines = 0, level = 1, over = false, paused = false, started = false, acc = 0, last = 0, raf, flash = 0;
  const take = () => { if (!bag.length) { bag = 'IJLOSTZ'.split(''); for (let i = 6; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [bag[i], bag[j]] = [bag[j], bag[i]]; } } return bag.pop(); };
  const mk = t => ({ t, m: SH[t].map(r => r.slice()), x: t === 'O' ? 4 : 3, y: t === 'I' ? -1 : 0 });
  const fits = (m, x, y) => m.every((r, j) => r.every((v, i) => !v || (x + i >= 0 && x + i < C && y + j < RW && (y + j < 0 || !board[y + j][x + i]))));
  const hud = () => { $('.sc', root).textContent = score; $('.lv', root).textContent = level; $('.ln', root).textContent = lines; $('.bs', root).textContent = Math.max(score, BEST.get('tetris')); };
  const ovl = h => { ov.innerHTML = h; ov.classList.toggle('on', !!h); const b = $('button', ov); if (b) b.onclick = () => { reset(); }; };
  function reset() { board = Array.from({ length: RW }, () => Array(C).fill(0)); score = 0; lines = 0; level = 1; over = false; paused = false; bag = []; cur = mk(take()); nxt = mk(take()); acc = 0; started = true; hud(); ovl(''); SND.tone(660, .06, 'square', .04, 1.5); }
  function spawn() { cur = nxt; nxt = mk(take()); if (!fits(cur.m, cur.x, cur.y)) gameOver(); }
  function lock() {
    let top = false;
    cur.m.forEach((r, j) => r.forEach((v, i) => { if (v) { if (cur.y + j < 0) top = true; else board[cur.y + j][cur.x + i] = cur.t; } }));
    if (top) return gameOver();
    let n = 0;
    for (let y = RW - 1; y >= 0; y--) if (board[y].every(v => v)) { board.splice(y, 1); board.unshift(Array(C).fill(0)); n++; y++; }
    if (n) { score += [0, 100, 300, 500, 800][n] * level; lines += n; level = 1 + Math.floor(lines / 10); flash = 8; SND.tone(500 + n * 180, .12, 'square', .05, 1.6); }
    else SND.tone(220, .03, 'square', .03);
    spawn(); hud();
  }
  function gameOver() {
    over = true; SND.err();
    const best = BEST.get('tetris'), nb = score > best; if (nb) BEST.set('tetris', score); hud();
    ovl(`<div><b>GAME OVER</b>SCORE ${score}<br>${nb ? 'NEW BEST! ( ᵔ ᴗ ᵔ )' : 'BEST ' + best}<br><br><button class="pb">RESTART</button><br><br><span style="font-size:10px;color:#F2F2F2">ENTER TO RETRY</span></div>`);
  }
  const move = dx => { if (fits(cur.m, cur.x + dx, cur.y)) cur.x += dx; };
  const rotate = () => { const m = cur.t === 'O' ? cur.m : rot(cur.m); for (const k of [0, -1, 1, -2, 2]) if (fits(m, cur.x + k, cur.y)) { cur.m = m; cur.x += k; return; } if (fits(m, cur.x, cur.y - 1)) { cur.m = m; cur.y--; } };
  const down = soft => { if (fits(cur.m, cur.x, cur.y + 1)) { cur.y++; if (soft) score += 1; return true; } lock(); return false; };
  const hard = () => { let d = 0; while (fits(cur.m, cur.x, cur.y + 1)) { cur.y++; d++; } score += d * 2; lock(); };
  const speed = () => Math.max(60, 800 * Math.pow(.84, level - 1));
  const cell = (c, x, y, col, s = S, t) => {
    c.fillStyle = col; c.fillRect(x * s, y * s, s, s);
    c.strokeStyle = '#000'; c.lineWidth = 2; c.strokeRect(x * s + 1, y * s + 1, s - 2, s - 2);
    const mk = MARK[t]; c.fillStyle = '#000';
    if (mk === 'sq') c.fillRect(x * s + s / 2 - 3, y * s + s / 2 - 3, 6, 6);
    if (mk === 'dot') { c.beginPath(); c.arc(x * s + s / 2, y * s + s / 2, 2.5, 0, 7); c.fill(); }
  };
  function draw() {
    g.fillStyle = '#000'; g.fillRect(0, 0, cv.width, cv.height);
    g.fillStyle = '#F2F2F2'; for (let y = 0; y < RW; y++) for (let x = 0; x < C; x++) g.fillRect(x * S + S / 2, y * S + S / 2, 1, 1);
    if (board) board.forEach((r, y) => r.forEach((v, x) => v && cell(g, x, y, COL[v], S, v)));
    if (cur && started && !over) {
      let gy = cur.y; while (fits(cur.m, cur.x, gy + 1)) gy++;
      g.strokeStyle = '#F2F2F2'; g.lineWidth = 1;
      cur.m.forEach((r, j) => r.forEach((v, i) => { if (v && gy + j >= 0) g.strokeRect((cur.x + i) * S + .5, (gy + j) * S + .5, S - 1, S - 1); }));
      cur.m.forEach((r, j) => r.forEach((v, i) => { if (v && cur.y + j >= 0) cell(g, cur.x + i, cur.y + j, COL[cur.t], S, cur.t); }));
    }
    if (flash > 0) { g.fillStyle = `rgba(255,255,255,${flash / 20})`; g.fillRect(0, 0, cv.width, cv.height); flash--; }
    ng.fillStyle = '#000'; ng.fillRect(0, 0, nx.width, nx.height);
    if (nxt) { const m = nxt.m, w = m[0].length, ox = (4 - w) / 2, oy = nxt.t === 'I' ? -.5 : .5; m.forEach((r, j) => r.forEach((v, i) => v && cell(ng, i + ox, j + oy, COL[nxt.t], S, nxt.t))); }
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(100, ts - (last || ts)); last = ts;
    if (started && !over && !paused) {
      if (WM.active !== 'playroom') { paused = true; ovl('<div><b>PAUSED</b>P / ENTER TO RESUME</div>'); }
      acc += dt; if (acc >= speed()) { acc = 0; down(false); hud(); }
    }
    draw();
  }
  ovl('<div><b>TETRIS</b><br><button class="pb">START</button><br><br><span class="blink" style="font-size:10px">PRESS ENTER</span></div>');
  $('.rst', root).onclick = () => reset();
  $('.bk', root).onclick = () => back();
  raf = requestAnimationFrame(loop);
  return {
    destroy() { cancelAnimationFrame(raf); },
    key(e) {
      const k = e.code;
      if (!started || over) { if (k === 'Enter' || k === 'Space') { reset(); return true; } return ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(k); }
      if (k === 'KeyP' || (paused && k === 'Enter')) { paused = !paused; ovl(paused ? '<div><b>PAUSED</b>P / ENTER TO RESUME</div>' : ''); return true; }
      if (paused) return ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(k);
      if (k === 'ArrowLeft') { move(-1); return true; }
      if (k === 'ArrowRight') { move(1); return true; }
      if (k === 'ArrowDown') { down(true); acc = 0; hud(); return true; }
      if (k === 'ArrowUp') { rotate(); SND.click(); return true; }
      if (k === 'Space') { hard(); return true; }
      return false;
    }
  };
}

/* ================= RHYTHM =================
   채보(chart) 구조 — 새 곡 추가 방법
   · 한 마디 = 8칸(8분음표). 칸마다 '-'(쉼) 또는 레인 글자 D F J K 조합 (예: 'DK' = 동시 치기)
   · RHYTHM_SONGS에 { id, title, artist, bpm, intro(마디), measures:[...] } 를 추가하면 선택 목록에 나타납니다.
   · type:'synth' 곡은 채보에 맞춰 브라우저에서 반주를 합성합니다. YouTube 곡은 재생 시간(getCurrentTime)에 맞춰 채보가 흐릅니다.
   ※ 오디오를 자동 분석해 채보를 만드는 기능은 없습니다. 모든 채보는 수동으로 작성된 패턴입니다. */
const RHYTHM_SONGS = [
  { id: 'demo', title: 'YyY Demo Beat', artist: 'built-in synth · 120 BPM', type: 'synth', bpm: 120, intro: 2, outro: 2,
    measures: [
      'D - - - J - - -', 'D - - - J - - -', 'D - F - J - K -', 'D - F - J - K -',
      'D F J K D F J K', 'K J F D K J F D', 'D - DK - J - FJ -', 'D - F - J - K K',
      'DJ - - F - - K -', 'D F - J - K - -', 'F - F - J - J -', 'D K D K F J F J',
      'D - - D - - J -', 'K - - K - - F -', 'D F J K J F D -', 'DK - - - FJ - - -'
    ] },
  { id: 'calm', title: 'Room Tone (slow)', artist: 'built-in synth · 92 BPM', type: 'synth', bpm: 92, intro: 1, outro: 2,
    measures: ['D - - - F - - -', 'J - - - K - - -', 'D - F - J - - -', 'K - J - F - - -', 'D - - F - - J -', 'K - - J - - F -', 'DK - - - - - - -', 'FJ - - - - - - -',
      'D - J - F - K -', 'K - F - J - D -', 'D F - - J K - -', 'DK - - - FJ - - -'] }
];
const LANES = 'DFJK';
function chartFrom(song) {
  const e8 = 60 / song.bpm / 2, notes = [];
  song.measures.forEach((m, mi) => m.trim().split(/\s+/).forEach((tok, s) => {
    if (tok === '-') return;
    for (const ch of tok) { const l = LANES.indexOf(ch.toUpperCase()); if (l >= 0) notes.push({ t: ((song.intro || 0) * 8 + mi * 8 + s) * e8 + (song.offset || 0), lane: l, done: false }); }
  }));
  return notes.sort((a, b) => a.t - b.t);
}

function mountRhythm(root, back) {
  let state = 'select', sel = 0, src = null, notes = [], raf = 0, stats, pressed = [0, 0, 0, 0], judge = { t: '', at: 0 }, song = null, endAt = 0;
  const yt = { url: store.get('yyy.rh.yturl', ''), bpm: store.get('yyy.rh.ytbpm', 120), off: store.get('yyy.rh.ytoff', 0) };
  const list = () => [...RHYTHM_SONGS, { id: 'yt', title: 'YouTube URL', artist: '직접 입력 · 기본 패턴', type: 'youtube' }];
  function select() {
    state = 'select'; stop();
    const L = list();
    root.innerHTML = `<div class="songs"><div style="font-size:16px;margin-bottom:4px">SONG SELECT</div>
      ${L.map((s, i) => `<button class="s ${i === sel ? 'sel' : ''}" data-i="${i}"><span>${esc(s.title)}</span><span>BEST ${BEST.get('rh.' + s.id)}</span><small style="grid-column:1/-1;color:inherit;opacity:.6">${esc(s.artist)}</small></button>`).join('')}
      <div class="ytf" style="display:${L[sel].id === 'yt' ? 'grid' : 'none'};gap:6px;border:2px dashed #F2F2F2;padding:10px">
        <label style="font-size:10px;color:#F2F2F2">YOUTUBE URL<input class="u" value="${esc(yt.url)}" placeholder="https://youtu.be/..."></label>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><label style="font-size:10px;color:#F2F2F2">BPM<input class="b" type="number" min="60" max="220" value="${yt.bpm}"></label><label style="font-size:10px;color:#F2F2F2">OFFSET (SEC)<input class="o" type="number" step="0.05" value="${yt.off}"></label></div>
        <p style="margin:0;font-size:9.5px;color:#F2F2F2;line-height:1.6" class="kr">곡을 분석하지 않고, 입력한 BPM에 맞춰 기본 패턴이 흐릅니다. 첫 박이 어긋나면 OFFSET으로 맞춰 주세요.</p></div>
      <div style="display:flex;gap:8px;justify-content:space-between;margin-top:6px"><button class="pb bk">BACK</button><button class="pb go">START ▶</button></div>
      <p style="margin:6px 0 0;font-size:10px;color:#F2F2F2">↑↓ SELECT · ENTER START · KEYS D F J K</p></div>`;
    $$('.s', root).forEach(b => b.onclick = () => { sel = +b.dataset.i; select(); });
    $('.bk', root).onclick = back; $('.go', root).onclick = start;
  }
  function stop() { cancelAnimationFrame(raf); if (src) { src.destroy(); src = null; } }
  async function start() {
    const L = list(); song = L[sel];
    stats = { score: 0, combo: 0, max: 0, P: 0, G: 0, D: 0, M: 0 };
    root.innerHTML = `<div class="rh"><div class="tw"><canvas width="320" height="440"></canvas><div class="ov on"><div><b>LOADING</b><span class="lm">preparing track…</span></div></div></div>
      <div class="tside"><div class="pbx"><small>SONG</small><b style="font-size:11px;line-height:1.4">${esc(song.title)}</b></div><div class="pbx"><small>SCORE</small><b class="sc">0</b></div><div class="pbx"><small>COMBO</small><b class="cb">0</b></div>
      <div class="pbx"><small>BEST</small><b>${BEST.get('rh.' + song.id)}</b></div><div class="ytbox"></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap"><button class="pb pa">PAUSE</button><button class="pb rr">RESTART</button><button class="pb sl">SONGS</button></div>
      <div class="keys">D F J K — HIT<br>P / ESC — PAUSE<br>PERFECT ±50ms · GREAT ±100ms · GOOD ±150ms</div></div></div>`;
    $('.pa', root).onclick = togglePause; $('.rr', root).onclick = () => { stop(); start(); }; $('.sl', root).onclick = select;
    state = 'loading';
    try {
      if (song.type === 'synth') {
        notes = chartFrom(song);
        const url = await renderSong({ bpm: song.bpm, bars: (song.intro || 0) + song.measures.length + (song.outro || 0), measures: song.measures, intro: song.intro || 0, mood: song.id === 'calm' ? 'calm' : 'beat' });
        src = audioSource(url);
      } else {
                yt.url = (root.dataset.u || yt.url);
        const id = ytId(yt.url);
        if (!id) throw new Error('올바른 YouTube URL을 입력해 주세요.');
        src = await ytSource(id, $('.ytbox', root));
        const dur = src.duration() || 180, bpm = +yt.bpm || 120, bars = Math.floor(dur / (240 / bpm)) - 1;
        const base = RHYTHM_SONGS[0].measures.slice(2);
        notes = chartFrom({ bpm, intro: 1, offset: +yt.off || 0, measures: Array.from({ length: Math.max(1, bars) }, (_, i) => base[i % base.length]) });
      }
    } catch (err) {
      $('.ov', root).innerHTML = `<div><b>(・_・;)</b><span class="kr" style="font-size:11px">${esc(err.message || '트랙을 불러오지 못했어요.')}</span><br><br><button class="pb">SONGS</button></div>`;
      $('.ov button', root).onclick = select; state = 'error'; return;
    }
    endAt = (notes.length ? notes[notes.length - 1].t : 0) + 2;
    state = 'ready';
    $('.ov', root).innerHTML = `<div><b>READY?</b>${notes.length} NOTES<br><br><button class="pb">START</button><br><br><span class="blink" style="font-size:10px">PRESS ENTER</span></div>`;
    $('.ov button', root).onclick = go;
    draw();
  }
  function go() { if (state !== 'ready') return; state = 'play'; $('.ov', root).classList.remove('on'); src.play(); raf = requestAnimationFrame(loop); }
  function togglePause() {
    if (state === 'play') { state = 'paused'; src.pause(); cancelAnimationFrame(raf); const o = $('.ov', root); o.innerHTML = '<div><b>PAUSED</b>P / ENTER TO RESUME</div>'; o.classList.add('on'); return true; }
    if (state === 'paused') { state = 'play'; $('.ov', root).classList.remove('on'); src.play(); raf = requestAnimationFrame(loop); return true; }
    return false;
  }
  const W = 320, H = 440, JY = 380, SPD = 380, LW = 80;
  function draw() {
    const cv = $('canvas', root); if (!cv) return; const g = cv.getContext('2d'), now = src ? src.time() : 0;
    g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    for (let l = 0; l < 4; l++) {
      if (pressed[l] > 0) { g.fillStyle = '#3E33ED'; g.fillRect(l * LW, 0, 2, JY); g.fillRect(l * LW + LW - 2, 0, 2, JY); }
      g.fillStyle = '#F2F2F2'; if (l) for (let yy = 0; yy < H; yy += 6) g.fillRect(l * LW, yy, 1, 2);
    }
    g.fillStyle = '#fff'; g.fillRect(0, JY, W, 3);
    for (let l = 0; l < 4; l++) {
      if (pressed[l] > 0) { g.fillStyle = '#3E33ED'; g.fillRect(l * LW + 8, JY + 12, LW - 16, 36); }
      g.strokeStyle = pressed[l] > 0 ? '#fff' : '#F2F2F2'; g.lineWidth = 2; g.strokeRect(l * LW + 8, JY + 12, LW - 16, 36);
      g.fillStyle = '#fff'; g.font = '600 14px SUITE'; g.textAlign = 'center'; g.fillText(LANES[l], l * LW + LW / 2, JY + 35);
    }
    for (const n of notes) {
      if (n.done) continue; const y = JY - (n.t - now) * SPD; if (y < -20) break; if (y > H) continue;
      g.fillStyle = '#fff'; g.fillRect(n.lane * LW + 6, y - 7, LW - 12, 14);
      g.fillStyle = '#F2F2F2'; g.fillRect(n.lane * LW + 6, y + 3, LW - 12, 4);
      g.fillStyle = '#000'; g.fillRect(n.lane * LW + 6, y - 1, LW - 12, 2);
    }
    const age = performance.now() - judge.at;
    if (judge.t && age < 500) { g.globalAlpha = 1 - age / 500; g.fillStyle = '#fff'; g.font = '800 22px SUITE'; g.textAlign = 'center'; g.fillText(judge.t, W / 2, 190 - age / 40); if (stats.combo > 1) { g.font = '12px Galmuri11, monospace'; g.fillText(stats.combo + ' COMBO', W / 2, 214 - age / 40); } g.globalAlpha = 1; }
    const p = Math.min(1, now / endAt); g.fillStyle = '#3E33ED'; g.fillRect(0, 0, W * p, 3);
    pressed = pressed.map(v => Math.max(0, v - 1));
  }
  function setJ(t) { judge = { t, at: performance.now() }; $('.sc', root).textContent = stats.score; $('.cb', root).textContent = stats.combo; }
  function loop() {
    raf = requestAnimationFrame(loop);
    const now = src.time();
    if (WM.active !== 'playroom') { togglePause(); return; }
    for (const n of notes) { if (n.done) continue; if (n.t > now - .15) break; n.done = true; stats.M++; stats.combo = 0; setJ('MISS'); }
    draw();
    if (now > endAt || src.ended()) results();
  }
  function hit(l) {
    if (state !== 'play') return; pressed[l] = 8;
    const now = src.time(); let best = null;
    for (const n of notes) { if (n.done || n.lane !== l) continue; if (n.t > now + .15) break; if (Math.abs(n.t - now) <= .15) { best = n; break; } }
    if (!best) return;
    best.done = true; const d = Math.abs(best.t - now);
    const [name, pts, key] = d <= .05 ? ['PERFECT', 1000, 'P'] : d <= .1 ? ['GREAT', 700, 'G'] : ['GOOD', 300, 'D'];
    stats[key]++; stats.combo++; stats.max = Math.max(stats.max, stats.combo);
    stats.score += Math.round(pts * (1 + Math.min(stats.combo, 100) / 200)); setJ(name);
  }
  function results() {
    cancelAnimationFrame(raf); state = 'result'; if (src) src.pause();
    const N = notes.length || 1, acc = (stats.P * 100 + stats.G * 70 + stats.D * 30) / N;
    const rk = acc >= 95 ? 'S' : acc >= 85 ? 'A' : acc >= 70 ? 'B' : acc >= 50 ? 'C' : 'D';
    const best = BEST.get('rh.' + song.id), nb = stats.score > best; if (nb) BEST.set('rh.' + song.id, stats.score);
    const o = $('.ov', root);
    o.innerHTML = `<div class="res"><div style="text-align:center">RESULT</div><div class="rk">${rk}</div>
      <div>SCORE <span style="float:right">${stats.score}</span></div><div>ACCURACY <span style="float:right">${acc.toFixed(1)}%</span></div><div>MAX COMBO <span style="float:right">${stats.max}</span></div>
      <div style="color:#F2F2F2">PERFECT ${stats.P} · GREAT ${stats.G}<br>GOOD ${stats.D} · MISS ${stats.M}</div>
      <div style="text-align:center;margin-top:6px">${nb ? 'NEW BEST! (@ᴗ@)' : 'BEST ' + best}</div>
      <div style="display:flex;gap:6px;justify-content:center;margin-top:8px"><button class="pb r1">RETRY</button><button class="pb r2">SONGS</button></div></div>`;
    o.classList.add('on'); $('.r1', o).onclick = () => { stop(); start(); }; $('.r2', o).onclick = select;
    SND.tone(880, .1, 'triangle', .06, 1.5);
  }
  root.addEventListener('input', e => {
    if (e.target.classList.contains('u')) { yt.url = e.target.value.trim(); root.dataset.u = yt.url; store.set('yyy.rh.yturl', yt.url); }
    if (e.target.classList.contains('b')) { yt.bpm = +e.target.value; store.set('yyy.rh.ytbpm', yt.bpm); }
    if (e.target.classList.contains('o')) { yt.off = +e.target.value; store.set('yyy.rh.ytoff', yt.off); }
  });
  select();
  return {
    allowTyping: false,
    destroy: stop,
    onEsc() { if (state === 'play') { togglePause(); return true; } if (state !== 'select') { select(); return true; } return false; },
    key(e) {
      const k = e.code;
      if (state === 'select') {
        const n = list().length;
        if (k === 'ArrowDown') { sel = (sel + 1) % n; select(); return true; }
        if (k === 'ArrowUp') { sel = (sel + n - 1) % n; select(); return true; }
        if (k === 'Enter') { start(); return true; }
        return false;
      }
      if (state === 'ready' && (k === 'Enter' || k === 'Space')) { go(); return true; }
      if (k === 'KeyP' || (state === 'paused' && k === 'Enter')) return togglePause() || true;
      if (state === 'result' && k === 'Enter') { stop(); start(); return true; }
      const l = { KeyD: 0, KeyF: 1, KeyJ: 2, KeyK: 3 }[k];
      if (l != null) { if (!e.repeat) hit(l); return true; }
      return k === 'Space';
    }
  };
}

/* ================= KAOMOJI MAKER ================= */
function mountKaomoji(root, back) {
  const PRESETS = ['( ᵘ ᵕ ᵘ ⁎)', '(ᴗ˳ᴗ)', '(¬_¬ )', '(¦3[▓▓])', '⊂(・﹏・⊂)', '(@_@)', '(@ᴗ@)', '( ᵔ ᴗ ᵔ )', '( ˘ ᵕ ˘ )', '٩( ᐛ )و', '(・o・)', '( ˙꒳˙ )', '(>ᴗ<)', 'ʕ •ᴥ• ʔ', '(╯°□°)╯', '(｡•́︿•̀｡)'];
  const PAL = [
    ['윤곽 / 볼', ['(', ')', '（', '）', 'ʕ', 'ʔ', '꒰', '꒱', '[', ']', '{', '}', '|', '¦', '｡', '⁎']],
    ['눈', ['ᵔ', '•', '・', '˘', '¬', '@', 'ᴗ', '>', '<', '^', '˙', '°', '◕', '⊙', 'ಠ', '╥', 'T', 'ᵘ', '⌒', '-', '=', 'x', '•́', '•̀', '◉', '´', '`']],
    ['입', ['ᴗ', '_', '﹏', '꒳', 'o', 'ω', '▽', '‿', '⌓', 'ε', '3', 'ᵕ', '◡', '～', 'ᴥ', '□', 'ᐛ', '︿', 'Д', '△']],
    ['팔 / 장식', ['⊂', '⊃', '୧', '୨', '٩', 'و', '╯', '╰', 'ノ', 'ヽ', '✧', '˳', '♪', '♡', '☆', '▓', '✿', '⁂', '…', '!', '?', ' ']]
  ];
  let saved = store.get('yyy.kao', []), editing = null;
  root.innerHTML = `<div class="km"><div class="ed">
      <div class="fn"><span></span><span class="st">NEW</span></div>
      <div class="pv">( ᵔ ᴗ ᵔ )</div>
      <div class="in"><span>01</span><input class="ip" value="( ᵔ ᴗ ᵔ )" aria-label="kaomoji text" spellcheck="false" autocomplete="off"></div>
      <div class="tools"><button class="sv1">SAVE</button><button class="cp">COPY</button><button class="bs">⌫</button><button class="cl">CLEAR</button><button class="rn">RANDOM</button><button class="bk" style="margin-left:auto">← ROOM</button></div>
      ${PAL.map(([n, cs]) => `<div class="grp"><small>${n}</small><div class="chs">${cs.map(c => `<button data-c="${esc(c)}" title="${esc(c)}">${c === ' ' ? '␣' : esc(c)}</button>`).join('')}</div></div>`).join('')}
    </div><div class="lst"><h4>PRESETS</h4><div class="pre">${PRESETS.map(p => `<button data-p="${esc(p)}">${esc(p)}</button>`).join('')}</div><h4>SAVED <span class="cnt"></span></h4><div class="svl"></div></div></div>`;
  const ip = $('.ip', root), pv = $('.pv', root), st = $('.st', root);
  const sync = () => { pv.textContent = ip.value || ' '; };
  const toast = t => { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; root.appendChild(d); setTimeout(() => d.remove(), 1400); };
  const insert = c => { const a = ip.selectionStart ?? ip.value.length, b = ip.selectionEnd ?? ip.value.length; ip.value = ip.value.slice(0, a) + c + ip.value.slice(b); ip.focus(); ip.setSelectionRange(a + c.length, a + c.length); sync(); SND.click(); };
  const copy = async t => {
    try { await navigator.clipboard.writeText(t); toast('COPIED ' + t); }
    catch (e) { const ta = document.createElement('textarea'); ta.value = t; ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (er) {} ta.remove(); toast(ok ? 'COPIED ' + t : '복사가 막혀 있어요 — 직접 선택해 주세요'); }
  };
  const renderSaved = () => {
    $('.cnt', root).textContent = '(' + saved.length + ')';
    $('.svl', root).innerHTML = saved.length ? saved.map((s, i) => `<div class="sv"><div>${esc(s.t)}</div><nav><button data-a="e" data-i="${i}">EDIT</button><button data-a="c" data-i="${i}">COPY</button><button data-a="d" data-i="${i}">DEL</button></nav></div>`).join('')
      : '<p style="padding:10px;margin:0;color:#000;font-size:11px" class="kr">아직 저장한 카오모지가 없어요.<br>만들고 SAVE를 눌러 보세요.</p>';
  };
  ip.addEventListener('input', sync);
  ip.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); save(); } });
  $$('.chs button', root).forEach(b => b.onclick = () => insert(b.dataset.c));
  $$('.pre button', root).forEach(b => b.onclick = () => { ip.value = b.dataset.p; editing = null; st.textContent = 'NEW'; sync(); ip.focus(); });
  const save = () => {
    const t = ip.value.trim(); if (!t) return toast('비어 있어요 (・_・;)');
    if (editing != null && saved[editing]) { saved[editing].t = t; toast('UPDATED'); }
    else { saved.unshift({ t, at: Date.now() }); toast('SAVED ( ᵔ ᴗ ᵔ )'); }
    editing = null; st.textContent = 'NEW'; store.set('yyy.kao', saved); renderSaved(); SND.tone(880, .06, 'triangle', .05, 1.4);
  };
  $('.sv1', root).onclick = save;
  $('.cp', root).onclick = () => copy(ip.value);
  $('.bs', root).onclick = () => { ip.value = [...ip.value].slice(0, -1).join(''); sync(); ip.focus(); };
  $('.cl', root).onclick = () => { ip.value = ''; editing = null; st.textContent = 'NEW'; sync(); ip.focus(); };
  $('.rn', root).onclick = () => {
    const [o, c] = pick([['(', ')'], ['ʕ', 'ʔ'], ['꒰', '꒱'], ['(', ' )']]), e = pick(PAL[1][1]), m = pick(PAL[2][1]), arm = pick(['', '', '٩', '⊂', 'ヽ']);
    ip.value = `${arm}${o} ${e} ${m} ${e} ${c}${arm === '٩' ? 'و' : arm === '⊂' ? '⊃' : arm === 'ヽ' ? 'ノ' : ''}`; sync(); SND.click();
  };
  $('.bk', root).onclick = back;
  $('.svl', root).onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i;
    if (b.dataset.a === 'e') { ip.value = saved[i].t; editing = i; st.textContent = 'EDITING #' + (i + 1); sync(); ip.focus(); }
    if (b.dataset.a === 'c') copy(saved[i].t);
    if (b.dataset.a === 'd') { saved.splice(i, 1); if (editing === i) { editing = null; st.textContent = 'NEW'; } store.set('yyy.kao', saved); renderSaved(); }
  };
  renderSaved(); sync();
  return { allowTyping: false, key: () => false, destroy() {} };
}
