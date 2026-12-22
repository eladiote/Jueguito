/* =====================================================================
   CONFIGURACIÓN PERSONAL — EDITA SOLO ESTA ZONA
   ===================================================================== */
const CONFIG = {
  title: 'NUESTRA HISTORIA',
  // Fecha base para el contador final (ej. '2026-01-02', '2025-10-13' o '2025-09-23')
  startDate: '2026-01-02',
  // Si lo pones en false, podrá abrir el regalo final sin haber visitado todo antes
  requireAllToOpenGift: true,

  // Colores de los personajes en pixel art (cámbialos si quieres por vuestros colores)
  playerColors: {
    hair: '#4a2e1b',
    skin: '#f1c6a0',
    coat: '#9b2d3f',
    scarf: '#f3e7ce',
    pants: '#2c3448',
    boots: '#241d1a'
  },
  partnerColors: {
    hair: '#241b16',
    skin: '#eabfa0',
    coat: '#315c49',
    scarf: '#d9a441',
    pants: '#232732',
    boots: '#1c1816'
  },

  /* Cada momento usa un array `media`. Puedes meter 1 foto o varias:
     - src: ruta dentro de img/ (.jpg, .png o .webp)
     - caption: texto debajo de esa foto (puedes dejarlo en '')
  */
  memories: [
    {
      id: 'mensaje',
      required: true,
      x: 84,
      y: 126,
      radius: 34,
      speaker: '23 de septiembre',
      title: 'El primer mensaje',
      date: '23 sep 2025',
      text: 'Que ocurrio el 23 de septiembre de 2025?',
      media: [
        { src: 'img/mensaje.jpg', caption: 'jejeje' }
      ]
    },
    {
      id: 'feria',
      required: true,
      x: 176,
      y: 126,
      radius: 36,
      speaker: 'Feria de Torremolinos',
      title: 'Primera vez en persona',
      date: 'Finales sep 2025',
      text: 'Este dia no lo olvidaré nunca, fue la primera vez que nos vimos porfin en persona jaja ',
      media: [
        { src: 'img/feria.jpg', caption: 'Nuestra primera quedadilla jeje' }
      ]
    },
    {
      id: 'beso',
      required: true,
      x: 268,
      y: 126,
      radius: 34,
      speaker: '13 de octubre',
      title: 'Primer beso',
      date: '13 oct 2025',
      text: 'Seguimos hablando y quedando hasta que el dia 13 de octubre, que ocurrió algo muy especial.',
      media: [
        { src: 'img/beso.jpg', caption: '13 de octubre de 2025.' }
      ]
    },
    {
      id: 'cumple',
      required: true,
      x: 362,
      y: 126,
      radius: 35,
      speaker: '30 de noviembre',
      title: 'Mi cumpleaños (19 añitos)',
      date: '30 nov 2025',
      text: 'El día de mi cumpleaños me regalaste una sudadera super chula que aún me sigo poniendo y me FLIPA jaja.',
      media: [
        { src: 'img/cumple.jpg', caption: 'Mi cumplee :)' }
      ]
    },
    {
      id: 'malaga',
      required: true,
      x: 466,
      y: 126,
      radius: 38,
      speaker: '14 de diciembre',
      title: 'Luces de Navidad en Málaga',
      date: '14 dic 2025',
      text: 'Este dia cumpli algo que siempre quise hacer y fue algo que me encanto y me hizo muy feliz de poder compartirlo contigo.',
      media: [
        { src: 'img/malaga.jpg', caption: 'Las lucecillaass!!' }
      ]
    },
    {
      id: 'anonuevo',
      required: true,
      x: 568,
      y: 126,
      radius: 35,
      speaker: '1 de enero',
      title: 'Año Nuevo juntos',
      date: '01 ene 2026',
      text: 'Este dia si que fue un dia especial, ya que fue la primera vez celebramos el año nuevo juntos y fue un dia que nunca olvidare.',
      media: [
        { src: 'img/anonuevo.jpg', caption: 'Fiesta de Año Nuevo 2025.' }
      ]
    },
    {
      id: 'comidas',
      required: true,
      x: 668,
      y: 126,
      radius: 38,
      speaker: 'Gorditos',
      title: 'Nuestras comidas',
      date: '2025 – 2026',
      text: 'Como no jajaja, nuestros planes favoritoss. COMEEEERRR!!',
      // Añade aquí tantas líneas { src: '...', caption: '...' } como sitios quieras poner
      media: [
        { src: 'img/comida1.jpg', caption: 'Hamburguesotas con tus hermanoss' },
        { src: 'img/comida2.jpg', caption: 'Cenita de Viaje jeje' },
        { src: 'img/comida3.jpg', caption: 'La MEJICANAAAA' }
      ]
    },
    {
      id: 'rosas',
      required: true,
      x: 762,
      y: 126,
      radius: 34,
      speaker: '12 de marzo',
      title: 'Primer ramo de rosas',
      date: '12 mar 2026',
      text: 'Este dia me atreví por primera vez a hacer algo que nunca pense que haría.',
      media: [
        { src: 'img/rosas.jpg', caption: 'El primer ramo de rosass jeje.' }
      ]
    },
    {
      id: 'bodas',
      required: true,
      x: 856,
      y: 126,
      radius: 35,
      speaker: 'Bodas',
      title: '2 bodas juntos',
      date: 'Verano 2026',
      text: 'En verano fuimos juntos a 2 bodass.',
      media: [
        { src: 'img/boda1.jpg', caption: 'Primera boda.' },
        { src: 'img/boda2.jpg', caption: 'Segunda boda.' }
      ]
    },
    {
      id: 'concierto',
      required: true,
      x: 948,
      y: 126,
      radius: 35,
      speaker: 'Concierto',
      title: 'El concierto',
      date: 'Verano 2026',
      text: 'En verano también fuimos a un concierto juntoss.',
      media: [
        { src: 'img/concierto.jpg', caption: 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAHHH' }
      ]
    },
    {
      id: 'nerja',
      required: true,
      x: 1042,
      y: 126,
      radius: 36,
      speaker: 'Nerja',
      title: 'Viaje a Nerja',
      date: 'Verano 2026',
      text: 'Y nos fuimos PORFINN de viajee!! jajaj',
      media: [
        { src: 'img/nerja.jpg', caption: 'hay que repetir otro viajecillo jiji' }
      ]
    },
    {
      id: 'extras',
      required: true,
      x: 1138,
      y: 126,
      radius: 34,
      speaker: 'Fotillos',
      title: 'Momentos inolvidables',
      date: 'Extra · Fotos',
      text: 'Más fotos y momentos inolvidables que no aparecían en el resto del paseo.',
      media: [
        { src: 'img/extra1.jpg', caption: 'Preboda' },
        { src: 'img/extra2.jpg', caption: 'FURBOOOO' },
        { src: 'img/extra3.jpg', caption: 'los mas chulitos hehed' }
      ]
    },
    {
      id: 'final',
      isFinal: true,
      x: 1246,
      y: 132,
      radius: 32,
      speaker: 'REGALOOOO!!!',
      title: 'TE QUIEROOO',
      date: '02 ene 2027',
      text: 'Has llegado al final del recorrido. Feliz Navidad y feliz primer aniversario!!',
      // Si no quieres foto antes de la carta final, deja media: []
      media: [
        { src: 'img/final.jpg', caption: '' }
      ]
    },
    {
      id: 'partner',
      required: false,
      x: 1278,
      y: 132,
      radius: 26,
      speaker: 'Yo',
      title: '',
      date: '',
      text: 'Cuando quieras, abre el regalo que tienes al lado.',
      media: []
    }
  ],

  // Pantalla final que se abre después del regalo (escribe aquí tus palabras reales)
  ending: {
    heading: 'Feliz Navidad y Feliz 1er Aniversario',
    letter: 'Te quiero muchisimo y quiero que sepas que eres la persona mas importante que tengo en mi vida, espero que te haya gustao el paseito jeje.',
    plan: 'Quieres los regalitos??!!'
  }
};

/* =====================================================================
   MOTOR DEL JUEGO — NO HACE FALTA TOCAR NADA DE AQUÍ ABAJO
   ===================================================================== */
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
ctx.imageSmoothingEnabled = false;

const VIEW_W = 320;
const VIEW_H = 208;
const WORLD_W = 1306;

// Elementos DOM
const elTitle = document.getElementById('game-title');
const elOverlayTitle = document.getElementById('overlay-title');
const elProgress = document.getElementById('progress-badge');
const elBtnMap = document.getElementById('btn-map');
const elSound = document.getElementById('btn-sound');
const elStartOverlay = document.getElementById('start-overlay');
const elBtnStart = document.getElementById('btn-start');
const elRouteSeason = document.getElementById('route-season');
const elRouteFill = document.getElementById('route-fill');
const elDialogBox = document.getElementById('dialog-box');
const elDialogSpeaker = document.getElementById('dialog-speaker');
const elDialogText = document.getElementById('dialog-text');
const elDialogHint = document.getElementById('dialog-hint');

const elMediaModal = document.getElementById('media-modal');
const elMediaImg = document.getElementById('media-img');
const elMediaFallback = document.getElementById('media-fallback');
const elMediaFallbackPath = document.getElementById('media-fallback-path');
const elMediaNav = document.getElementById('media-nav');
const elBtnPrevMedia = document.getElementById('btn-prev-media');
const elBtnNextMedia = document.getElementById('btn-next-media');
const elMediaCounter = document.getElementById('media-counter');
const elMediaTitle = document.getElementById('media-title');
const elMediaDate = document.getElementById('media-date');
const elMediaCaption = document.getElementById('media-caption');
const elBtnCloseMedia = document.getElementById('btn-close-media');

const elMapModal = document.getElementById('map-modal');
const elMapList = document.getElementById('map-list');
const elBtnCloseMap = document.getElementById('btn-close-map');

const elEndingModal = document.getElementById('ending-modal');
const elEndingHeading = document.getElementById('ending-heading');
const elEndingDays = document.getElementById('ending-days');
const elEndingLetter = document.getElementById('ending-letter');
const elEndingPlan = document.getElementById('ending-plan');
const elBtnKeepWalking = document.getElementById('btn-keep-walking');
const elBtnReplay = document.getElementById('btn-replay');

elTitle.textContent = CONFIG.title;
elOverlayTitle.textContent = CONFIG.title;

// Estado
let mode = 'title'; // 'title' | 'explore' | 'dialog' | 'media' | 'map' | 'ending'
let timeSec = 0;
let lastFrame = performance.now();
let soundEnabled = true;
let audioCtx = null;

const player = {
  x: 34,
  y: 152,
  dir: 'right',
  speed: 82,
  moving: false,
  animTime: 0
};

const keys = { up: false, down: false, left: false, right: false };
const visited = new Set();
let nearestPoi = null;

// Diálogo y galería
let dialogFull = '';
let dialogShown = 0;
let dialogDone = false;
let dialogOnFinish = null;
let dialogLastTick = 0;

let activeMediaList = [];
let activeMediaIndex = 0;
let activeMediaAfterClose = null;

const requiredCount = CONFIG.memories.filter((m) => m.required).length;

// Partículas (estrellas, nieve invernal y confeti en Año Nuevo)
const STARS = Array.from({ length: 46 }, (_, i) => ({
  x: (i * 47 + 19) % WORLD_W,
  y: (i * 17 + 7) % 42,
  phase: i * 1.15
}));

const SNOW = Array.from({ length: 68 }, (_, i) => ({
  x: (i * 31) % VIEW_W,
  y: (i * 41) % VIEW_H,
  speed: 14 + (i % 4) * 5,
  drift: 5 + (i % 3) * 3,
  size: i % 5 === 0 ? 2 : 1,
  phase: i * 0.7
}));

const CONFETTI = Array.from({ length: 24 }, (_, i) => ({
  x: 534 + ((i * 13) % 68),
  y: 44 + ((i * 19) % 58),
  color: ['#f4cb5a', '#e85b74', '#63d6a2', '#8dbbff'][i % 4],
  speed: 12 + (i % 3) * 6,
  phase: i * 0.8
}));

// Cielos que se funden según la zona del año (de 0 a 1)
const SKY_KEYS = [
  { t: 0.0, bands: ['#2e2144', '#4d3258', '#8c5064', '#cb896c'] }, // Sep-Oct (Feria)
  { t: 0.25, bands: ['#121a38', '#1d2852', '#2b396b', '#414f84'] }, // Nov-Ene (Málaga / Año Nuevo)
  { t: 0.52, bands: ['#4979a8', '#6da0c8', '#98c2de', '#cde0eb'] }, // Comidas / Marzo
  { t: 0.77, bands: ['#2c598e', '#587ca4', '#bd8670', '#e5b884'] }, // Verano (Bodas / Concierto / Nerja)
  { t: 1.0, bands: ['#1a1f3d', '#283057', '#3c436f', '#575882'] }  // Extras / Navidad 2 Ene
];

/* ---------------- AUDIO RETRO OPCIONAL ---------------- */
function ensureAudio() {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  } catch (e) {}
}

function playTone(freq, dur = 0.06, type = 'square', vol = 0.03, delay = 0) {
  if (!soundEnabled || !audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    const t0 = audioCtx.currentTime + delay;
    gain.gain.setValueAtTime(vol, t0);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t0);
    osc.stop(t0 + dur);
  } catch (e) {}
}

function sfxOpen() {
  playTone(523, 0.055, 'square', 0.025, 0);
  playTone(659, 0.08, 'square', 0.025, 0.05);
}

function sfxBlocked() {
  playTone(210, 0.09, 'triangle', 0.045, 0);
  playTone(165, 0.11, 'triangle', 0.035, 0.08);
}

function sfxEnd() {
  [523, 659, 784, 1046].forEach((f, i) => playTone(f, 0.14, 'square', 0.026, i * 0.09));
}

/* ---------------- UTILIDADES ---------------- */
function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function lerpColor(a, b, t) {
  const c1 = hexToRgb(a);
  const c2 = hexToRgb(b);
  const r = Math.round(c1[0] + (c2[0] - c1[0]) * t);
  const g = Math.round(c1[1] + (c2[1] - c1[1]) * t);
  const bl = Math.round(c1[2] + (c2[2] - c1[2]) * t);
  return `rgb(${r},${g},${bl})`;
}

function getSkyBands(progress) {
  for (let i = 0; i < SKY_KEYS.length - 1; i++) {
    const k1 = SKY_KEYS[i];
    const k2 = SKY_KEYS[i + 1];
    if (progress >= k1.t && progress <= k2.t) {
      const localT = (progress - k1.t) / (k2.t - k1.t);
      return k1.bands.map((c, idx) => lerpColor(c, k2.bands[idx], localT));
    }
  }
  return SKY_KEYS[SKY_KEYS.length - 1].bands;
}

function getSeasonLabel(x) {
  if (x < 310) return 'SEP – OCT';
  if (x < 610) return 'NOV – ENE';
  if (x < 810) return 'COMIDAS · MAR';
  if (x < 1085) return 'VERANO';
  if (x < 1175) return 'EXTRAS';
  return 'NAVIDAD · 02/01';
}

function updateProgress() {
  elProgress.textContent = `${visited.size}/${requiredCount}`;
}

function canOpenGift() {
  return !CONFIG.requireAllToOpenGift || visited.size >= requiredCount;
}

function getDaysTogether() {
  const start = new Date(`${CONFIG.startDate}T00:00:00`);
  const now = new Date();
  return Math.max(0, Math.floor((now - start) / (1000 * 60 * 60 * 24)));
}

/* ---------------- DIÁLOGOS ---------------- */
function setIdleDialog() {
  elDialogSpeaker.textContent = '';
  if (nearestPoi) {
    elDialogText.textContent = nearestPoi.speaker;
    elDialogHint.textContent = '[A]';
  } else if (visited.size >= requiredCount) {
    elDialogText.textContent = 'Ya viste todos los puntos. Sigue a la derecha hasta el regalo.';
    elDialogHint.textContent = '→';
  } else {
    elDialogText.textContent = 'Caminando..';
    elDialogHint.textContent = '→';
  }
}

function startDialog({ speaker, text, onFinish }) {
  mode = 'dialog';
  resetKeys();
  elDialogSpeaker.textContent = speaker || '';
  elDialogText.textContent = '';
  elDialogHint.textContent = '...';
  dialogFull = text;
  dialogShown = 0;
  dialogDone = false;
  dialogOnFinish = onFinish || null;
  dialogLastTick = 0;
}

function advanceDialog() {
  if (!dialogDone) {
    dialogShown = dialogFull.length;
    elDialogText.textContent = dialogFull;
    dialogDone = true;
    elDialogHint.textContent = '▼ A';
    return;
  }
  const cb = dialogOnFinish;
  dialogOnFinish = null;
  mode = 'explore';
  if (cb) cb();
  else setIdleDialog();
}

/* ---------------- GALERÍA DE FOTOS ---------------- */
function renderMediaSlide() {
  elMediaImg.classList.add('hidden');
  elMediaFallback.classList.add('hidden');

  const item = activeMediaList[activeMediaIndex];
  if (!item) return;

  elMediaCaption.textContent = item.caption || '';
  const hasMany = activeMediaList.length > 1;
  elMediaNav.classList.toggle('hidden', !hasMany);
  if (hasMany) {
    elMediaCounter.textContent = `${activeMediaIndex + 1} / ${activeMediaList.length}`;
  }

  elMediaImg.onload = () => {
    elMediaFallback.classList.add('hidden');
    elMediaImg.classList.remove('hidden');
  };
  elMediaImg.onerror = () => {
    elMediaImg.classList.add('hidden');
    elMediaFallbackPath.textContent = item.src;
    elMediaFallback.classList.remove('hidden');
  };
  elMediaImg.src = item.src;
  if (elMediaImg.complete && elMediaImg.naturalWidth > 0) {
    elMediaFallback.classList.add('hidden');
    elMediaImg.classList.remove('hidden');
  }
}

function openMediaModal(poi, afterClose = null) {
  if (!poi.media || poi.media.length === 0) {
    if (afterClose) afterClose();
    return;
  }
  mode = 'media';
  activeMediaList = poi.media;
  activeMediaIndex = 0;
  activeMediaAfterClose = afterClose;
  elMediaTitle.textContent = poi.title || poi.speaker;
  elMediaDate.textContent = poi.date || '';
  renderMediaSlide();
  elMediaModal.classList.remove('hidden');
}

function closeMediaModal() {
  elMediaModal.classList.add('hidden');
  const next = activeMediaAfterClose;
  activeMediaAfterClose = null;
  if (next) next();
  else {
    mode = 'explore';
    setIdleDialog();
  }
}

/* ---------------- MAPA / SALTO RÁPIDO ---------------- */
function openMapModal() {
  if (mode === 'title') return;
  resetKeys();
  mode = 'map';
  elMapList.innerHTML = '';

  CONFIG.memories
    .filter((m) => m.required || m.isFinal)
    .forEach((poi) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `map-item${visited.has(poi.id) ? ' visited' : ''}`;
      const status = poi.isFinal ? '★' : visited.has(poi.id) ? '✓' : '·';
      btn.innerHTML = `<span>${status} ${poi.title || poi.speaker}</span><span class="map-item-date">${poi.date || ''}</span>`;
      btn.addEventListener('click', () => {
        player.x = poi.x;
        player.y = 148;
        player.dir = 'up';
        closeMapModal();
      });
      elMapList.appendChild(btn);
    });

  elMapModal.classList.remove('hidden');
}

function closeMapModal() {
  elMapModal.classList.add('hidden');
  mode = 'explore';
  setIdleDialog();
}

/* ---------------- FINAL ---------------- */
function openEndingModal() {
  mode = 'ending';
  resetKeys();
  const days = getDaysTogether();
  elEndingHeading.textContent = CONFIG.ending.heading;
  elEndingDays.textContent = `${days} días desde el ${CONFIG.startDate}`;
  elEndingLetter.textContent = CONFIG.ending.letter;
  elEndingPlan.textContent = CONFIG.ending.plan;
  elEndingModal.classList.remove('hidden');
  sfxEnd();
}

function resetGame() {
  elEndingModal.classList.add('hidden');
  elMediaModal.classList.add('hidden');
  elMapModal.classList.add('hidden');
  visited.clear();
  updateProgress();
  player.x = 34;
  player.y = 152;
  player.dir = 'right';
  mode = 'explore';
  nearestPoi = null;
  setIdleDialog();
}

/* ---------------- ACCIONES ---------------- */
function handleActionA() {
  ensureAudio();
  if (mode === 'title') {
    startGame();
    return;
  }
  if (mode === 'dialog') {
    advanceDialog();
    return;
  }
  if (mode === 'media') {
    closeMediaModal();
    return;
  }
  if (mode === 'map') {
    closeMapModal();
    return;
  }
  if (mode === 'ending') return;

  if (!nearestPoi) {
    sfxBlocked();
    elDialogSpeaker.textContent = '';
    elDialogText.textContent = 'Acércate a un punto del paseo para abrirlo.';
    return;
  }

  const poi = nearestPoi;
  if (poi.isFinal) {
    if (!canOpenGift()) {
      const left = requiredCount - visited.size;
      sfxBlocked();
      startDialog({
        speaker: poi.speaker,
        text: `Antes de abrir el regalo, te falta${left === 1 ? '' : 'n'} ${left} punto${left === 1 ? '' : 's'} por ver.`
      });
      return;
    }
    sfxEnd();
    startDialog({
      speaker: poi.speaker,
      text: poi.text,
      onFinish: () => {
        if (poi.media && poi.media.length > 0) openMediaModal(poi, openEndingModal);
        else openEndingModal();
      }
    });
    return;
  }

  sfxOpen();
  if (poi.required && !visited.has(poi.id)) {
    visited.add(poi.id);
    updateProgress();
  }

  startDialog({
    speaker: poi.speaker,
    text: poi.text,
    onFinish: poi.media && poi.media.length > 0 ? () => openMediaModal(poi) : null
  });
}

function handleActionB() {
  if (mode === 'media') closeMediaModal();
  else if (mode === 'map') closeMapModal();
  else if (mode === 'dialog' && dialogDone) advanceDialog();
  else if (mode === 'ending') {
    elEndingModal.classList.add('hidden');
    mode = 'explore';
    setIdleDialog();
  }
}

function startGame() {
  ensureAudio();
  elStartOverlay.classList.add('hidden');
  mode = 'explore';
  sfxOpen();
  setIdleDialog();
}

/* ---------------- CONTROLES ---------------- */
function resetKeys() {
  keys.up = keys.down = keys.left = keys.right = false;
  document.querySelectorAll('.dbtn').forEach((b) => b.classList.remove('pressed'));
}

function bindHold(id, dir) {
  const btn = document.getElementById(id);
  const down = (e) => {
    e.preventDefault();
    ensureAudio();
    keys[dir] = true;
    btn.classList.add('pressed');
  };
  const up = (e) => {
    e.preventDefault();
    keys[dir] = false;
    btn.classList.remove('pressed');
  };
  btn.addEventListener('pointerdown', down);
  btn.addEventListener('pointerup', up);
  btn.addEventListener('pointerleave', up);
  btn.addEventListener('pointercancel', up);
}

bindHold('btn-up', 'up');
bindHold('btn-down', 'down');
bindHold('btn-left', 'left');
bindHold('btn-right', 'right');

document.getElementById('btn-a').addEventListener('pointerdown', (e) => {
  e.preventDefault();
  handleActionA();
});
document.getElementById('btn-b').addEventListener('pointerdown', (e) => {
  e.preventDefault();
  handleActionB();
});

elBtnStart.addEventListener('click', startGame);
elBtnMap.addEventListener('click', openMapModal);
elBtnCloseMap.addEventListener('click', closeMapModal);
elDialogBox.addEventListener('click', () => {
  if (mode === 'dialog' || mode === 'explore') handleActionA();
});

elBtnPrevMedia.addEventListener('click', () => {
  if (!activeMediaList.length) return;
  activeMediaIndex = (activeMediaIndex - 1 + activeMediaList.length) % activeMediaList.length;
  renderMediaSlide();
});
elBtnNextMedia.addEventListener('click', () => {
  if (!activeMediaList.length) return;
  activeMediaIndex = (activeMediaIndex + 1) % activeMediaList.length;
  renderMediaSlide();
});
elBtnCloseMedia.addEventListener('click', closeMediaModal);

elMediaModal.addEventListener('click', (e) => {
  if (e.target === elMediaModal) closeMediaModal();
});
elMapModal.addEventListener('click', (e) => {
  if (e.target === elMapModal) closeMapModal();
});

elBtnKeepWalking.addEventListener('click', () => {
  elEndingModal.classList.add('hidden');
  mode = 'explore';
  setIdleDialog();
});
elBtnReplay.addEventListener('click', resetGame);

elSound.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  elSound.classList.toggle('muted', !soundEnabled);
  if (soundEnabled) {
    ensureAudio();
    playTone(660, 0.05, 'square', 0.025);
  }
});

window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
  if (k === 'arrowup' || k === 'w') keys.up = true;
  if (k === 'arrowdown' || k === 's') keys.down = true;
  if (k === 'arrowleft' || k === 'a') keys.left = true;
  if (k === 'arrowright' || k === 'd') keys.right = true;
  if (mode === 'media' && !e.repeat) {
    if (k === 'arrowright') elBtnNextMedia.click();
    if (k === 'arrowleft') elBtnPrevMedia.click();
  }
  if (!e.repeat && (k === ' ' || k === 'enter' || k === 'e' || k === 'z')) handleActionA();
  if (!e.repeat && (k === 'escape' || k === 'x')) handleActionB();
});

window.addEventListener('keyup', (e) => {
  const k = e.key.toLowerCase();
  if (k === 'arrowup' || k === 'w') keys.up = false;
  if (k === 'arrowdown' || k === 's') keys.down = false;
  if (k === 'arrowleft' || k === 'a') keys.left = false;
  if (k === 'arrowright' || k === 'd') keys.right = false;
});

window.addEventListener('blur', resetKeys);
document.addEventListener('visibilitychange', resetKeys);

/* ---------------- UPDATE ---------------- */
function update(dt) {
  timeSec += dt;

  if (mode === 'dialog' && !dialogDone) {
    dialogLastTick += dt * 52;
    const n = Math.min(dialogFull.length, Math.floor(dialogLastTick));
    if (n > dialogShown) {
      dialogShown = n;
      elDialogText.textContent = dialogFull.slice(0, dialogShown);
      if (dialogShown % 4 === 0) playTone(360 + (dialogShown % 3) * 32, 0.018, 'square', 0.007);
    }
    if (dialogShown >= dialogFull.length) {
      dialogDone = true;
      elDialogHint.textContent = '▼ A';
    }
  }

  player.moving = false;
  if (mode === 'explore') {
    let vx = 0;
    let vy = 0;
    if (keys.left) vx -= 1;
    if (keys.right) vx += 1;
    if (keys.up) vy -= 1;
    if (keys.down) vy += 1;

    if (vx !== 0 || vy !== 0) {
      const len = Math.hypot(vx, vy);
      vx /= len;
      vy /= len;
      if (Math.abs(vx) >= Math.abs(vy)) player.dir = vx < 0 ? 'left' : 'right';
      else player.dir = vy < 0 ? 'up' : 'down';

      player.x = clamp(player.x + vx * player.speed * dt, 14, WORLD_W - 14);
      player.y = clamp(player.y + vy * player.speed * dt, 124, 188);
      player.moving = true;
      player.animTime += dt * 10;
    }

    const prev = nearestPoi;
    let best = null;
    let bestDist = Infinity;
    for (const poi of CONFIG.memories) {
      const dx = Math.abs(player.x - poi.x);
      const dy = Math.abs(player.y - poi.y) * 0.65;
      const d = Math.hypot(dx, dy);
      if (d < poi.radius && d < bestDist) {
        best = poi;
        bestDist = d;
      }
    }
    nearestPoi = best;
    if (nearestPoi !== prev) setIdleDialog();
  }

  elRouteFill.style.width = `${Math.round((player.x / WORLD_W) * 100)}%`;
  elRouteSeason.textContent = getSeasonLabel(player.x);
}

/* ---------------- DIBUJO PIXEL ART ---------------- */
function rect(x, y, w, h, c) {
  ctx.fillStyle = c;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function glow(x, y, r, rgba) {
  const gx = Math.round(x);
  const gy = Math.round(y);
  ctx.fillStyle = rgba;
  ctx.fillRect(gx - r, gy - Math.round(r * 0.65), r * 2, Math.round(r * 1.3));
  ctx.fillRect(gx - Math.round(r * 0.65), gy - r, Math.round(r * 1.3), r * 2);
}

function drawSkyAndGround(camX) {
  const t = clamp(camX / (WORLD_W - VIEW_W), 0, 1);
  const [b1, b2, b3, b4] = getSkyBands(t);
  rect(0, 0, VIEW_W, 24, b1);
  rect(0, 24, VIEW_W, 24, b2);
  rect(0, 48, VIEW_W, 24, b3);
  rect(0, 72, VIEW_W, 34, b4);

  // Estrellas en tramos de tarde/noche
  const nightAlpha = t < 0.44 ? 1 : t > 0.8 ? 0.9 : 0.2;
  if (nightAlpha > 0.3) {
    STARS.forEach((s) => {
      const sx = s.x - camX;
      if (sx < -4 || sx > VIEW_W + 4) return;
      const bright = Math.sin(timeSec * 2.2 + s.phase) > 0.2;
      rect(sx, s.y, bright ? 2 : 1, bright ? 2 : 1, bright ? '#fff4cc' : '#b7c2e8');
    });
  }

  ctx.save();
  ctx.translate(-camX, 0);

  // Mar al fondo en la zona de Nerja (x: 985..1105)
  rect(985, 84, 120, 24, '#247ba0');
  rect(985, 84, 120, 3, '#4da3c4');
  for (let wx = 990; wx < 1098; wx += 18) {
    const shift = Math.round(Math.sin(timeSec * 2 + wx) * 2);
    rect(wx + shift, 90, 9, 2, '#9ce0f5');
    rect(wx + 6 - shift, 97, 7, 1, '#c9f1fc');
  }

  // Siluetas suaves de fondo
  for (let bx = 0; bx < 980; bx += 68) {
    const bh = 18 + ((bx * 5) % 16);
    rect(bx, 102 - bh, 52, bh, 'rgba(26, 22, 38, 0.25)');
  }

  // Suelo y acera diferenciando zonas de invierno y zonas templadas
  // Sep-Oct: albero/piedra feria
  rect(0, 106, 300, 20, '#d9c6ab');
  rect(0, 126, 300, 56, '#625654');
  rect(0, 182, 300, 26, '#ccb596');

  // Nov-Ene: acera y calle invernal con nieve
  rect(300, 106, 320, 20, '#ced6e3');
  rect(300, 106, 320, 3, '#f2f6fc');
  rect(300, 126, 320, 56, '#484f63');
  rect(300, 126, 320, 3, '#b8c4d6');
  rect(300, 179, 320, 4, '#b8c4d6');
  rect(300, 182, 320, 26, '#dce4ef');

  // Comidas y marzo: paseo claro
  rect(620, 106, 195, 20, '#e3d5be');
  rect(620, 126, 195, 56, '#68625f');
  rect(620, 182, 195, 26, '#d6c6ac');

  // Verano (bodas, concierto, Nerja): paseo soleado arena/piedra blanca
  rect(815, 106, 280, 20, '#f0e7d8');
  rect(815, 126, 280, 56, '#767172');
  rect(815, 182, 280, 26, '#e6dcc8');

  // Extras y final de Navidad
  rect(1095, 106, WORLD_W - 1095, 20, '#ced6e3');
  rect(1095, 106, WORLD_W - 1095, 3, '#f3f6fc');
  rect(1095, 126, WORLD_W - 1095, 56, '#484e61');
  rect(1095, 126, WORLD_W - 1095, 3, '#b8c4d6');
  rect(1095, 179, WORLD_W - 1095, 4, '#b8c4d6');
  rect(1095, 182, WORLD_W - 1095, 26, '#d8e0ec');

  // Adoquines discretos a lo largo de la calle
  for (let rx = 10; rx < WORLD_W; rx += 26) {
    rect(rx, 138, 12, 2, 'rgba(255,255,255,0.12)');
    rect(rx + 9, 154, 10, 2, 'rgba(255,255,255,0.1)');
    rect(rx + 3, 170, 14, 2, 'rgba(255,255,255,0.1)');
  }

  ctx.restore();
}

function drawLamp(x, y) {
  glow(x + 1, y - 34, 22, 'rgba(255, 214, 118, 0.14)');
  rect(x - 2, y - 2, 6, 4, '#242936');
  rect(x, y - 34, 2, 34, '#2b3140');
  rect(x - 4, y - 38, 10, 2, '#1d222e');
  rect(x - 3, y - 36, 8, 6, '#ffe294');
}

function drawMensajePost(x, y) {
  // Poste con móvil/sobre iluminado
  rect(x - 2, y - 26, 4, 26, '#4b3b36');
  rect(x - 10, y - 42, 20, 22, '#271e22');
  rect(x - 8, y - 40, 16, 18, '#fdf6e7');
  // Globo de mensaje
  rect(x - 6, y - 37, 12, 8, '#3d7d5e');
  rect(x - 5, y - 35, 8, 2, '#ffffff');
  rect(x - 5, y - 32, 6, 1, '#d7f2e3');
  rect(x - 4, y - 29, 3, 2, '#3d7d5e');
  // Texto fecha
  ctx.fillStyle = '#9b2d3f';
  ctx.font = 'bold 6px monospace';
  ctx.fillText('23S', x - 6, y - 23);
}

function drawFeriaCaseta(x, y) {
  // Estructura caseta Feria de Torremolinos
  rect(x - 36, y - 58, 72, 58, '#f5ecd9');
  rect(x - 38, y - 62, 76, 8, '#1e6e48');
  for (let ax = x - 38; ax < x + 38; ax += 10) {
    rect(ax, y - 62, 5, 8, '#ffffff');
  }
  rect(x - 38, y - 54, 76, 2, '#13492f');
  // Entrada abierta cálida
  glow(x, y - 22, 24, 'rgba(255, 206, 112, 0.22)');
  rect(x - 20, y - 38, 40, 38, '#543528');
  rect(x - 16, y - 34, 32, 34, '#e6b15c');
  // Cartel superior
  rect(x - 24, y - 50, 48, 9, '#1b4f36');
  ctx.fillStyle = '#fff5d1';
  ctx.font = 'bold 7px monospace';
  ctx.fillText('FERIA', x - 11, y - 43);
  // Farolillos colgando
  const cols = ['#e04545', '#1f7a4c', '#f5c749', '#ffffff'];
  for (let i = 0; i < 7; i++) {
    const lx = x - 32 + i * 10;
    const sway = Math.round(Math.sin(timeSec * 3 + i) * 1);
    rect(lx + sway, y - 48, 4, 5, cols[i % cols.length]);
    rect(lx + sway + 1, y - 43, 2, 1, '#5e4830');
  }
}

function drawBesoSpot(x, y) {
  // Banco con farola y corazón discreto
  drawLamp(x - 22, y);
  rect(x - 14, y - 12, 34, 4, '#8a5938');
  rect(x - 14, y - 7, 34, 4, '#6f4529');
  rect(x - 12, y - 3, 3, 6, '#232833');
  rect(x + 15, y - 3, 3, 6, '#232833');
  const pulse = Math.round(Math.sin(timeSec * 3.5) * 1.5);
  // Pequeño corazón pixelado
  const hy = y - 28 + pulse;
  rect(x + 1, hy, 2, 2, '#d4425b');
  rect(x + 5, hy, 2, 2, '#d4425b');
  rect(x, hy + 1, 8, 3, '#d4425b');
  rect(x + 1, hy + 4, 6, 1, '#d4425b');
  rect(x + 2, hy + 5, 4, 1, '#d4425b');
  rect(x + 3, hy + 6, 2, 1, '#d4425b');
}

function drawCumpleShop(x, y) {
  // Escaparate con la sudadera de cumpleaños
  rect(x - 32, y - 62, 64, 62, '#c8a98a');
  rect(x - 34, y - 66, 68, 6, '#5c3c31');
  rect(x - 34, y - 69, 68, 4, '#eef3fb');
  glow(x, y - 28, 22, 'rgba(255, 220, 145, 0.2)');
  rect(x - 22, y - 42, 44, 30, '#3a2b28');
  rect(x - 20, y - 40, 40, 26, '#f6e1b2');
  // Sudadera en percha dentro del escaparate
  rect(x - 6, y - 33, 12, 14, '#2f5d4b');
  rect(x - 11, y - 32, 5, 11, '#2f5d4b');
  rect(x + 6, y - 32, 5, 11, '#2f5d4b');
  rect(x - 3, y - 36, 6, 3, '#2f5d4b');
  // Cartel 30N
  rect(x - 20, y - 56, 40, 10, '#2b2126');
  ctx.fillStyle = '#f5d477';
  ctx.font = 'bold 7px monospace';
  ctx.fillText('30 NOV', x - 14, y - 49);
  // Globo a un lado
  rect(x + 28, y - 46, 1, 22, '#f5ecd9');
  rect(x + 25, y - 53, 7, 8, '#c73a4c');
}

function drawMalagaLights(x, y) {
  // Arcos de luces doradas estilo Calle Larios
  const archXs = [x - 30, x + 30];
  archXs.forEach((ax) => {
    rect(ax - 3, y - 70, 6, 70, '#2e3447');
    rect(ax - 4, y - 4, 8, 4, '#1d2230');
  });
  // Arcos y cortinas doradas
  for (let i = -30; i <= 30; i += 3) {
    const curve = Math.round(Math.cos((i / 30) * (Math.PI / 2)) * 18);
    const bright = Math.sin(timeSec * 3.5 + i * 0.2) > -0.25;
    rect(x + i, y - 56 - curve, 2, 3, bright ? '#ffe48a' : '#c99b3e');
    if (i % 6 === 0) {
      rect(x + i, y - 52 - curve, 2, 12, bright ? 'rgba(255,222,120,0.85)' : 'rgba(204,154,61,0.45)');
    }
  }
  glow(x, y - 62, 26, 'rgba(255, 214, 110, 0.22)');
  // Estrella central
  rect(x - 3, y - 74, 6, 6, '#ffe999');
  rect(x - 1, y - 78, 2, 14, '#fff6cc');
  rect(x - 7, y - 72, 14, 2, '#fff6cc');
  // Placa MÁLAGA
  rect(x - 21, y - 16, 42, 10, '#20263b');
  ctx.fillStyle = '#ffd966';
  ctx.font = 'bold 7px monospace';
  ctx.fillText('MÁLAGA', x - 14, y - 9);
}

function drawAnoNuevo(x, y) {
  // Arco de fiesta Año Nuevo
  rect(x - 28, y - 56, 5, 56, '#232030');
  rect(x + 23, y - 56, 5, 56, '#232030');
  rect(x - 30, y - 60, 60, 14, '#241c38');
  glow(x, y - 52, 24, 'rgba(182, 120, 255, 0.2)');
  ctx.fillStyle = '#f8d568';
  ctx.font = 'bold 10px monospace';
  ctx.fillText('2026', x - 12, y - 50);
  // Focos moviéndose
  const s = Math.sin(timeSec * 3) * 6;
  ctx.fillStyle = 'rgba(255, 226, 120, 0.14)';
  ctx.beginPath();
  ctx.moveTo(x - 24, y - 48);
  ctx.lineTo(x - 4 + s, y);
  ctx.lineTo(x - 20 + s, y);
  ctx.fill();
  ctx.fillStyle = 'rgba(130, 190, 255, 0.14)';
  ctx.beginPath();
  ctx.moveTo(x + 24, y - 48);
  ctx.lineTo(x + 4 - s, y);
  ctx.lineTo(x + 20 - s, y);
  ctx.fill();
  // Confeti animado
  CONFETTI.forEach((c) => {
    const cy = 46 + ((c.y - 46 + timeSec * c.speed) % 62);
    const cx = c.x + Math.sin(timeSec * 2 + c.phase) * 3;
    rect(cx, cy, 2, 2, c.color);
  });
}

function drawComidas(x, y) {
  // Terraza de restaurantes
  rect(x - 36, y - 62, 72, 62, '#e8d7be');
  rect(x - 38, y - 66, 76, 6, '#753f34');
  // Toldo rayado
  for (let ax = x - 38; ax < x + 38; ax += 10) {
    rect(ax, y - 42, 6, 9, '#a63e3e');
    rect(ax + 6, y - 42, 4, 9, '#f7eee0');
  }
  rect(x - 20, y - 56, 40, 10, '#2e2420');
  ctx.fillStyle = '#f6d57a';
  ctx.font = 'bold 7px monospace';
  ctx.fillText('COMIDAS', x - 16, y - 49);
  // Puerta + ventana
  rect(x - 10, y - 28, 16, 28, '#543528');
  rect(x - 8, y - 25, 12, 11, '#f4c56a');
  // Mesa pequeña en la acera
  rect(x + 14, y - 10, 14, 3, '#f7eee0');
  rect(x + 20, y - 7, 2, 7, '#2d2420');
  rect(x + 16, y - 13, 3, 3, '#c73a4c');
  rect(x + 22, y - 13, 3, 3, '#3c6e54');
}

function drawRosasCart(x, y) {
  // Puesto de flores con ramo de rosas rojas
  rect(x - 18, y - 18, 36, 14, '#7d5235');
  rect(x - 14, y - 6, 6, 6, '#36261d');
  rect(x + 8, y - 6, 6, 6, '#36261d');
  // Toldo verde
  rect(x - 20, y - 44, 40, 8, '#2b5e43');
  rect(x - 18, y - 36, 2, 18, '#5c3c28');
  rect(x + 16, y - 36, 2, 18, '#5c3c28');
  // Cubos llenos de rosas rojas
  const bunches = [x - 11, x, x + 11];
  bunches.forEach((bx) => {
    rect(bx - 4, y - 24, 8, 6, '#dfd0b8');
    rect(bx - 5, y - 28, 10, 4, '#2f6e44');
    rect(bx - 4, y - 31, 3, 3, '#d42c44');
    rect(bx, y - 32, 3, 3, '#e64259');
    rect(bx + 2, y - 29, 3, 3, '#b82138');
  });
}

function drawBodasArch(x, y) {
  // Arco floral blanco de bodas
  rect(x - 24, y - 56, 5, 56, '#f6f2eb');
  rect(x + 19, y - 56, 5, 56, '#f6f2eb');
  rect(x - 24, y - 58, 48, 6, '#f6f2eb');
  // Hojas y flores blancas/rosas
  for (let i = -24; i <= 20; i += 8) {
    rect(x + i, y - 60, 6, 5, '#427350');
    rect(x + i + 2, y - 59, 3, 3, i % 16 === 0 ? '#f7b2c2' : '#fff8fa');
  }
  rect(x - 26, y - 40, 6, 8, '#427350');
  rect(x - 24, y - 38, 3, 3, '#f7b2c2');
  rect(x + 20, y - 40, 6, 8, '#427350');
  rect(x + 22, y - 38, 3, 3, '#fff8fa');
  ctx.fillStyle = '#fff5f7';
  ctx.font = 'bold 6px monospace';
  ctx.fillText('2 BODAS', x - 14, y - 45);
}

function drawConciertoStage(x, y) {
  // Escenario concierto verano
  rect(x - 32, y - 54, 64, 54, '#221d2d');
  rect(x - 34, y - 58, 68, 6, '#393347');
  // Altavoces
  rect(x - 30, y - 28, 12, 24, '#15121c');
  rect(x - 27, y - 24, 6, 6, '#3c374c');
  rect(x - 27, y - 14, 6, 6, '#3c374c');
  rect(x + 18, y - 28, 12, 24, '#15121c');
  rect(x + 21, y - 24, 6, 6, '#3c374c');
  rect(x + 21, y - 14, 6, 6, '#3c374c');
  // Luces del escenario
  const beat = Math.floor(timeSec * 4) % 3;
  const cols = ['#ff6b93', '#5ad2ff', '#ffe066'];
  glow(x, y - 30, 22, beat === 0 ? 'rgba(255,107,147,0.22)' : beat === 1 ? 'rgba(90,210,255,0.22)' : 'rgba(255,224,102,0.2)');
  for (let i = 0; i < 3; i++) {
    rect(x - 16 + i * 14, y - 52, 5, 4, cols[(i + beat) % 3]);
  }
  // Escenario bajo
  rect(x - 34, y - 8, 68, 8, '#463f54');
}

function drawNerjaBalcon(x, y) {
  // Casita blanca típica de Nerja + palmera + barandilla al mar
  rect(x - 34, y - 58, 42, 46, '#f6f5f0');
  rect(x - 36, y - 62, 46, 7, '#c45b40');
  // Ventana azul y maceta roja
  rect(x - 26, y - 44, 12, 16, '#3f7ba8');
  rect(x - 27, y - 28, 14, 3, '#c45b40');
  rect(x - 25, y - 30, 3, 2, '#d43548');
  rect(x - 19, y - 30, 3, 2, '#d43548');
  // Puerta
  rect(x - 10, y - 34, 11, 22, '#2d628c');
  // Barandilla blanca con vista al mar
  rect(x + 8, y - 16, 26, 2, '#2e2a29');
  for (let rx = x + 10; rx <= x + 32; rx += 5) {
    rect(rx, y - 15, 2, 15, '#2e2a29');
  }
  // Palmera
  rect(x + 28, y - 46, 4, 46, '#7a573e');
  rect(x + 14, y - 48, 16, 4, '#2d7a4b');
  rect(x + 30, y - 50, 14, 4, '#2d7a4b');
  rect(x + 19, y - 54, 14, 4, '#3d9960');
  rect(x + 28, y - 55, 12, 4, '#3d9960');
  // Placa Nerja
  rect(x - 28, y - 12, 30, 9, '#246691');
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 6px monospace';
  ctx.fillText('NERJA', x - 24, y - 5);
}

function drawExtrasBoard(x, y) {
  // Tablón de fotos extra
  rect(x - 18, y - 14, 3, 14, '#5e422e');
  rect(x + 15, y - 14, 3, 14, '#5e422e');
  rect(x - 21, y - 48, 42, 35, '#593b26');
  rect(x - 18, y - 45, 36, 29, '#c79b6b');
  // Mini fotos clavadas
  rect(x - 14, y - 41, 12, 11, '#fcf8f0');
  rect(x - 12, y - 39, 8, 6, '#6e93b8');
  rect(x + 2, y - 39, 12, 11, '#fcf8f0');
  rect(x + 4, y - 37, 8, 6, '#cf7685');
  rect(x - 7, y - 28, 13, 10, '#fcf8f0');
  rect(x - 5, y - 26, 9, 5, '#6ba683');
}

function drawTree(x, y) {
  rect(x - 16, y - 2, 32, 6, 'rgba(20, 26, 40, 0.25)');
  rect(x - 4, y - 12, 8, 12, '#5c3b28');
  [
    { w: 46, h: 16, top: y - 26 },
    { w: 38, h: 16, top: y - 40 },
    { w: 28, h: 15, top: y - 53 },
    { w: 18, h: 14, top: y - 65 }
  ].forEach((t, i) => {
    rect(x - t.w / 2, t.top, t.w, t.h, i % 2 === 0 ? '#1f5439' : '#266343');
    rect(x - t.w / 2 + 4, t.top, 6, 2, '#e5edf7');
    rect(x + t.w / 2 - 10, t.top, 6, 2, '#e5edf7');
  });
  const pulse = Math.sin(timeSec * 4) > 0;
  glow(x, y - 70, pulse ? 9 : 6, 'rgba(255, 224, 102, 0.28)');
  rect(x - 3, y - 73, 6, 6, '#f6cf55');
  rect(x - 1, y - 76, 2, 12, '#ffe98a');
  rect(x - 6, y - 71, 12, 2, '#ffe98a');
  [
    [-12, -18, '#e85252'], [8, -20, '#ffd452'], [-2, -24, '#6be0ff'],
    [-8, -32, '#ffd452'], [10, -34, '#e85252'], [2, -38, '#6be0ff'],
    [-5, -46, '#e85252'], [6, -48, '#ffd452'], [0, -58, '#ffffff']
  ].forEach(([ox, oy, c], i) => {
    rect(x + ox, y + oy, 3, 3, Math.sin(timeSec * 3.5 + i * 1.4) > -0.2 ? c : '#203b2c');
  });
}

function drawGift(x, y) {
  const unlocked = canOpenGift();
  const bounce = unlocked ? Math.round(Math.abs(Math.sin(timeSec * 4)) * -2) : 0;
  if (unlocked) glow(x, y - 8 + bounce, 14, 'rgba(255, 220, 110, 0.28)');
  rect(x - 9, y - 1, 18, 4, 'rgba(20, 26, 40, 0.3)');
  rect(x - 8, y - 13 + bounce, 16, 13, unlocked ? '#b52f46' : '#7a4550');
  rect(x - 9, y - 16 + bounce, 18, 4, unlocked ? '#ce4259' : '#8c5360');
  rect(x - 2, y - 16 + bounce, 4, 16, unlocked ? '#f4cb5a' : '#ad9a6a');
  rect(x - 8, y - 9 + bounce, 16, 3, unlocked ? '#f4cb5a' : '#ad9a6a');
  rect(x - 5, y - 19 + bounce, 4, 3, unlocked ? '#f4cb5a' : '#ad9a6a');
  rect(x + 1, y - 19 + bounce, 4, 3, unlocked ? '#f4cb5a' : '#ad9a6a');
}

function drawCharacter(x, y, c, dir, moving, animTime, waving = false) {
  const bob = moving ? (Math.floor(animTime) % 2 === 0 ? -1 : 0) : (Math.sin(timeSec * 3) > 0.6 ? -1 : 0);
  const step = moving ? (Math.floor(animTime) % 2 === 0 ? 1 : -1) : 0;

  rect(x - 5, y - 2, 10, 3, 'rgba(20, 20, 32, 0.32)');
  rect(x - 4, y - 6 + (step > 0 ? -1 : 0), 3, 5, c.pants);
  rect(x + 1, y - 6 + (step < 0 ? -1 : 0), 3, 5, c.pants);
  rect(x - 4, y - 2 + (step > 0 ? -1 : 0), 3, 2, c.boots);
  rect(x + 1, y - 2 + (step < 0 ? -1 : 0), 3, 2, c.boots);
  rect(x - 5, y - 14 + bob, 10, 9, c.coat);

  if (waving) {
    const wy = Math.sin(timeSec * 6) > 0 ? -2 : 0;
    rect(x + 5, y - 17 + wy, 2, 5, c.coat);
    rect(x + 5, y - 18 + wy, 2, 2, c.skin);
  }

  rect(x - 5, y - 14 + bob, 10, 3, c.scarf);
  if (dir === 'left') rect(x + 4, y - 12 + bob, 3, 4, c.scarf);
  else if (dir === 'right') rect(x - 7, y - 12 + bob, 3, 4, c.scarf);
  else rect(x + 2, y - 11 + bob, 2, 4, c.scarf);

  rect(x - 4, y - 21 + bob, 8, 7, c.skin);
  rect(x - 5, y - 22 + bob, 10, 4, c.hair);
  if (dir === 'up') {
    rect(x - 4, y - 21 + bob, 8, 7, c.hair);
  } else if (dir === 'left') {
    rect(x - 1, y - 21 + bob, 5, 5, c.hair);
    rect(x - 3, y - 17 + bob, 1, 2, '#1d1c22');
  } else if (dir === 'right') {
    rect(x - 4, y - 21 + bob, 5, 5, c.hair);
    rect(x + 2, y - 17 + bob, 1, 2, '#1d1c22');
  } else {
    rect(x - 2, y - 17 + bob, 1, 2, '#1d1c22');
    rect(x + 1, y - 17 + bob, 1, 2, '#1d1c22');
  }
}

function drawIndicators(camX) {
  ctx.save();
  ctx.translate(-camX, 0);

  for (const poi of CONFIG.memories) {
    if (!poi.required && !poi.isFinal) continue;
    const fy = Math.round(Math.sin(timeSec * 4.5) * 2);

    if (poi.required && !visited.has(poi.id) && nearestPoi !== poi) {
      const iy = 62;
      rect(poi.x - 2, iy + fy, 4, 4, '#ffd966');
      rect(poi.x - 1, iy - 1 + fy, 2, 6, '#fff6cc');
    }

    if (mode === 'explore' && nearestPoi === poi) {
      const by = poi.isFinal ? 96 : 60;
      rect(poi.x - 7, by + fy, 14, 11, '#271e22');
      rect(poi.x - 6, by + 1 + fy, 12, 9, '#fcf6ea');
      ctx.fillStyle = '#9b2d3f';
      ctx.font = 'bold 8px monospace';
      ctx.fillText('A', poi.x - 2, by + 8 + fy);
    }
  }

  ctx.restore();

  if (mode === 'explore' && camX < WORLD_W - VIEW_W - 10) {
    if (Math.sin(timeSec * 5) > -0.25) {
      rect(VIEW_W - 18, VIEW_H / 2 - 8, 13, 15, 'rgba(39, 30, 34, 0.78)');
      ctx.fillStyle = '#ffd966';
      ctx.font = 'bold 10px monospace';
      ctx.fillText('>', VIEW_W - 14, VIEW_H / 2 + 3);
    }
  }
}

function drawWeather(camX) {
  // Nieve solo en las zonas de invierno (Nov-Ene y Navidad final)
  const centerX = camX + VIEW_W / 2;
  const isWinter = (centerX >= 285 && centerX <= 625) || centerX >= 1095;
  if (!isWinter) return;
  SNOW.forEach((f) => {
    const sy = (f.y + timeSec * f.speed) % VIEW_H;
    const sx = (f.x + Math.sin(timeSec * 1.1 + f.phase) * f.drift + VIEW_W) % VIEW_W;
    rect(sx, sy, f.size, f.size, f.size === 2 ? '#ffffff' : '#dbe5f4');
  });
}

function draw() {
  const camX = Math.round(clamp(player.x - VIEW_W / 2, 0, WORLD_W - VIEW_W));
  ctx.clearRect(0, 0, VIEW_W, VIEW_H);

  drawSkyAndGround(camX);

  const scene = [
    { y: 120, fn: () => drawMensajePost(84, 120) },
    { y: 120, fn: () => drawFeriaCaseta(176, 120) },
    { y: 120, fn: () => drawBesoSpot(268, 120) },
    { y: 120, fn: () => drawCumpleShop(362, 120) },
    { y: 120, fn: () => drawMalagaLights(466, 120) },
    { y: 120, fn: () => drawAnoNuevo(568, 120) },
    { y: 120, fn: () => drawComidas(668, 120) },
    { y: 120, fn: () => drawRosasCart(762, 120) },
    { y: 120, fn: () => drawBodasArch(856, 120) },
    { y: 120, fn: () => drawConciertoStage(948, 120) },
    { y: 120, fn: () => drawNerjaBalcon(1042, 120) },
    { y: 120, fn: () => drawExtrasBoard(1138, 120) },
    { y: 124, fn: () => drawTree(1208, 124) },
    { y: 132, fn: () => drawGift(1246, 132) },
    { y: 132, fn: () => drawCharacter(1278, 132, CONFIG.partnerColors, 'left', false, 0, true) },
    { y: player.y, fn: () => drawCharacter(player.x, player.y, CONFIG.playerColors, player.dir, player.moving, player.animTime) }
  ];

  scene.sort((a, b) => a.y - b.y);
  ctx.save();
  ctx.translate(-camX, 0);
  scene.forEach((item) => item.fn());
  ctx.restore();

  drawIndicators(camX);
  drawWeather(camX);
}

function loop(now) {
  const dt = Math.min((now - lastFrame) / 1000, 0.05);
  lastFrame = now;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

updateProgress();
requestAnimationFrame(loop);
