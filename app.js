import * as THREE from 'three';

/* ============================================================================
   Data: Egyptian Ramadan TV Channels & Carton Customizer Options
   ============================================================================ */
const TV_CHANNELS = [
  {
    id: 'boogy',
    ch: 'CH 01',
    name: 'بوجي وطمطم',
    desc: 'ماسبيرو زمان • رمضان',
    videoId: 'jxlbYNEsymc',
    playlist: 'jxlbYNEsymc,y9xRxPAzriE,z7NlUYesgMg,Kqi4BbEFXDQ,3op6MSp2poo,20YLJtdv0RE'
  },
  {
    id: 'nelly',
    ch: 'CH 02',
    name: 'فوازير نيللي',
    desc: 'القناة الأولى المصرية • HD',
    videoId: 'MZ9QGAyuubU',
    playlist: 'MZ9QGAyuubU,mrrvjF5dZIk,Hr5MfGoONCY'
  },
  {
    id: 'egypt91',
    ch: 'CH 03',
    name: 'التلفزيون المصري 1991',
    desc: 'ذكريات رمضان زمان',
    videoId: '6NN1Vn4smQc',
    playlist: '6NN1Vn4smQc,aIn6XpLG35A,g3tPEUCVNw4'
  },
  {
    id: 'ramadankareem',
    ch: 'CH 04',
    name: 'مسلسل رمضان كريم',
    desc: 'دراما الحارة المصرية',
    videoId: '3pY6ZkSmxbE',
    playlist: '3pY6ZkSmxbE,TpqH0rA2s2I'
  },
  {
    id: 'classic97',
    ch: 'CH 05',
    name: 'رمضان الزمن الجميل',
    desc: 'دراما وسهرات 1997',
    videoId: 'EIPviloE8Xg',
    playlist: 'EIPviloE8Xg,b9T6UydOuA0,y-7wdAGyRZA'
  }
];

const CARTON_STYLES = [
  { id: 'deratk', name: 'تمور ديرتك', body: '#c88c4b', trim: '#6b3e1b' },
  { id: 'qassim', name: 'تمور القصيم', body: '#2c6b43', trim: '#f2ead8' },
  { id: 'sudair', name: 'تمور سدير', body: '#9b4a2c', trim: '#f0d8a8' },
  { id: 'thadiq', name: 'تمور ثادق', body: '#5c4b2d', trim: '#e0c078' },
  { id: 'zulfi', name: 'تمور الزلفي', body: '#82342f', trim: '#f7ece0' },
  { id: 'janoob', name: 'تمور الجنوب', body: '#35595e', trim: '#e8d4ad' },
  { id: 'ahsa', name: 'تمور الأحساء', body: '#734525', trim: '#e4be73' },
  { id: 'madina', name: 'تمور المدينة', body: '#204a3d', trim: '#d9b563' },
  { id: 'summan', name: 'تمور الصمان', body: '#b07b48', trim: '#3f2614' },
  { id: 'hareeq', name: 'تمور الحريق', body: '#692a22', trim: '#e8c488' },
  { id: 'luxury', name: 'تمر فاخر', body: '#3b2416', trim: '#d9ad52' },
  { id: 'clear', name: 'علبة شفافة', body: '#d8cbb8', trim: '#6b4728' },
  { id: 'wood', name: 'صندوق خشب', body: '#8f5e34', trim: '#4b2d14' },
  { id: 'tanka', name: 'تنكة', body: '#b7b9b5', trim: '#8c2d23' },
  { id: 'quffa', name: 'قفة خوص', body: '#c8a76b', trim: '#78562b' }
];

const DATE_TYPES = ['سكري', 'خلاص', 'عجوة', 'صقعي', 'برحي', 'مجدول', 'صفري', 'مواكيل'];
const WEIGHTS = ['كيلو', '٣ كيلو'];
const CARDS = ['بدون', 'مبارك عليكم الشهر', 'رمضان كريم', 'شهركم مبارك', 'كل عام وأنتم بخير'];
const EXTRAS = ['بس تمر', 'دلة قهوة', 'مبخرة', 'مسباح'];
const RIBBONS = [
  { name: 'بدون', color: null },
  { name: 'ذهبي', color: '#d4a342' },
  { name: 'عنابي', color: '#7a2026' },
  { name: 'زيتي', color: '#4d5d33' },
  { name: 'أبيض', color: '#f5efe6' }
];
const PRESET_MESSAGES = [
  'مبارك عليكم الشهر',
  'رمضان كريم، وكل عام وأنتم بخير',
  'شهركم مبارك، وعساكم من عوّاده',
  'تقبّل الله منا ومنكم صالح الأعمال',
  'بلّغنا الله وإياكم رمضان وأعانكم على صيامه وقيامه',
  'الله يجعله شهر خير وبركة عليكم'
];

/* ============================================================================
   Persistent Local State
   ============================================================================ */
const STORAGE_KEY = 'karton_tamr_egypt_v1';
const defaultState = {
  owner: 'مصطفى',
  slug: 'qeu3kvp',
  cartons: [],
  channelIndex: 0
};

let state = loadState();
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    const parsed = JSON.parse(raw);
    return {
      owner: parsed.owner || 'مصطفى',
      slug: parsed.slug || 'qeu3kvp',
      cartons: Array.isArray(parsed.cartons) ? parsed.cartons : [],
      channelIndex: typeof parsed.channelIndex === 'number' ? parsed.channelIndex : 0
    };
  } catch {
    return structuredClone(defaultState);
  }
}
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
}

let draft = {
  styleId: 'qassim',
  dateType: 'سكري',
  weight: 'كيلو',
  card: 'مبارك عليكم الشهر',
  extra: 'بس تمر',
  ribbon: 'بدون',
  message: '',
  sender: ''
};

let uiMode = 'home'; // 'home' | 'step1' | 'step2' | 'modal'
let tvMuted = true;
let ambientMuted = true;
let soundCtx = null;
let ambientGain = null;
let osdTimer = null;

/* ============================================================================
   DOM References
   ============================================================================ */
const canvas = document.getElementById('gl');
const loaderEl = document.getElementById('loader');
const homeEl = document.getElementById('home');
const titleEl = document.getElementById('title');
const statEl = document.getElementById('stat');
const leftEl = document.getElementById('left');
const growEl = document.getElementById('grow');
const modalRoot = document.getElementById('modal-root');
const toastEl = document.getElementById('toast');
const hintEl = document.getElementById('hint');
const sndBtn = document.getElementById('snd');
const tvScreenEl = document.getElementById('tscr');
const tvIframe = document.getElementById('tv-iframe');
const tvStaticEl = document.getElementById('tv-static');
const tvOsdEl = document.getElementById('tv-osd');
const tvBezelEl = document.getElementById('tvh');
const tvMuteBtn = document.getElementById('tmute');
const tvChanBtn = document.getElementById('tchan');
const tvBarBtn = document.getElementById('tv-bar-btn');
const tvBarLabel = document.getElementById('tv-bar-label');
const tvDrawer = document.getElementById('tv-drawer');
const tvDrawerClose = document.getElementById('tv-drawer-close');
const tvChannelList = document.getElementById('tv-channel-list');

/* ============================================================================
   Helpers: Toast, Countdown, Audio Synthesis
   ============================================================================ */
let toastTimeout = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

function updateCountdown() {
  // Target: Ramadan 1448 AH estimated ~Feb 8, 2027 sunset Cairo time
  const now = new Date();
  let target = new Date('2027-02-08T15:35:00Z');
  if (now > target) {
    target = new Date(now.getTime() + 44 * 86400000 + 9 * 3600000);
  }
  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  if (days > 0) {
    leftEl.textContent = `باقي ${days} يوم و${hours} ساعات وتنفتح مع مغرب أول يوم رمضان`;
  } else {
    leftEl.textContent = `باقي ${hours} ساعات و${mins} دقيقة وتنفتح مع مغرب أول يوم رمضان`;
  }
}

function updateHomeText() {
  const n = state.cartons.length;
  document.title = `حوش ${state.owner}: حط لي كرتون تمر`;
  titleEl.textContent = `حوش ${state.owner}`;
  if (n === 0) {
    statEl.textContent = 'الحوش ينتظر أول كرتون';
  } else if (n === 1) {
    statEl.textContent = 'في الحوش كرتون تمر واحد';
  } else if (n === 2) {
    statEl.textContent = 'في الحوش كرتونين تمر';
  } else {
    statEl.textContent = `في الحوش ${n} كراتين تمر`;
  }

  if (n < 3) {
    const rem = 3 - n;
    growEl.textContent = rem === 1
      ? 'باقي كرتون واحد ويجيه القطو'
      : `باقي ${rem} كراتين ويجيه القطو`;
  } else {
    growEl.textContent = 'القطو وصل الحوش وصار يونس الجلسة!';
  }
  updateCountdown();
}

function ensureAudio() {
  if (soundCtx) return soundCtx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  soundCtx = new AC();
  ambientGain = soundCtx.createGain();
  ambientGain.gain.value = 0;
  ambientGain.connect(soundCtx.destination);

  // Warm desert breeze (filtered pink-ish noise)
  const bufSize = soundCtx.sampleRate * 2;
  const buf = soundCtx.createBuffer(1, bufSize, soundCtx.sampleRate);
  const data = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < bufSize; i++) {
    const white = Math.random() * 2 - 1;
    data[i] = (last + 0.03 * white) / 1.03;
    last = data[i];
    data[i] *= 2.2;
  }
  const src = soundCtx.createBufferSource();
  src.buffer = buf;
  src.loop = true;
  const filter = soundCtx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 260;
  filter.Q.value = 0.7;
  src.connect(filter);
  filter.connect(ambientGain);
  src.start();
  return soundCtx;
}

function toggleAmbientSound() {
  const ctx = ensureAudio();
  ambientMuted = !ambientMuted;
  sndBtn.textContent = ambientMuted ? 'تشغيل الصوت' : 'كتم الصوت';
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume();
    ambientGain.gain.setTargetAtTime(ambientMuted ? 0 : 0.12, ctx.currentTime, 0.25);
  }
}

function playDropChime() {
  if (ambientMuted) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume();
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(392, now);
  osc.frequency.exponentialRampToValueAtTime(523.25, now + 0.14);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.14, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.6);
}

function playClickSound() {
  if (ambientMuted) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume();
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(180, now);
  osc.frequency.exponentialRampToValueAtTime(60, now + 0.06);
  gain.gain.setValueAtTime(0.06, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.08);
}

/* ============================================================================
   Procedural Canvas Textures (Rich & Tactile)
   ============================================================================ */
function makeMudTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#c8a578';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4200; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = Math.random() * 4 + 1;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(235, 210, 172, 0.14)' : 'rgba(130, 92, 52, 0.12)';
    ctx.fillRect(x, y, r * 2.2, r);
  }
  ctx.strokeStyle = 'rgba(110, 74, 42, 0.10)';
  ctx.lineWidth = 2;
  for (let y = 32; y < 512; y += 44) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y + (Math.random() - 0.5) * 4);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSandTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#dec9a4';
  ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 16) {
    ctx.strokeStyle = 'rgba(176, 142, 96, 0.16)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    for (let x = 0; x <= 512; x += 32) {
      const yy = y + Math.sin((x / 512) * Math.PI * 4) * 5;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  for (let i = 0; i < 3500; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,248,230,0.2)' : 'rgba(155,120,76,0.14)';
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSaduTexture(repeatX = 2, repeatY = 2) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#8b1f22';
  ctx.fillRect(0, 0, 512, 512);

  // Dark stripes
  const drawStripe = (y, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(0, y, 512, h);
  };
  drawStripe(0, 42, '#221b17');
  drawStripe(42, 14, '#efe4cc');
  drawStripe(56, 10, '#221b17');
  drawStripe(456, 10, '#221b17');
  drawStripe(466, 14, '#efe4cc');
  drawStripe(480, 32, '#221b17');

  drawStripe(190, 26, '#221b17');
  drawStripe(216, 12, '#efe4cc');
  drawStripe(284, 12, '#efe4cc');
  drawStripe(296, 26, '#221b17');

  // Diamonds
  const drawDiamond = (cx, cy, rx, ry, fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(cx, cy - ry);
    ctx.lineTo(cx + rx, cy);
    ctx.lineTo(cx, cy + ry);
    ctx.lineTo(cx - rx, cy);
    ctx.closePath();
    ctx.fill();
  };
  for (let x = 32; x < 512; x += 64) {
    drawDiamond(x, 128, 22, 34, '#efe4cc');
    drawDiamond(x, 128, 13, 21, '#221b17');
    drawDiamond(x, 128, 6, 9, '#b82c2c');

    drawDiamond(x, 384, 22, 34, '#efe4cc');
    drawDiamond(x, 384, 13, 21, '#221b17');
    drawDiamond(x, 384, 6, 9, '#b82c2c');

    drawDiamond(x, 256, 14, 18, '#efe4cc');
    drawDiamond(x, 256, 7, 9, '#8b1f22');
  }
  // Subtle weave lines
  ctx.fillStyle = 'rgba(0,0,0,0.06)';
  for (let x = 0; x < 512; x += 4) ctx.fillRect(x, 0, 1, 512);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeDoorTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#5f371b';
  ctx.fillRect(0, 0, 256, 512);

  // Planks
  ctx.strokeStyle = '#381f0e';
  ctx.lineWidth = 4;
  for (let x = 32; x < 256; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  // Painted Najdi geometric triangles
  const colors = ['#d9a441', '#c73e2b', '#2f6a6b', '#f2e4c9'];
  for (let row = 0; row < 4; row++) {
    const y = 70 + row * 105;
    ctx.fillStyle = '#2d180a';
    ctx.fillRect(14, y - 16, 228, 32);
    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = colors[(i + row) % colors.length];
      ctx.beginPath();
      ctx.moveTo(22 + i * 31, y + 12);
      ctx.lineTo(37 + i * 31, y - 12);
      ctx.lineTo(52 + i * 31, y + 12);
      ctx.closePath();
      ctx.fill();
    }
  }
  // Brass studs
  ctx.fillStyle = '#d9b15f';
  for (let y = 32; y < 500; y += 68) {
    for (let x = 22; x < 245; x += 42) {
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeWoodTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#734422';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 120; i++) {
    const y = Math.random() * 256;
    ctx.strokeStyle = Math.random() > 0.5 ? 'rgba(54, 28, 12, 0.28)' : 'rgba(150, 96, 52, 0.2)';
    ctx.lineWidth = Math.random() * 4 + 1;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(85, y + (Math.random() - 0.5) * 14, 170, y + (Math.random() - 0.5) * 14, 256, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCartonTexture(style, dateType, weight, side = 'top') {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 384;
  const ctx = c.getContext('2d');
  ctx.fillStyle = style.body;
  ctx.fillRect(0, 0, 512, 384);

  // Ornamental inner border
  ctx.strokeStyle = style.trim;
  ctx.lineWidth = 12;
  ctx.strokeRect(18, 18, 476, 348);
  ctx.lineWidth = 3;
  ctx.strokeRect(32, 32, 448, 320);

  // Corner diamonds
  const drawMiniD = (x, y) => {
    ctx.fillStyle = style.trim;
    ctx.beginPath();
    ctx.moveTo(x, y - 10);
    ctx.lineTo(x + 10, y);
    ctx.lineTo(x, y + 10);
    ctx.lineTo(x - 10, y);
    ctx.closePath();
    ctx.fill();
  };
  drawMiniD(48, 48); drawMiniD(464, 48); drawMiniD(48, 336); drawMiniD(464, 336);

  // Center label
  ctx.fillStyle = style.trim;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = side === 'top' ? 'bold 54px Lalezar, Tajawal, sans-serif' : 'bold 42px Lalezar, Tajawal, sans-serif';
  ctx.fillText(style.name, 256, side === 'top' ? 128 : 138);

  ctx.font = 'bold 34px Tajawal, sans-serif';
  ctx.fillText(`تمر ${dateType} • ${weight}`, 256, side === 'top' ? 202 : 210);

  // Subtle decorative dates illustration
  ctx.fillStyle = '#4a2412';
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.ellipse(256 + i * 24, side === 'top' ? 278 : 284, 14, 9, 0.25 * (i % 2 ? 1 : -1), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.ellipse(253 + i * 24, side === 'top' ? 275 : 281, 6, 3, 0.25 * (i % 2 ? 1 : -1), 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCardTexture(text) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 320;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fcf6e8';
  ctx.fillRect(0, 0, 256, 320);
  ctx.strokeStyle = '#c4923e';
  ctx.lineWidth = 8;
  ctx.strokeRect(12, 12, 232, 296);
  ctx.strokeStyle = '#8b1f22';
  ctx.lineWidth = 2;
  ctx.strokeRect(22, 22, 212, 276);

  // Crescent
  ctx.fillStyle = '#c4923e';
  ctx.beginPath();
  ctx.arc(128, 76, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fcf6e8';
  ctx.beginPath();
  ctx.arc(118, 70, 21, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#3b2110';
  ctx.textAlign = 'center';
  ctx.font = 'bold 28px Lalezar, Tajawal, sans-serif';
  const words = text.split(' ');
  const mid = Math.ceil(words.length / 2);
  const l1 = words.slice(0, mid).join(' ');
  const l2 = words.slice(mid).join(' ');
  ctx.fillText(l1, 128, 170);
  if (l2) ctx.fillText(l2, 128, 212);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ============================================================================
   Three.js Scene Setup
   ============================================================================ */
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xe3d1b6, 0.0145);

const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 160);

// Sky gradient dome (golden pre-sunset teal-to-sand)
const skyGeo = new THREE.SphereGeometry(90, 32, 20);
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide,
  depthWrite: false,
  uniforms: {
    topColor: { value: new THREE.Color(0x6d99a6) },
    midColor: { value: new THREE.Color(0xbfd0cf) },
    bottomColor: { value: new THREE.Color(0xf0d8b6) }
  },
  vertexShader: `
    varying vec3 vWorldPos;
    void main() {
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,
  fragmentShader: `
    uniform vec3 topColor;
    uniform vec3 midColor;
    uniform vec3 bottomColor;
    varying vec3 vWorldPos;
    void main() {
      float h = normalize(vWorldPos).y;
      vec3 col = mix(bottomColor, midColor, smoothstep(-0.08, 0.25, h));
      col = mix(col, topColor, smoothstep(0.22, 0.85, h));
      gl_FragColor = vec4(col, 1.0);
    }
  `
});
scene.add(new THREE.Mesh(skyGeo, skyMat));

// Soft Crescent Moon in the sky
const moonGroup = new THREE.Group();
const moonMat = new THREE.MeshBasicMaterial({ color: 0xfff6dc, transparent: true, opacity: 0.92 });
const moonOuter = new THREE.Mesh(new THREE.CircleGeometry(1.7, 32), moonMat);
const moonCut = new THREE.Mesh(new THREE.CircleGeometry(1.48, 32), new THREE.MeshBasicMaterial({ color: 0x8fb0b6 }));
moonCut.position.set(0.55, 0.35, 0.02);
moonGroup.add(moonOuter, moonCut);
moonGroup.position.set(-16, 15.5, -36);
moonGroup.lookAt(0, 2, 0);
scene.add(moonGroup);

// Lighting: warm golden afternoon key + soft cool sky bounce
const hemiLight = new THREE.HemisphereLight(0xcbe0e6, 0xc89a67, 0.85);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xffdfb0, 1.85);
sunLight.position.set(-12, 14, 9);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.near = 2;
sunLight.shadow.camera.far = 42;
sunLight.shadow.camera.left = -16;
sunLight.shadow.camera.right = 16;
sunLight.shadow.camera.top = 16;
sunLight.shadow.camera.bottom = -16;
sunLight.shadow.bias = -0.0005;
scene.add(sunLight);

const fillLight = new THREE.DirectionalLight(0xffead2, 0.45);
fillLight.position.set(10, 6, 8);
scene.add(fillLight);

// Shared textures & materials
const mudTex = makeMudTexture();
const sandTex = makeSandTexture();
const saduTex = makeSaduTexture(2, 1.4);
const saduSmallTex = makeSaduTexture(1, 1);
const doorTex = makeDoorTexture();
const woodTex = makeWoodTexture();

const mudMat = new THREE.MeshStandardMaterial({ map: mudTex, roughness: 0.92, metalness: 0.02 });
const whiteParapetMat = new THREE.MeshStandardMaterial({ color: 0xf4eee2, roughness: 0.86 });
const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.72, metalness: 0.05 });
const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x3f2412, roughness: 0.76 });
const brassMat = new THREE.MeshStandardMaterial({ color: 0xc9963b, roughness: 0.28, metalness: 0.82 });
const ironMat = new THREE.MeshStandardMaterial({ color: 0x262321, roughness: 0.52, metalness: 0.72 });
const clayMat = new THREE.MeshStandardMaterial({ color: 0xa6633e, roughness: 0.88 });
const saduMat = new THREE.MeshStandardMaterial({ map: saduTex, roughness: 0.92 });
const saduSmallMat = new THREE.MeshStandardMaterial({ map: saduSmallTex, roughness: 0.9 });

/* ============================================================================
   Ground & Rolling Desert Sand Dunes
   ============================================================================ */
const groundGeo = new THREE.PlaneGeometry(110, 110, 64, 64);
groundGeo.rotateX(-Math.PI / 2);
const gPos = groundGeo.attributes.position;
for (let i = 0; i < gPos.count; i++) {
  const x = gPos.getX(i);
  const z = gPos.getZ(i);
  const dist = Math.hypot(x, z - 1);
  if (dist > 10) {
    const t = Math.min((dist - 10) / 18, 1);
    const dune = Math.sin(x * 0.14 + z * 0.08) * 1.4 + Math.cos(z * 0.11 - x * 0.05) * 1.0 + 0.6;
    gPos.setY(i, dune * t * t * 1.8);
  }
}
groundGeo.computeVertexNormals();
const ground = new THREE.Mesh(groundGeo, new THREE.MeshStandardMaterial({ map: sandTex, roughness: 0.96 }));
ground.receiveShadow = true;
scene.add(ground);

/* ============================================================================
   Traditional Najdi Mud-Brick House + Watchtower + Ramadan Iftar Cannon
   ============================================================================ */
const houseGroup = new THREE.Group();
houseGroup.position.set(-0.6, 0, -5.8);
scene.add(houseGroup);

// Main house block
const mainBody = new THREE.Mesh(new THREE.BoxGeometry(10.8, 4.2, 4.6), mudMat);
mainBody.position.set(0, 2.1, 0);
mainBody.castShadow = true;
mainBody.receiveShadow = true;
houseGroup.add(mainBody);

// Upper recessed terrace
const upperBody = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.8, 3.2), mudMat);
upperBody.position.set(-1.4, 5.1, -0.5);
upperBody.castShadow = true;
upperBody.receiveShadow = true;
houseGroup.add(upperBody);

// White stepped roof crenellations (شرفات)
function addParapets(xStart, xEnd, y, z, step = 0.68) {
  for (let x = xStart; x <= xEnd; x += step) {
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.28, 0.22), whiteParapetMat);
    base.position.set(x, y + 0.14, z);
    base.castShadow = true;
    houseGroup.add(base);
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.2), whiteParapetMat);
    tip.position.set(x, y + 0.36, z);
    tip.castShadow = true;
    houseGroup.add(tip);
  }
}
addParapets(-5.1, 5.1, 4.2, 2.22, 0.68);
addParapets(-3.9, 1.1, 6.0, 1.02, 0.62);

// Protruding wooden rain spouts (مرازيم)
for (const x of [-4.2, -1.6, 1.5, 4.1]) {
  const spout = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.85), darkWoodMat);
  spout.position.set(x, 4.02, 2.55);
  spout.rotation.x = 0.08;
  spout.castShadow = true;
  houseGroup.add(spout);
}

// Triangular vents (فرجات)
const ventGeo = new THREE.ConeGeometry(0.16, 0.24, 3);
const ventMat = new THREE.MeshStandardMaterial({ color: 0x3a2011, roughness: 0.95 });
for (let x = -4.2; x <= 4.2; x += 0.84) {
  const v = new THREE.Mesh(ventGeo, ventMat);
  v.position.set(x, 3.45, 2.31);
  v.scale.set(1, 1, 0.3);
  houseGroup.add(v);
}

// Painted geometric wooden door
const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.72, 2.52, 0.22), whiteParapetMat);
doorFrame.position.set(0.1, 1.26, 2.28);
houseGroup.add(doorFrame);

const doorMesh = new THREE.Mesh(
  new THREE.BoxGeometry(1.42, 2.28, 0.14),
  new THREE.MeshStandardMaterial({ map: doorTex, roughness: 0.72 })
);
doorMesh.position.set(0.1, 1.16, 2.35);
houseGroup.add(doorMesh);

// Painted Windows
function addWindow(wx, wy) {
  const wf = new THREE.Mesh(new THREE.BoxGeometry(0.96, 1.12, 0.16), whiteParapetMat);
  wf.position.set(wx, wy, 2.28);
  houseGroup.add(wf);
  const wInner = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.86, 0.14),
    new THREE.MeshStandardMaterial({ map: doorTex, roughness: 0.78 })
  );
  wInner.position.set(wx, wy, 2.32);
  houseGroup.add(wInner);
}
addWindow(-2.8, 2.1);
addWindow(2.9, 2.1);

// Corner Watchtower (مربعة) with Ramadan Iftar Cannon (مدفع رمضان)
const tower = new THREE.Mesh(new THREE.BoxGeometry(2.6, 6.2, 2.6), mudMat);
tower.position.set(4.5, 3.1, -0.4);
tower.castShadow = true;
tower.receiveShadow = true;
houseGroup.add(tower);

for (let i = -1; i <= 1; i++) {
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.3, 0.24), whiteParapetMat);
  b.position.set(4.5 + i * 0.78, 6.35, 0.82);
  houseGroup.add(b);
}

const cannonGroup = new THREE.Group();
cannonGroup.position.set(4.4, 6.2, 0.1);
cannonGroup.rotation.y = -0.35;
const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.21, 1.55, 16), ironMat);
barrel.rotation.x = Math.PI / 2 - 0.18;
barrel.position.set(0, 0.42, 0.25);
barrel.castShadow = true;
cannonGroup.add(barrel);
const wheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.08, 16);
wheelGeo.rotateZ(Math.PI / 2);
const lw = new THREE.Mesh(wheelGeo, darkWoodMat); lw.position.set(-0.28, 0.32, 0);
const rw = new THREE.Mesh(wheelGeo, darkWoodMat); rw.position.set(0.28, 0.32, 0);
cannonGroup.add(lw, rw);
houseGroup.add(cannonGroup);

// Flanking Courtyard Walls
const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.65, 2.2, 7.6), mudMat);
leftWall.position.set(-5.7, 1.1, -0.8);
leftWall.castShadow = true; leftWall.receiveShadow = true;
scene.add(leftWall);

const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.65, 2.2, 7.6), mudMat);
rightWall.position.set(5.4, 1.1, -0.8);
rightWall.castShadow = true; rightWall.receiveShadow = true;
scene.add(rightWall);

// Clay water jars (أزيار) on the left
function addClayJar(x, z, scale = 1) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.38, 18, 16), clayMat);
  body.scale.set(1, 1.25, 1);
  body.position.y = 0.46;
  body.castShadow = true;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.26, 16), clayMat);
  neck.position.y = 0.96;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.035, 10, 18), clayMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 1.08;
  g.add(body, neck, rim);
  g.position.set(x, 0, z);
  g.scale.setScalar(scale);
  scene.add(g);
}
addClayJar(-4.65, -2.5, 1.0);
addClayJar(-4.15, -2.9, 0.78);
addClayJar(-4.85, -1.7, 0.85);

/* ============================================================================
   Swaying Date Palm Trees
   ============================================================================ */
const palmCrowns = [];
const palmTrunkMat = new THREE.MeshStandardMaterial({ color: 0x6e4a2b, roughness: 0.95 });
const palmLeafMat = new THREE.MeshStandardMaterial({ color: 0x4b6e35, roughness: 0.78, side: THREE.DoubleSide });
const dateBunchMat = new THREE.MeshStandardMaterial({ color: 0xb97a26, roughness: 0.7 });

function addPalmTree(x, z, height = 5.4, lean = 0.12) {
  const tree = new THREE.Group();
  tree.position.set(x, 0, z);

  const segments = 7;
  let curY = 0;
  let curX = 0;
  for (let i = 0; i < segments; i++) {
    const segH = height / segments;
    const rBot = 0.28 - i * 0.022;
    const rTop = 0.25 - i * 0.022;
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, segH + 0.05, 9), palmTrunkMat);
    seg.position.set(curX, curY + segH / 2, 0);
    seg.rotation.z = -lean * (i / segments);
    seg.castShadow = true;
    tree.add(seg);
    curY += segH;
    curX += Math.sin(lean * (i / segments)) * segH * 0.7;
  }

  const crown = new THREE.Group();
  crown.position.set(curX, curY, 0);
  const frondCount = 9;
  for (let i = 0; i < frondCount; i++) {
    const angle = (i / frondCount) * Math.PI * 2;
    const frondWrap = new THREE.Group();
    frondWrap.rotation.y = angle;
    const frondGeo = new THREE.ConeGeometry(0.32, 2.7, 5);
    frondGeo.scale(1, 1, 0.18);
    frondGeo.rotateX(Math.PI / 2 - 0.32);
    frondGeo.translate(0, 0.1, 1.25);
    const frond = new THREE.Mesh(frondGeo, palmLeafMat);
    frond.castShadow = true;
    frondWrap.add(frond);
    crown.add(frondWrap);
  }
  // Hanging date bunches
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4;
    const bunch = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), dateBunchMat);
    bunch.scale.set(0.85, 1.35, 0.85);
    bunch.position.set(Math.cos(a) * 0.36, -0.36, Math.sin(a) * 0.36);
    crown.add(bunch);
  }
  tree.add(crown);
  scene.add(tree);
  palmCrowns.push({ crown, phase: Math.random() * Math.PI * 2, speed: 0.9 + Math.random() * 0.4 });
}
addPalmTree(-7.2, -5.0, 6.2, 0.16);
addPalmTree(-6.1, -8.8, 5.4, -0.1);
addPalmTree(6.2, -7.2, 6.5, -0.15);
addPalmTree(7.4, -4.4, 5.0, 0.14);
addPalmTree(1.2, -10.8, 6.8, 0.08);

/* ============================================================================
   Glowing Ramadan Brass Lanterns
   ============================================================================ */
const lanternMeshes = [];
const lanternLights = [];
function addLantern(x, y, z, scale = 1, addLight = false) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.08, 6), brassMat);
  const glass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.11, 0.28, 6),
    new THREE.MeshStandardMaterial({
      color: 0xffd788,
      emissive: 0xff9f38,
      emissiveIntensity: 1.4,
      roughness: 0.25
    })
  );
  glass.position.y = 0.18;
  const dome = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.18, 6), brassMat);
  dome.position.y = 0.4;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.015, 8, 12), brassMat);
  ring.position.y = 0.51;
  g.add(base, glass, dome, ring);
  g.position.set(x, y, z);
  g.scale.setScalar(scale);
  scene.add(g);
  lanternMeshes.push({ mesh: g, glass, baseY: y, phase: Math.random() * Math.PI * 2 });
  if (addLight) {
    const pt = new THREE.PointLight(0xffb554, 1.4, 5.5, 2);
    pt.position.set(x, y + 0.25 * scale, z);
    scene.add(pt);
    lanternLights.push({ light: pt, baseInt: 1.35, phase: Math.random() * Math.PI * 2 });
  }
}
addLantern(-2.8, 0, 1.3, 1.15, true);
addLantern(2.6, 0, 1.2, 1.15, true);
addLantern(-5.7, 2.2, 1.2, 0.9, false);
addLantern(-5.7, 2.2, -1.8, 0.9, false);
addLantern(5.4, 2.2, 1.2, 0.9, false);
addLantern(5.4, 2.2, -1.8, 0.9, false);

/* ============================================================================
   Foreground Courtyard: Sadu Rug, Bolster Cushions, Seated Character
   ============================================================================ */
const rug = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.06, 3.8), saduMat);
rug.position.set(-0.2, 0.03, 0.2);
rug.receiveShadow = true;
scene.add(rug);

function addBolster(x, z, rotY = 0) {
  const b = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.36, 0.42), saduSmallMat);
  b.position.set(x, 0.24, z);
  b.rotation.y = rotY;
  b.castShadow = true;
  b.receiveShadow = true;
  scene.add(b);
}
addBolster(-1.2, -1.25, 0.04);
addBolster(0.8, -1.25, -0.04);
addBolster(-2.55, 0.1, Math.PI / 2);

// Stylized 3D Host Character (seated on the Sadu rug with thobe, bisht, shemagh)
const charGroup = new THREE.Group();
charGroup.position.set(-1.75, 0.06, 0.28);
charGroup.rotation.y = 0.58;

const thobeMat = new THREE.MeshStandardMaterial({ color: 0xf4efe4, roughness: 0.8 });
const bishtMat = new THREE.MeshStandardMaterial({ color: 0x4b2f1c, roughness: 0.86 });
const skinMat = new THREE.MeshStandardMaterial({ color: 0xc9966b, roughness: 0.72 });
const shemaghMat = new THREE.MeshStandardMaterial({ color: 0xf8f5ee, roughness: 0.85 });

// Seated base
const legs = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.52, 0.28, 12), thobeMat);
legs.position.y = 0.14;
legs.castShadow = true;
charGroup.add(legs);

// Torso + Bisht
const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.38, 0.72, 12), bishtMat);
torso.position.y = 0.58;
torso.castShadow = true;
charGroup.add(torso);

// Gold bisht trim
const trimL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.68, 0.06), brassMat);
trimL.position.set(-0.08, 0.58, 0.29);
const trimR = trimL.clone();
trimR.position.x = 0.08;
charGroup.add(trimL, trimR);

// Head + Shemagh + Iqal
const head = new THREE.Mesh(new THREE.SphereGeometry(0.21, 16, 16), skinMat);
head.position.y = 1.12;
head.castShadow = true;
charGroup.add(head);

const shemagh = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.52, 12), shemaghMat);
shemagh.position.set(0, 1.15, -0.05);
shemagh.rotation.x = -0.18;
shemagh.castShadow = true;
charGroup.add(shemagh);

const iqal = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.032, 8, 20), ironMat);
iqal.rotation.x = Math.PI / 2 - 0.12;
iqal.position.set(0, 1.28, 0.02);
charGroup.add(iqal);

// Small coffee cup (فنجان) in hand
const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.04, 0.08, 12), whiteParapetMat);
cup.position.set(0.3, 0.62, 0.32);
charGroup.add(cup);

scene.add(charGroup);

/* ============================================================================
   Campfire with Flickering Flame, Rising Embers & Golden Dallah Coffee Pots
   ============================================================================ */
const firePos = new THREE.Vector3(1.85, 0, 1.15);
const stoneMat = new THREE.MeshStandardMaterial({ color: 0x7b7166, roughness: 0.94 });
for (let i = 0; i < 10; i++) {
  const a = (i / 10) * Math.PI * 2;
  const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.13, 0), stoneMat);
  stone.position.set(firePos.x + Math.cos(a) * 0.44, 0.06, firePos.z + Math.sin(a) * 0.44);
  stone.scale.set(1.1, 0.65, 1.0);
  stone.castShadow = true;
  scene.add(stone);
}
// Logs
for (let i = 0; i < 3; i++) {
  const log = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.56, 8), darkWoodMat);
  log.position.set(firePos.x, 0.08, firePos.z);
  log.rotation.z = Math.PI / 2 - 0.25;
  log.rotation.y = (i / 3) * Math.PI;
  scene.add(log);
}
// Layered animated flames
const flameOuter = new THREE.Mesh(
  new THREE.ConeGeometry(0.22, 0.52, 8),
  new THREE.MeshBasicMaterial({ color: 0xff6e1a, transparent: true, opacity: 0.88 })
);
flameOuter.position.set(firePos.x, 0.34, firePos.z);
const flameInner = new THREE.Mesh(
  new THREE.ConeGeometry(0.13, 0.36, 7),
  new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0.94 })
);
flameInner.position.set(firePos.x, 0.28, firePos.z);
scene.add(flameOuter, flameInner);

const fireLight = new THREE.PointLight(0xff8c32, 2.4, 7.5, 1.8);
fireLight.position.set(firePos.x, 0.65, firePos.z);
scene.add(fireLight);

// Rising embers particle system
const emberCount = 26;
const emberPositions = new Float32Array(emberCount * 3);
const emberSpeeds = [];
for (let i = 0; i < emberCount; i++) {
  emberPositions[i * 3] = firePos.x + (Math.random() - 0.5) * 0.28;
  emberPositions[i * 3 + 1] = 0.2 + Math.random() * 1.6;
  emberPositions[i * 3 + 2] = firePos.z + (Math.random() - 0.5) * 0.28;
  emberSpeeds.push(0.45 + Math.random() * 0.65);
}
const emberGeo = new THREE.BufferGeometry();
emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPositions, 3));
const emberMat = new THREE.PointsMaterial({ color: 0xffc857, size: 0.065, transparent: true, opacity: 0.9 });
scene.add(new THREE.Points(emberGeo, emberMat));

// Two Golden Brass Dallah Coffee Pots
function addDallah(x, z, scale = 1, rotY = 0) {
  const d = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 0.34, 14), brassMat);
  body.position.y = 0.17;
  body.castShadow = true;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 0.18, 14), brassMat);
  neck.position.y = 0.4;
  const lid = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.15, 12), brassMat);
  lid.position.y = 0.55;
  const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.032, 0.22, 8), brassMat);
  spout.position.set(0.12, 0.34, 0);
  spout.rotation.z = -0.65;
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.014, 8, 14, Math.PI * 1.3), brassMat);
  handle.position.set(-0.11, 0.28, 0);
  handle.rotation.z = Math.PI * 0.45;
  d.add(body, neck, lid, spout, handle);
  d.position.set(x, 0, z);
  d.rotation.y = rotY;
  d.scale.setScalar(scale);
  scene.add(d);
}
addDallah(1.42, 0.72, 1.0, 0.5);
addDallah(2.26, 0.85, 0.84, -0.7);

/* ============================================================================
   Retro Wooden CRT TV + Exact 3D Screen Plane for CSS3D YouTube Tracking
   ============================================================================ */
const tvGroup = new THREE.Group();
tvGroup.position.set(-1.35, 0, 2.08);
tvGroup.rotation.y = 0.24;
scene.add(tvGroup);

// Four splayed tapered legs
for (const lx of [-0.52, 0.52]) {
  for (const lz of [-0.24, 0.24]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.022, 0.46, 8), darkWoodMat);
    leg.position.set(lx, 0.22, lz);
    leg.rotation.z = lx > 0 ? 0.14 : -0.14;
    leg.rotation.x = lz > 0 ? -0.12 : 0.12;
    leg.castShadow = true;
    tvGroup.add(leg);
  }
}
// Wood cabinet
const tvCab = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.96, 0.68), woodMat);
tvCab.position.set(0, 0.9, 0);
tvCab.castShadow = true;
tvCab.receiveShadow = true;
tvGroup.add(tvCab);

// Dark inner bezel
const tvBezel = new THREE.Mesh(
  new THREE.BoxGeometry(1.24, 0.8, 0.05),
  new THREE.MeshStandardMaterial({ color: 0x241911, roughness: 0.65 })
);
tvBezel.position.set(0, 0.9, 0.33);
tvGroup.add(tvBezel);

// Screen backing glow
const tvScreenW = 0.92;
const tvScreenH = 0.68;
const tvScreenMesh = new THREE.Mesh(
  new THREE.PlaneGeometry(tvScreenW, tvScreenH),
  new THREE.MeshStandardMaterial({ color: 0x161210, emissive: 0x2a1f16, emissiveIntensity: 0.45, roughness: 0.18 })
);
tvScreenMesh.position.set(-0.11, 0.9, 0.362);
tvGroup.add(tvScreenMesh);

// Right side wood speaker panel & brass dial knobs
const knob1 = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.04, 16), brassMat);
knob1.rotation.x = Math.PI / 2;
knob1.position.set(0.49, 1.06, 0.365);
const knob2 = knob1.clone();
knob2.position.set(0.49, 0.88, 0.365);
tvGroup.add(knob1, knob2);

// Small Sadu runner draped on top of the TV
const tvRunner = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.025, 0.72), saduSmallMat);
tvRunner.position.set(0, 1.39, 0);
tvRunner.castShadow = true;
tvGroup.add(tvRunner);

// Golden Rabbit-Ear Antennas
const antBase = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.08, 12), ironMat);
antBase.position.set(0, 1.42, -0.05);
tvGroup.add(antBase);
for (const dir of [-1, 1]) {
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.014, 0.95, 8), brassMat);
  rod.position.set(dir * 0.25, 1.82, -0.05);
  rod.rotation.z = -dir * 0.56;
  tvGroup.add(rod);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 8), brassMat);
  tip.position.set(dir * 0.5, 2.22, -0.05);
  tvGroup.add(tip);
}

/* ============================================================================
   Placed 3D Cartons Stack & Milestone 3D Cat (القطو)
   ============================================================================ */
const cartonsGroup = new THREE.Group();
scene.add(cartonsGroup);
const animatedDrops = [];

function createCartonMesh(item) {
  const style = CARTON_STYLES.find(s => s.id === item.styleId) || CARTON_STYLES[1];
  const group = new THREE.Group();
  const topTex = makeCartonTexture(style, item.dateType, item.weight, 'top');
  const sideTex = makeCartonTexture(style, item.dateType, item.weight, 'side');
  const sideMat = new THREE.MeshStandardMaterial({ map: sideTex, roughness: 0.68 });
  const topMat = new THREE.MeshStandardMaterial({ map: topTex, roughness: 0.62 });
  const bodyMat = [sideMat, sideMat, topMat, sideMat, sideMat, sideMat];

  const isTall = item.weight === '٣ كيلو';
  const boxH = isTall ? 0.34 : 0.22;
  const boxW = isTall ? 0.62 : 0.5;
  const boxD = isTall ? 0.48 : 0.38;

  const box = new THREE.Mesh(new THREE.BoxGeometry(boxW, boxH, boxD), bodyMat);
  box.position.y = boxH / 2;
  box.castShadow = true;
  box.receiveShadow = true;
  group.add(box);

  // Ribbon if selected
  const ribbonObj = RIBBONS.find(r => r.name === item.ribbon);
  if (ribbonObj && ribbonObj.color) {
    const rMat = new THREE.MeshStandardMaterial({ color: ribbonObj.color, roughness: 0.4, metalness: 0.15 });
    const r1 = new THREE.Mesh(new THREE.BoxGeometry(boxW + 0.015, boxH + 0.015, 0.055), rMat);
    r1.position.y = boxH / 2;
    const r2 = new THREE.Mesh(new THREE.BoxGeometry(0.055, boxH + 0.015, boxD + 0.015), rMat);
    r2.position.y = boxH / 2;
    group.add(r1, r2);
  }

  // Greeting card standing on top
  if (item.card && item.card !== 'بدون') {
    const cTex = makeCardTexture(item.card);
    const cardMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.22, 0.016),
      new THREE.MeshStandardMaterial({ map: cTex, roughness: 0.55 })
    );
    cardMesh.position.set(0.11, boxH + 0.1, -0.06);
    cardMesh.rotation.x = -0.18;
    cardMesh.rotation.y = -0.2;
    group.add(cardMesh);
  }

  // Optional Extra
  if (item.extra === 'دلة قهوة') {
    const d = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.065, 0.18, 12), brassMat);
    d.position.set(-0.16, boxH + 0.09, 0.06);
    group.add(d);
  } else if (item.extra === 'مبخرة') {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.05, 0.14, 8), woodMat);
    m.position.set(-0.16, boxH + 0.07, 0.06);
    group.add(m);
  } else if (item.extra === 'مسباح') {
    const bead = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.016, 8, 16), brassMat);
    bead.rotation.x = Math.PI / 2;
    bead.position.set(-0.13, boxH + 0.018, 0.08);
    group.add(bead);
  }

  return group;
}

const cartonSlots = [
  [-0.1, 0.06, -0.2],
  [0.62, 0.06, -0.25],
  [0.24, 0.06, 0.36],
  [-0.76, 0.06, -0.35],
  [-0.55, 0.06, 0.3],
  [0.88, 0.06, 0.28],
  [0.05, 0.28, -0.2],
  [0.58, 0.28, -0.2],
  [-0.65, 0.28, -0.3]
];

function rebuildCartons(animateLast = false) {
  while (cartonsGroup.children.length) cartonsGroup.remove(cartonsGroup.children[0]);
  state.cartons.forEach((item, idx) => {
    const slot = cartonSlots[idx % cartonSlots.length];
    const layerExtra = Math.floor(idx / cartonSlots.length) * 0.26;
    const mesh = createCartonMesh(item);
    const targetY = slot[1] + layerExtra;
    mesh.position.set(slot[0], animateLast && idx === state.cartons.length - 1 ? targetY + 3.0 : targetY, slot[2]);
    mesh.rotation.y = (idx % 3 - 1) * 0.16;
    cartonsGroup.add(mesh);
    if (animateLast && idx === state.cartons.length - 1) {
      animatedDrops.push({ mesh, targetY, vy: 0, done: false });
    }
  });
  catGroup.visible = state.cartons.length >= 3;
}

// Cute 3D Cat (القطو) unlocked at 3 cartons
const catGroup = new THREE.Group();
catGroup.position.set(1.22, 0.06, -0.45);
catGroup.rotation.y = -0.7;
const catMat = new THREE.MeshStandardMaterial({ color: 0xe6d3b3, roughness: 0.88 });
const catBody = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 14), catMat);
catBody.scale.set(1, 0.78, 1.35);
catBody.position.y = 0.14;
catBody.castShadow = true;
const catHead = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 14), catMat);
catHead.position.set(0, 0.27, 0.18);
const earGeo = new THREE.ConeGeometry(0.045, 0.08, 4);
const earL = new THREE.Mesh(earGeo, catMat); earL.position.set(-0.07, 0.37, 0.18);
const earR = earL.clone(); earR.position.x = 0.07;
const catTail = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.032, 0.28, 8), catMat);
catTail.position.set(0, 0.22, -0.26);
catTail.rotation.x = -0.75;
catGroup.add(catBody, catHead, earL, earR, catTail);
catGroup.visible = state.cartons.length >= 3;
scene.add(catGroup);

/* ============================================================================
   Live 3D Carton Preview Table (shown during Step 2 customization!)
   ============================================================================ */
const previewGroup = new THREE.Group();
previewGroup.position.set(-22.0, 0, 1.0);
previewGroup.visible = false;
scene.add(previewGroup);

const pTableTop = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.1, 1.4), woodMat);
pTableTop.position.y = 0.85;
pTableTop.receiveShadow = true;
pTableTop.castShadow = true;
previewGroup.add(pTableTop);
for (const lx of [-0.9, 0.9]) {
  for (const lz of [-0.55, 0.55]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.85, 8), darkWoodMat);
    leg.position.set(lx, 0.425, lz);
    previewGroup.add(leg);
  }
}
let previewCartonMesh = null;
function refreshPreviewCarton() {
  if (previewCartonMesh) previewGroup.remove(previewCartonMesh);
  previewCartonMesh = createCartonMesh(draft);
  previewCartonMesh.position.y = 0.9;
  previewCartonMesh.scale.setScalar(1.85);
  previewGroup.add(previewCartonMesh);
}
refreshPreviewCarton();

// Subtle Floating Desert Dust Motes
const dustCount = 90;
const dustPos = new Float32Array(dustCount * 3);
for (let i = 0; i < dustCount; i++) {
  dustPos[i * 3] = (Math.random() - 0.5) * 22;
  dustPos[i * 3 + 1] = 0.6 + Math.random() * 6.5;
  dustPos[i * 3 + 2] = (Math.random() - 0.5) * 18;
}
const dustGeo = new THREE.BufferGeometry();
dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
const dustPoints = new THREE.Points(
  dustGeo,
  new THREE.PointsMaterial({ color: 0xfff1cf, size: 0.055, transparent: true, opacity: 0.45 })
);
scene.add(dustPoints);

rebuildCartons(false);

/* ============================================================================
   Smooth Camera Choreography & Orbit Controls
   ============================================================================ */
let camSpherical = { theta: 0.06, phi: 1.31, radius: 13.4 };
let targetSpherical = { theta: 0.06, phi: 1.31, radius: 13.4 };
let camLookAt = new THREE.Vector3(1.45, 1.9, -1.6);
let targetLookAt = new THREE.Vector3(1.45, 1.9, -1.6);

function setCameraPreset(mode) {
  uiMode = mode;
  if (mode === 'home') {
    previewGroup.visible = false;
    targetSpherical = { theta: 0.06, phi: 1.31, radius: 13.4 };
    targetLookAt.set(1.45, 1.9, -1.6);
    homeEl.classList.remove('hidden');
    tvScreenEl.classList.remove('hidden');
    tvBezelEl.classList.remove('hidden');
  } else if (mode === 'step1') {
    previewGroup.visible = false;
    // Open desert vista behind side card (matching reference site)
    targetSpherical = { theta: -0.58, phi: 1.32, radius: 11.8 };
    targetLookAt.set(-4.2, 2.0, -5.0);
    homeEl.classList.add('hidden');
    tvScreenEl.classList.add('hidden');
    tvBezelEl.classList.add('hidden');
  } else if (mode === 'step2') {
    // Focus live 3D carton preview table on the left
    previewGroup.visible = true;
    refreshPreviewCarton();
    targetSpherical = { theta: 0.35, phi: 1.18, radius: 3.7 };
    targetLookAt.set(-21.35, 1.18, 1.0);
    homeEl.classList.add('hidden');
    tvScreenEl.classList.add('hidden');
    tvBezelEl.classList.add('hidden');
  } else if (mode === 'modal') {
    previewGroup.visible = false;
    homeEl.classList.add('hidden');
  }
}

let isDragging = false;
let lastX = 0, lastY = 0;
let interacted = false;

canvas.addEventListener('pointerdown', (e) => {
  if (uiMode !== 'home') return;
  isDragging = true;
  lastX = e.clientX;
  lastY = e.clientY;
  canvas.setPointerCapture(e.pointerId);
  if (!interacted) {
    interacted = true;
    hintEl.classList.add('hidden');
  }
});
canvas.addEventListener('pointermove', (e) => {
  if (!isDragging || uiMode !== 'home') return;
  const dx = e.clientX - lastX;
  const dy = e.clientY - lastY;
  lastX = e.clientX;
  lastY = e.clientY;
  targetSpherical.theta = THREE.MathUtils.clamp(targetSpherical.theta - dx * 0.005, -0.95, 0.95);
  targetSpherical.phi = THREE.MathUtils.clamp(targetSpherical.phi - dy * 0.004, 0.92, 1.48);
});
canvas.addEventListener('pointerup', () => { isDragging = false; });
canvas.addEventListener('pointercancel', () => { isDragging = false; });
canvas.addEventListener('wheel', (e) => {
  if (uiMode !== 'home') return;
  e.preventDefault();
  targetSpherical.radius = THREE.MathUtils.clamp(targetSpherical.radius + e.deltaY * 0.005, 4.2, 13.5);
  if (!interacted) {
    interacted = true;
    hintEl.classList.add('hidden');
  }
}, { passive: false });

/* ============================================================================
   Exact CSS3D matrix3d Homography Projection for the YouTube TV Screen
   ============================================================================ */
function solveHomography(src, dst) {
  // src: 4 points [x,y] of element (0,0), (w,0), (0,h), (w,h)
  // dst: 4 projected screen points [x,y]
  const A = [];
  const b = [];
  for (let i = 0; i < 4; i++) {
    const [sx, sy] = src[i];
    const [dx, dy] = dst[i];
    A.push([sx, sy, 1, 0, 0, 0, -dx * sx, -dx * sy]);
    b.push(dx);
    A.push([0, 0, 0, sx, sy, 1, -dy * sx, -dy * sy]);
    b.push(dy);
  }
  // Gaussian elimination
  const n = 8;
  for (let i = 0; i < n; i++) {
    let maxRow = i;
    for (let k = i + 1; k < n; k++) {
      if (Math.abs(A[k][i]) > Math.abs(A[maxRow][i])) maxRow = k;
    }
    [A[i], A[maxRow]] = [A[maxRow], A[i]];
    [b[i], b[maxRow]] = [b[maxRow], b[i]];
    const piv = A[i][i] || 1e-9;
    for (let k = i + 1; k < n; k++) {
      const f = A[k][i] / piv;
      for (let j = i; j < n; j++) A[k][j] -= f * A[i][j];
      b[k] -= f * b[i];
    }
  }
  const h = new Array(8).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = b[i];
    for (let j = i + 1; j < n; j++) sum -= A[i][j] * h[j];
    h[i] = sum / (A[i][i] || 1e-9);
  }
  // Return CSS matrix3d column-major string
  return `matrix3d(${h[0]},${h[3]},0,${h[6]}, ${h[1]},${h[4]},0,${h[7]}, 0,0,1,0, ${h[2]},${h[5]},0,1)`;
}

const _cTL = new THREE.Vector3();
const _cTR = new THREE.Vector3();
const _cBL = new THREE.Vector3();
const _cBR = new THREE.Vector3();
const _knobWorld = new THREE.Vector3();

function projectToScreen(v, w, h) {
  v.project(camera);
  return [(v.x * 0.5 + 0.5) * w, (-v.y * 0.5 + 0.5) * h];
}

function updateTVOverlay() {
  if (uiMode !== 'home' && uiMode !== 'modal') return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  const hw = tvScreenW / 2;
  const hh = tvScreenH / 2;

  tvScreenMesh.updateWorldMatrix(true, false);
  _cTL.set(-hw, hh, 0.004).applyMatrix4(tvScreenMesh.matrixWorld);
  _cTR.set(hw, hh, 0.004).applyMatrix4(tvScreenMesh.matrixWorld);
  _cBL.set(-hw, -hh, 0.004).applyMatrix4(tvScreenMesh.matrixWorld);
  _cBR.set(hw, -hh, 0.004).applyMatrix4(tvScreenMesh.matrixWorld);

  const pTL = projectToScreen(_cTL, w, h);
  const pTR = projectToScreen(_cTR, w, h);
  const pBL = projectToScreen(_cBL, w, h);
  const pBR = projectToScreen(_cBR, w, h);

  const src = [[0, 0], [480, 0], [0, 360], [480, 360]];
  const dst = [pTL, pTR, pBL, pBR];
  tvScreenEl.style.transform = solveHomography(src, dst);

  // Position TV bezel mute & channel knobs right beside the screen
  _knobWorld.set(0.56, 0.96, 0.42).applyMatrix4(tvGroup.matrixWorld);
  const pk = projectToScreen(_knobWorld, w, h);
  tvBezelEl.style.transform = `translate(${Math.round(pk[0])}px, ${Math.round(pk[1] - 32)}px)`;
}

/* ============================================================================
   Egyptian Ramadan YouTube TV Controller
   ============================================================================ */
function buildEmbedUrl(ch) {
  const origin = encodeURIComponent(window.location.origin);
  return `https://www.youtube-nocookie.com/embed/${ch.videoId}?autoplay=1&mute=${tvMuted ? 1 : 0}&playsinline=1&rel=0&modestbranding=1&enablejsapi=1&loop=1&playlist=${ch.playlist}&origin=${origin}`;
}

function showTvOsd(text) {
  tvOsdEl.textContent = text;
  tvOsdEl.classList.add('show');
  clearTimeout(osdTimer);
  osdTimer = setTimeout(() => tvOsdEl.classList.remove('show'), 2800);
}

function setTvChannel(idx, withEffect = true) {
  state.channelIndex = ((idx % TV_CHANNELS.length) + TV_CHANNELS.length) % TV_CHANNELS.length;
  saveState();
  const ch = TV_CHANNELS[state.channelIndex];
  tvBarLabel.textContent = `القناة: ${ch.name}`;
  if (withEffect) {
    playClickSound();
    tvStaticEl.classList.remove('flash');
    void tvStaticEl.offsetWidth;
    tvStaticEl.classList.add('flash');
    setTimeout(() => tvStaticEl.classList.remove('flash'), 300);
  }
  tvIframe.src = buildEmbedUrl(ch);
  tvIframe.title = `${ch.name} - ${ch.desc}`;
  showTvOsd(`${ch.ch} • ${ch.name}`);
  renderChannelDrawer();
}

function updateTvMuteIcon() {
  const icon = document.getElementById('tmute-icon');
  if (!icon) return;
  icon.querySelector('.mute-x').style.display = tvMuted ? '' : 'none';
  icon.querySelector('.sound-w').style.display = tvMuted ? 'none' : '';
  tvMuteBtn.setAttribute('aria-label', tvMuted ? 'تشغيل صوت التلفزيون' : 'كتم صوت التلفزيون');
}

function toggleTvMute() {
  tvMuted = !tvMuted;
  updateTvMuteIcon();
  try {
    tvIframe.contentWindow.postMessage(
      JSON.stringify({ event: 'command', func: tvMuted ? 'mute' : 'unMute', args: [] }),
      '*'
    );
  } catch {}
  showToast(tvMuted ? 'تم كتم صوت التلفزيون' : 'تم تشغيل صوت التلفزيون');
}

function renderChannelDrawer() {
  tvChannelList.innerHTML = TV_CHANNELS.map((ch, i) => `
    <button type="button" class="tv-channel-item ${i === state.channelIndex ? 'active' : ''}" data-ch="${i}">
      <div class="tv-ch-meta">
        <span class="tv-ch-name">${ch.name}</span>
        <span class="tv-ch-desc">${ch.desc}</span>
      </div>
      <span class="tv-ch-num">${ch.ch}</span>
    </button>
  `).join('');
  tvChannelList.querySelectorAll('[data-ch]').forEach(btn => {
    btn.addEventListener('click', () => {
      setTvChannel(Number(btn.dataset.ch), true);
      tvDrawer.hidden = true;
    });
  });
}

/* ============================================================================
   Modals & 2-Step Carton Customizer
   ============================================================================ */
function closeModal(returnHome = true) {
  modalRoot.innerHTML = '';
  if (returnHome) setCameraPreset('home');
}

function openHowModal() {
  setCameraPreset('modal');
  modalRoot.innerHTML = `
    <div class="modal-backdrop" data-close></div>
    <div class="dialog" role="dialog" aria-modal="true" aria-label="كيف تمشي؟">
      <div class="dialog-head">
        <h2>كيف تمشي؟</h2>
        <button class="txt" type="button" data-close>إغلاق</button>
      </div>
      <p>تهنئة بدخول الشهر، مثل كرتون التمر اللي نوديه لأهلنا وجيراننا قبل رمضان، بس توصل اللي بعيد.</p>
      <ol class="how-list">
        <li>تفتح حوش باسمك، بدون تسجيل، وتنشر رابطه.</li>
        <li>أهلك وأصحابك يختارون كرتون تمر ويكتبون لك مباركة.</li>
        <li>مع مغرب أول يوم رمضان يضرب المدفع وتنفتح الكراتين.</li>
      </ol>
      <p class="muted-note">صاحب الحوش نفسه ما يقدر يقرأ الرسايل قبل الموعد. الموعد يتحدث تلقائي مع رؤية هلال رمضان.</p>
    </div>
  `;
  modalRoot.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', () => closeModal(true)));
}

function openStep1() {
  setCameraPreset('step1');
  modalRoot.innerHTML = `
    <div class="modal-backdrop clear"></div>
    <div class="dialog side" role="dialog" aria-modal="true" aria-label="جهّز كرتونك">
      <div class="dialog-head">
        <h2>جهّز كرتونك</h2>
        <button class="txt" type="button" data-close>إغلاق</button>
      </div>
      <div class="dialog-body">
        <div class="opt-group">
          <span class="opt-label">الكرتون</span>
          <div class="carton-grid" id="style-grid">
            ${CARTON_STYLES.map(s => `
              <button type="button" class="carton-card ${draft.styleId === s.id ? 'active' : ''}" data-style="${s.id}">
                <span class="swatch-box" style="background:${s.body}; border-color:${s.trim};"></span>
                <span>${s.name}</span>
              </button>
            `).join('')}
          </div>
        </div>
        <div class="opt-group">
          <span class="opt-label">نوع التمر</span>
          <div class="chip-row" id="date-row">
            ${DATE_TYPES.map(d => `<button type="button" class="chip ${draft.dateType === d ? 'active' : ''}" data-date="${d}">${d}</button>`).join('')}
          </div>
        </div>
        <div class="opt-group">
          <span class="opt-label">الوزن</span>
          <div class="chip-row" id="weight-row">
            ${WEIGHTS.map(w => `<button type="button" class="chip ${draft.weight === w ? 'active' : ''}" data-weight="${w}">${w}</button>`).join('')}
          </div>
        </div>
        <div class="opt-group">
          <span class="opt-label">بطاقة المباركة على الكرتون</span>
          <div class="chip-row" id="card-row">
            ${CARDS.map(c => `<button type="button" class="chip ${draft.card === c ? 'active' : ''}" data-card="${c}">${c}</button>`).join('')}
          </div>
        </div>
        <div class="opt-group">
          <span class="opt-label">مع التمر</span>
          <div class="chip-row" id="extra-row">
            ${EXTRAS.map(ex => `<button type="button" class="chip ${draft.extra === ex ? 'active' : ''}" data-extra="${ex}">${ex}</button>`).join('')}
          </div>
        </div>
        <div class="opt-group">
          <span class="opt-label">الشريطة</span>
          <div class="chip-row" id="ribbon-row">
            ${RIBBONS.map(r => `<button type="button" class="chip ${draft.ribbon === r.name ? 'active' : ''}" data-ribbon="${r.name}">${r.name}</button>`).join('')}
          </div>
        </div>
      </div>
      <div class="dialog-foot">
        <button class="go" type="button" id="to-step2">التالي: رسالتك</button>
      </div>
    </div>
  `;
  modalRoot.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', () => closeModal(true)));

  const bindGroup = (selector, attr, key) => {
    modalRoot.querySelectorAll(selector).forEach(btn => {
      btn.addEventListener('click', () => {
        draft[key] = btn.dataset[attr];
        modalRoot.querySelectorAll(selector).forEach(b => b.classList.toggle('active', b === btn));
        playClickSound();
      });
    });
  };
  bindGroup('[data-style]', 'style', 'styleId');
  bindGroup('[data-date]', 'date', 'dateType');
  bindGroup('[data-weight]', 'weight', 'weight');
  bindGroup('[data-card]', 'card', 'card');
  bindGroup('[data-extra]', 'extra', 'extra');
  bindGroup('[data-ribbon]', 'ribbon', 'ribbon');

  document.getElementById('to-step2').addEventListener('click', openStep2);
}

function openStep2() {
  setCameraPreset('step2');
  modalRoot.innerHTML = `
    <div class="modal-backdrop clear"></div>
    <div class="dialog side" role="dialog" aria-modal="true" aria-label="رسالتك داخل الكرتون">
      <div class="dialog-head">
        <h2>رسالتك داخل الكرتون</h2>
        <button class="txt" type="button" data-close>إغلاق</button>
      </div>
      <div class="dialog-body">
        <div class="opt-group">
          <span class="opt-label">الرسالة</span>
          <div class="chip-scroll">
            ${PRESET_MESSAGES.map(m => `<button type="button" class="chip" data-preset="${m}">${m}</button>`).join('')}
          </div>
          <div class="field">
            <textarea id="draft-msg" placeholder="ما تنقري إلا مع مغرب أول يوم رمضان">${draft.message}</textarea>
          </div>
        </div>
        <div class="field">
          <label for="draft-name">اسمك</label>
          <input id="draft-name" type="text" maxlength="40" placeholder="اكتب اسمك" value="${draft.sender}" />
        </div>
        <div class="notice-amber">
          👀 اسمك يبان لصاحب الحوش من الحين، مو برمضان — والرسالة ما تنفتح له إلا أول يوم رمضان.
        </div>
      </div>
      <div class="dialog-foot">
        <button class="go" type="button" id="place-carton">حطه في الحوش</button>
        <button class="txt" type="button" id="back-step1">تغيير الكرتون</button>
      </div>
    </div>
  `;
  modalRoot.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', () => closeModal(true)));
  document.getElementById('back-step1').addEventListener('click', () => {
    draft.message = document.getElementById('draft-msg').value;
    draft.sender = document.getElementById('draft-name').value;
    openStep1();
  });
  modalRoot.querySelectorAll('[data-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('draft-msg').value = btn.dataset.preset;
      draft.message = btn.dataset.preset;
    });
  });
  document.getElementById('place-carton').addEventListener('click', () => {
    const sender = document.getElementById('draft-name').value.trim() || 'فاعل خير';
    const message = document.getElementById('draft-msg').value.trim() || 'مبارك عليكم الشهر!';
    state.cartons.push({
      id: Date.now(),
      styleId: draft.styleId,
      dateType: draft.dateType,
      weight: draft.weight,
      card: draft.card,
      extra: draft.extra,
      ribbon: draft.ribbon,
      sender,
      message,
      createdAt: new Date().toISOString()
    });
    saveState();
    rebuildCartons(true);
    updateHomeText();
    closeModal(true);
    playDropChime();
    draft.message = '';
    draft.sender = '';
    showToast(`تسلم يا ${sender}! تم وضع كرتونك في الحوش`);
  });
}

function openCreateHoshModal() {
  setCameraPreset('modal');
  modalRoot.innerHTML = `
    <div class="modal-backdrop" data-close></div>
    <div class="dialog" role="dialog" aria-modal="true" aria-label="حوشك باسم مين؟">
      <div class="dialog-head">
        <h2>حوشك باسم مين؟</h2>
        <button class="txt" type="button" data-close>إغلاق</button>
      </div>
      <div class="field">
        <label for="new-owner">الاسم اللي يشوفونه أصحابك</label>
        <input id="new-owner" type="text" maxlength="30" placeholder="مثلاً: أحمد أو عائلة مصطفى" value="${state.owner}" />
      </div>
      <p class="muted-note">بفتحك الحوش يتم حفظه في متصفحك مباشرة لتجربته ومشاركته.</p>
      <div class="row">
        <button class="go" type="button" id="save-owner">افتح الحوش</button>
        <button class="txt" type="button" id="have-hosh">عندي حوش</button>
      </div>
    </div>
  `;
  modalRoot.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', () => closeModal(true)));
  document.getElementById('have-hosh').addEventListener('click', openMyHoshModal);
  document.getElementById('save-owner').addEventListener('click', () => {
    const name = document.getElementById('new-owner').value.trim();
    if (!name) return;
    state.owner = name;
    saveState();
    updateHomeText();
    closeModal(true);
    showToast(`مبروك! تم فتح حوش ${state.owner}`);
  });
}

function openMyHoshModal() {
  setCameraPreset('modal');
  const shareUrl = window.location.href;
  modalRoot.innerHTML = `
    <div class="modal-backdrop" data-close></div>
    <div class="dialog" role="dialog" aria-modal="true" aria-label="هذا حوشي">
      <div class="dialog-head">
        <h2>هذا حوشي</h2>
        <button class="txt" type="button" data-close>إغلاق</button>
      </div>
      <p>شارك رابط حوش <strong>${state.owner}</strong> مع أهلك وأصحابك عشان يحطون لك كراتين تمر قبل رمضان:</p>
      <div class="field">
        <label>رابط الحوش</label>
        <div class="share-box">
          <input id="share-url" type="text" readonly value="${shareUrl}" />
          <button class="go" type="button" id="copy-url">نسخ</button>
        </div>
      </div>
      <p class="muted-note">عدد الكراتين في الحوش الآن: <strong>${state.cartons.length}</strong></p>
    </div>
  `;
  modalRoot.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', () => closeModal(true)));
  document.getElementById('copy-url').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(shareUrl); } catch {}
    showToast('تم نسخ رابط الحوش');
  });
}

function openListModal() {
  setCameraPreset('modal');
  const items = state.cartons;
  modalRoot.innerHTML = `
    <div class="modal-backdrop" data-close></div>
    <div class="dialog" role="dialog" aria-modal="true" aria-label="الكراتين">
      <div class="dialog-head">
        <h2>الكراتين (${items.length})</h2>
        <button class="txt" type="button" data-close>إغلاق</button>
      </div>
      ${items.length === 0 ? `
        <p class="muted-note">ما فيه كراتين إلى الآن. كن أول من يضع كرتون تمر في حوش ${state.owner}!</p>
      ` : `
        <div class="carton-list">
          ${items.map(it => {
            const st = CARTON_STYLES.find(s => s.id === it.styleId) || CARTON_STYLES[1];
            return `
              <div class="carton-item">
                <span class="swatch-box" style="background:${st.body}; border-color:${st.trim}; flex-shrink:0;"></span>
                <div class="carton-item-info">
                  <span class="carton-item-name">من: ${it.sender}</span>
                  <span class="carton-item-sub">${st.name} • تمر ${it.dateType} (${it.weight})</span>
                </div>
                <span class="carton-lock">🔒 ينفتح برمضان</span>
              </div>
            `;
          }).join('')}
        </div>
      `}
    </div>
  `;
  modalRoot.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', () => closeModal(true)));
}

/* ============================================================================
   Event Wiring
   ============================================================================ */
document.getElementById('how').addEventListener('click', openHowModal);
document.getElementById('add').addEventListener('click', openStep1);
document.getElementById('mine').addEventListener('click', openCreateHoshModal);
document.getElementById('thisb').addEventListener('click', openMyHoshModal);
document.getElementById('listb').addEventListener('click', openListModal);
document.getElementById('mode').addEventListener('click', (e) => {
  e.currentTarget.textContent = 'وصل البلاغ، شكرًا لك';
  showToast('وصل البلاغ، شكرًا لتعاونك');
});
sndBtn.addEventListener('click', toggleAmbientSound);
tvMuteBtn.addEventListener('click', toggleTvMute);
tvChanBtn.addEventListener('click', () => setTvChannel(state.channelIndex + 1, true));
tvBarBtn.addEventListener('click', () => {
  tvDrawer.hidden = !tvDrawer.hidden;
  if (!tvDrawer.hidden) renderChannelDrawer();
});
tvDrawerClose.addEventListener('click', () => { tvDrawer.hidden = true; });
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    tvDrawer.hidden = true;
    if (modalRoot.innerHTML) closeModal(true);
  }
});

/* ============================================================================
   Animation Loop
   ============================================================================ */
const clock = new THREE.Clock();
const _tmpTarget = new THREE.Vector3();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;

  // Smooth damped camera transition
  const damp = 1 - Math.exp(-5.0 * dt);
  camSpherical.theta += (targetSpherical.theta - camSpherical.theta) * damp;
  camSpherical.phi += (targetSpherical.phi - camSpherical.phi) * damp;
  camSpherical.radius += (targetSpherical.radius - camSpherical.radius) * damp;
  camLookAt.lerp(targetLookAt, damp);

  // Subtle living breathing sway
  const swayX = uiMode === 'home' ? Math.sin(t * 0.42) * 0.018 : 0;
  const swayY = uiMode === 'home' ? Math.cos(t * 0.36) * 0.01 : 0;
  const th = camSpherical.theta + swayX;
  const ph = camSpherical.phi + swayY;
  const r = camSpherical.radius;

  camera.position.set(
    camLookAt.x + r * Math.sin(ph) * Math.sin(th),
    camLookAt.y + r * Math.cos(ph),
    camLookAt.z + r * Math.sin(ph) * Math.cos(th)
  );
  _tmpTarget.copy(camLookAt);
  camera.lookAt(_tmpTarget);

  // Palm trees swaying gently in desert breeze
  for (const p of palmCrowns) {
    p.crown.rotation.z = Math.sin(t * p.speed + p.phase) * 0.055;
    p.crown.rotation.x = Math.cos(t * p.speed * 0.7 + p.phase) * 0.032;
  }

  // Campfire flickering flame & dynamic warm firelight
  const flick = 1 + Math.sin(t * 14) * 0.14 + Math.cos(t * 23) * 0.08;
  flameOuter.scale.set(0.95 + Math.sin(t * 11) * 0.08, flick, 0.95 + Math.cos(t * 13) * 0.08);
  flameInner.scale.set(1, 0.92 + Math.sin(t * 18) * 0.16, 1);
  fireLight.intensity = 2.25 + Math.sin(t * 12.5) * 0.35 + Math.cos(t * 19) * 0.2;

  // Rising campfire embers
  const eAttr = emberGeo.attributes.position;
  for (let i = 0; i < emberCount; i++) {
    let y = eAttr.getY(i) + emberSpeeds[i] * dt;
    let x = eAttr.getX(i) + Math.sin(t * 2.5 + i) * 0.004;
    if (y > 2.2) {
      y = 0.22;
      x = firePos.x + (Math.random() - 0.5) * 0.24;
      eAttr.setZ(i, firePos.z + (Math.random() - 0.5) * 0.24);
    }
    eAttr.setX(i, x);
    eAttr.setY(i, y);
  }
  eAttr.needsUpdate = true;

  // Warm lantern glow pulse
  for (const ll of lanternLights) {
    ll.light.intensity = ll.baseInt + Math.sin(t * 3.1 + ll.phase) * 0.16;
  }

  // Subtle host breathing animation
  torso.scale.y = 1 + Math.sin(t * 1.5) * 0.018;
  head.position.y = 1.12 + Math.sin(t * 1.5) * 0.008;

  // Cat tail wagging once unlocked
  if (catGroup.visible) {
    catTail.rotation.z = Math.sin(t * 2.6) * 0.28;
  }

  // Carton drop-in bounce physics
  for (const d of animatedDrops) {
    if (d.done) continue;
    d.vy -= 14 * dt;
    d.mesh.position.y += d.vy * dt;
    if (d.mesh.position.y <= d.targetY) {
      d.mesh.position.y = d.targetY;
      d.vy = -d.vy * 0.34;
      if (Math.abs(d.vy) < 0.25) {
        d.mesh.position.y = d.targetY;
        d.done = true;
      }
    }
  }

  // Live 3D preview carton slow turntable in Step 2
  if (uiMode === 'step2' && previewCartonMesh) {
    previewCartonMesh.rotation.y += dt * 0.55;
  }

  // Floating twilight dust drift
  dustPoints.rotation.y = t * 0.018;

  // Render scene & project 3D TV screen overlay
  renderer.render(scene, camera);
  updateTVOverlay();
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  updateTVOverlay();
});

/* ============================================================================
   Boot Sequence
   ============================================================================ */
updateHomeText();
sndBtn.textContent = 'تشغيل الصوت';
updateTvMuteIcon();
setTvChannel(state.channelIndex, false);
setInterval(updateCountdown, 60000);
animate();

// Smoothly dismiss loading screen once first frames settle
setTimeout(() => {
  loaderEl.classList.add('done');
}, 450);
