/* =========================================================
   YyY — audio helpers (synth renderer, YouTube) + MUSIC ROOM
   ========================================================= */

/* ---------- Synth renderer: chart-aware backing track → WAV blob URL ---------- */
const songCache = new Map();
function wavBlob(buf) {
  const d = buf.getChannelData(0), n = d.length, ab = new ArrayBuffer(44 + n * 2), v = new DataView(ab);
  const W = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  W(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); W(8, 'WAVE'); W(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, buf.sampleRate, true); v.setUint32(28, buf.sampleRate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); W(36, 'data'); v.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) { const s = Math.max(-1, Math.min(1, d[i])); v.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true); }
  return new Blob([ab], { type: 'audio/wav' });
}
function renderSong(o) {
  const key = JSON.stringify(o);
  if (songCache.has(key)) return songCache.get(key);
  const p = (async () => {
    const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!OC) throw new Error('이 브라우저는 오디오 합성을 지원하지 않아요.');
    const sr = 22050, e8 = 60 / o.bpm / 2, dur = o.bars * 8 * e8 + 1.5;
    const c = new OC(1, Math.ceil(sr * dur), sr);
    const out = c.createGain(); out.gain.value = .62;
    const comp = c.createDynamicsCompressor(); out.connect(comp); comp.connect(c.destination);
    const nb = c.createBuffer(1, sr, sr), nd = nb.getChannelData(0); let sd = 1234567;
    for (let i = 0; i < sr; i++) { sd = (sd * 16807) % 2147483647; nd[i] = sd / 1073741823.5 - 1; }
    const noise = (t, len, type, f, vol) => { const n = c.createBufferSource(); n.buffer = nb; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; const g = c.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len); n.connect(fl); fl.connect(g); g.connect(out); n.start(t); n.stop(t + len + .02); };
    const osc = (t, len, type, f, vol, att = .005, f2) => { const x = c.createOscillator(); x.type = type; x.frequency.setValueAtTime(f, t); if (f2) x.frequency.exponentialRampToValueAtTime(f2, t + len * .6); const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(.001, t + len); x.connect(g); g.connect(out); x.start(t); x.stop(t + len + .02); };
    const mf = m => 440 * Math.pow(2, (m - 69) / 12);
    const CH = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]];
    for (let b = 0; b < o.bars; b++) {
      const ch = CH[b % 4], body = b >= (o.intro || 0) && b < o.bars - 1;
      for (let s = 0; s < 8; s++) {
        const t = (b * 8 + s) * e8;
        if (o.mood === 'calm') {
          if (s === 0) ch.forEach(m => osc(t, e8 * 8, 'sine', mf(m), .045, .35));
          if (s % 2 === 0) noise(t, .03, 'highpass', 8000, .035);
          if (s === 0 || s === 4) osc(t, .3, 'sine', 120, .45, .003, 48);
          if (body && (s === 2 || s === 6)) noise(t, .09, 'bandpass', 2400, .16);
          if (s === 0 || s === 5) osc(t, e8 * 3, 'triangle', mf(ch[0] - 24), .2);
        } else {
          if (s === 0 || s === 4 || (s === 7 && b % 2)) osc(t, .28, 'sine', 155, .95, .002, 42);
          if (body && (s === 2 || s === 6)) { noise(t, .14, 'bandpass', 1900, .5); osc(t, .08, 'triangle', 190, .22); }
          noise(t, s % 2 ? .03 : .05, 'highpass', 7000, s % 2 ? .05 : .09);
          if (b >= (o.intro || 0) && s % 2 === 0) osc(t, e8 * 1.7, 'triangle', mf(ch[s === 4 ? 2 : 0] - 24), .26);
        }
        const mi = b - (o.intro || 0);
        if (o.measures && mi >= 0 && mi < o.measures.length) {
          const tok = o.measures[mi].trim().split(/\s+/)[s];
          if (tok && tok !== '-') for (const L of tok) { const l = 'DFJK'.indexOf(L); if (l >= 0) { const m = [ch[0], ch[1], ch[2], ch[0] + 12][l] + 12; osc(t, e8 * 1.7, 'triangle', mf(m), .17); osc(t, e8 * 1.1, 'square', mf(m), .028); } }
        }
      }
    }
    const buf = await c.startRendering();
    return URL.createObjectURL(wavBlob(buf));
  })();
  songCache.set(key, p);
  p.catch(() => songCache.delete(key));
  return p;
}
function audioSource(url) {
  const a = new Audio(url); a.preload = 'auto'; let lr = -1, lp = 0;
  return {
    play() { const pr = a.play(); if (pr) pr.catch(() => {}); }, pause() { a.pause(); },
    time() { const r = a.currentTime, n = performance.now(); if (r !== lr) { lr = r; lp = n; } return a.paused ? r : r + Math.min(.25, (n - lp) / 1000); },
    ended() { return a.ended; }, duration() { return a.duration; }, destroy() { a.pause(); a.removeAttribute('src'); a.load(); }
  };
}

/* ---------- YouTube IFrame API ---------- */
let ytP = null;
const ytId = u => { const m = String(u || '').match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/|live\/)([\w-]{11})/); return m ? m[1] : (/^[\w-]{11}$/.test(u) ? u : null); };
const ytErr = c => ({ 2: '영상 ID가 올바르지 않아요.', 5: 'HTML5 플레이어에서 재생할 수 없는 영상이에요.', 100: '영상을 찾을 수 없어요 (삭제 또는 비공개).', 101: '이 영상은 외부 사이트 재생(임베드)이 허용되지 않아요.', 150: '이 영상은 외부 사이트 재생(임베드)이 허용되지 않아요.' }[c] || 'YouTube 재생 중 문제가 생겼어요.');
function loadYT() {
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (ytP) return ytP;
  ytP = new Promise((res, rej) => {
    const to = setTimeout(() => rej(new Error('timeout')), 8000);
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { clearTimeout(to); if (prev) try { prev(); } catch (e) {} res(window.YT); };
    const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.async = true;
    s.onerror = () => { clearTimeout(to); rej(new Error('blocked')); };
    document.head.appendChild(s);
  });
  ytP.catch(() => { ytP = null; });
  return ytP;
}
const YT_BLOCKED = '이 미리보기 환경에서는 YouTube 플레이어를 불러올 수 없어요. 웹사이트로 배포하면 그대로 재생됩니다.';
async function ytSource(id, holder) {
  try { await loadYT(); } catch (e) { throw new Error(YT_BLOCKED); }
  return new Promise((res, rej) => {
    holder.innerHTML = '<div class="pbx"><small>VIDEO</small><div style="margin-top:4px;line-height:0"><div class="ytp"></div></div></div>';
    const to = setTimeout(() => rej(new Error('YouTube 플레이어가 응답하지 않아요. ' + YT_BLOCKED)), 10000);
    let lr = -1, lp = 0;
    const pl = new YT.Player($('.ytp', holder), {
      width: 140, height: 79, videoId: id, playerVars: { controls: 0, disablekb: 1, playsinline: 1, rel: 0, modestbranding: 1 },
      events: {
        onReady() { clearTimeout(to); res({
          play() { pl.playVideo(); }, pause() { pl.pauseVideo(); }, duration() { return pl.getDuration(); },
          time() { const r = pl.getCurrentTime() || 0, n = performance.now(); if (r !== lr) { lr = r; lp = n; } return pl.getPlayerState() === 1 ? r + Math.min(.3, (n - lp) / 1000) : r; },
          ended() { return pl.getPlayerState() === 0; }, destroy() { try { pl.destroy(); } catch (e) {} }
        }); },
        onError(e) { clearTimeout(to); rej(new Error(ytErr(e.data))); }
      }
    });
  });
}

/* ---------- MUSIC ROOM ---------- */
const TRACKS = [
  { type: 'yt', id: '4tlUwgtgdZA', url: 'https://youtu.be/4tlUwgtgdZA?si=NVhcR3JuMAVZKsnn', title: 'Track 01', artist: 'YouTube', seed: 3 },
  { type: 'synth', title: 'Room Tone', artist: 'YyY · built-in demo', seed: 4, song: () => ({ bpm: 92, bars: 15, measures: RHYTHM_SONGS[1].measures, intro: 1, mood: 'calm' }) }
  // 트랙 추가 예: { type:'yt', id:'영상ID', url:'https://youtu.be/영상ID', title:'곡 제목', artist:'아티스트', seed:5 }
];

document.head.insertAdjacentHTML('beforeend', `<style>
@keyframes spin{to{transform:rotate(360deg)}}
.mr{display:grid;grid-template-columns:360px minmax(0,1fr);height:100%;background:#FFFFFF}
.mr .lft{padding:10px;display:grid;place-items:center;border-right:1px solid #000;background:linear-gradient(180deg,#FFFFFF,#F2F2F2)}
/* physical turntable: soft light-gray plinth, black vinyl, silver tonearm (reference: minimal white record player) */
.deck{position:relative;width:340px;height:340px;border-radius:14px;background:linear-gradient(160deg,#f7f7f7 0%,#ececec 55%,#e2e2e2 100%);
 box-shadow:inset 0 1px 0 #fff,inset 0 -2px 3px rgba(0,0,0,.06),0 1px 2px rgba(0,0,0,.12),0 14px 30px -10px rgba(0,0,0,.28)}
.rim{position:absolute;left:12px;top:14px;width:306px;height:306px;border-radius:50%;background:radial-gradient(circle at 50% 45%,#f1f1f1 60%,#e4e4e4 100%);
 box-shadow:inset 0 2px 4px rgba(0,0,0,.08),0 1px 0 #fff}
.vinyl{position:absolute;left:22px;top:24px;width:286px;height:286px;border-radius:50%;
 background:radial-gradient(circle,transparent 0 37%,rgba(0,0,0,.55) 37.2% 39%,transparent 39.5%),
  repeating-radial-gradient(circle,#161616 0 .8px,#1f1f1f .8px 1.6px,#121212 1.6px 2.4px),#151515;
 box-shadow:0 0 0 1px #0a0a0a,0 3px 4px rgba(0,0,0,.35),0 16px 26px -8px rgba(0,0,0,.45);
 animation:spin 1.8s linear infinite;animation-play-state:paused}
.vinyl::before{content:"";position:absolute;inset:3px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(255,255,255,.05),inset 0 0 0 7px rgba(0,0,0,.25)}
.vinyl.on{animation-play-state:running}.vinyl.f45{animation-duration:1.3s}
.vinyl .lab{position:absolute;inset:31%;border-radius:50%;overflow:hidden;background:#000;box-shadow:0 0 0 2px #0b0b0b,0 0 0 4px rgba(0,0,0,.6)}
.vinyl .lab svg{filter:saturate(1)}
.vinyl .lab::after{content:"";position:absolute;inset:0;border-radius:50%;box-shadow:inset 0 0 12px rgba(0,0,0,.45)}
.vinyl .hole{position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px;border-radius:50%;background:radial-gradient(circle at 50% 50%,#2a2a2a 0 40%,#111 41% 100%);box-shadow:0 0 0 1px rgba(255,255,255,.12)}
.vinyl .hole::after{content:"";position:absolute;left:50%;top:50%;width:9px;height:9px;margin:-4.5px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffffff,#bdbdbd 45%,#6e6e6e 100%);box-shadow:0 1px 2px rgba(0,0,0,.6)}
.sheen{position:absolute;left:22px;top:24px;width:286px;height:286px;border-radius:50%;pointer-events:none;
 background:conic-gradient(from 200deg,transparent 0deg,rgba(255,255,255,.07) 25deg,rgba(255,255,255,.14) 40deg,rgba(255,255,255,.05) 60deg,transparent 85deg,transparent 180deg,rgba(255,255,255,.05) 205deg,rgba(255,255,255,.1) 220deg,rgba(255,255,255,.04) 240deg,transparent 265deg);
 -webkit-mask:radial-gradient(circle,transparent 0 38%,#000 39%);mask:radial-gradient(circle,transparent 0 38%,#000 39%)}
.arm{position:absolute;inset:0;width:340px;height:340px;overflow:visible;pointer-events:none;z-index:2}
.arm .armg{transform-box:view-box;transform-origin:314px 48px;transform:rotate(-12deg);transition:transform 1.1s cubic-bezier(.45,0,.2,1)}
.arm.on .armg{transform:rotate(6deg)}
.spd{position:absolute;left:14px;top:14px;display:flex;gap:5px;z-index:3}
.spd button{width:30px;height:20px;border-radius:10px;font:700 9px var(--ui);color:#000;background:linear-gradient(#ffffff,#e4e4e4);box-shadow:0 1px 2px rgba(0,0,0,.22),inset 0 1px 0 #fff}
.spd button.on{background:linear-gradient(#e2e2e2,#f7f7f7);box-shadow:inset 0 1px 3px rgba(0,0,0,.28)}
.led{position:absolute;left:18px;bottom:18px;width:7px;height:7px;border-radius:50%;background:#d0d0d0;box-shadow:inset 0 1px 1px rgba(0,0,0,.35)}
.led.on{background:#fff;box-shadow:0 0 6px 2px rgba(255,255,255,.95),0 0 0 1px #b8b8b8}
.mr .rgt{display:flex;flex-direction:column;min-height:0}
.mr .info{padding:16px 18px 10px}
.mr .info .t{font:400 30px/1.05 var(--serif);margin:4px 0 2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mr .stt{min-height:16px;font-size:11px;color:var(--dg)}.mr .stt a{color:#000;font-weight:700}
.rng{-webkit-appearance:none;appearance:none;width:100%;height:18px;background:transparent;margin:0}
.rng::-webkit-slider-runnable-track{height:3px;border-radius:2px;background:linear-gradient(90deg,#000 var(--p,0%),#dcdcdc var(--p,0%));box-shadow:inset 0 1px 1px rgba(0,0,0,.15)}
.rng::-moz-range-track{height:3px;border-radius:2px;background:#dcdcdc}.rng::-moz-range-progress{height:3px;background:#000}
.rng::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;margin-top:-5.5px;background:radial-gradient(circle at 35% 30%,#fff,#d4d4d4 55%,#a8a8a8);box-shadow:0 1px 3px rgba(0,0,0,.35)}
.rng::-moz-range-thumb{width:14px;height:14px;border:0;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#d4d4d4 55%,#a8a8a8);box-shadow:0 1px 3px rgba(0,0,0,.35)}
.mr .tm{display:flex;justify-content:space-between;font:600 10px var(--ui);color:#000;font-variant-numeric:tabular-nums}
.ctl{display:flex;align-items:center;justify-content:center;gap:10px;padding:8px 18px}
.ctl button{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(#ffffff,#e3e3e3);box-shadow:0 2px 4px rgba(0,0,0,.2),0 0 0 1px rgba(0,0,0,.06),inset 0 1px 0 #fff}
.ctl button:active{box-shadow:inset 0 2px 4px rgba(0,0,0,.25);background:linear-gradient(#e6e6e6,#f6f6f6)}
.ctl button svg{width:14px;height:14px;fill:#000}
.ctl .pp{width:52px;height:52px;background:radial-gradient(circle at 50% 30%,#3a3a3a,#050505 70%);box-shadow:0 3px 6px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.18)}
.ctl .pp:active{background:#000}.ctl .pp svg{fill:#fff;width:18px;height:18px}
.ctl .tg{color:#000;font:700 9px var(--ui);width:34px;height:34px}
.ctl .tg.on{background:linear-gradient(#dedede,#f6f6f6);box-shadow:inset 0 1px 3px rgba(0,0,0,.3)}
.vol{display:flex;align-items:center;gap:8px;padding:0 18px 10px;font:700 9px var(--ui);letter-spacing:.1em;color:#000}
.plst{flex:1;overflow:auto;border-top:1px solid #000;background:#fff;min-height:90px}
.plst .row{display:grid;grid-template-columns:24px minmax(0,1fr) auto;gap:8px;align-items:center;width:100%;text-align:left;padding:8px 14px;border-bottom:1px solid #F2F2F2}
.plst .row:hover{background:var(--ow)}.plst .row.on{background:#000;color:#fff}
.plst .row b{font-weight:600;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.plst .row small{font:700 9px var(--ui);letter-spacing:.1em;color:var(--mg)}
.plst .row span:first-child{font:600 10px var(--ui);color:var(--mg)}
.pfoot{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:8px 14px;border-top:1px solid #000;background:var(--ow)}
.ytmon{width:142px;height:80px;background:#000;border:1px solid #000;display:none;line-height:0;overflow:hidden}
.ytmon.on{display:block}
@media(max-width:700px){.mr{grid-template-columns:1fr;height:auto}.mr .lft{border-right:0;border-bottom:1px solid #000}}
</style>`);

const SVGI = {
  play: '<svg viewBox="0 0 16 16"><path d="M4 2l10 6-10 6z"/></svg>',
  pause: '<svg viewBox="0 0 16 16"><path d="M3 2h4v12H3zM9 2h4v12H9z"/></svg>',
  prev: '<svg viewBox="0 0 16 16"><path d="M2 2h2v12H2zM14 2v12L5 8z"/></svg>',
  next: '<svg viewBox="0 0 16 16"><path d="M12 2h2v12h-2zM2 2v12l9-6z"/></svg>'
};

function openMusicRoom() {
  openWin('music', {
    title: 'MUSIC ROOM', w: 760, h: 520, minW: 380, minH: 300,
    render(wc, api) {
      wc.innerHTML = `<div class="mr"><div class="lft"><div class="deck">
          <div class="rim"></div><div class="vinyl"><div class="lab"></div><div class="hole"></div></div><div class="sheen"></div>
          <svg class="arm" viewBox="0 0 340 340" aria-hidden="true"><defs>
            <linearGradient id="mrRod" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f8f8f"/><stop offset=".45" stop-color="#ffffff"/><stop offset=".7" stop-color="#cfcfcf"/><stop offset="1" stop-color="#7d7d7d"/></linearGradient>
            <linearGradient id="mrCart" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#ededed"/><stop offset="1" stop-color="#cfcfcf"/></linearGradient>
            <radialGradient id="mrBase" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#ededed"/><stop offset="1" stop-color="#cdcdcd"/></radialGradient>
            <filter id="mrShadow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.4"/></filter></defs>
            <circle cx="314" cy="48" r="27" fill="#000" opacity=".16" filter="url(#mrShadow)" transform="translate(2 4)"/>
            <circle cx="314" cy="48" r="26" fill="url(#mrBase)" stroke="#d4d4d4"/>
            <g class="armg">
              <g transform="translate(4 7)" opacity=".28" filter="url(#mrShadow)"><path d="M314 48 L304 214 Q300 252 266 279" fill="none" stroke="#000" stroke-width="7" stroke-linecap="round"/><rect x="-4" y="-11" width="40" height="22" rx="4" transform="translate(266 279) rotate(143)" fill="#000"/></g>
              <path d="M314 48 L304 214 Q300 252 266 279" fill="none" stroke="#6f6f6f" stroke-width="7.5" stroke-linecap="round"/>
              <path d="M314 48 L304 214 Q300 252 266 279" fill="none" stroke="url(#mrRod)" stroke-width="5.5" stroke-linecap="round"/>
              <path d="M313 52 L303.4 212" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".9"/>
              <g transform="translate(266 279) rotate(143)">
                <rect x="-6" y="-6" width="12" height="12" rx="2" fill="#bdbdbd"/>
                <rect x="2" y="-11.5" width="36" height="23" rx="4" fill="url(#mrCart)" stroke="#c4c4c4" stroke-width=".8"/>
                <rect x="5" y="-9" width="30" height="3" rx="1.5" fill="#fff"/>
                <rect x="36" y="-3.5" width="9" height="7" rx="1.5" fill="#dcdcdc" stroke="#b5b5b5" stroke-width=".6"/>
                <rect x="20" y="11.5" width="8" height="5" rx="1" fill="#9a9a9a"/>
              </g>
            </g>
            <circle cx="314" cy="48" r="13" fill="url(#mrBase)" stroke="#cfcfcf"/>
            <circle cx="310" cy="44" r="4" fill="#fff" opacity=".9"/>
          </svg>
          <div class="spd"><button class="s33 on">33</button><button class="s45">45</button></div><div class="led"></div></div></div>
        <div class="rgt"><div class="info"><p class="t">—</p><div class="note ar"></div><div class="stt kr"></div></div>
          <div style="padding:0 18px"><input type="range" class="rng sk" min="0" max="1000" value="0" aria-label="재생 위치"><div class="tm"><span class="ct">0:00</span><span class="dt">0:00</span></div></div>
          <div class="ctl"><button class="tg sh" title="Shuffle">SHUF</button><button class="pv" aria-label="이전 곡">${SVGI.prev}</button><button class="pp" aria-label="재생">${SVGI.play}</button><button class="nx" aria-label="다음 곡">${SVGI.next}</button><button class="tg rp" title="Repeat">RPT</button></div>
          <div class="vol"><span>VOL</span><input type="range" class="rng vl" min="0" max="100" aria-label="볼륨"><span class="vv" style="width:24px;text-align:right">80</span></div>
          <div class="plst"></div>
          <div class="pfoot"><div class="ytmon"><div class="ytslot"></div></div><label class="btn" style="cursor:pointer;display:inline-grid;place-items:center">+ ADD AUDIO FILE<input type="file" accept="audio/*" multiple hidden></label></div></div></div>`;
      const q = s => $(s, wc);
      const aud = new Audio(); aud.preload = 'auto';
      let idx = 0, playing = false, repeat = store.get('yyy.mr.rpt', 'off'), shuffle = store.get('yyy.mr.shf', false), vol = store.get('yyy.mr.vol', 80), rate = 1;
      let yp = null, ypReady = null, ypFail = null, raf = 0, loadTok = 0, objUrls = [];
      const fmt = s => !isFinite(s) || s < 0 ? '0:00' : Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
      const T = () => TRACKS[idx];
      const status = h => { q('.stt').innerHTML = h || ''; };
      const setPlaying = v => {
        playing = v; q('.vinyl').classList.toggle('on', v); q('.arm').classList.toggle('on', v); q('.led').classList.toggle('on', v);
        q('.pp').innerHTML = v ? SVGI.pause : SVGI.play; q('.pp').setAttribute('aria-label', v ? '일시정지' : '재생');
      };
      const drawList = () => {
        q('.plst').innerHTML = TRACKS.map((t, i) => `<button class="row ${i === idx ? 'on' : ''}" data-i="${i}"><span>${String(i + 1).padStart(2, '0')}</span><b>${esc(t.title)}</b><small>${t.type === 'yt' ? 'YT' : t.type === 'synth' ? 'DEMO' : 'FILE'}</small></button>`).join('');
        $$('.row', q('.plst')).forEach(b => b.onclick = () => load(+b.dataset.i, true));
      };
      const drawInfo = () => { const t = T(); q('.t').textContent = t.title; q('.ar').textContent = t.artist; q('.lab').innerHTML = plate(t.seed ?? idx + 2); };
      const setTg = () => { q('.sh').classList.toggle('on', shuffle); q('.rp').classList.toggle('on', repeat !== 'off'); q('.rp').textContent = repeat === 'one' ? 'RPT1' : 'RPT'; };
      const setVol = v => { vol = v; aud.volume = v / 100; if (yp && yp.setVolume) try { yp.setVolume(v); } catch (e) {} q('.vl').value = v; q('.vv').textContent = v; q('.vl').style.setProperty('--p', v + '%'); store.set('yyy.mr.vol', v); };
      function ensureYT(id) {
        if (ypFail) return Promise.reject(ypFail);
        if (yp && ypReady) return ypReady.then(() => { yp.cueVideoById(id); return yp; });
        q('.ytmon').classList.add('on');
        ypReady = loadYT().catch(() => { throw new Error(YT_BLOCKED); }).then(() => new Promise((res, rej) => {
          const to = setTimeout(() => rej(new Error(YT_BLOCKED)), 10000);
          yp = new YT.Player(q('.ytslot'), {
            width: 142, height: 80, videoId: id, playerVars: { controls: 0, playsinline: 1, rel: 0, modestbranding: 1, disablekb: 1 },
            events: {
              onReady() { clearTimeout(to); try { yp.setVolume(vol); } catch (e) {} res(yp); },
              onStateChange(e) { if (T().type !== 'yt') return; if (e.data === 1) { setPlaying(true); status(''); try { const d = yp.getVideoData(); if (d && d.title && T().title === 'Track 01') { T().title = d.title; T().artist = d.author || 'YouTube'; drawInfo(); drawList(); } } catch (er) {} } if (e.data === 2) setPlaying(false); if (e.data === 0) ended(); },
              onError(e) { clearTimeout(to); setPlaying(false); fail(ytErr(e.data)); rej(new Error(ytErr(e.data))); }
            }
          });
        }));
        ypReady.catch(err => { if (err.message === YT_BLOCKED) ypFail = err; });
        return ypReady;
      }
      const fail = msg => { const t = T(); status(`(・_・;) ${esc(msg)}${t.url ? ` <a href="${esc(t.url)}" target="_blank" rel="noopener">YouTube에서 열기 ↗</a>` : ''}`); };
      async function load(i, autoplay) {
        const tok = ++loadTok;
        stopAll(); idx = i; drawInfo(); drawList(); status(''); q('.sk').value = 0; q('.sk').style.setProperty('--p', '0%'); q('.ct').textContent = '0:00'; q('.dt').textContent = '0:00';
        const t = T();
        q('.ytmon').classList.toggle('on', t.type === 'yt' && !ypFail);
        if (t.type === 'yt') {
          try { await ensureYT(t.id); if (tok !== loadTok) return; if (autoplay) yp.playVideo(); }
          catch (e) { if (tok === loadTok) { q('.ytmon').classList.remove('on'); fail(e.message); } }
          return;
        }
        if (t.type === 'synth' && !t.src) { status('레코드를 굽는 중… (◕ᴗ◕)'); try { t.src = await renderSong(t.song()); } catch (e) { status('(・_・;) ' + esc(e.message)); return; } if (tok !== loadTok) return; status(''); }
        aud.src = t.src; aud.playbackRate = rate;
        if (autoplay) play();
      }
      function stopAll() { aud.pause(); if (yp && yp.pauseVideo) try { yp.pauseVideo(); } catch (e) {} setPlaying(false); }
      function play() {
        const t = T();
        if (t.type === 'yt') { if (yp && yp.playVideo && !ypFail) { yp.playVideo(); } else load(idx, true); return; }
        if (!aud.src) { load(idx, true); return; }
        const p = aud.play(); if (p) p.then(() => setPlaying(true)).catch(() => status('재생이 차단됐어요 — 다시 눌러 주세요.')); else setPlaying(true);
      }
      function pause() { if (T().type === 'yt') { if (yp && yp.pauseVideo) yp.pauseVideo(); } else aud.pause(); setPlaying(false); }
      function nextIdx(dir) { if (shuffle && TRACKS.length > 1) { let n; do n = Math.floor(Math.random() * TRACKS.length); while (n === idx); return n; } return (idx + dir + TRACKS.length) % TRACKS.length; }
      function ended() {
        if (repeat === 'one') { seek(0); play(); return; }
        if (!shuffle && repeat === 'off' && idx === TRACKS.length - 1) { setPlaying(false); return; }
        load(nextIdx(1), true);
      }
      const dur = () => T().type === 'yt' ? (yp && yp.getDuration ? yp.getDuration() : 0) : aud.duration;
      const cur = () => T().type === 'yt' ? (yp && yp.getCurrentTime ? yp.getCurrentTime() : 0) : aud.currentTime;
      function seek(s) { if (T().type === 'yt') { if (yp && yp.seekTo) yp.seekTo(s, true); } else if (isFinite(aud.duration)) aud.currentTime = s; }
      aud.onended = ended; aud.onpause = () => { if (T().type !== 'yt') setPlaying(false); }; aud.onplay = () => { if (T().type !== 'yt') setPlaying(true); };
      aud.onerror = () => { if (aud.getAttribute('src')) status('(・_・;) 이 파일은 재생할 수 없어요.'); };
      let seeking = false;
      q('.sk').addEventListener('input', e => { seeking = true; const d = dur(); e.target.style.setProperty('--p', e.target.value / 10 + '%'); q('.ct').textContent = fmt(d * e.target.value / 1000); });
      q('.sk').addEventListener('change', e => { seeking = false; const d = dur(); if (d) seek(d * e.target.value / 1000); });
      q('.vl').addEventListener('input', e => setVol(+e.target.value));
      q('.pp').onclick = () => playing ? pause() : play();
      q('.pv').onclick = () => { if (cur() > 3) seek(0); else load(shuffle ? nextIdx(-1) : (idx - 1 + TRACKS.length) % TRACKS.length, playing); SND.click(); };
      q('.nx').onclick = () => { load(nextIdx(1), playing); SND.click(); };
      q('.sh').onclick = () => { shuffle = !shuffle; store.set('yyy.mr.shf', shuffle); setTg(); SND.click(); };
      q('.rp').onclick = () => { repeat = { off: 'all', all: 'one', one: 'off' }[repeat]; store.set('yyy.mr.rpt', repeat); setTg(); SND.click(); };
      const setRate = r => { rate = r; aud.playbackRate = r; if (yp && yp.setPlaybackRate) try { yp.setPlaybackRate(r === 1 ? 1 : 1.25); } catch (e) {} q('.s33').classList.toggle('on', r === 1); q('.s45').classList.toggle('on', r !== 1); q('.vinyl').classList.toggle('f45', r !== 1); };
      q('.s33').onclick = () => setRate(1);
      q('.s45').onclick = () => { setRate(1.36); popAt(innerWidth / 2, innerHeight / 2, 'chipmunk mode (@ᴗ@)'); };
      q('input[type=file]').onchange = e => {
        const fs = [...e.target.files]; if (!fs.length) return; const first = TRACKS.length;
        fs.forEach((f, k) => { const u = URL.createObjectURL(f); objUrls.push(u); TRACKS.push({ type: 'file', src: u, title: f.name.replace(/\.[^.]+$/, ''), artist: 'local file', seed: first + k + 5 }); });
        e.target.value = ''; load(first, true);
      };
      const tick = () => {
        raf = requestAnimationFrame(tick);
        const d = dur(), c = cur();
        if (!seeking && d) { const p = Math.min(1000, c / d * 1000); q('.sk').value = p; q('.sk').style.setProperty('--p', p / 10 + '%'); q('.ct').textContent = fmt(c); }
        q('.dt').textContent = fmt(d);
      };
      api.onKey(e => {
        if (/INPUT|TEXTAREA/.test(document.activeElement && document.activeElement.tagName) && document.activeElement.type !== 'range') return false;
        if (e.code === 'Space') { playing ? pause() : play(); return true; }
        if (e.code === 'ArrowRight' && e.shiftKey) { q('.nx').click(); return true; }
        if (e.code === 'ArrowLeft' && e.shiftKey) { q('.pv').click(); return true; }
        return false;
      });
      api.onClose(() => { cancelAnimationFrame(raf); aud.pause(); aud.removeAttribute('src'); if (yp) try { yp.destroy(); } catch (e) {} });
      setVol(vol); setTg(); drawInfo(); drawList(); load(0, false); tick();
    }
  });
}
