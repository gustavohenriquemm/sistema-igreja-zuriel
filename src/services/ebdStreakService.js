const STREAK_KEY = 'zuriel:ebd:streak:v1';
const HABITS_KEY = 'zuriel:ebd:habits:v1';
const PREFS_KEY = 'zuriel:ebd:prefs:v1';
const NAME_KEY = 'zuriel:devotional-name:v1';

export function getTodayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDays(date, delta) {
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  copy.setDate(copy.getDate() + delta);
  return copy;
}

export function readStudentName() {
  try {
    return (localStorage.getItem(NAME_KEY) || '').trim();
  } catch {
    return '';
  }
}

export function writeStudentName(name) {
  try {
    localStorage.setItem(NAME_KEY, String(name || '').trim().slice(0, 40));
  } catch { /* ignore */ }
}

export function readCompletedDates() {
  try {
    const raw = JSON.parse(localStorage.getItem(STREAK_KEY) || '[]');
    return Array.isArray(raw) ? [...new Set(raw.filter((v) => /^\d{4}-\d{2}-\d{2}$/.test(v)))].sort() : [];
  } catch {
    return [];
  }
}

export function markTodayCompleted(now = new Date()) {
  const today = getTodayKey(now);
  const dates = readCompletedDates();
  if (!dates.includes(today)) {
    dates.push(today);
    dates.sort();
    try {
      localStorage.setItem(STREAK_KEY, JSON.stringify(dates.slice(-400)));
    } catch { /* ignore */ }
  }
  setDailyHabit('devocional', true, now);
  return getStreakSummary(now);
}

export function getStreakSummary(now = new Date()) {
  const dates = readCompletedDates();
  const set = new Set(dates);
  const todayKey = getTodayKey(now);
  const completedToday = set.has(todayKey);

  // Calculate consecutive streak ending today or yesterday
  let streak = 0;
  let cursor = completedToday ? now : addDays(now, -1);
  while (set.has(getTodayKey(cursor))) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }

  // Current month completed days
  const monthPrefix = todayKey.slice(0, 7);
  const monthDays = dates.filter((d) => d.startsWith(monthPrefix)).length;

  // Current week (Dom -> Sáb)
  const dow = now.getDay(); // 0 = Sun .. 6 = Sat
  const sunday = addDays(now, -dow);
  const labels = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const weekDays = labels.map((label, idx) => {
    const d = addDays(sunday, idx);
    const key = getTodayKey(d);
    return {
      label,
      dayNum: d.getDate(),
      key,
      isToday: key === todayKey,
      done: set.has(key),
    };
  });

  const weekDoneCount = weekDays.filter((w) => w.done).length;
  const weekPercent = Math.round((weekDoneCount / 7) * 100);

  return {
    streak,
    monthDays,
    completedToday,
    weekDays,
    weekDoneCount,
    weekPercent,
    todayKey,
  };
}

export function readDailyHabits(now = new Date()) {
  const today = getTodayKey(now);
  try {
    const saved = JSON.parse(localStorage.getItem(HABITS_KEY) || '{}');
    if (saved.date === today && saved.items) {
      return {
        leitura: Boolean(saved.items.leitura),
        oracao: Boolean(saved.items.oracao),
        devocional: Boolean(saved.items.devocional),
      };
    }
  } catch { /* ignore */ }
  return { leitura: false, oracao: false, devocional: readCompletedDates().includes(today) };
}

export function setDailyHabit(habitId, value, now = new Date()) {
  const today = getTodayKey(now);
  const current = readDailyHabits(now);
  current[habitId] = Boolean(value);
  try {
    localStorage.setItem(HABITS_KEY, JSON.stringify({ date: today, items: current }));
  } catch { /* ignore */ }
  return current;
}

export function toggleDailyHabit(habitId, now = new Date()) {
  const current = readDailyHabits(now);
  return setDailyHabit(habitId, !current[habitId], now);
}

export function readReaderPrefs() {
  try {
    const raw = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
    return {
      fontSize: ['sm', 'md', 'lg'].includes(raw.fontSize) ? raw.fontSize : 'md',
      speechRate: [1, 1.25, 1.5].includes(Number(raw.speechRate)) ? Number(raw.speechRate) : 1,
    };
  } catch {
    return { fontSize: 'md', speechRate: 1 };
  }
}

export function writeReaderPrefs(partial) {
  const next = { ...readReaderPrefs(), ...partial };
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(next));
  } catch { /* ignore */ }
  return next;
}
