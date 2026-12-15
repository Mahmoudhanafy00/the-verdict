// Language (EN / AR) + theme (light / paper / night). Both choices live in localStorage.
// <html lang dir data-theme> is set by a tiny inline script in <head> so there is no flash.
const LANG = document.documentElement.lang === 'ar' ? 'ar' : 'en';

const EN = {
  'skip': 'Skip to content',
  'nav.home': 'Home', 'nav.explore': 'Explore', 'nav.file': 'File a case', 'nav.numbers': 'Numbers',
  'footer': '<strong>The Verdict</strong> &mdash; a Data Engineering course project. Votes are anonymous and tied to your browser: a basic limit, not identity verification.',
  'theme.label': 'Theme', 'theme.light': 'Modern', 'theme.paper': 'Court paper', 'theme.night': 'Night', 'lang.btn': 'العربية',
  'hero.chip': 'No accounts. One vote each.',
  'hero.h1': 'Is it <span class="over">overrated</span> or <span class="under">underrated</span>?',
  'hero.intro': 'Everything gets argued about. Here it gets weighed. Pick a case, cast one vote, and watch the scale tip toward the public verdict.',
  'hero.open': 'Open the docket', 'hero.file': 'File a case',
  'loading': 'Loading…',
  'home.loadingCase': 'Loading the case of the day…', 'home.recent': 'Recent filings', 'home.popular': 'Most heard',
  'home.browse': 'Browse the full docket →',
  'home.empty': 'The docket is empty. <a href="/submit">File the first case</a>.',
  'home.nothing': 'Nothing here yet.', 'home.beFirst': 'No votes yet. Be the first.',
  'case.tab': 'Case of the day · No. {no}', 'case.cta': 'Cast your verdict →', 'no': 'No.&nbsp;{no}',
  'explore.title': 'The docket', 'explore.sub': 'Every case on file. Filter by category, search, or sort by who has been heard most.',
  'explore.search': 'Search', 'explore.searchPh': 'Search topics', 'explore.sort': 'Sort by', 'sort.newest': 'Newest', 'sort.popular': 'Most heard',
  'explore.all': 'All', 'explore.none': 'No topics match. Try another category or search.',
  'submit.title': 'File a case', 'submit.sub': 'Something people love to argue about? Put it on the scale.',
  'f.title': 'Title', 'f.category': 'Category', 'f.choose': 'Choose a category', 'f.desc': 'Description', 'f.optional': '(optional)',
  'f.btn': 'File case →', 'f.filing': 'Filing…',
  'err.title': 'Title must be 3 to 150 characters.', 'err.cat': 'Please choose a category.', 'err.desc': 'Keep the description under 1000 characters.',
  'err.cats': 'Could not load categories: {msg}',
  'stats.title': 'The numbers', 'stats.sub': 'Calculated live from the database, every time you open this page.', 'stats.loading': 'Loading statistics…',
  'stats.cases': 'Cases filed', 'stats.votes': 'Votes cast', 'stats.cats': 'Categories', 'stats.pctOver': 'of all votes say Overrated',
  'stats.popular': 'Most heard', 'stats.hung': 'Hung juries', 'stats.hungNote': '(5+ votes)', 'stats.noVotes': 'No votes yet.', 'stats.notEnough': 'Not enough votes yet.',
  'stats.inflated': 'Which categories are inflated?', 'legend.over': '← Overrated', 'legend.under': 'Underrated →', 'stats.overShort': '{p}% over · {n}',
  'topic.loading': 'Loading topic…', 'topic.back': '← Back to the docket', 'topic.docket': 'Case No. {no} <span>/</span> {cat} <span>/</span> filed {ago}',
  'topic.scale': 'The scale', 'topic.total': '{n} cast', 'topic.castHead': 'Cast your verdict',
  'ballot.overSub': 'The hype outran it', 'ballot.underSub': 'It deserves more', 'ballot.yours': '✓ Your verdict',
  'msg.voted': 'You voted {v}. One vote per topic, per browser.', 'msg.default': 'One vote per topic. Make it count.', 'msg.recorded': 'Vote recorded. Watch the scale.',
  'verdict.over': 'Overrated', 'verdict.under': 'Underrated', 'verdict.hung': 'Hung jury', 'verdict.none': 'No verdict',
  'time.now': 'just now', 'time.min': '{n} min ago', 'time.h': '{n} h ago', 'time.d': '{n} d ago',
  'net': 'Could not reach the server. Check your connection.', 'generic': 'Something went wrong.',
  'scale.aria': '{o}% overrated, {u}% underrated', 'scale.none': 'No votes yet',
  'errpage.home': 'Back to the homepage', 'ticker.default': 'The Verdict — one browser, one vote',
};

const AR = {
  'skip': 'تخطَّ إلى المحتوى',
  'nav.home': 'الرئيسية', 'nav.explore': 'استكشف', 'nav.file': 'رفع قضية', 'nav.numbers': 'الأرقام',
  'footer': '<strong>The Verdict</strong> &mdash; مشروع في مادة هندسة البيانات. التصويت مجهول ومرتبط بالمتصفح: قيد بسيط وليس تحققًا من الهوية.',
  'theme.label': 'المظهر', 'theme.light': 'عصري', 'theme.paper': 'ورق المحكمة', 'theme.night': 'ليلي', 'lang.btn': 'English',
  'hero.chip': 'بلا حسابات. صوت واحد لكل شخص.',
  'hero.h1': 'هل هو <span class="over">مبالغ فيه</span> أم <span class="under">مظلوم</span>؟',
  'hero.intro': 'كل شيء يُتجادَل حوله. هنا يُوزَن. اختر قضية، أدلِ بصوتك مرة واحدة، وشاهد الميزان يميل نحو حكم الناس.',
  'hero.open': 'افتح السجل', 'hero.file': 'ارفع قضية',
  'loading': 'جارٍ التحميل…',
  'home.loadingCase': 'جارٍ تحميل قضية اليوم…', 'home.recent': 'أحدث القضايا', 'home.popular': 'الأكثر تصويتًا',
  'home.browse': 'تصفّح السجل كاملًا ←',
  'home.empty': 'السجل فارغ. <a href="/submit">ارفع أول قضية</a>.',
  'home.nothing': 'لا شيء هنا بعد.', 'home.beFirst': 'لا أصوات بعد. كن أول من يصوّت.',
  'case.tab': 'قضية اليوم · رقم {no}', 'case.cta': 'أدلِ بحكمك ←', 'no': 'رقم&nbsp;{no}',
  'explore.title': 'سجل القضايا', 'explore.sub': 'كل القضايا المسجلة. صفِّ حسب التصنيف، ابحث، أو رتّب حسب الأكثر تصويتًا.',
  'explore.search': 'بحث', 'explore.searchPh': 'ابحث في القضايا', 'explore.sort': 'الترتيب', 'sort.newest': 'الأحدث', 'sort.popular': 'الأكثر تصويتًا',
  'explore.all': 'الكل', 'explore.none': 'لا توجد قضايا مطابقة. جرّب تصنيفًا أو بحثًا آخر.',
  'submit.title': 'رفع قضية', 'submit.sub': 'شيء يحب الناس الجدال حوله؟ ضعه على الميزان.',
  'f.title': 'العنوان', 'f.category': 'التصنيف', 'f.choose': 'اختر تصنيفًا', 'f.desc': 'الوصف', 'f.optional': '(اختياري)',
  'f.btn': 'رفع القضية ←', 'f.filing': 'جارٍ الرفع…',
  'err.title': 'يجب أن يكون العنوان من 3 إلى 150 حرفًا.', 'err.cat': 'من فضلك اختر تصنيفًا.', 'err.desc': 'اجعل الوصف أقل من 1000 حرف.',
  'err.cats': 'تعذّر تحميل التصنيفات: {msg}',
  'stats.title': 'الأرقام', 'stats.sub': 'تُحسب مباشرة من قاعدة البيانات في كل مرة تفتح فيها الصفحة.', 'stats.loading': 'جارٍ تحميل الإحصائيات…',
  'stats.cases': 'قضايا مرفوعة', 'stats.votes': 'أصوات', 'stats.cats': 'تصنيفات', 'stats.pctOver': 'من كل الأصوات تقول «مبالغ فيه»',
  'stats.popular': 'الأكثر تصويتًا', 'stats.hung': 'هيئات منقسمة', 'stats.hungNote': '(5 أصوات فأكثر)', 'stats.noVotes': 'لا أصوات بعد.', 'stats.notEnough': 'لا أصوات كافية بعد.',
  'stats.inflated': 'أي التصنيفات مبالَغ فيها؟', 'legend.over': '← مبالغ فيه', 'legend.under': 'مظلوم →', 'stats.overShort': '{p}% مبالغ فيه · {n}',
  'topic.loading': 'جارٍ تحميل القضية…', 'topic.back': '→ العودة إلى السجل', 'topic.docket': 'قضية رقم {no} <span>/</span> {cat} <span>/</span> رُفعت {ago}',
  'topic.scale': 'الميزان', 'topic.total': 'المجموع: {n}', 'topic.castHead': 'أدلِ بحكمك',
  'ballot.overSub': 'الضجة سبقت الحقيقة', 'ballot.underSub': 'يستحق أكثر', 'ballot.yours': '✓ حكمك',
  'msg.voted': 'صوّتَّ بـ «{v}». صوت واحد لكل قضية في كل متصفح.', 'msg.default': 'صوت واحد لكل قضية. اجعله مؤثرًا.', 'msg.recorded': 'تم تسجيل صوتك. شاهد الميزان.',
  'verdict.over': 'مبالغ فيه', 'verdict.under': 'مظلوم', 'verdict.hung': 'هيئة منقسمة', 'verdict.none': 'لا حكم بعد',
  'time.now': 'الآن', 'time.min': 'منذ {n} دقيقة', 'time.h': 'منذ {n} ساعة', 'time.d': 'منذ {n} يوم',
  'net': 'تعذّر الوصول إلى الخادم. تحقق من اتصالك.', 'generic': 'حدث خطأ ما.',
  'scale.aria': '{o}% مبالغ فيه، {u}% مظلوم', 'scale.none': 'لا أصوات بعد',
  'errpage.home': 'العودة إلى الصفحة الرئيسية', 'ticker.default': 'The Verdict — متصفح واحد، صوت واحد',
};

const CATEGORIES_AR = { Movies: 'أفلام', Music: 'موسيقى', Food: 'أكل', Technology: 'تكنولوجيا', Games: 'ألعاب', Travel: 'سفر', Lifestyle: 'أسلوب حياة', Sports: 'رياضة' };
const SERVER_AR = {
  'Topic not found.': 'القضية غير موجودة.',
  'You already voted on this topic.': 'لقد صوّتَّ على هذه القضية من قبل.',
  'Title must be between 3 and 150 characters.': 'يجب أن يكون العنوان من 3 إلى 150 حرفًا.',
  'Description must be 1000 characters or fewer.': 'يجب ألا يزيد الوصف عن 1000 حرف.',
  'Please choose a category.': 'من فضلك اختر تصنيفًا.',
  'Category does not exist.': 'التصنيف غير موجود.',
  'Server error. Please try again later.': 'خطأ في الخادم. حاول مرة أخرى لاحقًا.',
};

function tx(key, vars) {
  let s = (LANG === 'ar' ? AR[key] : null) ?? EN[key] ?? key;
  if (vars) for (const k in vars) s = s.split('{' + k + '}').join(vars[k]);
  return s;
}
function catName(name) { return LANG === 'ar' ? (CATEGORIES_AR[name] || name) : name; }
function serverMsg(msg) { return LANG === 'ar' ? (SERVER_AR[msg] || msg) : msg; }

const UNITS = {
  vote: { en: ['vote', 'votes'], ar: ['صوت', 'صوتان', 'أصوات', 'صوتًا'] },
  topic: { en: ['topic', 'topics'], ar: ['قضية', 'قضيتان', 'قضايا', 'قضية'] },
};
function plural(n, word) {
  if (LANG !== 'ar') return n + ' ' + UNITS[word].en[n === 1 ? 0 : 1];
  const f = UNITS[word].ar;
  if (n === 2) return f[1];
  if (n >= 3 && n <= 10 || n === 0) return n + ' ' + f[2];
  return n + ' ' + (n === 1 ? f[0] : f[3]);
}

function applyStatic() {
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = tx(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = tx(el.dataset.i18nHtml); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = tx(el.dataset.i18nPh); });
}

// ---- Theme + language buttons ----
const THEMES = ['light', 'paper', 'night'];
function currentTheme() { return document.documentElement.dataset.theme || 'light'; }
function paintToolButtons() {
  const th = currentTheme();
  const tb = document.getElementById('theme-btn');
  if (tb) { const label = tx('theme.label') + ': ' + tx('theme.' + th); tb.title = label; tb.setAttribute('aria-label', label); }
  const lb = document.getElementById('lang-btn');
  if (lb) lb.textContent = tx('lang.btn');
}
function setTheme(th) {
  document.documentElement.dataset.theme = th;
  try { localStorage.setItem('verdict_theme', th); } catch (e) { /* ignore */ }
  paintToolButtons();
}
document.addEventListener('click', e => {
  if (e.target.closest('#theme-btn')) setTheme(THEMES[(THEMES.indexOf(currentTheme()) + 1) % THEMES.length]);
  if (e.target.closest('#lang-btn')) {
    try { localStorage.setItem('verdict_lang', LANG === 'ar' ? 'en' : 'ar'); } catch (err) { /* ignore */ }
    location.reload();
  }
});
applyStatic();
paintToolButtons();
