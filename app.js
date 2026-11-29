// ==========================================================================
// 104 ✦ — Core Application Logic (Single Source of Truth in localStorage)
// ==========================================================================

const STORAGE_KEY = '104_data_v1';
const DRAFT_KEY = '104_quick_note_draft';

const HABITS_CONFIG = [
  { id: 'coursera_ml', name: 'Coursera ML', emoji: '🧠', colorVar: '--c-core', defaultTarget: 5 },
  { id: 'coursera_fs', name: 'Coursera FS', emoji: '🌐', colorVar: '--c-fs', defaultTarget: 5 },
  { id: 'coursera_ds', name: 'Coursera DS', emoji: '📈', colorVar: '--c-mldata', defaultTarget: 5 },
  { id: 'dsa',         name: 'DSA',         emoji: '🧩', colorVar: '--c-dsa', defaultTarget: 5 },
  { id: 'guitar',      name: 'Guitar',      emoji: '🎸', colorVar: '--c-guitar', defaultTarget: 5 },
  { id: 'gym',         name: 'Gym',         emoji: '🏋️', colorVar: '--c-gym', defaultTarget: 4 },
  { id: 'editing',     name: 'Editing',     emoji: '🎬', colorVar: '--c-movies', defaultTarget: 5 },
  { id: 'language',    name: 'Language',    emoji: '🗣️', colorVar: '--c-lang', defaultTarget: 5 },
  { id: 'english',     name: 'English',     emoji: '🇬🇧', colorVar: '--c-acad', defaultTarget: 5 },
  { id: 'flute',       name: 'Flute',       emoji: '🪈', colorVar: '--c-flute', defaultTarget: 5, optional: true }
];

const BLOCK_PALETTES = {
  'Core study':         { tint: 'var(--c-core-tint)',   head: 'var(--c-core-head)',   accent: 'var(--c-core-accent)',   icon: '📘' },
  'DSA':                { tint: 'var(--c-dsa-tint)',    head: 'var(--c-dsa-head)',    accent: 'var(--c-dsa-accent)',    icon: '🧩' },
  'Academics':          { tint: 'var(--c-acad-tint)',   head: 'var(--c-acad-head)',   accent: 'var(--c-acad-accent)',   icon: '🎓' },
  'ML / Data parallel': { tint: 'var(--c-mldata-tint)', head: 'var(--c-mldata-head)', accent: 'var(--c-mldata-accent)', icon: '🤖' },
  'Full stack':         { tint: 'var(--c-fs-tint)',     head: 'var(--c-fs-head)',     accent: 'var(--c-fs-accent)',     icon: '🌐' },
  'GATE DA':            { tint: 'var(--c-gate-tint)',   head: 'var(--c-gate-head)',   accent: 'var(--c-gate-accent)',   icon: '🎯' },
  'Personal':           { tint: 'var(--c-movies-tint)', head: 'var(--c-movies-head)', accent: 'var(--c-movies-accent)', icon: '💜' }
};

const PHASES_LIST = [
  'Parallel foundations',
  'Intermediate data science',
  'Deep learning',
  'Deep learning applications',
  'Exams and research',
  'Internship target 2 + deployment',
  'MLOps + research',
  'Integrated engineering',
  'Portfolio + manuscript',
  'Exams and submissions',
  'Internship target 3',
  'DSA strengthening',
  'DSA trees and graphs',
  'DP and algorithms',
  'CS fundamentals',
  'Systems and APIs',
  'Exam + applications',
  'ML interviews',
  'Contingency extension'
];

function createDefaultState() {
  return {
    settings: {
      startDate: '2026-12-01',
      darkMode: false,
      fluteEnabled: false,
      fluteStart: '2027-06-01',
      guitarGoal: '',
      guitarGoalReached: false,
      languageSelected: 'Spanish',
      weeklyTargets: {
        coursera_ml: 5,
        coursera_fs: 5,
        coursera_ds: 5,
        dsa: 5,
        guitar: 5,
        gym: 4,
        editing: 5,
        language: 5,
        english: 5,
        flute: 5
      }
    },
    tasks: {},
    daily: {},
    weekly: {},
    monthly: {},
    notes: [],
    trackers: {
      projects: [
        { id: 'P1', label: 'P1 · Apr 2027', topic: '', done: false, notes: '', checks: { code: false, readme: false, setup: false, tests: false, results: false, limitations: false, demo: false } },
        { id: 'P2', label: 'P2 · Jun 2027', topic: '', done: false, notes: '', checks: { code: false, readme: false, setup: false, tests: false, results: false, limitations: false, demo: false } },
        { id: 'P3', label: 'P3 · Aug 2027', topic: '', done: false, notes: '', checks: { code: false, readme: false, setup: false, tests: false, results: false, limitations: false, demo: false } },
        { id: 'P4', label: 'P4 · Oct 2027', topic: '', done: false, notes: '', checks: { code: false, readme: false, setup: false, tests: false, results: false, limitations: false, demo: false } },
        { id: 'P5', label: 'P5 · Dec 2027', topic: '', done: false, notes: '', checks: { code: false, readme: false, setup: false, tests: false, results: false, limitations: false, demo: false } },
        { id: 'P6', label: 'P6 · Feb 2028', topic: '', done: false, notes: '', checks: { code: false, readme: false, setup: false, tests: false, results: false, limitations: false, demo: false } },
        { id: 'P7', label: 'P7 · Apr 2028', topic: '', done: false, notes: '', checks: { code: false, readme: false, setup: false, tests: false, results: false, limitations: false, demo: false } },
        { id: 'P8', label: 'P8 · Jun 2028', topic: '', done: false, notes: '', checks: { code: false, readme: false, setup: false, tests: false, results: false, limitations: false, demo: false } }
      ],
      internships: [
        { id: 'I1', label: 'Internship #1 · Summer 2027 (apply from March)', status: 'Not started', notes: '' },
        { id: 'I2', label: 'Internship #2 · Winter 2027/28 (apply from September)', status: 'Not started', notes: '' },
        { id: 'I3', label: 'Internship #3 · Summer 2028 (apply from January)', status: 'Not started', notes: '' }
      ],
      research: {
        milestones: [
          { id: 'r1', label: 'Mentor / literature (Sep–Nov 2027)', done: false },
          { id: 'r2', label: 'Question / data / baseline (Dec 2027–Feb 2028)', done: false },
          { id: 'r3', label: 'Experiments (Mar–Apr 2028)', done: false },
          { id: 'r4', label: 'Revise and submit (May–Aug 2028)', done: false }
        ],
        notes: ''
      },
      counters: {
        dsaManualOffset: 0,
        cgpa: ''
      },
      gateMocks: []
    },
    meta: {
      lastSaved: new Date().toISOString(),
      lastExport: null
    }
  };
}

let state = loadState();
let ui = {
  activeTab: 'today',
  selectedDate: toISODate(new Date()),
  selectedMonth: '2026-12',
  expandedHabitDetails: {},
  openWeeks: {},
  dashboardHabitRange: 'week',
  dashboardBlockFilter: 'All',
  dashboardStatusFilter: 'All',
  dashboardSearch: '',
  notesFilterType: 'All',
  notesFilterTag: 'All',
  notesFilterMonth: 'All',
  notesFilterWeek: 'All',
  notesSearch: '',
  backupBannerDismissed: false
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    const def = createDefaultState();
    return {
      ...def,
      ...parsed,
      settings: { ...def.settings, ...(parsed.settings || {}), weeklyTargets: { ...def.settings.weeklyTargets, ...(parsed.settings?.weeklyTargets || {}) } },
      trackers: { ...def.trackers, ...(parsed.trackers || {}) },
      meta: { ...def.meta, ...(parsed.meta || {}) }
    };
  } catch (e) {
    return createDefaultState();
  }
}

function saveState(skipRender = false) {
  state.meta.lastSaved = new Date().toISOString();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateSaveIndicator();
  if (!skipRender) {
    updateTopbarMetrics();
  }
}

function updateSaveIndicator() {
  const badge = document.getElementById('saveBadge');
  const timeEl = document.getElementById('lastSavedTime');
  if (badge) badge.textContent = 'Saved ✓';
  if (timeEl && state.meta.lastSaved) {
    const d = new Date(state.meta.lastSaved);
    timeEl.textContent = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }
}

function toISODate(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseISODate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function addDays(iso, delta) {
  const dt = parseISODate(iso);
  dt.setDate(dt.getDate() + delta);
  return toISODate(dt);
}

function formatReadableDate(iso) {
  const dt = parseISODate(iso);
  return dt.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

function escapeHTML(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getWeekNumberForDate(isoDate) {
  const start = parseISODate(state.settings.startDate || '2026-12-01');
  const target = parseISODate(isoDate);
  const diffDays = Math.floor((target - start) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) return 1;
  const wk = Math.floor(diffDays / 7) + 1;
  return Math.min(Math.max(wk, 1), 128);
}

function getDatesForWeek(weekNum) {
  const start = parseISODate(state.settings.startDate || '2026-12-01');
  const weekStart = new Date(start);
  weekStart.setDate(start.getDate() + (weekNum - 1) * 7);
  const dates = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(weekStart);
    d.setDate(weekStart.getDate() + i);
    dates.push(toISODate(d));
  }
  return dates;
}

function getActiveHabitsForDate(isoDate) {
  return HABITS_CONFIG.filter(h => {
    if (!h.optional) return true;
    if (h.id === 'flute') {
      return state.settings.fluteEnabled && isoDate >= (state.settings.fluteStart || '2027-06-01');
    }
    return true;
  });
}

function ensureDailyEntry(isoDate) {
  if (!state.daily[isoDate]) {
    state.daily[isoDate] = {
      habits: {},
      note: '',
      mood: '',
      wins: '',
      fixTomorrow: '',
      rest: false,
      readToday: false,
      readPage: '',
      watchedToday: false,
      watchedTitle: '',
      watchedStars: 0,
      watchedReview: ''
    };
  }
  return state.daily[isoDate];
}

function getHabitStreak(habitId, upToDateISO) {
  let streak = 0;
  let cursor = upToDateISO;
  for (let i = 0; i < 1000; i++) {
    const entry = state.daily[cursor];
    const done = entry?.habits?.[habitId]?.done;
    const isGymRest = habitId === 'gym' && entry?.habits?.gym?.extra?.restDay;
    const isGlobalRest = entry?.rest;

    if (done || isGymRest) {
      streak++;
    } else if (isGlobalRest) {
      // Excluded from streak breaks
    } else {
      if (cursor === upToDateISO) {
        cursor = addDays(cursor, -1);
        continue;
      }
      break;
    }
    cursor = addDays(cursor, -1);
  }
  return streak;
}

function getTotalDSASolved() {
  let dailySum = 0;
  Object.values(state.daily).forEach(day => {
    const count = Number(day?.habits?.dsa?.extra?.count || 0);
    if (!isNaN(count)) dailySum += count;
  });
  return dailySum + Number(state.trackers.counters?.dsaManualOffset || 0);
}

function getWeekTaskStats(weekObj) {
  const tasks = weekObj.tasks || [];
  if (!tasks.length) return { done: 0, total: 0, pct: 0 };
  let done = 0;
  tasks.forEach(t => {
    if (state.tasks[t.id]?.done) done++;
  });
  return { done, total: tasks.length, pct: Math.round((done / tasks.length) * 100) };
}

function getWeekHabitStats(weekNum) {
  const dates = getDatesForWeek(weekNum);
  let done = 0;
  let total = 0;
  dates.forEach(d => {
    const active = getActiveHabitsForDate(d);
    total += active.length;
    active.forEach(h => {
      if (state.daily[d]?.habits?.[h.id]?.done) done++;
    });
  });
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
}

function getMonthStats(monthKey) {
  const monthWeeks = PLAN_WEEKS.filter(w => w.month === monthKey);
  let taskDone = 0;
  let taskTotal = 0;
  monthWeeks.forEach(w => {
    const s = getWeekTaskStats(w);
    taskDone += s.done;
    taskTotal += s.total;
  });

  const [y, m] = monthKey.split('-').map(Number);
  const daysInMonth = new Date(y, m, 0).getDate();
  const dates = [];
  for (let d = 1; d <= daysInMonth; d++) {
    dates.push(`${monthKey}-${String(d).padStart(2, '0')}`);
  }

  let habitSlots = 0;
  let habitDone = 0;
  dates.forEach(d => {
    const active = getActiveHabitsForDate(d);
    habitSlots += active.length;
    active.forEach(h => {
      if (state.daily[d]?.habits?.[h.id]?.done) habitDone++;
    });
  });

  const combinedPct = (taskTotal + habitSlots) > 0
    ? Math.round(((taskDone + habitDone) / (taskTotal + habitSlots)) * 100)
    : 0;

  return { dates, taskDone, taskTotal, habitDone, habitSlots, pct: combinedPct };
}

function triggerConfetti() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#B8A9DB', '#A8BBA2', '#9CC3DB', '#E3B7B0', '#EBD58A', '#94CFC4'];
  const pieces = Array.from({ length: 65 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 120,
    w: 7 + Math.random() * 6,
    h: 5 + Math.random() * 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    vy: 2.5 + Math.random() * 3.5,
    vx: -1.5 + Math.random() * 3,
    rot: Math.random() * 360
  }));

  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += 4;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    frame++;
    if (frame < 95) {
      requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  requestAnimationFrame(draw);
}

function applyTheme() {
  document.body.classList.toggle('dark-mode', !!state.settings.darkMode);
  const toggleBtn = document.getElementById('darkModeToggle');
  if (toggleBtn) toggleBtn.textContent = state.settings.darkMode ? '☀️' : '🌙';
  const metaTheme = document.getElementById('themeColorMeta');
  if (metaTheme) metaTheme.setAttribute('content', state.settings.darkMode ? '#1F1D1C' : '#FAF7F2');
}

function updateTopbarMetrics() {
  const todayISO = toISODate(new Date());
  const dateLabel = document.getElementById('topbarDateLabel');
  if (dateLabel) dateLabel.textContent = formatReadableDate(todayISO);

  const activeHabits = getActiveHabitsForDate(todayISO);
  const doneCount = activeHabits.filter(h => state.daily[todayISO]?.habits?.[h.id]?.done).length;
  const pct = activeHabits.length ? Math.round((doneCount / activeHabits.length) * 100) : 0;

  const ringFill = document.getElementById('topbarRingFill');
  const ringText = document.getElementById('topbarRingText');
  if (ringFill) ringFill.setAttribute('stroke-dasharray', `${pct}, 100`);
  if (ringText) ringText.textContent = `${doneCount}/${activeHabits.length}`;
}

function checkBanners() {
  const backupBanner = document.getElementById('backupReminderBanner');
  if (backupBanner && !ui.backupBannerDismissed) {
    const lastExp = state.meta.lastExport ? new Date(state.meta.lastExport) : null;
    const daysSince = lastExp ? (Date.now() - lastExp.getTime()) / (1000 * 60 * 60 * 24) : 999;
    backupBanner.classList.toggle('hidden', daysSince < 7);
  }

  const futureBanner = document.getElementById('futureReminderBanner');
  if (futureBanner) {
    const todayISO = toISODate(new Date());
    const dueNotes = (state.notes || []).filter(n => n.remindOn && n.remindOn <= todayISO && !n.dismissed);
    if (dueNotes.length > 0) {
      const first = dueNotes[0];
      futureBanner.innerHTML = `
        <span>💌 <strong>Message from past you (${escapeHTML(first.remindOn)}):</strong> ${escapeHTML(first.title)} — ${escapeHTML(first.text)}</span>
        <button type="button" class="btn btn-sm btn-ghost" onclick="dismissFutureNote('${first.id}')">Dismiss</button>
      `;
      futureBanner.classList.remove('hidden');
    } else {
      futureBanner.classList.add('hidden');
    }
  }
}

window.dismissFutureNote = function(noteId) {
  const n = state.notes.find(item => item.id === noteId);
  if (n) {
    n.dismissed = true;
    saveState(true);
    checkBanners();
  }
};

function renderSidebar() {
  const listEl = document.getElementById('monthList');
  if (!listEl) return;
  listEl.innerHTML = PLAYBOOK_MONTHS.map(m => {
    const stats = getMonthStats(m.key);
    const isActive = ui.selectedMonth === m.key;
    return `
      <li class="month-item ${isActive ? 'active' : ''}" onclick="selectMonthFromSidebar('${m.key}')">
        <div class="month-item-left">
          <span class="month-dot" style="background: var(${m.colorVar})"></span>
          <span>${escapeHTML(m.label)}</span>
        </div>
        <span class="month-pct">${stats.pct}%</span>
      </li>
    `;
  }).join('');
}

window.selectMonthFromSidebar = function(monthKey) {
  ui.selectedMonth = monthKey;
  ui.activeTab = 'monthly';
  closeMobileSidebar();
  renderAll();
};

function closeMobileSidebar() {
  document.getElementById('monthSidebar')?.classList.remove('open');
  document.getElementById('sidebarBackdrop')?.classList.add('hidden');
}

function renderTodayView() {
  const iso = ui.selectedDate;
  const dayData = ensureDailyEntry(iso);
  const weekNum = getWeekNumberForDate(iso);
  const weekObj = PLAN_WEEKS.find(w => w.id === weekNum) || PLAN_WEEKS[0];
  const activeHabits = getActiveHabitsForDate(iso);
  const doneCount = activeHabits.filter(h => dayData.habits?.[h.id]?.done).length;
  const pct = activeHabits.length ? Math.round((doneCount / activeHabits.length) * 100) : 0;

  const last7 = [];
  for (let i = 6; i >= 0; i--) last7.push(addDays(iso, -i));

  const habitTilesHTML = activeHabits.map(h => {
    const hState = dayData.habits?.[h.id] || { done: false, minutes: '', details: '', extra: {} };
    const isDone = !!hState.done;
    const streak = getHabitStreak(h.id, iso);
    const isExpanded = !!ui.expandedHabitDetails[h.id];

    const dotsHTML = last7.map(d => {
      const dEntry = state.daily[d];
      const dDone = dEntry?.habits?.[h.id]?.done;
      const dRest = dEntry?.rest || (h.id === 'gym' && dEntry?.habits?.gym?.extra?.restDay);
      return `<span class="dot-day ${dDone ? 'active' : dRest ? 'rest' : ''}" title="${d}"></span>`;
    }).join('');

    return `
      <div class="habit-tile ${isDone ? 'done' : ''}" style="--tile-tint: var(${h.colorVar}-tint); --tile-accent: var(${h.colorVar}-accent); --tile-head: var(${h.colorVar}-head);">
        <div class="habit-tile-top">
          <div class="habit-check-area" role="checkbox" aria-checked="${isDone}" tabindex="0" onclick="toggleDailyHabit('${iso}', '${h.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleDailyHabit('${iso}','${h.id}');}">
            <span class="circle-check">✓</span>
            <span class="habit-title">${h.emoji} ${escapeHTML(h.name)}</span>
          </div>
          <button type="button" class="icon-btn" aria-label="Edit details for ${h.name}" onclick="toggleHabitDetailDrawer('${h.id}')">✎</button>
        </div>
        <div class="habit-meta-row">
          <span class="streak-pill">🔥 ${streak}d streak</span>
          <div class="dots-7">${dotsHTML}</div>
        </div>
        ${isExpanded ? renderHabitDetailFields(iso, h.id, hState) : ''}
      </div>
    `;
  }).join('');

  const weekTasksHTML = weekObj
    ? weekObj.tasks.map(t => {
        const tState = state.tasks[t.id] || { done: false };
        const pal = BLOCK_PALETTES[t.block] || BLOCK_PALETTES['Core study'];
        return `
          <div class="task-item">
            <div class="task-main">
              <input type="checkbox" class="task-checkbox" style="accent-color: ${pal.head}" ${tState.done ? 'checked' : ''} onchange="togglePlanTask('${t.id}', this.checked)" />
              <div class="task-text ${tState.done ? 'done' : ''}">
                <span class="badge" style="background:${pal.tint}; color:${pal.head};">${pal.icon} ${escapeHTML(t.block)}</span>
                <span>${escapeHTML(t.text)}</span>
              </div>
            </div>
          </div>
        `;
      }).join('')
    : '<p class="muted-text">No tasks loaded for this week yet.</p>';

  const noteLen = (dayData.note || '').length;

  return `
    <section class="card today-header">
      <div class="date-nav">
        <button type="button" class="icon-btn" aria-label="Previous day" onclick="changeSelectedDate(-1)">‹</button>
        <div>
          <h1 style="font-size: 1.15rem;">${formatReadableDate(iso)}</h1>
          <span class="muted-text">Week ${String(weekNum).padStart(3, '0')} · ${weekObj ? escapeHTML(weekObj.phase) : ''}</span>
        </div>
        <button type="button" class="icon-btn" aria-label="Next day" onclick="changeSelectedDate(1)">›</button>
        <input type="date" class="input" style="width: auto;" value="${iso}" onchange="setSelectedDate(this.value)" aria-label="Pick date" />
      </div>

      <div class="today-score-card">
        <label class="btn btn-sm btn-outline" style="cursor:pointer;">
          <input type="checkbox" ${dayData.rest ? 'checked' : ''} onchange="toggleGlobalRestDay('${iso}', this.checked)" />
          <span>Rest day (keep streaks)</span>
        </label>
        <div class="score-ring-lg">
          <svg viewBox="0 0 36 36" class="ring-svg">
            <path class="ring-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <path class="ring-fill" stroke-dasharray="${pct}, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
          </svg>
          <span class="ring-text">${doneCount}/${activeHabits.length}</span>
        </div>
      </div>
    </section>

    <section>
      <div class="section-header">
        <h2 style="font-size: 0.92rem;">DAILY HABITS</h2>
        <span class="muted-text">Tap tile to tick · Tap ✎ to log exact progress</span>
      </div>
      <div class="habits-grid">${habitTilesHTML}</div>
    </section>

    <section class="card" style="background: var(--c-books-tint);">
      <div class="section-header">
        <h2 style="font-size: 0.9rem; color: var(--c-books-head);">📚 PERSONAL LOG FOR TODAY</h2>
      </div>
      <div class="field-row">
        <div>
          <label style="display:flex; align-items:center; gap:8px; font-weight:700; margin-bottom:6px;">
            <input type="checkbox" ${dayData.readToday ? 'checked' : ''} onchange="updateDailyField('${iso}', 'readToday', this.checked)" />
            <span>📚 Read today</span>
          </label>
          <input type="text" class="input" placeholder="Page / chapter reached..." value="${escapeHTML(dayData.readPage || '')}" oninput="updateDailyField('${iso}', 'readPage', this.value)" />
        </div>
        <div>
          <label style="display:flex; align-items:center; gap:8px; font-weight:700; margin-bottom:6px;">
            <input type="checkbox" ${dayData.watchedToday ? 'checked' : ''} onchange="updateDailyField('${iso}', 'watchedToday', this.checked)" />
            <span>🎞️ Watched something</span>
          </label>
          <div class="field-row">
            <input type="text" class="input" placeholder="Film / documentary title" value="${escapeHTML(dayData.watchedTitle || '')}" oninput="updateDailyField('${iso}', 'watchedTitle', this.value)" />
            <select class="input" onchange="updateDailyField('${iso}', 'watchedStars', Number(this.value))">
              <option value="0" ${!dayData.watchedStars ? 'selected' : ''}>Stars (1–5)</option>
              ${[1, 2, 3, 4, 5].map(s => `<option value="${s}" ${dayData.watchedStars === s ? 'selected' : ''}>${'★'.repeat(s)} (${s})</option>`).join('')}
            </select>
          </div>
          <input type="text" class="input" style="margin-top:6px;" placeholder="One-line review..." value="${escapeHTML(dayData.watchedReview || '')}" oninput="updateDailyField('${iso}', 'watchedReview', this.value)" />
        </div>
      </div>
    </section>

    <section class="card">
      <div class="section-header">
        <h2 style="font-size: 0.92rem;">📝 WHAT EXACTLY DID I DO TODAY?</h2>
        <div class="mood-picker" role="group" aria-label="Daily mood">
          ${['😄', '🙂', '😐', '😮‍💨', '😴'].map(m => `
            <button type="button" class="mood-btn ${dayData.mood === m ? 'active' : ''}" onclick="updateDailyField('${iso}', 'mood', '${m}')">${m}</button>
          `).join('')}
        </div>
      </div>
      <textarea class="textarea" rows="4" placeholder="Write down what you studied, built, practised, or struggled with today..." oninput="updateDailyField('${iso}', 'note', this.value); document.getElementById('dailyCharHint').textContent = this.value.length + ' characters';">${escapeHTML(dayData.note || '')}</textarea>
      <div style="display:flex; justify-content:space-between; margin: 6px 0 12px;">
        <span class="muted-text" id="dailyCharHint">${noteLen} characters</span>
      </div>
      <div class="field-row">
        <label class="field-label">🏆 Wins today
          <input type="text" class="input" placeholder="One concrete win..." value="${escapeHTML(dayData.wins || '')}" oninput="updateDailyField('${iso}', 'wins', this.value)" />
        </label>
        <label class="field-label">🔧 To fix tomorrow
          <input type="text" class="input" placeholder="One adjustment for tomorrow..." value="${escapeHTML(dayData.fixTomorrow || '')}" oninput="updateDailyField('${iso}', 'fixTomorrow', this.value)" />
        </label>
      </div>
    </section>

    <section class="card">
      <div class="section-header">
        <h2 style="font-size: 0.92rem;">TODAY'S TASKS FROM THE PLAN (WEEK ${String(weekNum).padStart(3, '0')})</h2>
        <button type="button" class="btn btn-sm btn-outline" onclick="openWeekInWeeklyTab(${weekNum})">Open full week →</button>
      </div>
      ${weekTasksHTML}
    </section>
  `;
}

function renderHabitDetailFields(iso, habitId, hState) {
  const extra = hState.extra || {};
  if (habitId.startsWith('coursera_')) {
    return `
      <div class="habit-details-drawer">
        <input type="text" class="input" placeholder="Course name" value="${escapeHTML(extra.course || '')}" oninput="updateHabitExtra('${iso}','${habitId}','course',this.value)" />
        <div class="field-row">
          <input type="text" class="input" placeholder="Module / lecture reached" value="${escapeHTML(extra.module || '')}" oninput="updateHabitExtra('${iso}','${habitId}','module',this.value)" />
          <input type="number" class="input" placeholder="Minutes" value="${escapeHTML(hState.minutes || '')}" oninput="updateHabitCore('${iso}','${habitId}','minutes',this.value)" />
        </div>
        <input type="text" class="input" placeholder="What I learned..." value="${escapeHTML(hState.details || '')}" oninput="updateHabitCore('${iso}','${habitId}','details',this.value)" />
      </div>
    `;
  }
  if (habitId === 'dsa') {
    return `
      <div class="habit-details-drawer">
        <div class="field-row">
          <input type="number" class="input" placeholder="Problems solved today" value="${escapeHTML(extra.count || '')}" oninput="updateHabitExtra('${iso}','dsa','count',this.value)" />
          <select class="input" onchange="updateHabitExtra('${iso}','dsa','difficulty',this.value)">
            <option value="">Difficulty</option>
            <option value="Easy" ${extra.difficulty === 'Easy' ? 'selected' : ''}>Easy</option>
            <option value="Medium" ${extra.difficulty === 'Medium' ? 'selected' : ''}>Medium</option>
            <option value="Hard" ${extra.difficulty === 'Hard' ? 'selected' : ''}>Hard</option>
          </select>
        </div>
        <input type="text" class="input" placeholder="Topic (e.g. Arrays, Trees, DP)" value="${escapeHTML(extra.topic || '')}" oninput="updateHabitExtra('${iso}','dsa','topic',this.value)" />
        <input type="text" class="input" placeholder="Problem names" value="${escapeHTML(hState.details || '')}" oninput="updateHabitCore('${iso}','dsa','details',this.value)" />
      </div>
    `;
  }
  if (habitId === 'guitar' || habitId === 'flute') {
    return `
      <div class="habit-details-drawer">
        <input type="number" class="input" placeholder="Minutes practised" value="${escapeHTML(hState.minutes || '')}" oninput="updateHabitCore('${iso}','${habitId}','minutes',this.value)" />
        <input type="text" class="input" placeholder="What I practised (chords / song / technique)" value="${escapeHTML(hState.details || '')}" oninput="updateHabitCore('${iso}','${habitId}','details',this.value)" />
      </div>
    `;
  }
  if (habitId === 'gym') {
    return `
      <div class="habit-details-drawer">
        <div class="field-row">
          <select class="input" onchange="updateHabitExtra('${iso}','gym','workoutType',this.value)">
            <option value="">Workout type</option>
            ${['Push', 'Pull', 'Legs', 'Cardio', 'Other'].map(t => `<option value="${t}" ${extra.workoutType === t ? 'selected' : ''}>${t}</option>`).join('')}
          </select>
          <input type="number" class="input" placeholder="Duration (mins)" value="${escapeHTML(hState.minutes || '')}" oninput="updateHabitCore('${iso}','gym','minutes',this.value)" />
        </div>
        <label style="display:flex; align-items:center; gap:6px; font-size:0.82rem;">
          <input type="checkbox" ${extra.restDay ? 'checked' : ''} onchange="updateHabitExtra('${iso}','gym','restDay',this.checked)" />
          <span>Gym rest day (keeps Gym streak)</span>
        </label>
      </div>
    `;
  }
  if (habitId === 'editing') {
    return `
      <div class="habit-details-drawer">
        <div class="field-row">
          <input type="number" class="input" placeholder="Minutes" value="${escapeHTML(hState.minutes || '')}" oninput="updateHabitCore('${iso}','editing','minutes',this.value)" />
          <input type="text" class="input" placeholder="Software (e.g. Resolve)" value="${escapeHTML(extra.software || '')}" oninput="updateHabitExtra('${iso}','editing','software',this.value)" />
        </div>
        <input type="text" class="input" placeholder="What I edited..." value="${escapeHTML(hState.details || '')}" oninput="updateHabitCore('${iso}','editing','details',this.value)" />
      </div>
    `;
  }
  if (habitId === 'language') {
    const germanAllowed = iso >= '2027-11-01';
    const activeLang = extra.lang || state.settings.languageSelected || 'Spanish';
    return `
      <div class="habit-details-drawer">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div class="pill-switcher">
            <button type="button" class="pill-btn ${activeLang === 'Spanish' ? 'active' : ''}" onclick="updateHabitExtra('${iso}','language','lang','Spanish')">Spanish</button>
            ${germanAllowed ? `<button type="button" class="pill-btn ${activeLang === 'German' ? 'active' : ''}" onclick="updateHabitExtra('${iso}','language','lang','German')">German</button>` : `<span class="muted-text" style="font-size:0.72rem; padding:4px 8px;">German from Nov 2027</span>`}
          </div>
          <input type="number" class="input" style="width:95px;" placeholder="Minutes" value="${escapeHTML(hState.minutes || '')}" oninput="updateHabitCore('${iso}','language','minutes',this.value)" />
        </div>
        <input type="text" class="input" placeholder="${activeLang === 'German' ? 'Nicos Weg / what I practised...' : 'What I practised...'}" value="${escapeHTML(hState.details || '')}" oninput="updateHabitCore('${iso}','language','details',this.value)" />
      </div>
    `;
  }
  if (habitId === 'english') {
    return `
      <div class="habit-details-drawer">
        <div class="field-row">
          <input type="number" class="input" placeholder="Minutes" value="${escapeHTML(hState.minutes || '')}" oninput="updateHabitCore('${iso}','english','minutes',this.value)" />
          <label style="display:flex; align-items:center; gap:6px; font-size:0.82rem;">
            <input type="checkbox" ${extra.recordingDone ? 'checked' : ''} onchange="updateHabitExtra('${iso}','english','recordingDone',this.checked)" />
            <span>2-minute recording done</span>
          </label>
        </div>
        <input type="text" class="input" placeholder="Topic..." value="${escapeHTML(hState.details || '')}" oninput="updateHabitCore('${iso}','english','details',this.value)" />
      </div>
    `;
  }
  return '';
}

window.toggleDailyHabit = function(iso, habitId) {
  const day = ensureDailyEntry(iso);
  if (!day.habits[habitId]) day.habits[habitId] = { done: false, minutes: '', details: '', extra: {} };
  day.habits[habitId].done = !day.habits[habitId].done;

  const active = getActiveHabitsForDate(iso);
  if (active.every(h => day.habits[h.id]?.done)) {
    triggerConfetti();
  }
  saveState();
  renderAll();
};

window.toggleHabitDetailDrawer = function(habitId) {
  ui.expandedHabitDetails[habitId] = !ui.expandedHabitDetails[habitId];
  renderAll();
};

window.updateHabitCore = function(iso, habitId, field, value) {
  const day = ensureDailyEntry(iso);
  if (!day.habits[habitId]) day.habits[habitId] = { done: false, minutes: '', details: '', extra: {} };
  day.habits[habitId][field] = value;
  saveState(true);
};

window.updateHabitExtra = function(iso, habitId, key, value) {
  const day = ensureDailyEntry(iso);
  if (!day.habits[habitId]) day.habits[habitId] = { done: false, minutes: '', details: '', extra: {} };
  if (!day.habits[habitId].extra) day.habits[habitId].extra = {};
  day.habits[habitId].extra[key] = value;
  saveState(true);
  if (habitId === 'language' && key === 'lang') renderAll();
};

window.updateDailyField = function(iso, field, value) {
  const day = ensureDailyEntry(iso);
  day[field] = value;
  saveState(true);
  if (field === 'mood') renderAll();
};

window.toggleGlobalRestDay = function(iso, checked) {
  const day = ensureDailyEntry(iso);
  day.rest = checked;
  saveState();
  renderAll();
};

window.changeSelectedDate = function(delta) {
  ui.selectedDate = addDays(ui.selectedDate, delta);
  renderAll();
};

window.setSelectedDate = function(iso) {
  if (!iso) return;
  ui.selectedDate = iso;
  renderAll();
};

function renderWeeklyView() {
  const currentWeek = getWeekNumberForDate(toISODate(new Date()));
  if (Object.keys(ui.openWeeks).length === 0) {
    ui.openWeeks[currentWeek] = true;
  }

  const cardsHTML = PLAN_WEEKS.map(w => {
    const isOpen = !!ui.openWeeks[w.id];
    const tStats = getWeekTaskStats(w);
    const hStats = getWeekHabitStats(w.id);
    const isContingency = w.id >= 105;
    const isLastWeekOfMonth = w.id % 4 === 0;

    return `
      <article class="week-card" id="week-card-${w.id}">
        <div class="week-card-header" onclick="toggleWeekCard(${w.id})">
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <strong class="display-font" style="font-size:0.95rem;">WEEK ${String(w.id).padStart(3, '0')} · ${escapeHTML(w.daysRange)}</strong>
            <span class="badge badge-phase">${escapeHTML(w.phase)}</span>
            ${isContingency ? `<span class="badge badge-contingency">Contingency extension</span>` : ''}
            ${tStats.pct === 100 ? `<span class="badge badge-success">✨ Complete</span>` : ''}
          </div>
          <div style="display:flex; align-items:center; gap:12px;">
            <span class="muted-text">Tasks ${tStats.pct}% · Habits ${hStats.pct}%</span>
            <span>${isOpen ? '▾' : '▸'}</span>
          </div>
        </div>
        ${isOpen ? renderWeekBody(w, isLastWeekOfMonth) : ''}
      </article>
    `;
  }).join('');

  return `
    <section class="section-header">
      <div>
        <h1 style="font-size:1.15rem;">128-WEEK ML ENGINEER PLAYBOOK</h1>
        <p class="muted-text">Loaded ${PLAN_WEEKS.length} of 128 weeks · Weeks 105–128 carry the Contingency extension badge.</p>
      </div>
      <button type="button" class="btn btn-sm btn-accent" onclick="openWeekInWeeklyTab(${currentWeek})">Jump to current week (W${String(currentWeek).padStart(3, '0')})</button>
    </section>
    ${cardsHTML}
  `;
}

function renderWeekBody(w, isLastWeekOfMonth) {
  const weekDates = getDatesForWeek(w.id);
  const weekNotes = state.weekly[w.id] || { note: '', wentWell: '', improve: '', nextPlan: '' };
  const monthMeta = PLAYBOOK_MONTHS.find(m => m.key === w.month) || PLAYBOOK_MONTHS[0];

  const blocksOrder = ['Core study', 'DSA', 'Academics', 'ML / Data parallel', 'Full stack', 'GATE DA', 'Personal'];
  const blocksHTML = blocksOrder.map(blockName => {
    const tasks = w.tasks.filter(t => t.block === blockName);
    if (!tasks.length) return '';
    const pal = BLOCK_PALETTES[blockName];

    const tasksListHTML = tasks.map(t => {
      const tState = state.tasks[t.id] || { done: false, details: '' };
      const isFluteMuted = !state.settings.fluteEnabled && /flute/i.test(t.text);
      return `
        <div class="task-item">
          <div class="task-main">
            <input type="checkbox" class="task-checkbox" style="accent-color:${pal.head}" ${tState.done ? 'checked' : ''} onchange="togglePlanTask('${t.id}', this.checked, ${w.id})" />
            <div class="task-text ${tState.done ? 'done' : ''} ${isFluteMuted ? 'task-muted-coming' : ''}">
              ${escapeHTML(t.text)}
              ${isFluteMuted ? '<span class="badge" style="margin-left:6px;">Coming later</span>' : ''}
            </div>
          </div>
          <input type="text" class="input" style="font-size:0.8rem; padding:5px 9px;" placeholder="Details / what I did..." value="${escapeHTML(tState.details || '')}" oninput="updateTaskDetails('${t.id}', this.value)" />
        </div>
      `;
    }).join('');

    let personalExtraHTML = '';
    if (blockName === 'Personal') {
      const activeLang = state.settings.languageSelected || 'Spanish';
      const qFocus = ['Pronunciation & listening', 'Vocabulary', 'Speaking & recall', 'Review'][((w.id - 1) % 4)];
      personalExtraHTML = `
        <div style="margin-top:10px; padding-top:10px; border-top:1px solid var(--border); display:flex; flex-direction:column; gap:8px; font-size:0.85rem;">
          <div><strong>📚 Monthly Book:</strong> ${escapeHTML(monthMeta.book)}</div>
          <div><strong>🎬 Featured Film:</strong> ${escapeHTML(monthMeta.film)}</div>
          <div>
            <strong>🗣️ Language focus (${qFocus}):</strong>
            <div class="pill-switcher" style="margin-left:6px;">
              ${['English', 'Spanish', ...(w.id >= 45 ? ['German'] : [])].map(l => `
                <button type="button" class="pill-btn ${activeLang === l ? 'active' : ''}" onclick="setGlobalLanguage('${l}')">${l}</button>
              `).join('')}
            </div>
            <span class="muted-text" style="margin-left:6px;">
              ${activeLang === 'English' ? '2-minute recording' : activeLang === 'German' ? 'Nicos Weg' : 'Spanish practice'}
            </span>
          </div>
        </div>
      `;
    }

    return `
      <div class="block-card" style="--block-tint:${pal.tint}; --block-head:${pal.head};">
        <div class="block-title">
          <span>${pal.icon} ${escapeHTML(blockName)}</span>
          <span>${tasks.filter(t => state.tasks[t.id]?.done).length}/${tasks.length}</span>
        </div>
        ${tasksListHTML}
        ${personalExtraHTML}
      </div>
    `;
  }).join('');

  const monthlyReviewHTML = isLastWeekOfMonth ? `
    <div class="block-card" style="--block-tint: var(--c-track-tint); --block-head: var(--c-track-head);">
      <label style="display:flex; align-items:center; gap:10px; font-weight:700; cursor:pointer;">
        <input type="checkbox" ${state.monthly[w.month]?.reviewDone ? 'checked' : ''} onchange="toggleMonthlyReview('${w.month}', this.checked)" />
        <span>📋 Monthly review: CGPA/internal marks, DSA count, GATE error log, GitHub, project progress and personal habits.</span>
      </label>
    </div>
  ` : '';

  const visibleHabits = HABITS_CONFIG.filter(h => !h.optional || state.settings.fluteEnabled);
  const gridRowsHTML = visibleHabits.map(h => {
    let weekDoneCount = 0;
    const cells = weekDates.map(d => {
      const done = !!state.daily[d]?.habits?.[h.id]?.done;
      if (done) weekDoneCount++;
      return `
        <td>
          <button type="button" class="grid-dot-btn ${done ? 'done' : ''}" style="--dot-color: var(${h.colorVar}-head);" title="${d}" onclick="toggleDailyHabit('${d}', '${h.id}')">✓</button>
        </td>
      `;
    }).join('');

    const target = Number(state.settings.weeklyTargets?.[h.id] ?? h.defaultTarget);
    const met = weekDoneCount >= target;

    return `
      <tr>
        <td><strong>${h.emoji} ${escapeHTML(h.name)}</strong></td>
        ${cells}
        <td>
          <input type="number" min="1" max="7" value="${target}" style="width:46px; padding:3px 5px;" class="input" onchange="updateWeeklyTarget('${h.id}', Number(this.value))" />
        </td>
        <td>${met ? `<span class="badge badge-success">Target met ✓</span>` : `<span class="muted-text">${weekDoneCount}/${target}</span>`}</td>
      </tr>
    `;
  }).join('');

  const dailyDigestItems = weekDates
    .map(d => ({ date: d, note: state.daily[d]?.note }))
    .filter(item => item.note && item.note.trim());

  const digestHTML = `
    <details style="margin-top:10px;">
      <summary style="cursor:pointer; font-weight:700; font-size:0.85rem; color:var(--c-notes-head);">📖 Daily notes digest for this week (${dailyDigestItems.length})</summary>
      <div style="margin-top:8px; display:flex; flex-direction:column; gap:6px;">
        ${dailyDigestItems.length
          ? dailyDigestItems.map(i => `<div class="card" style="padding:10px; background:var(--surface-alt);"><strong>${i.date}:</strong> ${escapeHTML(i.note)}</div>`).join('')
          : '<p class="muted-text">No daily notes written for these 7 days yet.</p>'}
      </div>
    </details>
  `;

  return `
    <div class="week-card-body">
      <div style="margin-top:14px;">${blocksHTML}${monthlyReviewHTML}</div>

      <div class="card" style="margin-top:14px; padding:14px;">
        <h3 style="font-size:0.85rem; margin-bottom:8px;">DAILY HABITS GRID (${weekDates[0]} → ${weekDates[6]})</h3>
        <div style="overflow-x:auto;">
          <table class="weekly-habit-table">
            <thead>
              <tr>
                <th>Habit</th>
                ${weekDates.map(d => `<th>${d.slice(8)}</th>`).join('')}
                <th>Target</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>${gridRowsHTML}</tbody>
          </table>
        </div>
      </div>

      <div class="card" style="margin-top:14px; background:var(--c-notes-tint);">
        <h3 style="font-size:0.85rem; color:var(--c-notes-head); margin-bottom:10px;">📝 WEEKLY NOTES · WHAT DID I ACHIEVE THIS WEEK?</h3>
        <textarea class="textarea" rows="3" placeholder="What did I achieve this week?" oninput="updateWeeklyNote(${w.id}, 'note', this.value)">${escapeHTML(weekNotes.note || '')}</textarea>
        <div class="field-row" style="margin-top:10px;">
          <label class="field-label">What went well
            <input type="text" class="input" value="${escapeHTML(weekNotes.wentWell || '')}" oninput="updateWeeklyNote(${w.id}, 'wentWell', this.value)" />
          </label>
          <label class="field-label">What to improve
            <input type="text" class="input" value="${escapeHTML(weekNotes.improve || '')}" oninput="updateWeeklyNote(${w.id}, 'improve', this.value)" />
          </label>
          <label class="field-label">Plan for next week
            <input type="text" class="input" value="${escapeHTML(weekNotes.nextPlan || '')}" oninput="updateWeeklyNote(${w.id}, 'nextPlan', this.value)" />
          </label>
        </div>
        ${digestHTML}
      </div>
    </div>
  `;
}

window.toggleWeekCard = function(weekId) {
  ui.openWeeks[weekId] = !ui.openWeeks[weekId];
  renderAll();
};

window.openWeekInWeeklyTab = function(weekId) {
  ui.activeTab = 'weekly';
  ui.openWeeks[weekId] = true;
  renderAll();
  setTimeout(() => {
    document.getElementById(`week-card-${weekId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 50);
};

window.togglePlanTask = function(taskId, checked, weekId) {
  if (!state.tasks[taskId]) state.tasks[taskId] = { done: false, doneAt: null, details: '' };
  state.tasks[taskId].done = checked;
  state.tasks[taskId].doneAt = checked ? new Date().toISOString() : null;

  if (checked && weekId) {
    const w = PLAN_WEEKS.find(item => item.id === weekId);
    if (w && getWeekTaskStats(w).pct === 100) triggerConfetti();
  }
  saveState();
  renderAll();
};

window.updateTaskDetails = function(taskId, details) {
  if (!state.tasks[taskId]) state.tasks[taskId] = { done: false, doneAt: null, details: '' };
  state.tasks[taskId].details = details;
  saveState(true);
};

window.updateWeeklyNote = function(weekId, field, value) {
  if (!state.weekly[weekId]) state.weekly[weekId] = { note: '', wentWell: '', improve: '', nextPlan: '' };
  state.weekly[weekId][field] = value;
  saveState(true);
};

window.updateWeeklyTarget = function(habitId, target) {
  state.settings.weeklyTargets[habitId] = Math.min(7, Math.max(1, target || 5));
  saveState();
  renderAll();
};

window.toggleMonthlyReview = function(monthKey, checked) {
  if (!state.monthly[monthKey]) state.monthly[monthKey] = {};
  state.monthly[monthKey].reviewDone = checked;
  saveState();
  renderAll();
};

window.setGlobalLanguage = function(lang) {
  state.settings.languageSelected = lang;
  saveState();
  renderAll();
};

function renderMonthlyView() {
  const mKey = ui.selectedMonth || '2026-12';
  const meta = PLAYBOOK_MONTHS.find(m => m.key === mKey) || PLAYBOOK_MONTHS[0];
  const mStats = getMonthStats(mKey);
  const mNotes = state.monthly[mKey] || { note: '', win: '', struggle: '', lessons: '', nextGoals: '', reviewDone: false };

  const heatmapHTML = mStats.dates.map(d => {
    const active = getActiveHabitsForDate(d);
    const done = active.filter(h => state.daily[d]?.habits?.[h.id]?.done).length;
    const ratio = active.length ? done / active.length : 0;
    const alpha = ratio === 0 ? 0.05 : 0.2 + ratio * 0.65;
    return `
      <div class="heatmap-cell" style="background: rgba(79, 107, 74, ${alpha.toFixed(2)});" onclick="jumpToDateInToday('${d}')" title="${d}: ${done}/${active.length} habits">
        <span class="heatmap-day-num">${Number(d.slice(8))}</span>
        <span class="heatmap-score">${done}/${active.length}</span>
      </div>
    `;
  }).join('');

  const visibleHabits = HABITS_CONFIG.filter(h => !h.optional || state.settings.fluteEnabled);
  let bestHabit = null;
  let worstHabit = null;

  const habitRowsHTML = visibleHabits.map(h => {
    let daysDone = 0;
    let totalMins = 0;
    let longest = 0;
    let cur = 0;
    mStats.dates.forEach(d => {
      const entry = state.daily[d]?.habits?.[h.id];
      if (entry?.done) {
        daysDone++;
        cur++;
        if (cur > longest) longest = cur;
      } else {
        cur = 0;
      }
      totalMins += Number(entry?.minutes || 0);
    });
    const pct = Math.round((daysDone / mStats.dates.length) * 100);
    if (!bestHabit || daysDone > bestHabit.daysDone) bestHabit = { name: `${h.emoji} ${h.name}`, daysDone };
    if (!worstHabit || daysDone < worstHabit.daysDone) worstHabit = { name: `${h.emoji} ${h.name}`, daysDone };

    return `
      <tr>
        <td><strong>${h.emoji} ${escapeHTML(h.name)}</strong></td>
        <td>${daysDone} / ${mStats.dates.length}</td>
        <td>${pct}%</td>
        <td>${longest}d</td>
        <td>${totalMins}m</td>
      </tr>
    `;
  }).join('');

  let dsaMonth = 0, mlMins = 0, fsMins = 0, dsMins = 0, gymDays = 0, guitarMins = 0, editMins = 0, engDays = 0, langDays = 0, booksRead = 0, filmsWatched = 0;
  mStats.dates.forEach(d => {
    const day = state.daily[d];
    if (!day) return;
    dsaMonth += Number(day.habits?.dsa?.extra?.count || 0);
    mlMins += Number(day.habits?.coursera_ml?.minutes || 0);
    fsMins += Number(day.habits?.coursera_fs?.minutes || 0);
    dsMins += Number(day.habits?.coursera_ds?.minutes || 0);
    if (day.habits?.gym?.done) gymDays++;
    guitarMins += Number(day.habits?.guitar?.minutes || 0);
    editMins += Number(day.habits?.editing?.minutes || 0);
    if (day.habits?.english?.done) engDays++;
    if (day.habits?.language?.done) langDays++;
    if (day.readToday) booksRead++;
    if (day.watchedToday) filmsWatched++;
  });

  const monthWeeks = PLAN_WEEKS.filter(w => w.month === mKey);

  return `
    <section class="card" style="border-left: 6px solid var(${meta.colorVar});">
      <div class="section-header">
        <div>
          <span class="badge badge-phase">${escapeHTML(meta.phase)}</span>
          <h1 style="font-size:1.3rem; margin-top:6px;">${escapeHTML(meta.label)} — ${escapeHTML(meta.theme)}</h1>
        </div>
        <select class="input" style="width:auto;" onchange="selectMonthFromSidebar(this.value)">
          ${PLAYBOOK_MONTHS.map(m => `<option value="${m.key}" ${m.key === mKey ? 'selected' : ''}>${m.label} · ${m.theme}</option>`).join('')}
        </select>
      </div>
      <p><strong>Personal focus:</strong> ${escapeHTML(meta.personalFocus)}</p>
      <p style="margin-top:4px;"><strong>📚 Reading:</strong> ${escapeHTML(meta.book)} &nbsp;|&nbsp; <strong>🎬 Featured film:</strong> ${escapeHTML(meta.film)}</p>
      <div style="margin-top:12px; display:flex; gap:10px; flex-wrap:wrap;">
        ${bestHabit ? `<span class="badge badge-success">Best habit 🏆: ${escapeHTML(bestHabit.name)} (${bestHabit.daysDone}d)</span>` : ''}
        ${worstHabit ? `<span class="badge badge-contingency">Needs attention ⚠️: ${escapeHTML(worstHabit.name)} (${worstHabit.daysDone}d)</span>` : ''}
      </div>
    </section>

    <section class="card">
      <h2 style="font-size:0.9rem;">HABIT HEATMAP CALENDAR (CLICK ANY DAY TO OPEN IN TODAY)</h2>
      <div class="heatmap-grid">${heatmapHTML}</div>
    </section>

    <section class="card">
      <h2 style="font-size:0.9rem; margin-bottom:12px;">MONTHLY TOTALS</h2>
      <div class="habits-grid" style="grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));">
        <div class="card" style="padding:12px;"><strong>🧩 DSA solved</strong><div style="font-size:1.2rem; font-weight:800;">${dsaMonth}</div></div>
        <div class="card" style="padding:12px;"><strong>🧠 Coursera ML</strong><div style="font-size:1.2rem; font-weight:800;">${(mlMins / 60).toFixed(1)} hrs</div></div>
        <div class="card" style="padding:12px;"><strong>🌐 Coursera FS</strong><div style="font-size:1.2rem; font-weight:800;">${(fsMins / 60).toFixed(1)} hrs</div></div>
        <div class="card" style="padding:12px;"><strong>📈 Coursera DS</strong><div style="font-size:1.2rem; font-weight:800;">${(dsMins / 60).toFixed(1)} hrs</div></div>
        <div class="card" style="padding:12px;"><strong>🎓 Coursera Total</strong><div style="font-size:1.2rem; font-weight:800;">${((mlMins + fsMins + dsMins) / 60).toFixed(1)} hrs</div></div>
        <div class="card" style="padding:12px;"><strong>🏋️ Gym days</strong><div style="font-size:1.2rem; font-weight:800;">${gymDays}</div></div>
        <div class="card" style="padding:12px;"><strong>🎸 Guitar mins</strong><div style="font-size:1.2rem; font-weight:800;">${guitarMins}m</div></div>
        <div class="card" style="padding:12px;"><strong>🎬 Editing hrs</strong><div style="font-size:1.2rem; font-weight:800;">${(editMins / 60).toFixed(1)} hrs</div></div>
        <div class="card" style="padding:12px;"><strong>🇬🇧 English days</strong><div style="font-size:1.2rem; font-weight:800;">${engDays}</div></div>
        <div class="card" style="padding:12px;"><strong>🗣️ Language days</strong><div style="font-size:1.2rem; font-weight:800;">${langDays}</div></div>
        <div class="card" style="padding:12px;"><strong>📚 Reading days</strong><div style="font-size:1.2rem; font-weight:800;">${booksRead}</div></div>
        <div class="card" style="padding:12px;"><strong>🎞️ Films logged</strong><div style="font-size:1.2rem; font-weight:800;">${filmsWatched}</div></div>
      </div>
    </section>

    <section class="card" style="overflow-x:auto;">
      <h2 style="font-size:0.9rem; margin-bottom:10px;">HABIT SUMMARY TABLE</h2>
      <table class="weekly-habit-table">
        <thead>
          <tr><th>Habit</th><th>Days done</th><th>% of days</th><th>Longest streak</th><th>Total minutes</th></tr>
        </thead>
        <tbody>${habitRowsHTML}</tbody>
      </table>
    </section>

    <section class="card" style="background:var(--c-notes-tint);">
      <div class="section-header">
        <h2 style="font-size:0.9rem; color:var(--c-notes-head);">📝 MONTHLY REFLECTION — WHAT DID I ACCOMPLISH THIS MONTH?</h2>
        <label style="display:flex; align-items:center; gap:6px; font-weight:700;">
          <input type="checkbox" ${mNotes.reviewDone ? 'checked' : ''} onchange="toggleMonthlyReview('${mKey}', this.checked)" />
          <span>Monthly review complete</span>
        </label>
      </div>
      <textarea class="textarea" rows="3" placeholder="What did I accomplish this month?" oninput="updateMonthlyNote('${mKey}', 'note', this.value)">${escapeHTML(mNotes.note || '')}</textarea>
      <div class="field-row" style="margin-top:10px;">
        <label class="field-label">Biggest win
          <input type="text" class="input" value="${escapeHTML(mNotes.win || '')}" oninput="updateMonthlyNote('${mKey}', 'win', this.value)" />
        </label>
        <label class="field-label">Biggest struggle
          <input type="text" class="input" value="${escapeHTML(mNotes.struggle || '')}" oninput="updateMonthlyNote('${mKey}', 'struggle', this.value)" />
        </label>
        <label class="field-label">Lessons
          <input type="text" class="input" value="${escapeHTML(mNotes.lessons || '')}" oninput="updateMonthlyNote('${mKey}', 'lessons', this.value)" />
        </label>
        <label class="field-label">Goals for next month
          <input type="text" class="input" value="${escapeHTML(mNotes.nextGoals || '')}" oninput="updateMonthlyNote('${mKey}', 'nextGoals', this.value)" />
        </label>
      </div>
      <details style="margin-top:12px;">
        <summary style="cursor:pointer; font-weight:700; font-size:0.85rem;">Weekly notes digest for ${escapeHTML(meta.label)}</summary>
        <div style="margin-top:8px; display:flex; flex-direction:column; gap:6px;">
          ${monthWeeks.map(w => `<div class="card" style="padding:10px;"><strong>Week ${String(w.id).padStart(3, '0')}:</strong> ${escapeHTML(state.weekly[w.id]?.note || 'No weekly note yet.')}</div>`).join('')}
        </div>
      </details>
    </section>
  `;
}

window.jumpToDateInToday = function(iso) {
  ui.selectedDate = iso;
  ui.activeTab = 'today';
  renderAll();
};

window.updateMonthlyNote = function(mKey, field, value) {
  if (!state.monthly[mKey]) state.monthly[mKey] = {};
  state.monthly[mKey][field] = value;
  saveState(true);
};

function renderDashboardView() {
  let allDone = 0, allTotal = 0;
  PLAN_WEEKS.forEach(w => {
    const s = getWeekTaskStats(w);
    allDone += s.done;
    allTotal += s.total;
  });
  const overallPct = allTotal ? Math.round((allDone / allTotal) * 100) : 0;

  const blocks = ['Core study', 'DSA', 'Academics', 'ML / Data parallel', 'Full stack', 'GATE DA'];
  const blockBarsHTML = blocks.map(b => {
    let d = 0, t = 0;
    PLAN_WEEKS.forEach(w => w.tasks.filter(x => x.block === b).forEach(x => {
      t++;
      if (state.tasks[x.id]?.done) d++;
    }));
    const p = t ? Math.round((d / t) * 100) : 0;
    const pal = BLOCK_PALETTES[b];
    return `
      <div class="progress-row">
        <div class="progress-row-top"><span>${pal.icon} ${b}</span><span>${d}/${t} (${p}%)</span></div>
        <div class="progress-track"><div class="progress-fill" style="width:${p}%; background:${pal.head};"></div></div>
      </div>
    `;
  }).join('');

  const todayISO = toISODate(new Date());
  const currentWeek = getWeekNumberForDate(todayISO);
  const weekDates = getDatesForWeek(currentWeek);
  const monthDates = getMonthStats(todayISO.slice(0, 7)).dates;
  const allLoggedDates = Object.keys(state.daily);
  const scopeDates = ui.dashboardHabitRange === 'week' ? weekDates : ui.dashboardHabitRange === 'month' ? monthDates : (allLoggedDates.length ? allLoggedDates : [todayISO]);

  const visibleHabits = HABITS_CONFIG.filter(h => !h.optional || state.settings.fluteEnabled);
  const habitBarsHTML = visibleHabits.map(h => {
    const done = scopeDates.filter(d => state.daily[d]?.habits?.[h.id]?.done).length;
    const p = scopeDates.length ? Math.round((done / scopeDates.length) * 100) : 0;
    return `
      <div class="progress-row">
        <div class="progress-row-top"><span>${h.emoji} ${h.name}</span><span>${done}/${scopeDates.length} days (${p}%)</span></div>
        <div class="progress-track"><div class="progress-fill" style="width:${p}%; background:var(${h.colorVar}-head);"></div></div>
      </div>
    `;
  }).join('');

  const phaseBarsHTML = PHASES_LIST.map(ph => {
    const phWeeks = PLAN_WEEKS.filter(w => w.phase.toLowerCase() === ph.toLowerCase());
    let d = 0, t = 0;
    phWeeks.forEach(w => {
      const s = getWeekTaskStats(w);
      d += s.done;
      t += s.total;
    });
    const p = t ? Math.round((d / t) * 100) : 0;
    return `
      <div class="progress-row">
        <div class="progress-row-top"><span>${escapeHTML(ph)}</span><span>${t ? `${d}/${t} (${p}%)` : 'Upcoming'}</span></div>
        <div class="progress-track"><div class="progress-fill" style="width:${p}%; background:var(--c-core-head);"></div></div>
      </div>
    `;
  }).join('');

  const leaderboard = visibleHabits
    .map(h => ({ ...h, streak: getHabitStreak(h.id, todayISO) }))
    .sort((a, b) => b.streak - a.streak);

  const chartWeeks = PLAN_WEEKS.slice(0, 16);
  const chartHTML = chartWeeks.map(w => {
    const s = getWeekHabitStats(w.id);
    return `
      <div class="bar-col" title="Week ${w.id}: ${s.pct}%">
        <div class="bar-stick" style="height:${Math.max(s.pct, 4)}%;"></div>
        <span class="bar-label">W${w.id}</span>
      </div>
    `;
  }).join('');

  const q = ui.dashboardSearch.toLowerCase();
  const filteredTasks = [];
  PLAN_WEEKS.forEach(w => {
    w.tasks.forEach(t => {
      const done = !!state.tasks[t.id]?.done;
      if (ui.dashboardBlockFilter !== 'All' && t.block !== ui.dashboardBlockFilter) return;
      if (ui.dashboardStatusFilter === 'Pending' && done) return;
      if (ui.dashboardStatusFilter === 'Completed' && !done) return;
      if (q && !t.text.toLowerCase().includes(q)) return;
      filteredTasks.push({ weekId: w.id, ...t, done });
    });
  });

  return `
    <section class="card">
      <div class="section-header">
        <h1 style="font-size:1.15rem;">PLAYBOOK DASHBOARD</h1>
        <span class="badge badge-phase">Overall Loaded Progress: ${allDone}/${allTotal} (${overallPct}%)</span>
      </div>
      <div class="progress-track" style="height:14px;">
        <div class="progress-fill" style="width:${overallPct}%; background:var(--c-dsa-head);"></div>
      </div>
    </section>

    <div class="field-row">
      <section class="card">
        <h2 style="font-size:0.9rem; margin-bottom:12px;">PROGRESS BY BLOCK</h2>
        ${blockBarsHTML}
      </section>

      <section class="card">
        <div class="section-header">
          <h2 style="font-size:0.9rem;">HABIT CONSISTENCY</h2>
          <div class="pill-switcher">
            ${['week', 'month', 'all'].map(r => `<button type="button" class="pill-btn ${ui.dashboardHabitRange === r ? 'active' : ''}" onclick="setDashboardHabitRange('${r}')">${r === 'week' ? 'This week' : r === 'month' ? 'This month' : 'All time'}</button>`).join('')}
          </div>
        </div>
        ${habitBarsHTML}
      </section>
    </div>

    <div class="field-row">
      <section class="card">
        <h2 style="font-size:0.9rem; margin-bottom:12px;">STREAK LEADERBOARD</h2>
        ${leaderboard.map((h, idx) => `
          <div style="display:flex; justify-content:space-between; padding:7px 0; border-bottom:1px solid var(--border);">
            <span>#${idx + 1} ${h.emoji} <strong>${escapeHTML(h.name)}</strong></span>
            <span>🔥 ${h.streak} days</span>
          </div>
        `).join('')}
      </section>

      <section class="card">
        <h2 style="font-size:0.9rem; margin-bottom:8px;">WEEKLY HABIT COMPLETION (%)</h2>
        <div class="bar-chart">${chartHTML}</div>
      </section>
    </div>

    <section class="card">
      <h2 style="font-size:0.9rem; margin-bottom:12px;">PHASES ACROSS 128 WEEKS</h2>
      <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(260px, 1fr)); gap:12px;">
        ${phaseBarsHTML}
      </div>
    </section>

    <section class="card">
      <div class="section-header">
        <h2 style="font-size:0.9rem;">TASK & RESOURCE EXPLORER</h2>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <select class="input" style="width:auto;" onchange="setDashFilter('dashboardStatusFilter', this.value)">
            ${['All', 'Pending', 'Completed'].map(s => `<option value="${s}" ${ui.dashboardStatusFilter === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
          <select class="input" style="width:auto;" onchange="setDashFilter('dashboardBlockFilter', this.value)">
            <option value="All">All blocks</option>
            ${Object.keys(BLOCK_PALETTES).map(b => `<option value="${b}" ${ui.dashboardBlockFilter === b ? 'selected' : ''}>${b}</option>`).join('')}
          </select>
          <input type="search" class="input" style="width:210px;" placeholder="Search tasks..." value="${escapeHTML(ui.dashboardSearch)}" oninput="setDashFilter('dashboardSearch', this.value)" />
        </div>
      </div>
      <div style="max-height:360px; overflow-y:auto;">
        ${filteredTasks.slice(0, 60).map(t => `
          <div class="task-item">
            <div class="task-main">
              <input type="checkbox" class="task-checkbox" ${t.done ? 'checked' : ''} onchange="togglePlanTask('${t.id}', this.checked, ${t.weekId})" />
              <span class="task-text ${t.done ? 'done' : ''}"><strong>W${String(t.weekId).padStart(3, '0')}:</strong> ${escapeHTML(t.text)}</span>
            </div>
          </div>
        `).join('') || '<p class="muted-text">No matching tasks found.</p>'}
      </div>
    </section>
  `;
}

window.setDashboardHabitRange = function(range) {
  ui.dashboardHabitRange = range;
  renderAll();
};

window.setDashFilter = function(key, val) {
  ui[key] = val;
  renderAll();
};

function renderTrackersView() {
  const totalDSA = getTotalDSASolved();
  const dsaPct = Math.min(100, Math.round((totalDSA / 500) * 100));

  const projectsHTML = state.trackers.projects.map((p, idx) => `
    <div class="card" style="background:var(--c-track-tint); padding:14px;">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px;">
        <label style="display:flex; align-items:center; gap:8px; font-weight:800; color:var(--c-track-head);">
          <input type="checkbox" ${p.done ? 'checked' : ''} onchange="updateProjectField(${idx}, 'done', this.checked)" />
          <span>${escapeHTML(p.label)}</span>
        </label>
      </div>
      <input type="text" class="input" placeholder="Project topic..." value="${escapeHTML(p.topic || '')}" oninput="updateProjectField(${idx}, 'topic', this.value)" />
      <div style="display:flex; flex-wrap:wrap; gap:10px; margin:10px 0; font-size:0.82rem;">
        ${['code', 'readme', 'setup', 'tests', 'results', 'limitations', 'demo'].map(k => `
          <label style="display:flex; align-items:center; gap:4px; cursor:pointer;">
            <input type="checkbox" ${p.checks?.[k] ? 'checked' : ''} onchange="updateProjectCheck(${idx}, '${k}', this.checked)" />
            <span>${k}</span>
          </label>
        `).join('')}
      </div>
      <input type="text" class="input" placeholder="Project notes / metrics..." value="${escapeHTML(p.notes || '')}" oninput="updateProjectField(${idx}, 'notes', this.value)" />
    </div>
  `).join('');

  const internshipsHTML = state.trackers.internships.map((item, idx) => `
    <div class="card" style="padding:14px;">
      <strong>${escapeHTML(item.label)}</strong>
      <div class="field-row" style="margin-top:8px;">
        <select class="input" onchange="updateInternshipField(${idx}, 'status', this.value)">
          ${['Not started', 'Preparing', 'Applied', 'Interviewing', 'Offer', 'Completed'].map(st => `<option value="${st}" ${item.status === st ? 'selected' : ''}>${st}</option>`).join('')}
        </select>
        <input type="text" class="input" placeholder="Company / notes..." value="${escapeHTML(item.notes || '')}" oninput="updateInternshipField(${idx}, 'notes', this.value)" />
      </div>
    </div>
  `).join('');

  return `
    <section class="card">
      <h1 style="font-size:1.1rem; margin-bottom:12px;">🎯 MILESTONE COUNTERS</h1>
      <div class="field-row">
        <div class="card" style="background:var(--c-dsa-tint);">
          <strong style="color:var(--c-dsa-head);">🧩 DSA Problems Solved: ${totalDSA} / 500 (${dsaPct}%)</strong>
          <div class="progress-track" style="margin:8px 0;"><div class="progress-fill" style="width:${dsaPct}%; background:var(--c-dsa-head);"></div></div>
          <label class="field-label">Baseline / manual offset
            <input type="number" class="input" value="${state.trackers.counters?.dsaManualOffset || 0}" oninput="updateCounter('dsaManualOffset', Number(this.value))" />
          </label>
        </div>
        <div class="card" style="background:var(--c-acad-tint);">
          <strong style="color:var(--c-acad-head);">🎓 Current CGPA (Goal: 8.5+)</strong>
          <input type="text" class="input" style="margin-top:8px;" placeholder="e.g. 8.75" value="${escapeHTML(state.trackers.counters?.cgpa || '')}" oninput="updateCounter('cgpa', this.value)" />
        </div>
      </div>
    </section>

    <section class="card">
      <h2 style="font-size:0.95rem; margin-bottom:12px;">PORTFOLIO REGISTER (8 PROJECTS)</h2>
      <div class="habits-grid">${projectsHTML}</div>
    </section>

    <div class="field-row">
      <section class="card">
        <h2 style="font-size:0.95rem; margin-bottom:12px;">INTERNSHIP TARGETS</h2>
        <div style="display:flex; flex-direction:column; gap:10px;">${internshipsHTML}</div>
      </section>

      <section class="card">
        <h2 style="font-size:0.95rem; margin-bottom:12px;">RESEARCH MANUSCRIPT</h2>
        ${state.trackers.research.milestones.map((m, idx) => `
          <label style="display:flex; align-items:center; gap:8px; padding:6px 0; cursor:pointer;">
            <input type="checkbox" ${m.done ? 'checked' : ''} onchange="toggleResearchMilestone(${idx}, this.checked)" />
            <span>${escapeHTML(m.label)}</span>
          </label>
        `).join('')}
        <textarea class="textarea" style="margin-top:10px;" placeholder="Mentor notes, venue shortlist, baseline results..." oninput="updateResearchNotes(this.value)">${escapeHTML(state.trackers.research.notes || '')}</textarea>
      </section>
    </div>

    <section class="card" style="background:var(--c-gate-tint);">
      <div class="section-header">
        <h2 style="font-size:0.95rem; color:var(--c-gate-head);">🎯 GATE DA MOCK & ERROR LOG</h2>
      </div>
      <form onsubmit="addGateMock(event)" class="field-row" style="margin-bottom:12px;">
        <input type="date" id="gmDate" class="input" required />
        <input type="text" id="gmScore" class="input" placeholder="Score / Accuracy (e.g. 54/100)" required />
        <input type="text" id="gmWeak" class="input" placeholder="Weak topics / errors to revise" required />
        <button type="submit" class="btn btn-primary">Add mock entry</button>
      </form>
      <div style="display:flex; flex-direction:column; gap:8px;">
        ${(state.trackers.gateMocks || []).map((g, idx) => `
          <div class="card" style="padding:10px; display:flex; justify-content:space-between; align-items:center;">
            <span><strong>${escapeHTML(g.date)}</strong> · Score: <strong>${escapeHTML(g.score)}</strong> · Weak topics: ${escapeHTML(g.weak)}</span>
            <button type="button" class="btn btn-sm btn-ghost" onclick="deleteGateMock(${idx})">Delete</button>
          </div>
        `).join('') || '<p class="muted-text">No GATE DA mocks logged yet.</p>'}
      </div>
    </section>
  `;
}

window.updateProjectField = function(idx, field, val) {
  state.trackers.projects[idx][field] = val;
  saveState(true);
};
window.updateProjectCheck = function(idx, key, val) {
  state.trackers.projects[idx].checks[key] = val;
  saveState(true);
};
window.updateInternshipField = function(idx, field, val) {
  state.trackers.internships[idx][field] = val;
  saveState(true);
};
window.updateCounter = function(key, val) {
  state.trackers.counters[key] = val;
  saveState();
};
window.toggleResearchMilestone = function(idx, val) {
  state.trackers.research.milestones[idx].done = val;
  saveState(true);
};
window.updateResearchNotes = function(val) {
  state.trackers.research.notes = val;
  saveState(true);
};
window.addGateMock = function(e) {
  e.preventDefault();
  const date = document.getElementById('gmDate').value;
  const score = document.getElementById('gmScore').value;
  const weak = document.getElementById('gmWeak').value;
  state.trackers.gateMocks.unshift({ date, score, weak });
  saveState();
  renderAll();
};
window.deleteGateMock = function(idx) {
  state.trackers.gateMocks.splice(idx, 1);
  saveState();
  renderAll();
};

function renderNotesHubView() {
  const timeline = [];

  (state.notes || []).forEach(n => {
    timeline.push({
      kind: 'Free note',
      id: n.id,
      date: n.createdAt ? n.createdAt.slice(0, 10) : '',
      month: n.createdAt ? n.createdAt.slice(0, 7) : '',
      weekId: n.weekId || '',
      tag: n.tag || 'Reflection',
      title: n.title,
      text: n.text,
      pinned: !!n.pinned,
      remindOn: n.remindOn || ''
    });
  });

  Object.entries(state.daily).forEach(([date, d]) => {
    if (d.note && d.note.trim()) {
      timeline.push({
        kind: 'Daily',
        date,
        month: date.slice(0, 7),
        weekId: String(getWeekNumberForDate(date)),
        tag: 'Daily log',
        title: `Daily log · ${date} ${d.mood || ''}`,
        text: d.note,
        pinned: false
      });
    }
  });

  Object.entries(state.weekly).forEach(([wId, w]) => {
    if (w.note && w.note.trim()) {
      const wObj = PLAN_WEEKS.find(item => item.id === Number(wId));
      timeline.push({
        kind: 'Weekly',
        date: `Week ${String(wId).padStart(3, '0')}`,
        month: wObj?.month || '',
        weekId: String(wId),
        tag: 'Weekly review',
        title: `Week ${String(wId).padStart(3, '0')} reflection`,
        text: w.note,
        pinned: false
      });
    }
  });

  Object.entries(state.monthly).forEach(([mKey, m]) => {
    if (m.note && m.note.trim()) {
      timeline.push({
        kind: 'Monthly',
        date: mKey,
        month: mKey,
        weekId: '',
        tag: 'Monthly review',
        title: `Monthly reflection · ${mKey}`,
        text: m.note,
        pinned: false
      });
    }
  });

  const q = ui.notesSearch.toLowerCase();
  const filtered = timeline
    .filter(item => {
      if (ui.notesFilterType !== 'All' && item.kind !== ui.notesFilterType) return false;
      if (ui.notesFilterTag !== 'All' && item.tag !== ui.notesFilterTag) return false;
      if (ui.notesFilterMonth !== 'All' && item.month !== ui.notesFilterMonth) return false;
      if (ui.notesFilterWeek !== 'All' && item.weekId !== ui.notesFilterWeek) return false;
      if (q && !(item.title + ' ' + item.text).toLowerCase().includes(q)) return false;
      return true;
    })
    .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

  return `
    <section class="card" style="background:var(--c-notes-tint);">
      <div class="section-header">
        <div>
          <h1 style="font-size:1.15rem; color:var(--c-notes-head);">✎ NOTES HUB</h1>
          <p class="muted-text">Unified timeline of daily, weekly, monthly, and free notes.</p>
        </div>
        <button type="button" class="btn btn-primary" onclick="openQuickNoteModal()">+ New free note</button>
      </div>
      <div class="field-row">
        <select class="input" onchange="setNotesFilter('notesFilterType', this.value)">
          ${['All', 'Free note', 'Daily', 'Weekly', 'Monthly'].map(t => `<option value="${t}" ${ui.notesFilterType === t ? 'selected' : ''}>Type: ${t}</option>`).join('')}
        </select>
        <select class="input" onchange="setNotesFilter('notesFilterTag', this.value)">
          ${['All', 'Reflection', 'Reminder', 'Goal', 'Mistake log', 'Idea', 'Daily log', 'Weekly review', 'Monthly review'].map(t => `<option value="${t}" ${ui.notesFilterTag === t ? 'selected' : ''}>Tag: ${t}</option>`).join('')}
        </select>
        <select class="input" onchange="setNotesFilter('notesFilterMonth', this.value)">
          <option value="All">All months</option>
          ${PLAYBOOK_MONTHS.map(m => `<option value="${m.key}" ${ui.notesFilterMonth === m.key ? 'selected' : ''}>${m.label}</option>`).join('')}
        </select>
        <input type="search" class="input" placeholder="Search all notes..." value="${escapeHTML(ui.notesSearch)}" oninput="setNotesFilter('notesSearch', this.value)" />
      </div>
    </section>

    <section style="display:flex; flex-direction:column; gap:12px;">
      ${filtered.map(item => `
        <article class="card">
          <div class="section-header" style="margin-bottom:6px;">
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              ${item.pinned ? '<span class="badge badge-contingency">📌 Pinned</span>' : ''}
              <span class="badge badge-phase">${escapeHTML(item.kind)}</span>
              <span class="badge">${escapeHTML(item.tag)}</span>
              <strong>${escapeHTML(item.title)}</strong>
              ${item.remindOn ? `<span class="muted-text">⏰ Remind: ${escapeHTML(item.remindOn)}</span>` : ''}
            </div>
            ${item.kind === 'Free note' ? `
              <div class="btn-group">
                <button type="button" class="btn btn-sm btn-outline" onclick="togglePinNote('${item.id}')">${item.pinned ? 'Unpin' : 'Pin'}</button>
                <button type="button" class="btn btn-sm btn-outline" onclick="editFreeNote('${item.id}')">Edit</button>
                <button type="button" class="btn btn-sm btn-ghost" onclick="deleteFreeNote('${item.id}')">Delete</button>
              </div>
            ` : `<span class="muted-text">${escapeHTML(item.date)}</span>`}
          </div>
          <p style="white-space:pre-wrap;">${escapeHTML(item.text)}</p>
        </article>
      `).join('') || '<div class="card"><p class="muted-text">No notes match the current filter.</p></div>'}
    </section>
  `;
}

window.setNotesFilter = function(key, val) {
  ui[key] = val;
  renderAll();
};

window.togglePinNote = function(id) {
  const n = state.notes.find(item => item.id === id);
  if (n) {
    n.pinned = !n.pinned;
    saveState();
    renderAll();
  }
};

window.deleteFreeNote = function(id) {
  if (!confirm('Delete this note permanently?')) return;
  state.notes = state.notes.filter(item => item.id !== id);
  saveState();
  renderAll();
};

window.editFreeNote = function(id) {
  const n = state.notes.find(item => item.id === id);
  if (!n) return;
  openQuickNoteModal(n);
};

function renderSettingsView() {
  const s = state.settings;
  const showFluteBanner = s.guitarGoal && s.guitarGoalReached && !s.fluteEnabled;

  return `
    ${showFluteBanner ? `
      <div class="card" style="background:var(--c-flute-tint); color:var(--c-flute-head); display:flex; justify-content:space-between; align-items:center;">
        <strong>Ready to start flute? 🪈 Your guitar milestone is reached!</strong>
        <button type="button" class="btn btn-sm btn-primary" onclick="updateSetting('fluteEnabled', true)">Enable Flute now</button>
      </div>
    ` : ''}

    <section class="card">
      <h1 style="font-size:1.15rem; margin-bottom:14px;">⚙️ SETTINGS & PLAYBOOK SCHEDULE</h1>
      <div class="field-row">
        <label class="field-label">Playbook Start Date (maps dates to Weeks 1–128)
          <input type="date" class="input" value="${escapeHTML(s.startDate)}" onchange="updateSetting('startDate', this.value)" />
        </label>
        <label class="field-label">Active Language Pill Default
          <select class="input" onchange="updateSetting('languageSelected', this.value)">
            <option value="Spanish" ${s.languageSelected === 'Spanish' ? 'selected' : ''}>Spanish</option>
            <option value="German" ${s.languageSelected === 'German' ? 'selected' : ''}>German (from Nov 2027)</option>
          </select>
        </label>
      </div>
    </section>

    <section class="card" style="background:var(--c-flute-tint);">
      <h2 style="font-size:0.95rem; color:var(--c-flute-head); margin-bottom:10px;">🪈 INSTRUMENTS & FLUTE UNLOCK</h2>
      <p class="muted-text" style="margin-bottom:12px;">By default, only Guitar is tracked daily. Enable Flute once you are ready.</p>
      <div class="field-row">
        <label style="display:flex; align-items:center; gap:8px; font-weight:700;">
          <input type="checkbox" ${s.fluteEnabled ? 'checked' : ''} onchange="updateSetting('fluteEnabled', this.checked)" />
          <span>Start learning flute (adds 10th daily habit)</span>
        </label>
        <label class="field-label">Flute start date
          <input type="date" class="input" value="${escapeHTML(s.fluteStart || '2027-06-01')}" onchange="updateSetting('fluteStart', this.value)" />
        </label>
      </div>
      <div class="field-row" style="margin-top:10px;">
        <label class="field-label">Optional guitar goal to finish before flute
          <input type="text" class="input" placeholder="e.g. Clean barre chords & fingerpicking" value="${escapeHTML(s.guitarGoal || '')}" oninput="updateSetting('guitarGoal', this.value, true)" />
        </label>
        <label style="display:flex; align-items:center; gap:8px; font-weight:700; margin-top:20px;">
          <input type="checkbox" ${s.guitarGoalReached ? 'checked' : ''} onchange="updateSetting('guitarGoalReached', this.checked)" />
          <span>Guitar goal reached ✓</span>
        </label>
      </div>
    </section>

    <section class="card">
      <h2 style="font-size:0.95rem; margin-bottom:10px;">DATA BACKUP, GIT SYNC & RESET</h2>
      <p class="muted-text" style="margin-bottom:12px;">All progress is stored in <code>localStorage["104_data_v1"]</code>. Export JSON to commit under <code>/data/progress.json</code> in Git.</p>
      <div class="btn-group" style="flex-wrap:wrap;">
        <button type="button" class="btn btn-primary" onclick="exportProgressJSON()">Export progress (progress-104.json)</button>
        <button type="button" class="btn btn-outline" onclick="openImportModal()">Import progress / Load from repo</button>
        <button type="button" class="btn btn-danger" onclick="resetAllData()">Reset all data</button>
      </div>
    </section>
  `;
}

window.updateSetting = function(key, val, skipRender = false) {
  state.settings[key] = val;
  saveState(skipRender);
  if (!skipRender) renderAll();
};

window.resetAllData = function() {
  if (!confirm('Are you sure you want to reset ALL progress, notes, and trackers? This cannot be undone unless you exported a JSON backup.')) return;
  localStorage.removeItem(STORAGE_KEY);
  state = createDefaultState();
  saveState();
  renderAll();
};

window.exportProgressJSON = function() {
  state.meta.lastExport = new Date().toISOString();
  saveState(true);
  checkBanners();
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'progress-104.json';
  a.click();
  URL.revokeObjectURL(url);
};

window.openImportModal = function() {
  document.getElementById('importModal')?.classList.remove('hidden');
};

function applyImportedPayload(imported, mode) {
  if (!imported || typeof imported !== 'object') {
    alert('Invalid JSON format.');
    return;
  }
  if (mode === 'replace') {
    const def = createDefaultState();
    state = { ...def, ...imported };
  } else {
    state.settings = { ...state.settings, ...(imported.settings || {}) };
    state.tasks = { ...state.tasks, ...(imported.tasks || {}) };
    state.daily = { ...state.daily, ...(imported.daily || {}) };
    state.weekly = { ...state.weekly, ...(imported.weekly || {}) };
    state.monthly = { ...state.monthly, ...(imported.monthly || {}) };
    const existingIds = new Set(state.notes.map(n => n.id));
    (imported.notes || []).forEach(n => {
      if (!existingIds.has(n.id)) state.notes.push(n);
    });
    if (imported.trackers) {
      state.trackers = { ...state.trackers, ...imported.trackers };
    }
  }
  saveState();
  document.getElementById('importModal')?.classList.add('hidden');
  renderAll();
}

let editingNoteId = null;

window.openQuickNoteModal = function(existingNote = null) {
  const modal = document.getElementById('quickNoteModal');
  const weekSel = document.getElementById('qnWeekId');
  weekSel.innerHTML = `<option value="">None</option>` + PLAN_WEEKS.map(w => `<option value="${w.id}">Week ${String(w.id).padStart(3, '0')}</option>`).join('');

  if (existingNote) {
    editingNoteId = existingNote.id;
    document.getElementById('qnTitle').value = existingNote.title || '';
    document.getElementById('qnTag').value = existingNote.tag || 'Reflection';
    document.getElementById('qnWeekId').value = existingNote.weekId || '';
    document.getElementById('qnRemindOn').value = existingNote.remindOn || '';
    document.getElementById('qnText').value = existingNote.text || '';
  } else {
    editingNoteId = null;
    const draft = JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}');
    document.getElementById('qnTitle').value = draft.title || '';
    document.getElementById('qnTag').value = draft.tag || 'Reflection';
    document.getElementById('qnWeekId').value = draft.weekId || '';
    document.getElementById('qnRemindOn').value = draft.remindOn || '';
    document.getElementById('qnText').value = draft.text || '';
  }
  modal.classList.remove('hidden');
};

function saveQuickNoteDraft() {
  if (editingNoteId) return;
  const draft = {
    title: document.getElementById('qnTitle').value,
    tag: document.getElementById('qnTag').value,
    weekId: document.getElementById('qnWeekId').value,
    remindOn: document.getElementById('qnRemindOn').value,
    text: document.getElementById('qnText').value
  };
  localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
}

function renderAll() {
  applyTheme();
  updateTopbarMetrics();
  updateSaveIndicator();
  checkBanners();
  renderSidebar();

  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === ui.activeTab);
  });

  const main = document.getElementById('mainContent');
  if (!main) return;

  switch (ui.activeTab) {
    case 'today':     main.innerHTML = renderTodayView(); break;
    case 'weekly':    main.innerHTML = renderWeeklyView(); break;
    case 'monthly':   main.innerHTML = renderMonthlyView(); break;
    case 'dashboard': main.innerHTML = renderDashboardView(); break;
    case 'trackers':  main.innerHTML = renderTrackersView(); break;
    case 'notes':     main.innerHTML = renderNotesHubView(); break;
    case 'settings':  main.innerHTML = renderSettingsView(); break;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.activeTab = btn.dataset.tab;
      renderAll();
    });
  });

  document.getElementById('brandHomeBtn')?.addEventListener('click', () => {
    ui.activeTab = 'today';
    ui.selectedDate = toISODate(new Date());
    renderAll();
  });

  const jumpTodayHandler = () => {
    ui.activeTab = 'today';
    ui.selectedDate = toISODate(new Date());
    closeMobileSidebar();
    renderAll();
  };
  document.getElementById('jumpTodayBtn')?.addEventListener('click', jumpTodayHandler);
  document.getElementById('sidebarJumpTodayBtn')?.addEventListener('click', jumpTodayHandler);

  document.getElementById('darkModeToggle')?.addEventListener('click', () => {
    state.settings.darkMode = !state.settings.darkMode;
    saveState();
    applyTheme();
  });

  document.getElementById('topExportBtn')?.addEventListener('click', exportProgressJSON);
  document.getElementById('bannerExportBtn')?.addEventListener('click', exportProgressJSON);
  document.getElementById('bannerDismissBackupBtn')?.addEventListener('click', () => {
    ui.backupBannerDismissed = true;
    document.getElementById('backupReminderBanner')?.classList.add('hidden');
  });

  document.getElementById('topImportBtn')?.addEventListener('click', openImportModal);
  document.getElementById('topSettingsBtn')?.addEventListener('click', () => {
    ui.activeTab = 'settings';
    renderAll();
  });

  document.getElementById('mobileSidebarToggle')?.addEventListener('click', () => {
    document.getElementById('monthSidebar')?.classList.add('open');
    document.getElementById('sidebarBackdrop')?.classList.remove('hidden');
  });
  document.getElementById('closeSidebarBtn')?.addEventListener('click', closeMobileSidebar);
  document.getElementById('sidebarBackdrop')?.addEventListener('click', closeMobileSidebar);

  document.getElementById('fabQuickNote')?.addEventListener('click', () => openQuickNoteModal());
  document.getElementById('closeQuickNoteModal')?.addEventListener('click', () => document.getElementById('quickNoteModal')?.classList.add('hidden'));
  document.getElementById('cancelQuickNoteBtn')?.addEventListener('click', () => document.getElementById('quickNoteModal')?.classList.add('hidden'));

  ['qnTitle', 'qnTag', 'qnWeekId', 'qnRemindOn', 'qnText'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', saveQuickNoteDraft);
  });

  document.getElementById('quickNoteForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const payload = {
      id: editingNoteId || 'note_' + Date.now(),
      title: document.getElementById('qnTitle').value.trim(),
      tag: document.getElementById('qnTag').value,
      weekId: document.getElementById('qnWeekId').value,
      remindOn: document.getElementById('qnRemindOn').value,
      text: document.getElementById('qnText').value.trim(),
      pinned: false,
      createdAt: new Date().toISOString()
    };
    if (editingNoteId) {
      const idx = state.notes.findIndex(n => n.id === editingNoteId);
      if (idx > -1) state.notes[idx] = { ...state.notes[idx], ...payload };
    } else {
      state.notes.unshift(payload);
      localStorage.removeItem(DRAFT_KEY);
    }
    saveState();
    document.getElementById('quickNoteModal')?.classList.add('hidden');
    renderAll();
  });

  document.getElementById('closeImportModal')?.addEventListener('click', () => document.getElementById('importModal')?.classList.add('hidden'));
  document.getElementById('cancelImportBtn')?.addEventListener('click', () => document.getElementById('importModal')?.classList.add('hidden'));

  document.getElementById('confirmImportBtn')?.addEventListener('click', () => {
    const fileInput = document.getElementById('importFileInput');
    const file = fileInput?.files?.[0];
    if (!file) {
      alert('Please select a JSON file first.');
      return;
    }
    const mode = document.querySelector('input[name="importMode"]:checked')?.value || 'merge';
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        applyImportedPayload(JSON.parse(ev.target.result), mode);
      } catch (err) {
        alert('Could not parse JSON file.');
      }
    };
    reader.readAsText(file);
  });

  document.getElementById('loadRepoJsonBtn')?.addEventListener('click', async () => {
    const mode = document.querySelector('input[name="importMode"]:checked')?.value || 'merge';
    try {
      const res = await fetch('./data/progress.json', { cache: 'no-store' });
      if (!res.ok) throw new Error('File not found');
      const json = await res.json();
      applyImportedPayload(json, mode);
    } catch (err) {
      alert('Could not load ./data/progress.json. Ensure you have committed your exported progress file to /data/progress.json in your repository.');
    }
  });

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {});
  }

  renderAll();
});
