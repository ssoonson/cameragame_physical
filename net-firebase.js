// 공통 net 인터페이스를 Firebase Realtime Database로 구현
// (Cloudflare로 바꿀 때는 같은 함수 이름으로 net-cloudflare.js를 만들어 바꿔 끼운다)
const FB = 'https://www.gstatic.com/firebasejs/13.4.0';

let db = null;
let api = null;
let uid = null;
let offset = 0;
let connected = false;
const connListeners = new Set();

export function isConfigured(config) {
  return !!(config && config.apiKey && config.databaseURL && config.projectId);
}

export async function connect(config) {
  if (db) return { uid };
  const [{ initializeApp }, auth, database] = await Promise.all([
    import(`${FB}/firebase-app.js`),
    import(`${FB}/firebase-auth.js`),
    import(`${FB}/firebase-database.js`),
  ]);
  api = database;
  const app = initializeApp(config);
  const a = auth.getAuth(app);
  const cred = await auth.signInAnonymously(a);
  uid = cred.user.uid;
  db = database.getDatabase(app);
  database.onValue(database.ref(db, '.info/serverTimeOffset'), (s) => { offset = s.val() || 0; });
  database.onValue(database.ref(db, '.info/connected'), (s) => {
    connected = !!s.val();
    connListeners.forEach((f) => f(connected));
  });
  return { uid };
}

export const serverNow = () => Date.now() + offset;
export const myId = () => uid;
export function onConnection(fn) {
  connListeners.add(fn);
  fn(connected);
  return () => connListeners.delete(fn);
}

const r = (path) => api.ref(db, path);

// 4자리 방 번호를 비어 있는(또는 12시간 넘게 지난) 자리에서 잡는다
export async function createRoom(settings) {
  for (let tries = 0; tries < 12; tries++) {
    const code = String(Math.floor(1000 + Math.random() * 9000));
    const now = serverNow();
    const res = await api.runTransaction(r(`rooms/${code}`), (cur) => {
      if (cur && cur.host && cur.host.createdAt > now - 12 * 3600 * 1000) return; // 사용 중
      return { host: { uid, createdAt: now }, state: 'lobby', round: 0, settings };
    });
    if (res.committed) return code;
  }
  throw new Error('noroom');
}

export function watchRoom(code, cb) {
  return api.onValue(r(`rooms/${code}`), (s) => cb(s.val()), () => cb(null));
}

export async function roomExists(code) {
  const s = await api.get(r(`rooms/${code}/host`));
  return s.exists();
}

export function updateRoom(code, data) {
  return api.update(r(`rooms/${code}`), data);
}

export function deleteRoom(code) {
  return api.remove(r(`rooms/${code}`));
}

// 모둠 번호 잡기. 같은 기기(같은 uid)는 다시 들어올 수 있다.
export async function joinTeam(code, team, name) {
  if (!(await roomExists(code))) throw new Error('noroom');
  const teamRef = r(`rooms/${code}/teams/${team}`);
  const res = await api.runTransaction(teamRef, (cur) => {
    if (cur && cur.uid && cur.uid !== uid) return;
    return { uid, name, online: true, joinedAt: serverNow() };
  });
  if (!res.committed) throw new Error('taken');
  const onlineRef = r(`rooms/${code}/teams/${team}/online`);
  await api.onDisconnect(onlineRef).set(false);
  // 와이파이가 끊겼다 다시 붙으면 온라인으로 되돌린다
  onConnection((c) => {
    if (c) {
      api.onDisconnect(onlineRef).set(false).catch(() => {});
      api.set(onlineRef, true).catch(() => {});
    }
  });
}

export function sendResult(code, round, team, wallIdx, result, live) {
  return api.update(r(`rooms/${code}`), {
    [`results/${round}/${team}/${wallIdx}`]: result,
    [`live/${team}`]: live,
  });
}
