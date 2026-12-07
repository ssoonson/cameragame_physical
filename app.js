import {
  getPose, buildWallList, scoreJoints, SCORE_JOINTS, NEUTRAL, wallCount, arrivalAt, LEAD_MS,
} from './poses.js';
import { Camera, loadPoseModel, PoseTracker } from './pose.js';
import * as Net from './net-firebase.js';

// ================================================================
// Firebase 설정값
// Firebase 콘솔 → 프로젝트 설정 → 내 앱(웹) → "SDK 설정 및 구성"의 값을 그대로 붙여 넣어요.
// 이 값은 공개되어도 괜찮아요. 데이터는 database.rules.json의 보안 규칙이 지켜요.
// ================================================================
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBNiLNE4KyL5KzDqn-f0ClO3zOJh1nv_co",
  authDomain: "cameragame-fa546.firebaseapp.com",
  databaseURL: "https://cameragame-fa546-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "cameragame-fa546",
  storageBucket: "cameragame-fa546.firebasestorage.app",
  messagingSenderId: "1028179357444",
  appId: "1:1028179357444:web:af83646e9a48aa61292a51",
  measurementId: "G-BCHLTZFY4J"
};

const PRACTICE_WALLS = 15;

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const fmtTime = (ms) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* 저장이 안 돼도 진행 */ } },
};

const pick = (name) => document.querySelector(`input[name="${name}"]:checked`)?.value;
const setPick = (name, v) => {
  const el = document.querySelector(`input[name="${name}"][value="${v}"]`);
  if (el) el.checked = true;
};

const MSG = {
  noconfig: 'Firebase 설정값이 아직 없어요.\napp.js 맨 위 FIREBASE_CONFIG에 값을 넣어 주세요.\n(TV 없이 연습은 지금도 할 수 있어요)',
  net: '연결 서버 접속 실패\n학교 와이파이가 막고 있을 수 있어요. 휴대폰 핫스팟으로 바꿔 보세요.',
  denied: '카메라를 허용해 주세요.\n크롬 주소창 왼쪽 아이콘 → 권한 → 카메라를 "허용"으로 바꾼 뒤 다시 들어와요.',
  nocamera: '카메라를 켤 수 없어요.\n다른 앱이 카메라를 쓰고 있지 않은지 확인해 주세요.',
  model: '인식 프로그램을 받지 못했어요.\n인터넷 연결을 확인하고 다시 들어와요.',
  noroom: '없는 방 번호예요. TV에 나온 번호를 다시 확인해요.',
  taken: '이미 다른 태블릿이 쓰고 있는 모둠 번호예요. 다른 번호를 골라요.',
  full: '지금 접속한 기기가 너무 많아요. 잠시 뒤에 다시 해 봐요.',
};

// ---------------- 화면 전환 ----------------
function show(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('active', s.id === id));
}
function goHome() {
  TV.close();
  Play.stop();
  if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
  history.replaceState(null, '', location.pathname);
  show('home');
}
document.querySelectorAll('[data-home]').forEach((b) => b.addEventListener('click', goHome));
document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => {
  const to = b.dataset.go;
  if (to === 'tv') TV.open();
  else show(to);
}));

async function goFullscreen() {
  try {
    if (!document.fullscreenElement) await document.documentElement.requestFullscreen?.();
    await screen.orientation?.lock?.('landscape');
  } catch { /* 지원하지 않으면 그대로 */ }
}
let wakeLock = null;
async function keepAwake() {
  try { wakeLock = await navigator.wakeLock?.request('screen'); } catch { /* 무시 */ }
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && (Play.active || TV.code)) keepAwake();
});

// ---------------- 소리 ----------------
const Sound = {
  ctx: null,
  on: false,
  unlock() {
    try {
      this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
      this.ctx.resume();
      this.on = true;
    } catch { this.on = false; }
  },
  tone(freq, dur = 0.12, type = 'sine', vol = 0.25, when = 0) {
    if (!this.on || !this.ctx) return;
    const t = this.ctx.currentTime + when;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(this.ctx.destination);
    o.start(t); o.stop(t + dur + 0.02);
  },
  tick() { this.tone(660, 0.09, 'square', 0.12); },
  go() { this.tone(990, 0.25, 'square', 0.15); },
  pass() { [784, 988, 1319].forEach((f, i) => this.tone(f, 0.18, 'triangle', 0.25, i * 0.09)); },
  crash() {
    if (!this.on || !this.ctx) return;
    const t = this.ctx.currentTime;
    const len = 0.5 * this.ctx.sampleRate;
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
    const src = this.ctx.createBufferSource();
    const g = this.ctx.createGain();
    g.gain.value = 0.5;
    src.buffer = buf; src.connect(g).connect(this.ctx.destination); src.start(t);
    this.tone(90, 0.4, 'sawtooth', 0.3);
  },
};

// ---------------- 그림 그리기 공통 ----------------
const LIMBS = [['lSh', 'lEl'], ['lEl', 'lWr'], ['rSh', 'rEl'], ['rEl', 'rWr'],
  ['lHip', 'lKn'], ['lKn', 'lAn'], ['rHip', 'rKn'], ['rKn', 'rAn']];

// P(k) → 화면 좌표, u = 몸 단위 1의 픽셀 길이
function bodyPath(ctx, P, u, widen = 0) {
  const lw = 0.12 * u + widen;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = lw;
  ctx.beginPath();
  for (const [a, b] of LIMBS) { const p = P(a), q = P(b); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); }
  const sm = { x: (P('lSh').x + P('rSh').x) / 2, y: (P('lSh').y + P('rSh').y) / 2 };
  const hd = P('head');
  ctx.moveTo(sm.x, sm.y); ctx.lineTo(hd.x, hd.y);
  ctx.stroke();
  // 몸통
  ctx.beginPath();
  ['lSh', 'rSh', 'rHip', 'lHip'].forEach((k, i) => { const p = P(k); i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); });
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // 머리, 손, 발
  const dot = (p, r) => { ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill(); };
  dot({ x: hd.x, y: hd.y - 0.02 * u }, 0.1 * u + widen / 2);
  ['lWr', 'rWr'].forEach((k) => dot(P(k), 0.065 * u + widen / 2));
  ['lAn', 'rAn'].forEach((k) => dot(P(k), 0.065 * u + widen / 2));
}

const INK = '#111111';
const RED = '#ff4d4d';
const MINT = '#4dffbc';
const WHITE = '#ffffff';

// 사람 모양을 겹침 없이 반투명으로 칠하기
function drawSilhouette(ctx, fx, P, u, color, alpha) {
  const W = ctx.canvas.width, H = ctx.canvas.height;
  if (fx.width !== W || fx.height !== H) { fx.width = W; fx.height = H; }
  const g = fx.getContext('2d');
  const dpr = W / (ctx.canvas.clientWidth || W);
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, W, H);
  g.fillStyle = color; g.strokeStyle = color;
  bodyPath(g, P, u);
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = alpha;
  ctx.drawImage(fx, 0, 0);
  ctx.restore();
}

// 사람 모양 테두리만 그리기(가위로 오린 선). fx: 작업용 캔버스
function drawOutline(ctx, fx, P, u, color, width = 5) {
  const W = ctx.canvas.width, H = ctx.canvas.height;
  if (fx.width !== W || fx.height !== H) { fx.width = W; fx.height = H; }
  const g = fx.getContext('2d');
  const dpr = W / (ctx.canvas.clientWidth || W);
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, W, H);
  g.fillStyle = color; g.strokeStyle = color;
  bodyPath(g, P, u, width * 2);
  g.save();
  g.globalCompositeOperation = 'destination-out';
  bodyPath(g, P, u);
  g.restore();
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(fx, 0, 0);
  ctx.restore();
}

// ---------------- 교실 TV ----------------
const TV = {
  code: null, room: null, unsub: null, raf: null, endSent: false, lastTick: null,
  previewPose: null,

  view(v) {
    $('tvLobby').classList.toggle('hidden', v !== 'lobby');
    $('tvGame').classList.toggle('hidden', v !== 'game');
    $('tvEnd').classList.toggle('hidden', v !== 'end');
  },
  settings() {
    return {
      durationSec: +pick('dur'),
      wallIntervalSec: +pick('gap'),
      passRate: +pick('pass'),
      difficulty: pick('diff'),
    };
  },
  conn(text, cls) {
    const el = $('tvConn');
    el.textContent = text;
    el.className = `conn ${cls || ''}`;
  },
  renderCode(code) {
    $('tvCode').innerHTML = [...code].map((c) => `<span>${/\d/.test(c) ? c : ''}</span>`).join('');
    $('tvCode').setAttribute('aria-label', /\d{4}/.test(code) ? `방 번호 ${code}` : '방 번호 준비 중');
  },

  async open() {
    show('tv');
    this.view('lobby');
    this.renderCode('----');
    $('tvQr').innerHTML = '';
    $('tvUrl').textContent = '';
    $('tvStart').disabled = true;
    this.renderSlots({});
    if (!Net.isConfigured(FIREBASE_CONFIG)) { this.conn(MSG.noconfig, 'bad'); return; }
    this.conn('연결 서버 접속 중…');
    try {
      await Net.connect(FIREBASE_CONFIG);
      const saved = store.get('tvSettings');
      if (saved) {
        setPick('dur', saved.durationSec); setPick('gap', saved.wallIntervalSec);
        setPick('pass', saved.passRate); setPick('diff', saved.difficulty);
      }
      this.code = await Net.createRoom(this.settings());
    } catch (e) {
      console.error(e);
      this.conn(MSG.net, 'bad');
      return;
    }
    Net.onConnection((c) => this.conn(c ? '연결됨 · 모둠 태블릿을 기다려요' : '연결이 끊겼어요. 다시 잇는 중…', c ? 'ok' : 'bad'));
    this.renderCode(this.code);
    $('tvRoomSmall').textContent = `방 ${this.code}`;
    const url = `${location.origin}${location.pathname}?room=${this.code}`;
    $('tvUrl').textContent = url;
    try {
      const qr = window.qrcode(0, 'M');
      qr.addData(url);
      qr.make();
      $('tvQr').innerHTML = qr.createSvgTag({ cellSize: 6, margin: 0, scalable: true });
    } catch { $('tvQr').textContent = 'QR을 만들 수 없어요'; }
    this.unsub = Net.watchRoom(this.code, (room) => this.onRoom(room));
    keepAwake();
    this.loop();
  },

  close() {
    if (this.unsub) this.unsub();
    this.unsub = null;
    cancelAnimationFrame(this.raf);
    if (this.code) Net.deleteRoom(this.code).catch(() => {});
    this.code = null;
    this.room = null;
  },

  onRoom(room) {
    if (!room) return;
    this.room = room;
    const teams = room.teams || {};
    this.renderSlots(teams);
    $('tvStart').disabled = !Object.keys(teams).length;
    if (room.state === 'playing') { this.view('game'); this.renderRank($('tvRank')); }
    else if (room.state === 'ended') { this.view('end'); this.renderRank($('tvFinal')); }
    else this.view('lobby');
  },

  renderSlots(teams) {
    const box = $('tvTeams');
    box.innerHTML = '';
    for (let t = 1; t <= 8; t++) {
      const tm = teams[t];
      const li = document.createElement('li');
      li.className = tm ? (tm.online === false ? 'on off' : 'on') : '';
      li.innerHTML = `<span class="no">${t}모둠</span><span class="nm"></span><span class="ck"></span>`;
      const nm = li.querySelector('.nm');
      if (tm) nm.textContent = tm.name;
      else { nm.textContent = '기다리는 중'; nm.classList.add('wait'); }
      box.appendChild(li);
    }
  },

  ranking() {
    const room = this.room || {};
    const teams = room.teams || {};
    const live = room.live || {};
    const rows = Object.entries(teams).map(([t, tm]) => {
      const l = live[t] && live[t].round === room.round ? live[t] : null;
      return {
        t: +t, name: tm.name, online: tm.online !== false,
        passed: l ? l.passed : 0, lastPassAt: l && l.lastPassAt ? l.lastPassAt : Infinity, pct: l ? l.pct : null,
      };
    });
    rows.sort((a, b) => b.passed - a.passed || a.lastPassAt - b.lastPassAt || a.t - b.t);
    return rows;
  },

  renderRank(ol) {
    const rows = this.ranking();
    const room = this.room || {};
    const n = room.walls?.length || 0;
    const res = room.results?.[room.round] || {};
    ol.innerHTML = '';
    let prev = null, pos = 0;
    rows.forEach((r, i) => {
      if (!prev || prev.passed !== r.passed || prev.lastPassAt !== r.lastPassAt) pos = i + 1;
      prev = r;
      const li = document.createElement('li');
      if (!r.online) li.classList.add('offline');
      if (pos === 1 && r.passed > 0) li.classList.add('win');
      const mine = res[r.t] || {};
      let marks = '';
      for (let w = 0; w < n; w++) {
        const m = mine[w];
        marks += `<i class="${m ? (m.pass ? 'ok' : 'no') : ''}"></i>`;
      }
      li.innerHTML = `<span class="pos">${pos}</span><span class="nm"></span><span class="marks" style="--walls:${n > 10 ? Math.ceil(n / 2) : Math.max(n, 1)}" aria-label="통과한 벽 ${r.passed}개">${marks}</span><span class="sc">${r.passed}<small>개</small></span>`;
      const nm = li.querySelector('.nm');
      nm.textContent = r.name;
      const sm = document.createElement('small');
      sm.textContent = `${r.t}모둠 · ${r.pct == null ? '아직 결과 없음' : `지난 벽 ${r.pct}%`}${r.online ? '' : ' · 연결 끊김'}`;
      nm.appendChild(sm);
      ol.appendChild(li);
    });
  },

  start() {
    if (!this.code) return;
    Sound.unlock();
    const s = this.settings();
    store.set('tvSettings', s);
    const n = wallCount(s.durationSec, s.wallIntervalSec);
    const walls = buildWallList(s.difficulty, n);
    this.endSent = false;
    Net.updateRoom(this.code, {
      settings: s, walls, startAt: Net.serverNow() + 2000,
      round: (this.room?.round || 0) + 1, state: 'playing', live: null,
    }).catch((e) => { console.error(e); this.conn(MSG.net, 'bad'); });
  },

  loop() {
    const step = () => {
      this.raf = requestAnimationFrame(step);
      const room = this.room;
      if (!room || room.state !== 'playing' || !room.walls) return;
      const s = room.settings;
      const now = Net.serverNow();
      const n = room.walls.length;
      const endAt = arrivalAt(room.startAt, s.wallIntervalSec, n - 1) + 2500;
      if (now > endAt) {
        if (!this.endSent) { this.endSent = true; Net.updateRoom(this.code, { state: 'ended' }).catch(() => {}); }
        return;
      }
      // 다음에 올 벽
      let i = 0;
      while (i < n - 1 && arrivalAt(room.startAt, s.wallIntervalSec, i) < now - 1500) i++;
      const arr = arrivalAt(room.startAt, s.wallIntervalSec, i);
      const left = arr - now;
      $('tvWallNo').textContent = `벽 ${i + 1} / ${n}`;
      $('tvTime').textContent = fmtTime(room.startAt + s.durationSec * 1000 - now);
      const pose = getPose(room.walls[i]);
      let txt = '';
      if (left > 0 && left <= 5000) txt = String(Math.ceil(left / 1000));
      else if (left <= 0 && left > -1500) txt = pose?.jump ? '점프!' : '지금!';
      $('tvCount').textContent = txt;
      $('tvCount').parentElement.classList.toggle('go', txt.length > 1);
      const sec = Math.ceil(left / 1000);
      if (left > 0 && left <= 5000 && sec !== this.lastTick) { this.lastTick = sec; Sound.tick(); }
      if (left <= 0 && this.lastTick !== 0) { this.lastTick = 0; Sound.go(); }
      $('tvHint').textContent = pose?.jump ? '점프 틀이에요! 0이 되는 순간 점프해서 공중에서 모양을 만들어요'
        : '모둠원이 한 명씩 번갈아 태블릿 앞에 서요';
      this.drawPreview(pose, left);
    };
    cancelAnimationFrame(this.raf);
    this.raf = requestAnimationFrame(step);
  },

  fx: document.createElement('canvas'),
  drawPreview(pose, left) {
    const c = $('tvPreview');
    const w = c.clientWidth, h = c.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
    const ctx = c.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    if (!pose || !w || !h) return;
    const u = h * 0.66;
    const s = left > 5000 ? 0.5 : clamp(0.5 + 0.5 * (1 - left / 5000), 0.5, 1);
    const gx = w * 0.42, gy = h * 0.92;
    const ax = gx, ay = gy - 0.55 * u;
    const P = (k) => {
      const j = pose.joints[k];
      const x = gx + j.x * u, y = gy + j.y * u;
      return { x: ax + (x - ax) * s, y: ay + (y - ay) * s };
    };
    const us = u * s;
    // 빨간 벽 판(검정 테두리)과 사람 모양 구멍
    const bw = 1.8 * us, bh = 1.5 * us;
    const x0 = ax - bw / 2, y0 = ay - bh * 0.58;
    ctx.fillStyle = INK;
    ctx.fillRect(x0 + 8, y0 + 8, bw, bh);
    ctx.fillStyle = RED;
    ctx.fillRect(x0, y0, bw, bh);
    ctx.lineWidth = 5; ctx.strokeStyle = INK;
    ctx.strokeRect(x0, y0, bw, bh);
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = '#000'; ctx.strokeStyle = '#000';
    bodyPath(ctx, P, us);
    ctx.restore();
    drawOutline(ctx, this.fx, P, us, INK, 5);
  },
};
$('tvStart').addEventListener('click', () => TV.start());
$('tvAgain').addEventListener('click', () => TV.start());
$('tvSound').addEventListener('click', () => {
  Sound.unlock();
  goFullscreen();
  $('tvSound').textContent = '소리 켜짐';
});

// ---------------- 모둠 참가 화면 ----------------
let joinTeamNo = null;
(function buildTeamButtons() {
  const box = $('joinTeams');
  for (let t = 1; t <= 8; t++) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = t;
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', 'false');
    b.setAttribute('aria-label', `${t}모둠`);
    b.addEventListener('click', () => {
      joinTeamNo = t;
      box.querySelectorAll('button').forEach((x) => {
        x.classList.toggle('on', x === b);
        x.setAttribute('aria-checked', String(x === b));
      });
    });
    box.appendChild(b);
  }
})();

function syncCodeCells() {
  const v = $('joinCode').value.replace(/\D/g, '').slice(0, 4);
  if ($('joinCode').value !== v) $('joinCode').value = v;
  document.querySelectorAll('.code-write .cells i').forEach((c, i) => {
    c.textContent = v[i] || '';
    c.classList.toggle('cur', i === Math.min(v.length, 3));
  });
}
$('joinCode').addEventListener('input', syncCodeCells);

function prefillJoin(code) {
  const last = store.get('lastJoin') || {};
  $('joinCode').value = code || last.code || '';
  syncCodeCells();
  $('joinName').value = last.name || '';
  if (last.team) $('joinTeams').children[last.team - 1].click();
}

$('joinGo').addEventListener('click', async () => {
  const code = $('joinCode').value.trim();
  const name = ($('joinName').value.trim() || `${joinTeamNo}모둠`).slice(0, 8);
  const err = $('joinErr');
  err.textContent = '';
  if (!/^\d{4}$/.test(code)) { err.textContent = '방 번호 4자리를 넣어 주세요.'; return; }
  if (!joinTeamNo) { err.textContent = '모둠 번호를 골라 주세요.'; return; }
  if (!Net.isConfigured(FIREBASE_CONFIG)) { err.textContent = MSG.noconfig; return; }
  Sound.unlock();
  goFullscreen();
  const btn = $('joinGo');
  btn.disabled = true;
  err.textContent = '연결하는 중…';
  try {
    await Net.connect(FIREBASE_CONFIG);
    await Net.joinTeam(code, joinTeamNo, name);
  } catch (e) {
    console.error(e);
    err.textContent = MSG[e.message] || MSG.net;
    btn.disabled = false;
    return;
  }
  btn.disabled = false;
  err.textContent = '';
  store.set('lastJoin', { code, team: joinTeamNo, name });
  Play.start({ mode: 'team', code, team: joinTeamNo, name });
});

$('prGo').addEventListener('click', () => {
  Sound.unlock();
  goFullscreen();
  Play.start({
    mode: 'practice',
    interval: +pick('prGap'),
    passRate: +pick('prPass'),
    difficulty: pick('prDiff'),
  });
});

// ---------------- 게임(태블릿) ----------------
const Play = {
  active: false,
  opts: null,
  cam: null,
  tracker: null,
  raf: null,
  calib: null,
  calibBuf: [],
  game: null,
  unsub: null,
  det: null,
  fit: { x: 0, y: 0, w: 1, h: 1 },
  msgTimer: null,
  wallCanvas: document.createElement('canvas'),
  fxCanvas: document.createElement('canvas'),

  clock() { return this.opts?.mode === 'team' ? Net.serverNow() : Date.now(); },

  panel(title, text, btns = [], corner = false) {
    const p = $('panel');
    if (!title && !text) { p.classList.remove('show'); return; }
    $('panelTitle').textContent = title || '';
    $('panelText').textContent = text || '';
    const box = $('panelBtns');
    box.innerHTML = '';
    for (const b of btns) {
      const el = document.createElement('button');
      el.className = b.primary ? 'btn-main' : 'btn-sub';
      el.textContent = b.label;
      el.addEventListener('click', b.onClick);
      box.appendChild(el);
    }
    p.classList.toggle('corner', corner);
    p.classList.add('show');
    p.setAttribute('role', btns.length ? 'dialog' : 'status');
  },
  // kind: 'pass'(빨간 ○ + 도장) | 'fail'(쪽지 위 연필 글씨) | ''(형광펜 글씨)
  bigMsg(text, kind = '', ms = 1100) {
    const j = $('judge');
    $('bigMsg').textContent = text;
    j.className = 'judge';
    void j.offsetWidth; // 애니메이션 다시 시작
    j.className = `judge msg ${kind}`;
    clearTimeout(this.msgTimer);
    this.msgTimer = setTimeout(() => { j.className = 'judge'; }, ms);
  },

  async start(opts) {
    this.stop();
    this.opts = opts;
    this.active = true;
    this.calib = null;
    this.calibBuf = [];
    this.game = null;
    show('play');
    $('hudTeam').textContent = opts.mode === 'team' ? `${opts.team}모둠 ${opts.name}` : '연습';
    $('hudPassed').textContent = '0';
    $('hudWall').textContent = '벽 -';
    $('hudTime').textContent = '-:--';
    this.setGoal(opts.mode === 'team' ? 60 : opts.passRate);
    keepAwake();

    this.panel('카메라를 켜는 중…', '');
    this.cam = new Camera($('cam'));
    try {
      await this.cam.start();
    } catch (e) {
      this.panel('카메라 문제', MSG[e.message] || MSG.nocamera, [{ label: '처음으로', onClick: goHome }]);
      return;
    }
    if (!this.active) return;
    this.panel('인식 프로그램을 준비하는 중…', '처음 한 번은 10~20초 걸려요.');
    try {
      const lm = await loadPoseModel();
      this.tracker = new PoseTracker(lm);
    } catch (e) {
      console.error(e);
      this.panel('준비 실패', MSG.model, [{ label: '처음으로', onClick: goHome }]);
      return;
    }
    if (!this.active) return;
    this.panel('');
    if (opts.mode === 'team') {
      this.unsub = Net.watchRoom(opts.code, (room) => this.onRoom(room));
    }
    this.loop();
  },

  stop() {
    this.active = false;
    cancelAnimationFrame(this.raf);
    if (this.unsub) this.unsub();
    this.unsub = null;
    if (this.cam) this.cam.stop();
    this.cam = null;
    this.game = null;
    this.panel('');
    $('countdown').classList.remove('show');
  },

  setGoal(rate) {
    const m = $('hudMeter');
    m.innerHTML = '<i></i>'.repeat(10) + `<span class="goal" style="left:calc(${rate}% - 2px)"></span>`;
    $('hudGoalTxt').textContent = `${rate}%`;
    this.meterFill = -1;
  },

  onRoom(room) {
    if (!this.active) return;
    if (!room) {
      this.game = null;
      this.panel('방이 닫혔어요', '선생님이 TV 화면을 닫았어요.', [{ label: '처음으로', onClick: goHome }]);
      return;
    }
    this.room = room;
    if (room.state === 'playing' && room.walls && (!this.game || this.game.round !== room.round)) {
      const s = room.settings;
      this.beginGame({
        round: room.round, walls: room.walls, startAt: room.startAt,
        interval: s.wallIntervalSec, passRate: s.passRate, durationMs: s.durationSec * 1000,
      });
    } else if (room.state === 'ended' && this.game && !this.game.over) {
      this.finish();
    } else if (room.state === 'lobby' && !this.game) {
      this.waiting();
    }
  },

  waiting() {
    if (this.calib) this.panel('준비 완료!', 'TV에서 선생님이 시작을 누르면 벽이 다가와요.', [], true);
  },

  beginGame(g) {
    const now = this.clock();
    const n = g.walls.length;
    this.game = {
      ...g, n, results: [], passed: 0, lastPassAt: null, over: false,
      endAt: arrivalAt(g.startAt, g.interval, n - 1) + 2500,
      judged: -1, samples: [], anim: null, lastTick: null,
    };
    // 늦게 들어왔으면 이미 지나간 벽은 건너뛴다
    while (this.game.judged < n - 1 && arrivalAt(g.startAt, g.interval, this.game.judged + 1) < now - 300) {
      this.game.judged++;
      this.game.results.push(null);
    }
    this.setGoal(g.passRate);
    $('hudPassed').textContent = '0';
    this.panel('');
  },

  startPractice() {
    const o = this.opts;
    const walls = buildWallList(o.difficulty, PRACTICE_WALLS);
    const startAt = Date.now() + 500;
    this.beginGame({
      round: 1, walls, startAt, interval: o.interval, passRate: o.passRate,
      durationMs: arrivalAt(startAt, o.interval, PRACTICE_WALLS - 1) + 2000 - startAt,
    });
  },

  finish() {
    const g = this.game;
    if (!g || g.over) return;
    g.over = true;
    $('countdown').classList.remove('show');
    const n = g.n;
    if (this.opts.mode === 'team') {
      this.panel('끝!', `우리 모둠이 깬 벽: ${g.passed}개 / ${n}개\nTV에서 순위를 확인해요.\n선생님이 '한 판 더'를 누르면 바로 다음 판이 시작돼요.`, [], false);
    } else {
      this.panel('연습 끝!', `깬 벽: ${g.passed}개 / ${n}개`, [
        { label: '한 번 더', primary: true, onClick: () => { this.panel(''); this.startPractice(); } },
        { label: '처음으로', onClick: goHome },
      ]);
    }
  },

  // ---- 프레임마다 ----
  loop() {
    const canvas = $('stage');
    const ctx = canvas.getContext('2d');
    const video = $('cam');
    let lastVideoTime = -1;
    const step = () => {
      if (!this.active) return;
      this.raf = requestAnimationFrame(step);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const W = canvas.clientWidth, H = canvas.clientHeight;
      if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
        canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = INK;
      ctx.fillRect(0, 0, W, H);
      const vw = video.videoWidth, vh = video.videoHeight;
      if (!vw) return;
      const sc = Math.min(W / vw, H / vh);
      const fit = { w: vw * sc, h: vh * sc };
      fit.x = (W - fit.w) / 2; fit.y = (H - fit.h) / 2;
      this.fit = fit;
      // 거울처럼 좌우 반전해서 영상 그리기
      ctx.save();
      ctx.translate(fit.x + fit.w, fit.y);
      ctx.scale(-1, 1);
      ctx.drawImage(video, 0, 0, fit.w, fit.h);
      ctx.restore();

      if (video.currentTime !== lastVideoTime) {
        lastVideoTime = video.currentTime;
        this.det = this.tracker.detect(video, fit);
      }
      if (!this.calib) { this.calibrate(ctx); return; }
      this.frameGame(ctx, W, H);
    };
    this.raf = requestAnimationFrame(step);
  },

  // ---- 2초 차렷으로 틀 맞추기 ----
  calibrate(ctx) {
    const d = this.det;
    const fit = this.fit;
    // 서 있을 자리 안내 그림
    const u = fit.h * 0.72;
    const gx = fit.x + fit.w / 2, gy = fit.y + fit.h * 0.92;
    const GP = (k) => ({ x: gx + NEUTRAL[k].x * u, y: gy + NEUTRAL[k].y * u });
    drawSilhouette(ctx, this.fxCanvas, GP, u, WHITE, 0.22);
    drawOutline(ctx, this.fxCanvas, GP, u, INK, 7);
    drawOutline(ctx, this.fxCanvas, GP, u, WHITE, 3);
    this.drawDots(ctx, null, '#ffffff');

    const need = ['head', 'lSh', 'rSh', 'lHip', 'rHip', 'lAn', 'rAn'];
    const now = performance.now();
    let hint = null;
    if (!d || !need.every((k) => d[k])) {
      hint = '머리부터 발끝까지 화면에 보이게\n태블릿 앞 2~3걸음 뒤에 서요.';
    } else {
      const ankY = (d.lAn.y + d.rAn.y) / 2;
      const S = ankY - d.head.y;
      const hipY = (d.lHip.y + d.rHip.y) / 2;
      const cx = (d.lHip.x + d.rHip.x) / 2;
      if (S < fit.h * 0.33) hint = '조금 더 앞으로 와요.';
      else if (S > fit.h * 0.97) hint = '조금 더 뒤로 가요.';
      else if ((d.lWr && d.lWr.y < hipY - 0.05 * S) || (d.rWr && d.rWr.y < hipY - 0.05 * S)) hint = '팔을 내리고 차렷!';
      else {
        this.calibBuf.push({ t: now, S, cx, gy: ankY });
        this.calibBuf = this.calibBuf.filter((s) => now - s.t <= 2000);
        const b = this.calibBuf;
        const span = b.length ? now - b[0].t : 0;
        const mean = (f) => b.reduce((a, s) => a + f(s), 0) / b.length;
        const mS = mean((s) => s.S);
        const steady = b.every((s) => Math.abs(s.S - mS) < mS * 0.06 && Math.abs(s.cx - b[0].cx) < mS * 0.08);
        if (!steady) this.calibBuf = [b[b.length - 1]];
        if (steady && span >= 1900) {
          this.calib = { S: mS, cx: mean((s) => s.cx), gy: mean((s) => s.gy) };
          this.calibBuf = [];
          Sound.go();
          this.bigMsg('틀 맞춤 완료!', '', 1100);
          if (this.opts.mode === 'practice') {
            this.panel('');
            if (!this.game || this.game.over) this.startPractice();
          }
          else if (this.room?.state === 'playing' && this.game) this.panel('');
          else this.waiting();
          return;
        }
        const pct = clamp(Math.round((span / 1900) * 100), 0, 99);
        this.holdMeter(pct);
        this.panel(`가만히! ${pct}%`, '차렷 자세로 2초 서 있으면 틀이 키에 맞춰져요.', [], true);
        return;
      }
      this.calibBuf = [];
    }
    this.holdMeter(0);
    this.panel('틀 맞추기', `${hint}\n한 사람이 차렷 자세로 2초 서 있으면 틀이 자동으로 맞춰져요.`, [], true);
  },

  toBody(d) {
    if (!d) return null;
    const { S, cx, gy } = this.calib;
    const out = {};
    for (const [k, p] of Object.entries(d)) out[k] = { x: (p.x - cx) / S, y: (p.y - gy) / S };
    return out;
  },

  wallPoint(pose, s, shake = 0) {
    const { S, cx, gy } = this.calib;
    const ax = cx, ay = gy - 0.55 * S;
    return (k) => {
      const j = pose.joints[k];
      const x = cx + j.x * S, y = gy + j.y * S;
      return { x: ax + (x - ax) * s + shake, y: ay + (y - ay) * s };
    };
  },

  drawWall(ctx, pose, s, { alpha = 1, tear = 0, shake = 0 } = {}) {
    const W = ctx.canvas.width, H = ctx.canvas.height;
    const wc = this.wallCanvas;
    if (wc.width !== W || wc.height !== H) { wc.width = W; wc.height = H; }
    const g = wc.getContext('2d');
    const dpr = W / ctx.canvas.clientWidth;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    const { S, cx, gy } = this.calib;
    const us = S * s;
    const ax = cx + shake, ay = gy - 0.55 * S;
    const bw = 1.8 * us, bh = 1.5 * us;
    const x0 = ax - bw / 2, y0 = ay - bh * 0.58;
    // 빨간 벽 판과 검정 테두리
    g.fillStyle = RED;
    g.fillRect(x0, y0, bw, bh);
    g.lineWidth = Math.max(4, us * 0.012); g.strokeStyle = INK;
    g.strokeRect(x0, y0, bw, bh);
    // 구멍 둘레의 굵은 검정 선
    const P = this.wallPoint(pose, s, shake);
    g.save();
    g.globalCompositeOperation = 'source-atop';
    g.fillStyle = INK; g.strokeStyle = INK;
    bodyPath(g, P, us, Math.max(8, us * 0.022));
    g.restore();
    g.save();
    g.globalCompositeOperation = 'destination-out';
    g.fillStyle = '#000'; g.strokeStyle = '#000';
    bodyPath(g, P, us);
    g.restore();

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = alpha;
    if (tear <= 0) {
      ctx.drawImage(wc, 0, 0);
    } else {
      // 가운데를 삐뚤빼뚤 찢어서 두 쪽이 벌어지며 떨어진다
      const k = dpr;
      const pts = [];
      for (let i = 0; i <= 12; i++) {
        const yy = y0 + (bh * i) / 12;
        pts.push([ax + (i % 2 ? 1 : -1) * bw * 0.035 * (0.6 + ((i * 37) % 7) / 10), yy]);
      }
      const half = (side) => {
        ctx.save();
        const d = tear * bw * 0.22 * side;
        const rot = tear * 0.22 * side;
        const px = ax * k, py = (y0 + bh) * k;
        ctx.translate(px + d * k, py + tear * tear * bh * 0.35 * k);
        ctx.rotate(rot);
        ctx.translate(-px, -py);
        ctx.beginPath();
        const edge = side < 0 ? x0 - 4 : x0 + bw + 4;
        ctx.moveTo(edge * k, (y0 - 4) * k);
        for (const [x, y] of pts) ctx.lineTo(x * k, y * k);
        ctx.lineTo(edge * k, (y0 + bh + 4) * k);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(wc, 0, 0);
        ctx.restore();
      };
      half(-1); half(1);
    }
    ctx.restore();
  },

  drawDots(ctx, ok, color = null) {
    const d = this.det;
    if (!d) return;
    for (const k of SCORE_JOINTS) {
      const p = d[k];
      if (!p) continue;
      ctx.lineCap = 'square';
      if (color) {
        ctx.beginPath(); ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = color; ctx.fill();
        ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
      } else if (ok && ok[k]) {
        // 맞은 관절: 검정 테두리 민트 점
        ctx.beginPath(); ctx.arc(p.x + 3, p.y + 3, 13, 0, Math.PI * 2);
        ctx.fillStyle = INK; ctx.fill();
        ctx.beginPath(); ctx.arc(p.x, p.y, 13, 0, Math.PI * 2);
        ctx.fillStyle = MINT; ctx.fill();
        ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
      } else {
        // 아직 안 맞은 관절: 검정 ✕(흰 테두리)
        const r = 10;
        ctx.beginPath();
        ctx.moveTo(p.x - r, p.y - r); ctx.lineTo(p.x + r, p.y + r);
        ctx.moveTo(p.x + r, p.y - r); ctx.lineTo(p.x - r, p.y + r);
        ctx.lineWidth = 13; ctx.strokeStyle = WHITE; ctx.stroke();
        ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
      }
    }
  },

  // 차렷 유지 진행(목표 표시 없이)
  holdMeter(pct) {
    $('hudMeter').parentElement.classList.add('calib');
    $('hudHold').textContent = `${pct}%`;
    const n = Math.round(pct / 10);
    const m = $('hudMeter');
    m.classList.add('good');
    m.querySelectorAll('i').forEach((c, i) => c.classList.toggle('f', i < n));
    this.meterFill = -1;
  },

  setMeter(pct, rate) {
    $('hudMeter').parentElement.classList.remove('calib');
    const n = Math.round(pct / 10);
    if (n === this.meterFill && this.meterGood === (pct >= rate)) { $('hudPct').textContent = `${pct}%`; return; }
    this.meterFill = n;
    this.meterGood = pct >= rate;
    $('hudPct').textContent = `${pct}%`;
    const m = $('hudMeter');
    m.classList.toggle('good', this.meterGood);
    m.querySelectorAll('i').forEach((c, i) => c.classList.toggle('f', i < n));
  },

  frameGame(ctx, W, H) {
    const g = this.game;
    const body = this.toBody(this.det);
    if (!g || g.over) {
      // 시작을 기다리는 동안은 차렷 틀을 작게 보여 준다
      this.setMeter(0, g ? g.passRate : 60);
      return;
    }
    const now = this.clock();
    const left = g.startAt + g.durationMs - now;
    $('hudTime').textContent = fmtTime(left);
    if (now > g.endAt) { this.finish(); return; }

    // 판정할 때가 된 벽 처리
    const nextIdx = g.judged + 1;
    if (nextIdx < g.n) {
      const arr = arrivalAt(g.startAt, g.interval, nextIdx);
      if (now >= arr + 200) this.judge(nextIdx, arr);
    }

    const cur = g.judged + 1;
    let ok = null;
    let showDots = false;
    const anim = g.anim;
    if (anim && now < anim.until) {
      const pose = getPose(g.walls[anim.idx]);
      const p = clamp((now - anim.at) / (anim.until - anim.at), 0, 1);
      if (anim.pass) {
        this.drawWall(ctx, pose, 1 + 0.8 * p, { alpha: 1 - p });
      } else {
        const shake = p < 0.18 ? Math.sin(now / 22) * 12 : 0;
        const t = clamp((p - 0.12) / 0.88, 0, 1);
        this.drawWall(ctx, pose, 1, { alpha: 1 - t * t, tear: t, shake });
      }
    } else if (cur < g.n) {
      const arr = arrivalAt(g.startAt, g.interval, cur);
      const until = arr - now;
      const pose = getPose(g.walls[cur]);
      $('hudWall').textContent = `벽 ${cur + 1} / ${g.n}`;
      if (until <= 5000) {
        const s = clamp(0.35 + 0.65 * (1 - until / 5000), 0.35, 1);
        this.drawWall(ctx, pose, s);
        const sc = scoreJoints(pose, body);
        ok = sc.ok;
        showDots = true;
        this.setMeter(sc.pct, g.passRate);
        g.samples.push({ t: now, pct: sc.pct });
        if (g.samples.length > 90) g.samples.shift();
        // 카운트다운
        const cd = $('countdown');
        const sec = Math.ceil(until / 1000);
        const label = until > 0 ? (pose.jump && sec <= 1 ? '점프!' : String(sec)) : (pose.jump ? '점프!' : '지금!');
        cd.classList.add('show');
        cd.classList.toggle('go', label.length > 1);
        if (cd.firstElementChild.textContent !== label) {
          cd.firstElementChild.textContent = label;
          cd.classList.remove('tick'); void cd.offsetWidth; cd.classList.add('tick');
        }
        if (until > 0 && sec !== g.lastTick) { g.lastTick = sec; Sound.tick(); }
        if (until <= 0 && g.lastTick !== 0) { g.lastTick = 0; Sound.go(); }
      } else {
        $('countdown').classList.remove('show');
        this.setMeter(0, g.passRate);
      }
    }
    if (showDots) this.drawDots(ctx, ok);
    if (!(anim && now < anim.until) && !showDots) $('countdown').classList.remove('show');
  },

  judge(idx, arr) {
    const g = this.game;
    // 도착 순간 앞뒤(0.35초 전 ~ 0.2초 후) 가장 잘 맞춘 자세로 판정
    const win = g.samples.filter((s) => s.t >= arr - 350 && s.t <= arr + 200);
    const pct = win.length ? Math.max(...win.map((s) => s.pct)) : 0;
    const pass = pct >= g.passRate;
    g.judged = idx;
    g.samples = [];
    g.results.push({ pass, pct });
    const now = this.clock();
    if (pass) { g.passed++; g.lastPassAt = arr; }
    g.anim = { idx, pass, at: now, until: now + (pass ? 700 : 1100) };
    $('hudPassed').textContent = String(g.passed);
    $('countdown').classList.remove('show');
    if (pass) { Sound.pass(); this.bigMsg('통과!', 'pass', 1300); }
    else { Sound.crash(); this.bigMsg('쾅!', 'fail', 1100); }
    if (idx < g.n - 1) setTimeout(() => { if (this.game === g && !g.over) this.bigMsg('다음 사람!', '', 1300); }, 1400);
    if (this.opts.mode === 'team') {
      const o = this.opts;
      Net.sendResult(o.code, g.round, o.team, idx, { pass, pct, at: arr },
        { round: g.round, passed: g.passed, lastPassAt: g.lastPassAt, pct })
        .catch((e) => console.warn('결과 전송 실패', e));
    }
  },
};

$('recalib').addEventListener('click', () => {
  Play.calib = null;
  Play.calibBuf = [];
});
$('leavePlay').addEventListener('click', goHome);

// ---------------- 시작 ----------------
const params = new URLSearchParams(location.search);
const roomParam = params.get('room');
if (roomParam && /^\d{4}$/.test(roomParam)) {
  prefillJoin(roomParam);
  show('join');
} else {
  prefillJoin(null);
}
