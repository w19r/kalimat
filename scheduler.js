/*
 * Kalimat – study logic. Pure functions only: no DOM, no storage, no hidden clock.
 * Every function that depends on time receives it as an argument, so it can be tested.
 */

export const MINUTE = 60000;
export const DAY = 86400000;

export const CONFIG = Object.freeze({
  learningSteps: [1, 10],   // minutes
  relearningSteps: [10],    // minutes, after a lapse
  graduatingInterval: 1,    // days
  easyInterval: 4,          // days
  startingEase: 2.5,
  minEase: 1.3,
  hardFactor: 1.2,
  easyBonus: 1.3,
  lapseInterval: 1,         // days, the interval a card restarts from after a lapse
  maxInterval: 36500,
  rolloverHour: 4,
});

export const GRADES = ['again', 'hard', 'good', 'easy'];
export const STATES = ['new', 'learning', 'review', 'relearning'];
export const NOTE_TYPES = ['basic', 'reversed', 'cloze', 'type'];

/* ---------- Study days (a day starts at 4 AM local time) ---------- */

/** Number of the study day containing `ts`. Uses calendar fields, so DST changes are safe. */
export function dayNumber(ts) {
  const d = new Date(ts);
  const date = d.getDate() - (d.getHours() < CONFIG.rolloverHour ? 1 : 0);
  return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), date) / DAY);
}

/** Timestamp at which study day `n` begins. */
export function dayStart(n) {
  const u = new Date(n * DAY);
  return new Date(u.getUTCFullYear(), u.getUTCMonth(), u.getUTCDate(), CONFIG.rolloverHour).getTime();
}

/* ---------- Scheduling ---------- */

/** `due` is a timestamp while (re)learning, and a study-day number in the review state. */
export function newSchedule() {
  return { state: 'new', step: 0, due: 0, ivl: 0, ease: CONFIG.startingEase, reps: 0, lapses: 0, last: 0 };
}

export function pickSchedule(card) {
  const { state, step, due, ivl, ease, reps, lapses, last } = card;
  return { state, step, due, ivl, ease, reps, lapses, last };
}

const capInterval = (days) => Math.min(CONFIG.maxInterval, Math.max(1, Math.round(days)));
const roundEase = (ease) => Math.max(CONFIG.minEase, Math.round(ease * 1000) / 1000);

function hardDelay(steps, step) {
  if (step === 0) return steps.length > 1 ? (steps[0] + steps[1]) / 2 : steps[0] * 1.5;
  return steps[step];
}

/** Returns a new card object; the one passed in is never changed. */
export function answer(card, grade, now) {
  if (!GRADES.includes(grade)) throw new Error('Unknown grade: ' + grade);
  const today = dayNumber(now);
  const next = { ...card, reps: card.reps + 1, last: now };

  const toReview = (ivl) => {
    next.state = 'review';
    next.step = 0;
    next.ivl = capInterval(ivl);
    next.due = today + next.ivl;
  };

  if (card.state === 'review') {
    if (grade === 'again') {
      next.state = 'relearning';
      next.step = 0;
      next.lapses = card.lapses + 1;
      next.ease = roundEase(card.ease - 0.2);
      next.ivl = CONFIG.lapseInterval;
      next.due = now + CONFIG.relearningSteps[0] * MINUTE;
      return next;
    }
    // Each button is always at least one day longer than the one before it.
    const late = Math.max(0, today - card.due);
    const hard = Math.max(card.ivl + 1, Math.round(card.ivl * CONFIG.hardFactor));
    const good = Math.max(hard + 1, Math.round((card.ivl + late / 2) * card.ease));
    const easy = Math.max(good + 1, Math.round((card.ivl + late) * card.ease * CONFIG.easyBonus));
    if (grade === 'hard') next.ease = roundEase(card.ease - 0.15);
    if (grade === 'easy') next.ease = roundEase(card.ease + 0.15);
    toReview({ hard, good, easy }[grade]);
    return next;
  }

  const relearning = card.state === 'relearning';
  const steps = relearning ? CONFIG.relearningSteps : CONFIG.learningSteps;
  const step = Math.min(card.step, steps.length - 1);
  const stay = (newStep, minutes) => {
    next.state = relearning ? 'relearning' : 'learning';
    next.step = newStep;
    next.due = now + minutes * MINUTE;
  };

  if (grade === 'again') stay(0, steps[0]);
  else if (grade === 'hard') stay(step, hardDelay(steps, step));
  else if (grade === 'good' && step + 1 < steps.length) stay(step + 1, steps[step + 1]);
  else if (grade === 'good') toReview(relearning ? card.ivl : CONFIG.graduatingInterval);
  else toReview(relearning ? card.ivl + 1 : CONFIG.easyInterval);
  return next;
}

/** What each button would do: { again: {minutes} | {days}, ... } */
export function previewAnswers(card, now) {
  const out = {};
  for (const grade of GRADES) {
    const next = answer(card, grade, now);
    out[grade] = next.state === 'review'
      ? { days: next.ivl }
      : { minutes: Math.round((next.due - now) / MINUTE) };
  }
  return out;
}

/* ---------- Daily queue ---------- */

/**
 * Builds today's queue for one deck.
 * @param cards  every card of the deck
 * @param deck   { id, newLimit, reviewLimit }
 * @param logs   review log entries of the current study day (any deck)
 *
 * Only one card of a note is introduced per day, so the answer to a reversed or
 * multi-cloze card is not given away by its sibling.
 */
export function buildQueue(cards, deck, logs, now) {
  const today = dayNumber(now);
  const start = dayStart(today);
  let newDone = 0;
  let reviewDone = 0;
  for (const log of logs) {
    if (log.deckId !== deck.id) continue;
    if (log.state === 'new') newDone++;
    else if (log.state === 'review') reviewDone++;
  }

  const learning = [];
  const due = [];
  const candidates = [];
  const seenToday = new Set();
  for (const card of cards) {
    if (card.last >= start) seenToday.add(card.noteId);
    if (card.suspended) continue;
    if (card.state === 'new') candidates.push(card);
    else if (card.state === 'review') { if (card.due <= today) due.push(card); }
    else learning.push(card);
  }

  const byId = (a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
  learning.sort((a, b) => a.due - b.due || byId(a, b));
  due.sort((a, b) => a.due - b.due || byId(a, b));
  candidates.sort((a, b) => a.created - b.created || a.ord - b.ord || byId(a, b));

  const fresh = [];
  for (const card of candidates) {
    if (seenToday.has(card.noteId)) continue;
    seenToday.add(card.noteId);
    fresh.push(card);
  }

  const newLeft = Math.max(0, deck.newLimit - newDone);
  const reviewLeft = Math.max(0, deck.reviewLimit - reviewDone);
  return {
    learning,
    due: due.slice(0, reviewLeft),
    fresh: fresh.slice(0, newLeft),
    dueHeld: Math.max(0, due.length - reviewLeft),
    newHeld: Math.max(0, fresh.length - newLeft),
  };
}

/**
 * Chooses the next card: learning cards that are due, then reviews with new cards
 * spread between them. Returns { card }, { waitUntil, card } or {} when finished.
 */
export function nextCard(queue, now, answered = 0) {
  const { learning, due, fresh } = queue;
  if (learning.length && learning[0].due <= now) return { card: learning[0] };
  if (due.length && fresh.length) {
    const every = Math.max(2, Math.ceil((due.length + fresh.length) / fresh.length));
    return { card: answered % every === every - 1 ? fresh[0] : due[0] };
  }
  if (due.length) return { card: due[0] };
  if (fresh.length) return { card: fresh[0] };
  if (learning.length) return { waitUntil: learning[0].due, card: learning[0] };
  return {};
}

/* ---------- Cloze ---------- */

const CLOZE = /\{\{c([1-9]\d{0,2})::([\s\S]*?)(?:::([\s\S]*?))?\}\}/g;

/** Splits text into [{ text }] and [{ text, n, hint }] pieces. */
export function parseCloze(text) {
  const parts = [];
  let pos = 0;
  for (const m of text.matchAll(CLOZE)) {
    if (!m[2].trim()) continue;
    if (m.index > pos) parts.push({ text: text.slice(pos, m.index) });
    parts.push({ text: m[2], n: Number(m[1]), hint: m[3] || '' });
    pos = m.index + m[0].length;
  }
  if (pos < text.length) parts.push({ text: text.slice(pos) });
  return parts;
}

export function clozeNumbers(text) {
  return [...new Set(parseCloze(text).filter((p) => p.n).map((p) => p.n))].sort((a, b) => a - b);
}

export const clozePlain = (text) => parseCloze(text).map((p) => p.text).join('');

/* ---------- Notes and the cards they produce ---------- */

/** Which cards a note has. {{c1::}} is 0, so changing Basic to Cloze keeps progress. */
export function cardOrds(note) {
  if (note.type === 'cloze') return clozeNumbers(note.front).map((n) => n - 1);
  return note.type === 'reversed' ? [0, 1] : [0];
}

/** Returns an error code, or '' when the note can be studied. */
export function noteProblem(note) {
  if (!note.front.trim()) return 'front';
  if (note.type === 'cloze') return clozeNumbers(note.front).length ? '' : 'cloze';
  return note.back.trim() ? '' : 'back';
}

/** Key used to detect duplicates: same front text, ignoring case and spacing. */
export function duplicateKey(front) {
  return clozePlain(front).normalize('NFC').replace(/\s+/g, ' ').trim().toLowerCase();
}

/* ---------- Type the answer ---------- */

const ARABIC_MARKS = /[\u064B-\u065F\u0670\u0640]/g;

/** Makes typographic variants equal. iOS turns ' and " into curly quotes while typing. */
function tidy(text) {
  return text.normalize('NFC')
    .replace(/[\u2018\u2019\u02BC]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function graphemes(text) {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    return Array.from(new Intl.Segmenter().segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

function toRuns(chars, ok) {
  const runs = [];
  chars.forEach((c, i) => {
    const last = runs[runs.length - 1];
    if (last && last.ok === ok[i]) last.text += c;
    else runs.push({ text: c, ok: ok[i] });
  });
  return runs;
}

/** Compares two answers. Letter case and Arabic diacritics are not counted as mistakes. */
export function diffAnswer(typedText, expectedText) {
  const a = graphemes(tidy(typedText)).slice(0, 1000);
  const b = graphemes(tidy(expectedText)).slice(0, 1000);
  const key = (c) => c.toLowerCase().replace(ARABIC_MARKS, '');
  const ka = a.map(key);
  const kb = b.map(key);
  const width = b.length + 1;
  const lcs = new Uint16Array((a.length + 1) * width);
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      lcs[i * width + j] = ka[i] === kb[j]
        ? lcs[(i + 1) * width + j + 1] + 1
        : Math.max(lcs[(i + 1) * width + j], lcs[i * width + j + 1]);
    }
  }
  const okA = ka.map((k) => k === '');
  const okB = kb.map((k) => k === '');
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (ka[i] === kb[j]) { okA[i++] = true; okB[j++] = true; }
    else if (lcs[(i + 1) * width + j] >= lcs[i * width + j + 1]) i++;
    else j++;
  }
  return {
    correct: okA.every(Boolean) && okB.every(Boolean),
    typed: toRuns(a, okA),
    expected: toRuns(b, okB),
  };
}

/* ---------- Statistics ---------- */

/** Days in a row with at least one review. Not having studied yet today does not break it. */
export function streak(days, today) {
  const set = new Set(days);
  let day = set.has(today) ? today : today - 1;
  let count = 0;
  while (set.has(day)) { count++; day--; }
  return count;
}

/** Share of review-state answers that were not "Again" (null when there are none). */
export function retention(logs) {
  const reviews = logs.filter((l) => l.state === 'review');
  if (!reviews.length) return null;
  return reviews.filter((l) => l.grade !== 'again').length / reviews.length;
}

/** Reviews per day for the last `count` days, oldest first. */
export function activity(logs, today, count) {
  const out = Array.from({ length: count }, (_, i) => ({ day: today - count + 1 + i, value: 0 }));
  for (const log of logs) {
    const slot = out[log.day - (today - count + 1)];
    if (slot) slot.value++;
  }
  return out;
}

/** Cards due per day for the next `count` days. Overdue and learning cards count as today. */
export function forecast(cards, today, count) {
  const out = Array.from({ length: count }, (_, i) => ({ day: today + i, value: 0 }));
  for (const card of cards) {
    if (card.suspended || card.state === 'new') continue;
    const offset = card.state === 'review' ? Math.max(0, card.due - today) : 0;
    if (offset < count) out[offset].value++;
  }
  return out;
}
