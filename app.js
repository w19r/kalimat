/*
 * Kalimat – interface.
 * User content is only ever inserted as text nodes. There is no innerHTML in this app.
 */
import * as core from './scheduler.js';
import * as db from './db.js';

const { dayNumber, DAY, MINUTE } = core;

/* ================================================================ Text */

const N = (one, two, few, many) => ({ one, two, few, many, other: many });
const TEXT = {
  // Navigation
  decks: ['Decks', 'المجموعات'],
  cards: ['Cards', 'البطاقات'],
  add: ['Add', 'إضافة'],
  stats: ['Stats', 'الإحصائيات'],
  settings: ['Settings', 'الإعدادات'],
  back: ['Back', 'رجوع'],
  cancel: ['Cancel', 'إلغاء'],
  close: ['Close', 'إغلاق'],
  save: ['Save', 'حفظ'],
  delete: ['Delete', 'حذف'],
  edit: ['Edit', 'تعديل'],
  more: ['More options', 'خيارات أخرى'],
  // Counts
  nCards: [{ one: '{n} card', other: '{n} cards' }, { zero: '0 بطاقة', ...N('بطاقة واحدة', 'بطاقتان', '{n} بطاقات', '{n} بطاقة') }],
  nReviews: [{ one: '{n} review', other: '{n} reviews' }, { zero: '0 مراجعة', ...N('مراجعة واحدة', 'مراجعتان', '{n} مراجعات', '{n} مراجعة') }],
  nDays: [{ one: '{n} day', other: '{n} days' }, { zero: '0 يوم', ...N('يوم واحد', 'يومان', '{n} أيام', '{n} يومًا') }],
  nMinutes: [{ other: '{n} min' }, N('دقيقة', 'دقيقتان', '{n} دقائق', '{n} دقيقة')],
  nMonths: ['{n} mo', '{n} شهر'],
  nYears: ['{n} yr', '{n} سنة'],
  new: ['New', 'جديدة'],
  learning: ['Learning', 'قيد التعلّم'],
  due: ['Due', 'مستحقة'],
  // Decks
  newDeck: ['New deck', 'مجموعة جديدة'],
  deckName: ['Deck name', 'اسم المجموعة'],
  create: ['Create', 'إنشاء'],
  rename: ['Rename', 'إعادة التسمية'],
  nameNeeded: ['Enter a name.', 'اكتب اسمًا.'],
  nameTaken: ['You already have a deck with this name.', 'لديك مجموعة بهذا الاسم.'],
  noDecks: ['No decks yet. Create one, then add the words you want to learn.', 'لا توجد مجموعات بعد. أنشئ واحدة ثم أضف الكلمات التي تريد تعلّمها.'],
  study: ['Study', 'ابدأ المراجعة'],
  addCards: ['Add cards', 'إضافة بطاقات'],
  showCards: ['Show its cards', 'عرض بطاقاتها'],
  limits: ['Daily limits', 'الحدود اليومية'],
  newPerDay: ['New cards per day', 'البطاقات الجديدة يوميًا'],
  reviewsPerDay: ['Reviews per day', 'المراجعات يوميًا'],
  limitsHint: ['Cards you are still learning are always shown.', 'البطاقات قيد التعلّم تظهر دائمًا.'],
  badLimit: ['Enter whole numbers from 0 to 9999.', 'اكتب أرقامًا صحيحة من 0 إلى 9999.'],
  exportCsv: ['Export as CSV', 'تصدير CSV'],
  exportTsv: ['Export as TSV', 'تصدير TSV'],
  deleteDeck: ['Delete deck', 'حذف المجموعة'],
  deleteDeckQ: ['Delete “{name}”?', 'حذف «{name}»؟'],
  deleteDeckText: ['Cards that will be deleted with it: {n}. This cannot be undone. Your past activity stays in Stats.', 'عدد البطاقات التي ستُحذف معها: {n}. لا يمكن التراجع عن ذلك. يبقى نشاطك السابق في الإحصائيات.'],
  deckDeleted: ['Deck deleted', 'حُذفت المجموعة'],
  // Notices
  updateReady: ['Update available', 'يتوفر تحديث'],
  updateNow: ['Update', 'تحديث'],
  installTitle: ['Install Kalimat on your iPhone', 'ثبّت Kalimat على الآيفون'],
  installSteps: [
    ['In Safari, tap Share. If you don’t see it, tap ••• first.', 'Choose “Add to Home Screen”, then “Add”.', 'Open Kalimat from the Home Screen once while online. After that it works offline.'],
    ['في Safari اضغط زر المشاركة. إن لم تجده فاضغط ••• أولًا.', 'اختر «إضافة إلى الشاشة الرئيسية» ثم «إضافة».', 'افتح Kalimat من الشاشة الرئيسية مرة واحدة وأنت متصل بالإنترنت. بعدها يعمل بدون إنترنت.'],
  ],
  installWarn: ['Install before adding cards: the installed app does not share data with Safari.', 'ثبّته قبل إضافة البطاقات: التطبيق المثبّت لا يشارك بياناته مع Safari.'],
  gotIt: ['Got it', 'فهمت'],
  backupDue: ['Time for your weekly backup', 'حان وقت النسخة الاحتياطية الأسبوعية'],
  backupWhy: ['Your cards exist only on this device. Save a copy to Files or iCloud Drive.', 'بطاقاتك محفوظة على هذا الجهاز فقط. احفظ نسخة في «الملفات» أو iCloud Drive.'],
  backupNow: ['Back up now', 'انسخ الآن'],
  later: ['Tomorrow', 'غدًا'],
  // Study
  showAnswer: ['Show answer', 'أظهر الإجابة'],
  again: ['Again', 'أعد'],
  hard: ['Hard', 'صعب'],
  good: ['Good', 'جيد'],
  easy: ['Easy', 'سهل'],
  undo: ['Undo', 'تراجع'],
  undone: ['Last answer undone', 'تم التراجع عن آخر إجابة'],
  typeAnswer: ['Type the answer', 'اكتب الإجابة'],
  check: ['Check', 'تحقق'],
  correct: ['Correct', 'إجابة صحيحة'],
  notQuite: ['Not quite', 'ليست صحيحة تمامًا'],
  youTyped: ['You typed', 'ما كتبته'],
  answer: ['Answer', 'الإجابة'],
  listen: ['Listen', 'استمع'],
  suspendCard: ['Suspend card', 'إيقاف البطاقة'],
  suspended: ['Suspended', 'موقوفة'],
  cardSuspended: ['Card suspended', 'أُوقفت البطاقة'],
  waitTitle: ['Next card in', 'البطاقة التالية بعد'],
  waitText: ['You’ve seen everything else for now.', 'راجعت كل البطاقات الأخرى حاليًا.'],
  studyNow: ['Study it now', 'راجعها الآن'],
  doneTitle: ['Done for today', 'انتهيت لهذا اليوم'],
  doneText: ['A new study day starts at 4 AM.', 'يبدأ يوم مراجعة جديد الساعة 4 صباحًا.'],
  emptyDeck: ['This deck has no cards yet.', 'لا توجد بطاقات في هذه المجموعة بعد.'],
  held: ['Waiting beyond today’s limits: {new} new, {due} due.', 'بطاقات خارج حدود اليوم: {new} جديدة، {due} مستحقة.'],
  changeLimits: ['Change limits', 'تغيير الحدود'],
  // Editor
  editCard: ['Edit card', 'تعديل البطاقة'],
  one: ['One card', 'بطاقة'],
  bulk: ['Many lines', 'عدة أسطر'],
  file: ['From file', 'من ملف'],
  deck: ['Deck', 'المجموعة'],
  type: ['Type', 'النوع'],
  basic: ['Basic', 'أساسية'],
  reversed: ['Reversed', 'معكوسة'],
  cloze: ['Cloze', 'فراغات'],
  typed: ['Type it', 'كتابة'],
  hint_basic: ['Shows the front and asks for the back.', 'تعرض الوجه وتسأل عن الظهر.'],
  hint_reversed: ['Makes two cards, one in each direction. The second starts on another day.', 'تُنشئ بطاقتين، واحدة في كل اتجاه. تبدأ الثانية في يوم آخر.'],
  hint_cloze: ['Hides part of a sentence. Select a word, then tap “Hide selection”.', 'تخفي جزءًا من الجملة. حدّد كلمة ثم اضغط «إخفاء المحدد».'],
  hint_type: ['Asks you to type the back and highlights the differences.', 'تطلب منك كتابة الظهر وتُظهر الفروق.'],
  front: ['Front', 'الوجه'],
  backSide: ['Back', 'الظهر'],
  sentence: ['Sentence', 'الجملة'],
  translation: ['Translation or extra text (optional)', 'الترجمة أو نص إضافي (اختياري)'],
  hideSelection: ['Hide selection', 'إخفاء المحدد'],
  example: ['Example sentence (optional)', 'جملة مثال (اختياري)'],
  notes: ['Notes (optional)', 'ملاحظات (اختياري)'],
  tags: ['Tags, separated by commas (optional)', 'وسوم تفصل بينها فواصل (اختياري)'],
  addCard: ['Add card', 'إضافة البطاقة'],
  cardAdded: ['Card added', 'أُضيفت البطاقة'],
  saved: ['Saved', 'تم الحفظ'],
  existsIn: ['This front already exists in “{deck}”.', 'هذا الوجه موجود في «{deck}».'],
  need_front: ['Fill in the front.', 'املأ الوجه.'],
  need_back: ['Fill in the back.', 'املأ الظهر.'],
  need_cloze: ['Hide at least one word, for example {{c1::word}}.', 'أخفِ كلمة واحدة على الأقل، مثل {{c1::word}}.'],
  suspend: ['Suspend', 'إيقاف'],
  resume: ['Resume', 'استئناف'],
  deleteCardsQ: ['Delete the selected cards?', 'حذف البطاقات المحددة؟'],
  deleteCardQ: ['Delete this card?', 'حذف هذه البطاقة؟'],
  deleteCardsText: ['Number of cards: {n}. This cannot be undone.', 'عدد البطاقات: {n}. لا يمكن التراجع عن ذلك.'],
  deleted: ['Deleted', 'تم الحذف'],
  // Bulk and file
  bulkLabel: ['One card per line: front | back | example', 'بطاقة في كل سطر: الوجه | الظهر | المثال'],
  fileHint: ['CSV or TSV. Columns: front, back, example, notes, tags. A header row can also name type, deck and suspended.', 'ملف CSV أو TSV. الأعمدة: front ثم back ثم example ثم notes ثم tags. ويمكن أن يحدد صف العناوين أيضًا type وdeck وsuspended.'],
  chooseFile: ['Choose file', 'اختر ملفًا'],
  useDeckColumn: ['Use the deck names in the file', 'استخدم أسماء المجموعات من الملف'],
  addDuplicates: ['Add duplicates too', 'أضف المكرر أيضًا'],
  previewCounts: ['Ready: {ok} · Duplicates: {dup} · Problems: {bad}', 'جاهزة: {ok} · مكررة: {dup} · فيها مشكلة: {bad}'],
  addN: ['Add cards ({n})', 'إضافة البطاقات ({n})'],
  addedN: ['Cards added: {n}', 'البطاقات المضافة: {n}'],
  dupHere: ['Repeated above', 'مكررة في الأعلى'],
  dupIn: ['Already in “{deck}”', 'موجودة في «{deck}»'],
  moreRows: ['More rows not shown: {n}', 'أسطر أخرى غير معروضة: {n}'],
  emptyFile: ['No cards found in this file.', 'لم توجد بطاقات في هذا الملف.'],
  unclosed: ['A quotation mark in this file is never closed, so the last rows may be wrong. Check the preview.', 'توجد علامة اقتباس غير مغلقة في الملف، فقد تكون الصفوف الأخيرة خاطئة. راجع المعاينة.'],
  guessed: ['This file is not UTF-8. It was read as Windows Arabic. Check the preview.', 'هذا الملف ليس بترميز UTF-8، وقُرئ بترميز ويندوز العربي. راجع المعاينة.'],
  // Cards list
  search: ['Search cards', 'ابحث في البطاقات'],
  allDecks: ['All decks', 'كل المجموعات'],
  allStates: ['All cards', 'كل الحالات'],
  inReview: ['In review', 'قيد المراجعة'],
  select: ['Select', 'تحديد'],
  selectAll: ['Select all', 'تحديد الكل'],
  move: ['Move', 'نقل'],
  moveTo: ['Move to', 'نقل إلى'],
  moved: ['Moved', 'تم النقل'],
  selectedN: ['Selected: {n}', 'المحدد: {n}'],
  noMatches: ['No cards match.', 'لا توجد بطاقات مطابقة.'],
  noCards: ['No cards yet.', 'لا توجد بطاقات بعد.'],
  showMore: ['Show more', 'عرض المزيد'],
  // Stats
  reviewsToday: ['Reviews today', 'مراجعات اليوم'],
  streak: ['Streak', 'أيام متتالية'],
  retention: ['Retention, 30 days', 'نسبة التذكّر، 30 يومًا'],
  last30: ['Last 30 days', 'آخر 30 يومًا'],
  next7: ['Due in the next 7 days', 'المستحق خلال 7 أيام'],
  today: ['Today', 'اليوم'],
  asTable: ['Show as table', 'عرض كجدول'],
  date: ['Date', 'التاريخ'],
  reviews: ['Reviews', 'المراجعات'],
  // Settings
  language: ['Language', 'اللغة'],
  theme: ['Theme', 'المظهر'],
  system: ['System', 'النظام'],
  light: ['Light', 'فاتح'],
  dark: ['Dark', 'داكن'],
  fontSize: ['Text size', 'حجم الخط'],
  size_s: ['Small', 'صغير'],
  size_m: ['Medium', 'متوسط'],
  size_l: ['Large', 'كبير'],
  size_xl: ['Largest', 'أكبر'],
  backup: ['Backup', 'النسخ الاحتياطي'],
  lastBackup: ['Last backup', 'آخر نسخة'],
  never: ['Never', 'لا يوجد'],
  restore: ['Restore a backup', 'استعادة نسخة'],
  restoreQ: ['Replace everything with this backup?', 'استبدال كل البيانات بهذه النسخة؟'],
  inBackup: ['In the backup', 'في النسخة'],
  onDevice: ['On this device now', 'على هذا الجهاز الآن'],
  restoreText: ['Everything on this device will be replaced. This cannot be undone.', 'سيُستبدل كل ما على هذا الجهاز. لا يمكن التراجع عن ذلك.'],
  replace: ['Replace', 'استبدال'],
  restored: ['Backup restored', 'تمت استعادة النسخة'],
  badBackup: ['This file can’t be restored', 'لا يمكن استعادة هذا الملف'],
  badBackupText: ['Nothing was changed. Problems found:', 'لم يتغير شيء. المشاكل الموجودة:'],
  backupSaved: ['Backup saved', 'حُفظت النسخة'],
  exportAll: ['Export all cards', 'تصدير كل البطاقات'],
  exportHint: ['CSV and TSV files hold card text only. Use a backup to keep your progress.', 'ملفات CSV وTSV تحفظ نص البطاقات فقط. استخدم النسخة الاحتياطية لحفظ تقدّمك.'],
  fileReady: ['Your file is ready', 'ملفك جاهز'],
  fileReadyText: ['Tap Save, then choose “Save to Files”.', 'اضغط حفظ ثم اختر «حفظ في الملفات».'],
  download: ['Download instead', 'تنزيل بدلًا من ذلك'],
  app: ['App', 'التطبيق'],
  offline: ['Offline use', 'العمل بدون إنترنت'],
  ready: ['Ready', 'جاهز'],
  notReady: ['Not ready yet', 'غير جاهز بعد'],
  offlineReady: ['Kalimat is ready to work offline', 'Kalimat جاهز للعمل بدون إنترنت'],
  storage: ['Protected storage', 'التخزين المحمي'],
  on: ['On', 'مفعّل'],
  off: ['Not granted', 'غير ممنوح'],
  version: ['Version', 'الإصدار'],
  checkUpdates: ['Check for updates', 'التحقق من التحديثات'],
  upToDate: ['You have the latest version', 'لديك أحدث إصدار'],
  updateFailed: ['Couldn’t check. Connect to the internet and try again.', 'تعذّر التحقق. اتصل بالإنترنت وحاول مجددًا.'],
  // Errors
  saveFailed: ['That didn’t work, and nothing was changed. Please try again.', 'لم تنجح العملية ولم يتغير شيء. حاول مرة أخرى.'],
  fullStorage: ['Device storage is full, so this wasn’t saved. Free some space and try again.', 'مساحة الجهاز ممتلئة فلم يتم الحفظ. وفّر مساحة وحاول مجددًا.'],
  openFailed: ['Kalimat can’t open its storage. Turn off private browsing or restart the app.', 'تعذّر فتح التخزين. أوقف التصفح الخاص أو أعد تشغيل التطبيق.'],
};

const lang = () => S.settings.lang;
const locale = () => (lang() === 'ar' ? 'ar-u-nu-latn' : 'en');
const text = (key) => TEXT[key][lang() === 'ar' ? 1 : 0];

function t(key, params = {}) {
  let value = text(key);
  if (typeof value === 'object') {
    value = value[new Intl.PluralRules(lang()).select(params.n)] || value.other;
  }
  return value.replace(/\{(\w+)\}/g, (all, name) => (name in params ? params[name] : all));
}

const number = (n) => new Intl.NumberFormat(locale(), { maximumFractionDigits: 1 }).format(n);
/** Study days are calendar dates, so they are formatted in UTC. */
const dayLabel = (day, options) => new Intl.DateTimeFormat(locale(), { ...options, timeZone: 'UTC' }).format(day * DAY);

function intervalLabel({ minutes, days }) {
  if (minutes !== undefined) return t('nMinutes', { n: minutes });
  if (days < 30) return lang() === 'ar' ? t('nDays', { n: days }) : `${days} d`;
  if (days < 365) return t('nMonths', { n: number(days / 30.4) });
  return t('nYears', { n: number(days / 365) });
}

/* ================================================================ DOM helpers */

/** h('div.class', { onclick, value, dir }, ...children). Strings become text nodes. */
function h(selector, props, ...children) {
  const [tag, ...classes] = selector.split('.');
  const el = document.createElement(tag || 'div');
  if (classes.length) el.className = classes.join(' ');
  for (const [name, value] of Object.entries(props || {})) {
    if (value === undefined || value === null || value === false) continue;
    if (name.startsWith('on')) el.addEventListener(name.slice(2), value);
    else if (name === 'value' || name === 'checked' || name === 'disabled') el[name] = value;
    else el.setAttribute(name, value === true ? '' : value);
  }
  el.append(...children.flat(3).filter((c) => c !== null && c !== undefined && c !== false && c !== ''));
  return el;
}

const ICONS = {
  decks: 'M4 9h13v11H4zM7 9V5h13v11h-3',
  cards: 'M4 6h16M4 12h16M4 18h10',
  add: 'M12 5v14M5 12h14',
  stats: 'M5 20v-7M12 20V5M19 20v-10',
  settings: 'M4 7h9M19 7h1M4 17h1M11 17h9M16 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM8 14.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  close: 'M6 6l12 12M18 6L6 18',
  back: 'M15 5l-7 7 7 7',
  undo: 'M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3',
  say: 'M4 9.5v5h3.5L12 18.5v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11',
  study: 'M8 5l11 7-11 7z',
  edit: 'M5 19h3L19 8l-3-3L5 16z',
  limits: 'M12 7v5l3 2M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17z',
  export: 'M12 15V4M8 8l4-4 4 4M5 14v6h14v-6',
  trash: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',
  pause: 'M9 6v12M15 6v12',
  check: 'M5 13l4 4L19 7',
};
const FLIP_ICONS = ['back', 'undo', 'say', 'study', 'cards'];

function icon(name) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('class', FLIP_ICONS.includes(name) ? 'icon flip' : 'icon');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', ICONS[name]);
  if (name === 'more') path.setAttribute('stroke-width', '3');
  svg.append(path);
  return svg;
}

const $ = (id) => document.getElementById(id);
const button = (label, onclick, kind = '') => h('button.btn' + kind, { type: 'button', onclick: safely(onclick) }, label);
const iconButton = (name, label, onclick, props = {}) => h('button.icon-btn', {
  type: 'button', 'aria-label': label, title: label, onclick: safely(onclick), ...props,
}, icon(name));
const field = (label, control, hint) => h('label.field', null, h('span', null, label), control, hint && h('span.hint', null, hint));

function segments(label, options, current, onpick) {
  const group = h('div.segments', { role: 'group', 'aria-label': label });
  for (const [value, name] of options) {
    group.append(h('button', {
      type: 'button',
      'aria-pressed': String(value === current),
      onclick: safely(() => {
        for (const b of group.children) b.setAttribute('aria-pressed', 'false');
        group.children[options.findIndex((o) => o[0] === value)].setAttribute('aria-pressed', 'true');
        return onpick(value);
      }),
    }, name));
  }
  return group;
}

/** A real file input stretched over a button: the most dependable way to open the iOS picker. */
function fileButton(label, onfile, kind = '') {
  const input = h('input', { type: 'file', 'aria-label': label });
  input.addEventListener('change', safely(async () => {
    const file = input.files[0];
    input.value = '';
    if (file) await onfile(file);
  }));
  return h('div.btn.file' + kind, null, label, input);
}

function toast(message) {
  const el = h('div.toast', null, message);
  $('toasts').replaceChildren(el);
  setTimeout(() => el.remove(), 3200);
}

/** Wraps event handlers so a failure is always reported to the user. */
function safely(fn) {
  return async (event) => {
    try {
      return await fn(event);
    } catch (error) {
      console.error(error);
      toast(t(error && error.name === 'QuotaExceededError' ? 'fullStorage' : 'saveFailed'));
      return undefined;
    }
  };
}

/* ---------- Dialogs ---------- */

function openDialog(build) {
  return new Promise((resolve) => {
    let result;
    const el = h('dialog', { tabindex: -1 });
    const close = (value) => { result = value; el.close(); };
    el.append(...[build(close)].flat());
    if (el.querySelector('input, select')) el.classList.add('has-input');
    const heading = el.querySelector('h2');
    if (heading) { heading.id = 'dialog-title'; el.setAttribute('aria-labelledby', 'dialog-title'); }
    el.addEventListener('click', (event) => { if (event.target === el) close(); });
    el.addEventListener('close', () => { el.remove(); resolve(result); });
    document.body.append(el);
    el.showModal();
    if (!el.classList.contains('has-input')) el.focus();
  });
}

function closeDialogs() {
  for (const el of document.querySelectorAll('dialog[open]')) el.close();
}

const confirmBox = (title, body, ok) => openDialog((close) => h('div.stack', null,
  h('h2', null, title),
  h('p', null, body),
  h('div.btn-row', null, button(t('cancel'), () => close(false)), button(ok, () => close(true), '.danger'))));

/** items: [icon, label, value, danger] */
const menuBox = (title, items) => openDialog((close) => [
  h('h2', { dir: 'auto' }, title),
  h('div.menu', null, items.map(([name, label, value, danger]) => h('button' + (danger ? '.danger' : ''), {
    type: 'button', onclick: () => close(value),
  }, icon(name), label))),
]);

/** A small form. `submit` returns an error message, or nothing after calling close. */
const formBox = (title, fields, ok, submit) => openDialog((close) => {
  const problem = h('p.error', { role: 'alert', hidden: true });
  return h('form.stack', {
    novalidate: true,
    onsubmit: safely(async (event) => {
      event.preventDefault();
      const message = await submit(close);
      problem.textContent = message || '';
      problem.hidden = !message;
    }),
  }, h('h2', null, title), fields, problem,
  h('div.btn-row', null, button(t('cancel'), () => close()), h('button.btn.primary', { type: 'submit' }, ok)));
});

/* ================================================================ State */

const DEFAULTS = {
  lang: (navigator.language || 'en').toLowerCase().startsWith('ar') ? 'ar' : 'en',
  theme: 'system',
  fontSize: 'm',
  firstUse: 0,
  lastBackup: 0,
  backupSnooze: 0,
  installHidden: false,
};

const S = {
  settings: { ...DEFAULTS },
  decks: new Map(),
  notes: new Map(),
  cards: new Map(),
  day: 0,
  today: [],
  index: null,
};

const channel = 'BroadcastChannel' in window ? new BroadcastChannel('kalimat-flashcards-sync') : null;
const announce = () => channel && channel.postMessage('changed');

async function loadState() {
  const [decks, notes, cards, settings] = await Promise.all([
    db.getAll('decks'), db.getAll('notes'), db.getAll('cards'), db.getMeta('settings'),
  ]);
  const toMap = (rows) => new Map(rows.map((r) => [r.id, r]));
  Object.assign(S, { decks: toMap(decks), notes: toMap(notes), cards: toMap(cards), index: null, day: 0 });
  S.settings = { ...DEFAULTS, ...settings };
  await refreshDay();
  return settings !== undefined;
}

/** Keeps today's review log in memory, and swaps it when the 4 AM rollover passes. */
async function refreshDay() {
  const day = dayNumber(Date.now());
  if (day === S.day) return;
  S.today = (await db.reviewsSince(day)).filter((log) => log.day === day);
  S.day = day;
}

/** Saves first, and only then updates what is on screen. */
async function commit(change) {
  const { put = {}, del = {} } = change;
  await db.write(change);
  for (const store of ['decks', 'notes', 'cards']) {
    for (const id of del[store] || []) S[store].delete(id);
    for (const row of put[store] || []) S[store].set(row.id, row);
  }
  if (del.reviews) S.today = S.today.filter((log) => !del.reviews.includes(log.id));
  for (const log of put.reviews || []) if (log.day === S.day) S.today.push(log);
  S.index = null;
  announce();
}

async function saveSettings(patch) {
  const next = { ...S.settings, ...patch };
  await db.setMeta('settings', next);
  S.settings = next;
  announce();
}

function index() {
  if (S.index) return S.index;
  const byNote = new Map();
  const byDeck = new Map();
  for (const id of S.decks.keys()) byDeck.set(id, []);
  for (const id of S.notes.keys()) byNote.set(id, []);
  for (const card of S.cards.values()) {
    byNote.get(card.noteId)?.push(card);
    byDeck.get(card.deckId)?.push(card);
  }
  S.index = { byNote, byDeck };
  return S.index;
}

const noteCards = (id) => index().byNote.get(id) || [];
const deckCards = (id) => index().byDeck.get(id) || [];
const isSuspended = (note) => { const list = noteCards(note.id); return list.length > 0 && list.every((c) => c.suspended); };
const deckQueue = (deck) => core.buildQueue(deckCards(deck.id), deck, S.today, Date.now());
const sortedDecks = () => [...S.decks.values()].sort((a, b) => a.name.localeCompare(b.name, lang(), { numeric: true }));
const byNewest = (a, b) => b.created - a.created;

function makeNote(item, deckId, created) {
  return {
    id: db.uid(), deckId, type: item.type, front: item.front, back: item.back, example: item.example,
    notes: item.notes, tags: item.tags, created, updated: created,
  };
}

/** Notes added together get increasing `created` values, so they are studied in that order. */
function buildNotes(items, deckIdOf) {
  const now = Date.now();
  const notes = [];
  const cards = [];
  items.forEach((item, i) => {
    const note = makeNote(item, deckIdOf(item), now + i);
    notes.push(note);
    cards.push(...db.syncCards(note, []).add.map((c) => ({ ...c, suspended: Boolean(item.suspended) })));
  });
  return { notes, cards };
}

function updateNote(old, values) {
  const note = { ...old, ...values, updated: Date.now() };
  const existing = noteCards(old.id);
  const { add, remove } = db.syncCards(note, existing);
  const suspended = isSuspended(old);
  const kept = note.deckId === old.deckId ? []
    : existing.filter((c) => !remove.includes(c.id)).map((c) => ({ ...c, deckId: note.deckId }));
  return commit({
    put: { notes: [note], cards: [...kept, ...add.map((c) => ({ ...c, suspended }))] },
    del: { cards: remove },
  });
}

function deleteNotes(ids) {
  return commit({ del: { notes: ids, cards: ids.flatMap((id) => noteCards(id).map((c) => c.id)) } });
}

function suspendNotes(ids, suspended) {
  return commit({ put: { cards: ids.flatMap((id) => noteCards(id).map((c) => ({ ...c, suspended }))) } });
}

function moveNotes(ids, deckId) {
  return commit({
    put: {
      notes: ids.map((id) => ({ ...S.notes.get(id), deckId })),
      cards: ids.flatMap((id) => noteCards(id).map((c) => ({ ...c, deckId }))),
    },
  });
}

/* ================================================================ Appearance */

const darkQuery = matchMedia('(prefers-color-scheme: dark)');
const SCALES = { s: 0.9, m: 1, l: 1.15, xl: 1.3 };

function applyAppearance() {
  const { theme, fontSize } = S.settings;
  const dark = theme === 'dark' || (theme === 'system' && darkQuery.matches);
  const root = document.documentElement;
  root.lang = lang();
  root.dir = lang() === 'ar' ? 'rtl' : 'ltr';
  root.dataset.theme = dark ? 'dark' : 'light';
  root.style.setProperty('--scale', SCALES[fontSize] || 1);
  document.querySelector('meta[name="theme-color"]').content = dark ? '#0e1615' : '#eef2f1';
  const tabs = [['decks', 'decks'], ['cards', 'cards'], ['add', 'add'], ['stats', 'stats'], ['settings', 'settings']];
  $('tabs').replaceChildren(...tabs.map(([name, key]) => h('a', { href: '#/' + name, 'data-tab': name }, icon(name), t(key))));
  $('tabs').setAttribute('aria-label', 'Kalimat');
  renderUpdateBar();
}

/* ================================================================ Speech */

const speech = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window ? window.speechSynthesis : null;
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isInstalled = () => navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
let utterance = null;

const englishVoices = () => speech.getVoices().filter((v) => /^en\b/i.test(v.lang));

/** iOS can speak English even while it reports an empty voice list. */
const canSpeak = () => Boolean(speech) && (englishVoices().length > 0 || (isIOS && speech.getVoices().length === 0));

function speak(textToSay) {
  const voices = englishVoices();
  const rank = (v) => (/en[-_]US/i.test(v.lang) ? 2 : 0) + (v.localService ? 1 : 0) + (v.default ? 1 : 0);
  speech.cancel();
  utterance = new SpeechSynthesisUtterance(textToSay);
  utterance.lang = 'en-US';
  utterance.rate = 0.9;
  const voice = voices.sort((a, b) => rank(b) - rank(a))[0];
  if (voice) utterance.voice = voice;
  speech.speak(utterance);
}

const englishPart = (s) => (/[A-Za-z]/.test(s) ? s.replace(/[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]+/g, ' ').trim() : '');

function sayButton(s) {
  const english = englishPart(s);
  return english && canSpeak() ? iconButton('say', t('listen'), (event) => { event.stopPropagation(); speak(english); }, { class: 'icon-btn say' }) : null;
}

/* ================================================================ Files */

function download(file) {
  const url = URL.createObjectURL(file);
  const link = h('a', { href: url, download: file.name, hidden: true });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

/** Returns true once the file was handed over. On iOS the share sheet offers "Save to Files". */
async function saveFile(name, mime, content) {
  const file = new File([content], name, { type: mime });
  if (!(isIOS && navigator.canShare && navigator.canShare({ files: [file] }))) {
    download(file);
    return true;
  }
  return Boolean(await openDialog((close) => h('div.stack', null,
    h('h2', null, t('fileReady')),
    h('p', null, t('fileReadyText')),
    h('p.muted.small', { dir: 'ltr' }, name),
    button(t('save'), async () => {
      try {
        await navigator.share({ files: [file] });
        close(true);
      } catch (error) {
        if (error.name === 'AbortError') return;
        download(file);
        close(true);
      }
    }, '.primary'),
    button(t('download'), () => { download(file); close(true); }, '.quiet'),
    button(t('cancel'), () => close(false)))));
}

function fileStamp() {
  const d = new Date();
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
}

async function exportNotes(notes, format, label) {
  const delimiter = format === 'tsv' ? '\t' : ',';
  const ordered = [...notes].sort((a, b) => a.created - b.created);
  const content = db.exportCards(ordered, (n) => S.decks.get(n.deckId).name, isSuspended, delimiter);
  const safeName = label.replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ').trim() || 'deck';
  // The byte order mark makes Excel read Arabic correctly.
  await saveFile(`${safeName}.${format}`, format === 'tsv' ? 'text/tab-separated-values' : 'text/csv', '\uFEFF' + content);
}

async function backupNow() {
  const backup = await db.createBackup(S.settings);
  if (await saveFile(`kalimat-backup-${fileStamp()}.json`, 'application/json', JSON.stringify(backup))) {
    await saveSettings({ lastBackup: Date.now(), backupSnooze: 0 });
    toast(t('backupSaved'));
    route();
  }
}

async function restoreFrom(file) {
  let parsed;
  try {
    parsed = JSON.parse((await file.text()).replace(/^\uFEFF/, ''));
  } catch {
    parsed = null;
  }
  const { ok, errors, data } = db.validateBackup(parsed);
  if (!ok) {
    await openDialog((close) => h('div.stack', null, h('h2', null, t('badBackup')), h('p', null, t('badBackupText')),
      h('p.small', { dir: 'ltr' }, errors.join('\n')), button(t('close'), () => close())));
    return;
  }
  const allReviews = await db.getAll('reviews');
  const line = (label, decks, cards, reviews) => h('div', null, h('b', null, label),
    h('p', null, `${t('decks')}: ${number(decks)} · ${t('cards')}: ${number(cards)} · ${t('reviews')}: ${number(reviews)}`));
  const yes = await openDialog((close) => h('div.stack', null,
    h('h2', null, t('restoreQ')),
    line(t('inBackup') + (data.exportedAt ? ` (${dateLabel(data.exportedAt)})` : ''), data.decks.length, data.cards.length, data.reviews.length),
    line(t('onDevice'), S.decks.size, S.cards.size, allReviews.length),
    h('p', null, t('restoreText')),
    h('div.btn-row', null, button(t('cancel'), () => close(false)), button(t('replace'), () => close(true), '.danger'))));
  if (!yes) return;
  await db.restoreBackup(data, { ...S.settings, ...data.settings, lastBackup: Date.now(), backupSnooze: 0 });
  undoStack.length = 0;
  await loadState();
  announce();
  applyAppearance();
  toast(t('restored'));
  go('decks');
}

const dateLabel = (ts) => new Intl.DateTimeFormat(locale(), { dateStyle: 'medium' }).format(ts);

/* ================================================================ Router */

const VIEWS = {
  decks: viewDecks, review: viewReview, cards: viewCards, add: viewAdd, edit: viewEdit, stats: viewStats, settings: viewSettings,
};
let cleanup = null;
let routeToken = 0;
let lastHash = null;
let moves = 0;

function go(path) {
  const hash = '#/' + path;
  if (location.hash === hash) route();
  else location.hash = hash;
}

/** Goes back inside the app, or home when there is nothing to go back to. */
function goBack() {
  if (moves > 0) history.back();
  else go('decks');
}

async function route() {
  const token = ++routeToken;
  await refreshDay();
  if (token !== routeToken) return;
  if (cleanup) { cleanup(); cleanup = null; }
  let parts;
  try {
    parts = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  } catch {
    parts = [];
  }
  const name = Object.hasOwn(VIEWS, parts[0]) ? parts[0] : 'decks';
  const moved = lastHash !== location.hash;
  lastHash = location.hash;
  document.body.classList.toggle('studying', name === 'review');
  for (const tab of $('tabs').children) {
    if (tab.dataset.tab === name || (name === 'edit' && tab.dataset.tab === 'cards')) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  }
  const content = await VIEWS[name](parts[1]);
  if (token !== routeToken || !content) return;
  const y = window.scrollY;
  $('view').replaceChildren(...[content].flat().filter(Boolean));
  window.scrollTo(0, moved ? (name === 'cards' ? browse.scroll : 0) : y);
}

const head = (title, ...actions) => h('header.head', null, h('h1', null, title), actions);

/* ================================================================ Decks */

function countLine(counts, current) {
  return h('span.counts', null, ['new', 'learning', 'due'].map((key) => h(
    `span.${key}${counts[key] ? '' : '.zero'}${current === key ? '.now' : ''}`, null, h('b', null, number(counts[key])), ' ' + t(key))));
}

const queueCounts = (q) => ({ new: q.fresh.length, learning: q.learning.length, due: q.due.length });

function viewDecks() {
  const decks = sortedDecks();
  return [
    head(t('decks'), iconButton('add', t('newDeck'), () => editDeckName())),
    h('div.stack', null,
      installNotice(),
      backupNotice(),
      decks.length
        ? h('ul.list', null, decks.map((deck) => h('li', null,
          h('button.row', { type: 'button', onclick: () => go('review/' + deck.id) },
            h('span.deck-name', { dir: 'auto' }, deck.name),
            countLine(queueCounts(deckQueue(deck)))),
          iconButton('more', `${t('more')}: ${deck.name}`, () => deckMenu(deck)))))
        : h('div.empty', null, h('p', null, t('noDecks')), button(t('newDeck'), () => editDeckName(), '.primary'))),
  ];
}

function installNotice() {
  if (!isIOS || isInstalled() || S.settings.installHidden) return null;
  return h('section.notice', null, installGuide(), button(t('gotIt'), async () => {
    await saveSettings({ installHidden: true });
    route();
  }));
}

const installGuide = () => [
  h('h2', null, t('installTitle')),
  h('ol', null, text('installSteps').map((step) => h('li', null, step))),
  h('p.small', null, t('installWarn')),
];

function backupNotice() {
  const { lastBackup, firstUse, backupSnooze } = S.settings;
  const now = Date.now();
  if (!S.notes.size || now < backupSnooze || now - (lastBackup || firstUse || now) < 7 * DAY) return null;
  return h('section.notice', null,
    h('h2', null, t('backupDue')),
    h('p', null, t('backupWhy')),
    h('div.btn-row', null,
      button(t('backupNow'), backupNow, '.primary'),
      button(t('later'), async () => { await saveSettings({ backupSnooze: Date.now() + DAY }); route(); }, '.quiet')));
}

async function deckMenu(deck) {
  const choice = await menuBox(deck.name, [
    ['study', t('study'), 'study'],
    ['add', t('addCards'), 'add'],
    ['cards', t('showCards'), 'cards'],
    ['limits', t('limits'), 'limits'],
    ['edit', t('rename'), 'rename'],
    ['export', t('exportCsv'), 'csv'],
    ['export', t('exportTsv'), 'tsv'],
    ['trash', t('deleteDeck'), 'delete', true],
  ]);
  if (choice === 'study') go('review/' + deck.id);
  if (choice === 'add') { draft.deckId = deck.id; go('add'); }
  if (choice === 'cards') { Object.assign(browse, { deckId: deck.id, state: '', query: '', scroll: 0 }); go('cards'); }
  if (choice === 'limits') await editLimits(deck);
  if (choice === 'rename') await editDeckName(deck);
  if (choice === 'csv' || choice === 'tsv') {
    await exportNotes([...S.notes.values()].filter((n) => n.deckId === deck.id), choice, deck.name);
  }
  if (choice === 'delete') await deleteDeck(deck);
}

const newDeckRecord = (name) => ({
  id: db.uid(), name, newLimit: db.DEFAULT_NEW_LIMIT, reviewLimit: db.DEFAULT_REVIEW_LIMIT, created: Date.now(),
});
const sameName = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();

/** Creates a deck, or renames the one given. Resolves with the deck, if any. */
async function editDeckName(deck) {
  const input = h('input', { type: 'text', dir: 'auto', maxlength: 100, value: deck ? deck.name : '', autocomplete: 'off', autofocus: true });
  const saved = await formBox(t(deck ? 'rename' : 'newDeck'), field(t('deckName'), input), t(deck ? 'save' : 'create'), async (close) => {
    const name = input.value.trim();
    if (!name) return t('nameNeeded');
    if ([...S.decks.values()].some((d) => d.id !== deck?.id && sameName(d.name, name))) return t('nameTaken');
    const record = deck ? { ...S.decks.get(deck.id), name } : newDeckRecord(name);
    await commit({ put: { decks: [record] } });
    return close(record);
  });
  if (saved) route();
  return saved;
}

async function editLimits(deck) {
  const make = (value) => h('input', { type: 'text', inputmode: 'numeric', pattern: '[0-9]*', value: String(value), autocomplete: 'off' });
  const newInput = make(deck.newLimit);
  const reviewInput = make(deck.reviewLimit);
  const saved = await formBox(t('limits'), [
    field(t('newPerDay'), newInput), field(t('reviewsPerDay'), reviewInput), h('p.hint', null, t('limitsHint')),
  ], t('save'), async (close) => {
    // Accept Arabic-Indic digits from an Arabic keyboard.
    const [newLimit, reviewLimit] = [newInput, reviewInput].map((el) => {
      const digits = el.value.trim().replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660));
      return /^\d{1,4}$/.test(digits) ? Number(digits) : null;
    });
    if (newLimit === null || reviewLimit === null) return t('badLimit');
    await commit({ put: { decks: [{ ...S.decks.get(deck.id), newLimit, reviewLimit }] } });
    return close(true);
  });
  if (saved) route();
}

async function deleteDeck(deck) {
  const notes = [...S.notes.values()].filter((n) => n.deckId === deck.id).map((n) => n.id);
  const cards = deckCards(deck.id).map((c) => c.id);
  if (!await confirmBox(t('deleteDeckQ', { name: deck.name }), t('deleteDeckText', { n: number(cards.length) }), t('delete'))) return;
  await commit({ del: { decks: [deck.id], notes, cards } });
  if (browse.deckId === deck.id) browse.deckId = '';
  toast(t('deckDeleted'));
  route();
}

/* ================================================================ Study */

const R = { deckId: '', answered: 0, card: null, shown: false, shownAt: 0, startedAt: 0, typed: '', busy: false, returnTo: '' };
const undoStack = [];
let waitTimer = 0;

function viewReview(deckId) {
  if (!S.decks.has(deckId)) { go('decks'); return null; }
  if (R.deckId !== deckId) Object.assign(R, { deckId, answered: 0, returnTo: '' });
  document.addEventListener('keydown', studyKeys);
  cleanup = () => {
    document.removeEventListener('keydown', studyKeys);
    clearInterval(waitTimer);
    if (speech) speech.cancel();
  };
  pickNext(R.returnTo);
  R.returnTo = '';
  return studyScreen();
}

/** Decides what to show. `preferId` brings back a specific card after Undo or editing. */
function pickNext(preferId) {
  const queue = deckQueue(S.decks.get(R.deckId));
  const preferred = S.cards.get(preferId);
  const pick = preferred && !preferred.suspended && preferred.deckId === R.deckId
    ? { card: preferred } : core.nextCard(queue, Date.now(), R.answered);
  Object.assign(R, { queue, card: pick.waitUntil ? null : pick.card || null, waitUntil: pick.waitUntil || 0, shown: false, typed: '', startedAt: Date.now() });
}

function showStudy() {
  $('view').replaceChildren(...studyScreen());
  const input = $('view').querySelector('.type-form input');
  if (input) input.focus({ preventScroll: true });
}

function advance(preferId) {
  pickNext(preferId);
  showStudy();
}

function studyScreen() {
  clearInterval(waitTimer);
  const { card } = R;
  const current = card && { new: 'new', review: 'due' }[card.state];
  const header = h('div.study-head', null,
    iconButton('close', t('close'), () => go('decks')),
    countLine(queueCounts(R.queue), card ? current || 'learning' : ''),
    iconButton('undo', t('undo'), undo, { disabled: !undoStack.some((u) => u.deckId === R.deckId) }),
    iconButton('more', t('more'), studyMenu, { disabled: !card }));
  if (!card) return [header, ...(R.waitUntil ? waitScreen() : doneScreen())];

  const note = S.notes.get(card.noteId);
  const stage = h('div.stage' + (R.shown ? '' : '.can-flip'), {
    onclick: (event) => { if (!R.shown && !event.target.closest('button, input')) flip(); },
  }, h('article.face', { 'aria-live': 'polite' }, R.shown ? answerSide(note, card) : questionSide(note, card)));
  const foot = h('div.study-foot', null, R.shown ? gradeButtons(card) : button(t('showAnswer'), flip, '.primary.wide'));
  return [header, stage, foot];
}

const cardText = (selector, content) => h(selector + '.text', { dir: 'auto' }, content);
const headWord = (s, content = s) => h('div.block', null,
  cardText('div.head-word' + (s.length > 60 ? '.long' : ''), content), sayButton(s));

function questionSide(note, card) {
  if (note.type === 'cloze') {
    // No Listen button here: it would read the hidden word aloud.
    return cardText('div.head-word' + (note.front.length > 60 ? '.long' : ''), core.parseCloze(note.front).map((part) => (
      part.n === card.ord + 1 ? h('span.gap', null, `[${part.hint || '…'}]`) : part.text)));
  }
  const question = headWord(note.type === 'reversed' && card.ord === 1 ? note.back : note.front);
  if (note.type !== 'type') return question;
  const input = h('input', {
    type: 'text', dir: 'auto', value: R.typed, 'aria-label': t('typeAnswer'), placeholder: t('typeAnswer'), enterkeyhint: 'done',
    autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false',
    oninput: () => { R.typed = input.value; },
  });
  return [question, h('form.type-form', {
    onsubmit: (event) => { event.preventDefault(); input.blur(); flip(); },
  }, input, h('button.btn', { type: 'submit' }, t('check')))];
}

function answerSide(note, card) {
  const out = [];
  const divider = () => h('hr.divider');
  if (note.type === 'cloze') {
    out.push(headWord(core.clozePlain(note.front), core.parseCloze(note.front).map((part) => (
      part.n === card.ord + 1 ? h('span.answer-gap', null, part.text) : part.text))));
    if (note.back) out.push(divider(), h('div.reveal.block', null, cardText('div.example', note.back), sayButton(note.back)));
  } else {
    const flipped = note.type === 'reversed' && card.ord === 1;
    const [question, answer] = flipped ? [note.back, note.front] : [note.front, note.back];
    out.push(headWord(question), divider());
    if (note.type === 'type' && R.typed.trim()) out.push(diffView(R.typed, answer), sayButton(answer));
    else out.push(h('div.reveal', null, headWord(answer)));
  }
  if (note.example) out.push(h('div.reveal.block', null, cardText('div.example', note.example), sayButton(note.example)));
  if (note.notes) out.push(cardText('div.note-text.reveal', note.notes));
  return out.filter(Boolean);
}

function diffView(typed, expected) {
  const diff = core.diffAnswer(typed, expected);
  const line = (label, runs, mark) => h('div.diff-line', null, h('span.muted.small', null, label),
    h('div.text', { dir: 'auto' }, runs.map((r) => (r.ok ? r.text : h(`span.${mark}`, null, r.text)))));
  return h('div.diff.reveal', null,
    h('p.verdict' + (diff.correct ? '.right' : '.not'), null, t(diff.correct ? 'correct' : 'notQuite')),
    !diff.correct && line(t('youTyped'), diff.typed, 'wrong'),
    line(t('answer'), diff.expected, 'missing'));
}

function gradeButtons(card) {
  const preview = core.previewAnswers(card, Date.now());
  return h('div.grades', null, core.GRADES.map((grade) => h('button.grade.' + grade, {
    type: 'button', onclick: safely(() => answerCard(grade)),
  }, h('b', null, t(grade)), h('span', null, intervalLabel(preview[grade])))));
}

function flip() {
  if (!R.card || R.shown) return;
  R.shown = true;
  R.shownAt = Date.now();
  $('view').replaceChildren(...studyScreen());
}

async function answerCard(grade) {
  // The short pause stops a double tap on "Show answer" from also grading the card.
  if (R.busy || !R.shown || Date.now() - R.shownAt < 250) return;
  R.busy = true;
  try {
    await refreshDay();
    const card = S.cards.get(R.card.id);
    if (card) {
      const now = Date.now();
      const next = core.answer(card, grade, now);
      const log = {
        id: db.uid(), cardId: card.id, noteId: card.noteId, deckId: card.deckId, ts: now, day: dayNumber(now),
        grade, state: card.state, ivl: next.ivl, ease: next.ease, ms: Math.max(0, Math.min(MINUTE, now - R.startedAt)),
      };
      await commit({ put: { cards: [next], reviews: [log] } });
      undoStack.push({ deckId: card.deckId, cardId: card.id, logId: log.id, before: core.pickSchedule(card) });
      if (undoStack.length > 100) undoStack.shift();
      R.answered++;
    }
    advance();
  } finally {
    R.busy = false;
  }
}

async function undo() {
  if (R.busy) return;
  const at = undoStack.map((u) => u.deckId).lastIndexOf(R.deckId);
  if (at < 0) return;
  R.busy = true;
  try {
    const step = undoStack[at];
    const card = S.cards.get(step.cardId);
    await commit({ put: { cards: card ? [{ ...card, ...step.before }] : [] }, del: { reviews: [step.logId] } });
    undoStack.splice(at, 1);
    R.answered = Math.max(0, R.answered - 1);
    advance(step.cardId);
    toast(t('undone'));
  } finally {
    R.busy = false;
  }
}

async function studyMenu() {
  const { card } = R;
  const choice = await menuBox(t('more'), [
    ['edit', t('editCard'), 'edit'], ['pause', t('suspendCard'), 'suspend'], ['trash', t('delete'), 'delete', true],
  ]);
  if (choice === 'edit') { R.returnTo = card.id; go('edit/' + card.noteId); }
  if (choice === 'suspend') {
    await suspendNotes([card.noteId], true);
    toast(t('cardSuspended'));
    advance();
  }
  if (choice === 'delete' && await confirmDelete([card.noteId])) advance();
}

function studyKeys(event) {
  if (event.repeat || event.metaKey || event.ctrlKey || event.altKey || document.querySelector('dialog[open]')) return;
  if (event.target.closest('input, textarea, select')) return;
  const onButton = event.target.closest('button');
  if ((event.key === ' ' || event.key === 'Enter') && !onButton) {
    event.preventDefault();
    if (R.shown) safely(() => answerCard('good'))(); else flip();
  } else if (R.shown && /^[1-4]$/.test(event.key)) {
    safely(() => answerCard(core.GRADES[event.key - 1]))();
  } else if (event.key.toLowerCase() === 'u') {
    safely(undo)();
  }
}

function waitScreen() {
  const timer = h('p.timer', { role: 'timer', dir: 'ltr' });
  const tick = () => {
    const left = Math.ceil((R.waitUntil - Date.now()) / 1000);
    if (left <= 0) { advance(); return; }
    timer.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  };
  waitTimer = setInterval(tick, 500);
  timer.textContent = '…';
  queueMicrotask(tick);
  return [
    h('div.stage', null, h('div.face', null, h('h2', null, t('waitTitle')), timer, h('p.muted', null, t('waitText')))),
    h('div.study-foot', null, button(t('studyNow'), () => advance(R.queue.learning[0].id), '.primary.wide')),
  ];
}

function doneScreen() {
  const deck = S.decks.get(R.deckId);
  const { newHeld, dueHeld } = R.queue;
  const empty = !deckCards(deck.id).length;
  return [
    h('div.stage', null, h('div.face', null,
      h('h1', null, empty ? h('span', { dir: 'auto' }, deck.name) : t('doneTitle')),
      h('p.muted', null, t(empty ? 'emptyDeck' : 'doneText')),
      (newHeld || dueHeld) ? [h('p', null, t('held', { new: number(newHeld), due: number(dueHeld) })), button(t('changeLimits'), () => editLimits(deck), '.quiet')] : null)),
    h('div.study-foot', null, empty
      ? button(t('addCards'), () => { draft.deckId = deck.id; go('add'); }, '.primary.wide')
      : button(t('decks'), () => go('decks'), '.primary.wide')),
  ];
}

/* ================================================================ Add and edit */

const TYPE_NAMES = { basic: 'basic', reversed: 'reversed', cloze: 'cloze', type: 'typed' };
const typeOptions = () => core.NOTE_TYPES.map((type) => [type, t(TYPE_NAMES[type])]);
const emptyDraft = () => ({ front: '', back: '', example: '', notes: '', tags: '' });
// Kept while the app is open, so changing tabs does not lose what was typed.
const draft = { deckId: '', type: 'basic', ...emptyDraft() };
const bulk = { text: '', withDuplicates: false };

function deckSelect(value, onchange, extra = []) {
  const select = h('select', { onchange: () => onchange(select.value) },
    extra.map(([id, name]) => h('option', { value: id }, name)),
    sortedDecks().map((d) => h('option', { value: d.id }, d.name)));
  select.value = value;
  return select;
}

function viewAdd(mode = 'one') {
  if (!S.decks.size) {
    return [head(t('add')), h('div.empty', null, h('p', null, t('noDecks')), button(t('newDeck'), () => editDeckName(), '.primary'))];
  }
  if (!S.decks.has(draft.deckId)) draft.deckId = sortedDecks()[0].id;
  const body = { bulk: bulkForm, file: fileForm }[mode] || addForm;
  return [
    head(t('addCards')),
    h('div.stack', null,
      segments(t('add'), [['one', t('one')], ['bulk', t('bulk')], ['file', t('file')]], body === addForm ? 'one' : mode, (m) => {
        history.replaceState(null, '', '#/add/' + m);
        route();
      }),
      body()),
  ];
}

/** The fields shared by Add and Edit. `values` is updated while typing. */
function noteFields(values, ownId) {
  const area = (name, rows) => h('textarea', {
    dir: 'auto', rows, value: values[name], oninput: (event) => { values[name] = event.target.value; if (name === 'front') warn(); },
  });
  const warning = h('p.warn', { hidden: true });
  const warn = () => {
    const key = core.duplicateKey(values.front);
    const twin = key && [...S.notes.values()].find((n) => n.id !== ownId && core.duplicateKey(n.front) === key);
    warning.hidden = !twin;
    if (twin) warning.textContent = t('existsIn', { deck: S.decks.get(twin.deckId).name });
  };
  const front = area('front', 2);
  const hideButton = button(t('hideSelection'), () => {
    const { selectionStart: a, selectionEnd: b, value } = front;
    const n = Math.max(0, ...core.clozeNumbers(value)) + 1;
    const open = `{{c${n}::`;
    front.value = value.slice(0, a) + open + value.slice(a, b) + '}}' + value.slice(b);
    values.front = front.value;
    front.focus();
    const caret = a === b ? a + open.length : b + open.length + 2;
    front.setSelectionRange(caret, caret);
    warn();
  });
  // Keeps the selection when the button is pressed.
  hideButton.addEventListener('pointerdown', (event) => event.preventDefault());
  hideButton.addEventListener('mousedown', (event) => event.preventDefault());
  const frontLabel = h('span');
  const backLabel = h('span');
  const hint = h('p.hint');
  const showType = () => {
    const cloze = values.type === 'cloze';
    hint.textContent = t('hint_' + values.type);
    frontLabel.textContent = t(cloze ? 'sentence' : 'front');
    backLabel.textContent = t(cloze ? 'translation' : 'backSide');
    hideButton.hidden = !cloze;
  };
  showType();
  warn();
  return {
    front,
    warn,
    el: h('div.stack', null,
      field(t('deck'), deckSelect(values.deckId, (id) => { values.deckId = id; })),
      h('div.field', null, h('span', null, t('type')),
        segments(t('type'), typeOptions(), values.type, (type) => { values.type = type; showType(); }), hint),
      h('div.field', null, h('label.field', null, frontLabel, front), hideButton, warning),
      h('label.field', null, backLabel, area('back', 2)),
      field(t('example'), area('example', 2)),
      field(t('notes'), area('notes', 2)),
      field(t('tags'), h('input', { type: 'text', dir: 'auto', autocapitalize: 'off', value: values.tags, oninput: (e) => { values.tags = e.target.value; } }))),
  };
}

function noteFromValues(values) {
  return {
    deckId: values.deckId,
    type: values.type,
    front: values.front.trim(),
    back: values.back.trim(),
    example: values.example.trim(),
    notes: values.notes.trim(),
    tags: [...new Set(values.tags.split(/[,،;]/).map((s) => s.trim()).filter(Boolean))],
  };
}

function noteForm(values, ownId, label, save) {
  const fields = noteFields(values, ownId);
  const problem = h('p.error', { role: 'alert', hidden: true });
  let busy = false;
  return h('form.stack', {
    novalidate: true,
    onsubmit: safely(async (event) => {
      event.preventDefault();
      if (busy) return;
      const note = noteFromValues(values);
      const code = core.noteProblem(note);
      problem.hidden = !code;
      problem.textContent = code ? t('need_' + code) : '';
      if (code) return;
      busy = true;
      try { await save(note, fields); } finally { busy = false; }
    }),
  }, fields.el, problem, h('button.btn.primary.wide', { type: 'submit' }, label));
}

const addForm = () => noteForm(draft, '', t('addCard'), async (note) => {
  const { notes, cards } = buildNotes([note], () => note.deckId);
  await commit({ put: { notes, cards } });
  Object.assign(draft, emptyDraft(), { tags: draft.tags });
  toast(t('cardAdded'));
  await route();
  window.scrollTo(0, 0);
  const front = $('view').querySelector('textarea');
  if (front) front.focus();
});

function viewEdit(noteId) {
  const note = S.notes.get(noteId);
  if (!note) { go('cards'); return null; }
  const values = { ...note, tags: note.tags.join(', ') };
  const suspended = isSuspended(note);
  return [
    h('header.head', null, iconButton('back', t('back'), goBack), h('h1', null, t('editCard'))),
    h('div.stack', null,
      noteForm(values, note.id, t('save'), async (changed) => {
        await updateNote(S.notes.get(noteId), changed);
        toast(t('saved'));
        goBack();
      }),
      h('div.btn-row', null,
        button(t(suspended ? 'resume' : 'suspend'), async () => {
          await suspendNotes([noteId], !suspended);
          toast(t('saved'));
          goBack();
        }),
        button(t('delete'), async () => { if (await confirmDelete([noteId])) goBack(); }, '.danger'))),
  ];
}

async function confirmDelete(ids) {
  const n = ids.reduce((sum, id) => sum + noteCards(id).length, 0);
  if (!await confirmBox(t(ids.length === 1 ? 'deleteCardQ' : 'deleteCardsQ'), t('deleteCardsText', { n: number(n) }), t('delete'))) return false;
  await deleteNotes(ids);
  toast(t('deleted'));
  return true;
}

/* ---------- Many cards at once ---------- */

/** Marks every item as ok, duplicate or unusable. */
function classify(items) {
  const existing = new Map();
  for (const note of S.notes.values()) existing.set(core.duplicateKey(note.front), note);
  const seen = new Set();
  return items.map((item) => {
    const problem = core.noteProblem(item);
    if (problem) return { item, status: 'bad', message: t('need_' + problem) };
    const key = core.duplicateKey(item.front);
    const twin = existing.get(key);
    if (twin) return { item, status: 'dup', message: t('dupIn', { deck: S.decks.get(twin.deckId).name }) };
    if (seen.has(key)) return { item, status: 'dup', message: t('dupHere') };
    seen.add(key);
    return { item, status: 'ok', message: '' };
  });
}

/** Preview list with an Add button. `deckIdOf` may be async and create missing decks. */
function importPreview(items, add) {
  const checked = classify(items);
  const count = (status) => checked.filter((c) => c.status === status).length;
  const chosen = () => checked.filter((c) => c.status === 'ok' || (c.status === 'dup' && bulk.withDuplicates)).map((c) => c.item);
  let busy = false;
  const addButton = button('', async () => {
    if (busy) return;
    busy = true;
    try { await add(chosen()); } finally { busy = false; }
  }, '.primary.wide');
  const refresh = () => {
    const n = chosen().length;
    addButton.textContent = t('addN', { n: number(n) });
    addButton.disabled = n === 0;
  };
  refresh();
  const limit = 200;
  return h('div.stack', null,
    h('p', { role: 'status' }, t('previewCounts', { ok: number(count('ok')), dup: number(count('dup')), bad: number(count('bad')) })),
    h('ul.list.preview', { tabindex: 0 }, checked.slice(0, limit).map(({ item, status, message }) => h('li', null, h('div.row', null,
      h('span.front.clip', { dir: 'auto' }, item.front || '—'),
      item.back && h('span.clip', { dir: 'auto' }, item.back),
      item.example && h('span.clip.muted.small', { dir: 'auto' }, item.example),
      h('span.meta', null, t(TYPE_NAMES[item.type]), message && [' · ', h(`span.tag-${status}`, null, message)])))),
    checked.length > limit && h('li', null, h('div.row.muted', null, t('moreRows', { n: number(checked.length - limit) })))),
    count('dup') > 0 && h('label.check', null, h('input', {
      type: 'checkbox', checked: bulk.withDuplicates, onchange: (event) => { bulk.withDuplicates = event.target.checked; refresh(); },
    }), t('addDuplicates')),
    addButton);
}

function bulkForm() {
  const holder = h('div');
  let timer = 0;
  const type = draft.type === 'cloze' ? 'basic' : draft.type;
  let chosenType = type;
  const show = () => {
    const items = db.parseBulk(bulk.text, chosenType);
    holder.replaceChildren(...(items.length ? [importPreview(items, async (list) => {
      await commit({ put: buildNotes(list, () => draft.deckId) });
      bulk.text = '';
      toast(t('addedN', { n: number(list.length) }));
      route();
    })] : []));
  };
  const area = h('textarea', {
    dir: 'auto', rows: 7, value: bulk.text, placeholder: 'improve | يحسّن | I want to improve my writing.\nborrow | يستعير | Can I borrow your pen?',
    oninput: () => { bulk.text = area.value; clearTimeout(timer); timer = setTimeout(show, 200); },
  });
  show();
  return h('div.stack', null,
    field(t('deck'), deckSelect(draft.deckId, (id) => { draft.deckId = id; })),
    h('div.field', null, h('span', null, t('type')),
      segments(t('type'), typeOptions().filter(([v]) => v !== 'cloze'), type, (v) => { chosenType = v; show(); })),
    field(t('bulkLabel'), area),
    holder);
}

function fileForm() {
  const holder = h('div.stack');
  return h('div.stack', null,
    field(t('deck'), deckSelect(draft.deckId, (id) => { draft.deckId = id; })),
    h('p.hint', null, t('fileHint')),
    fileButton(t('chooseFile'), async (file) => {
      const { text: content, guessed } = db.decodeText(await file.arrayBuffer());
      const { items, unclosed, hasDecks } = db.parseCardFile(content, file.name);
      if (!items.length) { holder.replaceChildren(h('p.error', { role: 'alert' }, t('emptyFile'))); return; }
      let useDecks = hasDecks;
      holder.replaceChildren(...[
        h('p', { dir: 'auto' }, h('b', null, file.name)),
        guessed && h('p.warn', null, t('guessed')),
        unclosed && h('p.warn', null, t('unclosed')),
        hasDecks && h('label.check', null, h('input', {
          type: 'checkbox', checked: true, onchange: (event) => { useDecks = event.target.checked; },
        }), t('useDeckColumn')),
        importPreview(items, async (list) => {
          const newDecks = [];
          const idOf = new Map();
          for (const item of list) {
            if (!useDecks || !item.deck || idOf.has(item.deck)) continue;
            let deck = [...S.decks.values(), ...newDecks].find((d) => sameName(d.name, item.deck));
            if (!deck) { deck = newDeckRecord(item.deck.slice(0, 100)); newDecks.push(deck); }
            idOf.set(item.deck, deck.id);
          }
          const { notes, cards } = buildNotes(list, (item) => (useDecks && idOf.get(item.deck)) || draft.deckId);
          await commit({ put: { decks: newDecks, notes, cards } });
          toast(t('addedN', { n: number(list.length) }));
          go('decks');
        }),
      ].filter(Boolean));
    }, '.primary'),
    holder);
}

/* ================================================================ Cards list */

const PAGE = 100;
const browse = { query: '', deckId: '', state: '', scroll: 0, limit: PAGE, selecting: false, selected: new Set() };

/** Search ignores letter case, Arabic diacritics and hamza forms. */
const searchKey = (s) => s.normalize('NFC').toLowerCase()
  .replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');

function noteState(note) {
  const cards = noteCards(note.id);
  if (isSuspended(note)) return 'suspended';
  const active = cards.filter((c) => !c.suspended);
  if (active.some((c) => c.state === 'learning' || c.state === 'relearning')) return 'learning';
  if (active.some((c) => c.state === 'review' && c.due <= S.day)) return 'due';
  if (active.some((c) => c.state === 'review')) return 'inReview';
  return 'new';
}

function findNotes() {
  const words = searchKey(browse.query).split(/\s+/).filter(Boolean);
  return [...S.notes.values()].filter((note) => {
    if (browse.deckId && note.deckId !== browse.deckId) return false;
    if (browse.state && noteState(note) !== browse.state) return false;
    if (!words.length) return true;
    const hay = searchKey([core.clozePlain(note.front), note.back, note.example, note.notes, note.tags.join(' ')].join(' '));
    return words.every((w) => hay.includes(w));
  }).sort(byNewest);
}

function viewCards() {
  if (browse.deckId && !S.decks.has(browse.deckId)) browse.deckId = '';
  const list = h('div.stack');
  const refilter = () => { browse.limit = PAGE; browse.selected.clear(); renderList(); };
  const renderList = () => list.replaceChildren(...cardList(renderList));
  const search = h('input', {
    type: 'search', dir: 'auto', value: browse.query, placeholder: t('search'), 'aria-label': t('search'), autocapitalize: 'off', autocomplete: 'off', enterkeyhint: 'search',
    oninput: () => { browse.query = search.value; refilter(); },
  });
  const states = h('select', { 'aria-label': t('allStates'), onchange: () => { browse.state = states.value; refilter(); } },
    [['', 'allStates'], ['new', 'new'], ['learning', 'learning'], ['due', 'due'], ['inReview', 'inReview'], ['suspended', 'suspended']]
      .map(([value, key]) => h('option', { value }, t(key))));
  states.value = browse.state;
  const decks = deckSelect(browse.deckId, (id) => { browse.deckId = id; refilter(); }, [['', t('allDecks')]]);
  decks.setAttribute('aria-label', t('deck'));
  renderList();
  const remember = () => { browse.scroll = window.scrollY; };
  window.addEventListener('scroll', remember, { passive: true });
  cleanup = () => {
    window.removeEventListener('scroll', remember);
    browse.selecting = false;
    browse.selected.clear();
  };
  return [
    head(t('cards'), S.notes.size > 0 && button(t(browse.selecting ? 'cancel' : 'select'), (event) => {
      browse.selecting = !browse.selecting;
      browse.selected.clear();
      event.target.textContent = t(browse.selecting ? 'cancel' : 'select');
      renderList();
    }, '.quiet')),
    h('div.stack', null, search, h('div.btn-row', null, h('div.half', null, decks), h('div.half', null, states)), list),
  ];
}

function cardList(rerender) {
  const found = findNotes();
  if (!found.length) {
    return [h('div.empty', null, h('p.muted', null, t(S.notes.size ? 'noMatches' : 'noCards')),
      !S.notes.size && button(t('addCards'), () => go('add'), '.primary'))];
  }
  const summary = (note) => [
    h('span.front.clip', { dir: 'auto' }, core.clozePlain(note.front)),
    note.back && h('span.clip', { dir: 'auto' }, note.back),
    h('span.meta', null, h('bdi', null, S.decks.get(note.deckId).name), ' · ', t(noteState(note)),
      note.tags.length > 0 && [' · ', h('bdi', null, note.tags.join(', '))]),
  ];
  const bar = h('div.select-bar');
  const drawBar = () => {
    const ids = [...browse.selected];
    const act = (fn) => async () => { if (await fn()) { browse.selected.clear(); rerender(); } };
    const none = ids.length === 0;
    const allPaused = !none && ids.every((id) => isSuspended(S.notes.get(id)));
    const actions = [
      button(t('move'), act(() => moveDialog(ids))),
      button(t(allPaused ? 'resume' : 'suspend'), act(async () => { await suspendNotes(ids, !allPaused); toast(t('saved')); return true; })),
      button(t('delete'), act(() => confirmDelete(ids)), '.danger'),
    ];
    actions.forEach((b) => { b.disabled = none; });
    bar.replaceChildren(
      h('div.pair', null, h('span', null, t('selectedN', { n: number(ids.length) })), h('span', null)),
      h('div.btn-row', null, button(t('selectAll'), () => { found.forEach((n) => browse.selected.add(n.id)); rerender(); }), actions));
  };
  if (browse.selecting) drawBar();
  return [
    h('p.muted.small', { role: 'status' }, t('nCards', { n: found.length })),
    h('ul.list', null, found.slice(0, browse.limit).map((note) => h('li', null, browse.selecting
      ? h('label.row', null, h('input', {
        type: 'checkbox', checked: browse.selected.has(note.id),
        onchange: (event) => { browse.selected[event.target.checked ? 'add' : 'delete'](note.id); drawBar(); },
      }), h('span', null, summary(note)))
      : h('button.row', { type: 'button', onclick: () => go('edit/' + note.id) }, summary(note))))),
    found.length > browse.limit && button(t('showMore'), () => { browse.limit += PAGE; rerender(); }),
    browse.selecting && bar,
  ].filter(Boolean);
}

async function moveDialog(ids) {
  let target = sortedDecks()[0].id;
  const ok = await formBox(t('moveTo'), field(t('deck'), deckSelect(target, (id) => { target = id; })), t('move'), async (close) => {
    await moveNotes(ids, target);
    close(true);
  });
  if (ok) toast(t('moved'));
  return ok;
}

/* ================================================================ Stats */

async function viewStats() {
  const [logs, days] = await Promise.all([db.reviewsSince(S.day - 29), db.reviewDays()]);
  const kept = core.retention(logs);
  const tile = (value, label) => h('div.tile', null, h('b.num', null, value), h('span', null, label));
  const long = { weekday: 'short', day: 'numeric', month: 'short' };
  const next = core.forecast(S.cards.values(), S.day, 7);
  const past = core.activity(logs, S.day, 30);
  const short = (day) => dayLabel(day, { day: 'numeric', month: 'short' });
  return [
    head(t('stats')),
    h('div.stack', null,
      h('div.tiles', null,
        tile(number(S.today.length), t('reviewsToday')),
        tile(number(core.streak(days, S.day)), t('streak')),
        tile(kept === null ? '—' : new Intl.NumberFormat(locale(), { style: 'percent' }).format(kept), t('retention'))),
      chart(t('last30'), past, 'nReviews', t('reviews'), long, [short(past[0].day), short(past[15].day), t('today')], false),
      chart(t('next7'), next, 'nCards', t('cards'), long,
        next.map((d, i) => (i === 0 ? t('today') : dayLabel(d.day, { weekday: 'short' }))), true)),
  ];
}

/** One-series bar chart. Touch or drag to read a day; the same numbers are in the table. */
function chart(title, data, unit, column, dateOptions, axis, eachDay) {
  const max = Math.max(...data.map((d) => d.value));
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const name = (day) => dayLabel(day, dateOptions);
  const readout = h('span', null, t(unit, { n: total }));
  const bars = data.map((d) => {
    const fill = h('i');
    fill.style.height = d.value ? `max(3px, ${(d.value / max) * 86}%)` : '0';
    return h('div.bar', null, fill);
  });
  const plot = h('div.plot', { role: 'img', 'aria-label': `${title}: ${t(unit, { n: total })}` },
    max > 0 && h('span.plot-max.num', null, number(max)), bars);
  const pick = (event) => {
    const box = plot.getBoundingClientRect();
    let at = (event.clientX - box.left) / box.width;
    if (document.documentElement.dir === 'rtl') at = 1 - at;
    const i = Math.min(data.length - 1, Math.max(0, Math.floor(at * data.length)));
    plot.classList.add('picking');
    bars.forEach((bar, n) => bar.classList.toggle('on', n === i));
    readout.textContent = `${name(data[i].day)}: ${t(unit, { n: data[i].value })}`;
  };
  const clear = () => {
    plot.classList.remove('picking');
    readout.textContent = t(unit, { n: total });
  };
  plot.addEventListener('pointerdown', pick);
  plot.addEventListener('pointermove', pick);
  plot.addEventListener('pointerleave', (event) => { if (event.pointerType === 'mouse') clear(); });
  return h('section.panel', null,
    h('div.chart-head', null, h('h2', null, title), readout),
    plot,
    h('div.axis' + (eachDay ? '.each' : ''), { 'aria-hidden': 'true' }, axis.map((label) => h('span', null, label))),
    h('details', null, h('summary', null, t('asTable')), h('table', null,
      h('thead', null, h('tr', null, h('th', { scope: 'col' }, t('date')), h('th', { scope: 'col' }, column))),
      h('tbody', null, data.map((d) => h('tr', null, h('td', null, name(d.day)), h('td', null, number(d.value))))))));
}

/* ================================================================ Settings */

async function viewSettings() {
  const s = S.settings;
  const set = async (patch) => { await saveSettings(patch); applyAppearance(); await route(); };
  const persisted = navigator.storage && navigator.storage.persisted ? await navigator.storage.persisted() : false;
  const version = await cachedVersion();
  const allNotes = () => [...S.notes.values()];
  const pair = (label, value) => h('div.pair', null, h('span', null, label), h('span', null, value));
  return [
    head(t('settings')),
    h('div.stack', null,
      h('section.panel', null,
        h('div.field', null, h('span', null, t('language')), segments(t('language'), [['ar', 'العربية'], ['en', 'English']], s.lang, (v) => set({ lang: v }))),
        h('div.field', null, h('span', null, t('theme')), segments(t('theme'), ['system', 'light', 'dark'].map((v) => [v, t(v)]), s.theme, (v) => set({ theme: v }))),
        h('div.field', null, h('span', null, t('fontSize')), segments(t('fontSize'), ['s', 'm', 'l', 'xl'].map((v) => [v, t('size_' + v)]), s.fontSize, (v) => set({ fontSize: v })))),
      h('section.panel', null,
        h('h2', null, t('backup')),
        h('p.hint', null, t('backupWhy')),
        pair(t('lastBackup'), s.lastBackup ? dateLabel(s.lastBackup) : t('never')),
        h('div.btn-row', null, button(t('backupNow'), backupNow, '.primary'), fileButton(t('restore'), restoreFrom))),
      h('section.panel', null,
        h('h2', null, t('exportAll')),
        h('p.hint', null, t('exportHint')),
        h('div.btn-row', null,
          button(t('exportCsv'), () => exportNotes(allNotes(), 'csv', 'kalimat-cards')),
          button(t('exportTsv'), () => exportNotes(allNotes(), 'tsv', 'kalimat-cards')))),
      h('section.panel', null,
        h('h2', null, t('app')),
        pair(t('offline'), t(version ? 'ready' : 'notReady')),
        pair(t('storage'), t(persisted ? 'on' : 'off')),
        version && pair(t('version'), version),
        button(t('checkUpdates'), checkForUpdate)),
      isIOS && !isInstalled() && h('section.panel', null, installGuide())),
  ];
}

/* ================================================================ Service worker */

const sw = { registration: null, updateReady: false, applying: false };

function renderUpdateBar() {
  const bar = $('update');
  bar.hidden = !sw.updateReady;
  bar.replaceChildren(h('span', null, t('updateReady')), button(t('updateNow'), applyUpdate, '.primary'));
}

function applyUpdate() {
  sw.applying = true;
  const waiting = sw.registration && sw.registration.waiting;
  if (waiting) waiting.postMessage('activate-update');
  else location.reload();
}

/** Version of the offline copy, or '' when the app is not ready to work offline. */
function cachedVersion() {
  const worker = navigator.serviceWorker && navigator.serviceWorker.controller;
  if (!worker) return '';
  return new Promise((resolve) => {
    const { port1, port2 } = new MessageChannel();
    port1.onmessage = (event) => resolve(event.data);
    setTimeout(() => resolve(''), 1500);
    worker.postMessage('version', [port2]);
  });
}

async function checkForUpdate() {
  if (!sw.registration) { toast(t('updateFailed')); return; }
  try {
    await sw.registration.update();
  } catch {
    toast(t('updateFailed'));
    return;
  }
  if (!sw.registration.installing && !sw.registration.waiting) toast(t('upToDate'));
}

async function startServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  const container = navigator.serviceWorker;
  let hadController = Boolean(container.controller);
  const announceUpdate = () => { sw.updateReady = true; renderUpdateBar(); };
  container.addEventListener('controllerchange', () => {
    if (sw.applying) location.reload();
    else if (hadController) announceUpdate();
    else toast(t('offlineReady'));
    hadController = true;
  });
  // With no active worker yet this is the first install, not an update.
  const watch = (worker) => {
    if (!worker || !sw.registration.active) return;
    worker.addEventListener('statechange', () => {
      if (worker.state === 'installed' && container.controller) announceUpdate();
    });
  };
  try {
    const registration = await container.register('./sw.js', { updateViaCache: 'none' });
    sw.registration = registration;
    if (registration.waiting && container.controller) announceUpdate();
    watch(registration.installing);
    registration.addEventListener('updatefound', () => watch(registration.installing));
  } catch (error) {
    console.error(error);
  }
}

/* ================================================================ Start */

const SAMPLE = {
  name: 'Sample: Everyday English',
  notes: [
    ['basic', 'improve', 'يحسّن', 'I want to improve my writing.', 'verb · improve, improved, improved'],
    ['basic', 'borrow', 'يستعير', 'Can I borrow your pen?', 'borrow = يأخذ مؤقتًا · lend = يُعير'],
    ['reversed', 'although', 'على الرغم من أن', 'Although it was late, we kept working.', ''],
    ['reversed', 'appointment', 'موعد', 'I have an appointment with the dentist at three.', ''],
    ['cloze', 'She is {{c1::looking forward to}} the trip.', 'هي تتطلع إلى الرحلة.', '', 'look forward to + noun / -ing'],
    ['cloze', 'If it {{c1::rains::rain}}, we {{c2::will stay::stay}} home.', 'إذا أمطرت فسنبقى في البيت.', '', 'First conditional'],
    ['type', 'ضروري', 'necessary', 'It is necessary to book early.', 'one c, two s'],
    ['type', 'يعتقد', 'believe', 'I believe you are right.', ''],
    ['basic', 'run out of', 'ينفد منه', 'We have run out of milk.', 'phrasal verb'],
    ['basic', 'How long does it take?', 'كم يستغرق ذلك من الوقت؟', 'How long does it take to get to the airport?', ''],
  ],
};

async function firstRun() {
  const settings = { ...DEFAULTS, firstUse: Date.now() };
  const deck = newDeckRecord(SAMPLE.name);
  const items = SAMPLE.notes.map(([type, front, back, example, notes]) => ({ type, front, back, example, notes, tags: ['sample'] }));
  await commit({ put: { decks: [deck], ...buildNotes(items, () => deck.id), meta: [{ key: 'settings', value: settings }] } });
  S.settings = settings;
}

let lastUpdateCheck = Date.now();

async function onReturn() {
  if (document.visibilityState !== 'visible') return;
  // An installed app can stay open for days, so updates are looked for when it comes back.
  if (sw.registration && Date.now() - lastUpdateCheck > 60 * MINUTE) {
    lastUpdateCheck = Date.now();
    sw.registration.update().catch(() => {});
  }
  const view = location.hash.replace(/^#\/?/, '').split('/')[0] || 'decks';
  const newDay = dayNumber(Date.now()) !== S.day;
  if (view === 'decks' || (newDay && view === 'stats')) await route();
  if (view === 'review' && !R.card && !document.querySelector('dialog[open]')) await route();
}

async function start() {
  try {
    if (!await loadState()) await firstRun();
  } catch (error) {
    console.error(error);
    applyAppearance();
    $('view').replaceChildren(h('div.empty', null, h('h1', null, 'Kalimat'), h('p', null, t('openFailed'))));
    return;
  }
  applyAppearance();
  darkQuery.addEventListener('change', applyAppearance);
  window.addEventListener('hashchange', () => { moves++; closeDialogs(); safely(route)(); });
  document.addEventListener('visibilitychange', safely(onReturn));
  if (channel) {
    let timer = 0;
    channel.onmessage = () => {
      clearTimeout(timer);
      timer = setTimeout(safely(async () => {
        await loadState();
        undoStack.length = 0;
        const view = location.hash.replace(/^#\/?/, '').split('/')[0] || 'decks';
        if (['decks', 'stats'].includes(view)) await route();
      }), 200);
    };
  }
  await safely(route)();
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  if (speech) {
    // Voices load in the background. Redraw the open card once they arrive so Listen appears.
    let could = canSpeak();
    speech.addEventListener?.('voiceschanged', () => {
      if (!could && canSpeak() && document.body.classList.contains('studying') && R.card) showStudy();
      could = canSpeak();
    });
  }
  await startServiceWorker();
}

start();
