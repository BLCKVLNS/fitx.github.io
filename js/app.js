'use strict';

const STORAGE_KEY = 'fitness_pwa_v2';

const MUSCLE_LABELS = {
  legs: 'Ноги',
  back: 'Спина',
  chest: 'Грудь',
  shoulders: 'Плечи',
  arms: 'Руки',
  core: 'Кор'
};

const EQUIP_LABELS = {
  free_weight: 'Свободный вес',
  machine: 'Тренажёр / блок',
  bodyweight: 'Свой вес'
};

const ACTIVITY_LABELS = {
  walk: 'Ходьба',
  run: 'Бег',
  bike: 'Велосипед',
  cardio: 'Кардио в зале',
  other: 'Другое'
};

const ZONE_META = {
  green: { label: 'Зелёный', short: 'Полный план', cls: 'green', dot: 'dot-green', badge: 'badge-green', color: '#30d158' },
  yellow: { label: 'Жёлтый', short: 'Щадящий объём', cls: 'yellow', dot: 'dot-yellow', badge: 'badge-yellow', color: '#ffd60a' },
  red: { label: 'Красный', short: 'Восстановление', cls: 'red', dot: 'dot-red', badge: 'badge-red', color: '#ff453a' }
};

/* Unified SVG Icon Set (SF Symbols / Lucide inspired) */
const ICONS = {
  settings: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  close: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
  check: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg>`,
  swap: `<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>`,
  timer: `<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5"/><path d="M9 2h6"/></svg>`,
  edit: `<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
  plus: `<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
  minus: `<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12h14"/></svg>`,
  arrowUp: `<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>`,
  arrowDown: `<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
  chevronRight: `<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
  play: `<svg class="ico ico-sm" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4.8v14.4a1 1 0 0 0 1.52.85l11.6-7.2a1 1 0 0 0 0-1.7L7.52 3.95A1 1 0 0 0 6 4.8Z"/></svg>`,
  search: `<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
  flame: `<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c4 0 7-2.9 7-7 0-4.3-3.2-6.8-4.8-9.8-.5 1.9-1.5 3-2.5 3.6.2-2.8-1.4-5.4-3.7-6.8-.1 3-2.9 5.5-2.9 10.6 0 5.2 2.8 9.4 6.9 9.4Z"/></svg>`,
  scale: `<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 10a4 4 0 0 1 8 0"/><path d="M12 10l1.5-2"/></svg>`,
  route: `<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H13a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h4.5"/></svg>`,
  dumbbell: `<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5v11"/><path d="M17.5 6.5v11"/><path d="M3 9.5v5"/><path d="M21 9.5v5"/><path d="M6.5 12h11"/></svg>`,
  bell: `<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>`,
  download: `<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg>`,
  upload: `<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/></svg>`,
  trash: `<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
  rotateCcw: `<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>`,
  history: `<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg>`,
  layers: `<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`
};

let seedData = null; // загружается из ./data/program.json

/* ---- Date & Utility Helpers ---- */
function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function esc(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function localIso(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function todayStr(offsetDays = 0) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + offsetDays);
  return localIso(d);
}

function startOfWeekStr() {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  const day = d.getDay(); // 0=Sun, 1=Mon
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return localIso(d);
}

function addDaysIso(iso, days) {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1, 12, 0, 0, 0);
  dt.setDate(dt.getDate() + days);
  return localIso(dt);
}

function fmtShortDate(iso) {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
  return `${d} ${months[(m || 1) - 1]}`;
}

function fmtTodayEyebrow() {
  const d = new Date();
  const days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
  const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]}`;
}

function fmtClock(totalSec) {
  const s = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

function fmtDurationMin(sec) {
  return `${Math.max(1, Math.round((sec || 0) / 60))} мин`;
}

function numParse(val, fallback = 0) {
  if (typeof val === 'number') return Number.isFinite(val) ? val : fallback;
  const cleaned = String(val || '').replace(',', '.').trim();
  if (!cleaned) return fallback;
  const n = parseFloat(cleaned);
  return Number.isFinite(n) ? n : fallback;
}

function roundToStep(val, step) {
  const st = step > 0 ? step : 2.5;
  const res = Math.round(val / st) * st;
  return Math.max(st, Math.round(res * 100) / 100);
}

function uid(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

function parseRepRange(rangeStr) {
  const m = String(rangeStr || '8-12').match(/(\d+)\D*(\d+)?/);
  if (!m) return { min: 8, max: 12 };
  const min = parseInt(m[1], 10);
  const max = m[2] ? parseInt(m[2], 10) : min;
  return { min, max };
}

/* ---- Demo Seed Builder ---- */
function buildDemoHistory() {
  const workouts = [
    {
      id: 'w_demo_1',
      date: todayStr(-9),
      templateId: 'tpl_a',
      durationSec: 3360,
      readiness: { sleep: 3, energy: 2, body: 3, heavyYesterday: false, score: 8, zone: 'green' },
      entries: [
        { exerciseId: 'leg_press', note: 'спинка 3', sets: [{ weight: 100, reps: 10, done: true }, { weight: 100, reps: 9, done: true }, { weight: 100, reps: 9, done: true }] },
        { exerciseId: 'bench_press', note: 'пауза внизу', sets: [{ weight: 60, reps: 10, done: true }, { weight: 60, reps: 9, done: true }, { weight: 60, reps: 8, done: true }, { weight: 60, reps: 8, done: true }] },
        { exerciseId: 'lat_pulldown', note: 'широкий хват', sets: [{ weight: 45, reps: 12, done: true }, { weight: 45, reps: 11, done: true }, { weight: 45, reps: 10, done: true }] },
        { exerciseId: 'seated_leg_curl', note: '', sets: [{ weight: 35, reps: 12, done: true }, { weight: 35, reps: 11, done: true }, { weight: 35, reps: 10, done: true }] },
        { exerciseId: 'lateral_raise', note: 'вес 1 гантели', sets: [{ weight: 7.5, reps: 15, done: true }, { weight: 7.5, reps: 14, done: true }, { weight: 7.5, reps: 12, done: true }] },
        { exerciseId: 'tricep_pushdown', note: '', sets: [{ weight: 25, reps: 12, done: true }, { weight: 25, reps: 12, done: true }, { weight: 25, reps: 11, done: true }] },
        { exerciseId: 'standing_calf_raise', note: '', sets: [{ weight: 50, reps: 15, done: true }, { weight: 50, reps: 14, done: true }, { weight: 50, reps: 14, done: true }] }
      ]
    },
    {
      id: 'w_demo_2',
      date: todayStr(-7),
      templateId: 'tpl_b',
      durationSec: 3000,
      readiness: { sleep: 2, energy: 2, body: 2, heavyYesterday: false, score: 6, zone: 'yellow' },
      entries: [
        { exerciseId: 'rdl_dumbbell', note: '1 гантель', sets: [{ weight: 20, reps: 10, done: true }, { weight: 20, reps: 9, done: true }, { weight: 20, reps: 9, done: true }] },
        { exerciseId: 'incline_chest_machine', note: 'сиденье 4', sets: [{ weight: 40, reps: 11, done: true }, { weight: 40, reps: 10, done: true }] },
        { exerciseId: 'seated_cable_row', note: '', sets: [{ weight: 45, reps: 11, done: true }, { weight: 45, reps: 10, done: true }, { weight: 45, reps: 10, done: true }] },
        { exerciseId: 'db_overhead_press', note: '1 гантель', sets: [{ weight: 14, reps: 10, done: true }, { weight: 14, reps: 9, done: true }] },
        { exerciseId: 'db_bicep_curl', note: '1 гантель', sets: [{ weight: 10, reps: 12, done: true }, { weight: 10, reps: 11, done: true }, { weight: 10, reps: 10, done: true }] },
        { exerciseId: 'cable_crunch', note: '', sets: [{ weight: 30, reps: 15, done: true }, { weight: 30, reps: 14, done: true }, { weight: 30, reps: 13, done: true }] }
      ]
    },
    {
      id: 'w_demo_3',
      date: todayStr(-4),
      templateId: 'tpl_c',
      durationSec: 3420,
      readiness: { sleep: 3, energy: 3, body: 2, heavyYesterday: false, score: 8, zone: 'green' },
      entries: [
        { exerciseId: 'barbell_squat', note: '', sets: [{ weight: 70, reps: 10, done: true }, { weight: 70, reps: 9, done: true }, { weight: 70, reps: 9, done: true }] },
        { exerciseId: 'incline_db_press', note: '1 гантель', sets: [{ weight: 18, reps: 10, done: true }, { weight: 18, reps: 10, done: true }, { weight: 18, reps: 9, done: true }] },
        { exerciseId: 'one_arm_db_row', note: '', sets: [{ weight: 20, reps: 12, done: true }, { weight: 20, reps: 11, done: true }, { weight: 20, reps: 11, done: true }] },
        { exerciseId: 'close_grip_pulldown', note: '', sets: [{ weight: 47.5, reps: 11, done: true }, { weight: 47.5, reps: 10, done: true }, { weight: 47.5, reps: 10, done: true }] },
        { exerciseId: 'leg_extension', note: '', sets: [{ weight: 40, reps: 14, done: true }, { weight: 40, reps: 13, done: true }, { weight: 40, reps: 12, done: true }] },
        { exerciseId: 'face_pull', note: '', sets: [{ weight: 20, reps: 15, done: true }, { weight: 20, reps: 14, done: true }, { weight: 20, reps: 14, done: true }] },
        { exerciseId: 'hammer_curl', note: '1 гантель', sets: [{ weight: 11.25, reps: 12, done: true }, { weight: 11.25, reps: 11, done: true }, { weight: 11.25, reps: 10, done: true }] }
      ]
    },
    {
      id: 'w_demo_4',
      date: todayStr(-2),
      templateId: 'tpl_a',
      durationSec: 3240,
      readiness: { sleep: 2, energy: 3, body: 2, heavyYesterday: false, score: 7, zone: 'green' },
      entries: [
        { exerciseId: 'leg_press', note: 'спинка 3', sets: [{ weight: 105, reps: 10, done: true }, { weight: 105, reps: 9, done: true }, { weight: 105, reps: 8, done: true }] },
        { exerciseId: 'bench_press', note: 'уверенно', sets: [{ weight: 62.5, reps: 9, done: true }, { weight: 62.5, reps: 9, done: true }, { weight: 62.5, reps: 8, done: true }, { weight: 62.5, reps: 8, done: true }] },
        { exerciseId: 'lat_pulldown', note: 'широкий хват', sets: [{ weight: 47.5, reps: 11, done: true }, { weight: 47.5, reps: 11, done: true }, { weight: 47.5, reps: 10, done: true }] },
        { exerciseId: 'seated_leg_curl', note: '', sets: [{ weight: 37.5, reps: 12, done: true }, { weight: 37.5, reps: 12, done: true }, { weight: 37.5, reps: 11, done: true }] },
        { exerciseId: 'lateral_raise', note: 'вес 1 гантели', sets: [{ weight: 7.5, reps: 15, done: true }, { weight: 7.5, reps: 15, done: true }, { weight: 7.5, reps: 15, done: true }] },
        { exerciseId: 'tricep_pushdown', note: '', sets: [{ weight: 27.5, reps: 11, done: true }, { weight: 27.5, reps: 10, done: true }, { weight: 27.5, reps: 10, done: true }] },
        { exerciseId: 'standing_calf_raise', note: '', sets: [{ weight: 55, reps: 14, done: true }, { weight: 55, reps: 13, done: true }, { weight: 55, reps: 13, done: true }] }
      ]
    }
  ];

  const extraActivities = [
    { id: 'act_demo_1', date: todayStr(-3), type: 'walk', minutes: 45, distanceKm: 3.8, activeKcal: 240 },
    { id: 'act_demo_2', date: todayStr(-1), type: 'bike', minutes: 65, distanceKm: 18.2, activeKcal: 640 }
  ];

  const bodyMetrics = [
    { id: 'm_demo_1', date: todayStr(-28), weightKg: 80.4, waistCm: 87.5, chestCm: 100.5, thighCm: 57.5, armCm: 35.0 },
    { id: 'm_demo_2', date: todayStr(-21), weightKg: 80.0, waistCm: 87.0, chestCm: 100.6, thighCm: 57.5, armCm: 35.1 },
    { id: 'm_demo_3', date: todayStr(-14), weightKg: 79.6, waistCm: 86.6, chestCm: 100.8, thighCm: 57.4, armCm: 35.2 },
    { id: 'm_demo_4', date: todayStr(-7), weightKg: 79.3, waistCm: 86.3, chestCm: 101.0, thighCm: 57.3, armCm: 35.3 },
    { id: 'm_demo_5', date: todayStr(0), weightKg: 79.0, waistCm: 86.0, chestCm: 101.0, thighCm: 57.2, armCm: 35.4 }
  ];

  return { workouts, extraActivities, bodyMetrics };
}

function createInitialState(withDemo = true) {
  const demo = withDemo ? buildDemoHistory() : { workouts: [], extraActivities: [], bodyMetrics: [] };
  return {
    version: 1,
    isDemo: withDemo,
    settings: { weeklyMinutesGoal: 180, ...clone(seedData.settings) },
    exercises: clone(seedData.exercises),
    templates: clone(seedData.templates),
    workouts: demo.workouts,
    extraActivities: demo.extraActivities,
    bodyMetrics: demo.bodyMetrics,
    activeWorkout: null,
    restTimer: null
  };
}

function normalizeState(raw) {
  const base = createInitialState(false);
  if (!raw || typeof raw !== 'object') return base;
  const rawExercises = Array.isArray(raw.exercises) && raw.exercises.length
    ? raw.exercises
    : clone(seedData.exercises);
  const exercises = rawExercises.map(ex => {
    if (Array.isArray(ex.alternatives)) return ex;
    const def = seedData.exercises.find(d => d.id === ex.id);
    return {
      ...ex,
      alternatives: def && Array.isArray(def.alternatives) ? clone(def.alternatives) : []
    };
  });
  return {
    version: 1,
    isDemo: Boolean(raw.isDemo),
    settings: { weeklyMinutesGoal: 180, ...clone(seedData.settings), ...(raw.settings || {}) },
    exercises,
    templates: Array.isArray(raw.templates) && raw.templates.length ? raw.templates : clone(seedData.templates),
    workouts: Array.isArray(raw.workouts) ? raw.workouts : [],
    extraActivities: Array.isArray(raw.extraActivities) ? raw.extraActivities : [],
    bodyMetrics: Array.isArray(raw.bodyMetrics) ? raw.bodyMetrics : [],
    activeWorkout: raw.activeWorkout || null,
    restTimer: raw.restTimer || null
  };
}

function loadState() {
  try {
    const str = localStorage.getItem(STORAGE_KEY);
    if (!str) {
      const fresh = createInitialState(true);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      return fresh;
    }
    return normalizeState(JSON.parse(str));
  } catch (err) {
    return createInitialState(true);
  }
}

let state = null;
let ui = {
  tab: 'today',
  progressSub: 'body',
  planSub: 'templates',
  strengthExId: '',
  exerciseSearch: '',
  muscleFilter: 'all',
  modal: null,
  lastFinishedNotice: null
};

function saveState() {
  if (!state) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    toast('Не удалось сохранить в память браузера');
  }
}

/* ---- Toast ---- */
let toastTimer = null;
function toast(msg) {
  const root = document.getElementById('toast-root');
  if (!root) return;
  root.innerHTML = `<div class="toast">${esc(msg)}</div>`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { root.innerHTML = ''; }, 2400);
}

/* ---- Audio & Vibration & Wake Lock ---- */
let audioCtx = null;
function unlockAudio() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  } catch (e) {}
}

function playChime() {
  try {
    unlockAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    [880, 1174.66].forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.16);
      gain.gain.setValueAtTime(0.001, now + i * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.18, now + i * 0.16 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.16 + 0.25);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + i * 0.16);
      osc.stop(now + i * 0.16 + 0.28);
    });
  } catch (e) {}
}

function triggerAlert() {
  playChime();
  try {
    if (navigator.vibrate) navigator.vibrate([150, 80, 150]);
  } catch (e) {}
}

let wakeLockSentinel = null;
async function syncWakeLock() {
  const shouldLock = Boolean(state && state.activeWorkout && state.settings.keepScreenAwake && 'wakeLock' in navigator);
  if (shouldLock && !wakeLockSentinel && document.visibilityState === 'visible') {
    try {
      wakeLockSentinel = await navigator.wakeLock.request('screen');
      wakeLockSentinel.addEventListener('release', () => { wakeLockSentinel = null; });
    } catch (e) {}
  } else if (!shouldLock && wakeLockSentinel) {
    try {
      await wakeLockSentinel.release();
    } catch (e) {}
    wakeLockSentinel = null;
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    syncWakeLock();
    tickTimers();
  }
});

/* ---- Domain Helpers ---- */
function getExercise(id) {
  return state.exercises.find(e => e.id === id) || null;
}

function resolveEntryExercise(entry) {
  const catalogEx = getExercise(entry.exerciseId);
  if (catalogEx) return catalogEx;
  if (entry.customName) {
    return {
      id: entry.exerciseId,
      name: entry.customName,
      equipment: entry.customEquipment || 'free_weight',
      muscle: entry.customMuscle || 'core',
      weightStep: Number(entry.weightStep) || 2.5,
      restSec: Number(entry.restSec) || state.settings.defaultRestSec || 90,
      isCompound: Boolean(entry.isCompound),
      alternatives: []
    };
  }
  return null;
}

function getTemplate(id) {
  return state.templates.find(t => t.id === id) || null;
}

function getLastEntry(exerciseId) {
  const sorted = [...state.workouts].sort((a, b) => b.date.localeCompare(a.date));
  for (const w of sorted) {
    const entry = (w.entries || []).find(en => en.exerciseId === exerciseId && (en.sets || []).some(s => s.done));
    if (entry) return { date: w.date, entry };
  }
  return null;
}

function getNextTemplate() {
  if (!state.templates.length) return null;
  if (!state.workouts.length) return state.templates[0];
  const latest = [...state.workouts].sort((a, b) => b.date.localeCompare(a.date))[0];
  const idx = state.templates.findIndex(t => t.id === latest.templateId);
  if (idx === -1) return state.templates[0];
  return state.templates[(idx + 1) % state.templates.length];
}

function getYesterdayKcal() {
  const y = todayStr(-1);
  return state.extraActivities
    .filter(a => a.date === y)
    .reduce((sum, a) => sum + (Number(a.activeKcal) || 0), 0);
}

function getWeeklyStats() {
  const start = startOfWeekStr();
  const end = todayStr(0);
  const workouts = state.workouts.filter(w => w.date >= start && w.date <= end);
  const activities = state.extraActivities.filter(a => a.date >= start && a.date <= end);
  const activeKcal = activities.reduce((s, a) => s + (Number(a.activeKcal) || 0), 0);
  const minutes = activities.reduce((s, a) => s + (Number(a.minutes) || 0), 0);
  const distanceKm = activities.reduce((s, a) => s + (Number(a.distanceKm) || 0), 0);

  const muscles = { legs: 0, back: 0, chest: 0, shoulders: 0, arms: 0, core: 0 };
  workouts.forEach(w => {
    (w.entries || []).forEach(en => {
      const ex = resolveEntryExercise(en);
      if (!ex) return;
      const doneCount = (en.sets || []).filter(s => s.done).length;
      muscles[ex.muscle] = (muscles[ex.muscle] || 0) + doneCount;
    });
  });

  return { workouts, activities, strengthCount: workouts.length, activeKcal, minutes, distanceKm, muscles };
}

function computeReadinessZone(score) {
  if (score >= 7) return 'green';
  if (score >= 5) return 'yellow';
  return 'red';
}

function calcZoneDescription(zone, template) {
  if (!template) return '';
  if (zone === 'green') {
    return 'Полный шаблон (100% подходов). Ориентир — прошлый рабочий вес или шаг прогрессии (+повтор / +шаг веса).';
  }
  if (zone === 'yellow') {
    const cutCount = template.items.filter(it => {
      const ex = getExercise(it.exerciseId);
      return ex && ex.isCompound && it.sets >= 3;
    }).length;
    return `Щадящий объём: снимаем 1 рабочий подход в ${cutCount} базовых упражнениях. Вес прежний, оставьте 1–2 повтора в запасе.`;
  }
  return 'Восстановительный режим: по 2 лёгких подхода с весом −20% от прошлого раза и отдыхом +30 сек. Можно заменить на 30 мин кардио.';
}

function buildGreenHint(last, ex, repRange) {
  if (!last || !last.entry.sets.length) return 'Первый раз: выберите вес с запасом 2 повтора.';
  const doneSets = last.entry.sets.filter(s => s.done);
  if (!doneSets.length) return '';
  const { max } = parseRepRange(repRange);
  const topWeight = Math.max(...doneSets.map(s => Number(s.weight) || 0));
  const allHitTop = doneSets.every(s => Number(s.reps) >= max && Number(s.weight) === topWeight);
  if (allHitTop && topWeight > 0) {
    const nextW = Math.round((topWeight + (ex.weightStep || 2.5)) * 100) / 100;
    return `Прошлый раз закрыт на максимум — попробуйте ${nextW} кг`;
  }
  return `Цель: повторить ${topWeight} кг и добавить +1 повтор`;
}

function startWorkoutFromTemplate(templateId, readiness) {
  const tpl = getTemplate(templateId);
  if (!tpl) return;
  const zone = readiness.zone || 'green';
  const entries = tpl.items.map(item => {
    const ex = getExercise(item.exerciseId);
    if (!ex) return null;
    const last = getLastEntry(ex.id);
    const lastDone = last ? last.entry.sets.filter(s => s.done) : [];
    const baseWeight = lastDone.length ? Number(lastDone[0].weight) || 0 : (ex.equipment === 'free_weight' ? 10 : 25);
    const { min } = parseRepRange(item.repRange);

    let setCount = Number(item.sets) || 3;
    let targetRest = Number(ex.restSec) || Number(state.settings.defaultRestSec) || 90;
    let targetHint = '';

    if (zone === 'green') {
      targetHint = buildGreenHint(last, ex, item.repRange);
    } else if (zone === 'yellow') {
      if (ex.isCompound && setCount >= 3) setCount -= 1;
      targetHint = ex.isCompound ? 'Жёлтый режим: −1 подход, запас 1–2 повт.' : 'Жёлтый режим: запас 1–2 повт.';
    } else {
      setCount = 2;
      targetRest += 30;
      targetHint = lastDone.length ? 'Красный режим: лёгкий вес −20%, отдых +30 с' : 'Красный режим: 2 лёгких подхода';
    }

    const sets = [];
    for (let i = 0; i < setCount; i++) {
      const prevSet = lastDone[i] || lastDone[lastDone.length - 1];
      const w = zone === 'red'
        ? (baseWeight > 0 ? roundToStep(baseWeight * 0.8, ex.weightStep) : 0)
        : (prevSet ? Number(prevSet.weight) || baseWeight : baseWeight);
      const r = prevSet ? Number(prevSet.reps) || min : min;
      sets.push({ weight: w, reps: r, done: false });
    }

    return {
      exerciseId: ex.id,
      repRange: item.repRange || '8-12',
      restSec: targetRest,
      hint: targetHint,
      note: last ? (last.entry.note || '') : '',
      sets
    };
  }).filter(Boolean);

  state.activeWorkout = {
    id: uid('w'),
    templateId: tpl.id,
    templateName: tpl.name,
    startedAt: Date.now(),
    date: todayStr(0),
    readiness,
    entries
  };
  state.restTimer = null;
  ui.modal = null;
  ui.tab = 'gym';
  unlockAudio();
  saveState();
  syncWakeLock();
  render();
  toast(`Старт: ${ZONE_META[zone].label} режим`);
}

/* ---- Apple Fitness Ring & Gauge Builders ---- */
function renderNestedRings(strengthRatio, kcalRatio, minRatio) {
  const rings = [
    { r: 60, ratio: strengthRatio, grad: 'grad-move', track: 'rgba(250, 17, 79, 0.22)' },
    { r: 44, ratio: kcalRatio, grad: 'grad-exercise', track: 'rgba(146, 232, 42, 0.20)' },
    { r: 28, ratio: minRatio, grad: 'grad-stand', track: 'rgba(0, 245, 234, 0.20)' }
  ];

  const paths = rings.map(item => {
    const c = 2 * Math.PI * item.r;
    const clamped = Math.max(0, Math.min(1, item.ratio));
    const offset = c * (1 - clamped);
    return `
      <circle cx="74" cy="74" r="${item.r}" fill="none" stroke="${item.track}" stroke-width="13"/>
      ${clamped > 0 ? `<circle class="ring-progress" cx="74" cy="74" r="${item.r}" fill="none" stroke="url(#${item.grad})" stroke-width="13" stroke-linecap="round" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}"/>` : ''}
    `;
  }).join('');

  return `
    <svg viewBox="0 0 148 148" width="148" height="148" style="transform:rotate(-90deg);overflow:visible">
      <defs>
        <linearGradient id="grad-move" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fa114f"/>
          <stop offset="100%" stop-color="#ff5e7e"/>
        </linearGradient>
        <linearGradient id="grad-exercise" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#76d814"/>
          <stop offset="100%" stop-color="#c6ff3c"/>
        </linearGradient>
        <linearGradient id="grad-stand" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#00c7ff"/>
          <stop offset="100%" stop-color="#00f5ea"/>
        </linearGradient>
      </defs>
      ${paths}
    </svg>
  `;
}

function renderWeekStrip() {
  const start = startOfWeekStr();
  const today = todayStr(0);
  const labels = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  const workoutDays = new Set(state.workouts.map(w => w.date));
  const activityDays = new Set(state.extraActivities.map(a => a.date));

  return `
    <div class="week-strip">
      ${labels.map((lbl, i) => {
        const d = addDaysIso(start, i);
        const hasW = workoutDays.has(d);
        const hasA = activityDays.has(d);
        const isToday = d === today;
        return `
          <div class="week-day ${isToday ? 'today' : ''}">
            <svg viewBox="0 0 28 28" width="26" height="26" style="transform:rotate(-90deg)">
              <circle cx="14" cy="14" r="10.5" fill="none" stroke="${hasW ? '#fa114f' : 'rgba(255,255,255,0.12)'}" stroke-width="3.2"/>
              <circle cx="14" cy="14" r="6" fill="none" stroke="${hasA ? '#92e82a' : 'rgba(255,255,255,0.08)'}" stroke-width="3"/>
            </svg>
            <span class="week-day-label">${lbl}</span>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderReadinessArc(score, zone) {
  const zm = ZONE_META[zone];
  const r = 74;
  const halfC = Math.PI * r;
  const ratio = Math.max(0.08, Math.min(1, score / 9));
  const offset = halfC * (1 - ratio);

  return `
    <div class="arc-wrap">
      <svg viewBox="0 0 200 112" width="200" height="112">
        <path d="M 26 96 A 74 74 0 0 1 174 96" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="14" stroke-linecap="round"/>
        <path class="ring-progress" d="M 26 96 A 74 74 0 0 1 174 96" fill="none" stroke="${zm.color}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${halfC.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}"/>
        <text x="100" y="76" text-anchor="middle" fill="#f5f5f7" font-size="36" font-weight="800" style="font-variant-numeric:tabular-nums">${score}</text>
        <text x="100" y="96" text-anchor="middle" fill="${zm.color}" font-size="12" font-weight="700" letter-spacing="0.06em">${zm.label.toUpperCase()} · ИЗ 9</text>
      </svg>
    </div>
  `;
}

/* ---- Rest Timer (Date.now based, smart DOM updates) ---- */
function startRestTimer(seconds) {
  const sec = Math.max(10, Math.round(seconds || state.settings.defaultRestSec || 90));
  state.restTimer = {
    endTime: Date.now() + sec * 1000,
    totalSec: sec,
    alerted: false
  };
  saveState();
  renderRestDock(true);
}

function adjustRestTimer(deltaSec) {
  if (!state.restTimer) return;
  const now = Date.now();
  const base = Math.max(now, state.restTimer.endTime);
  const nextEnd = base + deltaSec * 1000;
  if (nextEnd <= now) {
    state.restTimer = null;
  } else {
    state.restTimer.endTime = nextEnd;
    state.restTimer.totalSec = Math.max(state.restTimer.totalSec, Math.ceil((nextEnd - now) / 1000));
    state.restTimer.alerted = false;
  }
  saveState();
  renderRestDock();
}

function stopRestTimer() {
  state.restTimer = null;
  saveState();
  renderRestDock(true);
}

function tickTimers() {
  if (!state) return;
  if (state.activeWorkout && ui.tab === 'gym') {
    const el = document.getElementById('workout-clock');
    if (el) {
      el.textContent = fmtClock(Math.floor((Date.now() - state.activeWorkout.startedAt) / 1000));
    }
  }
  if (state.restTimer) {
    const remMs = state.restTimer.endTime - Date.now();
    if (remMs <= 0 && !state.restTimer.alerted) {
      state.restTimer.alerted = true;
      saveState();
      triggerAlert();
    }
    renderRestDock();
  }
}

setInterval(tickTimers, 400);

function renderRestDock(forceRebuild = false) {
  const root = document.getElementById('rest-dock-root');
  if (!state || !state.restTimer) {
    document.body.classList.remove('has-timer');
    if (root.innerHTML !== '') root.innerHTML = '';
    return;
  }
  document.body.classList.add('has-timer');

  const remSec = Math.max(0, Math.ceil((state.restTimer.endTime - Date.now()) / 1000));
  const finished = remSec === 0;
  const total = Math.max(1, state.restTimer.totalSec);
  const ringR = 18;
  const ringC = 2 * Math.PI * ringR;
  const progress = finished ? 1 : Math.min(1, Math.max(0, (total - remSec) / total));
  const offset = ringC * (1 - progress);
  const strokeColor = finished ? '#30d158' : '#a6ff00';

  const existing = root.querySelector('.rest-dock');
  if (!forceRebuild && existing && existing.dataset.finished === String(finished)) {
    const timeEl = document.getElementById('rest-time-val');
    const arcEl = document.getElementById('rest-ring-arc');
    if (timeEl) timeEl.textContent = fmtClock(remSec);
    if (arcEl) {
      arcEl.setAttribute('stroke-dashoffset', offset.toFixed(2));
      arcEl.setAttribute('stroke', strokeColor);
    }
    return;
  }

  root.innerHTML = `
    <div class="rest-dock ${finished ? 'finished' : ''}" data-finished="${finished}">
      <div class="row-between" style="gap:10px">
        <div class="row" style="gap:10px;min-width:0">
          <div class="rest-ring-wrap">
            <svg viewBox="0 0 44 44" width="44" height="44" style="transform:rotate(-90deg)">
              <circle cx="22" cy="22" r="${ringR}" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="4"/>
              <circle id="rest-ring-arc" cx="22" cy="22" r="${ringR}" fill="none" stroke="${strokeColor}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${ringC.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}" style="transition:stroke-dashoffset 0.3s linear"/>
            </svg>
          </div>
          <div style="min-width:0">
            <div style="font-size:10px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:${finished ? 'var(--green)' : 'var(--lime)'}">
              ${finished ? 'Пора к подходу' : 'Отдых'}
            </div>
            <div id="rest-time-val" class="rest-time">${fmtClock(remSec)}</div>
          </div>
        </div>
        <div class="row" style="gap:6px;flex-shrink:0">
          ${finished ? '' : `
            <button class="btn btn-sm" style="padding:0 10px;min-height:34px" onclick="App.adjustRest(-15)">−15</button>
            <button class="btn btn-sm" style="padding:0 10px;min-height:34px" onclick="App.adjustRest(15)">+15</button>
          `}
          <button class="btn btn-sm ${finished ? 'btn-green' : 'btn-ghost'}" style="min-height:34px;padding:0 13px" onclick="App.stopRest()">
            ${finished ? 'Готово' : 'Стоп'}
          </button>
        </div>
      </div>
    </div>
  `;
}

/* ---- SVG Line Chart Builder ---- */
function renderLineChart(points, unit = '', color = '#a6ff00') {
  if (!points.length) {
    return `<div class="chart-wrap small muted" style="text-align:center;padding:28px 12px">Пока нет данных для графика</div>`;
  }
  const w = 320;
  const h = 152;
  const padL = 36;
  const padR = 14;
  const padT = 18;
  const padB = 26;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;

  const vals = points.map(p => p.val);
  let minV = Math.min(...vals);
  let maxV = Math.max(...vals);
  if (minV === maxV) {
    minV -= 1;
    maxV += 1;
  } else {
    const margin = (maxV - minV) * 0.18;
    minV -= margin;
    maxV += margin;
  }

  const xPos = i => points.length === 1 ? padL + innerW / 2 : padL + (i / (points.length - 1)) * innerW;
  const yPos = v => padT + innerH - ((v - minV) / (maxV - minV)) * innerH;

  const coords = points.map((p, i) => ({ x: xPos(i), y: yPos(p.val), ...p }));
  const polyline = coords.map(c => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const areaPath = coords.length > 1
    ? `M ${coords[0].x.toFixed(1)} ${(h - padB).toFixed(1)} ` +
      coords.map(c => `L ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ') +
      ` L ${coords[coords.length - 1].x.toFixed(1)} ${(h - padB).toFixed(1)} Z`
    : '';

  const midV = (minV + maxV) / 2;
  const fmtVal = v => (Math.round(v * 10) / 10).toString();
  const gid = `cg_${color.replace(/[^a-zA-Z0-9]/g, '')}`;

  return `
    <div class="chart-wrap">
      <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block">
        <defs>
          <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${color}" stop-opacity="0.26"/>
            <stop offset="100%" stop-color="${color}" stop-opacity="0.0"/>
          </linearGradient>
        </defs>
        <line x1="${padL}" y1="${padT}" x2="${w - padR}" y2="${padT}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 3"/>
        <line x1="${padL}" y1="${padT + innerH / 2}" x2="${w - padR}" y2="${padT + innerH / 2}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 3"/>
        <line x1="${padL}" y1="${h - padB}" x2="${w - padR}" y2="${h - padB}" stroke="rgba(255,255,255,0.12)"/>
        <text x="${padL - 6}" y="${padT + 4}" text-anchor="end" font-size="9" fill="#6e6e73">${fmtVal(maxV)}</text>
        <text x="${padL - 6}" y="${padT + innerH / 2 + 3}" text-anchor="end" font-size="9" fill="#6e6e73">${fmtVal(midV)}</text>
        <text x="${padL - 6}" y="${h - padB + 3}" text-anchor="end" font-size="9" fill="#6e6e73">${fmtVal(minV)}</text>
        ${areaPath ? `<path d="${areaPath}" fill="url(#${gid})"/>` : ''}
        ${coords.length > 1 ? `<polyline fill="none" stroke="${color}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" points="${polyline}"/>` : ''}
        ${coords.map((c, idx) => `
          <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="4" fill="#1c1c1e" stroke="${color}" stroke-width="2.4"/>
          ${(idx === 0 || idx === coords.length - 1 || coords.length <= 5) ? `
            <text x="${c.x.toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="9" fill="#98989f">${esc(c.label)}</text>
            <text x="${c.x.toFixed(1)}" y="${Math.max(11, c.y - 8).toFixed(1)}" text-anchor="middle" font-size="9" fill="#f5f5f7" font-weight="700">${fmtVal(c.val)}${esc(unit)}</text>
          ` : ''}
        `).join('')}
      </svg>
    </div>
  `;
}

/* ---- Views ---- */
function renderToday() {
  const ws = getWeeklyStats();
  const nextTpl = getNextTemplate();
  const yKcal = getYesterdayKcal();
  const strengthGoal = Math.max(1, state.settings.weeklyStrengthGoal || 3);
  const kcalGoal = Math.max(1, state.settings.weeklyActiveKcalGoal || 1500);
  const minGoal = Math.max(1, state.settings.weeklyMinutesGoal || 180);

  const latestMetric = [...state.bodyMetrics].sort((a, b) => b.date.localeCompare(a.date))[0];
  const prevMetric = [...state.bodyMetrics].sort((a, b) => b.date.localeCompare(a.date))[1];
  const wDelta = latestMetric && prevMetric && latestMetric.weightKg && prevMetric.weightKg
    ? (latestMetric.weightKg - prevMetric.weightKg).toFixed(1)
    : null;

  return `
    <div class="topbar">
      <div>
        <div class="topbar-eyebrow">${fmtTodayEyebrow()}</div>
        <h1>Обзор</h1>
      </div>
      <div class="topbar-actions">
        ${state.isDemo ? `<span class="badge badge-demo" onclick="App.goSettings()">Демо</span>` : ''}
        <button class="btn-icon" title="Настройки" onclick="App.goSettings()">${ICONS.settings}</button>
      </div>
    </div>

    <div class="rings-hero">
      <div class="row-between" style="margin-bottom:12px">
        <h2 class="card-title">Кольца недели</h2>
        <span class="badge badge-neutral">с ${fmtShortDate(startOfWeekStr())}</span>
      </div>

      <div class="rings-layout">
        <div class="rings-svg-wrap">
          ${renderNestedRings(ws.strengthCount / strengthGoal, ws.activeKcal / kcalGoal, ws.minutes / minGoal)}
        </div>
        <div class="ring-metrics">
          <div>
            <div class="ring-metric-label"><span class="ring-dot" style="background:var(--move)"></span>Силовые</div>
            <div class="ring-val" style="color:var(--move)">${ws.strengthCount}<span> / ${strengthGoal} тр.</span></div>
          </div>
          <div>
            <div class="ring-metric-label"><span class="ring-dot" style="background:var(--exercise)"></span>Активные ккал</div>
            <div class="ring-val" style="color:var(--exercise)">${ws.activeKcal}<span> / ${kcalGoal}</span></div>
          </div>
          <div>
            <div class="ring-metric-label"><span class="ring-dot" style="background:var(--stand)"></span>Кардио и ходьба</div>
            <div class="ring-val" style="color:var(--stand)">${ws.minutes}<span> / ${minGoal} мин</span></div>
          </div>
        </div>
      </div>

      ${renderWeekStrip()}
    </div>

    <div class="hero-workout ${state.activeWorkout ? 'active' : ''}">
      ${state.activeWorkout ? `
        <div class="row-between">
          <span class="badge ${ZONE_META[state.activeWorkout.readiness.zone].badge}">
            <span class="dot ${ZONE_META[state.activeWorkout.readiness.zone].dot}"></span>
            Идёт тренировка
          </span>
          <span class="small muted num">${fmtClock(Math.floor((Date.now() - state.activeWorkout.startedAt) / 1000))}</span>
        </div>
        <div class="hero-workout-title">${esc(state.activeWorkout.templateName)}</div>
        <button class="btn btn-green btn-full" style="margin-top:8px" onclick="App.switchTab('gym')">
          ${ICONS.play} Вернуться в зал
        </button>
      ` : `
        <div class="row-between">
          <span class="badge badge-accent">Следующая по плану</span>
          ${yKcal >= state.settings.heavyYesterdayKcalThreshold
            ? `<span class="badge badge-yellow">Вчера ${yKcal} ккал (−1)</span>`
            : `<span class="xs">Вчера: ${yKcal} ккал</span>`}
        </div>
        <div class="hero-workout-title">${nextTpl ? esc(nextTpl.name) : 'Нет шаблонов'}</div>
        <div class="row small muted" style="gap:12px;margin-bottom:14px">
          ${nextTpl ? `
            <span class="row" style="gap:4px">${ICONS.layers} ${nextTpl.items.length} упр.</span>
            <span class="row" style="gap:4px">${ICONS.dumbbell} ${nextTpl.items.reduce((s, i) => s + Number(i.sets || 0), 0)} подх.</span>
          ` : 'Создайте шаблон во вкладке «План»'}
        </div>
        ${nextTpl ? `<button class="btn btn-primary btn-full" onclick="App.openReadiness('${esc(nextTpl.id)}')">${ICONS.play} Начать тренировку</button>` : ''}
      `}
    </div>

    <div class="section-label">Показатели</div>
    <div class="grid-2">
      <button class="bento-tile" onclick="App.openActivitySheet()">
        <div class="bento-head">
          <span>Активность</span>
          <span class="bento-icon" style="background:var(--exercise-soft);color:var(--exercise)">${ICONS.flame}</span>
        </div>
        <div>
          <div class="bento-val">+ С часов</div>
          <div class="bento-sub">время · км · ккал</div>
        </div>
      </button>

      <button class="bento-tile" onclick="App.openBodyQuick()">
        <div class="bento-head">
          <span>Вес тела</span>
          <span class="bento-icon" style="background:var(--stand-soft);color:var(--stand)">${ICONS.scale}</span>
        </div>
        <div>
          <div class="bento-val">${latestMetric ? `${latestMetric.weightKg} кг` : '—'}</div>
          <div class="bento-sub">${wDelta !== null ? `${Number(wDelta) > 0 ? '+' : ''}${wDelta} кг к прошлому` : 'Добавить замер'}</div>
        </div>
      </button>

      <button class="bento-tile" onclick="App.openBalance()">
        <div class="bento-head">
          <span>Дистанция</span>
          <span class="bento-icon" style="background:var(--move-soft);color:var(--move)">${ICONS.route}</span>
        </div>
        <div>
          <div class="bento-val">${ws.distanceKm.toFixed(1)} км</div>
          <div class="bento-sub">за эту неделю</div>
        </div>
      </button>

      <button class="bento-tile" onclick="App.openHistory()">
        <div class="bento-head">
          <span>Тренировки</span>
          <span class="bento-icon" style="background:rgba(10,132,255,0.16);color:var(--blue)">${ICONS.history}</span>
        </div>
        <div>
          <div class="bento-val">${state.workouts.length}</div>
          <div class="bento-sub">всего в журнале</div>
        </div>
      </button>
    </div>

    ${state.isDemo ? `
      <div class="card" style="margin-top:12px;border-color:rgba(255,214,10,0.28);background:rgba(255,214,10,0.06)">
        <div class="row-between">
          <div class="small">
            <strong style="color:var(--yellow)">Демо-режим активен</strong>
            <div class="xs" style="margin-top:2px">Вчерашний заезд (640 ккал) включён для проверки автопоправки Светофора.</div>
          </div>
          <button class="btn btn-sm" onclick="App.goSettings()">Сброс</button>
        </div>
      </div>
    ` : ''}
  `;
}

function renderGym() {
  if (!state.activeWorkout) {
    return `
      <div class="topbar">
        <div>
          <div class="topbar-eyebrow">Силовые шаблоны</div>
          <h1>Зал</h1>
        </div>
      </div>
      <div class="stack">
        ${state.templates.map((tpl, idx) => {
          const totalSets = tpl.items.reduce((s, i) => s + Number(i.sets || 0), 0);
          const names = tpl.items.slice(0, 3).map(i => getExercise(i.exerciseId)?.name || '').filter(Boolean).join(', ');
          const accentColors = ['var(--move)', 'var(--stand)', 'var(--lime)'];
          const dotColor = accentColors[idx % accentColors.length];
          return `
            <div class="card" style="margin-bottom:0">
              <div class="row-between" style="margin-bottom:6px">
                <div class="row" style="gap:8px;min-width:0">
                  <span style="width:10px;height:10px;border-radius:50%;background:${dotColor};flex-shrink:0"></span>
                  <h2 class="card-title">${esc(tpl.name)}</h2>
                </div>
                <span class="badge badge-neutral">${tpl.items.length} упр.</span>
              </div>
              <div class="small muted" style="margin-bottom:13px">${totalSets} подх. · ${esc(names)}${tpl.items.length > 3 ? '…' : ''}</div>
              <button class="btn btn-primary btn-full" onclick="App.openReadiness('${esc(tpl.id)}')">${ICONS.play} Начать со светофором</button>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  const w = state.activeWorkout;
  const zm = ZONE_META[w.readiness.zone];
  const elapsed = Math.floor((Date.now() - w.startedAt) / 1000);
  const totalSets = w.entries.reduce((s, e) => s + e.sets.length, 0);
  const doneSets = w.entries.reduce((s, e) => s + e.sets.filter(st => st.done).length, 0);
  const pct = totalSets ? Math.round((doneSets / totalSets) * 100) : 0;

  return `
    <div class="workout-sticky">
      <div class="row-between">
        <div>
          <div class="row" style="gap:8px">
            <span class="badge ${zm.badge}"><span class="dot ${zm.dot}"></span>${zm.label}</span>
            <span id="workout-clock" style="font-weight:800;font-size:17px">${fmtClock(elapsed)}</span>
          </div>
          <div class="xs" style="margin-top:2px">${esc(w.templateName)} · ${doneSets} из ${totalSets} подх.</div>
        </div>
        <button class="btn btn-green btn-sm" onclick="App.openFinishModal()">Завершить</button>
      </div>
      <div class="workout-progress-track">
        <div class="workout-progress-fill" style="width:${pct}%"></div>
      </div>
    </div>

    ${w.entries.map((entry, eIdx) => {
      const ex = resolveEntryExercise(entry);
      if (!ex) return '';
      const sourceEx = getExercise(entry.originalExerciseId || entry.exerciseId);
      const isSwapped = Boolean(entry.originalExerciseId && entry.exerciseId !== entry.originalExerciseId);
      const hasAlts = Boolean((sourceEx && Array.isArray(sourceEx.alternatives) && sourceEx.alternatives.length) || isSwapped);
      const last = getLastEntry(ex.id);
      const prevStr = last
        ? last.entry.sets.filter(s => s.done).map(s => `${s.weight}×${s.reps}`).join(', ')
        : 'ещё не выполнялось';
      return `
        <div class="ex-card">
          <div class="row-between" style="align-items:flex-start;gap:10px">
            <div style="min-width:0">
              <div style="font-weight:800;font-size:16px;letter-spacing:-0.015em">${esc(ex.name)}</div>
              <div class="row" style="margin-top:6px;flex-wrap:wrap;gap:5px">
                ${isSwapped ? `<span class="badge badge-yellow">Замена</span>` : ''}
                <span class="badge badge-neutral">${MUSCLE_LABELS[ex.muscle] || ex.muscle}</span>
                <span class="badge badge-neutral">${esc(entry.repRange)} повт.</span>
                <span class="badge badge-accent">${entry.restSec} с</span>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:5px;flex-shrink:0">
              ${hasAlts ? `<button class="btn btn-sm btn-ghost" onclick="App.openSwapModal(${eIdx})">${ICONS.swap} Заменить</button>` : ''}
              <span class="xs">шаг ${ex.weightStep} кг</span>
            </div>
          </div>

          <div class="ex-prev">
            <div>Прошлый раз: <strong style="color:var(--text)">${esc(prevStr)}</strong></div>
            ${entry.hint ? `<div style="color:var(--lime);margin-top:3px;font-weight:600">${esc(entry.hint)}</div>` : ''}
          </div>

          <div class="set-header">
            <div>#</div><div>Вес (кг)</div><div>Повторы</div><div></div>
          </div>

          ${entry.sets.map((s, sIdx) => `
            <div class="set-row ${s.done ? 'done' : ''}" id="set-row-${eIdx}-${sIdx}">
              <div class="set-num">${sIdx + 1}</div>
              <div class="stepper">
                <button type="button" aria-label="Уменьшить вес" onclick="App.stepSet(${eIdx},${sIdx},'weight',-1)">${ICONS.minus}</button>
                <input type="text" inputmode="decimal" id="w-${eIdx}-${sIdx}" value="${esc(s.weight)}" oninput="App.editSet(${eIdx},${sIdx},'weight',this.value)">
                <button type="button" aria-label="Увеличить вес" onclick="App.stepSet(${eIdx},${sIdx},'weight',1)">${ICONS.plus}</button>
              </div>
              <div class="stepper">
                <button type="button" aria-label="Уменьшить повторы" onclick="App.stepSet(${eIdx},${sIdx},'reps',-1)">${ICONS.minus}</button>
                <input type="text" inputmode="numeric" id="r-${eIdx}-${sIdx}" value="${esc(s.reps)}" oninput="App.editSet(${eIdx},${sIdx},'reps',this.value)">
                <button type="button" aria-label="Увеличить повторы" onclick="App.stepSet(${eIdx},${sIdx},'reps',1)">${ICONS.plus}</button>
              </div>
              <button type="button" class="check-btn ${s.done ? 'done' : ''}" aria-label="Отметить подход" onclick="App.toggleSet(${eIdx},${sIdx})">${ICONS.check}</button>
            </div>
          `).join('')}

          <div class="row-between" style="margin-top:10px;gap:6px">
            <div class="row" style="gap:6px">
              <button class="btn btn-sm" onclick="App.addSet(${eIdx})">${ICONS.plus} Подход</button>
              ${entry.sets.length > 1 ? `<button class="btn btn-sm btn-ghost" onclick="App.removeSet(${eIdx})">${ICONS.minus}</button>` : ''}
            </div>
            <button class="btn btn-sm btn-ghost" onclick="App.startRest(${entry.restSec})">${ICONS.timer} ${entry.restSec} с</button>
          </div>

          <input style="margin-top:10px;padding:9px 12px;font-size:16px" type="text" placeholder="Заметка (номер пина, техника...)" value="${esc(entry.note || '')}" oninput="App.editNote(${eIdx}, this.value)">
        </div>
      `;
    }).join('')}

    <div class="row" style="gap:10px;margin-top:10px">
      <button class="btn btn-danger" style="flex:1" onclick="App.confirmCancelWorkout()">Отменить</button>
      <button class="btn btn-green" style="flex:2" onclick="App.openFinishModal()">Завершить</button>
    </div>
  `;
}

function renderProgress() {
  const sub = ui.progressSub;
  let body = '';

  if (sub === 'body') {
    const sorted = [...state.bodyMetrics].sort((a, b) => a.date.localeCompare(b.date));
    const pts = sorted.filter(m => m.weightKg).map(m => ({ label: fmtShortDate(m.date), val: Number(m.weightKg) }));
    const latest = sorted[sorted.length - 1];
    const first = sorted[0];
    const diff = latest && first && sorted.length > 1 ? (latest.weightKg - first.weightKg).toFixed(1) : null;

    body = `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Вес тела</h2>
          ${diff !== null ? `<span class="badge ${Number(diff) <= 0 ? 'badge-green' : 'badge-neutral'}">${Number(diff) > 0 ? '+' : ''}${diff} кг за период</span>` : ''}
        </div>
        ${renderLineChart(pts, '', '#00f5ea')}
        ${latest ? `
          <div class="grid-2" style="margin-top:12px">
            <div class="stat-box"><div class="xs">Текущий вес</div><div class="val">${latest.weightKg} кг</div></div>
            <div class="stat-box"><div class="xs">Талия</div><div class="val">${latest.waistCm ? latest.waistCm + ' см' : '—'}</div></div>
          </div>
          <div class="grid-3" style="margin-top:8px">
            <div class="stat-box"><div class="xs">Грудь</div><div class="val" style="font-size:16px">${latest.chestCm ? latest.chestCm + ' см' : '—'}</div></div>
            <div class="stat-box"><div class="xs">Бедро</div><div class="val" style="font-size:16px">${latest.thighCm ? latest.thighCm + ' см' : '—'}</div></div>
            <div class="stat-box"><div class="xs">Рука</div><div class="val" style="font-size:16px">${latest.armCm ? latest.armCm + ' см' : '—'}</div></div>
          </div>
        ` : ''}
      </div>

      <div class="card">
        <h2 class="card-title" style="margin-bottom:12px">Добавить замер</h2>
        <div class="grid-2">
          <label class="field">Вес (кг)<input id="bm-weight" type="text" inputmode="decimal" placeholder="79.0"></label>
          <label class="field">Дата<input id="bm-date" type="date" value="${todayStr(0)}"></label>
          <label class="field">Талия (см)<input id="bm-waist" type="text" inputmode="decimal" placeholder="86.0"></label>
          <label class="field">Грудь (см)<input id="bm-chest" type="text" inputmode="decimal" placeholder="101.0"></label>
          <label class="field">Бедро (см)<input id="bm-thigh" type="text" inputmode="decimal" placeholder="57.2"></label>
          <label class="field">Рука (см)<input id="bm-arm" type="text" inputmode="decimal" placeholder="35.4"></label>
        </div>
        <button class="btn btn-primary btn-full" style="margin-top:13px" onclick="App.saveBodyMetric()">Сохранить замер</button>
      </div>

      <div class="card">
        <h2 class="card-title" style="margin-bottom:10px">Записи замеров</h2>
        ${sorted.length ? [...sorted].reverse().map(m => `
          <div class="list-item row-between">
            <div>
              <strong class="num">${m.weightKg} кг</strong> <span class="xs">· ${fmtShortDate(m.date)}</span>
              <div class="xs">
                ${m.waistCm ? `талия ${m.waistCm}` : ''}${m.chestCm ? ` · грудь ${m.chestCm}` : ''}${m.thighCm ? ` · бедро ${m.thighCm}` : ''}${m.armCm ? ` · рука ${m.armCm}` : ''}
              </div>
            </div>
            <button class="btn-icon" style="width:32px;height:32px" aria-label="Удалить" onclick="App.deleteMetric('${esc(m.id)}')">${ICONS.close}</button>
          </div>
        `).join('') : '<div class="small muted">Записей пока нет</div>'}
      </div>
    `;
  } else if (sub === 'strength') {
    const selectedId = ui.strengthExId || state.exercises[0]?.id;
    const pts = [];
    const sessions = [];
    [...state.workouts].sort((a, b) => a.date.localeCompare(b.date)).forEach(w => {
      const en = (w.entries || []).find(e => e.exerciseId === selectedId);
      if (!en) return;
      const done = (en.sets || []).filter(s => s.done);
      if (!done.length) return;
      const maxW = Math.max(...done.map(s => Number(s.weight) || 0));
      pts.push({ label: fmtShortDate(w.date), val: maxW });
      sessions.push({ date: w.date, zone: w.readiness?.zone || 'green', sets: done, note: en.note });
    });

    body = `
      <div class="card">
        <label class="field">Упражнение
          <select onchange="App.setStrengthEx(this.value)">
            ${state.exercises.map(ex => `<option value="${esc(ex.id)}" ${ex.id === selectedId ? 'selected' : ''}>${esc(ex.name)}</option>`).join('')}
          </select>
        </label>
        ${renderLineChart(pts, ' кг', '#a6ff00')}
      </div>
      <div class="card">
        <h2 class="card-title" style="margin-bottom:10px">История по упражнению</h2>
        ${sessions.length ? [...sessions].reverse().map(s => `
          <div class="list-item">
            <div class="row-between">
              <div class="row" style="gap:7px"><span class="dot ${ZONE_META[s.zone].dot}"></span><strong>${fmtShortDate(s.date)}</strong></div>
              <span class="small muted num">${s.sets.map(x => `${x.weight}×${x.reps}`).join(', ')}</span>
            </div>
            ${s.note ? `<div class="xs" style="margin-top:4px">${esc(s.note)}</div>` : ''}
          </div>
        `).join('') : '<div class="small muted">По этому упражнению пока нет записей</div>'}
      </div>
    `;
  } else if (sub === 'balance') {
    const ws = getWeeklyStats();
    const maxM = Math.max(1, ...Object.values(ws.muscles));
    body = `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Неделя с ${fmtShortDate(startOfWeekStr())}</h2>
          <button class="btn btn-sm btn-primary" onclick="App.openActivitySheet()">${ICONS.plus} С часов</button>
        </div>
        <div class="grid-2">
          <div class="stat-box"><div class="xs">Силовые</div><div class="val" style="color:var(--move)">${ws.strengthCount} / ${state.settings.weeklyStrengthGoal}</div></div>
          <div class="stat-box"><div class="xs">Активные ккал</div><div class="val" style="color:var(--exercise)">${ws.activeKcal}</div></div>
          <div class="stat-box"><div class="xs">Время кардио</div><div class="val" style="color:var(--stand)">${ws.minutes} мин</div></div>
          <div class="stat-box"><div class="xs">Дистанция</div><div class="val">${ws.distanceKm.toFixed(1)} км</div></div>
        </div>
      </div>

      <div class="card">
        <h2 class="card-title" style="margin-bottom:12px">Рабочие подходы по мышцам</h2>
        ${Object.keys(MUSCLE_LABELS).map(k => {
          const count = ws.muscles[k] || 0;
          const pct = Math.round((count / maxM) * 100);
          return `
            <div class="progress-block">
              <div class="row-between small"><span>${MUSCLE_LABELS[k]}</span><strong class="num">${count} подх.</strong></div>
              <div class="progress-bar"><div class="progress-fill" style="width:${pct}%;background:var(--lime)"></div></div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="card">
        <h2 class="card-title" style="margin-bottom:10px">Активности с часов</h2>
        ${state.extraActivities.length ? [...state.extraActivities].sort((a, b) => b.date.localeCompare(a.date)).map(a => `
          <div class="list-item row-between">
            <div>
              <strong>${ACTIVITY_LABELS[a.type] || a.type}</strong> <span class="xs">· ${fmtShortDate(a.date)}</span>
              <div class="xs num">${a.minutes} мин${a.distanceKm ? ` · ${a.distanceKm} км` : ''} · ${a.activeKcal} ккал</div>
            </div>
            <button class="btn-icon" style="width:32px;height:32px" aria-label="Удалить" onclick="App.deleteActivity('${esc(a.id)}')">${ICONS.close}</button>
          </div>
        `).join('') : '<div class="small muted">Нет записанных активностей</div>'}
      </div>
    `;
  } else {
    const sortedW = [...state.workouts].sort((a, b) => b.date.localeCompare(a.date));
    body = `
      <div class="card">
        <h2 class="card-title" style="margin-bottom:10px">Журнал (${sortedW.length})</h2>
        ${sortedW.length ? sortedW.map(w => {
          const tpl = getTemplate(w.templateId);
          const name = w.templateName || (tpl ? tpl.name : 'Тренировка');
          const zone = w.readiness?.zone || 'green';
          const doneSets = (w.entries || []).reduce((s, e) => s + (e.sets || []).filter(x => x.done).length, 0);
          const volume = Math.round((w.entries || []).reduce((s, e) => s + (e.sets || []).filter(x => x.done).reduce((sv, x) => sv + (Number(x.weight) || 0) * (Number(x.reps) || 0), 0), 0));
          return `
            <div class="list-item row-between" style="cursor:pointer" onclick="App.openWorkoutDetail('${esc(w.id)}')">
              <div>
                <div class="row" style="gap:7px">
                  <span class="dot ${ZONE_META[zone].dot}"></span>
                  <strong>${esc(name)}</strong>
                </div>
                <div class="xs num" style="margin-top:3px">${fmtShortDate(w.date)} · ${fmtDurationMin(w.durationSec)} · ${doneSets} подх. · ${volume} кг</div>
              </div>
              <span class="muted">${ICONS.chevronRight}</span>
            </div>
          `;
        }).join('') : '<div class="small muted">История пока пуста — завершите первую тренировку</div>'}
      </div>
    `;
  }

  return `
    <div class="topbar">
      <div>
        <div class="topbar-eyebrow">Динамика и журнал</div>
        <h1>Прогресс</h1>
      </div>
    </div>
    <div class="segmented">
      <button class="${sub === 'body' ? 'active' : ''}" onclick="App.setProgressSub('body')">Тело</button>
      <button class="${sub === 'strength' ? 'active' : ''}" onclick="App.setProgressSub('strength')">Сила</button>
      <button class="${sub === 'balance' ? 'active' : ''}" onclick="App.setProgressSub('balance')">Баланс</button>
      <button class="${sub === 'history' ? 'active' : ''}" onclick="App.setProgressSub('history')">История</button>
    </div>
    ${body}
  `;
}

function renderPlan() {
  const sub = ui.planSub;
  let body = '';

  if (sub === 'templates') {
    body = `
      <div class="row-between" style="margin-bottom:10px;padding:0 2px">
        <span class="small muted">Шаблонов: ${state.templates.length}</span>
        <button class="btn btn-sm btn-primary" onclick="App.openTemplateEditor(null)">${ICONS.plus} Новый шаблон</button>
      </div>
      <div class="stack">
        ${state.templates.map(tpl => {
          const totalSets = tpl.items.reduce((s, i) => s + Number(i.sets || 0), 0);
          const comp = tpl.items.filter(i => getExercise(i.exerciseId)?.isCompound).length;
          return `
            <div class="card" style="margin-bottom:0">
              <div class="row-between">
                <h2 class="card-title">${esc(tpl.name)}</h2>
                <span class="badge badge-neutral">${tpl.items.length} упр.</span>
              </div>
              <div class="xs" style="margin:6px 0 8px">${totalSets} подходов · базовых: ${comp} (для жёлтого режима светофора)</div>
              <div class="small muted" style="margin-bottom:13px">
                ${tpl.items.map(it => {
                  const ex = getExercise(it.exerciseId);
                  return ex ? `${esc(ex.name)} (${it.sets}×${it.repRange})` : '';
                }).filter(Boolean).join(' · ')}
              </div>
              <div class="row" style="gap:7px">
                <button class="btn btn-sm btn-primary" style="flex:1" onclick="App.openReadiness('${esc(tpl.id)}')">${ICONS.play} Начать</button>
                <button class="btn btn-sm" onclick="App.openTemplateEditor('${esc(tpl.id)}')">${ICONS.edit} Изменить</button>
                ${state.templates.length > 1 ? `<button class="btn-icon" style="width:36px;height:36px" aria-label="Удалить" onclick="App.deleteTemplate('${esc(tpl.id)}')">${ICONS.trash}</button>` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  } else if (sub === 'exercises') {
    const q = ui.exerciseSearch.trim().toLowerCase();
    const filtered = state.exercises.filter(ex => {
      const matchQ = !q || ex.name.toLowerCase().includes(q);
      const matchM = ui.muscleFilter === 'all' || ex.muscle === ui.muscleFilter;
      return matchQ && matchM;
    });

    body = `
      <div class="row-between" style="margin-bottom:10px;padding:0 2px">
        <span class="small muted">Всего в базе: ${state.exercises.length}</span>
        <button class="btn btn-sm btn-primary" onclick="App.openExerciseEditor(null)">${ICONS.plus} Упражнение</button>
      </div>
      <div class="search-wrap">
        ${ICONS.search}
        <input id="ex-search-input" type="text" placeholder="Поиск по названию..." value="${esc(ui.exerciseSearch)}" oninput="App.setExSearch(this.value)">
      </div>
      <div class="chip-group" style="margin-bottom:12px">
        <button class="chip ${ui.muscleFilter === 'all' ? 'active' : ''}" onclick="App.setMuscleFilter('all')">Все</button>
        ${Object.keys(MUSCLE_LABELS).map(m => `
          <button class="chip ${ui.muscleFilter === m ? 'active' : ''}" onclick="App.setMuscleFilter('${m}')">${MUSCLE_LABELS[m]}</button>
        `).join('')}
      </div>
      <div class="card">
        ${filtered.length ? filtered.map(ex => `
          <div class="list-item row-between">
            <div style="min-width:0">
              <div style="font-weight:700">${esc(ex.name)}</div>
              <div class="row" style="margin-top:5px;gap:5px;flex-wrap:wrap">
                <span class="badge badge-neutral">${MUSCLE_LABELS[ex.muscle] || ex.muscle}</span>
                <span class="badge badge-neutral">${EQUIP_LABELS[ex.equipment] || ex.equipment}</span>
                ${ex.isCompound ? `<span class="badge badge-accent">База</span>` : ''}
                ${Array.isArray(ex.alternatives) && ex.alternatives.length ? `<span class="badge badge-yellow">${ICONS.swap} ${ex.alternatives.length}</span>` : ''}
                <span class="xs">шаг ${ex.weightStep} кг · ${ex.restSec} с</span>
              </div>
            </div>
            <button class="btn-icon" style="width:36px;height:36px" aria-label="Редактировать" onclick="App.openExerciseEditor('${esc(ex.id)}')">${ICONS.edit}</button>
          </div>
        `).join('') : '<div class="small muted">Ничего не найдено</div>'}
      </div>
    `;
  } else {
    const s = state.settings;
    const wakeSupported = 'wakeLock' in navigator;
    body = `
      <div class="card">
        <h2 class="card-title" style="margin-bottom:12px">Цели колец и светофор</h2>
        <div class="grid-2">
          <label class="field">Силовых в неделю
            <input type="number" min="1" max="7" value="${s.weeklyStrengthGoal}" onchange="App.updateSetting('weeklyStrengthGoal', Number(this.value))">
          </label>
          <label class="field">Активные ккал/нед
            <input type="number" min="100" step="50" value="${s.weeklyActiveKcalGoal}" onchange="App.updateSetting('weeklyActiveKcalGoal', Number(this.value))">
          </label>
          <label class="field">Минуты кардио/нед
            <input type="number" min="30" step="15" value="${s.weeklyMinutesGoal || 180}" onchange="App.updateSetting('weeklyMinutesGoal', Number(this.value))">
          </label>
          <label class="field">Порог «вчера тяжело»
            <input type="number" min="100" step="50" value="${s.heavyYesterdayKcalThreshold}" onchange="App.updateSetting('heavyYesterdayKcalThreshold', Number(this.value))">
          </label>
          <label class="field" style="grid-column:1 / -1">Отдых по умолчанию (сек)
            <input type="number" min="30" step="15" value="${s.defaultRestSec}" onchange="App.updateSetting('defaultRestSec', Number(this.value))">
          </label>
        </div>
        <div class="toggle-row" style="margin-top:10px">
          <div>
            <div style="font-weight:700;font-size:14px">Не гасить экран в зале</div>
            <div class="xs">${wakeSupported ? 'Wake Lock поддерживается' : 'Не поддерживается этим браузером'}</div>
          </div>
          <label class="switch">
            <input type="checkbox" ${s.keepScreenAwake ? 'checked' : ''} onchange="App.updateSetting('keepScreenAwake', this.checked)">
            <span class="switch-slider"></span>
          </label>
        </div>
        <button class="btn btn-full" style="margin-top:8px" onclick="App.testAlert()">${ICONS.bell} Проверить звук и вибрацию</button>
      </div>

      <div class="card">
        <h2 class="card-title" style="margin-bottom:8px">Резервная копия данных</h2>
        <div class="xs" style="margin-bottom:12px">Память браузера: <code>${STORAGE_KEY}</code> · база: <code>data/program.json</code></div>
        <div class="grid-2">
          <button class="btn btn-primary" onclick="App.exportJSON()">${ICONS.download} Экспорт</button>
          <button class="btn" onclick="document.getElementById('import-file').click()">${ICONS.upload} Импорт</button>
        </div>
        <input type="file" id="import-file" accept=".json,application/json" style="display:none" onchange="App.importJSON(event)">
      </div>

      <div class="card">
        <div class="row-between" style="margin-bottom:8px">
          <h2 class="card-title">Демо-история</h2>
          <span class="badge ${state.isDemo ? 'badge-yellow' : 'badge-green'}">${state.isDemo ? 'Демо активно' : 'Чистый режим'}</span>
        </div>
        <div class="small muted" style="margin-bottom:12px">
          Очистка удалит только историю тренировок, активности и замеры. Все упражнения (${state.exercises.length}) и шаблоны (${state.templates.length}) останутся.
        </div>
        <div class="stack">
          <button class="btn btn-danger" onclick="App.confirmClearHistory()">${ICONS.trash} Очистить историю</button>
          <button class="btn" onclick="App.confirmRestoreDemo()">${ICONS.rotateCcw} Восстановить демо-данные</button>
        </div>
      </div>
    `;
  }

  return `
    <div class="topbar">
      <div>
        <div class="topbar-eyebrow">Программа и база</div>
        <h1>План</h1>
      </div>
    </div>
    <div class="segmented">
      <button class="${sub === 'templates' ? 'active' : ''}" onclick="App.setPlanSub('templates')">Шаблоны</button>
      <button class="${sub === 'exercises' ? 'active' : ''}" onclick="App.setPlanSub('exercises')">Упражнения</button>
      <button class="${sub === 'settings' ? 'active' : ''}" onclick="App.setPlanSub('settings')">Настройки</button>
    </div>
    ${body}
  `;
}

/* ---- Modals ---- */
function rerenderModalKeepScroll() {
  const prev = document.querySelector('#modal-root .modal-sheet');
  const scrollTop = prev ? prev.scrollTop : 0;
  renderModal();
  const next = document.querySelector('#modal-root .modal-sheet');
  if (next) next.scrollTop = scrollTop;
}

function renderModal() {
  const root = document.getElementById('modal-root');
  const m = ui.modal;
  if (!m) {
    root.innerHTML = '';
    return;
  }

  if (m.type === 'readiness') {
    const tpl = getTemplate(m.templateId);
    const raw = m.sleep + m.energy + m.body;
    const score = Math.max(3, raw - (m.heavyYesterday ? 1 : 0));
    const autoZone = computeReadinessZone(score);
    const zone = m.overrideZone || autoZone;
    const zm = ZONE_META[zone];

    root.innerHTML = `
      <div class="modal-backdrop fullscreen">
        <div class="modal-sheet">
          <div class="sheet-grabber"></div>
          <div class="sheet-header">
            <div>
              <h2 class="sheet-title">Готовность</h2>
              <div class="small muted">Светофор за 5 секунд до старта</div>
            </div>
            <button class="btn-icon" aria-label="Закрыть" onclick="App.closeModal()">${ICONS.close}</button>
          </div>

          ${renderReadinessArc(score, zone)}

          <label class="field" style="margin-bottom:14px">Шаблон тренировки
            <select onchange="App.updateReadiness('templateId', this.value)">
              ${state.templates.map(t => `<option value="${esc(t.id)}" ${t.id === m.templateId ? 'selected' : ''}>${esc(t.name)}</option>`).join('')}
            </select>
          </label>

          <div class="stack" style="gap:12px">
            <div>
              <div class="small" style="font-weight:700">1. Сон</div>
              <div class="score-grid">
                ${[[1, 'Плохой'], [2, 'Нормальный'], [3, 'Отличный']].map(([v, lbl]) => `
                  <button class="score-btn ${m.sleep === v ? 'active' : ''}" onclick="App.updateReadiness('sleep', ${v})">${lbl}<div class="xs">${v} б.</div></button>
                `).join('')}
              </div>
            </div>

            <div>
              <div class="small" style="font-weight:700">2. Энергия и мотивация</div>
              <div class="score-grid">
                ${[[1, 'Разбит'], [2, 'Средне'], [3, 'Бодрый']].map(([v, lbl]) => `
                  <button class="score-btn ${m.energy === v ? 'active' : ''}" onclick="App.updateReadiness('energy', ${v})">${lbl}<div class="xs">${v} б.</div></button>
                `).join('')}
              </div>
            </div>

            <div>
              <div class="small" style="font-weight:700">3. Мышцы и суставы</div>
              <div class="score-grid">
                ${[[1, 'Ноет / туго'], [2, 'Усталость'], [3, 'Свежий']].map(([v, lbl]) => `
                  <button class="score-btn ${m.body === v ? 'active' : ''}" onclick="App.updateReadiness('body', ${v})">${lbl}<div class="xs">${v} б.</div></button>
                `).join('')}
              </div>
            </div>
          </div>

          <div class="card-subtle" style="margin-top:12px">
            <div class="toggle-row" style="padding:0">
              <div>
                <div class="small" style="font-weight:700">Вчера тяжёлая активность (−1 балл)</div>
                <div class="xs">Записано: ${m.yesterdayKcal} ккал · порог ${state.settings.heavyYesterdayKcalThreshold} ккал</div>
              </div>
              <label class="switch">
                <input type="checkbox" ${m.heavyYesterday ? 'checked' : ''} onchange="App.updateReadiness('heavyYesterday', this.checked)">
                <span class="switch-slider"></span>
              </label>
            </div>
          </div>

          <div class="zone-box ${zm.cls}">
            <div class="row-between">
              <div class="row" style="gap:7px">
                <span class="dot ${zm.dot}" style="width:10px;height:10px"></span>
                <strong style="font-size:16px">${zm.label} · ${zm.short}</strong>
              </div>
              <span class="badge ${zm.badge}">${score} / 9</span>
            </div>
            <div class="small" style="margin-top:6px;line-height:1.45">${calcZoneDescription(zone, tpl)}</div>
            <div class="row" style="margin-top:10px;gap:6px">
              ${['green', 'yellow', 'red'].map(z => `
                <button class="btn btn-sm ${zone === z ? 'btn-primary' : 'btn-ghost'}" style="flex:1" onclick="App.updateReadiness('overrideZone', '${z}')">${ZONE_META[z].label}</button>
              `).join('')}
            </div>
          </div>

          <div class="stack" style="margin-top:14px">
            <button class="btn btn-primary btn-full" style="min-height:50px" onclick="App.confirmStartWorkout()">${ICONS.play} Поехали</button>
            ${zone === 'red' ? `<button class="btn btn-full" onclick="App.replaceWithCardio()">Заменить на 30 мин лёгкого кардио</button>` : ''}
            <button class="btn btn-ghost btn-full" onclick="App.skipReadiness()">Пропустить чек-ин (полный план)</button>
          </div>
        </div>
      </div>
    `;
  } else if (m.type === 'activity') {
    root.innerHTML = `
      <div class="modal-backdrop" onclick="if(event.target===this)App.closeModal()">
        <div class="modal-sheet">
          <div class="sheet-grabber"></div>
          <div class="sheet-header">
            <h2 class="sheet-title">Активность с часов</h2>
            <button class="btn-icon" aria-label="Закрыть" onclick="App.closeModal()">${ICONS.close}</button>
          </div>
          <div class="chip-group" style="margin-bottom:14px">
            ${Object.keys(ACTIVITY_LABELS).map(t => `
              <button class="chip ${m.actType === t ? 'active' : ''}" onclick="App.setActField('actType','${t}')">${ACTIVITY_LABELS[t]}</button>
            `).join('')}
          </div>
          <div class="grid-2">
            <label class="field">Время (мин)
              <input type="text" id="act-min" inputmode="numeric" value="${esc(m.minutes)}" oninput="App.setActField('minutes', this.value, true)">
            </label>
            <label class="field">Активные ккал
              <input type="text" id="act-kcal" inputmode="numeric" value="${esc(m.activeKcal)}" oninput="App.setActField('activeKcal', this.value, true)">
            </label>
            <label class="field">Дистанция (км, опц.)
              <input type="text" id="act-dist" inputmode="decimal" value="${esc(m.distanceKm)}" oninput="App.setActField('distanceKm', this.value, true)">
            </label>
            <label class="field">Дата
              <input type="date" id="act-date" value="${esc(m.date)}" onchange="App.setActField('date', this.value, true)">
            </label>
          </div>
          <button class="btn btn-primary btn-full" style="margin-top:16px" onclick="App.saveActivity()">Сохранить активность</button>
        </div>
      </div>
    `;
  } else if (m.type === 'finish') {
    const w = state.activeWorkout;
    const doneSets = w.entries.reduce((s, e) => s + e.sets.filter(x => x.done).length, 0);
    const totalSets = w.entries.reduce((s, e) => s + e.sets.length, 0);
    const volume = Math.round(w.entries.reduce((s, e) => s + e.sets.filter(x => x.done).reduce((sv, x) => sv + (Number(x.weight) || 0) * (Number(x.reps) || 0), 0), 0));
    const dur = Math.floor((Date.now() - w.startedAt) / 1000);
    root.innerHTML = `
      <div class="modal-backdrop" onclick="if(event.target===this)App.closeModal()">
        <div class="modal-sheet">
          <div class="sheet-grabber"></div>
          <h2 class="sheet-title" style="margin-bottom:4px">Завершить тренировку?</h2>
          <div class="small muted" style="margin-bottom:14px">${esc(w.templateName)}</div>
          <div class="grid-3" style="margin-bottom:16px">
            <div class="stat-box"><div class="xs">Время</div><div class="val" style="font-size:17px">${fmtDurationMin(dur)}</div></div>
            <div class="stat-box"><div class="xs">Подходы</div><div class="val" style="font-size:17px">${doneSets}/${totalSets}</div></div>
            <div class="stat-box"><div class="xs">Тоннаж</div><div class="val" style="font-size:17px">${volume} кг</div></div>
          </div>
          ${doneSets === 0 ? `<div class="badge badge-yellow" style="margin-bottom:14px">Ни один подход не отмечен галочкой</div>` : ''}
          <div class="row" style="gap:8px">
            <button class="btn btn-ghost" style="flex:1" onclick="App.closeModal()">Назад</button>
            <button class="btn btn-green" style="flex:2" onclick="App.finishWorkout()">Сохранить в журнал</button>
          </div>
        </div>
      </div>
    `;
  } else if (m.type === 'workoutDetail') {
    const w = state.workouts.find(x => x.id === m.workoutId);
    if (!w) { App.closeModal(); return; }
    const tpl = getTemplate(w.templateId);
    const zone = w.readiness?.zone || 'green';
    root.innerHTML = `
      <div class="modal-backdrop" onclick="if(event.target===this)App.closeModal()">
        <div class="modal-sheet">
          <div class="sheet-grabber"></div>
          <div class="sheet-header">
            <div>
              <h2 class="sheet-title">${esc(w.templateName || tpl?.name || 'Тренировка')}</h2>
              <div class="row" style="gap:6px;margin-top:6px">
                <span class="badge ${ZONE_META[zone].badge}">${ZONE_META[zone].label} · ${w.readiness?.score || '—'} б.</span>
                <span class="xs">${fmtShortDate(w.date)} · ${fmtDurationMin(w.durationSec)}</span>
              </div>
            </div>
            <button class="btn-icon" aria-label="Закрыть" onclick="App.closeModal()">${ICONS.close}</button>
          </div>
          <div class="card-subtle" style="margin-bottom:14px">
            ${(w.entries || []).map(en => {
              const ex = resolveEntryExercise(en);
              const isSwapped = Boolean(en.originalExerciseId && en.exerciseId !== en.originalExerciseId);
              const sets = (en.sets || []).filter(s => s.done).map(s => `${s.weight}×${s.reps}`).join(', ');
              return `
                <div class="list-item">
                  <div class="row" style="gap:6px;flex-wrap:wrap">
                    <span style="font-weight:700">${esc(ex ? ex.name : en.exerciseId)}</span>
                    ${isSwapped ? `<span class="badge badge-yellow">Замена</span>` : ''}
                  </div>
                  <div class="small muted num">${esc(sets) || '—'}</div>
                  ${en.note ? `<div class="xs">Заметка: ${esc(en.note)}</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
          <button class="btn btn-danger btn-full" onclick="App.deleteWorkout('${esc(w.id)}')">${ICONS.trash} Удалить запись</button>
        </div>
      </div>
    `;
  } else if (m.type === 'exerciseEditor') {
    const d = m.draft;
    const alts = Array.isArray(d.alternatives) ? d.alternatives : [];
    const catalogCandidates = state.exercises.filter(e => e.id !== d.id);
    const hasSeedAlts = Boolean(
      !m.isNew && seedData?.exercises?.some(e => e.id === d.id && Array.isArray(e.alternatives) && e.alternatives.length)
    );

    root.innerHTML = `
      <div class="modal-backdrop fullscreen">
        <div class="modal-sheet">
          <div class="sheet-grabber"></div>
          <div class="sheet-header">
            <h2 class="sheet-title">${m.isNew ? 'Новое упражнение' : 'Упражнение'}</h2>
            <button class="btn-icon" aria-label="Закрыть" onclick="App.closeModal()">${ICONS.close}</button>
          </div>
          <div class="stack">
            <label class="field">Название
              <input type="text" value="${esc(d.name)}" oninput="App.editExDraft('name', this.value)">
            </label>
            <div class="grid-2">
              <label class="field">Группа мышц
                <select onchange="App.editExDraft('muscle', this.value)">
                  ${Object.keys(MUSCLE_LABELS).map(k => `<option value="${k}" ${d.muscle === k ? 'selected' : ''}>${MUSCLE_LABELS[k]}</option>`).join('')}
                </select>
              </label>
              <label class="field">Инвентарь
                <select onchange="App.editExDraft('equipment', this.value)">
                  ${Object.keys(EQUIP_LABELS).map(k => `<option value="${k}" ${d.equipment === k ? 'selected' : ''}>${EQUIP_LABELS[k]}</option>`).join('')}
                </select>
              </label>
              <label class="field">Шаг веса (кг)
                <input type="text" inputmode="decimal" value="${esc(d.weightStep)}" oninput="App.editExDraft('weightStep', this.value)">
              </label>
              <label class="field">Отдых (сек)
                <input type="text" inputmode="numeric" value="${esc(d.restSec)}" oninput="App.editExDraft('restSec', this.value)">
              </label>
            </div>
            <div class="toggle-row">
              <div>
                <div class="small" style="font-weight:700">Базовое (многосуставное)</div>
                <div class="xs">В жёлтом режиме светофор уберёт 1 подход</div>
              </div>
              <label class="switch">
                <input type="checkbox" ${d.isCompound ? 'checked' : ''} onchange="App.editExDraft('isCompound', this.checked)">
                <span class="switch-slider"></span>
              </label>
            </div>

            <div style="border-top:1px solid var(--border);padding-top:14px">
              <div class="row-between" style="margin-bottom:10px">
                <div class="row" style="gap:6px">
                  <strong class="small">Альтернативы (замены)</strong>
                  <span class="badge badge-neutral">${alts.length}</span>
                </div>
                ${hasSeedAlts ? `<button type="button" class="btn btn-sm btn-ghost" onclick="App.resetAltsToSeed()">${ICONS.rotateCcw} Стандарт</button>` : ''}
              </div>

              ${alts.length ? `
                <div class="stack" style="margin-bottom:12px">
                  ${alts.map((alt, idx) => `
                    <div class="card-subtle" id="alt-card-${idx}">
                      <div class="row-between" style="margin-bottom:8px">
                        <div class="row" style="gap:6px">
                          <span class="xs" style="font-weight:700">#${idx + 1}</span>
                          <span class="badge ${alt.inCatalog ? 'badge-green' : 'badge-neutral'}">${alt.inCatalog ? 'В базе' : 'Разовая'}</span>
                        </div>
                        <div class="row" style="gap:4px">
                          <button type="button" class="btn-icon" style="width:30px;height:30px" ${idx === 0 ? 'disabled' : ''} onclick="App.moveAlt(${idx}, -1)">${ICONS.arrowUp}</button>
                          <button type="button" class="btn-icon" style="width:30px;height:30px" ${idx === alts.length - 1 ? 'disabled' : ''} onclick="App.moveAlt(${idx}, 1)">${ICONS.arrowDown}</button>
                          <button type="button" class="btn-icon" style="width:30px;height:30px" onclick="App.removeAlt(${idx})">${ICONS.close}</button>
                        </div>
                      </div>

                      <div class="segmented" style="margin-bottom:10px">
                        <button type="button" class="${alt.inCatalog ? 'active' : ''}" onclick="App.setAltMode(${idx}, true)">Из базы</button>
                        <button type="button" class="${!alt.inCatalog ? 'active' : ''}" onclick="App.setAltMode(${idx}, false)">Разовая</button>
                      </div>

                      <div class="stack" style="gap:8px">
                        ${alt.inCatalog ? `
                          <label class="field">Упражнение из базы
                            <select onchange="App.selectAltCatalog(${idx}, this.value)">
                              ${catalogCandidates.map(e => {
                                const usedElsewhere = alts.some((o, oi) => oi !== idx && o.inCatalog && o.id === e.id);
                                return `<option value="${esc(e.id)}" ${e.id === alt.id ? 'selected' : ''} ${usedElsewhere ? 'disabled' : ''}>${esc(e.name)} (${MUSCLE_LABELS[e.muscle] || e.muscle})${usedElsewhere ? ' — уже есть' : ''}</option>`;
                              }).join('')}
                            </select>
                          </label>
                          <div class="xs">Инвентарь подтянется автоматически: ${EQUIP_LABELS[alt.equipment] || alt.equipment}</div>
                        ` : `
                          <label class="field">Название замены
                            <input type="text" id="alt-name-${idx}" placeholder="Например: Жим гантелей лёжа" value="${esc(alt.name)}" oninput="App.editAltField(${idx}, 'name', this.value)">
                          </label>
                          <label class="field">Инвентарь
                            <select onchange="App.editAltField(${idx}, 'equipment', this.value)">
                              ${Object.keys(EQUIP_LABELS).map(k => `<option value="${k}" ${alt.equipment === k ? 'selected' : ''}>${EQUIP_LABELS[k]}</option>`).join('')}
                            </select>
                          </label>
                        `}
                        <label class="field">Подсказка при замене
                          <textarea rows="2" style="resize:vertical" placeholder="Вес одной гантели, угол скамьи, хват..." oninput="App.editAltField(${idx}, 'note', this.value)">${esc(alt.note || '')}</textarea>
                        </label>
                      </div>
                    </div>
                  `).join('')}
                </div>
              ` : `<div class="xs" style="margin-bottom:10px">Замен пока нет — кнопка «Заменить» в зале появится после добавления.</div>`}

              <div class="grid-2">
                <button type="button" class="btn btn-sm" onclick="App.addAlt(true)">${ICONS.plus} Из базы</button>
                <button type="button" class="btn btn-sm" onclick="App.addAlt(false)">${ICONS.plus} Разовая</button>
              </div>
            </div>

            <div class="row" style="gap:8px;margin-top:8px">
              ${!m.isNew ? `<button type="button" class="btn btn-danger" onclick="App.deleteExercise('${esc(d.id)}')">${ICONS.trash}</button>` : ''}
              <button type="button" class="btn btn-primary" style="flex:1" onclick="App.saveExercise()">Сохранить</button>
            </div>
          </div>
        </div>
      </div>
    `;
  } else if (m.type === 'templateEditor') {
    const d = m.draft;
    root.innerHTML = `
      <div class="modal-backdrop fullscreen">
        <div class="modal-sheet">
          <div class="sheet-grabber"></div>
          <div class="sheet-header">
            <h2 class="sheet-title">${m.isNew ? 'Новый шаблон' : 'Редактор шаблона'}</h2>
            <button class="btn-icon" aria-label="Закрыть" onclick="App.closeModal()">${ICONS.close}</button>
          </div>
          <label class="field" style="margin-bottom:12px">Название шаблона
            <input type="text" value="${esc(d.name)}" oninput="App.editTplName(this.value)">
          </label>

          <div class="stack" style="margin-bottom:12px">
            ${d.items.map((it, idx) => {
              const ex = getExercise(it.exerciseId);
              return `
                <div class="card-subtle">
                  <div class="row-between" style="margin-bottom:8px">
                    <strong class="small">${esc(ex ? ex.name : it.exerciseId)}</strong>
                    <div class="row" style="gap:4px">
                      <button class="btn-icon" style="width:30px;height:30px" onclick="App.moveTplItem(${idx},-1)">${ICONS.arrowUp}</button>
                      <button class="btn-icon" style="width:30px;height:30px" onclick="App.moveTplItem(${idx},1)">${ICONS.arrowDown}</button>
                      <button class="btn-icon" style="width:30px;height:30px" onclick="App.removeTplItem(${idx})">${ICONS.close}</button>
                    </div>
                  </div>
                  <div class="grid-2">
                    <label class="field">Подходов
                      <input type="number" min="1" max="10" value="${it.sets}" onchange="App.editTplItem(${idx}, 'sets', Number(this.value))">
                    </label>
                    <label class="field">Повторы
                      <input type="text" value="${esc(it.repRange)}" oninput="App.editTplItem(${idx}, 'repRange', this.value)">
                    </label>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div class="card-subtle" style="margin-bottom:14px">
            <label class="field">Добавить упражнение из базы
              <div class="row" style="margin-top:4px">
                <select id="tpl-add-ex">
                  ${state.exercises.map(ex => `<option value="${esc(ex.id)}">${esc(ex.name)}</option>`).join('')}
                </select>
                <button class="btn-icon" style="background:var(--lime);color:#090d00;border:none;width:42px;height:42px" onclick="App.addTplItem()">${ICONS.plus}</button>
              </div>
            </label>
          </div>

          <button class="btn btn-primary btn-full" onclick="App.saveTemplate()">Сохранить шаблон</button>
        </div>
      </div>
    `;
  } else if (m.type === 'swap') {
    const entry = state.activeWorkout?.entries[m.eIdx];
    if (!entry) { App.closeModal(); return; }
    const origId = entry.originalExerciseId || entry.exerciseId;
    const sourceEx = getExercise(origId);
    const alts = (sourceEx && Array.isArray(sourceEx.alternatives)) ? sourceEx.alternatives : [];
    const isSwapped = Boolean(entry.originalExerciseId && entry.exerciseId !== entry.originalExerciseId);

    root.innerHTML = `
      <div class="modal-backdrop" onclick="if(event.target===this)App.closeModal()">
        <div class="modal-sheet">
          <div class="sheet-grabber"></div>
          <div class="sheet-header">
            <div>
              <h2 class="sheet-title">Замена</h2>
              <div class="xs" style="margin-top:2px">Исходное: ${esc(sourceEx ? sourceEx.name : origId)}</div>
            </div>
            <button class="btn-icon" aria-label="Закрыть" onclick="App.closeModal()">${ICONS.close}</button>
          </div>

          <div class="stack">
            ${isSwapped && sourceEx ? `
              <div class="card-subtle" style="border-color:rgba(166,255,0,0.4)">
                <div class="row-between" style="margin-bottom:8px">
                  <strong class="small">${esc(sourceEx.name)}</strong>
                  <span class="badge badge-accent">Оригинал</span>
                </div>
                <button class="btn btn-sm btn-primary btn-full" onclick="App.applySwap(${m.eIdx}, '${esc(sourceEx.id)}', true)">Вернуться к исходному</button>
              </div>
            ` : ''}

            ${alts.length ? alts.map(alt => {
              const isCurrent = entry.exerciseId === alt.id;
              return `
                <div class="card-subtle" style="${isCurrent ? 'border-color:var(--green)' : ''}">
                  <div class="row-between" style="align-items:flex-start;margin-bottom:6px">
                    <strong style="font-size:15px">${esc(alt.name)}</strong>
                    <span class="badge ${alt.inCatalog ? 'badge-green' : 'badge-neutral'}">${alt.inCatalog ? 'В базе' : 'Разовая'}</span>
                  </div>
                  <div class="row" style="gap:5px;margin-bottom:6px">
                    <span class="badge badge-neutral">${EQUIP_LABELS[alt.equipment] || alt.equipment}</span>
                  </div>
                  ${alt.note ? `<div class="small muted" style="margin-bottom:10px">${esc(alt.note)}</div>` : ''}
                  <button class="btn btn-sm ${isCurrent ? 'btn-ghost' : 'btn-primary'} btn-full" ${isCurrent ? 'disabled' : ''} onclick="App.applySwap(${m.eIdx}, '${esc(alt.id)}', false)">
                    ${isCurrent ? 'Выбрано сейчас' : 'Выбрать замену'}
                  </button>
                </div>
              `;
            }).join('') : '<div class="small muted">Для этого упражнения замены не заданы</div>'}
          </div>
        </div>
      </div>
    `;
  } else if (m.type === 'confirm') {
    root.innerHTML = `
      <div class="modal-backdrop" onclick="if(event.target===this)App.closeModal()">
        <div class="modal-sheet">
          <div class="sheet-grabber"></div>
          <h2 class="sheet-title" style="margin-bottom:8px">${esc(m.title)}</h2>
          <div class="small muted" style="margin-bottom:18px">${esc(m.message)}</div>
          <div class="row" style="gap:8px">
            <button class="btn btn-ghost" style="flex:1" onclick="App.closeModal()">Отмена</button>
            <button class="btn ${m.danger ? 'btn-danger' : 'btn-primary'}" style="flex:1" onclick="App.runConfirm()">${esc(m.confirmLabel || 'Подтвердить')}</button>
          </div>
        </div>
      </div>
    `;
  }
}

/* ---- Main Render ---- */
function render() {
  if (!state) return;
  const app = document.getElementById('app');
  if (ui.tab === 'today') app.innerHTML = renderToday();
  else if (ui.tab === 'gym') app.innerHTML = renderGym();
  else if (ui.tab === 'progress') app.innerHTML = renderProgress();
  else app.innerHTML = renderPlan();

  document.querySelectorAll('#bottom-nav .nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === ui.tab);
  });
  const dot = document.getElementById('active-dot');
  if (dot) dot.style.display = state.activeWorkout ? 'block' : 'none';
  renderRestDock();
  renderModal();
}

document.querySelectorAll('#bottom-nav .nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (!state) return;
    ui.tab = btn.dataset.tab;
    render();
    window.scrollTo({ top: 0 });
  });
});

/* ---- Public Actions ---- */
let pendingConfirmFn = null;

window.App = {
  switchTab(tab) {
    if (!state) return;
    ui.tab = tab;
    render();
    window.scrollTo({ top: 0 });
  },
  goSettings() {
    if (!state) return;
    ui.tab = 'plan';
    ui.planSub = 'settings';
    render();
    window.scrollTo({ top: 0 });
  },
  openBalance() {
    if (!state) return;
    ui.tab = 'progress';
    ui.progressSub = 'balance';
    render();
    window.scrollTo({ top: 0 });
  },
  openHistory() {
    if (!state) return;
    ui.tab = 'progress';
    ui.progressSub = 'history';
    render();
    window.scrollTo({ top: 0 });
  },
  setProgressSub(sub) { ui.progressSub = sub; render(); },
  setPlanSub(sub) { ui.planSub = sub; render(); },
  setStrengthEx(id) { ui.strengthExId = id; render(); },
  setExSearch(val) {
    ui.exerciseSearch = val;
    const pos = document.activeElement?.selectionStart || val.length;
    render();
    const input = document.getElementById('ex-search-input');
    if (input) { input.focus(); try { input.setSelectionRange(pos, pos); } catch (e) {} }
  },
  setMuscleFilter(m) { ui.muscleFilter = m; render(); },
  closeModal() { ui.modal = null; renderModal(); },

  openReadiness(templateId) {
    const yKcal = getYesterdayKcal();
    ui.modal = {
      type: 'readiness',
      templateId: templateId || state.templates[0]?.id,
      sleep: 2,
      energy: 2,
      body: 2,
      yesterdayKcal: yKcal,
      heavyYesterday: yKcal >= state.settings.heavyYesterdayKcalThreshold,
      overrideZone: null
    };
    renderModal();
  },
  updateReadiness(field, val) {
    if (!ui.modal || ui.modal.type !== 'readiness') return;
    ui.modal[field] = val;
    if (field !== 'overrideZone' && field !== 'templateId') {
      ui.modal.overrideZone = null;
    }
    rerenderModalKeepScroll();
  },
  confirmStartWorkout() {
    const m = ui.modal;
    const score = Math.max(3, m.sleep + m.energy + m.body - (m.heavyYesterday ? 1 : 0));
    const zone = m.overrideZone || computeReadinessZone(score);
    startWorkoutFromTemplate(m.templateId, {
      sleep: m.sleep,
      energy: m.energy,
      body: m.body,
      heavyYesterday: m.heavyYesterday,
      score,
      zone
    });
  },
  skipReadiness() {
    const tid = ui.modal?.templateId;
    startWorkoutFromTemplate(tid, { sleep: 2, energy: 2, body: 2, heavyYesterday: false, score: 8, zone: 'green' });
  },
  replaceWithCardio() {
    ui.modal = {
      type: 'activity',
      actType: 'cardio',
      minutes: '30',
      distanceKm: '',
      activeKcal: '220',
      date: todayStr(0)
    };
    renderModal();
  },

  /* Active Workout */
  editSet(eIdx, sIdx, field, val) {
    const s = state.activeWorkout?.entries[eIdx]?.sets[sIdx];
    if (!s) return;
    s[field] = val === '' ? '' : numParse(val, 0);
    saveState();
  },
  stepSet(eIdx, sIdx, field, dir) {
    const entry = state.activeWorkout?.entries[eIdx];
    const s = entry?.sets[sIdx];
    const ex = entry ? resolveEntryExercise(entry) : null;
    if (!s || !ex) return;
    const step = field === 'weight' ? (Number(ex.weightStep) || 2.5) : 1;
    const next = Math.max(0, Math.round(((numParse(s[field], 0)) + dir * step) * 100) / 100);
    s[field] = next;
    const input = document.getElementById(`${field === 'weight' ? 'w' : 'r'}-${eIdx}-${sIdx}`);
    if (input) input.value = next;
    saveState();
  },
  toggleSet(eIdx, sIdx) {
    const entry = state.activeWorkout?.entries[eIdx];
    const s = entry?.sets[sIdx];
    if (!s) return;
    unlockAudio();
    s.done = !s.done;
    s.weight = numParse(s.weight, 0);
    s.reps = numParse(s.reps, 0);
    saveState();
    if (s.done) startRestTimer(entry.restSec || state.settings.defaultRestSec);
    render();
  },
  addSet(eIdx) {
    const entry = state.activeWorkout?.entries[eIdx];
    if (!entry) return;
    const last = entry.sets[entry.sets.length - 1];
    entry.sets.push({ weight: last ? last.weight : 0, reps: last ? last.reps : 10, done: false });
    saveState();
    render();
  },
  removeSet(eIdx) {
    const entry = state.activeWorkout?.entries[eIdx];
    if (!entry || entry.sets.length <= 1) return;
    entry.sets.pop();
    saveState();
    render();
  },
  editNote(eIdx, val) {
    const entry = state.activeWorkout?.entries[eIdx];
    if (!entry) return;
    entry.note = val;
    saveState();
  },
  openSwapModal(eIdx) {
    ui.modal = { type: 'swap', eIdx };
    renderModal();
  },
  applySwap(eIdx, altId, isRevert) {
    const entry = state.activeWorkout?.entries[eIdx];
    if (!entry) return;
    const origId = entry.originalExerciseId || entry.exerciseId;
    const sourceEx = getExercise(origId);
    const zone = state.activeWorkout.readiness?.zone || 'green';

    if (isRevert && sourceEx) {
      entry.exerciseId = origId;
      delete entry.originalExerciseId;
      delete entry.customName;
      delete entry.customEquipment;
      delete entry.customMuscle;
      delete entry.weightStep;
      delete entry.isCompound;
      const last = getLastEntry(sourceEx.id);
      const lastDone = last ? last.entry.sets.filter(s => s.done) : [];
      entry.restSec = (sourceEx.restSec || state.settings.defaultRestSec || 90) + (zone === 'red' ? 30 : 0);
      if (lastDone.length) {
        entry.sets.forEach((s, i) => {
          if (!s.done) {
            const prevSet = lastDone[i] || lastDone[lastDone.length - 1];
            const baseW = Number(prevSet.weight) || s.weight;
            s.weight = zone === 'red' && baseW > 0 ? roundToStep(baseW * 0.8, sourceEx.weightStep) : baseW;
            s.reps = Number(prevSet.reps) || s.reps;
          }
        });
      }
      entry.hint = zone === 'green' ? buildGreenHint(last, sourceEx, entry.repRange) : 'Возврат к исходному упражнению';
      ui.modal = null;
      saveState();
      render();
      toast('Возвращено исходное упражнение');
      return;
    }

    const alt = (sourceEx?.alternatives || []).find(a => a.id === altId);
    if (!alt) return;
    entry.originalExerciseId = origId;
    const catEx = alt.inCatalog ? getExercise(alt.id) : null;

    if (catEx) {
      entry.exerciseId = catEx.id;
      delete entry.customName;
      delete entry.customEquipment;
      delete entry.customMuscle;
      delete entry.weightStep;
      delete entry.isCompound;
      entry.restSec = (catEx.restSec || state.settings.defaultRestSec || 90) + (zone === 'red' ? 30 : 0);
      const last = getLastEntry(catEx.id);
      const lastDone = last ? last.entry.sets.filter(s => s.done) : [];
      if (lastDone.length) {
        entry.sets.forEach((s, i) => {
          if (!s.done) {
            const prevSet = lastDone[i] || lastDone[lastDone.length - 1];
            const baseW = Number(prevSet.weight) || s.weight;
            s.weight = zone === 'red' && baseW > 0 ? roundToStep(baseW * 0.8, catEx.weightStep) : baseW;
            s.reps = Number(prevSet.reps) || s.reps;
          }
        });
      }
      entry.hint = alt.note || (lastDone.length ? 'Подставлен прошлый вес из базы' : '');
    } else {
      entry.exerciseId = alt.id;
      entry.customName = alt.name;
      entry.customEquipment = alt.equipment;
      entry.customMuscle = sourceEx?.muscle || 'chest';
      entry.weightStep = sourceEx?.weightStep || 2.5;
      entry.isCompound = Boolean(sourceEx?.isCompound);
      entry.hint = alt.note || 'Разовая замена на эту тренировку';
    }

    ui.modal = null;
    saveState();
    render();
    toast(`Заменено на: ${alt.name}`);
  },
  startRest(sec) { unlockAudio(); startRestTimer(sec); },
  adjustRest(delta) { adjustRestTimer(delta); },
  stopRest() { stopRestTimer(); },

  openFinishModal() { ui.modal = { type: 'finish' }; renderModal(); },
  finishWorkout() {
    const w = state.activeWorkout;
    if (!w) return;
    const record = {
      id: w.id,
      date: w.date,
      templateId: w.templateId,
      templateName: w.templateName,
      durationSec: Math.max(60, Math.floor((Date.now() - w.startedAt) / 1000)),
      readiness: w.readiness,
      entries: w.entries.map(e => ({
        exerciseId: e.exerciseId,
        originalExerciseId: e.originalExerciseId || undefined,
        customName: e.customName || undefined,
        customEquipment: e.customEquipment || undefined,
        customMuscle: e.customMuscle || undefined,
        weightStep: e.customName ? e.weightStep : undefined,
        note: e.note || '',
        sets: e.sets.filter(s => s.done).map(s => ({ weight: numParse(s.weight, 0), reps: numParse(s.reps, 0), done: true }))
      })).filter(e => e.sets.length > 0)
    };
    state.workouts.push(record);
    state.activeWorkout = null;
    state.restTimer = null;
    ui.modal = null;
    ui.tab = 'progress';
    ui.progressSub = 'history';
    saveState();
    syncWakeLock();
    render();
    toast('Тренировка сохранена!');
  },
  confirmCancelWorkout() {
    pendingConfirmFn = () => {
      state.activeWorkout = null;
      state.restTimer = null;
      ui.modal = null;
      ui.tab = 'today';
      saveState();
      syncWakeLock();
      render();
      toast('Тренировка отменена');
    };
    ui.modal = {
      type: 'confirm',
      title: 'Отменить тренировку?',
      message: 'Несохранённые подходы этой сессии будут удалены.',
      confirmLabel: 'Отменить',
      danger: true
    };
    renderModal();
  },

  /* Activities */
  openActivitySheet() {
    ui.modal = {
      type: 'activity',
      actType: 'walk',
      minutes: '40',
      distanceKm: '',
      activeKcal: '220',
      date: todayStr(0)
    };
    renderModal();
  },
  setActField(field, val, silent = false) {
    if (!ui.modal || ui.modal.type !== 'activity') return;
    ui.modal[field] = val;
    if (!silent) rerenderModalKeepScroll();
  },
  saveActivity() {
    const m = ui.modal;
    const minutes = Math.round(numParse(m.minutes, 0));
    const activeKcal = Math.round(numParse(m.activeKcal, 0));
    const distanceKm = numParse(m.distanceKm, 0);
    if (!minutes && !activeKcal) {
      toast('Укажите время или ккал');
      return;
    }
    state.extraActivities.push({
      id: uid('act'),
      date: m.date || todayStr(0),
      type: m.actType,
      minutes,
      distanceKm,
      activeKcal
    });
    ui.modal = null;
    saveState();
    render();
    toast('Активность добавлена');
  },
  deleteActivity(id) {
    state.extraActivities = state.extraActivities.filter(a => a.id !== id);
    saveState();
    render();
    toast('Активность удалена');
  },

  /* Body metrics */
  openBodyQuick() {
    ui.tab = 'progress';
    ui.progressSub = 'body';
    render();
    setTimeout(() => document.getElementById('bm-weight')?.focus(), 80);
  },
  saveBodyMetric() {
    const weightKg = numParse(document.getElementById('bm-weight')?.value, 0);
    if (!weightKg) {
      toast('Введите вес тела');
      return;
    }
    const date = document.getElementById('bm-date')?.value || todayStr(0);
    const waistCm = numParse(document.getElementById('bm-waist')?.value, 0) || null;
    const chestCm = numParse(document.getElementById('bm-chest')?.value, 0) || null;
    const thighCm = numParse(document.getElementById('bm-thigh')?.value, 0) || null;
    const armCm = numParse(document.getElementById('bm-arm')?.value, 0) || null;
    state.bodyMetrics.push({ id: uid('m'), date, weightKg, waistCm, chestCm, thighCm, armCm });
    saveState();
    render();
    toast('Замер сохранён');
  },
  deleteMetric(id) {
    state.bodyMetrics = state.bodyMetrics.filter(m => m.id !== id);
    saveState();
    render();
  },

  /* History */
  openWorkoutDetail(id) { ui.modal = { type: 'workoutDetail', workoutId: id }; renderModal(); },
  deleteWorkout(id) {
    state.workouts = state.workouts.filter(w => w.id !== id);
    ui.modal = null;
    saveState();
    render();
    toast('Запись удалена');
  },

  /* Exercises CRUD (with alternatives editor) */
  openExerciseEditor(id) {
    if (id) {
      const ex = getExercise(id);
      const draft = clone(ex);
      if (!Array.isArray(draft.alternatives)) draft.alternatives = [];
      ui.modal = { type: 'exerciseEditor', isNew: false, draft };
    } else {
      ui.modal = {
        type: 'exerciseEditor',
        isNew: true,
        draft: { id: uid('ex'), name: '', equipment: 'machine', muscle: 'chest', weightStep: 2.5, restSec: 90, isCompound: false, alternatives: [] }
      };
    }
    renderModal();
  },
  editExDraft(field, val) {
    if (!ui.modal || ui.modal.type !== 'exerciseEditor') return;
    ui.modal.draft[field] = val;
  },
  addAlt(inCatalog) {
    const d = ui.modal?.draft;
    if (!d) return;
    if (!Array.isArray(d.alternatives)) d.alternatives = [];

    if (inCatalog) {
      const usedIds = new Set(d.alternatives.filter(a => a.inCatalog).map(a => a.id));
      const pool = state.exercises.filter(e => e.id !== d.id && !usedIds.has(e.id));
      const pick = pool.find(e => e.muscle === d.muscle) || pool[0];
      if (!pick) {
        toast('Нет свободных упражнений в базе для добавления');
        return;
      }
      d.alternatives.push({ id: pick.id, name: pick.name, equipment: pick.equipment, inCatalog: true, note: '' });
    } else {
      d.alternatives.push({ id: uid('alt'), name: '', equipment: d.equipment || 'machine', inCatalog: false, note: '' });
    }

    const idx = d.alternatives.length - 1;
    rerenderModalKeepScroll();
    setTimeout(() => {
      document.getElementById(`alt-card-${idx}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (!inCatalog) document.getElementById(`alt-name-${idx}`)?.focus();
    }, 40);
  },
  setAltMode(idx, inCatalog) {
    const d = ui.modal?.draft;
    const alt = d?.alternatives?.[idx];
    if (!alt || Boolean(alt.inCatalog) === Boolean(inCatalog)) return;

    if (inCatalog) {
      const usedIds = new Set(d.alternatives.filter((a, i) => i !== idx && a.inCatalog).map(a => a.id));
      const pool = state.exercises.filter(e => e.id !== d.id && !usedIds.has(e.id));
      const pick = pool.find(e => e.muscle === d.muscle) || pool[0];
      if (!pick) {
        toast('Нет доступных упражнений в базе');
        return;
      }
      d.alternatives[idx] = { id: pick.id, name: pick.name, equipment: pick.equipment, inCatalog: true, note: alt.note || '' };
    } else {
      d.alternatives[idx] = { id: uid('alt'), name: alt.name || '', equipment: alt.equipment || d.equipment || 'machine', inCatalog: false, note: alt.note || '' };
    }
    rerenderModalKeepScroll();
  },
  selectAltCatalog(idx, exId) {
    const alt = ui.modal?.draft?.alternatives?.[idx];
    const ex = getExercise(exId);
    if (!alt || !ex) return;
    alt.id = ex.id;
    alt.name = ex.name;
    alt.equipment = ex.equipment;
    rerenderModalKeepScroll();
  },
  editAltField(idx, field, val) {
    const alt = ui.modal?.draft?.alternatives?.[idx];
    if (!alt) return;
    alt[field] = val;
  },
  moveAlt(idx, dir) {
    const arr = ui.modal?.draft?.alternatives;
    if (!Array.isArray(arr)) return;
    const ni = idx + dir;
    if (ni < 0 || ni >= arr.length) return;
    [arr[idx], arr[ni]] = [arr[ni], arr[idx]];
    rerenderModalKeepScroll();
  },
  removeAlt(idx) {
    const arr = ui.modal?.draft?.alternatives;
    if (!Array.isArray(arr)) return;
    arr.splice(idx, 1);
    rerenderModalKeepScroll();
  },
  resetAltsToSeed() {
    const d = ui.modal?.draft;
    if (!d) return;
    const def = seedData?.exercises?.find(e => e.id === d.id);
    if (!def || !Array.isArray(def.alternatives)) return;
    d.alternatives = clone(def.alternatives);
    rerenderModalKeepScroll();
    toast('Подставлены замены из program.json (нажмите «Сохранить»)');
  },
  saveExercise() {
    const d = ui.modal.draft;
    d.name = String(d.name || '').trim();
    if (!d.name) { toast('Введите название'); return; }
    d.weightStep = Math.max(0.5, numParse(d.weightStep, 2.5));
    d.restSec = Math.max(30, Math.round(numParse(d.restSec, 90)));

    const rawAlts = Array.isArray(d.alternatives) ? d.alternatives : [];
    const cleanedAlts = [];
    const seenIds = new Set();

    for (const a of rawAlts) {
      const note = String(a.note || '').trim();
      if (a.inCatalog) {
        const target = getExercise(a.id);
        if (!target || target.id === d.id) continue;
        if (seenIds.has(target.id)) {
          toast(`Замена «${target.name}» добавлена дважды`);
          return;
        }
        seenIds.add(target.id);
        cleanedAlts.push({ id: target.id, name: target.name, equipment: target.equipment, inCatalog: true, note });
      } else {
        const altName = String(a.name || '').trim();
        if (!altName) {
          toast('Укажите название разовой замены или удалите пустую карточку');
          return;
        }
        const altId = a.id || uid('alt');
        seenIds.add(altId);
        cleanedAlts.push({ id: altId, name: altName, equipment: a.equipment || d.equipment || 'machine', inCatalog: false, note });
      }
    }
    d.alternatives = cleanedAlts;

    if (ui.modal.isNew) {
      state.exercises.push(d);
    } else {
      const idx = state.exercises.findIndex(e => e.id === d.id);
      if (idx >= 0) state.exercises[idx] = d;
      state.exercises.forEach(e => {
        if (!Array.isArray(e.alternatives)) return;
        e.alternatives.forEach(a => {
          if (a.inCatalog && a.id === d.id) {
            a.name = d.name;
            a.equipment = d.equipment;
          }
        });
      });
    }
    ui.modal = null;
    saveState();
    render();
    toast('Упражнение сохранено');
  },
  deleteExercise(id) {
    state.exercises = state.exercises.filter(e => e.id !== id);
    state.templates.forEach(t => { t.items = t.items.filter(it => it.exerciseId !== id); });
    state.exercises.forEach(e => {
      if (!Array.isArray(e.alternatives)) return;
      e.alternatives = e.alternatives.map(a =>
        a.inCatalog && a.id === id ? { ...a, inCatalog: false } : a
      );
    });
    ui.modal = null;
    saveState();
    render();
    toast('Упражнение удалено');
  },

  /* Templates CRUD */
  openTemplateEditor(id) {
    if (id) {
      ui.modal = { type: 'templateEditor', isNew: false, draft: clone(getTemplate(id)) };
    } else {
      ui.modal = { type: 'templateEditor', isNew: true, draft: { id: uid('tpl'), name: 'Новый шаблон', items: [] } };
    }
    renderModal();
  },
  editTplName(val) { if (ui.modal?.draft) ui.modal.draft.name = val; },
  editTplItem(idx, field, val) {
    if (!ui.modal?.draft?.items[idx]) return;
    ui.modal.draft.items[idx][field] = val;
  },
  moveTplItem(idx, dir) {
    const arr = ui.modal.draft.items;
    const ni = idx + dir;
    if (ni < 0 || ni >= arr.length) return;
    [arr[idx], arr[ni]] = [arr[ni], arr[idx]];
    rerenderModalKeepScroll();
  },
  removeTplItem(idx) { ui.modal.draft.items.splice(idx, 1); rerenderModalKeepScroll(); },
  addTplItem() {
    const sel = document.getElementById('tpl-add-ex');
    if (!sel || !sel.value) return;
    ui.modal.draft.items.push({ exerciseId: sel.value, sets: 3, repRange: '8-12' });
    rerenderModalKeepScroll();
  },
  saveTemplate() {
    const d = ui.modal.draft;
    d.name = String(d.name || '').trim() || 'Шаблон';
    if (!d.items.length) { toast('Добавьте хотя бы 1 упражнение'); return; }
    if (ui.modal.isNew) state.templates.push(d);
    else {
      const idx = state.templates.findIndex(t => t.id === d.id);
      if (idx >= 0) state.templates[idx] = d;
    }
    ui.modal = null;
    saveState();
    render();
    toast('Шаблон сохранён');
  },
  deleteTemplate(id) {
    if (state.templates.length <= 1) return;
    pendingConfirmFn = () => {
      state.templates = state.templates.filter(t => t.id !== id);
      ui.modal = null;
      saveState();
      render();
      toast('Шаблон удалён');
    };
    ui.modal = { type: 'confirm', title: 'Удалить шаблон?', message: 'Прошлые тренировки в истории останутся.', confirmLabel: 'Удалить', danger: true };
    renderModal();
  },

  /* Settings & Data */
  updateSetting(key, val) {
    state.settings[key] = val;
    saveState();
    if (key === 'keepScreenAwake') syncWakeLock();
    toast('Сохранено');
  },
  testAlert() {
    triggerAlert();
    toast('Сигнал отправлен (на iOS вибрация в вебе отключена)');
  },
  exportJSON() {
    const payload = {
      version: state.version,
      settings: state.settings,
      exercises: state.exercises,
      templates: state.templates,
      workouts: state.workouts,
      extraActivities: state.extraActivities,
      bodyMetrics: state.bodyMetrics
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fitness-backup-${todayStr(0)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast('Файл JSON скачан');
  },
  importJSON(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (!parsed || typeof parsed !== 'object') throw new Error('bad format');
        state = normalizeState({ ...parsed, isDemo: false, activeWorkout: null, restTimer: null });
        ui.strengthExId = state.exercises[0]?.id || '';
        saveState();
        render();
        toast('Данные импортированы');
      } catch (e) {
        toast('Ошибка: некорректный JSON-файл');
      }
      event.target.value = '';
    };
    reader.readAsText(file);
  },
  confirmClearHistory() {
    pendingConfirmFn = () => {
      state.workouts = [];
      state.extraActivities = [];
      state.bodyMetrics = [];
      state.activeWorkout = null;
      state.restTimer = null;
      state.isDemo = false;
      ui.modal = null;
      saveState();
      syncWakeLock();
      render();
      toast(`История очищена — ${state.templates.length} шабл. и ${state.exercises.length} упр. на месте`);
    };
    ui.modal = {
      type: 'confirm',
      title: 'Очистить историю?',
      message: `Будут удалены тренировки, активности с часов и замеры. Настройки, упражнения (${state.exercises.length}) и шаблоны (${state.templates.length}) сохранятся.`,
      confirmLabel: 'Очистить',
      danger: true
    };
    renderModal();
  },
  confirmRestoreDemo() {
    pendingConfirmFn = () => {
      state = createInitialState(true);
      ui.strengthExId = state.exercises[1]?.id || state.exercises[0]?.id || '';
      ui.modal = null;
      saveState();
      syncWakeLock();
      render();
      toast('Демо-данные восстановлены');
    };
    ui.modal = {
      type: 'confirm',
      title: 'Восстановить демо-данные?',
      message: 'Текущая база будет заменена стартовым набором из data/program.json и свежей демо-историей.',
      confirmLabel: 'Восстановить',
      danger: false
    };
    renderModal();
  },
  runConfirm() {
    if (typeof pendingConfirmFn === 'function') {
      const fn = pendingConfirmFn;
      pendingConfirmFn = null;
      fn();
    } else {
      ui.modal = null;
      renderModal();
    }
  }
};

/* Initial Boot */
async function init() {
  try {
    const res = await fetch('./data/program.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    if (!json.settings || !Array.isArray(json.exercises) || !Array.isArray(json.templates)) {
      throw new Error('В program.json отсутствуют settings, exercises или templates');
    }
    seedData = json;
  } catch (err) {
    document.getElementById('app').innerHTML = `
      <div class="card" style="margin-top:24px;border-color:rgba(255,69,58,0.4)">
        <h2 class="card-title" style="color:var(--red);margin-bottom:8px">Не удалось загрузить data/program.json</h2>
        <div class="small muted">
          Откройте проект через Live Server в VS Code или локальный сервер (не двойным кликом по файлу).
          <div class="xs" style="margin-top:8px">${esc(err.message)}</div>
        </div>
      </div>
    `;
    return;
  }

  state = loadState();
  ui.strengthExId = state.exercises[1] ? state.exercises[1].id : (state.exercises[0]?.id || '');
  syncWakeLock();
  render();
}

init();

/* Service Worker Registration */
function registerSW() {
  if (!('serviceWorker' in navigator)) return;
  const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  if (location.protocol !== 'https:' && !isLocal) return;
  const doRegister = () => {
    navigator.serviceWorker.register('./sw.js', { scope: './' })
      .catch(err => console.warn('SW не зарегистрирован:', err));
  };
  if (document.readyState === 'complete') doRegister();
  else window.addEventListener('load', doRegister);
}

registerSW();
