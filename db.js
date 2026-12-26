/*
 * Kalimat – storage (IndexedDB), CSV/TSV and backup files.
 */
import {
  CONFIG, GRADES, NOTE_TYPES, STATES, cardOrds, newSchedule,
} from './scheduler.js';

const DB_NAME = 'kalimat-flashcards-db';
const DB_VERSION = 1;
const STORES = ['decks', 'notes', 'cards', 'reviews', 'meta'];

export const DEFAULT_NEW_LIMIT = 15;
export const DEFAULT_REVIEW_LIMIT = 100;

export function uid() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');
}

/* ---------- IndexedDB ---------- */

let connection = null;

function open() {
  if (connection) return connection;
  connection = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    // Upgrades only ever add stores. Existing data is never dropped here.
    request.onupgradeneeded = (event) => {
      const db = request.result;
      if (event.oldVersion < 1) {
        db.createObjectStore('decks', { keyPath: 'id' });
        db.createObjectStore('notes', { keyPath: 'id' });
        db.createObjectStore('cards', { keyPath: 'id' });
        db.createObjectStore('reviews', { keyPath: 'id' }).createIndex('day', 'day');
        db.createObjectStore('meta', { keyPath: 'key' });
      }
    };
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => { db.close(); connection = null; };
      db.onclose = () => { connection = null; };
      resolve(db);
    };
    request.onerror = () => { connection = null; reject(request.error); };
  });
  return connection;
}

/**
 * Runs `work(transaction)` and resolves once the data is committed. If `work` returns
 * a request, resolves with its result. Everything in one call succeeds or fails together.
 * iOS sometimes drops the connection while the app is in the background, so a lost
 * connection is reopened once.
 */
async function run(stores, mode, work) {
  for (let attempt = 0; ; attempt++) {
    try {
      const db = await open();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(stores, mode, { durability: 'strict' });
        let result;
        tx.oncomplete = () => resolve(result && 'result' in result ? result.result : undefined);
        tx.onabort = () => reject(tx.error || new Error('The transaction was aborted'));
        try {
          result = work(tx);
        } catch (error) {
          reject(error);
          tx.abort();
        }
      });
    } catch (error) {
      const lost = error && (error.name === 'InvalidStateError' || error.name === 'UnknownError');
      if (!lost || attempt > 0) throw error;
      connection = null;
    }
  }
}

export const getAll = (store) => run([store], 'readonly', (tx) => tx.objectStore(store).getAll());

export async function getMeta(key) {
  const row = await run(['meta'], 'readonly', (tx) => tx.objectStore('meta').get(key));
  return row ? row.value : undefined;
}

export const setMeta = (key, value) => write({ put: { meta: [{ key, value }] } });

/** Atomic write: { put: { store: [records] }, del: { store: [ids] } } */
export function write({ put = {}, del = {} }) {
  const stores = [...new Set([...Object.keys(put), ...Object.keys(del)])];
  return run(stores, 'readwrite', (tx) => {
    for (const store of Object.keys(del)) for (const id of del[store]) tx.objectStore(store).delete(id);
    for (const store of Object.keys(put)) for (const row of put[store]) tx.objectStore(store).put(row);
  });
}

/** Review log entries from study day `day` onwards. */
export const reviewsSince = (day) => run(['reviews'], 'readonly',
  (tx) => tx.objectStore('reviews').index('day').getAll(IDBKeyRange.lowerBound(day)));

/** Every distinct study day that has at least one review. */
export async function reviewDays() {
  const days = [];
  await run(['reviews'], 'readonly', (tx) => {
    const request = tx.objectStore('reviews').index('day').openKeyCursor(null, 'nextunique');
    request.onsuccess = () => {
      const cursor = request.result;
      if (cursor) { days.push(cursor.key); cursor.continue(); }
    };
  });
  return days;
}

/* ---------- Backup and restore ---------- */

const BACKUP_FORMAT = 1;

export async function createBackup(settings) {
  const [decks, notes, cards, reviews] = await Promise.all(['decks', 'notes', 'cards', 'reviews'].map(getAll));
  return {
    app: 'kalimat',
    format: BACKUP_FORMAT,
    exportedAt: new Date().toISOString(),
    settings: { lang: settings.lang, theme: settings.theme, fontSize: settings.fontSize },
    decks, notes, cards, reviews,
  };
}

/**
 * Checks a parsed backup completely before anything is stored.
 * Returns { ok, errors, data }; `data` contains only known, type-checked fields.
 */
export function validateBackup(raw) {
  const errors = [];
  const fail = (message) => { if (errors.length < 8) errors.push(message); return undefined; };
  const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

  if (!isObject(raw) || raw.app !== 'kalimat') return { ok: false, errors: ['Not a Kalimat backup file'] };
  if (!Number.isInteger(raw.format) || raw.format < 1) return { ok: false, errors: ['Unknown backup format'] };
  if (raw.format > BACKUP_FORMAT) return { ok: false, errors: ['Made by a newer version of Kalimat'] };
  for (const name of ['decks', 'notes', 'cards', 'reviews']) {
    if (!Array.isArray(raw[name])) fail(`"${name}" is missing`);
  }
  if (errors.length) return { ok: false, errors };

  const text = (row, field, where, { required = false } = {}) => {
    const v = row[field];
    if (v === undefined && !required) return '';
    if (typeof v !== 'string' || (required && !v.trim())) return fail(`${where}: bad "${field}"`);
    return v;
  };
  const num = (row, field, where, { min = 0, int = true } = {}) => {
    const v = row[field];
    if (typeof v !== 'number' || !Number.isFinite(v) || v < min || (int && !Number.isInteger(v))) {
      return fail(`${where}: bad "${field}"`);
    }
    return v;
  };
  const oneOf = (row, field, where, list) => (
    list.includes(row[field]) ? row[field] : fail(`${where}: bad "${field}"`)
  );
  const table = (name, build) => {
    const ids = new Set();
    const rows = [];
    raw[name].forEach((row, i) => {
      const where = `${name}[${i}]`;
      if (!isObject(row)) { fail(`${where}: not an object`); return; }
      const id = text(row, 'id', where, { required: true });
      if (ids.has(id)) fail(`${where}: repeated id`);
      ids.add(id);
      rows.push({ id, ...build(row, where) });
    });
    return { ids, rows };
  };

  const decks = table('decks', (r, w) => ({
    name: text(r, 'name', w, { required: true }),
    newLimit: num(r, 'newLimit', w),
    reviewLimit: num(r, 'reviewLimit', w),
    created: num(r, 'created', w),
  }));

  const notes = table('notes', (r, w) => {
    if (!decks.ids.has(r.deckId)) fail(`${w}: its deck is missing`);
    if (!Array.isArray(r.tags) || r.tags.some((tag) => typeof tag !== 'string')) fail(`${w}: bad "tags"`);
    return {
      deckId: r.deckId,
      type: oneOf(r, 'type', w, NOTE_TYPES),
      front: text(r, 'front', w, { required: true }),
      back: text(r, 'back', w),
      example: text(r, 'example', w),
      notes: text(r, 'notes', w),
      tags: Array.isArray(r.tags) ? [...r.tags] : [],
      created: num(r, 'created', w),
      updated: num(r, 'updated', w),
    };
  });

  const seen = new Set();
  const cards = table('cards', (r, w) => {
    if (!notes.ids.has(r.noteId)) fail(`${w}: its note is missing`);
    const ord = num(r, 'ord', w);
    const slot = `${r.noteId}/${ord}`;
    if (seen.has(slot)) fail(`${w}: repeated card`);
    seen.add(slot);
    if (typeof r.suspended !== 'boolean') fail(`${w}: bad "suspended"`);
    return {
      noteId: r.noteId,
      deckId: r.deckId,
      ord,
      created: num(r, 'created', w),
      suspended: r.suspended,
      state: oneOf(r, 'state', w, STATES),
      step: num(r, 'step', w),
      due: num(r, 'due', w, { int: false }),
      ivl: num(r, 'ivl', w),
      ease: num(r, 'ease', w, { min: CONFIG.minEase, int: false }),
      reps: num(r, 'reps', w),
      lapses: num(r, 'lapses', w),
      last: num(r, 'last', w),
    };
  });

  // Reviews may point to cards that were deleted later: that history is still valid.
  const reviews = table('reviews', (r, w) => ({
    cardId: text(r, 'cardId', w, { required: true }),
    noteId: text(r, 'noteId', w, { required: true }),
    deckId: text(r, 'deckId', w, { required: true }),
    ts: num(r, 'ts', w),
    day: num(r, 'day', w),
    grade: oneOf(r, 'grade', w, GRADES),
    state: oneOf(r, 'state', w, STATES),
    ivl: num(r, 'ivl', w),
    ease: num(r, 'ease', w, { min: CONFIG.minEase, int: false }),
    ms: num(r, 'ms', w),
  }));

  if (errors.length) return { ok: false, errors };

  // Keep notes and cards consistent with each other.
  const byNote = new Map(notes.rows.map((n) => [n.id, []]));
  for (const card of cards.rows) byNote.get(card.noteId).push(card);
  const finalCards = [];
  for (const note of notes.rows) {
    const { add, remove } = syncCards(note, byNote.get(note.id));
    const gone = new Set(remove);
    for (const card of byNote.get(note.id)) {
      if (!gone.has(card.id)) finalCards.push({ ...card, deckId: note.deckId });
    }
    finalCards.push(...add);
  }

  const s = isObject(raw.settings) ? raw.settings : {};
  const settings = {};
  if (['en', 'ar'].includes(s.lang)) settings.lang = s.lang;
  if (['system', 'light', 'dark'].includes(s.theme)) settings.theme = s.theme;
  if (['s', 'm', 'l', 'xl'].includes(s.fontSize)) settings.fontSize = s.fontSize;

  const when = typeof raw.exportedAt === 'string' ? Date.parse(raw.exportedAt) : NaN;
  return {
    ok: true,
    errors: [],
    data: {
      exportedAt: Number.isNaN(when) ? 0 : when,
      settings,
      decks: decks.rows,
      notes: notes.rows,
      cards: finalCards,
      reviews: reviews.rows,
    },
  };
}

/** Replaces all data in a single transaction: if anything fails, the old data stays. */
export function restoreBackup(data, settings) {
  return run(STORES, 'readwrite', (tx) => {
    for (const name of ['decks', 'notes', 'cards', 'reviews']) {
      const store = tx.objectStore(name);
      store.clear();
      for (const row of data[name]) store.put(row);
    }
    tx.objectStore('meta').put({ key: 'settings', value: settings });
  });
}

/* ---------- Notes to cards ---------- */

export function makeCard(note, ord) {
  return {
    id: uid(), noteId: note.id, deckId: note.deckId, ord, created: note.created, suspended: false, ...newSchedule(),
  };
}

/** Which cards must be added or removed after a note was created or edited. */
export function syncCards(note, existing) {
  const wanted = cardOrds(note);
  const have = new Set(existing.map((c) => c.ord));
  return {
    add: wanted.filter((ord) => !have.has(ord)).map((ord) => makeCard(note, ord)),
    remove: existing.filter((c) => !wanted.includes(c.ord)).map((c) => c.id),
  };
}

/* ---------- CSV / TSV ---------- */

/** Parses delimited text (RFC 4180): quotes, doubled quotes, and line breaks inside quotes. */
export function parseDelimited(input, delimiter) {
  const text = input.charCodeAt(0) === 0xFEFF ? input.slice(1) : input;
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  let atStart = true;
  const endField = () => { row.push(field); field = ''; atStart = true; };
  const endRow = () => {
    endField();
    if (row.some((cell) => cell.trim() !== '')) rows.push(row);
    row = [];
  };
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c !== '"') field += c;
      else if (text[i + 1] === '"') { field += '"'; i++; }
      else quoted = false;
    } else if (c === '"' && atStart) { quoted = true; atStart = false; }
    else if (c === delimiter) endField();
    else if (c === '\n') endRow();
    else if (c === '\r') { if (text[i + 1] === '\n') i++; endRow(); }
    else { field += c; atStart = false; }
  }
  const unclosed = quoted;
  if (field !== '' || row.length) endRow();
  return { rows, unclosed };
}

export function toDelimited(rows, delimiter) {
  const cell = (value) => {
    const s = String(value ?? '');
    const quote = s.includes(delimiter) || /["\r\n]/.test(s) || s !== s.trim() || s.charCodeAt(0) === 0xFEFF;
    return quote ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  return rows.map((r) => r.map(cell).join(delimiter)).join('\r\n') + '\r\n';
}

/** Picks the delimiter that appears most in the first record, ignoring quoted text. */
export function detectDelimiter(text, fileName = '') {
  if (/\.(tsv|tab)$/i.test(fileName)) return '\t';
  const counts = { ',': 0, '\t': 0, ';': 0 };
  let quoted = false;
  let any = false;
  for (const c of text) {
    if (c === '"') quoted = !quoted;
    else if (!quoted && c === '\n') { if (any) break; }
    else if (!quoted && c in counts) { counts[c]++; any = true; }
  }
  return Object.keys(counts).reduce((best, d) => (counts[d] > counts[best] ? d : best), ',');
}

/** Decodes a file: UTF-8, UTF-16 with BOM, or Windows-1256 (older Arabic Excel files). */
export function decodeText(buffer) {
  const bytes = new Uint8Array(buffer);
  if (bytes[0] === 0xFF && bytes[1] === 0xFE) return { text: new TextDecoder('utf-16le').decode(bytes), guessed: false };
  if (bytes[0] === 0xFE && bytes[1] === 0xFF) return { text: new TextDecoder('utf-16be').decode(bytes), guessed: false };
  try {
    return { text: new TextDecoder('utf-8', { fatal: true }).decode(bytes), guessed: false };
  } catch {
    return { text: new TextDecoder('windows-1256').decode(bytes), guessed: true };
  }
}

const COLUMNS = ['front', 'back', 'example', 'notes', 'tags', 'type', 'deck', 'suspended'];
const splitTags = (text) => [...new Set(text.split(/[,،;]/).map((s) => s.trim()).filter(Boolean))];

function toItem(values) {
  const front = values.front || '';
  const wanted = (values.type || '').trim().toLowerCase();
  let type = NOTE_TYPES.includes(wanted) ? wanted : 'basic';
  if (!wanted && cardOrds({ type: 'cloze', front }).length) type = 'cloze';
  return {
    type,
    front: front.trim(),
    back: (values.back || '').trim(),
    example: (values.example || '').trim(),
    notes: (values.notes || '').trim(),
    tags: splitTags(values.tags || ''),
    deck: (values.deck || '').trim(),
    suspended: /^(1|true|yes)$/i.test((values.suspended || '').trim()),
  };
}

/**
 * Reads a CSV/TSV file into items. With a header row the columns may be in any order;
 * without one they are front, back, example, notes, tags.
 */
export function parseCardFile(text, fileName) {
  // Anki text exports start with lines such as "#separator:tab".
  const body = text.replace(/^\uFEFF/, '').replace(/^(?:#(?:separator|html|deck|notetype|tags|columns|guid)[^\n]*\n)+/i, '');
  const { rows, unclosed } = parseDelimited(body, detectDelimiter(body, fileName));
  let names = COLUMNS.slice(0, 5);
  if (rows.length) {
    const head = rows[0].map((c) => c.trim().toLowerCase());
    if (head.includes('front') && (head.includes('back') || head.includes('type'))) {
      names = head;
      rows.shift();
    }
  }
  const items = rows.map((row) => {
    const values = {};
    names.forEach((name, i) => { if (COLUMNS.includes(name)) values[name] = row[i] || ''; });
    return toItem(values);
  });
  return { items, unclosed, hasDecks: items.some((item) => item.deck) };
}

export function exportCards(notes, deckName, isSuspended, delimiter) {
  const rows = notes.map((n) => [
    n.front, n.back, n.example, n.notes, n.tags.join(', '), n.type, deckName(n), isSuspended(n) ? 'true' : 'false',
  ]);
  return toDelimited([COLUMNS, ...rows], delimiter);
}

/** Parses "front | back | example" lines. "\|" is a literal bar; tabs work when there is no bar. */
export function parseBulk(text, type) {
  return text.split(/\r\n|\r|\n/).filter((line) => line.trim()).map((line) => {
    const masked = line.replace(/\\\|/g, '\u0000');
    const cells = masked.split(masked.includes('|') ? '|' : '\t').map((c) => c.replace(/\u0000/g, '|').trim());
    const item = toItem({ front: cells[0], back: cells[1], example: cells.slice(2).join(' | ') });
    if (item.type !== 'cloze') item.type = type;
    return item;
  });
}
