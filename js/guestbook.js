/* =========================================================
   YyY — GUESTBOOK  (replaces clip.tmp)
   A little message left behind.

   ★ 저장소 연결: Supabase 프로젝트를 만들고 guestbook_setup.sql을 실행한 뒤,
     아래 url / anonKey 두 값만 채우면 방명록이 작동합니다.
     (anon key는 공개용 키라 사이트에 넣어도 안전합니다. service_role 키는 절대 넣지 마세요.)
   ========================================================= */
const GB_CONFIG = {
  url: '',        // 예: 'https://abcdefgh.supabase.co'
  anonKey: ''     // 예: 'eyJhbGciOi...'  (Project Settings → API → anon public)
};

const GB_MAX = 200;           // 메시지 최대 글자 수 (서버도 같은 값으로 검사)
const GB_NAME_MAX = 20;
const GB_COOLDOWN = 30;       // 같은 방문자의 연속 작성 간격(초) — 서버에서도 강제
const GB_KAO = ['( ᵕᴗᵕ )', '(¬‿¬)', '( ˙ᵕ˙ )', '(๑˃ᴗ˂)ﻭ', '( ꩜ ᯅ ꩜;)', '(¦3[▓▓])', '(@_@)', '⊂(・﹏・⊂)', '( ᵔ ᴗ ᵔ )', '(ᴗ˳ᴗ)', '( ˘ ᵕ ˘ )',
  '(・o・)', '( ˙꒳˙ )', '(>ᴗ<)', '(・_・;)', '٩( ᐛ )و', '( ᵘ ᵕ ᵘ ⁎)', 'ʕ •ᴥ• ʔ', '(｡•́︿•̀｡)', '(◕ᴗ◕✿)', '( ´ ▽ ` )', '(っ˘ڡ˘ς)', '( •̀ ω •́ )✧', '(˶ᵔ ᵕ ᵔ˶)'];

const GB = {
  ready: () => !!(GB_CONFIG.url && GB_CONFIG.anonKey),
  token() {   // random per-browser token: lets a writer see their own secret messages. Only its hash is stored on the server.
    let t = store.get('yyy.gb.token', '');
    if (!/^[0-9a-f]{64}$/.test(t)) {
      const a = new Uint8Array(32); (window.crypto || window.msCrypto).getRandomValues(a);
      t = [...a].map(b => b.toString(16).padStart(2, '0')).join(''); store.set('yyy.gb.token', t);
    }
    return t;
  },
  async rpc(fn, body) {
    const r = await fetch(`${GB_CONFIG.url.replace(/\/$/, '')}/rest/v1/rpc/${fn}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: GB_CONFIG.anonKey, Authorization: `Bearer ${GB_CONFIG.anonKey}` },
      body: JSON.stringify(body || {})
    });
    const data = await r.json().catch(() => null);
    if (!r.ok) { const e = new Error((data && (data.message || data.error)) || ('http_' + r.status)); e.code = data && data.message; throw e; }
    return data;
  },
  list: () => GB.rpc('gb_list', { p_limit: 100 }),
  mine: () => GB.rpc('gb_my_secrets', { p_token: GB.token() }),
  post: m => GB.rpc('gb_post', { p_name: m.name, p_kaomoji: m.kaomoji, p_body: m.body, p_secret: m.secret, p_token: GB.token() })
};
const GB_ERR = {
  too_fast: `조금만 쉬었다가 다시 남겨 주세요. (${GB_COOLDOWN}초)`,
  daily_limit: '오늘은 메시지를 충분히 남겼어요. 내일 또 와 주세요!',
  busy: '지금 메시지가 몰리고 있어요. 잠시 후 다시 시도해 주세요.',
  invalid_body: `메시지는 1~${GB_MAX}자로 적어 주세요.`,
  invalid_author: `이름은 1~${GB_NAME_MAX}자로 적어 주세요.`,
  invalid_token: '페이지를 새로고침한 뒤 다시 시도해 주세요.'
};
const gbErr = e => GB_ERR[e && e.code] || GB_ERR[e && e.message] || '저장소에 연결할 수 없어요. 잠시 후 다시 시도해 주세요.';
const LOCK = '<svg class="gb-lock" viewBox="0 0 12 14" aria-hidden="true"><rect x="1.5" y="6" width="9" height="7" rx="1"/><path d="M3.5 6V4.2a2.5 2.5 0 0 1 5 0V6" fill="none"/></svg>';

document.head.insertAdjacentHTML('beforeend', `<style>
.gb{display:grid;grid-template-columns:270px minmax(0,1fr);height:100%;min-height:0}
.gb-w{border-right:1px solid var(--k);padding:18px 18px 16px;display:flex;flex-direction:column;gap:12px;overflow:auto;background:var(--w)}
.gb-h{margin:0;font:700 10px var(--ui);letter-spacing:.14em}
.gb-t{margin:0 0 2px;font:400 32px/1 var(--serif)}
.gb-seg{display:grid;grid-template-columns:1fr 1fr;border:1px solid var(--k)}
.gb-seg button{height:30px;font:600 10.5px var(--ui);letter-spacing:.08em;display:flex;align-items:center;justify-content:center;gap:6px}
.gb-seg button+button{border-left:1px solid var(--k)}
.gb-seg button.on{background:var(--k);color:var(--w)}
.gb-seg button:focus-visible{outline:1px dashed var(--purple);outline-offset:-4px}
.gb-id{display:flex;align-items:center;gap:8px;min-height:38px}
.gb-name{flex:1;min-width:0;width:100%;height:38px;border:1px solid var(--k);padding:0 10px;font:400 14px var(--ui);background:var(--w);outline:0}
.gb-name:focus,.gb-body:focus{box-shadow:inset 0 0 0 1px var(--k)}
.gb-kao{flex:1;height:38px;border:1px dashed var(--k);display:flex;align-items:center;justify-content:center;font:17px var(--mono);background:var(--ow);white-space:nowrap;overflow:hidden}
.gb-re{width:38px;height:38px;border:1px solid var(--k);font:16px var(--ui);flex:none}
.gb-re:hover,.gb-seg button:not(.on):hover{background:var(--ow)}
.gb-body{height:130px;resize:none;border:1px solid var(--k);padding:10px;font:400 14px/21px var(--kr);letter-spacing:-.02em;background:
  repeating-linear-gradient(transparent 0 20px,#F2F2F2 20px 21px) 0 9px/100% 21px local,var(--w);outline:0}
.gb-cnt{align-self:flex-end;margin-top:-6px;font:600 10px var(--ui);letter-spacing:.06em;font-variant-numeric:tabular-nums}
.gb-cnt.full{color:var(--purple)}
.gb-lock{width:10px;height:12px;fill:currentColor;stroke:currentColor;stroke-width:1.4}
.gb-send{height:40px}
.gb-send:disabled{opacity:.35;cursor:not-allowed;background:var(--k);color:var(--w)}
.gb-note{margin:0;font:400 12px/18px var(--kr);letter-spacing:-.02em;min-height:18px}
.gb-a{position:relative;display:flex;flex-direction:column;min-height:0;background:var(--ow)}
.gb-ah{display:flex;justify-content:space-between;align-items:center;padding:14px 18px 10px;border-bottom:1px solid var(--k);background:var(--w)}
.gb-ah span{font:600 10px var(--ui);letter-spacing:.08em}
.gb-list{flex:1;overflow:auto;padding:16px;display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px;align-content:start}
.gb-card{position:relative;text-align:left;background:var(--w);border:1px solid var(--k);padding:12px 14px 14px;display:grid;gap:8px;align-content:start;min-height:120px;transition:transform .15s}
.gb-card:hover{transform:translateY(-2px)}
.gb-card:focus-visible{outline:2px solid var(--purple);outline-offset:2px}
.gb-card.new{animation:gbIn .5s cubic-bezier(.2,1.3,.4,1)}
@keyframes gbIn{from{opacity:0;transform:translateY(-10px) scale(.96)}}
.gb-who{display:flex;justify-content:space-between;align-items:baseline;gap:8px;border-bottom:1px solid var(--ow);padding-bottom:7px}
.gb-who b{font:600 12px var(--ui);letter-spacing:.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gb-who b.k{font:400 13px var(--mono);letter-spacing:0}
.gb-who time{font:500 9.5px var(--ui);letter-spacing:.06em;flex:none;font-variant-numeric:tabular-nums}
.gb-msg{margin:0;font:400 13px/20px var(--kr);letter-spacing:-.02em;white-space:pre-wrap;word-break:break-word;display:-webkit-box;-webkit-line-clamp:5;-webkit-box-orient:vertical;overflow:hidden}
.gb-card.secret{background:var(--ow);border-style:dashed}
.gb-sec{display:flex;align-items:center;gap:7px;font:400 18px var(--serif)}
.gb-own{font:700 8.5px var(--ui);letter-spacing:.12em;color:var(--purple);display:flex;align-items:center;gap:5px}
.gb-empty{grid-column:1/-1;align-self:center;text-align:center;padding:50px 10px;display:grid;gap:10px;justify-items:center}
.gb-empty div{font:24px var(--mono)}
.gb-empty p{margin:0;font:400 13px/20px var(--kr);letter-spacing:-.02em}
.gb-detail{position:absolute;inset:0;background:rgba(242,242,242,.94);display:grid;place-items:center;padding:24px;z-index:3}
.gb-detail[hidden]{display:none}
.gb-big{position:relative;width:min(440px,100%);max-height:100%;overflow:auto;background:var(--w);border:1px solid var(--k);padding:22px 24px 26px;display:grid;gap:14px;animation:gbIn .3s ease-out}
.gb-big .gb-msg{-webkit-line-clamp:unset;display:block;font-size:15px;line-height:24px}
.gb-big .gb-who b{font-size:14px}.gb-big .gb-who b.k{font-size:16px}
.gb-x{position:absolute;right:10px;top:10px;width:28px;height:28px;display:grid;place-items:center}
.gb-x svg{width:13px;height:13px;stroke:#000;stroke-width:1.4}
.gb-x:hover{background:var(--ow)}
.gb-saved{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%) rotate(-6deg);pointer-events:none;z-index:4;
  border:2px solid var(--purple);color:var(--purple);font:400 30px/1 var(--serif);padding:10px 18px 8px;background:var(--w);opacity:0}
.gb-saved.on{animation:gbStamp 1.6s ease-out forwards}
@keyframes gbStamp{0%{opacity:0;transform:translate(-50%,-50%) rotate(-6deg) scale(1.6)}14%{opacity:1;transform:translate(-50%,-50%) rotate(-6deg) scale(1)}75%{opacity:1}100%{opacity:0;transform:translate(-50%,-56%) rotate(-6deg) scale(1)}}
.gb-load{grid-column:1/-1;text-align:center;padding:50px 0;font:600 10px var(--ui);letter-spacing:.14em}
@media(max-width:640px){.gb{grid-template-columns:1fr;height:auto}.gb-w{border-right:0;border-bottom:1px solid var(--k)}.gb-a{min-height:360px}}
</style>`);

function openGuestbook() {
  openWin('guestbook', {
    title: 'GUESTBOOK', w: 820, h: 580, minW: 380, minH: 420,
    render(wc, api) {
      wc.style.overflow = 'hidden';
      let mode = store.get('yyy.gb.mode', 'name'), secret = false, kao = null, msgs = [], mineMap = {}, busy = false;
      wc.innerHTML = `<div class="gb">
        <aside class="gb-w">
          <div><p class="gb-h">GUESTBOOK</p><p class="gb-t">Leave a message</p></div>
          <div class="gb-seg" role="radiogroup" aria-label="이름 표시 방식"><button data-m="name" role="radio">NAME</button><button data-m="anon" role="radio">ANONYMOUS</button></div>
          <div class="gb-id">
            <input class="gb-name" maxlength="${GB_NAME_MAX}" autocomplete="nickname" aria-label="이름" placeholder="Your name">
            <div class="gb-kao" aria-live="polite" title="익명 카오모지"></div><button class="gb-re" title="다른 카오모지로 바꾸기" aria-label="다른 카오모지로 바꾸기">↻</button>
          </div>
          <textarea class="gb-body" maxlength="${GB_MAX}" aria-label="메시지" placeholder="Leave a little message…"></textarea>
          <span class="gb-cnt">0 / ${GB_MAX}</span>
          <div class="gb-seg" role="radiogroup" aria-label="공개 범위"><button data-v="public" role="radio">PUBLIC</button><button data-v="secret" role="radio">${LOCK}SECRET</button></div>
          <button class="btn inv gb-send">LEAVE A MESSAGE</button>
          <p class="gb-note kr" aria-live="polite"></p>
        </aside>
        <section class="gb-a">
          <div class="gb-ah"><p class="gb-h">MESSAGES</p><span class="gb-count"></span></div>
          <div class="gb-list"></div>
          <div class="gb-detail" hidden></div>
          <div class="gb-saved">Message saved!</div>
        </section></div>`;
      const q = s => $(s, wc);
      const nameI = q('.gb-name'), kaoD = q('.gb-kao'), reB = q('.gb-re'), bodyI = q('.gb-body'), cnt = q('.gb-cnt'), send = q('.gb-send'), note = q('.gb-note'), list = q('.gb-list'), det = q('.gb-detail');
      nameI.value = store.get('yyy.gb.name', '');
      const fmt = iso => { const d = new Date(iso), p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())}`; };
      const fmtFull = iso => { const d = new Date(iso), p = n => String(n).padStart(2, '0'); return `${fmt(iso)} ${p(d.getHours())}:${p(d.getMinutes())}`; };
      const pickKao = () => {      // random, avoiding kaomoji already shown in the archive and the current one
        const used = new Set(msgs.map(m => m.kaomoji).filter(Boolean)); if (kao) used.add(kao);
        const pool = GB_KAO.filter(k => !used.has(k)); const src = pool.length ? pool : GB_KAO.filter(k => k !== kao);
        kao = src[Math.floor(Math.random() * src.length)]; kaoD.textContent = kao;
      };
      const setMode = m => {
        mode = m; store.set('yyy.gb.mode', m);
        $$('[data-m]', wc).forEach(b => { b.classList.toggle('on', b.dataset.m === m); b.setAttribute('aria-checked', b.dataset.m === m); });
        nameI.style.display = m === 'name' ? '' : 'none'; kaoD.style.display = reB.style.display = m === 'anon' ? '' : 'none';
        if (m === 'anon' && !kao) pickKao();
        validate();
      };
      const setVis = v => {
        secret = v === 'secret';
        $$('[data-v]', wc).forEach(b => { b.classList.toggle('on', b.dataset.v === v); b.setAttribute('aria-checked', b.dataset.v === v); });
        if (!busy) note.textContent = secret ? '비밀 메시지는 나와 사이트 주인만 볼 수 있어요.' : (GB.ready() ? '' : note.textContent);
      };
      const validate = () => {
        const n = [...bodyI.value].length; cnt.textContent = `${n} / ${GB_MAX}`; cnt.classList.toggle('full', n >= GB_MAX);
        const okAuthor = mode === 'anon' ? !!kao : nameI.value.trim().length > 0;
        send.disabled = busy || !GB.ready() || !okAuthor || !bodyI.value.trim();
      };
      const card = (m, fresh) => {
        const own = m.is_secret && mineMap[m.id] != null, body = m.is_secret ? mineMap[m.id] : m.body;
        const who = m.name ? `<b>${esc(m.name)}</b>` : `<b class="k">${esc(m.kaomoji || '')}</b>`;
        const inner = m.is_secret && !own ? `<div class="gb-sec">${LOCK}A secret message</div>`
          : `${own ? `<span class="gb-own">${LOCK}ONLY YOU CAN SEE THIS</span>` : ''}<p class="gb-msg">${esc(body || '')}</p>`;
        return `<button class="gb-card${m.is_secret ? ' secret' : ''}${fresh ? ' new' : ''}" data-id="${esc(m.id)}"><div class="gb-who">${who}<time datetime="${esc(m.created_at)}">${fmt(m.created_at)}</time></div>${inner}</button>`;
      };
      const render = freshId => {
        q('.gb-count').textContent = msgs.length ? `${msgs.length}` : '';
        if (!msgs.length) { list.innerHTML = `<div class="gb-empty"><div>( ˙ᵕ˙ )</div><p>아직 남겨진 메시지가 없어요.<br>첫 번째 메시지를 남겨 주세요.</p></div>`; return; }
        list.innerHTML = msgs.map(m => card(m, m.id === freshId)).join('');
      };
      const openDetail = id => {
        const m = msgs.find(x => String(x.id) === String(id)); if (!m) return;
        const own = m.is_secret && mineMap[m.id] != null;
        const who = m.name ? `<b>${esc(m.name)}</b>` : `<b class="k">${esc(m.kaomoji || '')}</b>`;
        det.innerHTML = `<div class="gb-big" role="dialog" aria-label="메시지 자세히 보기"><button class="gb-x" aria-label="닫기"><svg viewBox="0 0 10 10"><path d="M1 1l8 8M9 1L1 9"/></svg></button>
          <div class="gb-who">${who}<time>${fmtFull(m.created_at)}</time></div>
          ${m.is_secret && !own ? `<div class="gb-sec">${LOCK}A secret message</div><p class="gb-msg kr" style="font-size:13px">작성자와 사이트 주인만 볼 수 있는 메시지예요.</p>`
            : `${own ? `<span class="gb-own">${LOCK}ONLY YOU CAN SEE THIS</span>` : ''}<p class="gb-msg">${esc(m.is_secret ? mineMap[m.id] : m.body)}</p>`}</div>`;
        det.hidden = false; $('.gb-x', det).focus();
        $('.gb-x', det).onclick = closeDetail;
        det.onclick = e => { if (e.target === det) closeDetail(); };
      };
      const closeDetail = () => { det.hidden = true; det.innerHTML = ''; };
      list.addEventListener('click', e => { const c = e.target.closest('.gb-card'); if (c) openDetail(c.dataset.id); });
      const load = async () => {
        if (!GB.ready()) {
          list.innerHTML = `<div class="gb-empty"><div>(ᴗ˳ᴗ)</div><p>방명록 저장소가 아직 연결되지 않았어요.<br>연결되면 여기에 메시지가 모여요.</p></div>`;
          note.textContent = '저장소 연결 전이라 아직 메시지를 남길 수 없어요.'; validate(); return;
        }
        list.innerHTML = '<div class="gb-load">LOADING…</div>';
        try {
          const [all, mine] = await Promise.all([GB.list(), GB.mine().catch(() => [])]);
          msgs = Array.isArray(all) ? all : []; mineMap = {}; (mine || []).forEach(r => { mineMap[r.id] = r.body; });
          render(); if (mode === 'anon') { const k = kao; if (msgs.some(m => m.kaomoji === k)) pickKao(); }
        } catch (e) {
          list.innerHTML = `<div class="gb-empty"><div>(・_・;)</div><p>메시지를 불러오지 못했어요.<br>잠시 후 다시 열어 주세요.</p></div>`;
        }
        validate();
      };
      const submit = async () => {
        if (send.disabled) return;
        const last = store.get('yyy.gb.last', 0), wait = Math.ceil(GB_COOLDOWN - (Date.now() - last) / 1000);
        if (wait > 0) { note.textContent = `조금만 쉬었다가 다시 남겨 주세요. (${wait}초)`; return; }
        const body = bodyI.value.trim().slice(0, GB_MAX), name = mode === 'name' ? nameI.value.trim().slice(0, GB_NAME_MAX) : null;
        busy = true; validate(); send.textContent = 'SAVING…'; note.textContent = '';
        try {
          const res = await GB.post({ name, kaomoji: mode === 'anon' ? kao : null, body, secret });
          const row = Array.isArray(res) ? res[0] : res;
          if (!row || row.id == null) throw new Error('bad_response');
          if (row.is_secret) mineMap[row.id] = row.body;
          msgs = [row, ...msgs.filter(m => m.id !== row.id)];
          if (name) store.set('yyy.gb.name', name);
          store.set('yyy.gb.last', Date.now());
          bodyI.value = ''; render(row.id); list.scrollTop = 0;
          const s = q('.gb-saved'); s.classList.remove('on'); void s.offsetWidth; s.classList.add('on');
          SND.tone(880, .08, 'triangle', .06, 1.5); setTimeout(() => SND.tone(1175, .1, 'triangle', .05), 90);
          if (mode === 'anon') pickKao();
          note.textContent = secret ? '비밀 메시지로 저장했어요. 이 브라우저에서만 내용이 보여요.' : '';
        } catch (e) { note.textContent = gbErr(e); SND.err(); }
        busy = false; send.textContent = 'LEAVE A MESSAGE'; validate();
      };
      $$('[data-m]', wc).forEach(b => b.onclick = () => { setMode(b.dataset.m); SND.click(); });
      $$('[data-v]', wc).forEach(b => b.onclick = () => { setVis(b.dataset.v); SND.click(); });
      reB.onclick = () => { pickKao(); SND.click(); kaoD.animate([{ transform: 'scale(.8)' }, { transform: 'scale(1)' }], { duration: 180 }); };
      nameI.addEventListener('input', validate);
      bodyI.addEventListener('input', validate);
      bodyI.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); submit(); } });
      send.onclick = submit;
      api.onKey(e => { if (e.key === 'Escape' && !det.hidden) { closeDetail(); return true; } return false; });
      setMode(mode); setVis('public'); load();
    }
  });
}
