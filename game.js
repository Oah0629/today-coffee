{
const $ = i => document.getElementById(i), app = $('app');
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
// ---------- 存檔 ----------
const KEY = 'today-coffee-v1';
let save = { r: {}, w: {}, mine: [], shop: { day: 1, money: 0, up: {}, stars: [] }, mute: false, music: true, tip: true, bean: 'mid', best: 0, buzz: true };
try { save = { ...save, ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch (e) { }
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)) } catch (e) { } };
const up = id => save.shop.up[id] || 0;

// ---------- 圖 ----------
const face = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-9" cy="0" rx="3" ry="4.2" fill="#2d1512"/><ellipse cx="9" cy="0" rx="3" ry="4.2" fill="#2d1512"/><circle cx="-8" cy="-1.6" r="1.1" fill="#fff"/><circle cx="10" cy="-1.6" r="1.1" fill="#fff"/><path d="M-4 5q4 5 8 0" fill="none" stroke="#2d1512" stroke-width="2" stroke-linecap="round"/><ellipse cx="-16" cy="6" rx="4" ry="2.6" fill="#f07c7c" opacity=".7"/><ellipse cx="16" cy="6" rx="4" ry="2.6" fill="#f07c7c" opacity=".7"/></g>`;
const MASCOT = {
  bean: `<svg viewBox="0 0 80 80"><ellipse cx="28" cy="74" rx="8" ry="4" fill="#5a2c17"/><ellipse cx="52" cy="74" rx="8" ry="4" fill="#5a2c17"/><ellipse cx="40" cy="41" rx="29" ry="33" fill="#8a4a28"/><path d="M42 9c-9 9 7 15-2 24" fill="none" stroke="#4a2010" stroke-width="4" stroke-linecap="round"/><path d="M18 26q5-10 13-13" stroke="#c98a5c" stroke-width="5" fill="none" stroke-linecap="round"/><g>${face(40, 47, 1.05)}</g></svg>`,
  jug: `<svg viewBox="0 0 80 80"><path d="M60 30q17 0 15 15t-17 13" fill="none" stroke="#7fa3af" stroke-width="6"/><path d="M17 12l-9 8 9 8-4 38q0 9 10 9h32q10 0 9-9l-4-54z" fill="#c4dbe2"/><path d="M17 12l43 0 1 9H12z" fill="#fff"/><path d="M22 30l-3 34" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${face(39, 47, 1)}</svg>` };
document.querySelectorAll('[data-m]').forEach(e => e.innerHTML = MASCOT[e.dataset.m]);
const guestSvg = g => { const c = g.c, k = g.k, d = '#2d1512'; const ears = { cat: `<path d="M14 34L16 8l20 14zM66 34L64 8 44 22z" fill="${c}"/>`, bear: `<circle cx="18" cy="20" r="11" fill="${c}"/><circle cx="62" cy="20" r="11" fill="${c}"/>`, rabbit: `<ellipse cx="28" cy="16" rx="8" ry="20" fill="${c}"/><ellipse cx="52" cy="16" rx="8" ry="20" fill="${c}"/><ellipse cx="28" cy="17" rx="4" ry="13" fill="#f5a9a9"/><ellipse cx="52" cy="17" rx="4" ry="13" fill="#f5a9a9"/>`, dog: `<path d="M12 38L14 12l20 10zM68 38L66 12 46 22z" fill="${c}"/>`, frog: `<circle cx="22" cy="22" r="12" fill="${c}"/><circle cx="58" cy="22" r="12" fill="${c}"/>`, duck: `<path d="M36 16q0-14 10-12-4 6 0 12z" fill="${c}"/>`, mouse: `<circle cx="16" cy="22" r="15" fill="${c}"/><circle cx="64" cy="22" r="15" fill="${c}"/><circle cx="16" cy="22" r="8" fill="#f2b5bd"/><circle cx="64" cy="22" r="8" fill="#f2b5bd"/>` }[k];
  const ex = { cat: `<path d="M40 18v9M31 20l2 7M49 20l-2 7" stroke="#a8641c" stroke-width="3"/>`, dog: `<ellipse cx="40" cy="60" rx="18" ry="12" fill="#fff3e0"/>`, bear: `<ellipse cx="40" cy="57" rx="13" ry="10" fill="#d9b08c"/>`, duck: `<ellipse cx="40" cy="56" rx="13" ry="6" fill="#f08a24"/>` }[k] || '';
  return `<svg viewBox="0 0 80 80">${ears}<ellipse cx="40" cy="48" rx="31" ry="28" fill="${c}"/>${ex}${k == 'duck' ? face(40, 43).replace(/<path.*?\/>/, '') : face(40, 48)}</svg>` };
const icon = i => ICONS[i.id];
let uid = 0;
const drinkSvg = r => { const L = Object.entries(r.need).filter(([k]) => ['liq', 'syr', 'foam', 'whip'].includes(ING[k].kind)); const o = { syr: 0, liq: 1, foam: 2, whip: 3 }; L.sort((a, b) => o[ING[a[0]].kind] - o[ING[b[0]].kind]); const tot = L.reduce((a, l) => a + l[1], 0); let y = 84, s = ''; const mx = r.mix != 'L' && mixCol(L.filter(l => o[ING[l[0]].kind] < 2).map(l => ({ c: ING[l[0]].color, v: l[1] }))); L.forEach(([k, v]) => { const h = Math.max(v / tot * 62, 3); y -= h; s += `<rect x="0" y="${y}" width="76" height="${h + .6}" fill="${mx && o[ING[k].kind] < 2 ? mx : ING[k].color}"/>` }); const id = 'c' + uid++; const n = r.need; if (n.ice) s += `<g fill="#fff" opacity=".55"><rect x="22" y="${y + 3}" width="14" height="14" rx="3" transform="rotate(14 29 ${y + 10})"/><rect x="40" y="${y + 6}" width="14" height="14" rx="3" transform="rotate(-18 47 ${y + 13})"/></g>`; if (n.boba) s += [24, 31, 38, 45, 52, 28, 35, 42, 49].map((x, i) => `<circle cx="${x}" cy="${80 - (i > 4 ? 6 : 0)}" r="3.400" fill="#24110c"/>`).join('');
  const hot = r.temp == 'H', P = hot ? 'M9 22c14-3 36-3 50 0 1 22-1 42-8 58-10 5-24 5-34 0C10 64 8 44 9 22z' : 'M14 12c14-3 34-3 48 0-1 14 0 24-3 38-2 14-4 24-6 32-9 4-21 4-30 0-2-8-4-18-6-32-3-14-2-24-3-38z';
  const top = Object.keys(n).filter(k => ['marsh', 'cookie', 'mint', 'lslice', 'oslice', 'cilan', 'bean'].includes(k)), low = Object.keys(n).filter(k => ['pudding'].includes(k)), at = (k, x, y, w) => ICONS[k].replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${w}" style="all:unset" `);
  return `<svg viewBox="0 0 76 90">${hot ? '<path d="M57 34c18-4 19 27-3 27" fill="none" stroke="#1f6f8b" stroke-width="5"/>' : ''}<clipPath id="${id}"><path d="${P}"/></clipPath><g clip-path="url(#${id})"><rect width="76" height="90" fill="#fff" opacity=".7"/>${s}<path d="M0 ${y + 1}q10-5 19 0t19 0 19 0 19 0" fill="none" stroke="#fff" stroke-width="2.500" opacity=".5"/>${n.jelly ? [[25, 66, 9], [38, 68, -12], [32, 55, 24], [45, 56, 6]].map(p => `<rect x="${p[0]}" y="${p[1]}" width="11" height="11" rx="3" fill="#4a2415" stroke="#a8683d" transform="rotate(${p[2]} ${p[0] + 5} ${p[1] + 5})"/>`).join('') : ''}</g>${n.gelato ? '<path d="M20 25c-4-14 8-22 18-22s22 8 18 22c-3 5-6 1-9 3s-6 2-9 0-6 2-9 0-6 1-9-3z" fill="#fff0c9" stroke="#d9b877" stroke-width="1.500"/><path d="M26 15c1-4 4-6 7-7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' : ''}${low.map(k => at(k, 24, 54, 28)).join('')}${n.whip ? `<path d="M${hot ? 13 : 18} 24c-2-7 4-10 9-9 0-7 7-7 9-13 6 4 8 8 6 13 7-1 12 3 11 9z" fill="#fffcf3" stroke="#d9cdb8" stroke-width="1.500"/>` : ''}<path d="${P}" fill="none" stroke="#1f6f8b" stroke-width="2.500"/><path d="M${hot ? 15 : 20} 30c0 12 1 22 4 32" fill="none" stroke="#fff" stroke-width="3" opacity=".6" stroke-linecap="round"/>${top.map((k, i) => at(k, 22 + i * 14, 0, 32)).join('')}</svg>` };
const I = { book: '<path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1zm0 0v14"/>', on: '<path d="M4 9v6h4l5 4V5L8 9zM16 9q3 3 0 6M19 6q5 6 0 12"/>', off: '<path d="M4 9v6h4l5 4V5L8 9zM16 9l6 6M22 9l-6 6"/>', home: '<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>' };
const ico = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;

// ---------- 音效（全部合成） ----------
const snd = (() => { let ac, nz, loops = {}; const init = () => { if (ac) { if (ac.state == 'suspended') ac.resume(); return } try { ac = new (window.AudioContext || webkitAudioContext)(); nz = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = nz.getChannelData(0); for (let i = 0; i < d.length; i++)d[i] = Math.random() * 2 - 1 } catch (e) { } };
  addEventListener('pointerdown', init, true); addEventListener('keydown', init, true);
  const tone = (f, t = .2, v = .12, type = 'sine', at = 0, to) => { if (!ac || save.mute) return; const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, n); if (to) o.frequency.exponentialRampToValueAtTime(to, n + t); g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.0001, n + t); o.connect(g).connect(ac.destination); o.start(n); o.stop(n + t) };
  const loop = (k, type, f, v) => { if (!ac || save.mute || loops[k]) return; const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nz; s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = 1.4; g.gain.setValueAtTime(0, ac.currentTime); g.gain.linearRampToValueAtTime(v, ac.currentTime + .06); s.connect(b).connect(g).connect(ac.destination); s.start(); loops[k] = { s, g, b } };
  const stop = k => { const l = loops[k]; if (!l) return; delete loops[k]; l.g.gain.linearRampToValueAtTime(0, ac.currentTime + .08); l.s.stop(ac.currentTime + .1) };
  return { get ac() { return ac }, get nz() { return nz }, tone, loop, stop, stopAll: () => Object.keys(loops).forEach(stop), freq: (k, f) => { if (loops[k]) loops[k].b.frequency.value = f }, clink: () => tone(rnd(1900, 2700), .12, .06, 'triangle'), plop: () => tone(rnd(300, 420), .09, .08, 'sine', 0, 140), ding: () => { tone(1318, .5, .1); tone(1760, .7, .08, 'sine', .12) }, bad: () => { tone(260, .3, .1, 'triangle', 0, 180); tone(180, .5, .1, 'triangle', .22, 110) }, whoosh: () => tone(240, .35, .07, 'sine', 0, 900) } })();

// ---------- 手機震動 ----------
// Android 用標準震動；iPhone 的瀏覽器沒有這個功能，改用系統開關元件的輕觸回饋（只有輕輕一下，舊版 iOS 沒有）
const touch = matchMedia('(any-pointer:coarse)').matches || navigator.maxTouchPoints > 0 || 'ontouchstart' in window, tick = (() => {
  if (navigator.vibrate || !touch) return null; const l = document.createElement('label'), i = document.createElement('input'); i.type = 'checkbox'; i.setAttribute('switch', ''); i.tabIndex = -1;
  l.setAttribute('aria-hidden', 'true'); l.style.cssText = 'position:fixed;left:-99px;top:0;opacity:0;pointer-events:none'; l.append(i); document.body.append(l); return () => l.click() })();
const buzz = p => { if (!save.buzz || !touch) return; try { navigator.vibrate ? navigator.vibrate(p) : tick && tick() } catch (e) { } };
const BZ = { gold: [30, 45, 30, 45, 110], good: 40, burn: [200, 50, 130], sour: [35, 60, 35] };

// ---------- 背景音樂：即時合成的輕爵士，16 小節循環 ----------
const bgm = (() => {
  // 每小節 [低音, 和弦音...]（MIDI 音高）
  const CH = [[41, 57, 60, 64, 67], [40, 55, 59, 62, 67], [38, 53, 57, 60, 64], [43, 53, 57, 59, 64], [36, 52, 55, 59, 62], [45, 55, 60, 61, 64], [38, 53, 57, 60, 64], [43, 53, 57, 59, 62],
    [41, 57, 60, 64, 67], [42, 57, 60, 63, 66], [40, 55, 59, 62, 66], [45, 55, 59, 61, 67], [38, 53, 57, 60, 64], [43, 53, 56, 59, 64], [36, 52, 55, 59, 62], [43, 53, 57, 59, 62]];
  // 旋律：每小節 8 個八分音符，0 是休息
  const ME = [[0, 72, 0, 76, 79, 0, 76, 0], [74, 0, 0, 71, 0, 0, 0, 0], [0, 69, 72, 0, 76, 0, 74, 72], [71, 0, 0, 0, 0, 0, 0, 0], [0, 67, 0, 71, 74, 0, 71, 0], [73, 0, 76, 0, 0, 0, 0, 0], [0, 77, 0, 76, 0, 72, 0, 69], [71, 0, 67, 0, 0, 0, 0, 0],
    [0, 0, 72, 0, 76, 0, 79, 81], [78, 0, 0, 75, 0, 0, 0, 0], [0, 74, 0, 71, 0, 78, 76, 0], [73, 0, 0, 0, 0, 0, 0, 0], [0, 77, 76, 0, 72, 0, 69, 0], [68, 0, 71, 0, 76, 0, 0, 0], [74, 0, 71, 0, 67, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0]];
  let out, next = 0, i = 0, round = 0; const hz = m => 440 * Math.pow(2, (m - 69) / 12), on = () => save.music && !save.mute;
  const note = (m, at, len, v, type, bright) => { const ac = snd.ac, g = ac.createGain(), add = (f, k, t) => { const o = ac.createOscillator(), a = ac.createGain(); o.type = t; o.frequency.value = f; a.gain.value = k; o.connect(a).connect(g); o.start(at); o.stop(at + len + .05) }; add(hz(m), 1, type); if (bright) add(hz(m) * 2.002, bright, 'sine'); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + .012); g.gain.exponentialRampToValueAtTime(.0004, at + len); g.connect(out) };
  const brush = (at, v, f) => { const ac = snd.ac, s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = snd.nz; b.type = 'highpass'; b.frequency.value = f; g.gain.setValueAtTime(v, at); g.gain.exponentialRampToValueAtTime(.0004, at + .11); s.connect(b).connect(g).connect(out); s.start(at, rnd(1.5), .13) };
  function pump() {
    const ac = snd.ac; if (!ac || !snd.nz || ac.state != 'running') return;
    if (!out) { out = ac.createGain(); out.gain.value = 0; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3800; out.connect(lp).connect(ac.destination) }
    out.gain.setTargetAtTime(on() ? (hold && hold.shot || sm && sm.wild ? .22 : .75) : 0, ac.currentTime, on() ? .5 : .08); if (!on()) { next = 0; return }
    if (next < ac.currentTime) next = ac.currentTime + .06;
    while (next < ac.currentTime + .4) {
      const beat = 60 / (mode == 'shop' && biz ? 104 : 88), s = i % 8, bar = Math.floor(i / 8) % 16, c = CH[bar], at = next;
      if (s == 0) note(c[0], at, beat * 1.6, .2, 'triangle'); if (s == 3) note(c[0] + 7, at, beat * .8, .12, 'triangle'); if (s == 4) note(c[0] + 7, at, beat * 1.4, .15, 'triangle');
      if (s == 0 || s == 3 || (s == 6 && bar % 2)) c.slice(1).forEach((m, k) => note(m, at + k * .012, beat * (s ? 1.3 : 2.2), .045, 'sine', .22));
      const m = ME[bar][s]; if (m && round % 3 != 2) note(m, at, beat * 1.9, .085, 'sine', .3);
      brush(at, s % 4 == 2 ? .05 : .016, s % 4 == 2 ? 2600 : 5200);
      next += beat * (s % 2 ? .43 : .57); if (++i % 128 == 0) round++;
    }
  }
  setInterval(pump, 120);
  document.addEventListener('visibilitychange', () => { const ac = snd.ac; if (ac) document.hidden ? ac.suspend() : ac.resume() });
  return { pump, get out() { return out } };
})();

// ---------- 杯子狀態 ----------
const LIQ = ['liq', 'syr', 'foam', 'whip'], PV = { ice: 3, boba: .55, jelly: 2 };
let S, mode = 'explore', target = null, tab = 0, view = 'home', biz = null, last = null, cupKind = 'glass';
const fresh = () => ({ n: {}, L: [], heat: 0, mix: 0, toss: 0, over: 0, steam: 0, ext: [], perf: 0, beans: {}, silk: 0, scald: 0, flat: 0, art: null, polys: null, artUsed: 0 });
S = fresh();
const rgb = c => [1, 3, 5].map(i => parseInt(c.substr(i, 2), 16)), toHex = a => '#' + a.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
const lum = c => { const [r, g, b] = rgb(c); return (r * .3 + g * .59 + b * .11) / 255 };
// 顏色用吸光的方式混合，咖啡加奶才會是暖棕色；水只會稀釋一點
const CLEAR = ['hot', 'water', 'soda', 'tonic'].map(k => ING[k].color);
function mixCol(l) { const w = x => x.v * (CLEAR.includes(x.c) ? .22 : 1), t = l.reduce((a, x) => a + w(x), 0) || 1, o = [0, 0, 0]; l.forEach(x => rgb(x.c).forEach((v, i) => o[i] += Math.log(v + 4) * w(x) / t)); return toHex(o.map(v => clamp(Math.exp(v) - 4, 0, 255))) }
const vol = () => { let v = 0; for (const k in S.n) { const i = ING[k]; v += i.kind == 'whip' ? 0 : LIQ.includes(i.kind) ? S.n[k] : (PV[i.kind] || 0) * S.n[k] } return v };
const temp = () => { let m = 0, h = S.heat; for (const k in S.n) { const i = ING[k]; if (i.kind == 'ice') { m += S.n[k] * 5; h -= S.n[k] * 1100 } else if (LIQ.includes(i.kind) && i.kind != 'whip') { m += S.n[k]; h += S.n[k] * i.temp } } return m ? clamp(h / m, 0, 100) : 20 };
const hasMilk = () => ['milk', 'oat', 'coco', 'foam'].reduce((a, k) => a + (S.n[k] || 0), 0) > 15;
const canArt = () => (S.n.foam || 0) >= 4 && !S.n.whip && !S.n.ice && !S.n.gelato && !S.n.marsh && temp() >= 45;
function redraw() {
  const rank = { syr: 0, liq: 1, foam: 2 }, ls = S.L.filter(l => l.k != 'whip').map((l, i) => ({ ...l, i })).sort((a, b) => rank[l2(a)] - rank[l2(b)] || a.i - b.i), core = ls.filter(l => l2(l) != 'foam'), avg = core.length ? mixCol(core) : '#fff8ea', out = ls.map(l => ({ v: l.v, c: l2(l) == 'foam' ? l.c : V.hex(l.c, avg, clamp(S.mix * 1.15)) }));
  V.liquid(out, vol() / 100, S.n.whip || 0); const t = out[out.length - 1], foam = S.n.foam || 0; const deep = core.slice().sort((a, b) => lum(a.c) - lum(b.c))[0]; S.base = S.polys ? V.hex(avg, deep ? deep.c : avg, .5) : t ? (foam ? V.hex(avg, '#fff8ea', clamp(.25 + foam / 30, 0, .95)) : t.c) : '#fff'; V.surface(S.base, S.polys);
}
const l2 = l => ING[l.k].kind;
function add(id, v) {
  const i = ING[id], col = id == 'espresso' ? roast().c : i.color; if (i.kind != 'whip') { const room = 100 - vol(); if (room <= 0) { S.over += v; V.splash(i.color, 2, 2); if (S.over > 25 && !S.warned) { S.warned = 1; pop('淹水啦！') } return } v = Math.min(v, room) }
  if (i.kind == 'liq' || i.kind == 'syr') { const t = vol(); S.mix *= t / (t + v); if (S.polys) { S.polys = null; S.art = null; S.artUsed = 0 } }
  S.n[id] = (S.n[id] || 0) + v; const l = S.L[S.L.length - 1]; if (l && l.k == id) l.v += v; else { const e = S.L.find(x => x.k == id); if (e && (i.kind != 'liq' || S.L.length > 24)) e.v += v; else S.L.push({ k: id, c: col, v }) }
  redraw();
}
const roast = () => BEANS[save.bean] || BEANS.mid;
function clearCup() { S = fresh(); V.clearPieces(); V.st.pour = null; V.st.lidless = false; redraw(); needs() }

// ---------- 按住就倒 ----------
let hold = null; const DOSE = { ice: 1, boba: 5, jelly: 1, scoop: 1, marsh: 1, crumb: 2, dust: 1, leaf: 1, slice: 1, bean: 1 }, CAP = { ice: 14, boba: 60, jelly: 14, scoop: 4, marsh: 12, crumb: 40, dust: 9, leaf: 10, slice: 6, bean: 14 };
const RATE = { matcha: 13, cocoa: 15 }, rate = i => RATE[i.id] || (i.kind == 'syr' ? (['taro', 'berry'].includes(i.id) ? 11 : 6) : i.kind == 'foam' ? 9 : i.kind == 'whip' ? 9 : 22);
function solid(i) { if ((S.n[i.id] || 0) >= CAP[i.kind]) return pop('放不下了'); buzz(i.kind == 'dust' ? 8 : 15); S.n[i.id] = (S.n[i.id] || 0) + DOSE[i.kind]; const m = i.kind == 'dust' ? 26 : DOSE[i.kind]; for (let k = 0; k < m; k++) { const p = V.drop(i); p.y += k * (i.kind == 'dust' ? .05 : .28) } if (PV[i.kind]) redraw(); needs() }
function startHold(id) { if (view != 'play' || V.st.air) return; endHold(); const i = ING[id]; hold = { i, t: 0, min: .28, up: false, acc: 0 }; if (id == 'espresso') { hold.shot = newShot(); after = null; $('shotFx').className = '' } if (LIQ.includes(i.kind)) { V.st.pour = { c: i.id == 'espresso' ? roast().c : i.color, w: i.id == 'espresso' ? .035 : i.kind == 'syr' ? .045 : i.kind == 'whip' ? .2 : .085, two: i.id == 'espresso' }; snd.loop('pour', 'bandpass', i.id == 'espresso' ? 500 : 900, i.id == 'espresso' ? .12 : .16) } else solid(i) }
function endHold(force) { if (!hold) return; if (!force && LIQ.includes(hold.i.kind) && hold.t < hold.min) { hold.up = true; return } const h = hold; hold = null; V.st.pour = null; snd.stop('pour'); if (h.shot) endShot(h.shot); needs() }
// 萃取：v 是指針位置(0~1)，a~b 金色區，p 是完美線（貼著燒焦區）。每次位置和寬窄都不同
const PW = .022, BURN = .2; let after = null;
// 連擊：完美 +1，剛好不變，太酸或燒焦歸零；營業時每連一次小費多 20%，最多兩倍
let streak = 0; const mult = () => 1 + Math.min(streak, 5) * .2;
function streakUi(hit) { const e = $('streak'); e.hidden = !streak; e.innerHTML = `<b>${streak}</b>連擊${mode == 'shop' ? `<small>小費 ×${mult().toFixed(1)}</small>` : ''}`; if (hit) { e.classList.remove('hit'); void e.offsetWidth; e.classList.add('hit') } }
function newShot() {
  const B = roast(), w = rnd(.15, .24) * B.w + up('grind') * .025, a = rnd(.36, .85 - w), need = target && target.need.espresso ? target.need.espresso - (S.n.espresso || 0) : 0;
  return { v: 0, a, b: a + w, p: a + w - PW - .006, dose: need > 6 ? need : 24, got: 0, beat: 0, B, id: save.bean };
}
const shotAmt = s => s.dose * (s.v < s.a ? .88 * s.v / s.a : .88 + .12 * (s.v - s.a) / (s.p - s.a));
const shotQ = s => s.v < s.a ? clamp(s.v / s.a) * .8 : s.v > s.b ? clamp(1 - (s.v - s.b) / BURN) * .8 : 1;
const heat = s => clamp((s.v - s.a + .2) / (s.p - s.a + .2));
function shotStep(h, dt) {
  const s = h.shot, k = clamp((s.v - s.a + .1) / .1), z = clamp((s.v - s.a) / (s.b - s.a)); s.v = Math.min(1, s.v + (.2 + k * k * .2 + z * .16) * s.B.sp * dt);
  const n = shotAmt(s); add('espresso', n - s.got); s.got = n; const t = heat(s); snd.freq('pour', 500 + t * t * 1900);
  s.beat -= dt; if (s.beat <= 0) { s.beat = .78 - t * .6; buzz(Math.round(12 + t * 26)); snd.tone(105, .13, .16 + t * .16, 'triangle', 0, 48); snd.tone(88, .12, .1 + t * .12, 'triangle', Math.min(.13, s.beat * .45), 42) }
  if (s.v >= 1 || (h.auto && s.v >= s.a + (s.b - s.a) * .35) || (h.up && h.t >= h.min)) endHold(true);
}
function endShot(s) {
  const r = s.v < s.a ? 'sour' : s.v > s.b ? 'burn' : Math.abs(s.v - s.p) <= PW ? 'gold' : 'good'; S.ext.push(shotQ(s)); S.beans[s.id] = (S.beans[s.id] || 0) + 1; const lost = streak; if (r == 'gold') { S.perf += s.B.bonus; if (++streak > (save.best || 0)) { save.best = streak; store() } } else if (r != 'good') streak = 0; streakUi(r == 'gold');
  buzz(BZ[r]); after = { s, r, t: r == 'gold' ? 1.1 : .75 }; const fx = $('shotFx'); fx.className = ''; void fx.offsetWidth; fx.className = r; fx.style.opacity = '';
  if (r == 'gold') { const up5 = Math.pow(2, Math.min(streak - 1, 6) / 12); pop(streak > 1 ? `完美連擊 ×${streak}` : '完美萃取！'); freeze = .13; V.gold(1 + Math.min(streak - 1, 5) * .3); V.bump(-1.6, .5); [1047, 1319, 1568, 2093].forEach((f, i) => snd.tone(f * up5, .5, .09, 'sine', i * .07)); snd.tone(70, .3, .3, 'triangle', 0, 38) }
  else if (r == 'good') { pop('萃取剛好！'); V.bump(-.8, .2); snd.ding() }
  else if (r == 'burn') { pop(lost > 1 ? `焦了，${lost} 連擊中斷` : '燒焦了！'); V.smoke(); V.shake(1); V.bump(1.2, .8); snd.tone(150, .5, .16, 'sawtooth', 0, 45); snd.bad() }
  else { pop(lost > 1 ? `太酸，${lost} 連擊中斷` : '太酸，再久一點'); snd.tone(420, .25, .08, 'triangle', 0, 240) }
}

let steaming = false, stirring = false;
// 蒸奶：越接近「剛好」升溫越快。奶超過上限就塌泡，溫度沒降回來之前奶泡會一直消
const lowT = () => 57 - up('steam') * 2, highT = () => hasMilk() || !S.L.length ? 72 + up('steam') * 2 : 94, silkT = () => highT() - 2.2, SW = 1.5;
const wild = () => !S.n.ice && !(target && !freeMix() && target.temp == 'I');
const steamHeat = T => clamp((T - lowT() + 14) / (highT() - lowT() + 14));
let sm = null;
function setSteam(on) {
  if (on && (!S.L.length || V.st.air || view != 'play')) { if (!S.L.length) pop('先倒點東西'); return }
  const was = steaming; steaming = V.st.steam = on;
  if (on) { sm = { t: 0, from: temp(), beat: 0, up: false, wild: wild() }; if (sm.wild) { after = null; $('shotFx').className = '' } snd.loop('steam', 'highpass', 2600, .09) } else { snd.stop('steam'); if (was && sm && sm.wild && view == 'play') endSteam(); sm = null; needs() }
}
// 至少噴 0.25 秒，不能用點放慢慢湊
const letSteam = () => { if (steaming && sm) { if (sm.t < .25) sm.up = true; else setSteam(false) } };
function steamStep(dt) {
  sm.t += dt; S.steam += dt; S.mix = clamp(S.mix + dt * .7); let m = Math.max(vol(), 8), v = 20 + up('steam') * 5;
  if (sm.wild) {
    const T = temp(), k = clamp((T - lowT() + 10) / 10); m = 0; for (const i in S.n) if (LIQ.includes(ING[i].kind) && i != 'whip') m += S.n[i]; v = T >= 100 ? 0 : 15 + up('steam') * 2 + k * k * 18;
    const t = steamHeat(T); snd.freq('steam', 2200 + t * t * 4200); sm.beat -= dt; if (sm.beat <= 0) { sm.beat = .78 - t * .6; buzz(Math.round(12 + t * 26)); snd.tone(105, .13, .16 + t * .16, 'triangle', 0, 48) } if (t > .5) V.bump(0, Math.sin(sm.t * 40) * t * .12);
  }
  S.heat += m * dt * v; if (sm.wild && hasMilk() && !S.scald && temp() > highT() + .3) scald();
  if (S.n.ice && Math.random() < dt * 3) { V.removePiece('ice'); if (!--S.n.ice) delete S.n.ice } redraw(); if (sm.up && sm.t >= .25) setSteam(false);
}
function flash(r, t) { buzz(BZ[r]); after = { steam: 1, r, t }; const fx = $('shotFx'); fx.className = ''; void fx.offsetWidth; fx.className = r; fx.style.opacity = '' }
function endSteam() {
  const T = temp(); $('shotFx').style.opacity = ''; if (S.scald || after) return; if (T < lowT()) { buzz(20); pop('還不夠熱'); return }
  if (hasMilk() && sm.from < lowT() && Math.abs(T - silkT()) <= SW) { S.silk = 1; flash('gold', 1.1); pop('絲絨奶泡！'); freeze = .13; V.gold(); V.bump(-1.4, .4); [988, 1245, 1480, 1976].forEach((f, i) => snd.tone(f, .5, .09, 'sine', i * .07)) }
  else if (T <= highT()) { flash('good', .75); pop('溫度剛好！'); V.bump(-.6, .2); snd.ding() } else { flash('burn', .75); pop('太燙了！'); snd.bad() }
}
function scald() { S.scald = 1; S.silk = 0; const f = (S.n.foam || 0) > 1; flash('burn', .9); pop(f ? '奶泡塌了！' : '奶燙過頭了！'); V.shake(.8); V.bump(1.6, .8); V.splash('#fffaf0', f ? 26 : 10, 5); for (let i = 0; i < 12; i++) V.puff(); snd.tone(520, .7, .12, 'sawtooth', 0, 70); snd.bad() }
function collapse(dt) {
  if (temp() <= highT()) { S.scald = 0; return } const f = S.n.foam || 0; if (!f) return;
  const T = temp(), lost = Math.min(f, (f * 1.8 + 3) * dt), l = S.L.find(l => l.k == 'foam'); S.flat = 1; S.heat -= lost * (T - ING.foam.temp); S.n.foam -= lost; if (l) l.v -= lost;
  if (S.n.foam < .3) { S.heat -= S.n.foam * (T - ING.foam.temp); delete S.n.foam; S.L = S.L.filter(l => l.k != 'foam') }
  if (S.polys) { S.polys = null; S.art = null; S.artUsed = 0 } if (Math.random() < dt * 26) snd.tone(rnd(500, 1500), .05, .035, 'sine', 0, 260); if (Math.random() < dt * 12) V.splash('#fffaf0', 1, 1.6); redraw(); if (!S.n.foam) needs();
}
function stir(a) { if (!S.L.length || V.st.air) return; if (S.polys) { S.polys = null; S.art = null; S.artUsed = 0 } S.mix = clamp(S.mix + a); V.st.stir = .25; if (Math.random() < .12) snd.clink(); redraw() }
let combo = 0;
function toss() { if (view != 'play' || !Object.keys(S.n).length) return pop('杯子是空的'); endHold(true); setSteam(false); const c = V.toss(); combo = c ? combo + 1 : 1; S.toss++; S.mix = clamp(S.mix + .34); S.polys = null; S.art = null; S.artUsed = 0; snd.whoosh(); buzz(20); if (combo > 1) pop('連甩 ×' + combo); if ((S.n.soda || S.n.tonic) && S.toss >= 3) { V.st.lidless = true; for (let i = 0; i < 4; i++) setTimeout(() => V.splash('#dff2f5', 26, 9), i * 120); pop('噴出來了！') } redraw(); needs() }
V.st.land = () => { buzz(55); snd.tone(120, .16, .16, 'sine', 0, 60); snd.clink(); combo = 0 };
$('items').addEventListener('pointerdown', () => V.bump(.35));
V.st.hit = p => p.k == 'ice' ? snd.clink() : p.k == 'dust' ? 0 : snd.plop();

// ---------- 拉花：大理石紋位移 ----------
let tool = 'pour', ap = null, cur = null; const N = 110, ART_MAX = .42;
function push(cx, cy, r2) { for (const o of S.polys) { const p = o.p; for (let i = 0; i < p.length; i += 2) { const x = p[i] - cx, y = p[i + 1] - cy, d = x * x + y * y + 1e-6, k = Math.sqrt(1 + r2 / d); p[i] = cx + x * k; p[i + 1] = cy + y * k } } }
function blob(cx, cy, r, w) { push(cx, cy, r * r); const p = []; for (let i = 0; i < N; i++) { const a = i / N * 6.2832; p.push(cx + Math.cos(a) * r, cy + Math.sin(a) * r) } const o = { w, p, cx, cy }; S.polys.push(o); return o }
function artStep(dt) { if (!ap || tool != 'pour' || S.artUsed >= ART_MAX) return; const [x, y] = ap; if (Math.hypot(x, y) > .97) return; if (!cur || Math.hypot(x - cur.cx, y - cur.cy) > .13) { if (S.polys.length > 110) return; blob(x, y, .09, 0); cur = blob(x, y, .05, 1) } const g = dt * .075; push(cur.cx, cur.cy, g); S.artUsed += g + .0004; V.surface(S.base, S.polys); $('artMsg').textContent = S.artUsed >= ART_MAX ? '奶泡用完了。用拉花針劃一刀，或按完成。' : `奶泡剩 ${Math.round((1 - S.artUsed / ART_MAX) * 100)}%` }
function pin(a, b) { const dx = b[0] - a[0], dy = b[1] - a[1]; for (const o of S.polys) { const p = o.p; for (let i = 0; i < p.length; i += 2) { const x = p[i] - b[0], y = p[i + 1] - b[1], k = Math.exp(-(x * x + y * y) / .009); p[i] += dx * k; p[i + 1] += dy * k } } V.surface(S.base, S.polys) }
function gradeArt() {
  const M = 128, c = document.createElement('canvas'); c.width = c.height = M; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, M, M); for (const o of S.polys) { x.fillStyle = o.w ? '#fff' : '#000'; x.beginPath(); for (let i = 0; i < o.p.length; i += 2) x.lineTo((o.p[i] + 1) * M / 2, (o.p[i + 1] + 1) * M / 2); x.fill() }
  const d = x.getImageData(0, 0, M, M).data, at = (i, j) => d[(j * M + i) * 4] > 127; let w = 0, sx = 0, tot = 0; for (let j = 0; j < M; j++)for (let i = 0; i < M; i++)if (Math.hypot(i - 63.5, j - 63.5) < 62) { tot++; if (at(i, j)) { w++; sx += i } }
  if (w < 160) return { s: .3, name: '一片空白' }; const m = sx / w; let same = 0; for (let j = 0; j < M; j++)for (let i = 0; i < M; i++)if (at(i, j) && at(clamp(Math.round(2 * m - i), 0, M - 1), j)) same++; const sym = same / w, cov = w / tot; let runs = 0; for (const off of [0, 8, -8, 14, -14, 20, -20]) { let n = 0, on = 0, gap = 9; const c = clamp(Math.round(m) + off, 0, M - 1); for (let j = 0; j < M; j++) if (at(c, j)) { on++; if (on == 3 && gap >= 2) n++; if (on >= 3) gap = 0 } else { on = 0; gap++ } runs = Math.max(runs, n) } const row = j => { let a = M, b = 0; for (let i = 0; i < M; i++)if (at(i, j)) { a = Math.min(a, i); b = Math.max(b, i) } return b - a }; let y0 = M, y1 = 0; for (let j = 0; j < M; j++)if (row(j) > 0) { y0 = Math.min(y0, j); y1 = Math.max(y1, j) } const hh = y1 - y0, taper = row(Math.round(y0 + hh * .3)) / Math.max(1, row(Math.round(y0 + hh * .82)));
  const s = clamp(.25 + sym * .55 + clamp(cov / .25) * .15 + Math.min(runs, 4) * .04); return { s, name: sym < .62 ? '抽象派' : runs >= 4 ? '蕨葉' : runs >= 2 ? '鬱金香' : taper > 1.35 ? '愛心' : '滿月' }
}
function openArt() { endHold(true); setSteam(false); S.polys = S.polys || []; V.st.mode = 'art'; $('play').classList.add('art'); tool = 'pour'; toolUi(); $('artMsg').textContent = '在杯子上按住倒奶泡。同一點多按幾次會疊成鬱金香，再用拉花針由上往下劃。'; redraw() }
function closeArt() { ap = cur = null; if (S.polys && S.polys.length) { S.art = gradeArt(); pop(S.art.name + '！'); snd.ding() } else S.polys = null; V.st.mode = 'play'; $('play').classList.remove('art'); redraw(); needs(); layout() }
const toolUi = () => { $('tPour').classList.toggle('on', tool == 'pour'); $('tPin').classList.toggle('on', tool == 'pin') };

// ---------- 評分 ----------
function match(r, ids, T) {
  const extra = ids.filter(i => !r.need[i]); if (extra.some(i => !EXTRA_OK.includes(i))) return null; let q = 0, c = 0; for (const k in r.need) { const a = S.n[k] || 0, t = r.need[k]; if (!a) return null; const s = LIQ.includes(ING[k].kind); if (s) { q += clamp(1.12 - Math.abs(a - t) / t); c++ } else { q += clamp(a / t); c++; if (a < t * .5) return null } }
  q /= c; if (q < .35) return null; if (r.temp == 'I' && T > 18) return null; if (r.temp == 'H' && T < 45) return null; if (r.temp == '*' && S.mix > .4) return null; return { r, q, extra };
}
function judge() {
  const ids = Object.keys(S.n).filter(k => S.n[k] > 0), T = temp(), x = { n: S.n, T, mix: S.mix, toss: S.toss, over: S.over, steam: S.steam, ids, liq: ids.reduce((a, k) => a + (LIQ.includes(ING[k].kind) ? S.n[k] : 0), 0), syr: ids.reduce((a, k) => a + (ING[k].kind == 'syr' ? S.n[k] : 0), 0) };
  let w = WEIRD.find(w => w.hard && w.t(x)); let best = null; if (!w) { for (const r of RECIPES) { const m = match(r, ids, T); if (m && (!best || m.extra.length < best.extra.length || (m.extra.length == best.extra.length && m.q > best.q))) best = m } if (!best) w = WEIRD.find(w => !w.hard && w.t(x)) }
  let tq = 1; const wide = up('steam') * 2; if (best && best.r.temp == 'H') { const hi = hasMilk() ? 72 + wide : 94, lo = 57 - wide; tq = T < lo ? clamp(1 - (lo - T) / 25) : T > hi ? clamp(1 - (T - hi) / 18) : 1 } else if (best && best.r.temp == 'I') tq = clamp(1 - Math.max(0, T - 13) / 12); else if (!best) tq = .5;
  const c = []; if (S.n.espresso) c.push(S.ext.length ? S.ext.reduce((a, b) => a + b, 0) / S.ext.length : 0); const mx = best && best.r.mix; if (mx == 'L') c.push(clamp(1.35 - S.mix * 1.4)); if (mx == 'M') c.push(clamp(S.mix / .6)); if (mx == 'S') c.push(clamp(S.toss / 2)); if (best && best.r.need.foam) c.push(S.art ? clamp(S.art.s + .08) : .65); const craft = c.length ? c.reduce((a, b) => a + b, 0) / c.length : best ? 1 : .4;
  const q = best ? best.q : .3, perf = S.ext.length ? Math.round(S.perf / S.ext.length) : 0, score = Math.round(best ? clamp(q * 42 + tq * 25 + craft * 33 + perf + (S.silk ? 5 : 0), 0, 100) : w ? 20 + rnd(25) : 35 + craft * 15); return { best, w, score, perf, q, tq, craft, T, grade: score >= 92 ? 'S' : score >= 80 ? 'A' : score >= 65 ? 'B' : score >= 45 ? 'C' : 'D' };
}
function why(r) { const o = []; for (const k in r.need) { const a = S.n[k] || 0, t = r.need[k]; if (!a) o.push('少了' + ING[k].name); else if (LIQ.includes(ING[k].kind) && a > t * 1.4) o.push(ING[k].name + '太多'); else if (a < t * .6) o.push(ING[k].name + '太少') } const ex = Object.keys(S.n).filter(k => !r.need[k]); if (ex.length) o.push('多了' + ex.slice(0, 3).map(k => ING[k].name).join('、')); const T = temp(); if (r.temp == 'I' && T > 13) o.push('不夠冰'); if (r.temp == 'H' && T < 57) o.push('不夠熱'); if (r.temp == 'H' && T > 74 && hasMilk()) o.push('太燙了'); if (S.flat && r.need.foam && (S.n.foam || 0) < r.need.foam * .82) o.push('奶泡塌了'); if (r.mix == 'L' && S.mix > .3) o.push('不該攪散'); if (r.mix == 'M' && S.mix < .55) o.push('沒攪勻'); if (r.mix == 'S' && S.toss < 2) o.push('要甩兩下'); if (S.n.espresso && S.ext.some(e => e < 1)) o.push('萃取沒抓準'); return o }

// ---------- 配方條與提示 ----------
const freeMix = () => mode == 'explore' && !save.tip && target && !save.r[target.id];
function ticket() { if (mode == 'shop' || !target) return; const f = freeMix(), k = save.r[target.id]; $('tkNo').textContent = f ? '不看提示' : k ? '再做一杯' : `失傳配方 ${+target.id.slice(1) + 1} 號`; $('tkName').textContent = f ? '自由調配' : k ? target.name : '？？？？' }
function setTip(on) { save.tip = on; save.asked = true; store(); autoTab = null; tipUi(); if (view == 'play') { ticket(); needs() } }
function tipUi() { $('bTip').textContent = $('tipHome').textContent = save.tip ? '提示：開' : '提示：關'; $('bTip').setAttribute('aria-pressed', save.tip); $('bTip').classList.toggle('off', !save.tip) }
function askTip(then) { if (save.asked) return then(); dlg('要看提示嗎？', `<p>之後隨時可以在杯子旁邊切換。</p><button class="pick" data-tip="1"><b>要提示</b><small>列出材料和份量，豆豆會告訴你下一步</small></button><button class="pick" data-tip=""><b>不要提示</b><small>什麼都不說，自己亂試、自己發現</small></button>`); $('dlg').classList.add('small'); $('dlg').querySelectorAll('.pick').forEach(b => b.onclick = () => { setTip(!!b.dataset.tip); $('dlg').close(); then() }) }
const HOW = { H: '熱飲', I: '冰飲', '*': '不加熱' }, HOW2 = { L: '保持分層', M: '攪勻', S: '甩兩下', '-': '' };
let needKey = '';
function needs() {
  if (view != 'play') return; const r = target; $('need').hidden = !save.tip; if (!r) { $('need').innerHTML = ''; needKey = ''; guide(); return } const key = r.id;
  if (needKey != key) { needKey = key; $('need').innerHTML = Object.keys(r.need).map(k => `<button data-k="${k}">${ING[k].name}</button>`).join('') + `<span>${HOW[r.temp]}${HOW2[r.mix] ? '・' + HOW2[r.mix] : ''}</span>` }
  $('need').querySelectorAll('button').forEach(b => { const a = (S.n[b.dataset.k] || 0) / r.need[b.dataset.k]; b.style.setProperty('--p', clamp(a)); const liq = LIQ.includes(ING[b.dataset.k].kind); b.className = a >= .85 && (!liq || a <= 1.3) ? 'ok' : a > 1.3 && liq ? 'over' : '' }); guide();
}
let hl = null;
function guide() {
  const r = target, T = temp(); $('bArt').hidden = !canArt() || !!V.st.air; let msg = '', h = null; const nx = r && Object.keys(r.need).sort((a, b) => ord(r, a) - ord(r, b)).find(k => (S.n[k] || 0) < r.need[k] * .82);
  if (!r) msg = Object.keys(S.n).length ? '覺得好了就按「出杯」。' : '想放什麼都可以，按住就一直倒。'; else {
    const steamFirst = r.temp == 'H' && T < 57 && S.L.length && (!nx || ['foam', 'whip'].includes(nx) || !LIQ.includes(ING[nx].kind));
    if (nx == 'espresso' && !steamFirst && mode == 'shop' && biz && biz.bean && biz.bean != save.bean) { msg = `客人指定${BEANS[biz.bean].name}，先換豆子。`; h = 'roast' } else if (S.scald && r.temp == 'H') { h = ['milk', 'oat', 'coco'].find(k => r.need[k]) || 'milk'; msg = `太燙，奶泡會塌。加點${ING[h].name}降溫。` } else if (steamFirst) { msg = '按住蒸氣，衝進「剛好」就放，太燙會塌！'; h = 'steam' } else if (nx) { h = nx; msg = nx == 'espresso' ? '按住「濃縮」，指針衝進金色就放開！' : LIQ.includes(ING[nx].kind) ? `按住「${ING[nx].name}」，倒到藍線走滿。` : `點「${ING[nx].name}」放進杯子。` } else if (r.mix == 'M' && S.mix < .55) { msg = '在杯子上畫圈，把它攪勻。'; h = 'stir' } else if (r.mix == 'S' && S.toss < 2) { msg = '在杯子上往上一甩，空中再甩就是連甩。'; h = 'toss' } else if (r.need.foam && canArt() && !S.art) { msg = '可以拉花了！不想拉就直接出杯。'; h = 'art' } else { msg = '看起來不錯，出杯！'; h = 'serve' } }
  hl = h; $('tip').hidden = !save.tip; $('tip').querySelector('span').textContent = msg; $('bSteam').classList.toggle('hl', save.tip && h == 'steam'); $('bServe').classList.toggle('hl', save.tip && h == 'serve'); $('bStir').classList.toggle('hl', save.tip && h == 'stir'); $('bToss').classList.toggle('hl', save.tip && h == 'toss'); markItem();
}
const ord = (r, k) => { const i = ING[k].kind; return i == 'foam' ? 50 : i == 'whip' ? 51 : i == 'ice' ? 40 : LIQ.includes(i) ? Object.keys(r.need).indexOf(k) : ['boba', 'jelly'].includes(i) ? 30 : 60 };
function markItem() { $('items').querySelectorAll('[data-k]').forEach(b => b.classList.toggle('hl', save.tip && b.dataset.k == hl)); $('items').querySelectorAll('[data-bean]').forEach(b => b.classList.toggle('hl', save.tip && hl == 'roast' && b.dataset.bean == biz.bean)); const t = hl == 'roast' ? 0 : ING[hl] ? ING[hl].tab : -1; if (save.tip && t >= 0 && t != tab && !hold && autoTab != hl) { autoTab = hl; setTab(t) } }
let autoTab = null;
function setTab(t) { tab = t; $('tabs').innerHTML = TABS.map((n, i) => `<button role="tab" aria-selected="${i == t}" class="${i == t ? 'on' : ''}" data-t="${i}">${n}</button>`).join(''); $('items').innerHTML = (t ? '' : `<div class="beans" role="group" aria-label="豆子">${Object.entries(BEANS).map(([k, b]) => `<button data-bean="${k}" aria-pressed="${k == save.bean}" class="${k == save.bean ? 'on' : ''}"><svg viewBox="0 0 24 24"><ellipse cx="12" cy="12" rx="7.500" ry="10" transform="rotate(28 12 12)" fill="${b.bean}" stroke="#2d1512" stroke-width="1.500"/><path d="M16 4c-5 4 0 8-8 16" fill="none" stroke="#fff3dc" stroke-width="1.800" stroke-linecap="round"/></svg><span>${b.name}<small>${b.say}</small></span></button>`).join('')}</div>`) + Object.values(ING).filter(i => i.tab == t).map(i => `<button data-k="${i.id}">${icon(i)}${i.name}</button>`).join(''); markItem(); const on = $('tabs').children[t]; if (on) $('tabs').scrollLeft = on.offsetLeft - $('tabs').offsetLeft - 90 }
let popT; function pop(t) { const p = $('pop'); p.textContent = t; p.classList.remove('pp'); void p.offsetWidth; p.classList.add('pp') }

// ---------- 儀表 ----------
const DS = $('dial').firstElementChild, arc = (a, b, c, w = 17) => { const f = v => { const t = Math.PI * (.85 + v * 1.3); return [50 + Math.cos(t) * 34, 48 + Math.sin(t) * 34].map(n => n.toFixed(1)) }; return `<path d="M${f(a)}A34 34 0 ${(b - a) * 1.3 > 1 ? 1 : 0} 1 ${f(b)}" stroke="${c}" stroke-width="${w}" fill="none"/>` };
let dk = '', needle = 0;
function dial(dt) {
  if (after && (after.t -= dt) <= 0) { after = null; $('shotFx').className = '' } const live = hold && hold.shot, ex = live || (after && after.s), T = temp(), sl = steaming && sm && sm.wild, big = sl || (after && after.steam), t = live ? heat(live) : sl ? steamHeat(T) : 0; let v, z, txt; $('play').classList.toggle('shot', !!(ex || big)); $('dial').classList.toggle('hot', t > .5); V.st.zoom = t; if (live || (sl && !after)) $('shotFx').style.opacity = t * .9; if (ex) { z = [ex.a, ex.b, '酸', '焦', ex.p, PW]; v = ex.v; txt = live ? (v < ex.a ? '萃取中' : v <= ex.b ? '放！' : '要焦了') : { sour: '太酸', good: '剛好', gold: '完美', burn: '燒焦' }[after.r] } else { const iced = target && !freeMix() && target.temp == 'I'; z = iced ? [0, .15, '', '不冰'] : [lowT() / 100, highT() / 100, '涼', '燙', ...(big && hasMilk() ? [silkT() / 100, SW / 100] : [])]; v = S.L.length || S.n.ice ? T / 100 : .2; txt = Math.round(S.L.length || S.n.ice ? T : 20) + '°C' }
  needle = ex || sl ? v : needle + (v - needle) * Math.min(1, dt * 14); const k = z.join(); if (k != dk) { dk = k; DS.innerHTML = `<circle cx="50" cy="50" r="49" fill="#fffdf5"/><circle cx="50" cy="50" r="47" fill="none" stroke="#17536a" stroke-width="4"/>` + (z[0] ? arc(0, z[0], '#8fcadb') : '') + arc(z[0], z[1], '#f2b52e') + arc(z[1], 1, '#d3273b') + (z[4] ? arc(z[4] - z[5], z[4] + z[5], '#fff', 23) : '') + `<g font-size="11" fill="#2d1512" text-anchor="middle">${[[z[0] / 2, z[2]], [(z[0] + (z[4] ? z[4] - z[5] : z[1])) / 2, z[4] ? (z[4] - z[5] - z[0] > .075 ? '放' : '') : z[1] - z[0] > .1 ? '剛好' : ''], [(z[1] + 1) / 2, z[3]]].map(([p, t]) => { const a = Math.PI * (.85 + p * 1.3); return `<text fill="${t == z[3] ? '#fff' : '#2d1512'}" x="${50 + Math.cos(a) * 34}" y="${52 + Math.sin(a) * 34}">${t}</text>` }).join('')}</g><path id="ndl" d="M47 48L50 20l3 28z" fill="#2d1512"/><circle cx="50" cy="48" r="5" fill="#2d1512"/>` } DS.querySelector('#ndl').setAttribute('transform', `rotate(${(needle - .5) * 234} 50 48)`); $('dialT').textContent = txt;
}

// ---------- 畫面切換 ----------
let trayH = 0; function layout() { const e = $('play').classList.contains('art') ? $('artbar') : $('tray'); trayH = view == 'play' ? e.offsetHeight : 0; if (trayH && e == $('tray')) $('play').style.setProperty('--tray', trayH + 'px') } const lro = new ResizeObserver(layout); lro.observe($('play')); lro.observe($('tray'));
function go(v) { after = null; freeze = 0; V.st.zoom = 0; $('shotFx').className = ''; $('shotFx').style.opacity = ''; $('play').classList.remove('shot'); view = v; app.dataset.view = v; V.st.mode = v; hold = null; setSteam(false); stirring = false; snd.stopAll(); V.st.pour = null; $('play').classList.remove('art'); V.setCup(v == 'result' ? cupKind : 'glass'); layout(); if (v == 'home') home() }
function home() { S = fresh(); V.clearPieces(); V.st.T = 5; [['brown', 12], ['milk', 34], ['espresso', 20], ['whip', 14]].forEach(([k, v]) => { S.n[k] = v; S.L.push({ k, c: ING[k].color, v }) }); for (let i = 0; i < 27; i++) V.drop(ING.boba, 1); for (let i = 0; i < 4; i++) V.drop(ING.ice, 1); S.n.ice = 4; S.n.boba = 27; for (let i = 0; i < 40; i++) V.drop(ING.cocoap, 1); V.drop(ING.oslice, 1); redraw();
  $('cntR').textContent = `${Object.keys(save.r).length} / ${RECIPES.length}`; $('cntW').textContent = `${Object.keys(save.w).length} / ${WEIRD.length}`; $('cntM').textContent = `${save.mine.length} / 10`; $('shopSub').textContent = save.shop.day > 1 || save.shop.money ? `第 ${save.shop.day} 天，存款 ${save.shop.money} 元` : '接單、收錢、升級你的店'; sndUi() }
function sndUi() { tipUi(); $('buzHome').hidden = false; $('buzHome').disabled = !touch; $('buzHome').textContent = !touch ? '震動：手機才有' : save.buzz ? '震動：開' : '震動：關'; $('bSnd').innerHTML = ico(save.mute ? 'off' : 'on'); $('sndHome').textContent = save.mute ? '開啟聲音' : '全部靜音'; $('musHome').textContent = save.music ? '關閉音樂' : '開啟音樂'; $('musHome').hidden = save.mute; bgm.pump() }
function pickTarget() { const left = RECIPES.filter(r => !save.r[r.id]); return left.length ? left[Math.floor(rnd(Math.min(left.length, Object.keys(save.r).length ? 4 : 1)))] : RECIPES[Math.floor(rnd(RECIPES.length))] }
function explore(r) { if (mode != 'explore') streak = 0; mode = 'explore'; target = r || pickTarget(); begin(); $('guest').innerHTML = ''; $('pat').hidden = true; ticket() }
function begin() { go('play'); streakUi(); needKey = ''; autoTab = null; clearCup(); setTab(save.tip ? ING[Object.keys(target.need)[0]].tab : 0); needs(); layout() }
// 經營
function openDay() { mode = 'shop'; streak = 0; biz = { i: 0, sum: 0, tips: 0, ok: 0, lost: 0, sc: [] }; nextGuest() }
function nextGuest() { if (biz.i >= 6) return closeDay(); biz.i++; const pool = RECIPES.slice(0, Math.min(RECIPES.length, 4 + save.shop.day * 2)); let r; do r = pool[Math.floor(rnd(pool.length))]; while (r == target && pool.length > 1); target = r; biz.bean = save.shop.day >= 3 && r.need.espresso && Math.random() < .5 ? Object.keys(BEANS)[Math.floor(rnd(3))] : null; biz.g = GUESTS[Math.floor(rnd(GUESTS.length))]; biz.max = biz.left = (52 + Object.keys(r.need).length * 6) * (1 + up('sofa') * .15) * Math.max(.6, 1.08 - save.shop.day * .03); begin(); $('guest').innerHTML = guestSvg(biz.g); $('pat').hidden = false; $('tkNo').textContent = `${biz.g.name}（${biz.i} / 6）`; $('tkName').textContent = r.name; if (biz.bean) $('tkName').insertAdjacentHTML('beforeend', `<em>指定${BEANS[biz.bean].name}</em>`); pop(biz.g.say.length < 12 ? biz.g.say : '歡迎光臨'); snd.ding() }
function closeDay() { const s = save.shop, rent = 80 + s.day * 25, net = biz.sum + biz.tips - rent, avg = biz.sc.length ? biz.sc.reduce((a, b) => a + b, 0) / 6 : 0; s.money = Math.max(0, s.money + net); s.stars = [...(s.stars || []), +(avg / 20).toFixed(1)].slice(-30); const d = s.day; s.day++; store(); go('home'); shopDlg({ d, rent, net, avg }); biz = null }
function shopDlg(led) { const s = save.shop; dlg(led ? `第 ${led.d} 天打烊` : '開店準備', (led ? `<div class="led"><div>飲品收入<b>${led.net + led.rent - bizT()}</b></div><div>小費<b>${bizT()}</b></div><div>房租水電<b>−${led.rent}</b></div><div>今日評價<b>${(led.avg / 20).toFixed(1)} 星</b></div></div>` : `<p>一天六位客人。照點單做，越快越好喝，小費越多。做錯不收錢，等太久客人會走。連續踩中完美萃取，小費會往上加。${s.day >= 3 ? '有些客人會指定豆子，選對小費多五成，選錯沒有小費。' : '第三天起，會有客人指定豆子。'}</p>`) + `<h3>存款 ${s.money} 元</h3>${save.best ? `<p>最高連續完美 ${save.best} 次</p>` : ''}` + UPGRADES.map(u => { const l = up(u.id), c = u.cost * (l + 1); return `<div class="up"><span>${u.name}${u.max > 1 ? `　${l} / ${u.max}` : ''}<small>${u.desc}</small></span><button data-up="${u.id}" ${l >= u.max || s.money < c ? 'disabled' : ''}>${l >= u.max ? '已滿級' : c + ' 元'}</button></div>` }).join('') + `<button class="go" id="openDay">第 ${s.day} 天開門</button>`); shopDlg.led = led;
  $('dlg').querySelectorAll('[data-up]').forEach(b => b.onclick = () => { const u = UPGRADES.find(u => u.id == b.dataset.up); s.money -= u.cost * (up(u.id) + 1); s.up[u.id] = up(u.id) + 1; store(); snd.ding(); shopDlg(led); home() }); $('openDay').onclick = () => { $('dlg').close(); askTip(openDay) } }
let tipsKeep = 0; const bizT = () => { if (biz) tipsKeep = biz.tips; return tipsKeep };

function serve() {
  if (V.st.air) return; endHold(true); const j = judge(); last = j; let name, desc, tag; const fresh1 = j.best ? !save.r[j.best.r.id] : j.w && !save.w[j.w.id];
  if (j.best) { const r = j.best.r; name = (j.best.extra.length ? j.best.extra.slice(0, 2).map(k => ING[k].name).join('') + '風味' : '') + r.name; desc = r.desc; tag = fresh1 ? '找回新配方！' : '飲品單'; save.r[r.id] = Math.max(save.r[r.id] || 0, j.score) } else if (j.w) { name = j.w.name; desc = j.w.desc; tag = fresh1 ? '歪樓新發現！' : '歪樓飲品'; save.w[j.w.id] = 1 } else { const k = Object.keys(S.n).sort((a, b) => S.n[b] - S.n[a]); name = ING[k[0]].name + (k[1] ? ING[k[1]].name : '') + '特調'; desc = '菜單上沒有這杯。客人喝了兩口，陷入沉思。'; tag = '自創特調' }
  const free = freeMix(); let w = target && !free && !(j.best && j.best.r == target && j.score >= 92) ? why(target) : [];
  if (mode == 'shop') { const ok = j.best && j.best.r == target; if (ok) { const beanOk = Object.keys(S.beans).every(k => k == biz.bean), pay = Math.round(target.price * (1 + up('sign') * .1) * (.5 + j.score / 200)), tip = Math.round(target.price * .4 * (j.score / 100) * (biz.left / biz.max) * (up('cat') ? 2 : 1) * mult() * (biz.bean ? (beanOk ? 1.5 : 0) : 1)); biz.sum += pay; biz.tips += tip; biz.ok++; biz.sc.push(j.score); tag = `${biz.g.name}付了 ${pay} 元，小費 ${tip} 元` + (biz.bean && !beanOk ? '' : streak ? `（${streak} 連擊 ×${mult().toFixed(1)}）` : ''); if (biz.bean) w = [beanOk ? `豆子選對了，小費多五成` : `客人要${BEANS[biz.bean].name}，豆子不對沒有小費`, ...w] } else { biz.sc.push(5); tag = `${biz.g.name}：「這不是我點的。」沒收到錢` } }
  store(); go('result'); V.st.orbit = .35; V.st.pitch = S.art ? .35 : 0; $('grade').textContent = j.grade; $('rTag').textContent = tag; $('rName').textContent = name; $('rScore').textContent = j.score + ' 分' + (j.best && j.perf ? '　完美萃取' : '') + (j.best && S.silk ? '　絲絨奶泡' : '') + (S.art ? `　拉花：${S.art.name}` : ''); $('rDesc').textContent = desc; $('rBars').innerHTML = [['比例', j.q], ['溫度', j.tq], ['手藝', j.craft]].map(([n, v]) => `<div>${n} ${Math.round(v * 100)}<i><u style="width:${v * 100}%"></u></i></div>`).join(''); $('rWhy').textContent = w.length ? (mode == 'shop' || save.r[target.id] ? `「${target.name}」` : '點單那杯') + '：' + w.join('、') : ''; $('rAgain').textContent = mode == 'shop' ? (biz.i >= 6 ? '打烊結帳' : '下一位客人') : '再做一杯'; $('rBack').hidden = mode == 'shop'; $('rSave').disabled = false; $('rSave').textContent = '收進私房'; cupsUi(); V.st.T = j.T; j.best && j.score >= 65 ? snd.ding() : snd.bad(); buzz(j.best && j.score >= 80 ? [40, 50, 90] : 40);
}
const CUPS = { glass: '玻璃', white: '白瓷', blue: '藍釉', pink: '粉釉' };
function cupsUi() { $('cups').innerHTML = Object.entries(CUPS).map(([k, n]) => `<button data-c="${k}" class="${k == cupKind ? 'on' : ''}">${n}</button>`).join('') }

// ---------- 視窗 ----------
function dlg(t, h) { const d = $('dlg'); d.classList.remove('small'); d.querySelector('h2').textContent = t; d.querySelector('.db').innerHTML = h; d.querySelector('.db').scrollTop = 0; if (!d.open) d.showModal() }
const amt = r => Object.keys(r.need).map(k => ING[k].name).join('、');
function book() { dlg(`飲品單 ${Object.keys(save.r).length} / ${RECIPES.length}`, `<div class="grid">${RECIPES.map(r => { const g = save.r[r.id]; return `<div class="it ${g ? '' : 'no'}">${g ? drinkSvg(r) : '<svg viewBox="0 0 76 90"><path d="M15 12h46l-6 70q-17 5-34 0z" fill="#cdbfae"/><text x="38" y="57" text-anchor="middle" font-size="28" fill="#fffdf5">？</text></svg>'}${g ? r.name : '？？？？'}<small>${g ? '最高 ' + g + ' 分' : HOW[r.temp] + '，' + Object.keys(r.need).length + ' 種材料'}</small><button class="d" data-r="${r.id}">${g ? '再做' : '挑戰'}</button></div>` }).join('')}</div>`); $('dlg').querySelectorAll('[data-r]').forEach(b => b.onclick = () => { $('dlg').close(); if (mode == 'shop' && biz && view != 'home') return; explore(RECIPES.find(r => r.id == b.dataset.r)) }) }
function weird() { dlg(`歪樓單 ${Object.keys(save.w).length} / ${WEIRD.length}`, `<div class="grid">${WEIRD.map(w => save.w[w.id] ? `<div class="it">${w.name}<small>${w.desc}</small></div>` : `<div class="it no">？？？？<small>提示：${w.hint}</small></div>`).join('')}</div>`) }
function mine() { dlg('私房配方', save.mine.length ? `<div class="grid">${save.mine.map((m, i) => `<div class="it"><img alt="" src="${esc(m.img)}"><input id="mine${i}" maxlength="12" aria-label="名稱" value="${esc(m.name)}"><small>${esc(Object.keys(m.n).map(k => ING[k] ? ING[k].name : '').join('、'))}</small><button class="d" data-x="${i}">移除</button></div>`).join('')}</div>` : '<p>還沒有私房配方。出杯後按「收進私房」，可以收十杯，還能改名。</p>'); $('dlg').querySelectorAll('input').forEach((e, i) => e.oninput = () => { save.mine[i].name = e.value; store() }); $('dlg').querySelectorAll('[data-x]').forEach(b => b.onclick = () => { save.mine.splice(b.dataset.x, 1); store(); mine(); if (view == 'home') $('cntM').textContent = `${save.mine.length} / 10` }) }
function help() { dlg('玩法說明', `<h3>配方探索</h3><p>點單上的飲品失傳了，只剩材料。按住食材就一直倒，藍線走滿就是份量剛好。做對了會收進飲品單，亂做也有歪樓單可以收。</p><h3>提示</h3><p>杯子左邊的按鈕可以隨時開關。開著會列出材料、份量和下一步；關掉就只剩點單，沒找回的配方會變成自由調配，全靠自己試。</p><h3>手勢</h3><p>在杯子上往上甩：甩杯，還在空中再甩就是連甩。<br>在杯子上來回畫圈：攪拌。分層飲品千萬別攪。<br>鍵盤：空白鍵甩杯，S 攪拌。</p><h3>萃取</h3><p>按住「濃縮」，指針會越衝越快。在金色區放開就算成功，踩中緊貼紅區的白線是完美萃取，會加分；太早會酸，太晚會焦。金色區每次的位置都不一樣。</p><h3>連擊與豆子</h3><p>連續完美會累積連擊，營業時每連一次小費多兩成，最多兩倍。踩進金色區不算失手，太酸或燒焦就歸零。</p><p>淺焙：指針衝得快，完美加 7 分。<br>中焙：最穩定，完美加 5 分。<br>深焙：金色區很窄，完美加 8 分。</p><h3>溫度</h3><p>熱飲按住「蒸氣」加熱，越接近「剛好」升溫越快。奶類在 57 到 72 度最好喝，一口氣停在白線上就是絲絨奶泡，多加 5 分。超過 72 度奶泡會塌，加點冰的奶降溫才救得回來。</p><h3>拉花</h3><p>熱飲加了奶泡就能拉花。同一點分幾次倒，會一層推一層變成鬱金香；左右晃著倒會變蕨葉；最後用拉花針直直劃一刀收尾。越對稱分數越高。</p><h3>開店營業</h3><p>一天六位客人，照點單出杯。品質影響收入，速度影響小費，賺的錢拿來升級設備。</p><p><br>進度存在這個瀏覽器裡，換裝置不會跟著走。</p><button class="go" id="musTog" style="background:#1f6f8b">${save.music ? '關閉' : '開啟'}背景音樂</button><button class="go" id="tipTog">${save.tip ? '關閉' : '開啟'}提示</button><button class="go" id="wipe" style="background:#2d1512">清除全部進度</button>`); $('tipTog').onclick = () => { setTip(!save.tip); help() }; $('musTog').onclick = () => { save.music = !save.music; store(); sndUi(); $('musTog').textContent = (save.music ? '關閉' : '開啟') + '背景音樂' }; let sure = 0; $('wipe').onclick = e => { if (!sure++) { e.target.textContent = '再按一次就真的清除'; return } save = { r: {}, w: {}, mine: [], shop: { day: 1, money: 0, up: {}, stars: [] }, mute: save.mute, music: save.music, tip: true, bean: 'mid', best: 0, buzz: true }; store(); $('dlg').close(); go('home') } }

// ---------- 事件 ----------
const holdOn = (el, f, g) => { el.addEventListener('pointerdown', e => { if (e.button) return; const r = f(e); if (r !== false) { try { el.setPointerCapture(e.pointerId) } catch (x) { } } }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(n, g); el.addEventListener('contextmenu', e => e.preventDefault()) };
holdOn($('items'), e => { const b = e.target.closest('[data-k]'); if (!b) return false; startHold(b.dataset.k) }, () => endHold());
$('items').addEventListener('click', e => { const r = e.target.closest('[data-bean]'); if (r) { if (hold || save.bean == r.dataset.bean) return; save.bean = r.dataset.bean; store(); setTab(0); needs(); snd.clink(); const f = $('items').querySelector('.beans .on'); if (e.detail == 0) f.focus(); return } if (e.detail == 0) { const b = e.target.closest('[data-k]'); if (b) { startHold(b.dataset.k); if (hold && hold.shot) hold.auto = true; else { if (hold) hold.min = .6; endHold() } } } });
holdOn($('bSteam'), () => setSteam(true), letSteam); holdOn($('bStir'), () => { stirring = true }, () => { if (stirring) { stirring = false; needs() } });
$('bToss').onclick = toss; $('bArt').onclick = openArt; $('bClear').onclick = () => { if (V.st.air) return; endHold(true); snd.whoosh(); clearCup() }; $('bServe').onclick = serve;
$('tabs').onclick = e => { const b = e.target.closest('button'); if (b) setTab(+b.dataset.t) }; $('need').onclick = e => { const b = e.target.closest('button'); if (b) { setTab(ING[b.dataset.k].tab); const q = $('items').querySelector(`[data-k=${b.dataset.k}]`); q && q.classList.add('hl') } };
$('bTip').onclick = () => { setTip(!save.tip); pop(save.tip ? '提示開啟' : '提示關閉') }; $('buzHome').onclick = () => { save.buzz = !save.buzz; store(); sndUi(); buzz(60) }; $('tipHome').onclick = () => setTip(!save.tip); $('tip').onclick = () => { setTip(false); pop('提示關閉') };
let g = null; stage.addEventListener('pointerdown', e => { stage.setPointerCapture(e.pointerId); g = { x: e.clientX, y: e.clientY, h: [[e.timeStamp, e.clientY]], done: false }; if (V.st.mode == 'art') { ap = V.pick(e.clientX, e.clientY); cur = null; if (tool == 'pour') snd.loop('pour', 'bandpass', 700, .08) } });
stage.addEventListener('pointermove', e => { if (!g) return; const dx = e.clientX - g.x, dy = e.clientY - g.y; if (V.st.mode == 'art') { const n = V.pick(e.clientX, e.clientY); if (n && ap && tool == 'pin') { const m = Math.max(1, Math.ceil(Math.hypot(n[0] - ap[0], n[1] - ap[1]) / .025)); for (let i = 0; i < m; i++) { const a = [0, 1].map(k => ap[k] + (n[k] - ap[k]) * i / m), b = [0, 1].map(k => ap[k] + (n[k] - ap[k]) * (i + 1) / m); pin(a, b) } } ap = n } else if (view == 'result') { V.st.orbit -= dx * .008; V.st.pitch = clamp(V.st.pitch + dy * .005, -.3, 1.1) } else if (view == 'play') { g.h.push([e.timeStamp, e.clientY]); while (g.h.length && e.timeStamp - g.h[0][0] > 130) g.h.shift(); if (!g.done && g.h[0][1] - e.clientY > 55) { g.done = true; toss() } else if (!g.done && Math.abs(dx) > 1) stir(Math.min(.02, Math.hypot(dx, dy) * .0011)); if (dy > 6) g.done = false } g.x = e.clientX; g.y = e.clientY });
for (const n of ['pointerup', 'pointercancel']) stage.addEventListener(n, () => { g = null; ap = cur = null; if (V.st.mode == 'art') snd.stop('pour'); if (view == 'play') needs() });
addEventListener('keydown', e => { if (view != 'play' || $('dlg').open || V.st.mode == 'art') return; if (e.code == 'Space' && !(document.activeElement && document.activeElement.closest('button'))) { e.preventDefault(); if (!e.repeat) toss() } if (e.key == 's') { stir(.05); if (!e.repeat) needs() } }); addEventListener('blur', () => { endHold(true); steaming && setSteam(false); stirring = false });
$('tPour').onclick = () => { tool = 'pour'; toolUi() }; $('tPin').onclick = () => { tool = 'pin'; toolUi() }; $('tRedo').onclick = () => { S.polys = []; S.artUsed = 0; S.art = null; redraw(); $('artMsg').textContent = '重新來過，奶泡補滿了。' }; $('tDone').onclick = closeArt;
$('goExplore').onclick = () => askTip(() => explore()); $('goShop').onclick = () => shopDlg(); $('goBook').onclick = $('bBook').onclick = book; $('goWeird').onclick = weird; $('goMine').onclick = mine; $('goHelp').onclick = help; $('dx').onclick = () => $('dlg').close();
$('bBook').innerHTML = ico('book'); $('bHome').innerHTML = ico('home'); $('bHome').onclick = () => { biz = null; mode = 'explore'; go('home') }; $('rBack').onclick = () => go('home'); $('bSnd').onclick = $('sndHome').onclick = () => { save.mute = !save.mute; if (save.mute) snd.stopAll(); store(); sndUi() };
$('musHome').onclick = () => { save.music = !save.music; store(); sndUi() };
$('rAgain').onclick = () => mode == 'shop' ? nextGuest() : explore(); $('cups').onclick = e => { const b = e.target.closest('button'); if (b) { cupKind = b.dataset.c; V.setCup(cupKind); cupsUi() } };
$('rSave').onclick = () => { if (save.mine.length >= 10) { $('rSave').textContent = '已滿十杯'; return } save.mine.push({ name: $('rName').textContent, n: S.n, img: V.photo() }); store(); $('rSave').textContent = '已收藏'; $('rSave').disabled = true };

// ---------- 主迴圈 ----------
let prev = 0, slow = 0, freeze = 0;
function step(dt) {
  if (hold) { const h = hold; h.t += dt; if (h.shot) shotStep(h, dt); else if (LIQ.includes(h.i.kind)) { add(h.i.id, rate(h.i) * dt); snd.freq('pour', 600 + vol() * 9); if (h.up && h.t >= h.min) endHold(true) } else { h.acc += dt; if (h.acc > (h.i.kind == 'dust' ? .4 : .22)) { h.acc = 0; solid(h.i) } } }
  if (steaming) steamStep(dt); if (S.scald && view == 'play') collapse(dt); if (stirring) stir(dt * .55);
  if (V.st.mode == 'art') artStep(dt); if (view == 'play') { V.st.T = temp(); dial(dt); slow += dt; if (slow > .15) { slow = 0; if (hold || steaming || V.st.stir > 0) { needs() } $('bArt').hidden = !canArt() || !!V.st.air }
    if (mode == 'shop' && biz && !$('dlg').open) { biz.left -= dt; $('pat').firstElementChild.style.transform = `scaleX(${clamp(biz.left / biz.max)})`; if (biz.left <= 0) { biz.lost++; biz.sc.push(0); snd.bad(); const n = biz.g.name; nextGuest(); if (biz) pop(n + '等到走了') } } }
  if (freeze > 0) { freeze -= dt; V.tick(dt * .04, trayH) } else V.tick(dt, trayH);
}
function frame(t) { const dt = Math.min(.05, (t - prev) / 1000 || .016); prev = t; step(dt); requestAnimationFrame(frame) }
// 版本更新時保留正在做的那一杯
const hot = window.claude && window.claude.hot;
function boot(d) { go('home'); if (d && d.view == 'play' && d.target && d.mode == 'explore') { explore(RECIPES.find(r => r.id == d.target)); S = { ...fresh(), ...d.S }; for (const k in S.n) if (!LIQ.includes(ING[k].kind)) for (let i = 0; i < S.n[k] * (ING[k].kind == 'dust' ? 20 : 1); i++) V.drop(ING[k], 1); redraw(); needs() } requestAnimationFrame(frame) }
if (hot && hot.snapshot) hot.snapshot(() => ({ view, mode, target: target && target.id, S }));
if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data);
window.__cafe = { get hold() { return hold }, get needle() { return needle }, step, snd, bgm, get S() { return S }, get view() { return view }, get target() { return target }, get biz() { return biz }, judge, explore, startHold, endHold, serve };
}
