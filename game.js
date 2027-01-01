// ビート横丁 Ver.4.0 — Music-First Song Timeline, Live Instrument Performance,
// Calibration & Mix Settings, Per-Route Saves, and Test Mode Audition & Chart Lab.

import { areas, stages, roles, laneY } from './world.js';
import { buildSongChart, getSongMeta, TICKS_PER_BEAT, TICKS_PER_BAR } from './songs.js';
import {
  render,
  cameraMetrics,
  visualGroundY,
  propVisualBounds,
  preloadStageArt,
  ORB_LANE_COLORS,
  NOTE_LEAD_SEC,
  getTaikoMetrics
} from './art.js';
import { Music } from './music.js';
import {
  APP_VERSION,
  DEFAULT_SETTINGS,
  isUnlocked,
  evaluatePerformance,
  analyzeUnmetConditions,
  recordRunResult,
  loadProgress,
  saveProgress,
  sanitizeSettings,
  sanitizeStoryState,
  computeCalibrationSuggestion,
  exportSaveBackup,
  importSaveBackup
} from './progress.js';
import {
  createPwaController,
  isPwaStandalone,
  isSmartphonePwa,
  isIOSDevice,
  tryLockLandscape
} from './pwa.js';
import {
  PRELOAD_STORY_ASSETS,
  resolveCharacterSprite,
  getParticipatedCharacters,
  getLocalizedCharacter,
  getLocalizedChapter,
  getLocalizedPrologueSteps,
  getLocalizedEpilogueSteps,
  getLocalizedInPlayCue,
  getLocalizedRizuLine,
  buildPreStageStorySteps,
  buildPostStageStorySteps,
  getResultStoryQuote,
  getStoryArchiveCatalog
} from './story.js';
import {
  detectBrowserLang,
  getLang,
  setLang,
  t,
  getGenreLabel,
  getStageTheme,
  getStageObjective,
  getObjectLabel,
  getLinkName,
  getRouteText,
  getFlowStepLabel
} from './i18n.js';

const $ = id => document.getElementById(id);
const canvasEl = $('street');
const g = canvasEl.getContext('2d');
const music = new Music();
const keys = new Set();
const pointers = new Map();
const mobile = matchMedia('(pointer: coarse)');
const portrait = matchMedia('(orientation: portrait)');
const testMode = new URLSearchParams(location.search).get('test') === '1';
const storage = () => localStorage;
const progress = loadProgress(testMode, storage);
progress.settings = sanitizeSettings(progress.settings);
progress.story = sanitizeStoryState(progress.story);
setLang(progress.lang || detectBrowserLang(), { silent: true });
const settings = progress.settings;
const records = progress.records;
const allowed = number => testMode || isUnlocked(number, records);
const persist = () => saveProgress(testMode, storage, progress);

music.setMix(settings);

const ROLE_COLORS = {
  DRUM: '#ff52a8',
  BASS: '#39f0ff',
  SYNTH: '#c27dff',
  MELODY: '#ffe45e',
  PERC: '#ff9642',
  VOICE: '#ff66c4',
  HARM: '#7affc2',
  AUX: '#9ee8ff'
};

const LOOKAHEAD_SEC = 0.115;

let selected = stages[0];
let starting = false;
let previous = performance.now();
let lastUI = '';
let scheduler = null;
let pausedAt = null;
let pausedElapsed = null;
let pausing = false;
let pauseIntent = false;
let manualPause = false;
let guideEnabled = true;
let lastPromptKey = '';
let routeFocusIndex = 0;

// Test Mode (?test=1) live play verification controls
let devPlayMode = 'manual'; // 'manual' | 'auto' | 'backing' | 'mute-player'
let devMetroOn = false;

// Modal & story states
let calibOpen = false;
let calibResumedPause = false;
let auditionOpen = false;
let pwaGuideOpen = false;
let pwaGuideKind = 'ios-guide';
let storyOpen = false;
let storyArchiveOpen = false;
let storySession = null;
let updateBannerDismissed = false;
let pwa = null;
let activeBuildVersion = null;
let lastResultViewArgs = null;

const BASE_WIDTH = 1200;
const BASE_HEIGHT = 675;
let currentStageScale = 1;
let fitRafId = 0;
let fsNoticeTimer = 0;

const isMobileMode = () => mobile.matches || (navigator.maxTouchPoints > 0 && Math.min(window.innerWidth, window.innerHeight) <= 1024);

const newState = (mode, stage) => ({
  stage,
  mode,
  isPortrait: false,
  selectedRoute: null,
  songChart: null,
  songBeatSec: stage.beat,
  visualOffsetSec: settings.visualOffsetMs / 1000,
  x: stage.startX,
  py: laneY[0],
  lane: 0,
  gate: null,
  facing: 1,
  lookahead: 48,
  camera: 0,
  move: 0,
  dash: null,
  dashGhosts: [],
  phase: 0,
  time: 0,
  hitAnim: 0,
  hitResult: 'PERFECT',
  hitRole: '',
  restoreAnim: 0,
  turnAnim: 0,
  laneHop: 0,
  displayScore: 0,
  restored: new Set(),
  opened: new Set(),
  live: new Set(),
  parts: {},
  objProgress: {},
  scoredRestores: new Set(),
  scoredLinks: new Set(),
  triggeredEvents: new Set(),
  enteredPhases: new Set(),
  finalizedPhases: new Set(),
  phaseResolvedObj: {},
  phaseStats: {},
  nextEventIdx: 0,
  nextMetroBeat: 0,
  counts: { PERFECT: 0, GOOD: 0, MISS: 0 },
  finalJamCounts: { PERFECT: 0, GOOD: 0, MISS: 0 },
  timingDeltas: [],
  lastDeltaMs: null,
  score: 0,
  lastVisualBeat: -1,
  boost: 0,
  streak: 0,
  maxCombo: 0,
  hints: [],
  roleLevels: music.roleLevels,
  orbFX: [],
  notes: [],
  noteByEventId: new Map(),
  eventById: new Map(),
  activeTarget: null,
  activePhase: null,
  activeSection: null,
  songPhaseKind: 'INTRO',
  playPhase: 'INTRO',
  linkCue: null,
  clear: false,
  clearBonusAwarded: false,
  usedAutoPlay: false,
  songEnded: false,
  tutorialStage: 0,
  storyToast: null,
  storyToastQueue: [],
  lastGenericToastAt: -99,
  storyFlagsRun: { s01Restore: false, s01Link: false, s12FinalOpen: false, s12NovaJoin: false },
  fx: { waves: [], arcs: [], particles: [] }
});

let state = newState('title', selected);
preloadStageArt(stages[0]);

const active = () => state.mode === 'play' || state.mode === 'finale';
const clock = () => (music.ctx && music.bus ? music.ctx.currentTime : performance.now() / 1000);
const stageNo = n => String(n).padStart(2, '0');
const scoreText = n => Math.round(n).toLocaleString('ja-JP');
const formatClock = sec => {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

function syncCanvasResolution(stageScale = currentStageScale) {
  const dpr = window.devicePixelRatio || 1;
  // Match effective physical pixel density while staying within [1x, 2x] logical resolution for crispness & mobile performance
  const effectiveScale = Math.max(1, Math.min(2, stageScale * dpr));
  const targetW = Math.round(BASE_WIDTH * effectiveScale);
  const targetH = Math.round(BASE_HEIGHT * effectiveScale);
  if (canvasEl.width !== targetW || canvasEl.height !== targetH) {
    canvasEl.width = targetW;
    canvasEl.height = targetH;
  }
}

function clientToStagePoint(clientX, clientY) {
  const rect = $('stage').getBoundingClientRect();
  if (!rect.width || !rect.height) return { x: 0, y: 0 };
  return {
    x: ((clientX - rect.left) / rect.width) * BASE_WIDTH,
    y: ((clientY - rect.top) / rect.height) * BASE_HEIGHT
  };
}

function setFacing(s, dir) {
  if (!dir || dir === s.facing) return;
  s.facing = dir;
  s.turnAnim = 1;
}

function spawnOrbFX(s, lane, color = ORB_LANE_COLORS[lane] || '#48f3ff', big = false) {
  const { hitX } = getTaikoMetrics(s.isPortrait);
  s.orbFX.push({
    x: hitX,
    color,
    big,
    maxR: big ? 124 : 54,
    seed: Math.random() * Math.PI,
    born: s.time,
    dur: big ? 0.44 : 0.22
  });
  if (s.orbFX.length > 18) s.orbFX.splice(0, s.orbFX.length - 18);
}

// --- Particle & FX Spawners ---
function spawnHitFX(s, obj, result, firstRestore, lane = 1) {
  const fx = s.fx;
  const col = (obj && ROLE_COLORS[obj.role]) || '#ff52a8';
  const b = obj ? propVisualBounds(obj) : { cx: s.x, top: visualGroundY(s.py) - 110, h: 110 };
  const ox = b.cx;
  const oy = b.top + b.h * 0.45;
  const t = s.time;

  if (result === 'MISS') return;

  s.hitAnim = result === 'PERFECT' ? 1 : 0.72;
  s.hitResult = result;
  s.hitRole = obj?.role || '';
  if (firstRestore) s.restoreAnim = 1;
  spawnOrbFX(s, lane, firstRestore ? '#ffe95c' : result === 'PERFECT' ? ORB_LANE_COLORS[lane] : col, firstRestore || result === 'PERFECT');

  fx.waves.push({
    x: ox,
    y: oy,
    r0: 14,
    r1: firstRestore ? 255 : result === 'PERFECT' ? 135 : 95,
    color: firstRestore ? '#ff58c6' : col,
    born: t,
    dur: firstRestore ? 0.74 : 0.4
  });

  if (firstRestore) {
    fx.waves.push({
      x: ox,
      y: oy,
      r0: 8,
      r1: 190,
      color: '#4ef4ff',
      born: t + 0.06,
      dur: 0.62
    });
  }

  const count = firstRestore ? 16 : result === 'PERFECT' ? 9 : 5;
  const glyphs = ['✦', '♪', '♫', '★', '✧'];
  for (let i = 0; i < count && fx.particles.length < 85; i++) {
    const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const spd = 75 + Math.random() * (firstRestore ? 155 : 95);
    fx.particles.push({
      x: ox,
      y: oy,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 45,
      g: 160,
      size: 13 + Math.random() * 10,
      glyph: glyphs[i % glyphs.length],
      color: i % 3 === 0 ? '#fff570' : i % 3 === 1 ? col : '#6ef7ff',
      born: t,
      dur: 0.55 + Math.random() * 0.32,
      spin: (Math.random() - 0.5) * 3
    });
  }

  if (result === 'PERFECT' && fx.particles.length < 85) {
    const hy = visualGroundY(s.py) - 145;
    fx.particles.push({
      x: s.x + s.facing * 12,
      y: hy,
      vx: s.facing * 24,
      vy: -65,
      g: 25,
      size: 16,
      glyph: s.streak >= 5 ? '★' : '♪',
      color: s.streak >= 5 ? '#ffe95c' : '#5cf7ff',
      born: t,
      dur: 0.55,
      spin: 1.4
    });
  }
}

function spawnLinkFX(s, link) {
  const fx = s.fx;
  const t = s.time;
  const doorX = (link.from + link.to) / 2;
  const doorY = 290;
  s.restoreAnim = 1;

  fx.waves.push({
    x: doorX,
    y: doorY,
    r0: 18,
    r1: 295,
    color: '#5cf7ff',
    born: t,
    dur: 0.85
  });

  for (const id of link.pair) {
    const o = s.stage.byId[id];
    if (!o) continue;
    const b = propVisualBounds(o);
    fx.arcs.push({
      x1: b.cx,
      y1: b.top + b.h * 0.45,
      x2: doorX,
      y2: doorY,
      color: ROLE_COLORS[o.role] || '#5cf7ff',
      born: t,
      dur: 0.82
    });
  }

  for (let i = 0; i < 18 && fx.particles.length < 90; i++) {
    const ang = (Math.PI * 2 * i) / 18;
    const spd = 95 + Math.random() * 140;
    fx.particles.push({
      x: doorX,
      y: doorY,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 50,
      g: 120,
      size: 16,
      glyph: i % 2 ? '✦' : '♫',
      color: i % 2 ? '#dcff54' : '#5cf7ff',
      born: t,
      dur: 0.8,
      spin: (Math.random() - 0.5) * 2
    });
  }
}

function spawnAmbientNotes(s) {
  const fx = s.fx;
  const t = s.time;
  if (fx.particles.length > 68) return;
  for (const o of Object.values(s.parts)) {
    const b = propVisualBounds(o);
    fx.particles.push({
      x: b.cx + (Math.random() - 0.5) * Math.min(54, b.w * 0.45),
      y: b.top + 8,
      vx: (Math.random() - 0.5) * 26,
      vy: -52 - Math.random() * 28,
      g: -8,
      size: 14,
      glyph: Math.random() > 0.45 ? '♪' : '♫',
      color: ROLE_COLORS[o.role] || '#fff570',
      born: t,
      dur: 0.9,
      grow: true
    });
  }
  if (s.songPhaseKind === 'FINAL_JAM' && fx.particles.length < 85) {
    const { viewW } = cameraMetrics('play', s.stage.length);
    const count = s.stage.number === 12 ? 4 : 2;
    for (let i = 0; i < count; i++) {
      fx.particles.push({
        x: s.camera + Math.random() * viewW,
        y: 190 + Math.random() * 160,
        vx: (Math.random() - 0.5) * 38,
        vy: -50 - Math.random() * 35,
        g: 26,
        size: 15,
        glyph: i % 2 ? '✦' : '♫',
        color: ORB_LANE_COLORS[i % ORB_LANE_COLORS.length],
        born: t,
        dur: 1.0,
        spin: 2.0
      });
    }
  }
}

// --- Screen & Unified Viewport Scaling (Canonical 1200x675 / 16:9 Across All Devices) ---
const show = mode => {
  for (const id of ['title', 'select', 'route-select', 'results', 'ending']) $(id).hidden = mode !== id;
  const isPlaying = mode === 'play' || mode === 'finale';
  const hasGuideBtn = mode === 'play';
  $('hud').hidden = !isPlaying;
  $('stage').classList.toggle('is-playing', isPlaying);
  $('stage').classList.toggle('is-title', mode === 'title');
  $('stage').classList.toggle('is-test', testMode);
  $('stage').classList.toggle('has-guide', hasGuideBtn);
  $('pause-btn').hidden = mode !== 'play';
  $('guide-toggle').hidden = !hasGuideBtn;
  $('pause').hidden = !manualPause || !isPlaying;
  $('skip-finale').hidden = true;
  $('dev-overlay').hidden = !(testMode && mode === 'play');
  if (!isPlaying) {
    $('wave-dock').hidden = true;
    $('fever-badge').hidden = true;
    $('now-target').hidden = true;
    $('link-cue').hidden = true;
    $('tutorial-cue').hidden = true;
    $('link-notice').hidden = true;
    $('story-toast').hidden = true;
  }
  if (mode === 'title') syncTitleStoryButtons();
  $('district').textContent = mode === 'title' ? t('districtTitle') : areas[state.stage.area].name;
  if (isPlaying || storyOpen) {
    $('pwa-update-banner').hidden = true;
  } else {
    if (mode === 'title' || mode === 'select') pwa?.checkForUpdate(false);
    pwa?.notifyIfSafe();
  }
  fit();
};

function fit() {
  const frameEl = $('frame');
  const slotEl = $('stage-slot');
  const stageEl = $('stage');
  const vv = window.visualViewport;
  const standalone = isPwaStandalone();
  const phonePwa = isSmartphonePwa();

  // Keep #frame synced to the exact visible viewport (tracks mobile address bars & browser chrome changes)
  if (vv && vv.width > 0 && vv.height > 0 && (!vv.scale || Math.abs(vv.scale - 1) < 0.02)) {
    frameEl.style.width = `${Math.round(vv.width)}px`;
    frameEl.style.height = `${Math.round(vv.height)}px`;
    frameEl.style.left = `${Math.round(vv.offsetLeft)}px`;
    frameEl.style.top = `${Math.round(vv.offsetTop)}px`;
  } else {
    frameEl.style.width = '';
    frameEl.style.height = '';
    frameEl.style.left = '';
    frameEl.style.top = '';
  }

  // Measure safe-area-adjusted interior slot to guarantee notches & system bars never obscure the game
  const slotRect = slotEl.getBoundingClientRect();
  const availW = Math.max(1, slotRect.width);
  const availH = Math.max(1, slotRect.height);
  const scale = Math.min(availW / BASE_WIDTH, availH / BASE_HEIGHT);

  currentStageScale = scale;
  state.isPortrait = false;
  frameEl.classList.remove('is-portrait');
  frameEl.classList.toggle('is-mobile', isMobileMode());
  frameEl.classList.toggle('is-pwa', standalone);
  frameEl.classList.toggle('is-phone-pwa', phonePwa);
  stageEl.style.setProperty('--scale', scale.toFixed(6));
  syncCanvasResolution(scale);

  // Show subtle non-blocking landscape guidance ONLY in outer bottom letterbox margin when portrait
  const hintEl = $('orientation-hint');
  if (hintEl) {
    const renderedH = BASE_HEIGHT * scale;
    const bottomLetterbox = (availH - renderedH) * 0.5;
    const showPortraitHint = availH > availW * 1.05 && bottomLetterbox >= 42;
    hintEl.textContent = phonePwa ? t('orientForce') : t('orientRecommend');
    hintEl.hidden = !showPortraitHint;
  }

  const isPlayable = state.mode === 'play' && !manualPause && !calibOpen && !auditionOpen && !pwaGuideOpen && !storyOpen && !storyArchiveOpen;
  $('touch').hidden = true;
  $('wave-dock').hidden = !isPlayable;
  $('footer-help').textContent = isMobileMode() ? t('footerHelpTouch') : t('footerHelpDesk');

  const shouldPause = active() && (manualPause || calibOpen || auditionOpen || pwaGuideOpen || storyOpen || storyArchiveOpen);
  if (shouldPause !== pauseIntent) {
    pauseIntent = shouldPause;
    clearInput();
    syncPause();
  }
}

function scheduleFit() {
  if (fitRafId) return;
  fitRafId = requestAnimationFrame(() => {
    fitRafId = 0;
    fit();
  });
}

function scheduleFitDeferred() {
  clearInput();
  scheduleFit();
  setTimeout(scheduleFit, 90);
  setTimeout(scheduleFit, 280);
}

async function syncPause() {
  if (pausing) return;
  pausing = true;
  try {
    if (pauseIntent && pausedAt === null) {
      pausedAt = clock();
      pausedElapsed = active() ? Math.max(0, pausedAt - state.start) : null;
      if (music.ctx && music.bus && music.ctx.state === 'running' && !calibOpen && !auditionOpen) {
        await music.ctx.suspend();
      }
    }
    if (!pauseIntent && pausedAt !== null) {
      if (music.ctx && music.bus && music.ctx.state === 'suspended') {
        await music.ctx.resume();
      }
      if (active() && pausedElapsed !== null) {
        state.start = clock() - pausedElapsed;
      }
      pausedAt = null;
      pausedElapsed = null;
    }
  } catch {
    if (!pauseIntent && pausedAt !== null) {
      const elapsed = pausedElapsed ?? Math.max(0, pausedAt - state.start);
      state.start = clock() - elapsed;
      pausedAt = null;
      pausedElapsed = null;
    }
  } finally {
    pausing = false;
    if ((!pauseIntent && pausedAt !== null) || (pauseIntent && pausedAt === null)) syncPause();
  }
}

function setManualPause(on) {
  if (!active()) return;
  manualPause = on;
  $('pause').hidden = !on;
  if (on) {
    const title = state.songChart ? ` ♪ ${state.songChart.title}` : '';
    const sep = getLang() !== 'ja' ? ' · ' : ' ／ ';
    $('pause-stage').textContent = `STAGE ${stageNo(state.stage.number)}${sep}${state.stage.name}${title}`;
    const goalText = state.selectedRoute
      ? getRouteText(state.stage, state.selectedRoute).unlockLabel
      : getStageObjective(state.stage);
    $('pause-goal').textContent = t('stageGoalPrefix', { objective: goalText });
    $('pause-heading').focus({ preventScroll: true });
  } else {
    focusGameStage();
  }
  fit();
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    clearInput();
    if (state.mode === 'play' && !manualPause) {
      setManualPause(true);
    }
  } else {
    scheduleFitDeferred();
  }
});

window.addEventListener('pagehide', () => {
  clearInput();
  if (state.mode === 'play' && !manualPause) {
    setManualPause(true);
  }
});

window.addEventListener('pageshow', () => {
  scheduleFitDeferred();
  if (isSmartphonePwa()) tryLockLandscape();
});

const viewportResizeObserver = new ResizeObserver(scheduleFit);
viewportResizeObserver.observe($('frame'));
viewportResizeObserver.observe($('stage-slot'));
window.addEventListener('resize', scheduleFit);
window.addEventListener('orientationchange', scheduleFitDeferred);
screen.orientation?.addEventListener?.('change', scheduleFitDeferred);
window.visualViewport?.addEventListener('resize', scheduleFit);
window.visualViewport?.addEventListener('scroll', scheduleFit);
for (const q of [mobile, portrait]) q.addEventListener('change', scheduleFitDeferred);

// Prevent unintended pinch-zoom / gesture zoom on touch devices while preserving button & modal interactions
for (const evt of ['gesturestart', 'gesturechange', 'gestureend']) {
  document.addEventListener(evt, e => e.preventDefault(), { passive: false });
}
document.addEventListener('wheel', e => {
  if (e.ctrlKey) e.preventDefault();
}, { passive: false });

// --- Cross-Browser Fullscreen API & Standalone Web App Controller ---
const fullscreenButtons = [...document.querySelectorAll('[data-fullscreen-toggle]')];

const getFullscreenElement = () => document.fullscreenElement || document.webkitFullscreenElement || null;
const isFullscreenApiSupported = () => {
  const el = document.documentElement;
  const enabled = document.fullscreenEnabled ?? document.webkitFullscreenEnabled ?? true;
  return Boolean(enabled && (el.requestFullscreen || el.webkitRequestFullscreen));
};

function showFullscreenNotice(message, durationMs = 4200) {
  const noticeEl = $('fullscreen-notice');
  if (!noticeEl) return;
  noticeEl.textContent = message;
  noticeEl.hidden = false;
  clearTimeout(fsNoticeTimer);
  fsNoticeTimer = setTimeout(() => {
    noticeEl.hidden = true;
  }, durationMs);
}

function syncFullscreenUI() {
  const activeFs = Boolean(getFullscreenElement());
  $('frame').classList.toggle('is-fullscreen', activeFs);
  const label = activeFs ? 'EXIT FULLSCREEN' : 'FULLSCREEN';
  const titleText = activeFs ? t('fullscreenExitTitle') : t('fullscreenEnterTitle');
  for (const btn of fullscreenButtons) {
    btn.setAttribute('aria-pressed', String(activeFs));
    btn.title = titleText;
    const labelEl = btn.querySelector('.fs-label');
    if (labelEl) labelEl.textContent = label;
  }
}

async function toggleFullscreen(triggerBtn = null) {
  try {
    if (getFullscreenElement()) {
      if (document.exitFullscreen) await document.exitFullscreen();
      else if (document.webkitExitFullscreen) await document.webkitExitFullscreen();
    } else if (isFullscreenApiSupported()) {
      const target = document.documentElement;
      if (target.requestFullscreen) {
        try {
          await target.requestFullscreen({ navigationUI: 'hide' });
        } catch {
          await target.requestFullscreen();
        }
      } else if (target.webkitRequestFullscreen) {
        await target.webkitRequestFullscreen();
      }
      if (isMobileMode()) tryLockLandscape();
    } else if (isPwaStandalone()) {
      showFullscreenNotice(t('fsStandaloneNotice'));
    } else if (isIOSDevice()) {
      showFullscreenNotice(t('fsIosGuideNotice'), 5200);
    } else {
      showFullscreenNotice(t('fsUnsupportedNotice'));
    }
  } catch {
    if (isIOSDevice()) {
      showFullscreenNotice(t('fsIosRetryNotice'), 5200);
    } else {
      showFullscreenNotice(t('fsFailedNotice'));
    }
  } finally {
    syncFullscreenUI();
    scheduleFitDeferred();
    triggerBtn?.blur?.();
    if (active() && !manualPause && !calibOpen && !auditionOpen) focusGameStage();
  }
}

for (const btn of fullscreenButtons) {
  btn.onclick = () => toggleFullscreen(btn);
}

for (const evt of ['fullscreenchange', 'webkitfullscreenchange']) {
  document.addEventListener(evt, () => {
    syncFullscreenUI();
    scheduleFitDeferred();
  });
}
for (const evt of ['fullscreenerror', 'webkitfullscreenerror']) {
  document.addEventListener(evt, () => {
    syncFullscreenUI();
    showFullscreenNotice(t('fsFailedNotice'));
  });
}
syncFullscreenUI();

function muteLabel() {
  $('mute').textContent = progress.muted ? '🔇' : '🔊';
  $('mute').setAttribute('aria-pressed', String(progress.muted));
}
$('mute').onclick = e => {
  progress.muted = !progress.muted;
  music.mute(progress.muted);
  muteLabel();
  persist();
  e.currentTarget.blur();
  if (active()) focusGameStage();
};
muteLabel();

function syncGuideToggleLabel() {
  $('guide-toggle').textContent = guideEnabled ? t('guideOn') : t('guideOff');
  $('guide-toggle').setAttribute('aria-pressed', String(guideEnabled));
}
$('guide-toggle').onclick = e => {
  music.playUI('click');
  guideEnabled = !guideEnabled;
  syncGuideToggleLabel();
  lastPromptKey = '';
  e.currentTarget.blur();
  if (active()) focusGameStage();
};
syncGuideToggleLabel();

$('pause-btn').onclick = () => setManualPause(!manualPause);
$('pause-resume').onclick = () => {
  music.playUI('start');
  setManualPause(false);
};
$('pause-calib').onclick = () => openCalibModal();
$('pause-retry').onclick = () => {
  manualPause = false;
  $('pause').hidden = true;
  start(state.stage, state.selectedRoute?.id ?? null, { isRetry: true });
};
$('pause-map').onclick = () => {
  manualPause = false;
  $('pause').hidden = true;
  music.stop();
  clearInterval(scheduler);
  openMap(state.stage);
};

// --- Map & Stage Select ---
function openMap(stage = selected) {
  manualPause = false;
  pauseIntent = false;
  pausedAt = null;
  pausedElapsed = null;
  music.stop();
  clearInterval(scheduler);
  state = newState('select', stage);
  selectStage(stage);
  show('select');
  $('stage-list').firstElementChild?.focus({ preventScroll: true });
}

const areaTabs = areas.map((area, i) => {
  const button = document.createElement('button');
  button.textContent = area.name;
  button.style.setProperty('--area-color', area.color);
  button.onclick = () => {
    music.playUI('click');
    selectStage(stages.slice(i * 3, i * 3 + 3).find(s => allowed(s.number)) ?? stages[i * 3]);
  };
  $('area-tabs').append(button);
  return button;
});

const stageButtons = Array.from({ length: 3 }, (_, i) => {
  const button = document.createElement('button');
  const status = document.createElement('span');
  const name = document.createElement('strong');
  button.className = 'stage-choice';
  button.append(status, name);
  button.onclick = () => {
    music.playUI('click');
    selectStage(stages[selected.area * 3 + i]);
  };
  $('stage-list').append(button);
  return { button, status, name };
});

function selectStage(stage) {
  selected = stage;
  state.stage = stage;
  preloadStageArt(stage);
  const area = areas[stage.area];
  const songMeta = getSongMeta(stage.number);
  $('district').textContent = area.name;
  $('select').style.setProperty('--area-color', area.color);
  const clearedCount = Object.values(records).filter(r => r.clear).length;
  const sep = getLang() !== 'ja' ? ' · ' : '　／　';
  $('campaign-count').textContent = (testMode ? `TEST MODE${sep}` : '') + t('stageClearedCount', { cleared: clearedCount });
  $('campaign-fill').style.width = `${Math.round((clearedCount / 12) * 100)}%`;

  areaTabs.forEach((button, i) => {
    button.setAttribute('aria-pressed', String(i === stage.area));
    button.classList.toggle('area-locked', !stages.slice(i * 3, i * 3 + 3).some(s => allowed(s.number)));
  });

  stageButtons.forEach(({ button, status, name }, i) => {
    const item = stages[stage.area * 3 + i];
    const unlocked = allowed(item.number);
    const record = records[item.number];
    const cur = record?.current;
    const leg = record?.legacy;
    button.setAttribute('aria-pressed', String(item === stage));
    button.classList.toggle('locked', !unlocked);
    button.classList.toggle('cleared', !!record?.clear);
    const rankInfo = cur
      ? `${getLang() !== 'ja' ? ' · ' : '　'}RANK ${cur.rank} / ${cur.bestAccuracy ?? 0}%`
      : leg
        ? t('stageLegacyRank', { rank: leg.rank })
        : '';
    status.textContent =
      'STAGE ' + stageNo(item.number) + (getLang() !== 'ja' ? ' · ' : '　') + (record?.clear ? 'CLEAR' : unlocked ? 'OPEN' : 'LOCKED') + rankInfo;
    name.textContent = item.name;
  });

  const chInfo = getLocalizedChapter(stage.area);
  $('stage-chapter-kicker').textContent = stage.number === 12
    ? t('stageChapterFinal')
    : `${chInfo.numeral} — ${chInfo.title}`;
  $('stage-meta').textContent = t('stageMetaLine', {
    num: stageNo(stage.number),
    genre: getGenreLabel(songMeta.genre),
    bpm: songMeta.bpm,
    duration: formatClock(songMeta.durationSec),
    bars: songMeta.totalBars
  });
  $('stage-name').textContent = stage.name;
  $('stage-song-info').textContent = `♪ ${songMeta.title}  [${songMeta.key}]`;
  $('stage-theme').textContent = getStageTheme(stage);
  $('stage-goal').textContent = t('stageGoalPrefix', { objective: getStageObjective(stage) });

  const best = records[stage.number];
  const curBest = best?.current;
  const legBest = best?.legacy;
  if (curBest) {
    const accStr = curBest.bestAccuracy !== null && curBest.bestAccuracy !== undefined
      ? t('stageBestAccPart', { acc: curBest.bestAccuracy })
      : '';
    const legNote = legBest ? t('stageBestLegacyPart', { rank: legBest.rank }) : '';
    $('stage-best').textContent = t('stageBestCurrent', {
      score: scoreText(curBest.score),
      rank: curBest.rank,
      acc: accStr,
      legacy: legNote
    });
  } else if (legBest) {
    $('stage-best').textContent = t('stageBestLegacyOnly', {
      score: scoreText(legBest.score),
      rank: legBest.rank
    });
  } else {
    $('stage-best').textContent = t('stageBestEmpty');
  }

  const routesEl = $('stage-routes');
  if (stage.routeChoices?.length) {
    const clearedRoutes = new Set(best?.routesCleared || []);
    const perRoute = best?.routes || {};
    const summary = stage.routeChoices
      .map(rc => {
        const rt = getRouteText(stage, rc);
        const rr = perRoute[rc.id];
        const tag = rr ? `${rr.rank}(${rr.bestAccuracy ?? 0}%)` : clearedRoutes.has(rc.id) ? '✓' : t('routeUnplayedShort');
        return `${rt.shortName} ${tag}`;
      })
      .join(getLang() !== 'ja' ? ' · ' : '　·　');
    routesEl.textContent = t('stageRoutesPrefix', { summary });
    routesEl.hidden = false;
  } else {
    routesEl.hidden = true;
  }

  $('play-stage').disabled = !allowed(stage.number);
  $('play-stage').innerHTML = allowed(stage.number)
    ? (stage.routeChoices?.length ? t('playStageRouteHtml') : t('playStageHtml'))
    : t('stageLocked');
}

// --- Story Engine: Cinematic Sequence Player, In-Play Toasts & Replay Archive ---
function syncTitleStoryButtons() {
  const endBtn = $('title-ending-btn');
  if (endBtn) {
    endBtn.hidden = !(testMode || records[12]?.clear || progress.story?.seenEnding);
  }
}

const preloadedStoryImages = new Map();
function preloadStoryVisuals(extraUrls = []) {
  const urls = [...PRELOAD_STORY_ASSETS, ...extraUrls];
  for (const url of urls) {
    if (!url || preloadedStoryImages.has(url)) continue;
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    preloadedStoryImages.set(url, img);
  }
}
preloadStoryVisuals();

function setCharacterImage(imgEl, charObj, expression = null) {
  if (!imgEl || !charObj) return;
  const targetSrc = resolveCharacterSprite(charObj, expression);
  imgEl.onerror = () => {
    if (charObj.fallbackSprite && !imgEl.dataset.fallbackApplied) {
      imgEl.dataset.fallbackApplied = '1';
      imgEl.dataset.storySrc = charObj.fallbackSprite;
      imgEl.src = charObj.fallbackSprite;
    }
  };
  if (imgEl.dataset.storySrc !== targetSrc) {
    delete imgEl.dataset.fallbackApplied;
    imgEl.dataset.storySrc = targetSrc;
    imgEl.src = targetSrc;
  }
  imgEl.alt = charObj.name || '';
  imgEl.classList.toggle('is-bustup', Boolean(charObj.bustUp));
  if (charObj.portraitPosition) {
    imgEl.style.objectPosition = charObj.portraitPosition;
  }
}

function renderStoryStep() {
  if (!storySession) return;
  const { steps, index } = storySession;
  const step = steps[index];
  if (!step) {
    finishStorySequence();
    return;
  }

  const overlay = $('story-overlay');
  overlay.scrollTop = 0;
  overlay.scrollLeft = 0;
  const stageEl = $('stage');
  if (stageEl) {
    stageEl.scrollTop = 0;
    stageEl.scrollLeft = 0;
  }
  const accent = step.accent || '#ff4fa8';
  overlay.style.setProperty('--story-accent', accent);
  overlay.classList.remove('mood-vibrant', 'mood-mono', 'mood-spark', 'mood-fade', 'is-card-mode', 'is-still-scene');
  overlay.classList.add(`mood-${step.mood || 'vibrant'}`);

  const isCard = step.kind === 'card' || step.kind === 'mission';
  const isStill = Boolean(step.still);
  overlay.classList.toggle('is-card-mode', isCard);
  overlay.classList.toggle('is-still-scene', isStill);

  const bgEl = $('story-backdrop');
  if (step.backdrop && bgEl.dataset.backdropSrc !== step.backdrop) {
    bgEl.dataset.backdropSrc = step.backdrop;
    bgEl.style.backgroundImage = `url("${step.backdrop}")`;
    if (isStill) {
      bgEl.classList.remove('is-still-enter');
      void bgEl.offsetWidth;
      bgEl.classList.add('is-still-enter');
    } else {
      bgEl.classList.remove('is-still-enter');
    }
  } else if (!isStill) {
    bgEl.classList.remove('is-still-enter');
  }

  $('story-kicker').textContent = step.kicker || '';
  $('story-step-counter').textContent = `${String(index + 1).padStart(2, '0')} / ${String(steps.length).padStart(2, '0')}`;

  // Characters
  const leftWrap = $('story-actor-left');
  const rightWrap = $('story-actor-right');
  const leftChar = step.leftChar ? getLocalizedCharacter(step.leftChar) : null;
  const rightChar = step.rightChar ? getLocalizedCharacter(step.rightChar) : null;

  if (leftChar) {
    leftWrap.hidden = false;
    leftWrap.classList.toggle('is-bustup', Boolean(leftChar.bustUp));
    setCharacterImage($('story-img-left'), leftChar, step.leftExpr || null);
    const isSpeaker = step.speaker === leftChar.id;
    leftWrap.classList.toggle('is-speaking', isSpeaker);
    leftWrap.classList.toggle('is-dim', !isCard && Boolean(step.speaker) && !isSpeaker);
  } else {
    leftWrap.hidden = true;
  }

  if (rightChar) {
    rightWrap.hidden = false;
    rightWrap.classList.toggle('is-bustup', Boolean(rightChar.bustUp));
    setCharacterImage($('story-img-right'), rightChar, step.rightExpr || null);
    const isSpeaker = step.speaker === rightChar.id;
    rightWrap.classList.toggle('is-speaking', isSpeaker);
    rightWrap.classList.toggle('is-dim', !isCard && Boolean(step.speaker) && !isSpeaker);
  } else {
    rightWrap.hidden = true;
  }

  const isLast = index === steps.length - 1;
  const resolvedCta = (isLast && storySession.finalCtaLabel)
    ? storySession.finalCtaLabel
    : step.ctaLabel;
  if (isCard) {
    $('story-card-stage').hidden = false;
    $('story-dialogue-stage').hidden = true;
    $('story-card-kicker').textContent = step.kicker || '';
    $('story-card-title').textContent = step.title || '';
    const subEl = $('story-card-sub');
    subEl.textContent = step.sub || '';
    subEl.hidden = !step.sub;
    $('story-card-body').textContent = step.body || '';
    $('story-card-next').innerHTML = resolvedCta
      ? resolvedCta
      : (isLast ? t('storyContinueHtml') : t('storyNextHtml'));
    $('story-card-next').focus({ preventScroll: true });
  } else {
    $('story-card-stage').hidden = true;
    $('story-dialogue-stage').hidden = false;
    const box = $('story-dialogue-box');
    const sp = step.speaker ? getLocalizedCharacter(step.speaker) : null;
    box.classList.toggle('is-narration', !sp);
    if (sp) {
      $('story-speaker-name').textContent = sp.shortName || sp.name;
      $('story-speaker-role').textContent = sp.role || '';
    }
    $('story-dialogue-text').textContent = step.text || '';
    $('story-next').innerHTML = resolvedCta
      ? resolvedCta
      : (isLast ? t('storyContinueHtml') : t('storyNextHtml'));
    $('story-next').focus({ preventScroll: true });
  }
}

function advanceStoryStep() {
  if (!storySession) return;
  music.playUI('click');
  storySession.index++;
  if (storySession.index >= storySession.steps.length) {
    finishStorySequence();
  } else {
    renderStoryStep();
  }
}

function finishStorySequence() {
  if (!storySession) return;
  const done = storySession.onDone;
  storySession = null;
  storyOpen = false;
  $('story-overlay').hidden = true;
  fit();
  if (done) done();
}

function playStorySequence(steps, onDone = null, options = {}) {
  if (!Array.isArray(steps) || !steps.length) {
    if (onDone) onDone();
    return;
  }
  preloadStoryVisuals(steps.map(st => st.backdrop).filter(Boolean));
  clearInput();
  storyOpen = true;
  storySession = {
    steps,
    index: 0,
    onDone,
    finalCtaLabel: options?.finalCtaLabel || null
  };
  $('pwa-update-banner').hidden = true;
  $('story-overlay').hidden = false;
  renderStoryStep();
  fit();
}

$('story-next').onclick = e => {
  e.stopPropagation();
  advanceStoryStep();
};
$('story-card-next').onclick = e => {
  e.stopPropagation();
  advanceStoryStep();
};
$('story-dialogue-box').onclick = () => advanceStoryStep();
$('story-skip').onclick = e => {
  e.stopPropagation();
  music.playUI('back');
  finishStorySequence();
};

function openStoryArchiveModal() {
  storyArchiveOpen = true;
  const list = $('story-archive-list');
  list.replaceChildren();
  const items = getStoryArchiveCatalog(progress.story, records, testMode);
  for (const item of items) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'story-archive-item' + (item.unlocked ? '' : ' is-locked');
    btn.disabled = !item.unlocked;

    const cat = document.createElement('span');
    cat.className = 'story-archive-cat';
    cat.textContent = item.category === 'MAIN' ? 'MAIN STORY' : item.category === 'CHAPTER' ? 'CHAPTER' : 'SESSION TALK';
    const title = document.createElement('strong');
    title.className = 'story-archive-title';
    title.textContent = item.unlocked ? item.title : t('storyArchiveLocked');
    const sub = document.createElement('span');
    sub.className = 'story-archive-sub';
    sub.textContent = item.sub;
    btn.append(cat, title, sub);

    if (item.unlocked) {
      btn.onclick = () => {
        music.playUI('start');
        closeStoryArchiveModal();
        playStorySequence(
          item.steps,
          () => {
            if (item.isEnding) {
              showEndingCard();
            } else {
              openStoryArchiveModal();
            }
          },
          item.isEnding ? {} : { finalCtaLabel: t('storyBackArchiveHtml') }
        );
      };
    }
    list.append(btn);
  }
  $('story-archive-modal').hidden = false;
  fit();
}

function closeStoryArchiveModal() {
  storyArchiveOpen = false;
  $('story-archive-modal').hidden = true;
  fit();
}

$('open-story-archive').onclick = () => {
  music.playUI('click');
  openStoryArchiveModal();
};
$('story-archive-close').onclick = () => {
  music.playUI('back');
  closeStoryArchiveModal();
};

// In-Play Non-Intrusive Character Voice Toast (tied cleanly to song clock)
function queueInPlayToast(s, speakerId, text, { durationSec = 2.8, priority = false, delaySec = 0, expr = null } = {}) {
  if (!s || s.mode !== 'play' || !text) return;
  const nowSec = s.time || 0;
  if (!priority) {
    if (s.storyToast && s.storyToast.priority && nowSec < s.storyToast.until) return;
    if (s.storyToastQueue.length > 0) return;
    if (nowSec - s.lastGenericToastAt < 9.5) return;
    if (s.stage.number === 1 && nowSec < 25) return; // Don't crowd Stage 01 tutorial cues
    s.lastGenericToastAt = nowSec;
  }
  const item = {
    speakerId,
    expr,
    text,
    showAt: nowSec + delaySec,
    until: nowSec + delaySec + durationSec,
    priority
  };
  if (delaySec > 0) {
    s.storyToastQueue.push(item);
  } else {
    if (priority) s.storyToastQueue = s.storyToastQueue.filter(q => q.priority);
    s.storyToast = item;
  }
}

function syncInPlayStoryToast(s) {
  const el = $('story-toast');
  if (!el) return;
  if (s.mode !== 'play') {
    el.hidden = true;
    return;
  }
  const t = s.time;
  if (s.storyToast && t >= s.storyToast.until) {
    s.storyToast = null;
  }
  if (!s.storyToast && s.storyToastQueue.length) {
    const nextIdx = s.storyToastQueue.findIndex(q => t >= q.showAt);
    if (nextIdx >= 0) {
      s.storyToast = s.storyToastQueue.splice(nextIdx, 1)[0];
    }
  }
  if (!s.storyToast) {
    el.hidden = true;
    return;
  }
  const key = `${getLang()}|${s.storyToast.speakerId || 'nar'}|${s.storyToast.expr || ''}|${s.storyToast.text}`;
  if (el.dataset.toastKey !== key) {
    el.dataset.toastKey = key;
    const sp = s.storyToast.speakerId ? getLocalizedCharacter(s.storyToast.speakerId) : null;
    const accent = sp?.accent || '#48f3ff';
    el.style.setProperty('--toast-accent', accent);
    const av = $('story-toast-avatar');
    if (sp) {
      av.hidden = false;
      setCharacterImage($('story-toast-img'), sp, s.storyToast.expr || null);
      $('story-toast-name').textContent = sp.shortName || sp.name;
    } else {
      av.hidden = true;
      $('story-toast-name').textContent = 'SESSION';
    }
    $('story-toast-text').textContent = s.storyToast.text;
  }
  el.hidden = false;
}

$('start').onclick = async () => {
  await music.ensureUIReady(progress.muted);
  music.playUI('start');
  const targetStage = stages.find(s => allowed(s.number) && !records[s.number]?.clear) ?? selected;
  if (!testMode && !progress.story.seenPrologue) {
    progress.story.seenPrologue = true;
    persist();
    playStorySequence(getLocalizedPrologueSteps(), () => openMap(targetStage));
    return;
  }
  openMap(targetStage);
};
$('title-prologue-btn').onclick = async () => {
  await music.ensureUIReady(progress.muted);
  music.playUI('start');
  if (!testMode && !progress.story.seenPrologue) {
    progress.story.seenPrologue = true;
    persist();
  }
  playStorySequence(
    getLocalizedPrologueSteps(),
    () => {
      state = newState('title', stages[0]);
      show('title');
      $('start').focus({ preventScroll: true });
    },
    { finalCtaLabel: t('storyBackTitleHtml') }
  );
};
$('title-ending-btn').onclick = async () => {
  await music.ensureUIReady(progress.muted);
  music.playUI('start');
  ending();
};
$('back-title').onclick = () => {
  music.playUI('back');
  state = newState('title', stages[0]);
  show('title');
  $('start').focus({ preventScroll: true });
};
$('play-stage').onclick = () => start(selected);
$('retry').onclick = () => start(state.stage, state.selectedRoute?.id ?? null, { isRetry: true });
$('result-map').onclick = () => {
  music.playUI('back');
  openMap(state.stage);
};
$('ending-map').onclick = () => {
  music.playUI('back');
  openMap(state.stage);
};
$('ending-title').onclick = () => {
  music.playUI('back');
  state = newState('title', stages[0]);
  show('title');
  $('start').focus({ preventScroll: true });
};
$('ending-replay-btn').onclick = () => {
  music.playUI('start');
  playStorySequence(getLocalizedEpilogueSteps(), () => showEndingCard());
};

// --- Player-Driven Route Selection System (Branching Stages, Zero Timer Drain) ---
function renderRouteCards(stage, focusIdx) {
  const container = $('route-cards');
  container.replaceChildren();
  const rec = records[stage.number];
  const clearedSet = new Set(rec?.routesCleared || []);
  const perRoute = rec?.routes || {};

  stage.routeChoices.forEach((rc, idx) => {
    const rt = getRouteText(stage, rc);
    const chart = buildSongChart(stage, rc.id);
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'route-card';
    card.setAttribute('role', 'radio');
    card.setAttribute('aria-checked', String(idx === focusIdx));
    card.style.setProperty('--rc-accent', rc.accent || '#ff4fa8');

    const head = document.createElement('div');
    head.className = 'rc-head';
    const title = document.createElement('span');
    title.className = 'rc-title';
    title.textContent = rt.name;
    const status = document.createElement('span');
    const rr = perRoute[rc.id];
    const done = clearedSet.has(rc.id);
    status.className = 'rc-status' + (done ? '' : ' is-new');
    status.textContent = rr ? `✓ ${rr.rank} / ${rr.bestAccuracy ?? 0}%` : done ? '✓ CLEAR' : t('routeStatusUnplayed');
    head.append(title, status);

    const place = document.createElement('div');
    place.className = 'rc-place';
    const sep = getLang() !== 'ja' ? ' · ' : '　／　';
    place.textContent = `${rt.place}${sep}${chart.metrics.totalNotes} NOTES`;

    const rows = document.createElement('div');
    rows.className = 'rc-rows';
    const infoRows = [
      [t('routeMetaTargets'), rt.targetsLabel],
      [t('routeMetaParts'), rc.parts.join(' · ')],
      [t('routeMetaRhythm'), rt.rhythmStyle]
    ];
    for (const [k, v] of infoRows) {
      const row = document.createElement('div');
      row.className = 'rc-row';
      const strong = document.createElement('strong');
      strong.textContent = k;
      row.append(strong, document.createTextNode(v));
      rows.append(row);
    }

    const unlock = document.createElement('div');
    unlock.className = 'rc-unlock';
    unlock.textContent = '▸ ' + rt.unlockLabel;

    card.append(head, place, rows, unlock);
    card.onclick = () => {
      if (routeFocusIndex !== idx) {
        routeFocusIndex = idx;
        music.playUI('click');
        syncRouteCardSelection(stage);
      } else {
        music.playUI('start');
        launchStagePlay(stage, rc);
      }
    };
    card.ondblclick = () => {
      routeFocusIndex = idx;
      music.playUI('start');
      launchStagePlay(stage, rc);
    };
    container.append(card);
  });
  syncRouteCardSelection(stage);
}

function syncRouteCardSelection(stage = state.stage) {
  const cards = [...$('route-cards').querySelectorAll('.route-card')];
  cards.forEach((el, idx) => el.setAttribute('aria-checked', String(idx === routeFocusIndex)));
  const chosen = stage?.routeChoices?.[routeFocusIndex] || stage?.routeChoices?.[0];
  if (chosen) {
    const rt = getRouteText(stage, chosen);
    $('route-confirm').innerHTML = t('routeConfirmNamedHtml', { name: rt.name });
  }
}

function openRouteSelect(stage, defaultRouteId = null) {
  manualPause = false;
  pauseIntent = false;
  pausedAt = null;
  pausedElapsed = null;
  music.stop();
  clearInterval(scheduler);
  clearInput();
  selected = stage;
  preloadStageArt(stage);
  state = newState('route-select', stage);

  const clearedSet = new Set(records[stage.number]?.routesCleared || []);
  let initialIdx = 0;
  if (defaultRouteId) {
    const found = stage.routeChoices.findIndex(r => r.id === defaultRouteId);
    if (found >= 0) initialIdx = found;
  } else {
    const unplayedIdx = stage.routeChoices.findIndex(r => !clearedSet.has(r.id));
    if (unplayedIdx >= 0) initialIdx = unplayedIdx;
  }
  routeFocusIndex = initialIdx;

  const songMeta = getSongMeta(stage.number);
  const sep = getLang() !== 'ja' ? ' · ' : ' ／ ';
  $('route-stage-meta').textContent = `STAGE ${stageNo(stage.number)}${sep}${stage.name}${sep}♪ ${songMeta.title} (${formatClock(songMeta.durationSec)})`;
  renderRouteCards(stage, routeFocusIndex);
  $('route-confirm').onclick = () => {
    const chosen = stage.routeChoices[routeFocusIndex] || stage.routeChoices[0];
    music.playUI('start');
    launchStagePlay(stage, chosen);
  };
  show('route-select');
  $('route-heading').focus({ preventScroll: true });
}

// --- Start Stage (Ver.4.0 Fixed Song Timeline + Pre-Stage Story Hook) ---
async function start(stage, presetRouteId = null, { isRetry = false } = {}) {
  if (starting || !allowed(stage.number)) return;
  if (stage.routeChoices?.length && !presetRouteId) {
    await music.ensureUIReady(progress.muted);
    openRouteSelect(stage);
    return;
  }
  const chosenRoute = presetRouteId && stage.routeChoices?.length
    ? stage.routeChoices.find(r => r.id === presetRouteId) || stage.routeChoices[0]
    : null;
  await launchStagePlay(stage, chosenRoute, { isRetry });
}

async function launchStagePlay(stage, chosenRoute = null, { isRetry = false } = {}) {
  if (starting || !allowed(stage.number)) return;
  const preSteps = (!testMode && !isRetry)
    ? buildPreStageStorySteps(stage, getSongMeta(stage.number), progress.story)
    : [];

  if (preSteps.length > 0) {
    if (stage.number === 12) progress.story.seenFinalChapter = true;
    else progress.story.seenChapters[stage.area] = true;
    progress.story.seenStageIntros[stage.number] = true;
    persist();
    playStorySequence(preSteps, () => beginStagePlayNow(stage, chosenRoute, { isRetry, justSawIntro: true }));
    return;
  }

  await beginStagePlayNow(stage, chosenRoute, { isRetry, justSawIntro: false });
}

async function beginStagePlayNow(stage, chosenRoute = null, { isRetry = false, justSawIntro = false } = {}) {
  if (starting || !allowed(stage.number)) return;
  starting = true;
  manualPause = false;
  pauseIntent = false;
  pausedAt = null;
  pausedElapsed = null;
  closeAuditionModal();
  music.clearRoleSoloMute();
  music.setMix(settings);

  try {
    await music.start(progress.muted);
  } catch {
    music.stop();
  } finally {
    starting = false;
  }

  clearInterval(scheduler);
  clearInput();
  selected = stage;
  preloadStageArt(stage);

  const songChart = buildSongChart(stage, chosenRoute?.id || null);
  music.syncTempo(songChart.bpm, songChart.genre);

  state = newState('play', stage);
  state.selectedRoute = chosenRoute;
  state.songChart = songChart;
  state.songBeatSec = 60 / songChart.bpm;
  state.visualOffsetSec = settings.visualOffsetMs / 1000;
  state.notes = songChart.notes.map(n => ({ ...n, hit: false, missed: false, deltaMs: null }));
  state.noteByEventId = new Map(state.notes.map(n => [n.eventId, n]));
  state.eventById = new Map(songChart.events.map(ev => [ev.id, ev]));
  state.usedAutoPlay = testMode && devPlayMode === 'auto';

  // Position heroine cleanly beside the very first target of the song
  const firstObj = songChart.phases[0]?.obj || stage.objects[0];
  if (firstObj) {
    state.lane = firstObj.lane === 2 ? 0 : firstObj.lane;
    state.py = laneY[state.lane];
    state.x = standXForObject(stage, firstObj, null);
    state.activeTarget = firstObj;
    const dir = Math.sign(firstObj.x - state.x);
    if (dir !== 0) state.facing = dir;
  }

  state.start = clock() + 0.18;
  lastUI = '';
  lastPromptKey = '';

  // Non-blocking Rizu intro toast on retry or cleared-stage replay (zero interruption!)
  if (isRetry) {
    queueInPlayToast(state, 'rizu', getLocalizedRizuLine('retry'), { durationSec: 3.0, priority: true, delaySec: 0.35, expr: 'serious' });
  } else if (!justSawIntro && records[stage.number]?.clear) {
    queueInPlayToast(state, 'rizu', getLocalizedRizuLine('replay'), { durationSec: 3.4, priority: true, delaySec: 0.35, expr: 'normal' });
  }

  $('hud-stage').textContent = chosenRoute
    ? `STAGE ${stageNo(stage.number)} - ${stage.name} (${getRouteText(stage, chosenRoute).shortName})`
    : `STAGE ${stageNo(stage.number)} - ${stage.name}`;
  $('hud-song-title').textContent = `♪ ${songChart.title}`;
  $('hud-section').textContent = 'INTRO';

  show('play');
  focusGameStage();
  schedule();
  scheduler = setInterval(schedule, 20);
}

// --- Spatial Logic (100% Preserved Ver.3.1 Anti-Overlap Coordinates) ---
const accessible = (o, s) => o.gate === undefined || s.opened.has(o.gate);

export function standXForObject(stage, obj, gate = null) {
  const minX = (gate?.from ?? 38) + 14;
  const maxX = (gate?.to ?? stage.length - 38) - 14;
  const bounds = propVisualBounds(obj);
  const needsOffset = bounds.w >= 76 || bounds.h >= 120 || ['SYNTH', 'VOICE', 'HARM', 'DRUM', 'MELODY', 'BASS'].includes(obj.role);
  if (!needsOffset) return Math.max(minX, Math.min(maxX, obj.x));

  const maxAllowed = Math.max(44, (stage.range ?? 78) - 10);
  const off = Math.min(maxAllowed, Math.max(50, Math.round(bounds.w * 0.46 + 18)));
  const leftCand = obj.x - off;
  const rightCand = obj.x + off;

  const sameLaneOthers = stage.objects.filter(o => o.id !== obj.id && o.lane === obj.lane);
  const clearance = x => sameLaneOthers.reduce((m, o) => Math.min(m, Math.abs(o.x - x)), Infinity);

  const leftOk = leftCand >= minX;
  const rightOk = rightCand <= maxX;
  if (leftOk && rightOk) {
    return clearance(leftCand) >= clearance(rightCand) ? leftCand : rightCand;
  }
  if (leftOk) return leftCand;
  if (rightOk) return rightCand;
  return Math.max(minX, Math.min(maxX, obj.x));
}

function launchDash(s, toX, onArrive = null) {
  const minX = s.gate?.from ?? 30;
  const maxX = s.gate?.to ?? s.stage.length - 30;
  const targetX = Math.max(minX, Math.min(maxX, toX));
  const dist = Math.abs(targetX - s.x);
  if (dist < 6) {
    s.x = targetX;
    s.dash = null;
    if (onArrive) onArrive();
    return;
  }
  const dir = Math.sign(targetX - s.x);
  setFacing(s, dir);
  const startSec = s.time;
  const dur = Math.min(0.45, Math.max(0.16, 0.14 + dist * 0.00032));

  const ghostSteps = dist > 140 ? 4 : 2;
  for (let i = 0; i < ghostSteps; i++) {
    const frac = i / (ghostSteps + 0.5);
    s.dashGhosts.push({
      x: s.x + (targetX - s.x) * frac,
      py: s.py,
      facing: dir,
      born: s.time + i * 0.025,
      dur: 0.22
    });
  }
  if (s.dashGhosts.length > 12) s.dashGhosts.splice(0, s.dashGhosts.length - 12);

  s.dash = { fromX: s.x, toX: targetX, start: startSec, dur, onArrive };
  music.playDash(dir);
}

function startAutoDashTo(s, obj) {
  if (!obj) return;
  const faceObj = () => {
    const dir = Math.sign(obj.x - s.x);
    if (dir !== 0) setFacing(s, dir);
  };

  if (s.lane === 2 && obj.gate !== s.gate?.id) {
    const exitLane = s.gate?.entry ?? 0;
    s.lane = exitLane;
    s.gate = null;
    s.laneHop = 1;
    music.playLaneMove(false);
  }

  if (obj.gate && s.gate?.id !== obj.gate) {
    const gate = s.stage.links.find(l => l.id === obj.gate);
    if (gate && s.opened.has(gate.id)) {
      const doorX = (gate.from + gate.to) / 2;
      if (s.lane !== gate.entry) {
        s.lane = gate.entry;
        s.laneHop = 1;
      }
      launchDash(s, doorX, () => {
        s.gate = gate;
        s.lane = 2;
        s.laneHop = 1;
        music.playLaneMove(true);
        const standX = standXForObject(s.stage, obj, gate);
        if (Math.abs(standX - s.x) > 10) launchDash(s, standX, faceObj);
        else faceObj();
      });
      return;
    }
  }

  if (obj.lane !== 2 && s.lane !== obj.lane) {
    s.lane = obj.lane;
    s.gate = null;
    s.laneHop = 1;
    music.playLaneMove(false);
  }
  const activeGate = obj.lane === 2 ? s.gate : null;
  const standX = standXForObject(s.stage, obj, activeGate);
  launchDash(s, standX, faceObj);
}

// Resolve a phase's actual accessible object (NEVER enters a locked gate; seamlessly uses altObj!)
function resolvePhaseObject(s, phase) {
  if (!phase) return null;
  if (s.phaseResolvedObj[phase.id]) return s.phaseResolvedObj[phase.id];
  const primary = phase.obj || (phase.toObjId ? s.stage.byId[phase.toObjId] : null);
  const alt = phase.altObj || (phase.altObjId ? s.stage.byId[phase.altObjId] : null);

  let chosen = primary;
  const lockedByPhase = phase.gateRequired && !s.opened.has(phase.gateRequired);
  const lockedByObj = primary && !accessible(primary, s);
  if ((lockedByPhase || lockedByObj) && alt && accessible(alt, s)) {
    chosen = alt;
  } else if (lockedByObj) {
    chosen = s.stage.objects.find(o => accessible(o, s) && !s.restored.has(o.id)) || s.stage.objects.find(o => accessible(o, s)) || primary;
  }
  if (chosen) s.phaseResolvedObj[phase.id] = chosen;
  return chosen;
}

// --- Deterministic Auto-Play Processor (Decoupled from Timer-Throttle Audio Drops) ---
function processAutoPlayNotes(s, now, lookaheadSec = LOOKAHEAD_SEC) {
  if (!testMode || devPlayMode !== 'auto') return;
  if (!s || s.mode !== 'play' || pausedAt !== null || !s.songChart || s.songEnded) return;

  for (const note of s.notes) {
    if (note.hit || note.missed) continue;
    const when = s.start + note.time;
    if (when > now + lookaheadSec) break;
    const ev = s.eventById.get(note.eventId);
    if (!ev) continue;
    s.usedAutoPlay = true;
    const playAudio = when >= now - 0.14;
    autoHitNote(s, ev, Math.max(now, when), playAudio);
  }
}

// --- Ver.4.0 Unified Event Lookahead Sequencer (Zero Double-Triggering!) ---
function schedule() {
  if (state.mode !== 'play' || pausedAt !== null || !state.songChart) return;
  const now = clock();
  const s = state;
  const chart = s.songChart;
  const events = chart.events;

  // Optional Test Mode Metronome locked strictly to the exact song clock
  if (testMode && devMetroOn) {
    const beatSec = s.songBeatSec;
    while (s.nextMetroBeat * beatSec <= chart.durationSec && s.start + s.nextMetroBeat * beatSec <= now + LOOKAHEAD_SEC) {
      const b = s.nextMetroBeat++;
      const when = s.start + b * beatSec;
      if (when >= now - 0.05) {
        music.playMetronomeTick(Math.max(now, when), b % 4 === 0);
      }
    }
  }

  // Process Auto-Play notes deterministically first so timer jitter never skips player notes
  processAutoPlayNotes(s, now, LOOKAHEAD_SEC);

  while (s.nextEventIdx < events.length) {
    const ev = events[s.nextEventIdx];
    const when = s.start + ev.timeSec;
    if (when > now + LOOKAHEAD_SEC) break;
    s.nextEventIdx++;

    if (s.triggeredEvents.has(ev.id)) continue;
    if (when < now - 0.09) continue;

    if (ev.owner === 'foundation') {
      s.triggeredEvents.add(ev.id);
      music.playEvent(ev, Math.max(now, when), 'bgm', 1.0, chart.genre);
    } else if (ev.owner === 'part') {
      const hasPart = !!s.parts[ev.role];
      if (hasPart) {
        s.triggeredEvents.add(ev.id);
        music.playEvent(ev, Math.max(now, when), 'bgm', 1.0, chart.genre);
      }
    }
    // Player events in manual / backing / mute-player modes are NEVER auto-played here;
    // hitLane() triggers live player hits, and processAutoPlayNotes() handles auto-play.
  }
}

function autoHitNote(s, ev, when, playAudio = true) {
  const note = s.noteByEventId.get(ev.id);
  if (!note || note.hit || note.missed) return;
  if (s.triggeredEvents.has(ev.id)) return;
  s.triggeredEvents.add(ev.id);

  note.hit = true;
  note.deltaMs = 0;
  s.lastDeltaMs = 0;
  s.timingDeltas.push(0);
  s.counts.PERFECT++;
  if (note.isFinalJam) s.finalJamCounts.PERFECT++;
  s.streak++;
  if (s.streak > s.maxCombo) s.maxCombo = s.streak;

  const phase = s.songChart.phases.find(p => p.id === note.phaseId);
  const resolvedObj = resolvePhaseObject(s, phase) || note.obj;

  if (note.phaseId) {
    const ps = s.phaseStats[note.phaseId] || (s.phaseStats[note.phaseId] = { hits: 0, total: phase?.noteIds?.length || 1 });
    ps.hits++;
    if (resolvedObj && !s.restored.has(resolvedObj.id)) {
      s.objProgress[resolvedObj.id] = Math.min(0.95, ps.hits / Math.max(1, ps.total));
    }
  }

  const feverMult = s.streak >= 5 ? 1.5 : 1;
  s.score += Math.round((150 + Math.min(10, s.streak - 1) * 15) * feverMult);

  if (playAudio) {
    music.playEvent(ev, when, 'player', 1.06, s.songChart.genre);
  }
  flashOrbPress(note.lane);
  const { hitX } = getTaikoMetrics(s.isPortrait);
  s.feedback = {
    text: 'PERFECT',
    until: s.time + 0.44,
    timing: null,
    detail: 'AUTO',
    x: hitX
  };
  spawnHitFX(s, resolvedObj, 'PERFECT', false, note.lane);
}

// --- Fixed Song Timeline Phase Evaluation & Restoration ---
function checkAndOpenLinks(s, nowSec) {
  const { stage } = s;
  const newlyOpened = [];
  for (const link of stage.links) {
    if (s.opened.has(link.id)) continue;
    const allPairRestored = link.pair.every(id => s.restored.has(id));
    if (allPairRestored) {
      s.opened.add(link.id);
      s.live.add(link.id);
      newlyOpened.push(link);
      if (!s.scoredLinks.has(link.id)) {
        s.scoredLinks.add(link.id);
        s.score += 400;
      }
      if (stage.number === 1 && s.tutorialStage < 3) s.tutorialStage = 3;
      spawnLinkFX(s, link);
      music.playLinkOpen(music.currentRoot, music.currentChord);
    }
  }
  if (newlyOpened.length) {
    const names = newlyOpened.map(l => getLinkName(stage, l)).join(getLang() === 'ko-KR' ? ' · ' : getLang() === 'zh-TW' ? ' 與 ' : getLang() === 'pt-BR' ? ' e ' : getLang() === 'es' ? ' y ' : getLang() === 'en' ? ' & ' : '・');
    s.linkCue = {
      text: t('linkOpenedNotice', { names }),
      until: nowSec + 2.8
    };
    if (stage.number === 1 && !s.storyFlagsRun.s01Link) {
      s.storyFlagsRun.s01Link = true;
      const cue = getLocalizedInPlayCue('s01FirstLink');
      queueInPlayToast(s, cue.speaker, cue.text, { durationSec: 3.4, priority: true, expr: cue.expr });
    } else if (stage.number === 12 && !s.storyFlagsRun.s12FinalOpen && newlyOpened.some(l => l.id === 'final')) {
      s.storyFlagsRun.s12FinalOpen = true;
      const cue = getLocalizedInPlayCue('s12FinalOpen');
      queueInPlayToast(s, cue.speaker, cue.text, { durationSec: 3.4, priority: true });
    }
  }
  refreshHints(s);
}

function finalizePlayPhase(s, phase) {
  if (s.finalizedPhases.has(phase.id)) return;
  s.finalizedPhases.add(phase.id);

  const resolvedObj = resolvePhaseObject(s, phase);
  if (!resolvedObj) return;

  const total = phase.noteIds?.length || 0;
  const ps = s.phaseStats[phase.id] || { hits: 0, total };
  const hitRate = total > 0 ? ps.hits / total : 1;
  const threshold = phase.threshold ?? 0.5;
  const objLabel = getObjectLabel(s.stage, resolvedObj);

  if (hitRate >= threshold) {
    const firstRestore = !s.restored.has(resolvedObj.id);
    s.restored.add(resolvedObj.id);
    s.parts[resolvedObj.role] = resolvedObj;
    s.objProgress[resolvedObj.id] = 1;

    if (firstRestore && !s.scoredRestores.has(resolvedObj.id)) {
      s.scoredRestores.add(resolvedObj.id);
      s.score += 300 + (hitRate >= 0.9 ? 120 : 0);
      if (s.stage.number === 1 && s.tutorialStage < 2) s.tutorialStage = 2;
    }

    spawnHitFX(s, resolvedObj, 'PERFECT', firstRestore, 2);
    music.playRestoreFlourish(music.currentRoot, music.currentChord);

    const { hitX } = getTaikoMetrics(s.isPortrait);
    s.feedback = {
      text: 'PERFECT',
      until: s.time + 0.68,
      timing: null,
      detail: t('objectRestoredDetail', { label: objLabel }),
      x: hitX
    };

    // Event-driven story reactions strictly synced to actual restoration state
    if (s.stage.number === 1 && firstRestore && !s.storyFlagsRun.s01Restore) {
      s.storyFlagsRun.s01Restore = true;
      const cue = getLocalizedInPlayCue('s01FirstRestore');
      queueInPlayToast(s, cue.speaker, cue.text, { durationSec: 3.4, priority: true, expr: cue.expr });
    } else if (s.stage.number === 12 && resolvedObj.id === 'h' && !s.storyFlagsRun.s12NovaJoin) {
      s.storyFlagsRun.s12NovaJoin = true;
      const cue1 = getLocalizedInPlayCue('s12NovaJoin1');
      const cue2 = getLocalizedInPlayCue('s12NovaJoin2');
      queueInPlayToast(s, cue1.speaker, cue1.text, { durationSec: 2.3, priority: true });
      queueInPlayToast(s, cue2.speaker, cue2.text, { durationSec: 2.3, priority: true, delaySec: 2.4, expr: cue2.expr });
    } else if (firstRestore) {
      queueInPlayToast(s, 'rizu', getLocalizedRizuLine('restore', s.restored.size), { durationSec: 2.4, expr: 'happy' });
    }

    checkAndOpenLinks(s, s.time);
  } else {
    // Phrase hit rate below threshold -> keep partial color, report clearly without stopping the song!
    const pct = Math.round(hitRate * 100);
    const reqPct = Math.round(threshold * 100);
    s.linkCue = {
      text: t('objectMissedNotice', { label: objLabel, pct, reqPct }),
      until: s.time + 2.6
    };
  }
}

function updateSongTimeline(s) {
  const chart = s.songChart;
  if (!chart || s.songEnded) return;

  // 1. Update active musical section (INTRO / GROOVE / CHORUS / BREAKDOWN / FINAL JAM / OUTRO)
  const sec = chart.sections.find(sc => s.time >= sc.startSec && s.time < sc.endSec) || chart.sections[chart.sections.length - 1];
  s.activeSection = sec;

  // 2. Finalize any PLAY phases whose endSec has passed (phrase-completion restoration!)
  //    In Auto-Play, flush due notes strictly up to each phase's endSec BEFORE finalizing that phase
  //    so gates and MUSIC LINKs always open in exact chronological order even after a frame stall.
  for (const ph of chart.phases) {
    if (ph.kind === 'PLAY' && s.time >= ph.endSec && !s.finalizedPhases.has(ph.id)) {
      if (testMode && devPlayMode === 'auto') {
        processAutoPlayNotes(s, s.start + ph.endSec, 0);
      }
      finalizePlayPhase(s, ph);
    }
  }

  // Flush any remaining Auto-Play notes due up to current song time before MISS checks
  if (testMode && devPlayMode === 'auto') {
    processAutoPlayNotes(s, s.start + s.time, 0.02);
  }

  // 3. Enter current phase cleanly
  const phase = chart.phases.find(ph => s.time >= ph.startSec && s.time < ph.endSec) || chart.phases[chart.phases.length - 1];
  s.activePhase = phase;
  s.songPhaseKind = phase?.kind || 'OUTRO';
  s.playPhase = phase?.kind || 'OUTRO';

  if (phase && !s.enteredPhases.has(phase.id)) {
    s.enteredPhases.add(phase.id);
    const resolvedObj = resolvePhaseObject(s, phase);
    if (phase.kind === 'MOVE') {
      if (resolvedObj) {
        s.activeTarget = resolvedObj;
        startAutoDashTo(s, resolvedObj);
      }
    } else if (phase.kind === 'PLAY' || phase.kind === 'FINAL_JAM') {
      if (resolvedObj) {
        s.activeTarget = resolvedObj;
        const dist = Math.abs(standXForObject(s.stage, resolvedObj, resolvedObj.lane === 2 ? s.gate : null) - s.x);
        if (dist > 24 || resolvedObj.lane !== s.lane) {
          startAutoDashTo(s, resolvedObj);
        }
      }
      if (phase.kind === 'FINAL_JAM') {
        const s12United = s.stage.number === 12 && s.opened.has('final') && s.restored.has('h');
        s.linkCue = {
          text: s12United
            ? '✦ FINAL JAM — UNITY ANTHEM ✦'
            : s.stage.number === 12
              ? t('finalJamBanner12')
              : t('finalJamBannerDefault'),
          until: s.time + 3.0
        };
        if (s12United) {
          const cue = getLocalizedInPlayCue('s12FinalJam');
          queueInPlayToast(s, cue.speaker, cue.text, { durationSec: 3.0, priority: true, expr: cue.expr });
        }
      }
    } else if (phase.kind === 'OUTRO') {
      s.linkCue = {
        text: t('outroBanner'),
        until: s.time + 2.4
      };
    }
  }

  // 4. Mark any unhit notes past +goodWin as MISS (using exact judgeTime!)
  const judgeTime = s.time - (settings.judgeOffsetMs / 1000) - music.getOutputLatency();
  const goodWin = Math.max(0.165, Math.min(0.215, s.songBeatSec * 0.40));
  const { hitX } = getTaikoMetrics(s.isPortrait);
  for (const n of s.notes) {
    if (n.hit || n.missed) continue;
    if (judgeTime - n.time > goodWin) {
      n.missed = true;
      s.counts.MISS++;
      if (n.isFinalJam) s.finalJamCounts.MISS++;
      s.streak = 0;
      s.feedback = { text: 'MISS', until: s.time + 0.42, timing: null, detail: '', x: hitX };
      if (!testMode || devPlayMode === 'manual') {
        music.playMissTick();
      }
    }
  }

  // 5. End song cleanly at exact durationSec (never early-cutoff, never endless loop!)
  if (s.time >= chart.durationSec) {
    s.songEnded = true;
    // Evaluate clear condition strictly from stage.goals (independent of rhythm rank!)
    s.clear = s.stage.goals.some(goal =>
      goal.hits.every(id => s.restored.has(id)) &&
      goal.opened.every(id => s.opened.has(id)) &&
      Object.keys(s.parts).length >= goal.minRoles &&
      s.restored.size >= goal.minRestored
    );
    if (s.clear && !s.clearBonusAwarded) {
      s.clearBonusAwarded = true;
      s.score += 500;
    }
    result();
  }
}

function refreshHints(s) {
  s.hints = s.stage.links.flatMap(link => {
    if (s.opened.has(link.id)) return [];
    const objs = link.pair.map(id => s.stage.byId[id]);
    const from = objs.find(o => s.restored.has(o.id));
    if (!from) return [];
    return objs.filter(o => !s.restored.has(o.id) && accessible(o, s)).map(to => ({ from, to, link }));
  });
}

// --- Live Instant Player Instrument Hit Handler ---
function hitLane(lane) {
  const s = state;
  if (s.mode !== 'play' || pausedAt !== null || !s.songChart) return;
  if (testMode && devPlayMode === 'auto') {
    flashOrbPress(lane);
    return;
  }

  const now = clock();
  const rawElapsed = now - s.start;
  const judgeTime = rawElapsed - (settings.judgeOffsetMs / 1000) - music.getOutputLatency();
  const perfectWin = Math.max(0.085, Math.min(0.115, s.songBeatSec * 0.22));
  const goodWin = Math.max(0.165, Math.min(0.215, s.songBeatSec * 0.40));
  const nearMissWin = goodWin * 1.45;
  const { hitX } = getTaikoMetrics(s.isPortrait);

  let best = null;
  let bestAbs = Infinity;
  let bestSigned = 0;
  for (const n of s.notes) {
    if (n.hit || n.missed) continue;
    if (n.lane !== lane) continue;
    const signed = judgeTime - n.time; // negative = EARLY, positive = LATE
    const absDt = Math.abs(signed);
    if (absDt <= nearMissWin && absDt < bestAbs) {
      bestAbs = absDt;
      bestSigned = signed;
      best = n;
    }
  }

  if (!best) {
    flashOrbPress(lane);
    return;
  }

  flashOrbPress(best.lane);
  const deltaMs = Math.round(bestSigned * 1000);
  best.deltaMs = deltaMs;
  s.lastDeltaMs = deltaMs;

  if (bestAbs > goodWin) {
    best.missed = true;
    s.counts.MISS++;
    if (best.isFinalJam) s.finalJamCounts.MISS++;
    s.streak = 0;
    s.feedback = {
      text: 'MISS',
      until: Math.max(rawElapsed, 0) + 0.44,
      timing: bestSigned < 0 ? 'EARLY' : 'LATE',
      detail: '',
      x: hitX
    };
    music.playMissTick();
    return;
  }

  best.hit = true;
  s.timingDeltas.push(deltaMs);
  const hitResult = bestAbs <= perfectWin ? 'PERFECT' : 'GOOD';
  s.counts[hitResult]++;
  if (best.isFinalJam) s.finalJamCounts[hitResult]++;
  s.streak++;
  if (s.streak > s.maxCombo) s.maxCombo = s.streak;
  if (s.stage.number === 1 && s.tutorialStage < 1) s.tutorialStage = 1;

  // Play the EXACT instrument event from songs.js on playerBus (NO generic chime!)
  const mutePlayer = testMode && (devPlayMode === 'backing' || devPlayMode === 'mute-player');
  if (!s.triggeredEvents.has(best.eventId)) {
    s.triggeredEvents.add(best.eventId);
    if (!mutePlayer) {
      const velScale = hitResult === 'PERFECT' ? 1.08 : 0.90;
      music.playEvent(best.ev, now + 0.002, 'player', velScale, s.songChart.genre);
    }
  }

  const phase = s.songChart.phases.find(p => p.id === best.phaseId);
  const resolvedObj = resolvePhaseObject(s, phase) || best.obj;
  if (best.phaseId) {
    const ps = s.phaseStats[best.phaseId] || (s.phaseStats[best.phaseId] = { hits: 0, total: phase?.noteIds?.length || 1 });
    ps.hits++;
    if (resolvedObj && !s.restored.has(resolvedObj.id)) {
      s.objProgress[resolvedObj.id] = Math.min(0.95, ps.hits / Math.max(1, ps.total));
    }
  }

  const feverMult = s.streak >= 5 ? 1.5 : 1;
  const basePts = hitResult === 'PERFECT' ? 150 : 90;
  const comboPts = Math.min(10, s.streak - 1) * 15;
  s.score += Math.round((basePts + comboPts) * feverMult);

  const timingLabel = hitResult === 'GOOD' ? (bestSigned < 0 ? 'EARLY' : 'LATE') : null;
  s.feedback = {
    text: hitResult,
    until: Math.max(rawElapsed, 0) + 0.48,
    timing: timingLabel,
    detail: best.isFinalJam ? 'FINAL JAM!' : '',
    x: hitX
  };

  spawnHitFX(s, resolvedObj, hitResult, false, best.lane);

  // Throttled short Rizu reactions on streak milestones (never replaces judgments or crowds screen)
  if (s.streak === 12 || s.streak === 28 || s.streak === 52) {
    queueInPlayToast(s, 'rizu', getLocalizedRizuLine('streak', (s.streak / 4) | 0), { durationSec: 2.2, expr: 'happy' });
  } else if (hitResult === 'PERFECT' && s.streak > 0 && s.streak % 20 === 0) {
    queueInPlayToast(s, 'rizu', getLocalizedRizuLine('hit', (s.streak / 20) | 0), { durationSec: 2.0, expr: 'happy' });
  }
}

// --- Keyboard & Multi-Touch Input (Strictly ← ↓ SPACE ↑ →) ---
let playSpaceHeld = false;
let resultPointerButton = null;
const results = $('results');
results.addEventListener('pointerdown', e => { resultPointerButton = e.target.closest('button'); });
results.addEventListener('pointercancel', () => { resultPointerButton = null; });
results.addEventListener('click', e => {
  const button = e.target.closest('button');
  if (e.detail > 0 && button && button !== resultPointerButton) {
    e.preventDefault();
    e.stopImmediatePropagation();
  }
  resultPointerButton = null;
}, true);

const laneKeys = {
  ArrowLeft: 0,
  ArrowDown: 1,
  Space: 2,
  ArrowUp: 3,
  ArrowRight: 4
};
const keyFallback = {
  ArrowLeft: 'ArrowLeft', Left: 'ArrowLeft',
  ArrowDown: 'ArrowDown', Down: 'ArrowDown',
  ' ': 'Space', Spacebar: 'Space',
  ArrowUp: 'ArrowUp', Up: 'ArrowUp',
  ArrowRight: 'ArrowRight', Right: 'ArrowRight'
};
const keyCodeFallback = { 37: 'ArrowLeft', 40: 'ArrowDown', 32: 'Space', 38: 'ArrowUp', 39: 'ArrowRight' };
const resolveKeyCode = e => (laneKeys[e.code] !== undefined ? e.code : keyFallback[e.key] || keyCodeFallback[e.keyCode] || '');

function focusGameStage() {
  try { window.focus(); } catch {}
  $('stage').tabIndex = -1;
  $('stage').focus({ preventScroll: true });
}

const orbButtons = [0, 1, 2, 3, 4].map(i => $('orb-' + i));
const orbRings = [0, 1, 2, 3, 4].map(i => $('ring-' + i));

function flashOrbPress(lane) {
  const btn = orbButtons[lane];
  if (!btn) return;
  btn.classList.add('is-pressed');
  setTimeout(() => btn.classList.remove('is-pressed'), 100);
}

window.addEventListener('keydown', e => {
  if (storyOpen) {
    if (e.code === 'Escape' || e.key === 'Escape') {
      e.preventDefault();
      music.playUI('back');
      finishStorySequence();
      return;
    }
    if ((e.code === 'Space' || e.code === 'Enter' || e.code === 'ArrowRight') && !e.repeat) {
      e.preventDefault();
      advanceStoryStep();
      return;
    }
    return;
  }
  if (storyArchiveOpen) {
    if (e.code === 'Escape' || e.key === 'Escape') {
      e.preventDefault();
      music.playUI('back');
      closeStoryArchiveModal();
    }
    return;
  }
  if (pwaGuideOpen) {
    if (e.code === 'Escape' || e.key === 'Escape') {
      e.preventDefault();
      closePwaGuideModal();
    }
    return;
  }
  // Calibration modal tap support (SPACE records tap while metronome running, ESC closes)
  if (calibOpen) {
    if (e.code === 'Escape' || e.key === 'Escape') {
      e.preventDefault();
      closeCalibModal();
      return;
    }
    if ((e.code === 'Space' || e.key === ' ') && !e.repeat && calibMetroTimer) {
      e.preventDefault();
      recordCalibTap();
      return;
    }
    return;
  }
  if (auditionOpen) {
    if (e.code === 'Escape' || e.key === 'Escape') {
      e.preventDefault();
      closeAuditionModal();
    }
    return;
  }

  // Route selection keyboard navigation
  if (state.mode === 'route-select') {
    const count = state.stage.routeChoices?.length || 0;
    if (!count) return;
    if (e.code === 'Escape' || e.key === 'Escape') {
      e.preventDefault();
      music.playUI('back');
      openMap(state.stage);
      return;
    }
    if ((e.code === 'ArrowLeft' || e.code === 'ArrowUp') && !e.repeat) {
      e.preventDefault();
      routeFocusIndex = (routeFocusIndex - 1 + count) % count;
      music.playUI('click');
      syncRouteCardSelection();
      return;
    }
    if ((e.code === 'ArrowRight' || e.code === 'ArrowDown') && !e.repeat) {
      e.preventDefault();
      routeFocusIndex = (routeFocusIndex + 1) % count;
      music.playUI('click');
      syncRouteCardSelection();
      return;
    }
    if ((e.key === '1' || e.key === '2' || e.key === '3') && !e.repeat) {
      const idx = Number(e.key) - 1;
      if (idx < count) {
        e.preventDefault();
        routeFocusIndex = idx;
        music.playUI('click');
        syncRouteCardSelection();
      }
      return;
    }
    if ((e.code === 'Space' || e.code === 'Enter') && !e.repeat) {
      e.preventDefault();
      const chosen = state.stage.routeChoices[routeFocusIndex] || state.stage.routeChoices[0];
      music.playUI('start');
      launchStagePlay(state.stage, chosen);
      return;
    }
    return;
  }

  if ((e.code === 'Escape' || e.code === 'KeyP' || e.key === 'Escape') && !e.repeat && state.mode === 'play') {
    e.preventDefault();
    setManualPause(!manualPause);
    return;
  }

  const code = resolveKeyCode(e);
  if (code === 'Space' && active()) playSpaceHeld = true;
  if (state.mode === 'results' && ((code === 'Space' && (playSpaceHeld || e.repeat)) || (e.code === 'Enter' && e.repeat))) {
    e.preventDefault();
    return;
  }
  const isOrbBtn = e.target instanceof HTMLButtonElement && e.target.hasAttribute('data-lane');
  if (!code || state.mode !== 'play' || manualPause || (e.target instanceof HTMLButtonElement && !isOrbBtn && code === 'Space')) return;
  e.preventDefault();
  if (!e.repeat && !keys.has(code)) {
    hitLane(laneKeys[code]);
  }
  keys.add(code);
}, true);

window.addEventListener('keyup', e => {
  const code = resolveKeyCode(e);
  if (code === 'Space' && playSpaceHeld) {
    if (state.mode === 'results') e.preventDefault();
    playSpaceHeld = false;
  }
  if (code) keys.delete(code);
  keys.delete(e.code);
}, true);

for (const button of orbButtons) {
  button.addEventListener('pointerdown', e => {
    e.preventDefault();
    if (pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, button.dataset.lane);
    hitLane(Number(button.dataset.lane));
    button.blur();
    focusGameStage();
  });
  const release = e => pointers.delete(e.pointerId);
  button.addEventListener('pointerup', release);
  button.addEventListener('pointercancel', release);
}

function clearInput() {
  keys.clear();
  pointers.clear();
  for (const b of orbButtons) b.classList.remove('is-pressed');
}
window.addEventListener('blur', () => {
  playSpaceHeld = false;
  clearInput();
});

// --- Results & Ending (Ver.4.0 Separated Accuracy / Hit Rate / Per-Route Saves) ---
function result() {
  const s = state;
  const { stage, songChart } = s;
  s.mode = 'results';
  manualPause = false;
  pausedAt = null;
  pausedElapsed = null;
  music.stop();
  clearInterval(scheduler);
  clearInput();
  music.playResult(s.clear);

  const unmetSummary = s.clear
    ? null
    : analyzeUnmetConditions(stage, {
        restored: s.restored,
        opened: s.opened,
        parts: Object.keys(s.parts).length,
        selectedRoute: s.selectedRoute?.id ?? null
      });
  const perf = evaluatePerformance({
    counts: s.counts,
    maxCombo: s.maxCombo,
    clear: s.clear,
    unmetSummary,
    finalJamCounts: s.finalJamCounts
  });
  const { rank, rhythmRank, accuracy, hitRate, finalJamAccuracy, maxCombo, nextGoal } = perf;

  // NEVER save to localStorage if Auto-Play was used OR in ?test=1 mode!
  let saved = { record: records[stage.number], isNewBest: false };
  if (!testMode && !s.usedAutoPlay) {
    saved = recordRunResult(records[stage.number], {
      score: s.score,
      rank,
      accuracy,
      hitRate,
      maxCombo,
      clear: s.clear,
      routeId: s.selectedRoute?.id ?? 'linear',
      usedAutoPlay: s.usedAutoPlay
    });
    records[stage.number] = saved.record;
    persist();
  }
  const routesCleared = new Set(records[stage.number]?.routesCleared || []);
  lastResultViewArgs = { s, stage, songChart, saved, routesCleared };
  renderResultsPanel(lastResultViewArgs);

  const presentResults = () => {
    syncTitleStoryButtons();
    show('results');
    $('result-status').focus({ preventScroll: true });
  };

  const participatedChars = getParticipatedCharacters(stage.number, s.restored);
  if (s.clear && !testMode) {
    const post = buildPostStageStorySteps(stage, songChart, {
      participatedChars,
      storyFlags: progress.story,
      records
    });
    if (post.steps.length > 0) {
      for (const cid of post.newInteractions) progress.story.seenInteractions[cid] = true;
      if (post.showClear) progress.story.seenStageClears[stage.number] = true;
      if (post.unlockedAreaComplete !== null) progress.story.seenAreaCompletes[post.unlockedAreaComplete] = true;
      if (post.unlockedFinal) progress.story.seenFinalUnlock = true;
      if (stage.number === 12 && participatedChars.includes('nova')) progress.story.seenInteractions.nova = true;
      persist();
      show('results');
      playStorySequence(post.steps, presentResults);
      return;
    }
  }

  presentResults();
}

function renderResultsPanel({ s, stage, songChart, saved, routesCleared }) {
  const unmetSummary = s.clear
    ? null
    : analyzeUnmetConditions(stage, {
        restored: s.restored,
        opened: s.opened,
        parts: Object.keys(s.parts).length,
        selectedRoute: s.selectedRoute?.id ?? null
      });
  const perf = evaluatePerformance({
    counts: s.counts,
    maxCombo: s.maxCombo,
    clear: s.clear,
    unmetSummary,
    finalJamCounts: s.finalJamCounts
  });
  const { rank, rhythmRank, accuracy, hitRate, finalJamAccuracy, maxCombo, nextGoal } = perf;
  const sep = getLang() !== 'ja' ? ' · ' : ' ／ ';

  $('result-stage').textContent = `STAGE ${stageNo(stage.number)}${sep}${stage.name}${sep}♪ ${songChart?.title || ''}`;
  $('result-status').textContent = s.clear
    ? (s.usedAutoPlay ? 'STAGE CLEAR (AUTO-PLAY)' : 'STAGE CLEAR ✦')
    : 'FAILED — TRY AGAIN';
  const rankEl = $('result-rank');
  rankEl.textContent = rank;
  rankEl.className = 'rank-stamp rank-' + rank;
  $('total').textContent = scoreText(s.score);
  $('result-new-best').hidden = !(s.clear && saved.isNewBest && !s.usedAutoPlay);
  const shownRhythmRank = rhythmRank || rank;
  $('result-route-line').textContent = s.selectedRoute
    ? t('resultRouteSelected', { route: getRouteText(stage, s.selectedRoute).name, rank: shownRhythmRank })
    : t('resultGenreRank', { genre: getGenreLabel(songChart?.genre || stage.music.genre), rank: shownRhythmRank });

  let timingTrend = '';
  if (s.timingDeltas.length >= 3) {
    const avgMs = Math.round(s.timingDeltas.reduce((a, b) => a + b, 0) / s.timingDeltas.length);
    if (avgMs <= -20) timingTrend = t('timingEarly', { ms: avgMs });
    else if (avgMs >= 20) timingTrend = t('timingLate', { ms: avgMs });
    else timingTrend = t('timingStable', { ms: `${avgMs >= 0 ? '+' : ''}${avgMs}` });
  }

  const c = s.counts;
  const bd = $('breakdown');
  bd.replaceChildren();
  const addRow = (text, full = false) => {
    const div = document.createElement('div');
    if (full) div.className = 'rb-full';
    div.textContent = text;
    bd.append(div);
  };
  addRow(t('statAccuracy', { val: accuracy }));
  addRow(t('statHitRate', { val: hitRate }));
  addRow(t('statMaxCombo', { val: maxCombo }));
  addRow(Number.isFinite(finalJamAccuracy)
    ? t('statFinalJamAcc', { val: finalJamAccuracy })
    : t('statTotalNotes', { val: perf.totalNotes }));
  addRow(`PERFECT ${c.PERFECT}${sep}GOOD ${c.GOOD}${sep}MISS ${c.MISS}`, true);
  addRow(t('statRestored', { cur: s.restored.size, total: stage.objects.length }));
  addRow(t('statLinks', { cur: s.opened.size, total: stage.links.length }));
  if (timingTrend) addRow(timingTrend, true);
  if (s.usedAutoPlay) addRow(t('statAutoPlayNote'), true);

  const failEl = $('result-failure');
  failEl.replaceChildren();
  if (!s.clear && unmetSummary) {
    failEl.hidden = false;
    const head = document.createElement('div');
    head.className = 'rf-head';
    head.textContent = unmetSummary.headline;
    failEl.append(head);

    if (unmetSummary.alreadyDone.length) {
      const doneRow = document.createElement('div');
      doneRow.className = 'rf-done';
      doneRow.textContent = t('alreadyDonePrefix', {
        items: unmetSummary.alreadyDone.join(t('alreadyDoneJoiner'))
      });
      failEl.append(doneRow);
    }

    const list = document.createElement('ul');
    list.className = 'rf-list';
    for (const item of unmetSummary.unmetItems) {
      const li = document.createElement('li');
      li.textContent = item;
      list.append(li);
    }
    failEl.append(list);
  } else {
    failEl.hidden = true;
  }

  const participatedChars = getParticipatedCharacters(stage.number, s.restored);
  const resultQuote = getResultStoryQuote(stage, { clear: s.clear, unmetSummary, participatedChars });
  const quoteBox = $('result-story');
  if (quoteBox && resultQuote) {
    const sp = getLocalizedCharacter(resultQuote.speaker) || getLocalizedCharacter('rizu');
    quoteBox.style.setProperty('--quote-accent', sp.accent || '#ff4fa8');
    setCharacterImage($('result-story-img'), sp, resultQuote.expr || null);
    $('result-story-speaker').textContent = sp.shortName || sp.name;
    $('result-story-text').textContent = resultQuote.text;
    quoteBox.hidden = false;
  } else if (quoteBox) {
    quoteBox.hidden = true;
  }

  $('result-next-rank').textContent = nextGoal;
  const stageObjText = getStageObjective(stage);
  $('result-goal').textContent = s.clear
    ? (s.opened.size
        ? t('resultUnlockedArea', { names: stage.links.filter(l => s.opened.has(l.id)).map(l => getLinkName(stage, l)).join(sep) })
        : t('resultGoalCleared', { objective: stageObjText }))
    : t('resultClearCondition', { objective: stageObjText });

  const altBtn = $('try-route');
  const altRoutes = (stage.routeChoices || []).filter(r => r.id !== s.selectedRoute?.id);
  if (altRoutes.length > 0) {
    altBtn.hidden = false;
    if (altRoutes.length === 1) {
      const other = altRoutes[0];
      altBtn.textContent = t('resultTryOtherRoute', { name: getRouteText(stage, other).shortName });
      altBtn.onclick = () => {
        music.playUI('start');
        start(stage, other.id);
      };
    } else {
      const unplayed = altRoutes.find(r => !routesCleared.has(r.id)) || altRoutes[0];
      altBtn.textContent = t('resultTryRoute');
      altBtn.onclick = () => {
        music.playUI('click');
        openRouteSelect(stage, unplayed.id);
      };
    }
  } else {
    altBtn.hidden = true;
    altBtn.onclick = null;
  }

  const next =
    stages.find(item => item.number > stage.number && item.area === stage.area && allowed(item.number) && !records[item.number]?.clear) ??
    stages.find(item => item.number !== stage.number && item.area === stage.area && allowed(item.number) && !records[item.number]?.clear) ??
    stages.find(item => item.area === stage.area + 1 && allowed(item.number) && !records[item.number]?.clear);
  const button = $('next-stage');
  const final = s.clear && stage.number === 12;
  button.hidden = !s.clear || (!final && !next);
  if (final) {
    button.textContent = t('resultEndingBtn');
  } else if (next) {
    button.textContent = next.number < stage.number
      ? t('resultNextUncleared', { num: stageNo(next.number), name: next.name })
      : t('resultNextNamed', { name: next.name });
  }
  button.onclick = final ? ending : next ? () => openMap(next) : null;
  resultPointerButton = null;
}

function showEndingCard() {
  state.mode = 'ending';
  if (!testMode && records[12]?.clear) {
    progress.story.seenEnding = true;
    persist();
  }
  syncTitleStoryButtons();
  $('ending-progress').textContent = t('endingProgress', { count: Object.values(records).filter(r => r.clear).length });
  show('ending');
  $('ending-map').focus({ preventScroll: true });
}

function ending() {
  state.mode = 'ending';
  playStorySequence(getLocalizedEpilogueSteps(), () => showEndingCard());
}

// --- Live EQ Track Strip & Ver.4.0 HUD ---
const chips = Object.fromEntries(
  roles.map(role => {
    const slot = document.createElement('div');
    slot.className = 'track-slot';
    slot.style.setProperty('--role-color', ROLE_COLORS[role]);
    const labelSpan = document.createElement('span');
    labelSpan.textContent = role;
    const eq = document.createElement('div');
    eq.className = 'eq';
    const bars = Array.from({ length: 4 }, () => {
      const b = document.createElement('i');
      eq.append(b);
      return b;
    });
    slot.append(labelSpan, eq);
    $('tracks').append(slot);
    return [role, { slot, labelSpan, bars }];
  })
);

function buildProgressionRibbon(s) {
  const { stage } = s;
  if (s.songPhaseKind === 'FINAL_JAM') return t('goalProgressFinalJam');
  if (s.songPhaseKind === 'OUTRO') return t('goalProgressOutro');

  const steps = s.selectedRoute?.flowSteps || stage.flowSteps;
  if (steps?.length) {
    return steps.map((st, idx) => {
      const lbl = getFlowStepLabel(stage, s.selectedRoute, idx, st.label);
      if (st.obj) {
        const done = s.restored.has(st.obj);
        if (done) return `${lbl} ✓`;
        if (s.activeTarget?.id === st.obj) return `▶ ${lbl}`;
        return lbl;
      }
      if (st.link) return s.opened.has(st.link) ? `${lbl} ✓` : lbl;
      if (st.minRestored) return t('goalProgressMinRestored', { current: s.restored.size, target: st.minRestored });
      return lbl;
    }).join(' → ');
  }
  return getStageObjective(stage);
}

const targetDots = [...$('now-target-dots').querySelectorAll('i')];

function updateUI(s) {
  const { stage, songChart } = s;
  const dur = songChart?.durationSec || stage.seconds;
  const remainSec = Math.max(0, Math.ceil(dur - s.time));
  const progPct = Math.min(100, Math.max(0, (s.time / dur) * 100));
  const count = s.restored.size;
  const link = buildProgressionRibbon(s);
  const cueVisible = s.linkCue && s.time < s.linkCue.until;
  const secName = s.activeSection?.name || 'INTRO';
  const shownScore = Math.round(s.displayScore);

  const value = [getLang(), remainSec, shownScore, count, link, secName, cueVisible ? s.linkCue.text : ''].join('|');
  if (lastUI !== value) {
    lastUI = value;
    $('time').textContent = formatClock(remainSec);
    $('time').parentElement.classList.toggle('is-low', remainSec <= 15);
    $('song-progress-fill').style.width = `${progPct.toFixed(1)}%`;
    $('hud-section').textContent = secName;
    $('score').textContent = String(shownScore).padStart(7, '0');
    $('color').textContent = count + '/' + stage.objects.length;
    $('color-fill').style.width = `${Math.round((count / stage.objects.length) * 100)}%`;
    $('link').textContent = link;
    $('link-notice').hidden = true;
    const cueEl = $('link-cue');
    cueEl.hidden = !cueVisible;
    if (cueVisible) cueEl.textContent = s.linkCue.text;
  }

  const pulse = Math.pow(1 - Math.min(s.phase, 1 - s.phase) * 2, 2);
  for (const role of roles) {
    const part = s.parts[role];
    const isPlayingRole = s.activeTarget?.role === role && (s.songPhaseKind === 'PLAY' || s.songPhaseKind === 'FINAL_JAM');
    const { slot, labelSpan, bars } = chips[role];
    slot.className = 'track-slot' + (part ? ' playing' : isPlayingRole ? ' queued' : '');
    slot.title = part ? getObjectLabel(stage, part) : '';
    const suffix = part?.variant ? ' B' : part && stage.objects.some(o => o.role === role && o.variant) ? ' A' : '';
    labelSpan.textContent = role + suffix;

    const lvl = part ? Math.max(0.28, (music.roleLevels[role] ?? 0) * 0.8 + pulse * 0.45) : isPlayingRole ? (music.roleLevels[role] ?? 0) : 0;
    for (let i = 0; i < bars.length; i++) {
      const h = (part || isPlayingRole) ? Math.max(3, Math.round((0.35 + 0.65 * Math.abs(Math.sin(s.time * 9 + i * 1.4))) * lvl * 12)) : 3;
      bars[i].style.height = h + 'px';
    }
  }

  updateActionPrompt(s);
  syncInPlayStoryToast(s);
  if (testMode && s.mode === 'play') updateDevTelemetry(s);
}

function updateActionPrompt(s) {
  const dock = $('wave-dock');
  const feverEl = $('fever-badge');
  const nowTargetEl = $('now-target');
  const tutEl = $('tutorial-cue');
  const isPlaying = s.mode === 'play';
  const isFinalJam = s.songPhaseKind === 'FINAL_JAM';
  const isFever = (s.streak >= 5 || isFinalJam) && isPlaying;
  dock.classList.toggle('is-fever', isFever);
  feverEl.hidden = !isFever;
  if (isFever) feverEl.textContent = isFinalJam ? '✦ FINAL JAM LIVE ✦' : '✦ FEVER ×1.5 ✦';

  const activeObj = s.activeTarget;
  const phase = s.activePhase;
  nowTargetEl.hidden = !isPlaying || !activeObj;
  if (activeObj && isPlaying && phase) {
    const total = phase.noteIds?.length || 0;
    const ps = s.phaseStats[phase.id] || { hits: 0, total };
    const isRestored = s.restored.has(activeObj.id);
    const pct = total > 0 ? Math.round((ps.hits / total) * 100) : 0;
    const reqPct = Math.round((phase.threshold ?? 0.5) * 100);
    const key = `${getLang()}|${activeObj.id}|${phase.id}|${ps.hits}|${total}|${isRestored ? 1 : 0}|${s.tutorialStage}|${guideEnabled ? 1 : 0}`;
    if (lastPromptKey !== key) {
      lastPromptKey = key;
      const roleEl = $('now-target-role');
      roleEl.textContent = activeObj.role;
      roleEl.style.setProperty('--role-accent', ROLE_COLORS[activeObj.role] || '#48f3ff');
      $('now-target-name').textContent = getObjectLabel(s.stage, activeObj);

      if (phase.kind === 'INTRO') {
        $('now-target-progress').textContent = 'INTRO';
        $('now-target-remain').textContent = t('nowTargetUpcoming');
      } else if (phase.kind === 'MOVE') {
        $('now-target-progress').textContent = t('nowTargetMoving');
        $('now-target-remain').textContent = t('nowTargetDash');
      } else if (phase.kind === 'FINAL_JAM') {
        $('now-target-progress').textContent = 'FINAL JAM';
        $('now-target-remain').textContent = `${ps.hits}/${total} HIT`;
      } else if (phase.kind === 'OUTRO') {
        $('now-target-progress').textContent = 'OUTRO';
        $('now-target-remain').textContent = t('nowTargetFinish');
      } else if (isRestored) {
        $('now-target-progress').textContent = t('nowTargetRestored');
        $('now-target-remain').textContent = `${ps.hits}/${total} HIT`;
      } else {
        $('now-target-progress').textContent = t('nowTargetPhrase', { hits: ps.hits, total, pct });
        $('now-target-remain').textContent = pct >= reqPct ? t('nowTargetPass') : t('nowTargetNeedPct', { reqPct });
      }

      const litDots = isRestored ? 5 : total > 0 ? Math.min(5, Math.floor((ps.hits / total) * 5)) : 0;
      for (let i = 0; i < targetDots.length; i++) {
        targetDots[i].hidden = false;
        targetDots[i].classList.toggle('is-lit', i < litDots);
      }
    }

    const linkCueActive = s.linkCue && s.time < s.linkCue.until;
    if (s.stage.number === 1 && guideEnabled && s.time < 28 && !linkCueActive) {
      let msg = '';
      if (phase.kind === 'INTRO') msg = t('tutIntro');
      else if (s.tutorialStage === 0) msg = t('tutStage0');
      else if (s.tutorialStage === 1) msg = t('tutStage1');
      else if (s.tutorialStage === 2) msg = t('tutStage2');
      tutEl.hidden = !msg;
      if (msg) tutEl.textContent = msg;
    } else {
      tutEl.hidden = true;
    }
  } else {
    tutEl.hidden = true;
  }

  s.prompt = guideEnabled && isPlaying && activeObj
    ? {
        visible: true,
        world: {
          targetObj: activeObj,
          x: activeObj.x,
          y: laneY[activeObj.lane],
          kind: phase?.kind === 'MOVE' ? 'move' : 'hit',
          accent: ROLE_COLORS[activeObj.role] || '#dcff54'
        }
      }
    : { visible: false };

  const visualTime = s.time + (s.visualOffsetSec || 0);
  const sweetWin = Math.max(0.095, Math.min(0.125, s.songBeatSec * 0.24));
  let nextNote = null;
  for (const n of s.notes) {
    if (n.hit || n.missed) continue;
    const dt = n.time - visualTime;
    if (dt <= NOTE_LEAD_SEC && dt >= -0.22 && (!nextNote || dt < nextNote.dt)) {
      nextNote = { lane: n.lane, dt };
    }
  }

  for (let l = 0; l < 5; l++) {
    const btn = orbButtons[l];
    const ring = orbRings[l];
    const isNext = nextNote && nextNote.lane === l;
    const isNow = isNext && Math.abs(nextNote.dt) <= sweetWin;
    btn.classList.toggle('is-incoming', !!isNext);
    btn.classList.toggle('is-now', !!isNow);
    ring.style.setProperty('--beat-alpha', '0');
  }
}

function updateDevTelemetry(s) {
  const chart = s.songChart;
  if (!chart) return;
  const barFloat = s.time / chart.barSec;
  const bar = Math.min(chart.totalBars, Math.floor(barFloat) + 1);
  const beatInBar = Math.floor((barFloat % 1) * 4) + 1;
  const secName = s.activeSection?.name || 'INTRO';
  const latMs = Math.round(music.getOutputLatency() * 1000);
  const deltaStr = s.lastDeltaMs !== null ? `${s.lastDeltaMs >= 0 ? '+' : ''}${s.lastDeltaMs}ms` : '--';
  const nextUn = s.notes.find(n => !n.hit && !n.missed);
  const nextStr = nextUn ? `${(nextUn.time - s.time).toFixed(2)}s` : 'END';
  $('dev-telemetry').textContent =
    `BAR ${String(bar).padStart(2, '0')}:${beatInBar}/${chart.totalBars} | ${secName} | ${s.time.toFixed(2)}s | NEXT ${nextStr} | Δ ${deltaStr} | LAT ${latMs}ms | EV ${s.triggeredEvents.size}`;
}

// --- Timing Calibration & Audio Mix Modal ---
let calibMetroTimer = null;
let calibStartTime = 0;
let calibNextBeat = 0;
let calibBeatSec = 0.5; // 120 BPM
let calibDeltas = [];
let calibSuggestedMs = null;

function syncCalibUI() {
  const j = settings.judgeOffsetMs;
  const v = settings.visualOffsetMs;
  $('calib-judge-val').textContent = `${j >= 0 ? '+' : ''}${j} ms`;
  $('calib-judge-range').value = String(j);
  $('calib-visual-val').textContent = `${v >= 0 ? '+' : ''}${v} ms`;
  $('calib-visual-range').value = String(v);

  $('vol-master').value = String(Math.round(settings.masterVol * 100));
  $('vol-master-val').textContent = `${Math.round(settings.masterVol * 100)}%`;
  $('vol-bgm').value = String(Math.round(settings.bgmVol * 100));
  $('vol-bgm-val').textContent = `${Math.round(settings.bgmVol * 100)}%`;
  $('vol-player').value = String(Math.round(settings.playerVol * 100));
  $('vol-player-val').textContent = `${Math.round(settings.playerVol * 100)}%`;
  $('vol-sfx').value = String(Math.round(settings.sfxVol * 100));
  $('vol-sfx-val').textContent = `${Math.round(settings.sfxVol * 100)}%`;

  $('calib-latency-info').textContent = t('calibLatencyInfo', { ms: Math.round(music.getOutputLatency() * 1000) });
  state.visualOffsetSec = settings.visualOffsetMs / 1000;
  music.setMix(settings);
}

function stopCalibMetro() {
  if (calibMetroTimer) {
    clearInterval(calibMetroTimer);
    calibMetroTimer = null;
  }
  $('calib-tap-toggle').textContent = t('calibTapStart');
  $('calib-tap-pad').disabled = true;
}

async function toggleCalibMetro() {
  if (calibMetroTimer) {
    stopCalibMetro();
    return;
  }
  await music.ensureUIReady(progress.muted);
  if (music.ctx?.state === 'suspended') await music.ctx.resume();
  calibDeltas = [];
  calibSuggestedMs = null;
  $('calib-apply-suggest').hidden = true;
  calibStartTime = clock() + 0.12;
  calibNextBeat = 0;
  $('calib-tap-toggle').textContent = t('calibTapStop');
  $('calib-tap-pad').disabled = false;
  $('calib-tap-status').textContent = t('calibTapRunning');

  calibMetroTimer = setInterval(() => {
    const now = clock();
    while (calibStartTime + calibNextBeat * calibBeatSec <= now + 0.12) {
      const b = calibNextBeat++;
      music.playMetronomeTick(calibStartTime + b * calibBeatSec, b % 4 === 0);
    }
  }, 25);
}

function recordCalibTap() {
  if (!calibMetroTimer) return;
  const now = clock() - music.getOutputLatency();
  const elapsed = now - calibStartTime;
  const nearestBeat = Math.round(elapsed / calibBeatSec);
  const deltaMs = Math.round((elapsed - nearestBeat * calibBeatSec) * 1000);
  if (Math.abs(deltaMs) > 220) return;

  calibDeltas.push(deltaMs);
  if (calibDeltas.length > 24) calibDeltas.shift();
  const res = computeCalibrationSuggestion(calibDeltas);
  if (!res) {
    $('calib-tap-status').textContent = t('calibTapMore', {
      count: calibDeltas.length,
      remain: Math.max(1, 3 - calibDeltas.length)
    });
    $('calib-apply-suggest').hidden = true;
    return;
  }
  calibSuggestedMs = res.suggestedJudgeOffsetMs;
  const trendText = res.trend === 'EARLY'
    ? t('calibTrendEarly')
    : res.trend === 'LATE'
      ? t('calibTrendLate')
      : t('calibTrendSync');
  $('calib-tap-status').textContent = t('calibTapResult', {
    count: res.sampleCount,
    median: `${res.medianMs >= 0 ? '+' : ''}${res.medianMs}`,
    trend: trendText,
    suggest: `${res.suggestedJudgeOffsetMs >= 0 ? '+' : ''}${res.suggestedJudgeOffsetMs}`
  });
  $('calib-apply-suggest').hidden = res.sampleCount < 4;
}

async function openCalibModal() {
  await music.ensureUIReady(progress.muted);
  calibOpen = true;
  calibResumedPause = manualPause;
  if (state.mode === 'play' && !manualPause) {
    manualPause = true;
  }
  $('calib-modal').hidden = false;
  syncCalibUI();
  fit();
}

function closeCalibModal() {
  stopCalibMetro();
  calibOpen = false;
  $('calib-modal').hidden = true;
  if (state.mode === 'play' && !calibResumedPause) {
    manualPause = false;
    $('pause').hidden = true;
  }
  persist();
  fit();
  if (active() && !manualPause) focusGameStage();
}

$('calib-btn').onclick = () => openCalibModal();
$('calib-close').onclick = () => closeCalibModal();
$('calib-tap-toggle').onclick = () => toggleCalibMetro();
$('calib-tap-pad').addEventListener('pointerdown', e => {
  e.preventDefault();
  recordCalibTap();
});
$('calib-apply-suggest').onclick = () => {
  if (calibSuggestedMs === null) return;
  settings.judgeOffsetMs = calibSuggestedMs;
  syncCalibUI();
  persist();
  music.playUI('start');
};
$('calib-reset').onclick = () => {
  settings.judgeOffsetMs = DEFAULT_SETTINGS.judgeOffsetMs;
  settings.visualOffsetMs = DEFAULT_SETTINGS.visualOffsetMs;
  syncCalibUI();
  persist();
  music.playUI('back');
};

$('calib-judge-range').addEventListener('input', e => {
  settings.judgeOffsetMs = Number(e.target.value);
  syncCalibUI();
  persist();
});
$('calib-visual-range').addEventListener('input', e => {
  settings.visualOffsetMs = Number(e.target.value);
  syncCalibUI();
  persist();
});
for (const btn of document.querySelectorAll('.step-btn[data-calib]')) {
  btn.onclick = () => {
    const kind = btn.dataset.calib;
    const delta = Number(btn.dataset.delta);
    if (kind === 'judge') {
      settings.judgeOffsetMs = Math.max(-200, Math.min(200, settings.judgeOffsetMs + delta));
    } else {
      settings.visualOffsetMs = Math.max(-200, Math.min(200, settings.visualOffsetMs + delta));
    }
    syncCalibUI();
    persist();
  };
}

for (const [id, key] of [
  ['vol-master', 'masterVol'],
  ['vol-bgm', 'bgmVol'],
  ['vol-player', 'playerVol'],
  ['vol-sfx', 'sfxVol']
]) {
  $(id).addEventListener('input', e => {
    settings[key] = Number(e.target.value) / 100;
    syncCalibUI();
    persist();
  });
}

// --- Test Mode (?test=1) Dev Overlay & Full 12-Song Music Audition Lab ---
if (testMode) {
  $('audition-btn').hidden = false;
}

for (const btn of document.querySelectorAll('.dev-pill[data-dev-mode]')) {
  btn.onclick = () => {
    devPlayMode = btn.dataset.devMode;
    if (devPlayMode === 'auto' && state.mode === 'play') {
      state.usedAutoPlay = true;
      processAutoPlayNotes(state, clock(), LOOKAHEAD_SEC);
    }
    for (const b of document.querySelectorAll('.dev-pill[data-dev-mode]')) {
      b.setAttribute('aria-pressed', String(b.dataset.devMode === devPlayMode));
    }
    btn.blur();
    if (active()) focusGameStage();
  };
}
$('dev-metro').onclick = e => {
  devMetroOn = !devMetroOn;
  e.currentTarget.setAttribute('aria-pressed', String(devMetroOn));
  if (devMetroOn && state.songChart) {
    state.nextMetroBeat = Math.ceil(state.time / state.songBeatSec);
  }
  e.currentTarget.blur();
  if (active()) focusGameStage();
};

// Audition Player State (uses the EXACT same buildSongChart + music.playEvent engine!)
let audChart = null;
let audPlaying = false;
let audTimer = null;
let audStartClock = 0;
let audOffsetSec = 0;
let audNextEvIdx = 0;
let audMixMode = 'full'; // 'full' | 'backing' | 'player'

function initAuditionControls() {
  const stageSel = $('aud-stage-select');
  const prevVal = stageSel.value;
  stageSel.replaceChildren();
  for (const st of stages) {
    const meta = getSongMeta(st.number);
    const opt = document.createElement('option');
    opt.value = String(st.number);
    opt.textContent = `S${stageNo(st.number)} ${meta.title} (${getGenreLabel(meta.genre)} / ${meta.bpm}BPM)`;
    stageSel.append(opt);
  }
  if (prevVal) stageSel.value = prevVal;

  const rolesWrap = $('aud-roles');
  rolesWrap.replaceChildren();
  for (const role of roles) {
    const box = document.createElement('div');
    box.className = 'aud-role-box';
    const lbl = document.createElement('span');
    lbl.textContent = role;
    lbl.style.color = ROLE_COLORS[role];
    const btns = document.createElement('div');
    btns.className = 'aud-role-btns';
    const soloBtn = document.createElement('button');
    soloBtn.type = 'button';
    soloBtn.textContent = 'S';
    soloBtn.dataset.audSolo = role;
    soloBtn.onclick = () => {
      music.setSoloRole(role);
      syncAuditionMixerButtons();
    };
    const muteBtn = document.createElement('button');
    muteBtn.type = 'button';
    muteBtn.textContent = 'M';
    muteBtn.dataset.audMute = role;
    muteBtn.onclick = () => {
      music.setRoleMute(role, !music.roleMutes.has(role));
      syncAuditionMixerButtons();
    };
    btns.append(soloBtn, muteBtn);
    box.append(lbl, btns);
    rolesWrap.append(box);
  }
}

function syncAuditionMixerButtons() {
  for (const btn of document.querySelectorAll('[data-aud-solo]')) {
    btn.classList.toggle('is-solo', music.soloRole === btn.dataset.audSolo);
  }
  for (const btn of document.querySelectorAll('[data-aud-mute]')) {
    btn.classList.toggle('is-mute', music.roleMutes.has(btn.dataset.audMute));
  }
}

function loadAuditionChart(stageNum, routeId = null) {
  stopAuditionPlayback();
  const stage = stages.find(s => s.number === Number(stageNum)) || stages[0];
  const routeSel = $('aud-route-select');
  routeSel.replaceChildren();
  const choices = stage.routeChoices?.length
    ? stage.routeChoices.map(rc => ({ id: rc.id, name: getRouteText(stage, rc).name }))
    : [{ id: 'linear', name: t('audStandardRoute') }];
  for (const rc of choices) {
    const opt = document.createElement('option');
    opt.value = rc.id;
    opt.textContent = rc.name;
    routeSel.append(opt);
  }
  const effectiveRoute = routeId && choices.some(c => c.id === routeId) ? routeId : choices[0].id;
  routeSel.value = effectiveRoute;

  audChart = buildSongChart(stage, effectiveRoute);
  audOffsetSec = 0;
  audNextEvIdx = 0;

  $('aud-song-title').textContent = `S${stageNo(stage.number)} — ${audChart.title}`;
  $('aud-meta-strip').innerHTML = t('audMetaHtml', {
    genre: getGenreLabel(audChart.genre),
    bpm: audChart.bpm,
    key: audChart.key,
    bars: audChart.totalBars,
    duration: formatClock(audChart.durationSec),
    notes: audChart.metrics.totalNotes,
    nps: audChart.metrics.avgNotesPerSec
  });

  const secWrap = $('aud-sections');
  secWrap.replaceChildren();
  for (const sec of audChart.sections) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'aud-chip';
    chip.dataset.secId = sec.id;
    chip.textContent = `${sec.name} (B${sec.startBar + 1})`;
    chip.onclick = () => seekAuditionTo(sec.startSec);
    secWrap.append(chip);
  }
  updateAuditionPositionUI(0);
}

function updateAuditionPositionUI(posSec) {
  if (!audChart) return;
  const clamped = Math.max(0, Math.min(audChart.durationSec, posSec));
  const barFloat = clamped / audChart.barSec;
  const bar = Math.min(audChart.totalBars, Math.floor(barFloat) + 1);
  const beat = Math.floor((barFloat % 1) * 4) + 1;
  const sec = audChart.sections.find(s => clamped >= s.startSec && clamped < s.endSec) || audChart.sections[audChart.sections.length - 1];
  const sep = getLang() !== 'ja' ? ' · ' : ' ／ ';
  $('aud-pos-text').textContent =
    `BAR ${String(bar).padStart(2, '0')}:${beat}${sep}${sec?.name || 'INTRO'}${sep}${formatClock(clamped)} / ${formatClock(audChart.durationSec)}`;
  $('aud-progress-fill').style.width = `${((clamped / audChart.durationSec) * 100).toFixed(1)}%`;
  for (const chip of document.querySelectorAll('.aud-chip')) {
    chip.classList.toggle('is-active', chip.dataset.secId === sec?.id);
  }
}

function stopAuditionPlayback() {
  audPlaying = false;
  if (audTimer) {
    clearInterval(audTimer);
    audTimer = null;
  }
  music.stopMusic();
  audOffsetSec = 0;
  audNextEvIdx = 0;
  $('aud-play-toggle').textContent = t('audPlay');
  updateAuditionPositionUI(0);
}

async function startAuditionPlayback(fromSec = audOffsetSec) {
  if (!audChart) return;
  if (audTimer) clearInterval(audTimer);
  await music.start(progress.muted);
  music.syncTempo(audChart.bpm, audChart.genre);
  audOffsetSec = Math.max(0, Math.min(audChart.durationSec - 0.1, fromSec));
  audStartClock = clock() - audOffsetSec;
  audNextEvIdx = audChart.events.findIndex(e => e.timeSec >= audOffsetSec - 0.005);
  if (audNextEvIdx < 0) audNextEvIdx = audChart.events.length;
  audPlaying = true;
  $('aud-play-toggle').textContent = t('audPause');

  audTimer = setInterval(() => {
    if (!audPlaying || !audChart) return;
    const now = clock();
    const pos = now - audStartClock;
    updateAuditionPositionUI(pos);

    while (audNextEvIdx < audChart.events.length) {
      const ev = audChart.events[audNextEvIdx];
      const when = audStartClock + ev.timeSec;
      if (when > now + LOOKAHEAD_SEC) break;
      audNextEvIdx++;
      if (when < now - 0.04) continue;

      const isPlayerEv = ev.owner === 'player';
      if (audMixMode === 'backing' && isPlayerEv) continue;
      if (audMixMode === 'player' && !isPlayerEv) continue;
      music.playEvent(ev, Math.max(now, when), isPlayerEv ? 'player' : 'bgm', 1.0, audChart.genre);
    }

    if (pos >= audChart.durationSec) {
      stopAuditionPlayback();
    }
  }, 20);
}

function seekAuditionTo(sec) {
  if (audPlaying) {
    startAuditionPlayback(sec);
  } else {
    audOffsetSec = sec;
    updateAuditionPositionUI(sec);
  }
}

async function openAuditionModal() {
  if (!testMode) return;
  if (state.mode === 'play' && !manualPause) setManualPause(true);
  auditionOpen = true;
  $('audition-modal').hidden = false;
  if (!$('aud-stage-select').options.length) initAuditionControls();
  loadAuditionChart(selected.number, state.selectedRoute?.id || null);
  syncAuditionMixerButtons();
  fit();
}

function closeAuditionModal() {
  if (!auditionOpen) return;
  stopAuditionPlayback();
  music.clearRoleSoloMute();
  auditionOpen = false;
  $('audition-modal').hidden = true;
  fit();
}

$('audition-btn').onclick = () => openAuditionModal();
$('aud-close').onclick = () => closeAuditionModal();
$('aud-stage-select').onchange = e => loadAuditionChart(e.target.value);
$('aud-route-select').onchange = e => loadAuditionChart($('aud-stage-select').value, e.target.value);
$('aud-mix-mode').onchange = e => { audMixMode = e.target.value; };
$('aud-play-toggle').onclick = () => {
  if (audPlaying) {
    const pos = clock() - audStartClock;
    stopAuditionPlayback();
    audOffsetSec = pos;
    updateAuditionPositionUI(pos);
  } else {
    startAuditionPlayback(audOffsetSec);
  }
};
$('aud-stop').onclick = () => stopAuditionPlayback();
$('aud-reset-mixer').onclick = () => {
  music.clearRoleSoloMute();
  syncAuditionMixerButtons();
};

// --- Main Render & Simulation Loop ---
function frame(now) {
  try {
    const dt = Math.max(0, Math.min(0.05, (now - previous) / 1000));
    previous = now;
    const s = state;
    const { stage } = s;

    music.decayLevels(dt);

    if (s.mode === 'title' || s.mode === 'select' || s.mode === 'route-select') {
      s.time = now / 1000;
      s.phase = (s.time / stage.beat) % 1;
    }

    if (s.mode === 'play' && pausedAt === null && s.songChart) {
      const current = clock();
      s.time = Math.max(0, current - s.start);
      s.phase = (s.time / s.songBeatSec) % 1;
      s.hitAnim = Math.max(0, s.hitAnim - dt * 4.5);
      s.restoreAnim = Math.max(0, s.restoreAnim - dt * 2.4);
      s.turnAnim = Math.max(0, s.turnAnim - dt * 6.5);
      s.laneHop = Math.max(0, s.laneHop - dt * 5.2);
      s.displayScore += (s.score - s.displayScore) * Math.min(1, dt * 14);

      const visualBeat = Math.floor(s.time / s.songBeatSec);
      if (visualBeat !== s.lastVisualBeat) {
        s.lastVisualBeat = visualBeat;
        if (Object.keys(s.parts).length > 0) spawnAmbientNotes(s);
      }

      schedule();
      updateSongTimeline(s);
      if (s.mode !== 'play') {
        render(g, state);
        return;
      }

      const minX = s.gate?.from ?? 30;
      const maxX = s.gate?.to ?? stage.length - 30;
      if (s.dash) {
        const prog = Math.max(0, Math.min(1, (s.time - s.dash.start) / s.dash.dur));
        const ease = 1 - Math.pow(1 - prog, 3);
        s.x = Math.max(minX, Math.min(maxX, s.dash.fromX + (s.dash.toX - s.dash.fromX) * ease));
        s.move = Math.sign(s.dash.toX - s.dash.fromX);
        if (s.move !== 0) setFacing(s, s.move);
        if (prog >= 1) {
          s.x = Math.max(minX, Math.min(maxX, s.dash.toX));
          const cb = s.dash.onArrive;
          s.dash = null;
          s.move = 0;
          if (cb) cb();
        }
      } else {
        s.move = 0;
      }

      s.boost = Math.max(0, s.boost - dt);
      s.py += (laneY[s.lane] - s.py) * Math.min(1, dt * 20);

      const { viewW, maxCam } = cameraMetrics('play', stage.length);
      const anchorX = s.dash ? s.dash.toX : s.x;
      const desiredLookahead = s.facing * 48;
      s.lookahead += (desiredLookahead - s.lookahead) * Math.min(1, dt * 6);
      const targetCam = Math.max(0, Math.min(maxCam, anchorX - viewW * 0.5 + s.lookahead));
      s.camera += (targetCam - s.camera) * Math.min(1, dt * 9);

      s.near = s.activeTarget;
      s.guide = null;
      updateUI(s);
    }

    render(g, state);
  } catch (err) {
    console.error(err);
  } finally {
    requestAnimationFrame(frame);
  }
}

// --- PWA Install Guide, Safe Auto-Update, Offline Indicator & Save Data Transfer ---
function openPwaGuideModal(kind = 'ios-guide') {
  pwaGuideOpen = true;
  pwaGuideKind = kind;
  const titleEl = $('pwa-guide-title');
  const bodyEl = $('pwa-guide-body');
  const steps = kind === 'ios-guide'
    ? [t('pwaIosStep1'), t('pwaIosStep2'), t('pwaIosStep3')]
    : [t('pwaOtherStep1'), t('pwaOtherStep2'), t('pwaOtherStep3')];
  if (titleEl) {
    titleEl.textContent = kind === 'ios-guide' ? t('pwaModalTitleIos') : t('pwaModalTitleOther');
  }
  if (bodyEl) {
    bodyEl.replaceChildren(...steps.map((text, idx) => {
      const row = document.createElement('div');
      row.className = 'pwa-guide-step';
      const num = document.createElement('b');
      num.textContent = String(idx + 1);
      const span = document.createElement('span');
      span.textContent = text;
      row.append(num, span);
      return row;
    }));
  }
  $('pwa-install-modal').hidden = false;
  fit();
}

function closePwaGuideModal() {
  pwaGuideOpen = false;
  $('pwa-install-modal').hidden = true;
  fit();
  if (active() && !manualPause && !calibOpen && !auditionOpen) focusGameStage();
}

$('pwa-guide-close').onclick = () => closePwaGuideModal();

function syncBuildVersionBadge(version) {
  if (version && typeof version === 'string') {
    activeBuildVersion = version;
    document.documentElement.dataset.build = version;
    window.__BEAT_YOKOCHO_BUILD__ = version;
  }
  const suffix = activeBuildVersion ? ` (${activeBuildVersion})` : '';
  if ($('app-version')) {
    $('app-version').textContent = activeBuildVersion ? `${APP_VERSION} · ${activeBuildVersion}` : APP_VERSION;
    $('app-version').title = `${APP_VERSION}${suffix}`;
  }
  if ($('footer-version')) {
    $('footer-version').textContent = APP_VERSION;
    $('footer-version').title = `${APP_VERSION}${suffix}`;
  }
}

function syncPwaUI(pwaState) {
  if (!pwaState) return;
  if (pwaState.swVersion) syncBuildVersionBadge(pwaState.swVersion);
  $('offline-badge').hidden = pwaState.isOnline;
  const installBtns = document.querySelectorAll('[data-pwa-install]');
  for (const btn of installBtns) {
    btn.hidden = pwaState.isStandalone || pwaState.isInstalled;
  }
  const offEl = $('pwa-offline-status');
  if (offEl) {
    const buildSuffix = activeBuildVersion ? ` · ${activeBuildVersion}` : '';
    if (!pwaState.isOnline) {
      offEl.textContent = t('pwaOfflineActive') + buildSuffix;
    } else if (pwaState.offlineProgress?.ready) {
      offEl.textContent = t('pwaOfflineReady', {
        cached: pwaState.offlineProgress.cached,
        total: pwaState.offlineProgress.total
      }) + buildSuffix;
    } else if (pwaState.offlineProgress?.total > 0) {
      const pct = Math.round((pwaState.offlineProgress.cached / pwaState.offlineProgress.total) * 100);
      offEl.textContent = t('pwaOfflineCaching', { pct });
    } else {
      offEl.textContent = t('pwaOfflineOnline') + buildSuffix;
    }
  }
  fit();
}

pwa = createPwaController({
  isSafeToNotifyUpdate: () => !active() && !storyOpen && !updateBannerDismissed,
  onStateChange: syncPwaUI,
  onUpdateReady: () => {
    if (!active() && !storyOpen && !updateBannerDismissed) {
      $('pwa-update-banner').hidden = false;
    }
  }
});

for (const btn of document.querySelectorAll('[data-pwa-install]')) {
  btn.onclick = async () => {
    music.playUI('click');
    const res = await pwa.triggerInstall();
    if (res.status === 'accepted') {
      showFullscreenNotice(t('pwaInstalledNotice'));
    } else if (res.status === 'ios-guide' || res.status === 'manual-guide') {
      openPwaGuideModal(res.status);
    }
  };
}

$('pwa-update-apply').onclick = () => {
  $('pwa-update-text').textContent = t('pwaUpdateApplying');
  $('pwa-update-apply').disabled = true;
  if (!pwa.applyPendingUpdate()) {
    window.location.reload();
  }
};

$('pwa-update-later').onclick = () => {
  updateBannerDismissed = true;
  $('pwa-update-banner').hidden = true;
};

$('pwa-check-update').onclick = async () => {
  const statusEl = $('pwa-offline-status');
  if (!navigator.onLine) {
    if (statusEl) statusEl.textContent = t('pwaUpdateOffline');
    return;
  }
  if (statusEl) statusEl.textContent = t('pwaUpdateChecking');
  const found = await pwa.checkForUpdate(true);
  if (found || pwa.getState().updateAvailable) {
    updateBannerDismissed = false;
    if (statusEl) statusEl.textContent = t('pwaUpdateFound');
    if (!active()) $('pwa-update-banner').hidden = false;
  } else {
    if (statusEl) statusEl.textContent = t('pwaUpdateLatest') + (activeBuildVersion ? ` · ${activeBuildVersion}` : '');
  }
};

// Save Data Export / Import (protects progress across iOS Safari <-> PWA and devices)
$('save-export-btn').onclick = async () => {
  const statusEl = $('save-backup-status');
  try {
    const payload = exportSaveBackup(progress);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'street-jam-save.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(payload).catch(() => {});
    }
    if (statusEl) statusEl.textContent = t('saveExportDone');
  } catch {
    if (statusEl) statusEl.textContent = t('saveExportFail');
  }
};

$('save-import-btn').onclick = () => {
  $('save-import-file').value = '';
  $('save-import-file').click();
};

$('save-import-file').addEventListener('change', async e => {
  const file = e.target.files?.[0];
  const statusEl = $('save-backup-status');
  if (!file) return;
  try {
    const text = await file.text();
    const restoredSave = importSaveBackup(text);
    if (!restoredSave) {
      if (statusEl) statusEl.textContent = t('saveImportInvalid');
      return;
    }
    for (const k of Object.keys(records)) delete records[k];
    Object.assign(records, restoredSave.records);
    Object.assign(settings, restoredSave.settings);
    progress.story = sanitizeStoryState(restoredSave.story);
    progress.muted = restoredSave.muted;
    if (restoredSave.lang) {
      progress.lang = restoredSave.lang;
      setLang(restoredSave.lang, { silent: true });
    }
    music.mute(progress.muted);
    music.setMix(settings);
    muteLabel();
    applyStaticTranslations();
    syncCalibUI();
    syncTitleStoryButtons();
    persist();
    if (state.mode === 'select') selectStage(selected);
    if (statusEl) statusEl.textContent = t('saveImportDone');
  } catch {
    if (statusEl) statusEl.textContent = t('saveImportFail');
  }
});

// --- Bilingual UI Synchronization & Language Switcher ---
function applyStaticTranslations() {
  const lang = getLang();
  document.documentElement.lang = lang;
  document.title = t('docTitle');
  const setMeta = (selector, val) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', val);
  };
  setMeta('meta[name="description"]', t('docDescription'));
  setMeta('meta[property="og:title"]', t('docTitle'));
  setMeta('meta[property="og:description"]', t('docDescription'));
  setMeta('meta[name="apple-mobile-web-app-title"]', t('appTitleShort'));

  const setText = (id, key) => { const el = $(id); if (el) el.textContent = t(key); };
  const setHtml = (id, key) => { const el = $(id); if (el) el.innerHTML = t(key); };
  const setAttr = (id, attr, key) => { const el = $(id); if (el) el.setAttribute(attr, t(key)); };

  // Canvas & Topbar
  setAttr('street', 'aria-label', 'canvasAria');
  $('district').textContent = state.mode === 'title' ? t('districtTitle') : areas[state.stage.area].name;
  setText('audition-btn', 'auditionBtn');
  setAttr('audition-btn', 'title', 'auditionTitle');
  setText('calib-btn', 'calibBtn');
  setAttr('calib-btn', 'title', 'calibTitle');
  setAttr('guide-toggle', 'title', 'guideTitle');
  syncGuideToggleLabel();
  setAttr('pause-btn', 'aria-label', 'pauseAria');
  setAttr('pause-btn', 'title', 'pauseTitle');
  setAttr('mute', 'title', 'muteTitle');
  syncFullscreenUI();

  // Language switcher active state
  for (const btn of document.querySelectorAll('[data-lang-btn]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.langBtn === lang));
  }
  setAttr('title-lang-switch', 'aria-label', 'langSwitchAria');
  setAttr('calib-lang-switch', 'aria-label', 'langSwitchAria');

  // Title screen
  setAttr('title', 'aria-label', 'titleAria');
  setHtml('title-edition', 'titleEdition');
  setHtml('title-heading', 'titleHeadingHtml');
  setText('title-tagline', 'titleTagline');
  setHtml('title-copy', 'titleCopyHtml');
  setHtml('start', 'titlePlayHtml');
  setText('title-prologue-btn', 'titlePrologue');
  setText('title-ending-btn', 'titleEnding');
  setText('pwa-install-label', 'titleInstall');
  setAttr('pwa-install-btn', 'title', 'titleInstallTitle');
  setText('controls-heading', 'controlsHeading');
  setText('ctrl-arrows-text', 'ctrlArrows');
  setText('ctrl-space-text', 'ctrlSpace');
  setText('ctrl-calib-key', 'ctrlCalibKey');
  setText('ctrl-calib-text', 'ctrlCalib');
  setText('ctrl-touch-text', 'ctrlTouch');

  // Stage select
  setAttr('select', 'aria-label', 'selectAria');
  setText('select-heading', 'selectTitle');
  setAttr('area-tabs', 'aria-label', 'areaNavAria');
  setAttr('stage-list', 'aria-label', 'stageListAria');
  setText('back-title', 'backTitle');
  setText('open-story-archive', 'storyReplayBtn');

  // Route select
  setAttr('route-select', 'aria-label', 'routeSelectAria');
  setHtml('route-heading', 'routeHeadingHtml');
  setText('route-sub', 'routeSub');
  setAttr('route-cards', 'aria-label', 'routeListAria');
  setText('route-key-hint', 'routeKeyHint');

  // HUD & Dev Overlay
  setAttr('hud', 'aria-label', 'hudAria');
  setHtml('hud-logo', 'hudLogoHtml');
  setText('skip-finale', 'skipFinale');
  setAttr('wave-dock', 'aria-label', 'waveDockAria');
  setAttr('orb-0', 'aria-label', 'orbLeftAria');
  setAttr('orb-1', 'aria-label', 'orbDownAria');
  setAttr('orb-2', 'aria-label', 'orbSpaceAria');
  setAttr('orb-3', 'aria-label', 'orbUpAria');
  setAttr('orb-4', 'aria-label', 'orbRightAria');
  setAttr('dev-overlay', 'aria-label', 'devOverlayAria');
  const devModesEl = document.querySelector('.dev-modes');
  if (devModesEl) devModesEl.setAttribute('aria-label', t('devModesAria'));
  const devMap = { manual: 'devManual', auto: 'devAuto', backing: 'devBacking', 'mute-player': 'devMutePlayer' };
  for (const btn of document.querySelectorAll('.dev-pill[data-dev-mode]')) {
    const k = devMap[btn.dataset.devMode];
    if (k) btn.textContent = t(k);
  }
  setText('dev-metro', 'devMetro');

  // Pause
  setAttr('pause', 'aria-label', 'pauseScreenAria');
  setHtml('pause-resume', 'pauseResumeHtml');
  setText('pause-calib', 'pauseCalib');
  setText('pause-retry', 'pauseRetry');
  setText('pause-map', 'pauseMap');

  // Results
  setAttr('results', 'aria-label', 'resultsAria');
  setText('retry', 'resultRetry');
  setText('result-map', 'resultStageSelect');

  // Ending
  setAttr('ending', 'aria-label', 'endingAria');
  setHtml('ending-summary', 'endingSummaryHtml');
  setText('ending-replay-btn', 'endingReplayBtn');
  setText('ending-title', 'endingTitleBtn');
  setHtml('ending-map', 'endingMapHtml');

  // Story overlay & archive
  setAttr('story-overlay', 'aria-label', 'storyOverlayAria');
  setText('story-skip', 'storySkip');
  setText('story-card-hint', 'storyCardHint');
  setText('story-dialogue-hint', 'storyDialogueHint');
  setAttr('story-archive-modal', 'aria-label', 'storyArchiveAria');
  setText('story-archive-heading', 'storyArchiveTitle');
  setText('story-archive-close', 'storyArchiveClose');
  setText('story-archive-lead', 'storyArchiveLead');

  // Calibration & Settings modal
  setAttr('calib-modal', 'aria-label', 'calibModalAria');
  setText('calib-modal-kicker', 'calibModalKicker');
  setText('calib-modal-title', 'calibModalTitle');
  setText('calib-close', 'calibClose');
  setText('calib-lang-title', 'calibLangTitle');
  setText('calib-lang-hint', 'calibLangHint');
  setText('calib-timing-title', 'calibTimingTitle');
  setText('calib-judge-label', 'calibJudgeLabel');
  setText('calib-judge-hint', 'calibJudgeHint');
  setText('calib-visual-label', 'calibVisualLabel');
  setText('calib-visual-hint', 'calibVisualHint');
  setText('calib-tap-toggle', calibMetroTimer ? 'calibTapStop' : 'calibTapStart');
  setText('calib-tap-pad', 'calibTapPad');
  if (!calibMetroTimer && calibDeltas.length === 0) setText('calib-tap-status', 'calibTapIdle');
  setText('calib-apply-suggest', 'calibApplySuggest');
  setText('calib-reset', 'calibReset');
  setText('calib-volume-title', 'calibVolumeTitle');
  setText('calib-vol-master-label', 'calibVolMaster');
  setText('calib-vol-bgm-label', 'calibVolBgm');
  setText('calib-vol-player-label', 'calibVolPlayer');
  setText('calib-vol-sfx-label', 'calibVolSfx');
  setText('calib-pwa-title', 'calibPwaTitle');
  setText('calib-install-btn', 'calibPwaInstall');
  setText('pwa-check-update', 'calibPwaCheckUpdate');
  setText('calib-save-title', 'calibSaveTitle');
  setText('save-backup-status', 'calibSaveAuto');
  setText('save-export-btn', 'calibSaveExport');
  setText('save-import-btn', 'calibSaveImport');
  setText('calib-save-hint', 'calibSaveHint');

  // Audition modal (?test=1)
  setAttr('audition-modal', 'aria-label', 'audModalAria');
  setText('aud-close', 'audClose');
  setText('aud-stage-label', 'audStageLabel');
  setText('aud-route-label', 'audRouteLabel');
  setText('aud-mix-label', 'audMixLabel');
  setText('aud-opt-full', 'audMixFull');
  setText('aud-opt-backing', 'audMixBacking');
  setText('aud-opt-player', 'audMixPlayer');
  setText('aud-play-toggle', audPlaying ? 'audPause' : 'audPlay');
  setText('aud-stop', 'audStop');
  setText('aud-sections-label', 'audSectionJump');
  setText('aud-mixer-label', 'audMixerLabel');
  setText('aud-reset-mixer', 'audResetMixer');

  // PWA modal & notices & footer
  setAttr('pwa-install-modal', 'aria-label', 'pwaModalAria');
  setText('pwa-guide-edition', 'pwaModalEdition');
  setText('pwa-guide-close', 'pwaModalClose');
  setText('pwa-guide-note', 'pwaModalNote');
  setText('pwa-update-text', 'pwaUpdateReady');
  setText('pwa-update-apply', 'pwaUpdateNow');
  setText('pwa-update-later', 'pwaUpdateLater');
  setText('offline-badge-text', 'pwaOfflineBadge');
  setText('footer-brand-name', 'footerBrandName');
}

function switchLanguage(nextLang) {
  const normalized = setLang(nextLang);
  progress.lang = normalized;
  persist();
  music.playUI('click');
  applyStaticTranslations();
  syncCalibUI();
  if (pwa) syncPwaUI(pwa.getState());
  if (state.mode === 'select') selectStage(selected);
  if (state.mode === 'route-select') {
    const songMeta = getSongMeta(state.stage.number);
    const sep = normalized !== 'ja' ? ' · ' : ' ／ ';
    $('route-stage-meta').textContent = `STAGE ${stageNo(state.stage.number)}${sep}${state.stage.name}${sep}♪ ${songMeta.title} (${formatClock(songMeta.durationSec)})`;
    renderRouteCards(state.stage, routeFocusIndex);
  }
  if (state.mode === 'play') {
    $('hud-stage').textContent = state.selectedRoute
      ? `STAGE ${stageNo(state.stage.number)} - ${state.stage.name} (${getRouteText(state.stage, state.selectedRoute).shortName})`
      : `STAGE ${stageNo(state.stage.number)} - ${state.stage.name}`;
    lastUI = '';
    lastPromptKey = '';
    updateUI(state);
    if (manualPause) setManualPause(true);
  }
  if (state.mode === 'results' && lastResultViewArgs) {
    renderResultsPanel(lastResultViewArgs);
  }
  if (state.mode === 'ending') {
    $('ending-progress').textContent = t('endingProgress', { count: Object.values(records).filter(r => r.clear).length });
  }
  if (storyArchiveOpen) openStoryArchiveModal();
  if (pwaGuideOpen) openPwaGuideModal(pwaGuideKind);
  if (auditionOpen) {
    const curStage = $('aud-stage-select').value || selected.number;
    const curRoute = $('aud-route-select').value || null;
    initAuditionControls();
    loadAuditionChart(curStage, curRoute);
  }
  fit();
}

for (const btn of document.querySelectorAll('[data-lang-btn]')) {
  btn.onclick = e => {
    switchLanguage(btn.dataset.langBtn);
    e.currentTarget.blur();
  };
}

// Fetch build version from pwa-assets.json for unambiguous build identification even before SW activates
fetch('./pwa-assets.json', { cache: 'no-store' })
  .then(r => (r.ok ? r.json() : null))
  .then(data => {
    if (data?.version) {
      syncBuildVersionBadge(data.version);
      if (pwa) syncPwaUI(pwa.getState());
    }
  })
  .catch(() => {});

syncBuildVersionBadge(null);
applyStaticTranslations();
window.__streetJamViewport = { BASE_WIDTH, BASE_HEIGHT, clientToStagePoint, getScale: () => currentStageScale };
pwa.init();
show('title');
requestAnimationFrame(frame);
