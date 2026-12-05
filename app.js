const app = document.getElementById('app');
const $ = id => document.getElementById(id);
const STEPS = [
  { tab: 'About me', tool: '💧', name: 'Watering can' },
  { tab: 'Strengths & challenges', tool: '🧪', name: 'Fertilizer' },
  { tab: 'Goals', tool: '☀️', name: 'Sunlight' },
  { tab: 'Who I want to be', tool: '🌸', name: 'Bloom charm' },
  { tab: 'Reflection', tool: '📝', name: 'Plant tag' }
];
const SKY = ['#f6a56b', '#f8c985', '#a9dcf4', '#86cdf5', '#6dbcf3', '#69b6f0'];
const TIME = ['6:00 am', '7:40 am', '9:20 am', '11:00 am', '12:40 pm', '2:00 pm'];
const DARK = [.35, .25, .1, 0, 0, 0];
const NAMES = { carnation: 'Carnation', tulip: 'Tulip', sunflower: 'Sunflower', orchid: 'Orchid', lily: 'Lily' };
const PAL = { y: '#ffd23f', o: '#ff9a2e', b: '#6b3f17', k: '#3b210c', w: '#fff', h: '#8a5a2b', s: '#f1c27d', r: '#e03c4a', v: '#3b6fc4', e: '#111', G: '#3f8f34', L: '#5cc24f', T: '#7a4a1e' };
const SPR = {
  carnation: ['.p.p.p.p.', 'pppplpppp', 'ppldpplpp', 'pppppdppp', 'plppdpppp', 'pppdppplp', '.ppppppp.', '..p.p.p..', '...GGG...'],
  tulip: ['.p.....p.', '.pp.p.pp.', '.ppppppp.', 'pppplpppp', 'ppplpppdp', 'pppppppdp', '.ppppddp.', '..ppppp..', '...ppp...'],
  sunflower: ['..yyyyy..', '.yyyoyyy.', 'yyybbbyyy', 'yybkbkbyy', 'oybbbbbyo', 'yybkbkbyy', 'yyybbbyyy', '.yyyoyyy.', '..yyyyy..'],
  orchid: ['.pp...pp.', 'ppppppppp', 'pllppplpp', '.ppdyddp.', '..pdyydp.', '...pddp..', '....pp...'],
  lily: ['p...p...p', '.pp.p.pp.', '..ppppp..', 'pppoppppp', '.pppyppp.', '.ppoypop.', '..ppppp..', '...ppp...']
};
const FARMER = ['..hhhhhh..', '.hhhhhhhh.', '..ssssss..', '..sesses..', '..ssssss..', '..rrrrrr..', '.rrrrrrrr.', '.rvvvvvvr.', '..vvvvvv..', '..vv..vv..', '..kk..kk..'];
const HEN = ['..rr....', '.wwww...', '.wwkwoo.', '.wwwww..', 'wwwwww..', '.wwww...', '..o.o...'];
const TREE = ['...GGGGG...', '..GGLLLGG..', '.GGLLLLLGG.', 'GGLLLLLLLGG', 'GLLLLLLLLLG', 'GGLLLLLLLGG', '.GGGLLLGGG.', '..GGGGGGG..', '....TTT....', '....TTT....', '....TTT....'];
const W = 1280, H = 900, K = .42;
const MMW = 240, MMH = 169, MK = MMW / W;
const PLOTS = [{ x: 260, y: 230 }, { x: 1030, y: 230 }, { x: 640, y: 400 }, { x: 260, y: 660 }, { x: 1030, y: 660 }];
const TREES = [[60, 80], [130, 300], [60, 520], [110, 780], [1220, 90], [1190, 400], [1230, 560], [1190, 820], [450, 120], [830, 110], [330, 800], [820, 800], [450, 420], [390, 330], [760, 300], [160, 420]];
const PATHS = [{ x: 630, y: 450, w: 20, h: 400 }, { x: 250, y: 550, w: 790, h: 20 }, { x: 250, y: 250, w: 20, h: 420 }, { x: 1020, y: 250, w: 20, h: 420 }, { x: 498, y: 790, w: 20, h: 60 }, { x: 498, y: 830, w: 152, h: 20 }];
const HOUSE = { x: 460, y: 716, w: 96, h: 74 }, POND = { x: 830, y: 360, w: 140, h: 80 };
const SOLIDS = [HOUSE, POND, ...PLOTS.map(p => ({ x: p.x - 34, y: p.y - 16, w: 68, h: 34 })), ...TREES.map(t => ({ x: t[0] - 5, y: t[1] - 6, w: 10, h: 6 }))];
const FL = ['#ff6f91', '#fff', '#ffd23f', '#c77dff'];
const KM = { ArrowLeft: 'left', a: 'left', A: 'left', ArrowRight: 'right', d: 'right', D: 'right', ArrowUp: 'up', w: 'up', W: 'up', ArrowDown: 'down', s: 'down', S: 'down' };

const prog = [0, 0, 0, 0, 0];
const grew = [-9, -9, -9, -9, -9];
const P = { x: 640, y: 834, fx: 1, mv: false };
const keys = {};
const parts = [];
const rings = [];
let goal = -1;
let shk = 0, bgc = null, sunG = null, lowFx = false, fxq = 1, slow = 0, errOnce = false, mmT = 0, lastNear = -1, lastTarget = null;
const glowG = [];
const BFC = ['#ff6f91', '#ffd23f', '#c77dff', '#fff', '#ff9ecb'];
const bflies = [...Array(5)].map((_, i) => ({ x: 200 + i * 230, y: 150 + (i * 173) % 600, a: i * 1.9, c: BFC[i] }));
const fq = n => Math.max(1, Math.round(n * (lowFx ? .4 : fxq)));
const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };
const onPath = (x, y) => PATHS.some(p => x > p.x - 2 && x < p.x + p.w + 2 && y > p.y - 2 && y < p.y + p.h + 2);
const flies = [...Array(16)].map((_, i) => ({ x: (i * 211 + 90) % W, y: (i * 137 + 60) % H, p: i * 1.7 }));
const hens = [{ x: 380, y: 760 }, { x: 560, y: 620 }, { x: 760, y: 700 }].map(h => ({ ...h, vx: 0, vy: 0, t: 0, f: 1 }));
const leaves = [...Array(12)].map((_, i) => ({ x: i * 53 % 400, y: i * 37 % 300, v: 10 + i % 4 * 5 }));
let mode = null, cur = null, tab = 0, readIdx = 0, popNow = false, mute = false, tw = null, ac = null;
let cv, ctx, mm, mmx, Z = 2, camx = 0, camy = 0, raf = 0, last = 0, running = false;
let jv = { x: 0, y: 0 }, target = null, near = -1, paused = false, helpSeen = false, won = false, fwUntil = 0, ovProg = 0, time = 0, dustT = 0, stuck = 0;

const li = a => a.map(x => `<li>${x}</li>`).join('');
const gold = d => d * 150 + (d === 5 ? 250 : 0);
const hearts = d => [...Array(5)].map((_, i) => `<span class="${i < d ? '' : 'off'}">♥</span>`).join('');
const sky = x => `--sk:${SKY[x]};--sx:${8 + x * 17}%;--sy:${78 - x * 13}px;--dk:${DARK[x]}`;
function pushP(o) { if (parts.length < (lowFx ? 120 : 320)) parts.push(o); }
const isTouch = () => (typeof matchMedia === 'function' && matchMedia('(pointer:coarse)').matches) || 'ontouchstart' in window;

function rects(rows, u, c) {
  return rows.map((r, j) => [...r].map((ch, i) => {
    const a = `x="${i * u}" y="${j * u}" width="${u}" height="${u}"`;
    if (ch === 'd') return `<rect ${a} fill="${c}"/><rect ${a} fill="#000" opacity=".3"/>`;
    if (ch === 'l') return `<rect ${a} fill="${c}"/><rect ${a} fill="#fff" opacity=".4"/>`;
    const f = ch === 'p' ? c : PAL[ch];
    return f ? `<rect ${a} fill="${f}"/>` : '';
  }).join('')).join('');
}
const sprite = (rows, u) => `<svg viewBox="0 0 ${rows[0].length * u} ${rows.length * u}" width="${rows[0].length * u}" height="${rows.length * u}" shape-rendering="crispEdges">${rects(rows, u, '#000')}</svg>`;
const hen = () => `<div class="hen">${sprite(HEN, 4)}</div>`;

function ambient() {
  const clouds = [0, 1, 2].map(i => `<i class="cloud" style="top:${10 + i * 30}px;animation-duration:${50 + i * 20}s;animation-delay:-${i * 17}s"></i>`).join('');
  const birds = [0, 1].map(i => `<i class="bird" style="top:${30 + i * 34}px;--t:${22 + i * 9}s;animation-delay:-${i * 11}s"></i>`).join('');
  const lv = [0, 1, 2, 3, 4].map(i => `<i class="leaf" style="left:${8 + i * 20}%;animation-duration:${7 + i * 2}s;animation-delay:-${i * 3}s"></i>`).join('');
  return clouds + birds + lv;
}

function beep(f, type = 'square', dur = .15, vol = .05) {
  if (mute) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = f; g.gain.value = vol;
    o.connect(g); g.connect(ac.destination); o.start();
    g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + dur);
    o.stop(ac.currentTime + dur);
  } catch (e) {}
}
const jingle = n => n.forEach((f, i) => setTimeout(() => beep(f, 'triangle', .24, .07), i * 100));
const STEP = isTouch() ? 2 : 1;
function toggleMute(b) { mute = !mute; b.textContent = mute ? '🔇' : '🔊'; beep(660); }

function plant(s, m, cls = '') {
  const sp = SPR[m.type], u = s === 5 ? 7 : 6, Wd = sp[0].length * u, Ht = sp.length * u;
  const h = [0, 22, 44, 64, 70, 72][s], top = 124 - h;
  let o = `<svg class="${cls}" viewBox="0 0 120 160" shape-rendering="crispEdges" role="img" aria-label="${m.name}'s ${NAMES[m.type]}, growth stage ${s} of 5">`;
  o += `<rect x="14" y="124" width="92" height="28" fill="${s ? '#5a3a17' : '#8a5a2b'}"/>`;
  o += [0, 1, 2, 3].map(i => `<rect x="14" y="${128 + i * 7}" width="92" height="2" fill="#000" opacity=".2"/>`).join('');
  if (s < 4) o += `<rect x="42" y="14" width="36" height="36" fill="none" stroke="${m.color}" stroke-width="2" stroke-dasharray="4 4" opacity=".8"/>`;
  o += `<g class="${popNow ? 'grow' : ''}"><g class="sway">`;
  if (s === 0) o += `<rect x="56" y="122" width="8" height="6" fill="#3b210c"/>`;
  else {
    o += `<rect x="57" y="${top}" width="6" height="${h}" fill="#3f9e3a"/><rect x="61" y="${top}" width="2" height="${h}" fill="#2f7d2c"/>`;
    o += `<rect x="43" y="${124 - h * .4 | 0}" width="14" height="6" fill="#5cc24f"/><rect x="63" y="${124 - h * .65 | 0}" width="14" height="6" fill="#5cc24f"/>`;
    if (s >= 2) o += `<rect x="47" y="${124 - h * .7 | 0}" width="10" height="6" fill="#4aa83f"/><rect x="63" y="${124 - h * .22 | 0}" width="10" height="6" fill="#4aa83f"/>`;
  }
  if (s === 3) o += `<rect x="51" y="${top - 14}" width="18" height="18" fill="#5cc24f"/><rect x="55" y="${top - 10}" width="10" height="12" fill="${m.color}"/>`;
  if (s >= 4) o += `<g transform="translate(${60 - Wd / 2} ${top - Ht + 8})">${rects(sp, u, m.color)}</g>`;
  return o + '</g></g></svg>';
}

function body(i, m) {
  return [
    `<p><b>${m.name}</b>: ${m.basics}</p><h4>I believe</h4><ul>${li(m.beliefs)}</ul><h4>My roles</h4><div class="chips">${m.roles.map(r => `<span>${r}</span>`).join('')}</div>`,
    `<h4>Strengths</h4><ul>${li(m.strengths)}</ul><h4>Weeds I'm pulling</h4><ul class="weed">${li(m.challenges)}</ul>`,
    `<ul>${li(m.goals)}</ul>`,
    `<p>${m.future}</p>`,
    `<blockquote>“${m.quote}”</blockquote><p>${m.reflection}</p>`
  ][i];
}

function type(el) {
  if (!el) return;
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n = [];
  while (w.nextNode()) n.push(w.currentNode);
  const t = n.map(x => x.textContent);
  n.forEach(x => x.textContent = '');
  let i = 0, j = 0;
  clearInterval(tw);
  tw = setInterval(() => {
    if (i >= n.length) { clearInterval(tw); return; }
    j += STEP; n[i].textContent = t[i].slice(0, j);
    if (j >= t[i].length) { i++; j = 0; }
  }, 16);
  el.onclick = () => { clearInterval(tw); n.forEach((x, k) => x.textContent = t[k]); };
}

function fx(ch, n, cls, c, cx = 50, sp = 45, off = 0) {
  const l = document.querySelector('.fx');
  if (!l) return;
  if (n > 1) n = fq(n);
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span');
    s.textContent = Array.isArray(ch) ? ch[Math.random() * ch.length | 0] : ch;
    s.className = cls;
    const col = Array.isArray(c) ? c[i % c.length] : c;
    s.style.cssText = `--x:${cx + (Math.random() * 2 - 1) * sp}%;--r:${Math.random() * 80 - 40}px;--bx:${Math.random() * 400 - 200}px;--by:${Math.random() * 260 - 150}px;animation-delay:${off + Math.random() * .5}s;${col ? 'color:' + col : ''}`;
    s.onanimationend = () => s.remove();
    setTimeout(() => s.remove(), 4500);
    l.append(s);
  }
}

function add(c, t, style) {
  const sc = document.querySelector('.scene');
  if (!sc) return;
  const e = document.createElement('div');
  e.className = c;
  if (t) e.textContent = t;
  if (style) e.style.cssText = style;
  e.onanimationend = () => e.remove();
  setTimeout(() => e.remove(), 4500);
  sc.append(e);
}

function popup(html, cls, host) {
  const t = document.createElement('div');
  t.className = cls + ' panel';
  t.innerHTML = html;
  t.onanimationend = () => t.remove();
  setTimeout(() => t.remove(), 3600);
  (host && document.querySelector(host) || document.body).append(t);
}

function effect(i) {
  const m = MEMBERS[cur], fm = document.querySelector('.farmer'), sc = document.querySelector('.scene'), c = m.color;
  fm.classList.add('doing');
  fm.onanimationend = () => fm.classList.remove('doing');
  add('swing', STEPS[i].tool);
  if (i === 0) {
    add('rain'); add('ripple');
    fx('▮', 30, 'fall rd', '#4aa8ff', 50, 14);
    fx('•', 16, 'splash', '#bfe6ff', 50, 10, .9);
    jingle([523, 659]);
  }
  if (i === 1) {
    fx('✚', 14, 'rise', '#7bdc5a', 50, 25); fx('■', 16, 'rise', '#8a5a2b', 50, 20); fx('🌿', 5, 'burst');
    fx('✦', 12, 'spark', '#b6f27a', 50, 18);
    jingle([440, 554, 659]);
  }
  if (i === 2) {
    add('warm'); add('beam');
    fx('✦', 18, 'spark', '#ffe14d', 50, 20); fx('✦', 10, 'rise', '#fff3a0', 50, 25);
    jingle([523, 659, 784]);
  }
  if (i === 3) {
    add('flash', '', `--c:${c}`); add('ring'); add('ring ring2', '', `--c:${c}`);
    fx('■', 36, 'burst', c); fx('✺', 10, 'burst', '#ffd23f'); fx('✿', 10, 'burst');
    fx(['✿', '❀'], 16, 'petal', c, 50, 45);
    fx('🦋', 3, 'flyby');
    sc.classList.add('shake');
    setTimeout(() => sc.classList.remove('shake'), 700);
    jingle([523, 659, 784, 1047]);
  }
  if (i === 4) {
    fx('❤', 10, 'rise', '#e03c4a'); fx('★', 10, 'rise', '#ffd23f');
    fx('■', 44, 'confetti', [c, '#ffd23f', '#fff', '#4aa8e0', '#7bdc5a'], 50, 48);
    fx('✦', 14, 'spark', '#fff3a0', 50, 28);
    add('rainbow'); fx('🦋', 4, 'flyby');
    add('flash', '', `--c:${c}`);
    jingle([659, 784, 988, 1319]);
    popup('Fully bloomed!<br>Bonus +250g', 'toast');
  }
  fx(`+${i === 4 ? 400 : 150}g`, 1, 'rise float');
  popup(`<span class="ic">${STEPS[i].tool}</span><div><b>${STEPS[i].tab}</b><br>unlocked!</div>`, 'item', '.scene');
}

function topbar(extra = '') {
  const sw = mode === 'read'
    ? `<button class="btn" onclick="farm(readIdx)" aria-label="Game mode">🎮<span class="lb"> Game mode</span></button>`
    : `<button class="btn" onclick="readView(${cur === null ? Math.max(0, near) : cur})" aria-label="Read mode">📖<span class="lb"> Read mode</span></button>`;
  return `<div class="hud"><button class="btn" onclick="start()" aria-label="Menu">⌂<span class="lb"> Menu</span></button>${sw}<button class="btn" onclick="toggleMute(this)" aria-label="Toggle sound">${mute ? '🔇' : '🔊'}</button>${extra}</div>`;
}

function pop(e, c) {
  for (let i = 0; i < 6; i++) {
    const s = document.createElement('span');
    s.className = 'pop'; s.textContent = i % 2 ? '♥' : '✿';
    s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;color:${c};--dx:${(Math.random() - .5) * 120}px;--dy:${-40 - Math.random() * 70}px`;
    s.onanimationend = () => s.remove();
    setTimeout(() => s.remove(), 1500);
    document.body.append(s);
  }
  beep(660 + Math.random() * 300, 'triangle', .1, .04); buzz(8);
}

function start() {
  stopLoop();
  mode = null; cur = null;
  app.innerHTML = `<div class="home">${ambient()}<div class="wrap center"><div class="sign title"><h1>${EXHIBIT.title}</h1></div><p class="sub">${EXHIBIT.subtitle}</p><p class="sub">Choose how to explore</p>
  <div class="modes"><button class="mode" onclick="farm()"><span>🎮</span><b>Game mode</b><small>Walk the map and plant each flower</small></button><button class="mode" onclick="readView(0)"><span>📖</span><b>Read mode</b><small>See everything at once</small></button></div>
  <div class="row5">${MEMBERS.map(m => `<div class="dance" onpointerdown="pop(event,'${m.color}')">${plant(5, m)}</div>`).join('')}${[...Array(8)].map((_, i) => `<i class="glint" style="left:${6 + i * 12}%;top:${i * 37 % 70}%;animation-delay:-${(i * .4).toFixed(1)}s">✦</i>`).join('')}</div></div>${hen()}</div>`;
  window.scrollTo(0, 0);
}

function readView(i) {
  stopLoop();
  mode = 'read'; cur = null; readIdx = i;
  const m = MEMBERS[i];
  app.innerHTML = `<div class="home">${ambient()}<div class="wrap">${topbar()}<div class="tabs">${MEMBERS.map((x, k) => `<button class="tab${k === i ? ' on' : ''}" onclick="readView(${k})">${x.name}</button>`).join('')}</div>
  <div class="panel head"><div class="por"><div class="photo" style="--b:0px">Photo<img loading="lazy" decoding="async" src="photos/${m.photo}" alt="${m.name}" onerror="this.remove()"></div></div><div><h2>${m.name}</h2><p>${NAMES[m.type]}</p></div><div class="bloom">${plant(5, m)}</div></div>
  ${STEPS.map((s, k) => `<section class="panel card"><h3>${s.tab}</h3>${body(k, m)}</section>`).join('')}</div></div>`;
  window.scrollTo(0, 0);
}

const total = () => prog.reduce((a, b) => a + b, 0);
const bloomed = () => prog.filter(x => x === 5).length;

function updateHud() {
  const h = $('mhud');
  if (!h) return;
  h.innerHTML = topbar(`<div class="panel">🌸 ${bloomed()}/5</div><div class="panel">💰 ${prog.reduce((a, d) => a + gold(d), 0)}g</div>${won ? '<button class="btn" onclick="wall()">🏆 Garden</button>' : ''}`);
}

function farm(i) {
  mode = 'game'; cur = null; paused = false; target = null; near = -1;
  if (i !== undefined) { P.x = PLOTS[i].x; P.y = PLOTS[i].y + 46; }
  const touch = isTouch();
  const help = `<div class="help panel" id="help"><b>How to play</b><p>${touch ? 'Drag the joystick to walk. Stand next to a flower plot and tap the A button.' : 'Walk with WASD or the arrow keys. Stand next to a flower plot and press E.'} A yellow arrow points to the next flower. You can also tap or click the map or minimap to walk there.</p><button class="btn" onclick="hideHelp()">Got it</button></div>`;
  app.innerHTML = `<div class="world${touch ? ' touch' : ''}"><canvas id="cv"></canvas><div class="mhud" id="mhud"></div><canvas id="mm" class="mm" width="240" height="169"></canvas><div class="joy" id="joy"><div class="knob" id="knob"></div></div><button class="act" id="act" disabled><b>A</b><small></small></button>${helpSeen ? '' : help}<div class="ov" id="ov" hidden></div></div>`;
  cv = $('cv'); mm = $('mm'); mmx = mm.getContext('2d', { alpha: false });
  fxq = isTouch() ? .7 : 1; lowFx = false; errOnce = false; shk = 0; lastNear = -1; lastTarget = null;
  sizeCanvas();
  bindWorld();
  updateHud();
  setNear(-1, true);
  startLoop();
}

function hideHelp() { helpSeen = true; const h = $('help'); if (h) h.remove(); }

function sizeCanvas() {
  Z = innerWidth < 1000 ? 2 : 3;
  cv.width = Math.ceil(innerWidth / Z);
  cv.height = Math.ceil(innerHeight / Z);
  ctx = cv.getContext('2d', { alpha: false });
  ctx.imageSmoothingEnabled = false;
  const vw = cv.width, vh = cv.height;
  sunG = ctx.createRadialGradient(vw * .9, -vh * .05, 4, vw * .9, -vh * .05, Math.max(vw, vh) * .85);
  sunG.addColorStop(0, 'rgba(255,248,190,.55)'); sunG.addColorStop(.4, 'rgba(255,240,170,.18)'); sunG.addColorStop(1, 'rgba(255,240,170,0)');
}

function resetKnob() { const k = $('knob'); if (k) k.style.transform = 'translate(-50%,-50%)'; jv = { x: 0, y: 0 }; }

function bindWorld() {
  const joy = $('joy');
  let jid = null;
  const upd = e => {
    const r = joy.getBoundingClientRect(), R = r.width / 2 * .7;
    let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    const d = Math.hypot(dx, dy);
    if (d > R) { dx *= R / d; dy *= R / d; }
    jv = { x: dx / R, y: dy / R };
    $('knob').style.transform = `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px))`;
  };
  joy.onpointerdown = e => { jid = e.pointerId; joy.setPointerCapture(jid); upd(e); };
  joy.onpointermove = e => { if (e.pointerId === jid) upd(e); };
  joy.onpointerup = joy.onpointercancel = e => { if (e.pointerId === jid) { jid = null; resetKnob(); } };
  joy.onlostpointercapture = () => { jid = null; resetKnob(); };
  $('act').onclick = () => { if (near >= 0 && !paused) openPlot(near); };
  mm.onpointerdown = e => {
    if (paused) return;
    e.preventDefault();
    const r = mm.getBoundingClientRect();
    const wx = (e.clientX - r.left) / r.width * W, wy = (e.clientY - r.top) / r.height * H;
    target = { x: Math.max(16, Math.min(W - 16, wx)), y: Math.max(16, Math.min(H - 8, wy)), open: -1 };
    stuck = 0;
  };
  cv.onpointerdown = e => {
    if (paused) return;
    const r = cv.getBoundingClientRect();
    const wx = camx + (e.clientX - r.left) * cv.width / r.width, wy = camy + (e.clientY - r.top) * cv.height / r.height;
    const hit = PLOTS.findIndex(p => Math.hypot(wx - p.x, wy - (p.y - 20)) < 44);
    target = hit >= 0 ? { x: PLOTS[hit].x, y: PLOTS[hit].y + 46, open: hit } : { x: Math.max(16, Math.min(W - 16, wx)), y: Math.max(16, Math.min(H - 8, wy)), open: -1 };
    stuck = 0;
  };
}

function setNear(n, force) {
  if (n === near && !force) return;
  near = n;
  const a = $('act');
  if (!a) return;
  a.disabled = n < 0;
  a.querySelector('small').textContent = n < 0 ? '' : prog[n] === 0 ? 'Plant' : prog[n] === 5 ? 'Visit' : 'Tend';
}

function openPlot(i) {
  paused = true; cur = i; target = null;
  keys.left = keys.right = keys.up = keys.down = false;
  resetKnob();
  hideHelp();
  tab = Math.max(0, prog[i] - 1);
  ovProg = prog[i];
  const ov = $('ov');
  ov.hidden = false;
  ov.classList.remove('show');
  void ov.offsetWidth;
  ov.classList.add('show');
  view();
  ov.scrollTop = 0;
  beep(523);
  buzz(12);
}

function closeOv() {
  const i = cur;
  clearInterval(tw);
  $('ov').hidden = true;
  cur = null; paused = false; target = null;
  if (i !== null && prog[i] > ovProg) {
    grew[i] = time;
    shk = prog[i] === 5 ? 1 : .5;
    burst(PLOTS[i].x, PLOTS[i].y - 30, [MEMBERS[i].color, '#ffd23f', '#fff'], prog[i] === 5 ? 60 : 36);
    ring(PLOTS[i].x, PLOTS[i].y, MEMBERS[i].color);
    setTimeout(() => ring(PLOTS[i].x, PLOTS[i].y, '#fff'), 160);
  }
  if (!won && prog.every(x => x === 5)) {
    won = true; fwUntil = time + 9;
    popup('Garden complete!<br>Everyone has bloomed', 'toast');
    jingle([523, 659, 784, 1047, 1319]);
  }
  updateHud();
  setNear(near, true);
}

function wall() {
  paused = true;
  const ov = $('ov');
  ov.hidden = false;
  ov.innerHTML = `<div class="home"><div class="wrap"><div class="hud"><button class="btn" onclick="closeWall()">◀ Map</button></div><div class="sign title"><h1>Garden complete</h1></div><p class="sub">Everyone bloomed. Here are our favorite words.</p>${MEMBERS.map(m => `<section class="panel card"><h3>${m.name}: ${NAMES[m.type]}</h3><blockquote>“${m.quote}”</blockquote></section>`).join('')}</div></div>`;
}
function closeWall() { $('ov').hidden = true; paused = false; }

function view() {
  const ov = $('ov'), y = ov.scrollTop;
  const m = MEMBERS[cur], d = prog[cur], pd = popNow ? d - 1 : d;
  const extra = `<button class="btn" onclick="closeOv()">◀ Map</button><div class="panel">🕒 ${TIME[d]}</div><div class="panel">💰 ${gold(d)}g</div><div class="panel hearts">${hearts(d)}</div>`;
  const tufts = [6, 22, 41, 63, 80, 93].map((x, i) => `<i class="tuft" style="left:${x}%;bottom:${10 + (i * 17) % 50}px"></i>`).join('');
  const scene = `<div class="scene" style="${sky(pd)}"><div class="sun"></div>${d === 5 ? `<div class="aura" style="--c:${m.color}"></div>` : ''}${ambient()}<div class="fence"></div><div class="ground">${tufts}</div>${hen()}<div class="farmer">${sprite(FARMER, 4)}</div>${plant(d, m, 'pl')}${d >= 3 ? '<span class="bf" style="left:18%;top:45%">🦋</span><span class="bf" style="left:72%;top:30%;animation-delay:-2s">🦋</span>' : ''}${d === 5 ? '<span class="twk" style="left:38%;top:20%">✨</span><span class="twk" style="left:60%;top:14%;animation-delay:-.6s">✨</span><span class="twk" style="left:50%;top:34%;animation-delay:-1s">✨</span>' : ''}<div class="fx"></div></div>`;
  const tabs = STEPS.map((s, i) => `<button class="tab${i === tab && d ? ' on' : ''}" ${i >= d ? 'disabled' : ''} onclick="tab=${i};view()">${i < d ? '' : '🔒 '}${s.tab}</button>`).join('');
  const say = d ? body(tab, m) : '<p>You plant the seed in the soil. Press the glowing slot below to water it and start the story!</p>';
  const photo = `<div class="por"><div class="photo" style="--b:${(5 - d) * 2}px">Photo<img loading="lazy" decoding="async" src="photos/${m.photo}" alt="${m.name}" onerror="this.remove()"></div><b>${m.name}</b><br><small>${NAMES[m.type]}</small></div>`;
  const quests = `<aside class="panel quests"><h3>Quests</h3><ul>${STEPS.map((s, i) => `<li class="${i < d ? 'done' : ''}">${i < d ? '☑' : '☐'} ${s.name}</li>`).join('')}</ul></aside>`;
  let main = `<div class="tabs">${tabs}</div><div class="row"><div class="panel dlg">${photo}<div class="say">${say}</div></div>${quests}</div>`;
  if (d === 5) main += `<section class="panel slider"><h3>Now ↔ Becoming</h3><div class="two"><div id="a">${plant(0, m)}</div><div id="b" style="opacity:0">${plant(5, m)}</div></div><input type="range" min="0" max="100" value="0" aria-label="Slide from who I am now to who I want to be" oninput="slide(this.value)"><div class="lbl"><span>Now</span><span>Becoming</span></div><p id="msg">${m.basics}</p></section>`;
  const bar = `<div class="tip">${d < 5 ? 'Use: ' + STEPS[d].name : 'All tended!'}</div><div class="bar">${STEPS.map((s, i) => `<button class="slot ${i < d ? 'ok' : i === d ? 'go' : ''}" ${i !== d ? 'disabled' : ''} onclick="care()" aria-label="${s.name}"><small>${i + 1}</small>${i < d ? '✔' : s.tool}</button>`).join('')}</div>`;
  ov.innerHTML = `<div class="home"><div class="wrap">${topbar(extra)}${scene}${main}</div></div>${bar}`;
  ov.scrollTop = y;
  if (popNow) {
    const sc = document.querySelector('.scene');
    requestAnimationFrame(() => requestAnimationFrame(() => sc.setAttribute('style', sky(d))));
  }
}

function care() {
  if (mode !== 'game' || cur === null) return;
  const i = prog[cur];
  if (i > 4) return;
  prog[cur]++;
  buzz(i === 4 ? [30, 40, 60] : 18);
  tab = i;
  popNow = true;
  view();
  popNow = false;
  effect(i);
  type(document.querySelector('.say'));
  $('ov').scrollTo({ top: 0, behavior: 'smooth' });
}

function slide(v) {
  const m = MEMBERS[cur];
  $('a').style.opacity = 1 - v / 100;
  $('b').style.opacity = v / 100;
  $('msg').textContent = v < 50 ? m.basics : m.future;
}

const blocked = (x, y) => x < 14 || x > W - 14 || y < 14 || y > H - 6 || SOLIDS.some(s => x + 5 > s.x && x - 5 < s.x + s.w && y > s.y && y - 5 < s.y + s.h);

function ring(x, y, c) { rings.push({ x, y, r: 4, l: 1, c }); }

function burst(x, y, cols, n) {
  n = fq(n);
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28, v = 30 + Math.random() * 60;
    pushP({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 30, l: 1, c: cols[i % cols.length], g: 1, s: 3, k: i % 4 === 0 });
  }
}

function update(dt) {
  time += dt;
  shk = Math.max(0, shk - dt * 3);
  if (paused) return;
  if (target !== lastTarget) { if (target) ring(target.x, target.y, '#fff'); lastTarget = target; }
  let ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0) + jv.x, iy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0) + jv.y;
  const m = Math.hypot(ix, iy);
  if (m > .15) { target = null; if (m > 1) { ix /= m; iy /= m; } }
  else if (target) { const dx = target.x - P.x, dy = target.y - P.y, d = Math.hypot(dx, dy); if (d < 3) target = null; else { ix = dx / d; iy = dy / d; } }
  if (!target && m <= .15) { ix = 0; iy = 0; }
  const spd = 72, ox = P.x, oy = P.y;
  if (!blocked(P.x + ix * spd * dt, P.y)) P.x += ix * spd * dt;
  if (!blocked(P.x, P.y + iy * spd * dt)) P.y += iy * spd * dt;
  const moved = Math.hypot(P.x - ox, P.y - oy);
  P.mv = moved > .05;
  if (Math.abs(ix) > .1) P.fx = ix > 0 ? 1 : -1;
  if (target && moved < spd * dt * .2) { stuck += dt; if (stuck > .5) { target = null; stuck = 0; } } else stuck = 0;
  let n = -1, best = 56;
  PLOTS.forEach((p, i) => { const d = Math.hypot(P.x - p.x, P.y - (p.y + 8)); if (d < best) { best = d; n = i; } });
  setNear(n);
  goal = goalPlot();
  if (n !== lastNear) { if (n >= 0) { ring(PLOTS[n].x, PLOTS[n].y, '#fff3a0'); beep(784, 'triangle', .08, .04); buzz(8); } lastNear = n; }
  if (target && target.open >= 0 && n === target.open) { const o = n; target = null; openPlot(o); return; }
  if (P.mv) { dustT -= dt; if (dustT <= 0) { dustT = .12; pushP({ x: P.x - P.fx * 4, y: P.y - 1, vx: -P.fx * 8, vy: -10, l: .8, c: onPath(P.x, P.y) ? '#d8b46a' : '#b6ec6a', g: 0, s: 2 }); } }
  hens.forEach(h => {
    h.t -= dt;
    if (h.t <= 0) { h.t = 1 + Math.random() * 2; if (Math.random() < .4) { h.vx = h.vy = 0; } else { const a = Math.random() * 6.28; h.vx = Math.cos(a) * 14; h.vy = Math.sin(a) * 14; } }
    const nx = h.x + h.vx * dt, ny = h.y + h.vy * dt;
    if (!blocked(nx, ny)) { h.x = nx; h.y = ny; } else { h.vx = -h.vx; h.vy = -h.vy; }
    if (h.vx) h.f = h.vx > 0 ? 1 : -1;
    if (Math.hypot(P.x - h.x, P.y - h.y) < 22 && Math.random() < dt * 2) pushP({ x: h.x, y: h.y - 16, vx: (Math.random() - .5) * 6, vy: -18, l: 1, c: '#ff6f91', g: 0, s: 3, k: true });
  });
  if (time < fwUntil && Math.random() < dt * 3) burst(camx + 40 + Math.random() * (cv.width - 80), camy + 30 + Math.random() * 120, ['#ff6f91', '#ffd23f', '#4aa8e0', '#fff', '#7bdc5a'], 24);
  PLOTS.forEach((p, i) => {
    if (prog[i] === 5) {
      if (Math.random() < dt * 2.5 * fxq) pushP({ x: p.x + Math.random() * 44 - 22, y: p.y - 24 + Math.random() * 10, vx: (Math.random() - .5) * 8, vy: -14 - Math.random() * 10, l: 1.2, c: Math.random() < .5 ? MEMBERS[i].color : '#fff3a0', g: 0, s: 2, k: true });
      if (Math.random() < dt * .9 * fxq) pushP({ x: p.x + Math.random() * 30 - 15, y: p.y - 40, vx: 12 + Math.random() * 8, vy: 6, l: 2.2, c: MEMBERS[i].color, g: .12, s: 3 });
    } else if (near === i && Math.random() < dt * 4) pushP({ x: p.x + Math.random() * 50 - 25, y: p.y + 8, vx: 0, vy: -16 - Math.random() * 8, l: .9, c: '#fff3a0', g: 0, s: 2, k: true });
  });
  for (let i = rings.length - 1; i >= 0; i--) { const r = rings[i]; r.r += 70 * dt; r.l -= dt * 1.3; if (r.l <= 0) rings.splice(i, 1); }
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    p.l -= dt * 1.1; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 90 * dt * p.g;
    if (p.l <= 0) parts.splice(i, 1);
  }
  leaves.forEach(l => { l.x += l.v * dt * .6; l.y += l.v * dt; if (l.y > cv.height) { l.y = -4; l.x = Math.random() * cv.width; } if (l.x > cv.width) l.x = 0; });
}

function spr(rows, x, y, u, c, flip) {
  const w = rows[0].length;
  for (let j = 0; j < rows.length; j++) for (let i = 0; i < w; i++) {
    const ch = rows[j][i];
    if (ch === '.') continue;
    const px = x + (flip ? w - 1 - i : i) * u, py = y + j * u;
    if (ch === 'd' || ch === 'l') {
      ctx.fillStyle = c; ctx.fillRect(px, py, u, u);
      ctx.globalAlpha = ch === 'd' ? .3 : .4; ctx.fillStyle = ch === 'd' ? '#000' : '#fff'; ctx.fillRect(px, py, u, u);
      ctx.globalAlpha = 1;
    } else { ctx.fillStyle = ch === 'p' ? c : PAL[ch]; ctx.fillRect(px, py, u, u); }
  }
}

function plantC(x, y, s, m, i) {
  const sp = SPR[m.type], u = s === 5 ? 7 : 6, Wd = sp[0].length * u, Ht = sp.length * u;
  const h = [0, 22, 44, 64, 70, 72][s], top = 124 - h;
  const g = time - grew[i], pop = g >= 0 && g < .7 ? Math.sin(g / .7 * Math.PI) * .25 : 0;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.sin(time * 1.5 + i) * .03);
  ctx.scale(K * (1 - pop * .3), K * (1 + pop));
  ctx.translate(-60, -124);
  if (s < 4) { ctx.strokeStyle = m.color; ctx.globalAlpha = .8; ctx.lineWidth = 2; ctx.setLineDash([4, 4]); ctx.strokeRect(42, 14, 36, 36); ctx.setLineDash([]); ctx.globalAlpha = 1; }
  if (s === 0) { ctx.fillStyle = '#3b210c'; ctx.fillRect(56, 120, 8, 6); if (Math.floor(time * 3) % 2) { ctx.fillStyle = '#ffe14d'; ctx.fillRect(66, 108, 4, 4); ctx.fillRect(50, 100, 4, 4); } }
  else {
    ctx.fillStyle = '#3f9e3a'; ctx.fillRect(57, top, 6, h);
    ctx.fillStyle = '#2f7d2c'; ctx.fillRect(61, top, 2, h);
    ctx.fillStyle = '#5cc24f'; ctx.fillRect(43, 124 - h * .4 | 0, 14, 6); ctx.fillRect(63, 124 - h * .65 | 0, 14, 6);
    if (s >= 2) { ctx.fillStyle = '#4aa83f'; ctx.fillRect(47, 124 - h * .7 | 0, 10, 6); ctx.fillRect(63, 124 - h * .22 | 0, 10, 6); }
  }
  if (s === 3) { ctx.fillStyle = '#5cc24f'; ctx.fillRect(51, top - 14, 18, 18); ctx.fillStyle = m.color; ctx.fillRect(55, top - 10, 10, 12); }
  if (s >= 4) spr(sp, 60 - Wd / 2, top - Ht + 8, u, m.color);
  ctx.restore();
}

function drawPlot(i) {
  const p = PLOTS[i], m = MEMBERS[i], s = prog[i];
  ctx.fillStyle = '#7a4a1e'; ctx.fillRect(p.x - 36, p.y - 18, 72, 38);
  ctx.fillStyle = s ? '#5a3a17' : '#8a5a2b'; ctx.fillRect(p.x - 32, p.y - 14, 64, 30);
  ctx.fillStyle = 'rgba(0,0,0,.2)';
  for (let k = 0; k < 4; k++) ctx.fillRect(p.x - 32, p.y - 10 + k * 7, 64, 2);
  if (near === i) { const pu = .5 + .5 * Math.sin(time * 5); ctx.globalAlpha = .22 + .2 * pu; ctx.fillStyle = '#fff3a0'; ctx.beginPath(); ctx.ellipse(p.x, p.y + 2, 46 + pu * 4, 26 + pu * 2, 0, 0, 6.28); ctx.fill(); ctx.globalAlpha = 1; }
  if (s === 5) { const g = glowG[i] || (glowG[i] = (() => { const q = ctx.createRadialGradient(0, 0, 2, 0, 0, 48); q.addColorStop(0, m.color + '88'); q.addColorStop(1, m.color + '00'); return q; })()); ctx.save(); ctx.translate(p.x, p.y - 30); ctx.fillStyle = g; ctx.fillRect(-50, -50, 100, 100); ctx.restore(); }
  plantC(p.x, p.y - 6, s, m, i);
  ctx.font = '8px "Pixelify Sans",monospace';
  ctx.textAlign = 'center';
  const tw2 = Math.ceil(ctx.measureText(m.name).width) + 10;
  ctx.fillStyle = '#3b210c'; ctx.fillRect(p.x - tw2 / 2 - 2, p.y + 21, tw2 + 4, 14);
  ctx.fillStyle = '#b5772f'; ctx.fillRect(p.x - tw2 / 2, p.y + 23, tw2, 10);
  ctx.fillStyle = '#fff4d6'; ctx.fillText(m.name, p.x, p.y + 31);
  for (let k = 0; k < 5; k++) { ctx.fillStyle = k < s ? '#e03c4a' : '#5a3a17'; ctx.fillRect(p.x - 15 + k * 7, p.y + 38, 5, 5); }
  if (s === 5) for (let k = 0; k < 3; k++) { ctx.globalAlpha = Math.max(0, Math.sin(time * 2 + k * 2)); ctx.fillStyle = '#fff3a0'; ctx.fillRect(p.x - 26 + k * 26, p.y - 62 - k % 2 * 10, 3, 3); ctx.globalAlpha = 1; }
  if (s >= 3) for (let b = 0; b < 2; b++) {
    const bx = p.x + Math.cos(time * .8 + i + b * 3) * 38, by = p.y - 44 + Math.sin(time * 1.3 + i + b * 2) * 14, f = Math.floor(time * 8 + b) % 2;
    ctx.fillStyle = m.color; ctx.fillRect(bx - 3, by - (f ? 2 : 0), 3, 3 + (f ? 0 : 1)); ctx.fillRect(bx + 1, by - (f ? 2 : 0), 3, 3 + (f ? 0 : 1));
    ctx.fillStyle = '#3b210c'; ctx.fillRect(bx, by, 1, 3);
  }
  if (near === i) { ctx.font = '12px "Pixelify Sans",monospace'; ctx.fillStyle = '#fff3a0'; ctx.fillText('▼', p.x, p.y - 74 + Math.sin(time * 8) * 3); }
}

function drawHouse() {
  const x = HOUSE.x, y = HOUSE.y;
  ctx.fillStyle = '#d9a05b'; ctx.fillRect(x, y + 24, 96, 50);
  ctx.fillStyle = 'rgba(0,0,0,.12)';
  for (let k = 0; k < 6; k++) ctx.fillRect(x, y + 32 + k * 8, 96, 2);
  for (let r = 0; r < 6; r++) { ctx.fillStyle = r === 5 ? '#7d2214' : '#a3321f'; ctx.fillRect(x + 48 - (12 + r * 9), y + r * 4, 24 + r * 18, 4); }
  ctx.fillStyle = '#7a4a1e'; ctx.fillRect(x + 70, y - 8, 10, 16);
  ctx.fillStyle = '#6b3f17'; ctx.fillRect(x + 40, y + 44, 16, 30);
  ctx.fillStyle = '#ffe14d'; ctx.fillRect(x + 52, y + 58, 2, 2);
  [[x + 8, y + 36], [x + 74, y + 36]].forEach(([wx, wy]) => { ctx.fillStyle = '#7a4a1e'; ctx.fillRect(wx, wy, 14, 14); ctx.fillStyle = '#9fd6f2'; ctx.fillRect(wx + 2, wy + 2, 10, 10); ctx.fillStyle = '#7a4a1e'; ctx.fillRect(wx + 6, wy + 2, 2, 10); });
  ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(x, y + 74, 96, 3);
}

function drawPond() {
  const { x, y } = POND;
  ctx.fillStyle = '#3a8ac0'; ctx.fillRect(x + 6, y - 4, 128, 88); ctx.fillRect(x - 4, y + 6, 148, 68);
  ctx.fillStyle = '#4aa8e0'; ctx.fillRect(x + 10, y, 120, 80); ctx.fillRect(x, y + 10, 140, 60);
  ctx.fillStyle = '#8fd3ff';
  for (let k = 0; k < 5; k++) ctx.fillRect(x + 14 + k * 24 + Math.sin(time * 2 + k) * 4, y + 14 + k % 3 * 20, 10, 2);
  ctx.fillStyle = '#5cc24f'; ctx.fillRect(x + 100, y + 50, 10, 8); ctx.fillRect(x + 30, y + 24, 8, 6);
  for (let k = 0; k < 2; k++) { const ph = Math.max(0, (time * .5 + k * .5) % 1); ctx.globalAlpha = (1 - ph) * .6; ctx.strokeStyle = '#d6f0ff'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(x + 70 + (k ? 25 : -20), y + 42 + (k ? 8 : -6), ph * 22, ph * 9, 0, 0, 6.28); ctx.stroke(); }
  ctx.fillStyle = '#fff';
  for (let k = 0; k < 4; k++) { ctx.globalAlpha = Math.max(0, Math.sin(time * 3 + k * 1.7)) * .8; ctx.fillRect(x + 16 + (k * 37) % 110, y + 12 + (k * 23) % 54, 3, 2); }
  ctx.globalAlpha = 1;
}

function goalPlot() {
  let best = -1, bd = 1e9;
  PLOTS.forEach((p, i) => { if (prog[i] < 5) { const d = Math.hypot(P.x - p.x, P.y - (p.y + 46)); if (d < bd) { bd = d; best = i; } } });
  return best;
}

function drawGuide() {
  if (goal < 0 || near === goal) return;
  const g = PLOTS[goal], dx = g.x - P.x, dy = g.y + 46 - P.y;
  if (Math.hypot(dx, dy) < 70) return;
  const a = Math.atan2(dy, dx), r = 26 + Math.sin(time * 6) * 2.5;
  ctx.save();
  ctx.translate(P.x, P.y - 12);
  ctx.rotate(a);
  ctx.fillStyle = '#fff2a8';
  for (let k = 1; k <= 2; k++) { ctx.globalAlpha = .75 - k * .25 + .2 * Math.sin(time * 6 - k); ctx.fillRect(r - 6 - k * 7, -2, 4, 4); }
  ctx.globalAlpha = 1;
  ctx.beginPath(); ctx.moveTo(r + 11, 0); ctx.lineTo(r - 3, -9); ctx.lineTo(r, 0); ctx.lineTo(r - 3, 9); ctx.closePath();
  ctx.fillStyle = '#fff2a8'; ctx.fill();
  ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.strokeStyle = '#3b210c'; ctx.stroke();
  ctx.restore();
}

function buildBG() {
  bgc = document.createElement('canvas'); bgc.width = W; bgc.height = H;
  const g = bgc.getContext('2d');
  for (let ty = 0; ty < H / 16; ty++) for (let tx = 0; tx < W / 16; tx++) {
    const h = (tx * 73 + ty * 151) % 11, px = tx * 16, py = ty * 16;
    g.fillStyle = (tx + ty) & 1 ? '#82c648' : '#7abe40'; g.fillRect(px, py, 16, 16);
    if (h === 0) { g.fillStyle = '#a3e060'; g.fillRect(px + 4, py + 8, 2, 2); g.fillRect(px + 6, py + 6, 2, 2); g.fillRect(px + 8, py + 8, 2, 2); }
    if (h === 1 && (tx + ty) % 3 === 0) { g.fillStyle = FL[(tx + ty) % 4]; g.fillRect(px + 5, py + 5, 3, 3); g.fillStyle = '#ffe14d'; g.fillRect(px + 6, py + 6, 1, 1); }
  }
  PATHS.forEach(p => { g.fillStyle = '#c9a35c'; g.fillRect(p.x - 2, p.y - 2, p.w + 4, p.h + 4); g.fillStyle = '#d8b46a'; g.fillRect(p.x, p.y, p.w, p.h); });
  g.fillStyle = '#7a4a1e';
  g.fillRect(0, 0, W, 8); g.fillRect(0, H - 8, W, 8); g.fillRect(0, 0, 8, H); g.fillRect(W - 8, 0, 8, H);
  g.fillStyle = '#b5772f';
  for (let k = 0; k < W; k += 24) { g.fillRect(k, 0, 6, 12); g.fillRect(k, H - 12, 6, 12); }
  for (let k = 0; k < H; k += 24) { g.fillRect(0, k, 12, 6); g.fillRect(W - 12, k, 12, 6); }
  g.fillStyle = 'rgba(255,240,180,.12)'; g.fillRect(0, 0, W, H);   // warm sunny tint, baked once
}

function draw() {
  const vw = cv.width, vh = cv.height;
  camx = Math.round(Math.max(0, Math.min(Math.max(0, W - vw), P.x - vw / 2)));
  camy = Math.round(Math.max(0, Math.min(Math.max(0, H - vh), P.y - vh / 2)));
  if (!bgc) buildBG();
  const sx = shk > 0 ? Math.round((Math.random() * 2 - 1) * shk * 4) : 0, sy = shk > 0 ? Math.round((Math.random() * 2 - 1) * shk * 4) : 0;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#7abe40'; ctx.fillRect(0, 0, vw, vh);
  ctx.translate(-camx + sx, -camy + sy);
  const dw = Math.min(vw, W - camx), dh = Math.min(vh, H - camy);
  ctx.drawImage(bgc, camx, camy, dw, dh, camx, camy, dw, dh);   // static ground is pre-rendered once
  drawPond();
  const ents = [];
  if (HOUSE.x + HOUSE.w > camx && HOUSE.x < camx + vw && HOUSE.y + HOUSE.h > camy - 20 && HOUSE.y < camy + vh) ents.push({ y: HOUSE.y + HOUSE.h, f: drawHouse });
  TREES.forEach(t => {
    if (t[0] < camx - 24 || t[0] > camx + vw + 24 || t[1] < camy || t[1] > camy + vh + 40) return;
    ents.push({ y: t[1], f: () => { ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(t[0] - 12, t[1] - 3, 24, 5); spr(TREE, t[0] - 16, t[1] - 33, 3); } });
  });
  PLOTS.forEach((p, i) => {
    if (p.x < camx - 60 || p.x > camx + vw + 60 || p.y < camy - 80 || p.y > camy + vh + 60) return;
    ents.push({ y: p.y + 16, f: () => drawPlot(i) });
  });
  hens.forEach(h => ents.push({ y: h.y, f: () => spr(HEN, h.x - 8, h.y - 14, 2, '#000', h.f < 0) }));
  ents.push({
    y: P.y, f: () => {
      const by = P.mv && Math.floor(time * 10) % 2 ? -1 : 0;
      ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(P.x - 8, P.y - 2, 16, 3);
      spr(FARMER, P.x - 10, P.y - 22 + by, 2, '#000', P.fx < 0);
    }
  });
  ents.sort((a, b) => a.y - b.y).forEach(e => e.f());
  if (target) { const r = 4 + Math.abs(Math.sin(time * 6)) * 3; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.strokeRect(target.x - r, target.y - r, r * 2, r * 2); }
  rings.forEach(r => { ctx.globalAlpha = Math.max(0, r.l) * .8; ctx.strokeStyle = r.c; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(r.x, r.y + 6, Math.max(0, r.r), Math.max(0, r.r * .45), 0, 0, 6.28); ctx.stroke(); });
  parts.forEach(p => {
    ctx.globalAlpha = Math.max(0, p.l); ctx.fillStyle = p.c;
    if (p.k) { ctx.fillRect(p.x - 1, p.y, 3, 1); ctx.fillRect(p.x, p.y - 1, 1, 3); }   // little 4-point sparkle
    else ctx.fillRect(p.x, p.y, p.s, p.s);
  });
  bflies.forEach(b => {
    const x = b.x + Math.sin(time * .5 + b.a) * 70 + Math.cos(time * .31 + b.a * 2) * 40, y = b.y + Math.sin(time * .7 + b.a * 1.3) * 40 + Math.cos(time * .4 + b.a) * 25;
    if (x < camx - 10 || x > camx + vw + 10 || y < camy - 10 || y > camy + vh + 10) return;
    const f = Math.floor(time * 10 + b.a * 3) % 2;
    ctx.globalAlpha = 1; ctx.fillStyle = b.c;
    ctx.fillRect(x - 4, y - (f ? 3 : 0), 3, 3 + (f ? 0 : 2)); ctx.fillRect(x + 1, y - (f ? 3 : 0), 3, 3 + (f ? 0 : 2));
    ctx.fillStyle = '#3b210c'; ctx.fillRect(x, y - 1, 1, 4);
  });
  if (!lowFx) flies.forEach(f => {
    const x = f.x + Math.sin(time * .6 + f.p) * 14, y = f.y + Math.cos(time * .8 + f.p * 1.3) * 10;
    if (x < camx - 10 || x > camx + vw + 10 || y < camy - 10 || y > camy + vh + 10) return;
    const a = .35 + .5 * Math.max(0, Math.sin(time * 2 + f.p));
    ctx.fillStyle = '#fffbd0'; ctx.globalAlpha = a * .3; ctx.fillRect(x - 3, y - 3, 7, 7); ctx.globalAlpha = a; ctx.fillRect(x - 1, y - 1, 3, 3);
  });
  ctx.globalAlpha = 1;
  drawGuide();
  ctx.globalAlpha = 1;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = sunG; ctx.fillRect(0, 0, vw, vh);
  if (!lowFx) {
    for (let k = 0; k < 3; k++) {                                   // sun shafts
      const x0 = vw * (.35 + k * .22) + Math.sin(time * .3 + k * 2) * 12;
      ctx.globalAlpha = .07 + .03 * Math.sin(time * .6 + k); ctx.fillStyle = '#fffbe0';
      ctx.beginPath(); ctx.moveTo(x0, 0); ctx.lineTo(x0 + 26, 0); ctx.lineTo(x0 - vh * .45 + 26, vh); ctx.lineTo(x0 - vh * .45 - 10, vh); ctx.closePath(); ctx.fill();
    }
    ctx.globalAlpha = 1; ctx.fillStyle = 'rgba(40,80,40,.07)';       // drifting cloud shadows
    for (let k = 0; k < 3; k++) {
      const cx = ((time * 7 * (1 + k * .4) + k * vw * .5) % (vw + 260)) - 130;
      ctx.beginPath(); ctx.ellipse(cx, vh * (.2 + k * .3), 90 + k * 20, 34 + k * 8, 0, 0, 6.28); ctx.fill();
    }
  }
  if (time < fwUntil) {                                              // rainbow when the whole garden has bloomed
    const ra = Math.max(0, Math.min(1, (fwUntil - time) / 2, (time - (fwUntil - 9)) / 1.5)) * .45, R = Math.min(vw * .6, vh * .7);
    ['#ff5a5a', '#ffa63d', '#ffe14d', '#6dd04a', '#4aa8e0', '#9b6bff'].forEach((c, k) => { ctx.globalAlpha = ra; ctx.strokeStyle = c; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(vw / 2, vh * 1.02, R - k * 5, Math.PI, 0); ctx.stroke(); });
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#e8a23c';
  leaves.forEach(l => ctx.fillRect(l.x, l.y, 2, 2));
  if (time - mmT > .066) { mmT = time; drawMM(); }                  // minimap at ~15fps
}

function drawMM() {
  const c = mmx, k = MK, q = v => Math.round(v * k);
  c.fillStyle = '#7cc243'; c.fillRect(0, 0, MMW, MMH);
  c.fillStyle = '#d8b46a';
  PATHS.forEach(p => c.fillRect(q(p.x), q(p.y), Math.max(4, q(p.w)), Math.max(4, q(p.h))));
  c.fillStyle = '#3f8f34';
  TREES.forEach(t => c.fillRect(q(t[0]) - 3, q(t[1]) - 3, 6, 6));
  c.fillStyle = '#4aa8e0'; c.fillRect(q(POND.x), q(POND.y), q(POND.w), q(POND.h));
  c.fillStyle = '#a3321f'; c.fillRect(q(HOUSE.x), q(HOUSE.y), q(HOUSE.w), q(HOUSE.h));
  const px = q(P.x), py = q(P.y), pulse = Math.floor(time * 2) % 2;
  if (goal >= 0) {
    const g = PLOTS[goal];
    c.strokeStyle = '#fff2a8'; c.lineWidth = 2; c.setLineDash([5, 4]); c.lineDashOffset = -time * 12;
    c.beginPath(); c.moveTo(px, py); c.lineTo(q(g.x), q(g.y)); c.stroke();
    c.setLineDash([]); c.lineDashOffset = 0;
  }
  PLOTS.forEach((p, i) => {
    const x = q(p.x), y = q(p.y);
    c.fillStyle = '#3b210c'; c.fillRect(x - 8, y - 8, 16, 16);
    c.fillStyle = prog[i] === 5 ? MEMBERS[i].color : '#8a5a2b'; c.fillRect(x - 6, y - 6, 12, 12);
    if (prog[i] < 5 && (i === goal || pulse)) { c.strokeStyle = i === goal ? '#ffe14d' : '#fff'; c.lineWidth = 2; c.strokeRect(x - 10, y - 10, 20, 20); }
  });
  if (cv) { c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 1; c.strokeRect(q(camx) + .5, q(camy) + .5, Math.round(cv.width * k), Math.round(cv.height * k)); }
  c.fillStyle = '#e03c4a'; c.fillRect(px - 5, py - 5, 10, 10);
  c.fillStyle = '#fff'; c.fillRect(px - 3, py - 3, 6, 6);
}

function loop(ts) {
  if (!running) return;
  raf = requestAnimationFrame(loop);              // schedule first: an exception can never kill the loop
  const raw = (ts - last) / 1000;
  last = ts;
  const dt = Math.max(0, Math.min(.05, raw || 0)); // never negative (phones can report an earlier timestamp)
  try {
    update(dt);
    if (!paused) draw();                           // skip drawing while an overlay hides the map
  } catch (e) { if (!errOnce) { errOnce = true; console.error(e); } }
  if (raw > .026) slow++; else slow = Math.max(0, slow - 1);
  if (slow > 90) lowFx = true;                     // slow device: automatically use lighter effects
}
function startLoop() { stopLoop(); running = true; last = performance.now(); slow = 0; raf = requestAnimationFrame(loop); }
function stopLoop() { running = false; cancelAnimationFrame(raf); }

document.addEventListener('keydown', e => {
  if (mode !== 'game') return;
  if (cur !== null) {
    if (+e.key === prog[cur] + 1) care();
    if (e.key === 'Escape') closeOv();
    return;
  }
  if (paused) return;
  if (KM[e.key]) { keys[KM[e.key]] = true; e.preventDefault(); }
  if ((e.key === 'e' || e.key === 'E' || e.key === ' ' || e.key === 'Enter') && near >= 0) { e.preventDefault(); openPlot(near); }
});
document.addEventListener('keyup', e => { if (KM[e.key]) keys[KM[e.key]] = false; });
let rsz = 0;
const onResize = () => { clearTimeout(rsz); rsz = setTimeout(() => { if (mode === 'game' && cv && document.body.contains(cv)) sizeCanvas(); }, 120); };
window.addEventListener('resize', onResize);
window.addEventListener('orientationchange', onResize);
document.addEventListener('visibilitychange', () => {
  if (mode !== 'game' || !cv || !document.body.contains(cv)) return;
  if (document.hidden) stopLoop(); else startLoop();
  if (ac) { try { document.hidden ? ac.suspend() : ac.resume(); } catch (e) {} }
});

start();
