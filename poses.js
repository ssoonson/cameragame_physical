// 틀(포즈) 150개 생성과 판정
// 좌표계: 몸 단위(S = 차렷 자세에서 코~발목 높이). x는 화면 오른쪽 +, y는 아래 +.
// 원점은 몸 가운데 아래 바닥(발목 높이). 차렷 자세의 코는 y = -1.
// 화면은 거울처럼 좌우 반전해서 보여 주므로 l = 화면 왼쪽, r = 화면 오른쪽.

const SHW = 0.13;    // 어깨 반폭
const HIPW = 0.085;  // 골반 반폭
const TORSO = 0.30;  // 골반 가운데 → 어깨 가운데
const NECK = 0.17;   // 어깨 가운데 → 코
const UA = 0.19;     // 위팔
const FA = 0.18;     // 아래팔(손목까지)
const TH = 0.26;     // 넓적다리
const SH = 0.27;     // 정강이

export const SCORE_JOINTS = ['head', 'lSh', 'rSh', 'lEl', 'rEl', 'lWr', 'rWr', 'lKn', 'rKn', 'lAn', 'rAn'];

// 관절마다 허용 거리(몸 단위). 팔 끝은 조금 더 너그럽게.
export const JOINT_TOL = {
  head: 0.11, lSh: 0.10, rSh: 0.10, lEl: 0.13, rEl: 0.13,
  lWr: 0.15, rWr: 0.15, lKn: 0.12, rKn: 0.12, lAn: 0.12, rAn: 0.12,
};

const rad = (d) => (d * Math.PI) / 180;
// 화면 오른쪽 팔다리: 각도 0 = 아래, 90 = 오른쪽 옆, 180 = 위
const dirR = (a) => ({ x: Math.sin(rad(a)), y: Math.cos(rad(a)) });
const dirL = (a) => ({ x: -Math.sin(rad(a)), y: Math.cos(rad(a)) });
const add = (p, d, k) => ({ x: p.x + d.x * k, y: p.y + d.y * k });

// 팔 모양 [어깨 각도, 팔꿈치 굽힘]
export const ARM = {
  D: [10, 0],      // 차렷
  DD: [45, 0],     // 아래 대각선
  O: [90, 0],      // 옆으로 쭉
  DU: [135, 0],    // 위 대각선
  U: [172, 0],     // 만세
  M: [90, 90],     // 알통(아래팔 위로)
  W: [90, -90],    // 아래팔 아래로
  H: [40, -115],   // 허리에 손
  HD: [150, 95],   // 머리 위에 손
};

/**
 * p = { armL:[a,e], armR:[a,e], legL:{b,lift,c}, legR:{b,lift,c}, lean, jump }
 * b: 다리를 옆으로 벌린 각도, lift: 무릎 들기(0~1), c: 무릎 굽혀 앉기(0~1)
 */
export function buildPose(p) {
  const lean = p.lean || 0;
  const th = rad(lean);
  const up = { x: Math.sin(th), y: -Math.cos(th) };
  const side = { x: Math.cos(th), y: Math.sin(th) };
  const hip = { x: 0, y: 0 };
  const shC = add(hip, up, TORSO);
  const J = {};
  J.head = add(shC, up, NECK);
  J.lSh = add(shC, side, -SHW);
  J.rSh = add(shC, side, SHW);
  J.lHip = { x: -HIPW, y: 0 };
  J.rHip = { x: HIPW, y: 0 };

  const armL = p.armL || ARM.D;
  const armR = p.armR || ARM.D;
  // 상체가 기울면 팔도 같이 돈다
  const aL = armL[0] + lean, aR = armR[0] - lean;
  J.lEl = add(J.lSh, dirL(aL), UA);
  J.lWr = add(J.lEl, dirL(aL + armL[1]), FA);
  J.rEl = add(J.rSh, dirR(aR), UA);
  J.rWr = add(J.rEl, dirR(aR + armR[1]), FA);

  const leg = (hipP, l, dir) => {
    const b = l.b || 0, lift = l.lift || 0, c = l.c || 0;
    let knee, ankle;
    if (lift > 0) {
      knee = add(hipP, dir(b + 20), TH * (1 - 0.8 * lift));
      ankle = add(knee, dir(b * 0.5), SH);
    } else {
      knee = add(hipP, dir(b + 35 * c), TH * (1 - 0.45 * c));
      ankle = add(knee, dir(b - 30 * c), SH * (1 - 0.1 * c));
    }
    return { knee, ankle, support: lift === 0 };
  };
  const legL = leg(J.lHip, p.legL || {}, dirL);
  const legR = leg(J.rHip, p.legR || {}, dirR);
  J.lKn = legL.knee; J.lAn = legL.ankle;
  J.rKn = legR.knee; J.rAn = legR.ankle;

  // 디딘 발을 바닥(y=0)에 맞추고, 점프면 위로 올린다
  const supports = [legL, legR].filter((l) => l.support);
  const base = supports.length ? supports : [legL, legR];
  const groundY = Math.max(...base.map((l) => l.ankle.y));
  const dy = -groundY - (p.jump || 0);
  for (const k of Object.keys(J)) J[k] = { x: J[k].x, y: J[k].y + dy };
  return J;
}

// 결정적 난수(항상 같은 150개가 나오도록)
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function pickN(list, n, seed) {
  const r = rng(seed);
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, n);
}

function candidatesLow() {
  const keys = ['D', 'DD', 'O', 'DU', 'U', 'M', 'W', 'H', 'HD'];
  const out = [];
  for (const l of keys) for (const r of keys) {
    if (l === 'D' && r === 'D') continue;
    for (const b of [0, 12]) {
      out.push({ armL: ARM[l], armR: ARM[r], legL: { b }, legR: { b }, tag: `${l}-${r}` });
    }
  }
  return out;
}

function candidatesMid() {
  const out = [];
  const arms = ['O', 'U', 'DU', 'M', 'H', 'DD'];
  // 한 발 서기
  for (const side of ['L', 'R']) for (const l of arms) for (const r of arms) {
    const legL = side === 'L' ? { lift: 0.85 } : { b: 0 };
    const legR = side === 'R' ? { lift: 0.85 } : { b: 0 };
    out.push({ armL: ARM[l], armR: ARM[r], legL, legR, tag: `lift${side}` });
  }
  // 낮은 자세(기마 자세)
  for (const l of arms) for (const r of arms) {
    out.push({ armL: ARM[l], armR: ARM[r], legL: { b: 12, c: 0.8 }, legR: { b: 12, c: 0.8 }, tag: 'squat' });
  }
  // 다리 넓게 + 옆으로 기울기
  for (const lean of [-15, 15]) for (const a of ['O', 'U', 'DU']) for (const b of ['O', 'U', 'DU', 'D']) {
    out.push({ armL: ARM[a], armR: ARM[b], legL: { b: 25 }, legR: { b: 25 }, lean, tag: 'wide' });
  }
  return out;
}

function candidatesHigh() {
  const out = [];
  const arms = ['U', 'DU', 'O', 'M'];
  // 점프
  for (const l of arms) for (const r of arms) for (const b of [4, 22]) {
    out.push({ armL: ARM[l], armR: ARM[r], legL: { b }, legR: { b }, jump: 0.16, isJump: true, tag: 'jump' });
  }
  // 한 발 + 기울기(균형)
  for (const side of ['L', 'R']) for (const a of ['O', 'U', 'DU']) for (const b of ['O', 'U', 'DD']) {
    const lean = side === 'L' ? 18 : -18; // 든 발 반대쪽으로 기울기
    const legL = side === 'L' ? { lift: 0.95, b: 25 } : { b: 0 };
    const legR = side === 'R' ? { lift: 0.95, b: 25 } : { b: 0 };
    out.push({ armL: ARM[a], armR: ARM[b], legL, legR, lean, tag: 'balance' });
  }
  // 깊게 앉기 + 비대칭 팔
  for (const [l, r] of [['U', 'O'], ['O', 'U'], ['U', 'D'], ['D', 'U'], ['DU', 'DD'], ['DD', 'DU'], ['M', 'U'], ['U', 'M']]) {
    for (const lean of [-12, 12]) {
      out.push({ armL: ARM[l], armR: ARM[r], legL: { b: 18, c: 1 }, legR: { b: 18, c: 1 }, lean, tag: 'deep' });
    }
  }
  // 옆 런지(한쪽 무릎만 굽히기)
  for (const side of ['L', 'R']) for (const a of ['O', 'U', 'DU']) {
    const legL = side === 'L' ? { b: 40, c: 0.9 } : { b: 30 };
    const legR = side === 'R' ? { b: 40, c: 0.9 } : { b: 30 };
    out.push({ armL: ARM[a], armR: ARM[a], legL, legR, lean: side === 'L' ? -10 : 10, tag: 'lunge' });
  }
  return out;
}

// 차렷 자세와 다른 관절(틀의 특징이 되는 곳)은 점수 비중을 4배로 둔다.
// 그래야 차렷 자세로 서 있기만 해서는 통과할 수 없다.
export const NEUTRAL = buildPose({});
const DISTINCT_W = 4;
function jointWeights(joints) {
  const w = {};
  for (const k of SCORE_JOINTS) {
    const d = Math.hypot(joints[k].x - NEUTRAL[k].x, joints[k].y - NEUTRAL[k].y);
    w[k] = d > JOINT_TOL[k] * 1.2 ? DISTINCT_W : 1;
  }
  return w;
}
const distinctCount = (w) => SCORE_JOINTS.filter((k) => w[k] > 1).length;

// 두 틀이 얼마나 비슷한지(허용 거리 안에 드는 관절 비율)
function similarity(a, b) {
  let n = 0;
  for (const k of SCORE_JOINTS) {
    if (Math.hypot(a[k].x - b[k].x, a[k].y - b[k].y) <= JOINT_TOL[k]) n++;
  }
  return n / SCORE_JOINTS.length;
}

function makeLevel(level, cands, seed) {
  const built = pickN(cands, cands.length, seed)
    .map((p) => ({ p, joints: buildPose(p) }))
    .map((c) => ({ ...c, weights: jointWeights(c.joints) }))
    .filter((c) => distinctCount(c.weights) >= 2);
  // 서로 너무 닮은 틀은 빼고 고르되, 50개가 안 되면 기준을 조금씩 푼다
  let chosen = [];
  for (const limit of [0.82, 0.9, 0.95, 1.01]) {
    chosen = [];
    for (const c of built) {
      if (chosen.every((o) => similarity(o.joints, c.joints) < limit)) chosen.push(c);
      if (chosen.length === 50) break;
    }
    if (chosen.length === 50) break;
  }
  return chosen.map((c, i) => ({
    id: `${level}${String(i + 1).padStart(2, '0')}`,
    level,
    jump: !!c.p.isJump,
    tag: c.p.tag,
    joints: c.joints,
    weights: c.weights,
  }));
}

export const LEVEL_NAMES = { L: '하', M: '중', H: '상' };
export const POSES = [
  ...makeLevel('L', candidatesLow(), 11),
  ...makeLevel('M', candidatesMid(), 22),
  ...makeLevel('H', candidatesHigh(), 33),
];
const BY_ID = Object.fromEntries(POSES.map((p) => [p.id, p]));
export const getPose = (id) => BY_ID[id];

// difficulty: '하' | '중' | '상' | '점점'
export function buildWallList(difficulty, n, random = Math.random) {
  const pool = (lv) => POSES.filter((p) => p.level === lv);
  const levelAt = (i) => {
    if (difficulty === '하') return 'L';
    if (difficulty === '중') return 'M';
    if (difficulty === '상') return 'H';
    const third = i / Math.max(1, n); // 점점 어렵게: 앞 1/3 하, 가운데 중, 끝 상
    return third < 1 / 3 ? 'L' : third < 2 / 3 ? 'M' : 'H';
  };
  const out = [];
  let prev = null;
  for (let i = 0; i < n; i++) {
    const list = pool(levelAt(i)).filter((p) => p.id !== prev);
    const pick = list[Math.floor(random() * list.length)];
    out.push(pick.id);
    prev = pick.id;
  }
  return out;
}

/**
 * pose: 틀(POSES의 한 항목), det: 인식된 관절(몸 단위, 없으면 null)
 * 좌우로 조금 비켜 서도 괜찮도록 골반 가운데를 ±0.15까지 맞춘다.
 * 결과 pct는 틀을 채운 정도(%)다.
 */
export function scoreJoints(pose, det) {
  const tpl = pose.joints;
  const w = pose.weights;
  const ok = {};
  if (!det) {
    for (const k of SCORE_JOINTS) ok[k] = false;
    return { pct: 0, ok };
  }
  let shift = 0;
  if (det.lHip && det.rHip) {
    const dc = (det.lHip.x + det.rHip.x) / 2;
    const tc = (tpl.lHip.x + tpl.rHip.x) / 2;
    shift = Math.max(-0.15, Math.min(0.15, dc - tc));
  }
  let hit = 0, total = 0;
  for (const k of SCORE_JOINTS) {
    total += w[k];
    const d = det[k];
    const t = tpl[k];
    if (!d) { ok[k] = false; continue; }
    const dist = Math.hypot(d.x - shift - t.x, d.y - t.y);
    ok[k] = dist <= JOINT_TOL[k];
    if (ok[k]) hit += w[k];
  }
  return { pct: Math.round((hit / total) * 100), ok, shift };
}

// 게임 일정: 첫 벽은 시작 6초 뒤, 그 뒤로 벽 간격마다
export const LEAD_MS = 6000;
export function wallCount(durationSec, intervalSec) {
  return Math.max(1, Math.floor((durationSec * 1000 - LEAD_MS) / (intervalSec * 1000)) + 1);
}
export function arrivalAt(startAt, intervalSec, i) {
  return startAt + LEAD_MS + i * intervalSec * 1000;
}
