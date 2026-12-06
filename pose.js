// 카메라와 관절 인식(MediaPipe Pose Landmarker). 모든 처리는 이 기기 안에서만 한다.
const MP_VERSION = '1.3.0';
const VISION_URL = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MP_VERSION}/vision_bundle.mjs`;
const WASM_URL = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MP_VERSION}/wasm`;
// 갤럭시탭 보급형에서도 돌아가도록 가벼운(lite) 모델을 쓴다
const MODEL_URLS = [
  'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task',
  'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/latest/pose_landmarker_lite.task',
];

// MediaPipe 관절 번호(사람 기준 왼쪽/오른쪽)
const MP = {
  nose: 0, lSh: 11, rSh: 12, lEl: 13, rEl: 14, lWr: 15, rWr: 16,
  lHip: 23, rHip: 24, lKn: 25, rKn: 26, lAn: 27, rAn: 28,
};
const PAIRS = [['lSh', 'rSh'], ['lEl', 'rEl'], ['lWr', 'rWr'], ['lHip', 'rHip'], ['lKn', 'rKn'], ['lAn', 'rAn']];

export class Camera {
  constructor(video) {
    this.video = video;
    this.stream = null;
  }
  async start() {
    if (!navigator.mediaDevices?.getUserMedia) throw new Error('nocamera');
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
      });
    } catch (e) {
      if (e && (e.name === 'NotAllowedError' || e.name === 'SecurityError')) throw new Error('denied');
      throw new Error('nocamera');
    }
    this.video.srcObject = this.stream;
    this.video.muted = true;
    this.video.playsInline = true;
    await this.video.play();
    if (!this.video.videoWidth) {
      await new Promise((r) => this.video.addEventListener('loadedmetadata', r, { once: true }));
    }
  }
  stop() {
    if (this.stream) this.stream.getTracks().forEach((t) => t.stop());
    this.stream = null;
  }
}

let landmarkerPromise = null;
export function loadPoseModel() {
  if (landmarkerPromise) return landmarkerPromise;
  landmarkerPromise = (async () => {
    const vision = await import(VISION_URL);
    const fileset = await vision.FilesetResolver.forVisionTasks(WASM_URL);
    const make = (delegate, url) =>
      vision.PoseLandmarker.createFromOptions(fileset, {
        baseOptions: { modelAssetPath: url, delegate },
        runningMode: 'VIDEO',
        numPoses: 2,
        minPoseDetectionConfidence: 0.5,
        minPosePresenceConfidence: 0.5,
        minTrackingConfidence: 0.5,
      });
    let lastErr = null;
    for (const url of MODEL_URLS) {
      for (const delegate of ['GPU', 'CPU']) {
        try {
          return await make(delegate, url);
        } catch (e) {
          console.warn(`인식 프로그램 준비 실패(${delegate})`, e);
          lastErr = e;
        }
      }
    }
    throw lastErr || new Error('model');
  })();
  landmarkerPromise.catch(() => { landmarkerPromise = null; });
  return landmarkerPromise;
}

export class PoseTracker {
  constructor(landmarker) {
    this.lm = landmarker;
    this.lastTs = 0;
  }
  /**
   * 영상 한 장면에서 화면 가운데에 가장 가까운 사람의 관절을 돌려준다.
   * fit: 화면에 영상이 그려진 자리 {x, y, w, h}. 좌우 반전(거울)해서 화면 좌표로 바꾼다.
   * 반환: { head, lSh, ... } (화면 픽셀, 안 보이는 관절은 없음) 또는 null
   */
  detect(video, fit) {
    let ts = performance.now();
    if (ts <= this.lastTs) ts = this.lastTs + 1;
    this.lastTs = ts;
    let res;
    try {
      res = this.lm.detectForVideo(video, ts);
    } catch (e) {
      console.warn(e);
      return null;
    }
    const people = res?.landmarks || [];
    if (!people.length) return null;
    let best = null, bestD = Infinity;
    for (const p of people) {
      const cx = (p[MP.lHip].x + p[MP.rHip].x) / 2;
      const d = Math.abs(cx - 0.5);
      if (d < bestD) { bestD = d; best = p; }
    }
    const out = {};
    const toScreen = (pt) => ({ x: fit.x + (1 - pt.x) * fit.w, y: fit.y + pt.y * fit.h, v: pt.visibility ?? 1 });
    for (const [k, idx] of Object.entries(MP)) {
      const pt = best[idx];
      if (!pt) continue;
      const s = toScreen(pt);
      // 화면 밖이거나 잘 안 보이는 관절은 버린다
      const inside = pt.x > -0.02 && pt.x < 1.02 && pt.y > -0.02 && pt.y < 1.02;
      if (s.v >= 0.5 && inside) out[k === 'nose' ? 'head' : k] = s;
    }
    // 거울 화면 기준으로 l = 화면 왼쪽이 되도록 어깨 위치를 보고 맞춘다
    if (out.lSh && out.rSh && out.lSh.x > out.rSh.x) {
      for (const [a, b] of PAIRS) {
        const t = out[a];
        if (out[b]) out[a] = out[b]; else delete out[a];
        if (t) out[b] = t; else delete out[b];
      }
    }
    return out;
  }
}
