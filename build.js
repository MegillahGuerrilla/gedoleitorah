// Builds gedoleitorah.com: Hebrew at the root, English under /en/, other languages from i18n/<code>.json.
// Run: node build.js   (node build.js --source rewrites i18n/source.json for translators)
const fs = require('fs');
const path = require('path');
const ROOT = __dirname;
const read = f => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', f), 'utf8'));
const COMMON = read('common.json');
// Entries marked hold are kept in the data but left off the site.
const EL = read('elections.json').filter(x => !x.hold);
EL.forEach((it, i) => { it.no = i + 1; });
const TR = read('territories.json');
const OT = read('others.json');
const PLACES = COMMON.places;
const COMM = Object.fromEntries(COMMON.communities.map(c => [c.id, c]));
// proof of ownership for the search engines' webmaster tools (public by design)
const VERIFY = '<meta name="google-site-verification" content="E3fWmxcvJ-6vSpi4Mj1CkexifJ9rXsB_Ovc4CW6bbVk">\n';
const INDEX = true; // open to search engines since the opening (Nov 29, 2026); false puts a 'do not index' mark on every page

const esc0 = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// keep year ranges like 1887–1979 in reading order inside Hebrew text
const esc = s => esc0(s).replace(/(\d{3,4}(?:\/\d{1,2})?[–-]\d{2,4})/g, '<bdi dir="ltr">$1</bdi>');
const L = {
  he: {
    dir: 'rtl', site: 'גדולי תורה בשאלות השעה', other: 'en', otherName: 'English',
    tagline: 'דברי גדולי התורה על השאלות שעמדו לפני עם ישראל, בלשונם, עם המקור והתאריך.',
    nav: { home: 'ראשי', territories: 'החזרת שטחים', elections: 'הבחירות לכנסת', rabbis: 'הרבנים', map: 'מפה', others: 'עוד מגדולי ישראל', connect: 'הקשר בין השאלות', archive: 'הדפים המקוריים', support: 'תמיכה' },
    share: { h: 'העבירו הלאה', copy: 'העתקת הקישור', copied: 'הועתק', email: 'דוא״ל', native: 'שיתוף', pic: 'שמירה כתמונה' },
    sheet: { link: 'דף להדפסה', print: 'הדפסה', more: 'המקורות, התאריכים והדפים המקוריים נמצאים באתר gedoleitorah.com.' },
    video: { h: 'וידאו', watch: 'לצפייה באתר Chabad.org', credit: 'מתוך ״תורת חיים״ של Jewish Educational Media ‏(JEM), בנגן של Chabad.org. ביידיש, עם כתוביות באנגלית.' },
    q1: 'שאלה ראשונה', q2: 'שאלה שנייה',
    terrTitle: 'החזרת שטחים', terrQ: 'האם מותר למסור חלק מארץ ישראל?',
    terrMeta: '20 מאמרים של 19 רבנים, מתוך ״גדולי תורה על החזרת שטחים״, בני ברק תש״מ (1980), ודברים ממקורות נוספים',
    elTitle: 'הבחירות לכנסת', elQ: 'האם מותר להשתתף בבחירות לכנסת?',
    elMeta: '{n} רבנים, מתוך הקונטרס ״זכרון בספר״, ירושלים תשס״ט (2009)',
    toCollection: 'לאוסף', rabbisN: 'רבנים', sayingsN: 'מאמרים', questionsN: 'שאלות',
    homeLede: 'כאן מרוכזים דברי גדולי התורה על שאלות שעמדו לפני עם ישראל, כל שאלה באוסף משלה: הדברים בלשון אומרם, עם המקור, התאריך והדף המקורי.',
    howTitle: 'איך לקרוא את האתר',
    how: ['כל אוסף עומד בפני עצמו. הוא מביא את דברי הרבנים שהשיבו על שאלה אחת, ואינו מייחס להם עמדה בשאלה האחרת. אין רב שמופיע בשני האוספים.',
      'בכל אוסף מצוין מי עמד יחד: רבנים מקהילות ומחוגים שונים, מירושלים ועד התפוצות, שהגיעו לאותה תשובה.',
      'על שתי השאלות השיבו רבנים שונים, ולא הייתה להם דעה אחת על המדינה. ומה מחבר ביניהן? מן הרבנים שאסרו למסור את הארץ יש שכתבו במפורש שהפסק אינו תלוי בדעה על המדינה, שכן יסודו בפיקוח נפש. ולפי רבני האוסף השני, הבוחר ששולח נציג לכנסת שותף למה שהיא מחליטה על הארץ.'],
    connectTeaser: 'שתי שאלות, נקודת מפגש אחת',
    terrMoreH: 'ממקורות נוספים', terrMoreP: 'דברים שנדפסו מחוץ לקובץ. המקור מצוין ליד כל אחד.',
    together: 'מי עמד יחד', theSayings: 'הדברים', page: 'עמ׳', inAppendix: 'בנספחים',
    terrSource: 'מתוך הקובץ ״גדולי תורה על החזרת שטחים״, בני ברק תש״מ (1980). מספרי העמודים הם של הספר.',
    elSource: 'מתוך הקונטרס ״זכרון בספר״: דברי גדולי ישראל נגד ההשתתפות בבחירות לכנסת. יצא לאור בירושלים על ידי ״דרכי רבותינו״, לקראת הבחירות של ט״ז בשבט תשס״ט (2009).',
    elOrder: 'הרבנים מובאים לפי סדר הקונטרס. תאריכי פטירה שנמסרו בקונטרס בטעות תוקנו כאן.',
    appendixDocs: 'בנספחי הספר', origPage: 'הדף המקורי', lifeH: 'תולדותיו', lastH: 'דבריו האחרונים', yiOrig: 'המקור ביידיש', said: 'נאמר', died: 'נלב״ע',
    fromBook: 'מתוך הספר (תש״מ)', places: 'מקומות', born: 'נולד ב', served: 'כיהן ב',
    sources: 'מקורות וקריאה נוספת', verify: 'מקור הדברים נמצא בבדיקה.', note: 'הערה',
    collection: 'אוסף', allRabbis: 'כל הרבנים', rabbisLede: 'כל הרבנים שדבריהם מובאים באתר, לפי האוסף והקהילה.',
    mapTitle: 'מאין באו ואיפה כיהנו',
    mapLede: 'כל נקודה היא מקום שבו נולד אחד הרבנים או כיהן בו. לחצו על נקודה כדי לראות מי. מקומות שלא אומתו אינם מסומנים.',
    views: { europe: 'אירופה והמזרח התיכון', israel: 'ארץ ישראל', america: 'צפון אמריקה', world: 'כל העולם' },
    servedHere: 'כיהן כאן', bornHere: 'נולד כאן', mapFail: 'קווי המפה לא נטענו.', mapPick: 'בחרו נקודה במפה.',
    archiveTitle: 'הדפים המקוריים', archiveLede: 'הדפים כפי שנדפסו, לעיון ולהשוואה.',
    zbArchive: '״זכרון בספר״ (תשס״ט)', terrArchive: '״גדולי תורה על החזרת שטחים״ (תש״מ)',
    terrScans: 'סריקות הספר יתווספו כאן.',
    cover: 'כריכה קדמית', titlePage: 'שער', note43: 'פתק בכתב יד, ט״ז שבט תשס״ט', back: 'כריכה אחורית',
    themes: 'נושא', back2: 'חזרה', footer: 'הדברים מובאים מתוך הספרים שנדפסו. התרגומים לאנגלית נעשו עבור אתר זה.',
    opening: 'בפתח הספר', members: 'חברי המועצה',
    skip: 'דילוג לתוכן', navLabel: 'ניווט', notFound: 'הדף לא נמצא', origLabel: 'המקור בעברית', langLabel: 'שפה',
  },
  en: {
    dir: 'ltr', site: 'Torah Leaders on the Questions of the Hour', other: 'he', otherName: 'עברית',
    tagline: 'What the Torah leaders said on the questions facing the Jewish people, in their own words, with source and date.',
    nav: { home: 'Home', territories: 'Giving up land', elections: 'Knesset elections', rabbis: 'The rabbis', map: 'Map', others: 'More Torah leaders', connect: 'How they connect', archive: 'Original pages', support: 'Support' },
    share: { h: 'Pass it on', copy: 'Copy link', copied: 'Copied', email: 'Email', native: 'Share', pic: 'Save as a picture' },
    sheet: { link: 'Printable sheet', print: 'Print', more: 'The sources, the dates and the original pages are at gedoleitorah.com.' },
    video: { h: 'Video', watch: 'Watch on Chabad.org', credit: 'From Living Torah, by Jewish Educational Media (JEM), in Chabad.org’s player. In Yiddish, with English subtitles.' },
    q1: 'First question', q2: 'Second question',
    terrTitle: 'Giving Up Land', terrQ: 'May any part of the Land of Israel be handed over?',
    terrMeta: '20 sayings by 19 rabbis, from Gedolei Torah al Hachzarat Shetachim, Bnei Brak 1980, with statements from other sources',
    elTitle: 'Knesset Elections', elQ: 'May a Jew take part in the Knesset elections?',
    elMeta: '{n} rabbis, from the pamphlet Zichron BaSefer, Jerusalem 2009',
    toCollection: 'Open the collection', rabbisN: 'rabbis', sayingsN: 'sayings', questionsN: 'questions',
    homeLede: 'This site gathers what the Torah leaders said on questions that came before the Jewish people, each question in a collection of its own: their words as they said them, with the source, the date and the original page.',
    howTitle: 'How to read this site',
    how: ['Each collection stands on its own. It brings the words of the rabbis who answered one question and attributes to them no position on the other. No rabbi appears in both collections.',
      'Each collection shows who stood together: rabbis of different communities and circles, from Jerusalem to the Diaspora, who reached the same answer.',
      'The two questions were answered by different rabbis, and those rabbis did not share one view of the state. What joins them? Among the rabbis who forbade giving up land, some wrote plainly that the ruling does not depend on one\u2019s view of the state, because it rests on danger to life. And by the ruling of the rabbis of the second collection, the voter who sends a representative to the Knesset is a partner in what it decides about the Land.'],
    connectTeaser: 'Two questions, one meeting point',
    terrMoreH: 'From other sources', terrMoreP: 'Statements printed outside the 1980 collection. The source is given with each.',
    together: 'Who stood together', theSayings: 'The sayings', page: 'p.', inAppendix: 'appendix',
    terrSource: 'From the collection Gedolei Torah al Hachzarat Shetachim (Torah Greats on Returning Territories), Bnei Brak, 5740 (1980). Page numbers are the book’s. English translations were made for this site.',
    elSource: 'From the pamphlet Zichron BaSefer: the words of Torah greats against taking part in the Knesset elections. Published in Jerusalem by Darkei Rabboseinu for the elections of 16 Shevat 5769 (2009). English translations were made for this site.',
    elOrder: 'The rabbis appear in the pamphlet’s order. Dates of death the pamphlet gave in error have been corrected here.',
    appendixDocs: 'In the book’s appendices', origPage: 'Original page', lifeH: 'His life', lastH: 'His last words', yiOrig: 'Yiddish original', said: 'Said', died: 'Died',
    fromBook: 'From the book (1980)', places: 'Places', born: 'Born in', served: 'Served in',
    sources: 'Sources and further reading', verify: 'The source of this statement is being verified.', note: 'Note',
    collection: 'Collection', allRabbis: 'All the rabbis', rabbisLede: 'Every rabbi whose words appear on this site, by collection and community.',
    mapTitle: 'Where They Came From and Where They Served',
    mapLede: 'Each point is a place where one of the rabbis was born or served. Tap a point to see who. Places that have not been verified are left off.',
    views: { europe: 'Europe & Middle East', israel: 'Land of Israel', america: 'North America', world: 'Whole world' },
    servedHere: 'served here', bornHere: 'born here', mapFail: 'The map outline could not load.', mapPick: 'Choose a point on the map.',
    archiveTitle: 'Original Pages', archiveLede: 'The pages as they were printed, for reading and comparison.',
    zbArchive: 'Zichron BaSefer (2009)', terrArchive: 'Gedolei Torah al Hachzarat Shetachim (1980)',
    terrScans: 'Scans of the book will be added here.',
    cover: 'Front cover', titlePage: 'Title page', note43: 'Handwritten note, 16 Shevat 5769', back: 'Back cover',
    themes: 'Theme', back2: 'Back', footer: 'The sayings are quoted from the printed books. The English translations were made for this site.',
    opening: 'Opening the book', members: 'Members of the Council',
    skip: 'Skip to content', navLabel: 'Main', notFound: 'Page not found', origLabel: 'Hebrew original', langLabel: 'Language',
  }
};
// Hebrew and English are written here. Every other language is built through the English code path:
// its translation pack is swapped into the English slots (see applyPack), and CUR names the language.
const LANGS = [
  { code: 'he', name: 'עברית', dir: 'rtl' }, { code: 'en', name: 'English', dir: 'ltr' },
  { code: 'yi', name: 'אידיש', dir: 'rtl' }, { code: 'ru', name: 'Русский', dir: 'ltr' }, { code: 'fr', name: 'Français', dir: 'ltr' },
  { code: 'es', name: 'Español', dir: 'ltr' }, { code: 'am', name: 'አማርኛ', dir: 'ltr' },
];
let CUR = null;
const code = lang => (lang === 'he' ? 'he' : CUR || 'en');
const urlFor = (c, p = '') => (c === 'he' ? '/' : `/${c}/`) + p;
const url = (lang, p = '') => urlFor(code(lang), p);
const isRtl = lang => L[lang].dir === 'rtl';
const arrow = lang => (isRtl(lang) ? '←' : '→');

// ---------- people ----------
const people = [];
const lazy = (o, defs) => { for (const [k, fn] of Object.entries(defs)) Object.defineProperty(o, k, { get: fn, enumerable: true }); return o; };
for (const it of EL) {
  { const m = /(\d{4})\)?$/.exec(it.en_date); it.year = m ? +m[1] : null; }
  people.push(lazy({
    slug: it.slug, coll: 'elections', comm: it.community, born: it.born, served: it.served, n: it.n,
    he: { name: it.he_name, title: it.he_title, when: `${L.he.died} ${it.he_death.replace(/^נלב״ע\s*/, '')}`, bio: it.he_bio },
    sayings: [lazy({ n: it.n, no: it.no, he: it.he_quote, he_src: it.he_date, scan: it.scan }, { en: () => it.en_quote, en_src: () => it.en_date })],
    links: it.links, verify: it.verify,
  }, { en: () => ({ name: it.en_name, title: it.en_title, when: '', bio: it.en_bio }) }));
}
for (const [k, r] of Object.entries(TR.rabbis)) {
  const says = TR.sayings.filter(s => s.rabbi === k);
  people.push(lazy({
    slug: r.slug, coll: 'territories', comm: r.community, born: r.born, served: r.served, n: says[0].n,
    he: { name: r.he_name, title: '', when: r.years, bio: r.he_bio || TR.pending_bio.he, context: r.he_context, fromBook: !!r.he_bio, short: r.he_short },
    sayings: says.map(s => lazy({ n: s.n, he: s.he_quote, he_src: `${L.he.page} ${s.page}${s.appendix ? ` (${L.he.inAppendix})` : ''}`, he_note: s.he_note },
      { en: () => s.en_quote, en_src: () => `${L.en.page} ${s.page}${s.appendix ? ` (${L.en.inAppendix})` : ''}`, en_note: () => s.en_note })),
    links: [], verify: false,
  }, { en: () => ({ name: r.en_name, title: '', when: r.years, bio: r.en_bio || TR.pending_bio.en, context: r.en_context, fromBook: !!r.en_bio, short: r.en_short }) }));
}
for (const o of TR.more || []) {
  people.push(lazy({
    slug: o.slug, coll: 'territories', comm: o.community, born: o.born, served: o.served, n: o.n, year: o.year, more: true,
    he: { name: o.he_name, title: o.he_title, when: o.years, bio: o.he_bio, short: o.he_short, context: o.he_context },
    sayings: [lazy({ n: o.n, he: o.he_quote, he_src: o.he_src, he_lead: o.he_lead }, { en: () => o.en_quote, en_src: () => o.en_src, en_lead: () => o.en_lead })],
    links: o.links || [], verify: false,
  }, { en: () => ({ name: o.en_name, title: o.en_title, when: o.years, bio: o.en_bio, short: o.en_short, context: o.en_context }) }));
}
for (const o of OT) {
  people.push(lazy({
    slug: o.slug, coll: 'others', comm: o.community, born: o.born, served: o.served, n: o.n, year: o.year, photo: o.photo ? o : null, life: o.he_life1 ? o : null,
    he: { name: o.he_name, title: o.he_title, when: o.years, bio: o.he_bio, short: o.he_short },
    sayings: [lazy({ n: o.n, he: o.he_quote, he_src: o.he_src }, { en: () => o.en_quote, en_src: () => o.en_src })],
    links: o.links || [], verify: false,
  }, { en: () => ({ name: o.en_name, title: o.en_title, when: o.years, bio: o.en_bio, short: o.en_short }) }));
}
const OTX = {
  he: { title: 'עוד מגדולי ישראל', label: 'בכתביהם', q: 'מה כתבו גדולי ישראל אחרים על אותן שאלות?', meta: 'דברים מתוך ספריהם ומכתביהם, עם המקור',
    src: 'גדולי ישראל שאינם בשני האוספים, וכתבו על אותן שאלות בספריהם ובמכתביהם. הדברים מובאים בלשונם, עם שם הספר והעמוד. מקומם כאן נפרד, משום שאינם חלק מאחד משני הקבצים שנדפסו.' },
  en: { title: 'More Torah Leaders', label: 'In their own writings', q: 'What did other Torah leaders write on the same questions?', meta: 'Passages from their books and letters, with the source',
    src: 'Torah leaders who are not in the two collections and who wrote on the same questions in their own books and letters. Their words are given as they wrote them, with the book and page. They are kept separate here because they are not part of either printed collection.' },
};
const bySlug = Object.fromEntries(people.map(p => [p.slug, p]));
const collName = (lang, c) => c === 'territories' ? L[lang].terrTitle : c === 'others' ? OTX[lang].title : L[lang].elTitle;

// ---------- support page, videos ----------
const SUP = {
  he: { title: 'תמיכה באתר', lede: 'הקריאה באתר חינם, וכך תישאר. הקמתו אינה חינם.',
    p1: 'כל אחד מן הדברים מובא כאן בלשון אומרו, מתוך הספרים שנדפסו, ומוגש בשבע לשונות. איתור המקורות, בדיקתם, התרגום, אחזקת האתר והבאתו לפני הקוראים עולים ממון, ועוד רבה המלאכה: עוד מגדולי ישראל ועוד מדבריהם.',
    p2: 'מי שרוצה שהדברים יישמעו, יכול לסייע בשתי דרכים.',
    giveH: 'תרומה', giveP: 'כל תרומה, בכל סכום, מסייעת להמשך המלאכה. התרומה נעשית דרך PayPal; מיישומון PayPal אפשר לסרוק את הקוד.', giveBtn: 'לתרומה דרך PayPal', qrAlt: 'קוד PayPal', cardP: 'או בכרטיס אשראי:', thanks: 'תודה רבה. תרומתכם התקבלה.',
    shareP: 'שלחו את האתר, או את דבריו של אחד הרבנים, לאדם אחד שראוי שיראה אותם. הכפתורים לכך נמצאים בכל דף.', foot: 'תמיכה באתר' },
  en: { title: 'Support This Work', lede: 'The archive is free to read and will stay free. Building it is not free.',
    p1: 'Each statement here is brought in the rabbi’s own words, from the printed sources, and set out in seven languages. Locating the sources, checking them, translating them, keeping the site up and getting it in front of readers all cost money, and there is more to bring: more Torah leaders, and more of what they said.',
    p2: 'If you want these words heard, there are two ways to help.',
    giveH: 'Give', giveP: 'Every gift, of any size, helps carry this work. Giving is through PayPal; from the PayPal app you can scan the code.', giveBtn: 'Give through PayPal', qrAlt: 'PayPal code', cardP: 'Or give by card:', thanks: 'Thank you. Your gift has been received.',
    shareP: 'Send the archive, or one rabbi’s statement, to one person who should see it. The buttons for it are on every page.', foot: 'Support this work' },
};
const ABOUT = {
  he: { title: 'אודות האתר', p1: 'האתר מקבץ את דברי גדולי התורה בשתי שאלות, בלשונם, כפי שנדפסו, כל דבר עם מקורו. הוא מוגש בשבע לשונות.',
    p2: 'האתר הוא פרי עמלו של מרדכי סונז. תיקונים, מקורות נוספים ושאלות יתקבלו בברכה בכתובת:',
    privacyH: 'פרטיות', privacyP: 'האתר אינו שומר עוגיות (cookies) ואינו שומר את כתובתו של שום מבקר. הוא סופר צפיות בדפים ולחיצות על כפתורים אחדים, בלי לזהות איש, כדי לדעת מה נקרא. חלקים אחדים של הדפים נטענים משירותים אחרים: האותיות מ־Google Fonts, קווי מפת העולם מ־jsDelivr, והסרטון שבאחד הדפים מ־Chabad.org. התרומות מטופלות על ידי PayPal ו־Stripe. לכל אחד מן השירותים הללו תנאים משלו.',
    rights: '© {y} מרדכי סונז', foot: 'אודות' },
  en: { title: 'About This Site', p1: 'This site gathers what the Torah leaders said on two questions, in their own words, as they were printed, each with its source. It is set out in seven languages.',
    p2: 'The site is the work of Mordechai Sones. Corrections, further sources and questions are welcome at:',
    privacyH: 'Privacy', privacyP: 'The site sets no cookies and keeps no visitor’s address. It counts page views and presses on a few buttons, without identifying anyone, to see what is read. Some parts of the pages are loaded from other services: the lettering from Google Fonts, the outlines of the world map from jsDelivr, and the video on one page from Chabad.org. Gifts are handled by PayPal and Stripe. Each of these services has terms of its own.',
    rights: '© {y} Mordechai Sones', foot: 'About' },
};
// Questions readers ask about the site: why two questions, two groups of rabbis, and what connects them.
const QA = {
  he: { title: 'למה שתי שאלות, ומה מחבר ביניהן', link: 'למה שתי שאלות ושתי קבוצות רבנים, ומה מחבר ביניהן', full: 'דברי הרבנים במלואם',
    items: [
      { q: 'למה דווקא שתי השאלות האלה?', a: ['האתר בנוי משני קבצים שנדפסו. ״גדולי תורה על החזרת שטחים״ (בני ברק, תש״מ) עוסק בשאלה אם מותר למסור חלק מארץ ישראל. ״זכרון בספר״ (ירושלים, תשס״ט) עוסק בשאלה אם מותר ליהודי להשתתף בבחירות לכנסת. השאלה הראשונה היא מה מותר לעשות בארץ. השנייה נוגעת לגוף שמחליט מה ייעשה בה.'] },
      { q: 'האם אותם רבנים השיבו על שתיהן?', a: ['לא. שתי קבוצות שונות של רבנים השיבו עליהן. אף רב אינו מופיע בשני האוספים, ואין לייחס לאיש מהם עמדה בשאלה שלא השיב עליה.'] },
      { q: 'האם הייתה להם דעה אחת על המדינה?', a: ['לא. בין רבני האוסף הראשון היו רבנים ראשיים ודיינים בבתי הדין הרבניים של המדינה. רבני האוסף השני אסרו כל השתתפות בכנסת שלה. הרב זוין כותב ששלוש השבועות אינן אוסרות את מלחמות ישראל, בתשובה ל״גדול בתורה אחד״ שסבר שהן אוסרות.'] },
      { q: 'אם כן, מה מחבר ביניהם?', connect: true, a: ['שני דברים.',
        'האחד: הפסק על הארץ אינו תלוי בדעתו של הרב על המדינה. הרב טרעבניק כותב שגם מי שמתנגד לרעיון הציוני, ואינו רואה כאן אתחלתא דגאולה אלא ״חושך כפול ומכופל״, ״ודאי שאין לזה שום קשר לשאלה״. הרב סאוויצקי כותב שהערבים אינם מבחינים בין יהודי ״נטורי קרתא״ ובין יהודי ״מזרחי״ או ״מפא״י״. וכך מסיים גם הכותב שמסר את דברי הרב יוסף צבי דושינסקי משנת תש״ח: ״אין לזה שום שייכות לענין של שלוש שבועות״.',
        'השני: שתי השאלות נפגשות בבוחר. רבני ״זכרון בספר״ קובעים שמי ששולח נציג לכנסת נעשה שותף למה שנעשה בה. רבני האוסף הראשון קובעים שאין לשום ממשלה רשות למסור את הארץ. ממשלה שמוסרת שטח מקבלת את כוחה מהכנסת, והכנסת מקבלת את כוחה מהבוחרים. זו מסקנה של מי שקורא את שני האוספים זה לצד זה, ולא דבריו של רב מסוים.'] },
      { q: 'למה רבי אלחנן וסרמן עומד לעצמו?', a: ['הוא נהרג בשנת תש״א (1941), קודם שנשאלו שתי השאלות, ולכן אינו שייך לאף אחד מן האוספים. הוא כתב על מה שעומד ביסוד שתיהן: לאומיות שכל תורתה ״נהיה ככל הגויים״.'] },
      { q: 'למה באבן הבחירות למעלה והארץ למטה?', a: ['באבן מלוטשת יש למעלה פאות רבות וקטנות, ולמטה פאות מעטות וגדולות, ורבני הבחירות רבים מרבני הארץ. חציה העליון של אבן מלוטשת נקרא כתר, ושאלת הבחירות היא השאלה מי מושל. הארץ היא הקרקע, ומקומה בבסיס. האור נכנס לאבן מלמעלה ומוחזר מן הבסיס, ומי שמביט בה רואה את החצי התחתון דרך העליון. זו קריאה של העיצוב. איש מן הרבנים לא דירג את שתי השאלות.'] },
      { q: 'למה רבי אלחנן על הפאה העליונה? האם הוא מדורג מעל האחרים?', a: ['לא. המקום מציין מתי דיבר ועל מה דיבר. הוא לא השיב על אף אחת מן השאלות, ולכן אין מקומו באף אחד מן החצאים. הוא כתב בשנות השלושים, וכל שאר הדברים שעל האבן נאמרו משנת תש״ח (1948) ואילך. ״קובץ שיעורים״ שלו נלמד בישיבות מכל החוגים. והוא נהרג על קידוש השם.'] },
      { q: 'האם כל הדברים הם מה שכתבו הרבנים עצמם?', a: ['רובם. כשהדברים הגיעו אלינו מפי אחר (תלמיד, דובר, עיתון, או כינוס שקיבל פסק), הדבר כתוב בשורה שמתחתם. לכל דבר מצוין מקורו.'] },
    ] },
  en: { title: 'Why Two Questions, and What Connects Them', link: 'Why two questions and two groups of rabbis, and what connects them', full: 'The rabbis’ words in full',
    items: [
      { q: 'Why these two questions?', a: ['The site is built from two printed collections. Gedolei Torah al Hachzarat Shetachim (Bnei Brak, 1980) asks whether any part of the Land of Israel may be handed over. Zichron BaSefer (Jerusalem, 2009) asks whether a Jew may take part in the Knesset elections. The first question is what may be done with the Land. The second concerns the body that decides what is done with it.'] },
      { q: 'Did the same rabbis answer both?', a: ['No. Two different groups of rabbis answered them. No rabbi appears in both collections, and none of them should be credited with a position on a question he did not answer.'] },
      { q: 'Did they share one view of the State?', a: ['No. Among the rabbis of the first collection were chief rabbis and judges of the State’s rabbinical courts. The rabbis of the second forbade any part in its Knesset. Rabbi Zevin writes that the Three Oaths do not forbid Israel’s wars, in answer to “one great Torah scholar” who held that they do.'] },
      { q: 'Then what connects them?', connect: true, a: ['Two things.',
        'First, the ruling on the Land does not depend on a rabbi’s view of the State. Rabbi Trebnik writes that even for one who opposes the Zionist idea, and sees here no beginning of the redemption but “a doubled and redoubled darkness,” “certainly this has no connection to the question.” Rabbi Sawitzki writes that the Arabs do not distinguish between a “Neturei Karta” Jew, a “Mizrachi” Jew and a “Mapai” Jew. The writer who reports Rabbi Yosef Tzvi Dushinsky’s words of 1948 concludes the same: it “has no connection to the matter of the Three Oaths.”',
        'Second, the two questions meet in the voter. The rabbis of Zichron BaSefer hold that whoever sends a representative to the Knesset becomes a partner in what is done there. The rabbis of the first collection hold that no government has the authority to hand over the Land. A government that hands over land draws its power from the Knesset, and the Knesset draws its power from the voters. That is the conclusion of a reader who sets the two collections side by side, not the words of any one rabbi.'] },
      { q: 'Why does Rabbi Elchanan Wasserman stand apart?', a: ['He was killed in 1941, before either question was asked, so he belongs to neither collection. He wrote of what lies beneath both: a nationalism whose whole teaching is “Let us be like all the nations.”'] },
      { q: 'On the stone, why are the elections above and the Land below?', a: ['A cut stone has many small facets above and fewer, larger ones below, and the rabbis on the elections outnumber the rabbis on the Land. The upper half of a cut stone is called the crown, and the elections question is the question of who rules. The Land is the ground, and its place is at the base. Light enters a stone from above and is thrown back by the base, so whoever looks into it sees the lower half through the upper. This is a reading of the design. None of the rabbis ranked the two questions.'] },
      { q: 'Why is Rabbi Elchanan on the top facet? Is he ranked above the others?', a: ['No. The place marks when he spoke and what he spoke about. He answered neither question, so his place is in neither half. He wrote in the nineteen-thirties, and every other statement on the stone dates from 1948 or later. His Kovetz Shiurim is learned in the yeshivas of every circle. And he was killed for the sanctification of G-d’s name.'] },
      { q: 'Are all the statements the rabbis’ own written words?', a: ['Most are. Where a statement reaches us through someone else (a student, a spokesman, a newspaper, or a gathering that adopted a ruling), the line beneath it says so. Every statement carries its source.'] },
    ] },
};
const CONTACT = 'mordechai@mordechaisones.com';
const PAYPAL = 'https://paypal.me/MordechaiSones';
// Gifts by card go through the Stripe account on the mordechaisones.com server.
const CARD = true, CARD_AMOUNTS = [18, 36, 72, 180, 360];
const COUNT = 'https://mordechaisones.com/admin/gedoleitorah'; // where the visit counts are read
// A talk on film, shown with the publisher's own player (Chabad.org's terms allow its embeddable player, unmodified).
const VIDEOS = {
  'menachem-mendel-schneerson': { aid: 2349215, page: 'https://www.chabad.org/therebbe/livingtorah/player_cdo/aid/2349215/jewish/Land-for-Peace.htm',
    he: '״שטחים תמורת שלום?״ מתוך שיחת פורים תש״מ (2 במרץ 1980): דין עיר הסמוכה לספר, שולחן ערוך אורח חיים סימן שכ״ט, ומה שעולה ממנו לעניין מסירת שטחים.',
    en: '“Land for Peace?” From the talk of Purim 5740 (March 2, 1980): the law of a border town, Shulchan Aruch, Orach Chaim 329, and what follows from it for giving up land.' },
};
const SHARE_VIA = [['WhatsApp', 'wa', (u, t) => `https://wa.me/?text=${encodeURIComponent(t + '\n' + u)}`], ['Telegram', 'tg', (u, t) => `https://t.me/share/url?url=${encodeURIComponent(u)}&text=${encodeURIComponent(t)}`],
  ['X', 'x', (u, t) => `https://twitter.com/intent/tweet?text=${encodeURIComponent(t.length > 200 ? t.slice(0, 199) + '…' : t)}&url=${encodeURIComponent(u)}`], ['Facebook', 'fb', u => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(u)}`]];
// The row of buttons for sending a page on. Each link carries a short tag (?s=wa) so the source of a visit can be told apart later.
function shareRow(lang, p, text, subject) {
  const t = L[lang], base = `https://gedoleitorah.com${url(lang, p)}`, via = k => `${base}?s=${k}`;
  return `<div class="sharerow"><span class="sharelab">${esc0(t.share.h)}</span>${SHARE_VIA.map(([name, k, fn]) => `<a class="sb" data-k="share-${k}" href="${esc0(fn(via(k), text))}" target="_blank" rel="noopener">${name}</a>`).join('')}<a class="sb" data-k="share-em" href="mailto:?subject=${encodeURIComponent(subject)}&amp;body=${encodeURIComponent(text + '\n' + via('em'))}">${esc0(t.share.email)}</a><button type="button" class="sb" data-k="share-cp" data-copy="${esc0(via('cp'))}" data-done="${esc0(t.share.copied)}">${esc0(t.share.copy)}</button><button type="button" class="sb" data-k="share-nt" data-share="${esc0(via('nt'))}" data-text="${esc0(text)}" hidden>${esc0(t.share.native)}</button></div>`;
}
const SHARE_JS = `<script>document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-copy],[data-share]');if(!b)return;if(b.dataset.share){navigator.share({text:b.dataset.text,url:b.dataset.share}).catch(function(){});return}var u=b.dataset.copy,l=b.textContent;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(function(){b.textContent=b.dataset.done;setTimeout(function(){b.textContent=l},1600)}).catch(function(){prompt('',u)})});if(navigator.share)document.querySelectorAll('[data-share]').forEach(function(b){b.hidden=false})</script>`;

// ---------- layout ----------
// the small crown beside the site's name
const BMARK = '<svg class="bmark" viewBox="0 0 48 52" aria-hidden="true" focusable="false"><defs><linearGradient id="bmk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdeebd"/><stop offset=".5" stop-color="#e6c264"/><stop offset="1" stop-color="#a47418"/></linearGradient><linearGradient id="bmj" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef3ff"/><stop offset=".55" stop-color="#8fa6e8"/><stop offset="1" stop-color="#3b4f9c"/></linearGradient></defs><g stroke="#6b4a12" stroke-width=".7" stroke-linejoin="round"><path d="M15.2 21.5C15 12.5 18.6 7.6 24 7.6S33 12.5 32.8 21.5Z" fill="#1c1009"/><path d="M22.3 10.9h3.4l2.4 2.4v3.4l-2.4 2.4h-3.4l-2.4-2.4v-3.4z" fill="url(#bmj)" stroke="#dfe7ff" stroke-width=".5"/><path d="M22.8 12.7h2.4l1.2 1.2v2.2l-1.2 1.2h-2.4l-1.2-1.2v-2.2z" fill="#eaf0ff" opacity=".55" stroke="none"/><g fill="none" stroke="url(#bmk)" stroke-width="1.7" stroke-linecap="round"><path d="M15.4 21.3C15.2 12.6 18.7 7.8 24 7.8S32.8 12.6 32.6 21.3"/><path d="M19.6 21.3C19.4 14 21 9.4 24 7.8 27 9.4 28.6 14 28.4 21.3" stroke-width="1.1"/></g><path d="M15.4 21.3C15.2 12.6 18.7 7.8 24 7.8S32.8 12.6 32.6 21.3" fill="none" stroke="#fff8e1" stroke-width="1" stroke-linecap="round" stroke-dasharray=".1 2.3"/><circle cx="24" cy="4.6" r="2.7" fill="url(#bmk)"/><path d="M16.6 24.2C9.5 22.6 3 26.6 3 32.4c0 5.4 4.6 9.4 10.6 11.2 1.6-6.2 2.6-12.6 3-19.4Z" fill="url(#bmk)"/><path d="M31.4 24.2C38.5 22.6 45 26.6 45 32.4c0 5.4-4.6 9.4-10.6 11.2-1.6-6.2-2.6-12.6-3-19.4Z" fill="url(#bmk)"/><path d="M24 23.6C31.6 27 31.8 38.6 24 44.2 16.2 38.6 16.4 27 24 23.6Z" fill="url(#bmk)"/><rect x="13.2" y="20.6" width="21.6" height="4" rx="1.8" fill="url(#bmk)"/><rect x="9.4" y="43.2" width="29.2" height="5.8" rx="2.2" fill="url(#bmk)"/></g><g fill="none" stroke="#8a6016" stroke-width=".6" stroke-linecap="round" opacity=".8"><path d="M24 26.5V42"/><path d="M14.8 26.2C10 27.5 6.8 31 8 36"/><path d="M33.2 26.2C38 27.5 41.2 31 40 36"/></g><circle cx="24" cy="46.1" r="1.5" fill="#3b4f9c"/><circle cx="16" cy="46.1" r="1.1" fill="#fff6dc"/><circle cx="32" cy="46.1" r="1.1" fill="#fff6dc"/></svg>';

function layout(lang, p, { title, desc, body, og, active, wide, bleed, share, shareText }) {
  const t = L[lang];
  const full = title ? `${title} | ${t.site}` : t.site;
  const navKeys = ['territories', 'elections', 'others', 'rabbis', 'map', 'connect', 'archive'];
  const cur = code(lang);
  const fonts = { ru: '&family=Noto+Serif:wght@400;500;700&family=Noto+Sans:wght@400;500;700', am: '&family=Noto+Serif+Ethiopic:wght@400;500;700&family=Noto+Sans+Ethiopic:wght@400;500;700' }[cur] || '';
  return `<!doctype html>
<html lang="${cur}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${INDEX ? `<link rel="canonical" href="https://gedoleitorah.com${url(lang, p)}">\n` : '<meta name="robots" content="noindex">\n'}${VERIFY}<title>${esc0(full)}</title>
<meta name="description" content="${esc0(desc || t.tagline)}">
<meta property="og:title" content="${esc0(title || t.site)}">
<meta property="og:description" content="${esc0(desc || t.tagline)}">
<meta property="og:site_name" content="${esc0(t.site)}">
<meta property="og:type" content="website">
<meta property="og:url" content="https://gedoleitorah.com${url(lang, p)}">
<meta property="og:image" content="https://gedoleitorah.com${og || `/img/share/${cur}.jpg?v=5`}">
<meta name="twitter:card" content="${og ? 'summary' : 'summary_large_image'}">
${SITE_LANGS.map(l => `<link rel="alternate" hreflang="${l.code}" href="https://gedoleitorah.com${urlFor(l.code, p)}">`).join('\n')}
<link rel="icon" href="/assets/icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@400;500;700&family=Heebo:wght@400;500;700${fonts}&display=swap">
<link rel="stylesheet" href="/assets/site.css">
</head>
<body class="${cur}">
<a class="skip" href="#main">${esc0(t.skip)}</a>
<header class="top">
  <div class="wrap toprow">
    <a class="brand" href="${url(lang)}">${BMARK}<span>${esc0(t.site)}</span></a>
    <details class="langs"><summary aria-label="${esc0(t.langLabel)}">${LANGS.find(l => l.code === cur).name}</summary><ul>${SITE_LANGS.filter(l => l.code !== cur).map(l => `<li><a href="${urlFor(l.code, p)}" hreflang="${l.code}" lang="${l.code}" dir="${l.dir}">${l.name}</a></li>`).join('')}</ul></details>
  </div>
  <nav class="wrap nav" aria-label="${esc0(t.navLabel)}">
    ${navKeys.map(k => `<a href="${url(lang, k + '/')}"${active === k ? ' aria-current="page"' : ''}>${esc0(t.nav[k])}</a>`).join('')}<a class="navsup" href="${url(lang, 'support/')}"${active === 'support' ? ' aria-current="page"' : ''}>${esc0(t.nav.support)}</a>
  </nav>
</header>
<main id="main" class="${bleed ? 'bleed' : 'wrap' + (wide ? ' wide' : '')}">
${body}
</main>
<footer class="foot"><div class="wrap">${share === false ? '' : shareRow(lang, p, shareText || (title ? `${title} | ${t.site}` : `${t.site}: ${desc || t.tagline}`), full)}<p>${esc0(t.footer)}</p><p><a href="${url(lang)}">${esc0(t.site)}</a> · gedoleitorah.com · <a href="${url(lang, 'questions/')}">${esc0(QA[lang].title)}</a> · <a href="${url(lang, 'about/')}">${esc0(ABOUT[lang].foot)}</a> · <a href="${url(lang, 'support/')}">${esc0(SUP[lang].foot)}</a></p>${siteBy(code(lang))}</div></footer>
${SHARE_JS}<script src="/assets/count.js" defer></script>
</body>
</html>
`;
}

// The small line at the foot: who built the site. The Hebrew and Spanish editions lead to the Hebrew and Spanish pages there.
const SITE_BY = {
  en: ['Site by', '', 'en'], he: ['בניית האתר:', 'he/', 'he'], es: ['Sitio creado por', 'es/', 'es'], fr: ['Site réalisé par', '', 'en'],
  ru: ['Создание сайта:', '', 'en'], yi: ['דער וועבזייטל איז געבויט דורך', '', 'en'], am: ['ድረ ገጽ ግንባታ፦', '', 'en'],
};
const siteBy = (lang) => { const [say, path, to] = SITE_BY[lang] || SITE_BY.en; return `<p class="siteby">${say} <a href="https://bestsiteforward.com/${path}" hreflang="${to}" rel="noopener"><bdi lang="en" dir="ltr">Best Site Forward</bdi></a></p>`; };

// ---------- pieces ----------
const paras = s => String(s).split('\n').filter(x => x.trim()).map(x => `<p>${esc(x)}</p>`).join('');
const quoteHe = s => `<blockquote class="q" lang="he" dir="rtl">${paras(s)}</blockquote>`;
const quoteEn = s => `<blockquote class="q${isRtl('en') ? '' : ' en'}" lang="${code('en')}" dir="${L.en.dir}">${paras(s)}</blockquote>`;
const quotes = (lang, he, en) => lang === 'he' ? quoteHe(he) : quoteEn(en) + `<details class="orig"><summary>${code('en') === 'yi' ? '' : 'עברית · '}${esc0(L.en.origLabel)}</summary>${quoteHe(he)}</details>`;
// words first said in Yiddish: the Yiddish edition shows them as spoken; every other edition shows its translation with the Yiddish beneath
const yiQuote = (lang, o) => { const y = `<blockquote class="q" lang="yi" dir="rtl"><p>${esc(o.yi)}</p></blockquote>`;
  return lang !== 'he' && code(lang) === 'yi' ? y : (lang === 'he' ? quoteHe(o.he) : quoteEn(o.en)) + `<details class="orig"><summary>${lang === 'he' ? '' : 'יידיש · '}${esc0(L[lang].yiOrig)}</summary>${y}</details>`; };
// a reported statement carries a line saying who reports it: shown above the words, and joined to them wherever the words travel alone
const leadOf = (lang, s) => (lang === 'he' ? s.he_lead : s.en_lead) || '';
const leadP = (lang, s) => leadOf(lang, s) ? `<p class="lead">${esc(leadOf(lang, s))}</p>` : '';
const said = (lang, s) => (leadOf(lang, s) ? leadOf(lang, s) + ' ' : '') + (lang === 'he' ? s.he : s.en);
const commChip = (lang, c) => `<span class="chip c-${c}">${esc(COMM[c][lang])}</span>`;
const collBadge = (lang, c) => `<a class="badge b-${c}" href="${url(lang, c + '/')}">${esc(collName(lang, c))}</a>`;

function together(lang, coll) {
  const ps = people.filter(p => p.coll === coll);
  const groups = COMMON.communities.map(c => ({ c, list: ps.filter(p => p.comm === c.id) })).filter(g => g.list.length);
  return `<section class="together"><h2>${esc(L[lang].together)}</h2><div class="groups">${groups.map(g => `
    <div class="group c-${g.c.id}"><h3><span class="count">${g.list.length}</span> ${esc(g.c[lang])}</h3>
    <p>${g.list.sort((a, b) => a.n - b.n).map(p => `<a href="${url(lang, 'rabbis/' + p.slug + '/')}">${esc(shortName(lang, p))}</a>`).join(' · ')}</p></div>`).join('')}</div></section>`;
}
// a name without its closing honorific, for lists, charts and page titles
const bare = s => String(s).replace(/\s*(זצוק״ל|זצ״ל)$/, '');
function shortName(lang, p) {
  if (p.coll === 'others') return p[lang].short;
  if (p.coll === 'territories') return p[lang].short;
  return bare(p[lang].name);
}

// ---------- pages ----------
// ---------- visual home: map + timeline ----------
const H = {
  he: {
    kicker: 'דעת תורה, בלשון אומריה',
    statR: 'רבנים', statC: 'חוגים וקהילות', statP: 'ערים', statK: 'יבשות',
    stone: {
      hint: 'געו באבן', open: 'פתיחת האבן: {n} פאות, רב אחד על כל פאה',
      kicker: 'האבן שבכתר', h: '{n} רבנים, פאה לכל אחד',
      upper: 'החצי העליון', lower: 'החצי התחתון', top: 'הפאה העליונה',
      topNote: 'נהרג על קידוש השם בשנת תש״א, קודם שנשאלו שתי השאלות',
      more: 'לדברים המלאים', prev: 'הקודם', next: 'הבא', auto: 'מסתובבת מעצמה', names: 'שמות על הפאות',
      aria: 'יהלום מלוטש בן {n} פאות. על כל פאה שמו של רב אחד.',
    },
    mapH: 'שתי שאלות. על כל אחת, תשובה אחת מכל קצות תבל',
    mapP: 'כל נקודה היא עיר שבה נולד אחד הרבנים או כיהן בה, וכל קו הוא דרכו של רב ממקום למקום. הצבע מסמן את החוג שלו. לחצו על נקודה.',
    colls: 'אוסף', zoomIn: 'הגדלה', zoomOut: 'הקטנה', all: 'הכול',
    tlH: 'ציר הזמן', tlP: 'מתי נאמרו הדברים, שנה אחר שנה. לחצו על דף כדי לקרוא אותו.',
    oldest: 'מהישן לחדש', newest: 'מהחדש לישן', undated: 'ללא תאריך',
    book1980: 'יוצא לאור ״גדולי תורה על החזרת שטחים״, ובו דברי תשעה־עשר רבנים:',
    pamph2009: 'יוצא לאור בירושלים הקונטרס ״זכרון בספר״, המקבץ את דברי הרבנים.',
    toRabbi: 'לדף הרב', close: 'סגירה', twoQ: 'שתי השאלות', fullMap: 'למפה המלאה',
    ctx: {
      1937: [['w', 'ועדת פיל מציעה לחלק את הארץ; הכנסיה הגדולה השלישית מתכנסת במרינבד']],
      1949: [['k', 'הבחירות לאספה המכוננת, הכנסת הראשונה (25 בינואר)']],
      1951: [['k', 'הבחירות לכנסת השנייה (30 ביולי)']],
      1955: [['k', 'הבחירות לכנסת השלישית (26 ביולי)']],
      1959: [['k', 'הבחירות לכנסת הרביעית (3 בנובמבר)']],
      1961: [['k', 'הבחירות לכנסת החמישית (15 באוגוסט)']],
      1965: [['k', 'הבחירות לכנסת השישית (2 בנובמבר)']],
      1967: [['w', 'מלחמת ששת הימים']],
      1977: [['k', 'הבחירות לכנסת התשיעית (17 במאי); אגודת ישראל מצטרפת לקואליציה']],
      1978: [['w', 'הסכמי קמפ דייוויד (ספטמבר)']],
      1979: [['w', 'הסכם השלום עם מצרים (מרץ)']],
      1982: [['w', 'הושלמה הנסיגה מסיני (אפריל)']],
      1988: [['k', 'הבחירות לכנסת השתים־עשרה (1 בנובמבר)']],
      1992: [['k', 'הבחירות לכנסת השלוש־עשרה (23 ביוני)']],
      2003: [['k', 'הבחירות לכנסת השש־עשרה (28 בינואר)']],
      2006: [['k', 'הבחירות לכנסת השבע־עשרה (28 במרץ)']],
      2009: [['k', 'הבחירות לכנסת השמונה־עשרה (10 בפברואר, ט״ז בשבט תשס״ט)']],
    },
  },
  en: {
    kicker: 'Da’at Torah, in their own words',
    statR: 'rabbis', statC: 'circles and communities', statP: 'cities', statK: 'continents',
    stone: {
      hint: 'Touch the stone', open: 'Open the stone: {n} facets, one rabbi on each',
      kicker: 'The stone from the crown', h: '{n} rabbis, one facet each',
      upper: 'Upper half', lower: 'Lower half', top: 'The top facet',
      topNote: 'Killed for the sanctification of G-d’s name in 1941, before either question was asked',
      more: 'Read the full statement', prev: 'Previous', next: 'Next', auto: 'Turns by itself', names: 'Names on the facets',
      aria: 'A cut diamond with {n} facets. Each facet carries the name of one rabbi.',
    },
    mapH: 'Two Questions. On Each, One Answer from Every Corner of the World',
    mapP: 'Each point is a city where one of the rabbis was born or served, and each line is a rabbi’s path from place to place. The color marks his circle. Tap a point.',
    colls: 'Collection', zoomIn: 'Zoom in', zoomOut: 'Zoom out', all: 'All',
    tlH: 'Timeline', tlP: 'When the words were said, year by year. Tap a page to read it.',
    oldest: 'Oldest first', newest: 'Newest first', undated: 'Undated',
    book1980: 'Gedolei Torah al Hachzarat Shetachim is published, with the words of nineteen rabbis:',
    pamph2009: 'The pamphlet Zichron BaSefer is published in Jerusalem, gathering the rabbis\u2019 words.',
    toRabbi: 'Open his page', close: 'Close', twoQ: 'The two questions', fullMap: 'Open the full map',
    ctx: {
      1937: [['w', 'The Peel Commission proposes partitioning the Land; the Third Knessia Gedola meets in Marienbad']],
      1949: [['k', 'Elections to the Constituent Assembly, the first Knesset (January 25)']],
      1951: [['k', 'Elections to the Second Knesset (July 30)']],
      1955: [['k', 'Elections to the Third Knesset (July 26)']],
      1959: [['k', 'Elections to the Fourth Knesset (November 3)']],
      1961: [['k', 'Elections to the Fifth Knesset (August 15)']],
      1965: [['k', 'Elections to the Sixth Knesset (November 2)']],
      1967: [['w', 'The Six-Day War']],
      1977: [['k', 'Elections to the Ninth Knesset (May 17); Agudath Israel joins the coalition']],
      1978: [['w', 'The Camp David Accords (September)']],
      1979: [['w', 'The peace treaty with Egypt (March)']],
      1982: [['w', 'The withdrawal from Sinai is completed (April)']],
      1988: [['k', 'Elections to the Twelfth Knesset (November 1)']],
      1992: [['k', 'Elections to the Thirteenth Knesset (June 23)']],
      2003: [['k', 'Elections to the Sixteenth Knesset (January 28)']],
      2006: [['k', 'Elections to the Seventeenth Knesset (March 28)']],
      2009: [['k', 'Elections to the Eighteenth Knesset (February 10; 16 Shevat 5769)']],
    },
  },
};
const usedPlaces = new Set(); people.forEach(p => { if (p.born) usedPlaces.add(p.born); p.served.forEach(s => usedPlaces.add(s)); });
const usedComms = COMMON.communities.filter(c => people.some(p => p.comm === c.id));
const plain = (lang, p) => bare(p[lang].name);
const thumbOf = p => p.sayings[0].scan ? `/img/zb/t/${p.sayings[0].scan}` : null;

function mapBlock(lang, full) {
  const t = L[lang], h = H[lang];
  const data = {
    rtl: isRtl(lang), places: Object.fromEntries([...usedPlaces].map(k => [k, { name: PLACES[k][lang], lat: PLACES[k].lat, lon: PLACES[k].lon }])),
    rabbis: people.map(p => ({ slug: p.slug, name: plain(lang, p), coll: p.coll, comm: p.comm, born: p.born, served: p.served, thumb: thumbOf(p), quote: said(lang, p.sayings[0]) })),
    comms: Object.fromEntries(usedComms.map(c => [c.id, c[lang]])),
    t: { servedHere: t.servedHere, bornHere: t.bornHere, fail: t.mapFail, pick: t.mapPick, base: url(lang) },
  };
  return `<section class="mapband" id="rmap" aria-label="${esc0(h.mapH)}">
  <div class="mapwrap">
    <div class="maphead"><h2>${esc(h.mapH)}</h2><p>${esc(h.mapP)}</p></div>
    <div id="rmap-legend" class="cbar" role="group">${usedComms.map(c => { const n = people.filter(p => p.comm === c.id).length; return `<button type="button" data-c="${c.id}" aria-pressed="true" style="flex-grow:${n};--cc:var(--c-${c.id})"><b>${n}</b> ${esc(c[lang])}</button>`; }).join('')}</div>
    <div class="mapgrid">
      <div class="mapbox"><svg id="rmap-svg" role="img" aria-label="${esc0(h.mapH)}"></svg>
        <div id="rmap-views" role="group">${Object.entries(t.views).map(([k, v]) => `<button type="button" data-v="${k}" aria-pressed="false">${esc(v)}</button>`).join('')}</div>
        <div class="zoombtns"><button type="button" id="rmap-in" aria-label="${esc0(h.zoomIn)}">+</button><button type="button" id="rmap-out" aria-label="${esc0(h.zoomOut)}">−</button></div>
      </div>
      <aside id="rmap-info" class="mapinfo" aria-live="polite"><p class="muted">${esc(t.mapPick)}</p></aside>
    </div>
    <div class="mapfoot"><div id="rmap-colls" role="group" aria-label="${esc0(h.colls)}"><button type="button" data-k="territories" aria-pressed="true">${esc(t.terrTitle)} · ${people.filter(p => p.coll === 'territories').length}</button><button type="button" data-k="elections" aria-pressed="true">${esc(t.elTitle)} · ${people.filter(p => p.coll === 'elections').length}</button><button type="button" data-k="others" aria-pressed="true">${esc(OTX[lang].title)} · ${people.filter(p => p.coll === 'others').length}</button></div>${full ? '' : `<a class="maplink" href="${url(lang, 'map/')}">${esc(h.fullMap)} ${arrow(lang)}</a>`}</div>
  </div>
</section>
<script>window.MAPDATA=${JSON.stringify(data)};</script>
<script src="https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js"></script>
<script src="/assets/map.js"></script>`;
}

// ---------- chart of lives, in the manner of a year-by-year chart ----------
const C = {
  he: {
    h: 'דור לדור: חייהם, זה לצד זה', p: 'כל פס הוא חייו של אחד הרבנים, מלידתו ועד פטירתו, בצבע החוג שלו. המעוין מסמן את השנה שבה אמר את דבריו. גללו לצדדים.',
    lg: ['חיי הרב', 'השנה שבה אמר את דבריו', 'דבריו נדפסו בספר (תש״מ)', 'שנת בחירות לכנסת', 'שנת שמיטה'],
    left: 'גלילה שמאלה', right: 'גלילה ימינה', hint: 'גללו לצדדים כדי לראות את כל השנים', elections: 'הבחירות לכנסת', shmita: 'שמיטה', jewish: 'עם ישראל והארץ', world: 'בעולם', rule: 'השלטון בארץ',
    eras: { ott: 'השלטון העות׳מאני', brit: 'השלטון הבריטי', lab: 'מפא״י, המערך והעבודה', lik: 'הליכוד', uni: 'ממשלות אחדות', kad: 'קדימה' },
    ev: [[1881, 'פרעות ברוסיה'], [1897, 'הקונגרס הציוני הראשון'], [1912, 'ייסוד אגודת ישראל'], [1917, 'הצהרת בלפור'], [1937, 'ועדת פיל מציעה חלוקה'], [1939, 'השואה', 1945], [1947, 'החלטת החלוקה באו״ם'], [1948, 'הקמת המדינה'],
      [1967, 'מלחמת ששת הימים'], [1973, 'מלחמת יום הכיפורים'], [1978, 'הסכמי קמפ דייוויד'], [1980, 'יוצא ״גדולי תורה על החזרת שטחים״', 0, 1], [1982, 'הושלמה הנסיגה מסיני'], [1993, 'הסכמי אוסלו'], [2005, 'הגירוש מגוש קטיף'], [2009, 'יוצא ״זכרון בספר״', 0, 1]],
    wv: [[1914, 'מלחמת העולם הראשונה', 1918], [1917, 'המהפכה ברוסיה'], [1929, 'המשבר הכלכלי הגדול'], [1939, 'מלחמת העולם השנייה', 1945], [1979, 'המהפכה באיראן'], [1989, 'נפילת חומת ברלין'], [1991, 'התפרקות ברית המועצות'], [2001, 'פיגועי 11 בספטמבר'], [2003, 'מלחמת עיראק']],
  },
  en: {
    h: 'Generation to Generation: Their Lives, Side by Side', p: 'Each bar is one rabbi’s life, from birth to passing, in the color of his circle. The diamond marks the year he spoke. Scroll sideways.',
    lg: ['A rabbi’s life', 'The year he spoke', 'His words printed in the 1980 book', 'Knesset election year', 'Shmita year'],
    left: 'Scroll left', right: 'Scroll right', hint: 'Scroll sideways to see all the years', elections: 'Knesset elections', shmita: 'Shmita', jewish: 'The Jewish people and the Land', world: 'In the world', rule: 'Rule in the Land',
    eras: { ott: 'Ottoman rule', brit: 'British rule', lab: 'Mapai, Alignment and Labor', lik: 'Likud', uni: 'Unity governments', kad: 'Kadima' },
    ev: [[1881, 'Pogroms in Russia'], [1897, 'First Zionist Congress'], [1912, 'Agudath Israel founded'], [1917, 'Balfour Declaration'], [1937, 'Peel Commission proposes partition'], [1939, 'The Holocaust', 1945], [1947, 'UN partition vote'], [1948, 'The State is declared'],
      [1967, 'Six-Day War'], [1973, 'Yom Kippur War'], [1978, 'Camp David Accords'], [1980, 'Gedolei Torah al Hachzarat Shetachim is published', 0, 1], [1982, 'Sinai withdrawal completed'], [1993, 'Oslo Accords'], [2005, 'Expulsion from Gush Katif'], [2009, 'Zichron BaSefer is published', 0, 1]],
    wv: [[1914, 'World War I', 1918], [1917, 'Russian Revolution'], [1929, 'The Great Depression begins'], [1939, 'World War II', 1945], [1979, 'Revolution in Iran'], [1989, 'Fall of the Berlin Wall'], [1991, 'Soviet Union dissolves'], [2001, 'September 11 attacks'], [2003, 'Iraq War']],
  },
};
const ELECTION_DATES = [[1949, 1], [1951, 7], [1955, 7], [1959, 11], [1961, 8], [1965, 11], [1969, 10], [1973, 12], [1977, 5], [1981, 6], [1984, 7], [1988, 11], [1992, 6], [1996, 5], [1999, 5], [2003, 1], [2006, 3], [2009, 2]];
const ERAS = [['ott', 1858, 1917.95], ['brit', 1917.95, 1948.37], ['lab', 1948.37, 1977.47], ['lik', 1977.47, 1984.7], ['uni', 1984.7, 1990.45], ['lik', 1990.45, 1992.53], ['lab', 1992.53, 1996.46], ['lik', 1996.46, 1999.51], ['lab', 1999.51, 2001.18], ['lik', 2001.18, 2005.9], ['kad', 2005.9, 2009.25]];
const GEM = { 'א': 1, 'ב': 2, 'ג': 3, 'ד': 4, 'ה': 5, 'ו': 6, 'ז': 7, 'ח': 8, 'ט': 9, 'י': 10, 'כ': 20, 'ך': 20, 'ל': 30, 'מ': 40, 'ם': 40, 'נ': 50, 'ן': 50, 'ס': 60, 'ע': 70, 'פ': 80, 'ף': 80, 'צ': 90, 'ץ': 90, 'ק': 100, 'ר': 200, 'ש': 300, 'ת': 400 };
function hebDeathYear(s) { // "נלב״ע י״ז טבת תש״ל" -> civil year
  const w = s.trim().split(/\s+/), last = w[w.length - 1];
  if (!/^ת[שר]/.test(last)) return null;
  const hy = 5000 + [...last].reduce((a, ch) => a + (GEM[ch] || 0), 0);
  return hy - (/תשרי|חשון|כסלו/.test(s) ? 3761 : 3760);
}
const HEB_DECADE = { 5620: 'תר״ך', 5630: 'תר״ל', 5640: 'תר״ם', 5650: 'תר״ן', 5660: 'תר״ס', 5670: 'תר״ע', 5680: 'תר״ף', 5690: 'תר״ץ', 5700: 'ת״ש', 5710: 'תש״י', 5720: 'תש״ך', 5730: 'תש״ל', 5740: 'תש״ם', 5750: 'תש״ן', 5760: 'תש״ס', 5770: 'תש״ע', 5780: 'תש״ף' };

const LIVES = people.map(p => {
  let b = null, d = null, s = null;
  if (p.coll === 'elections') {
    const it = EL.find(x => x.slug === p.slug), bio = it.en_bio;
    let m = /^(\d{4})–(\d{4})/.exec(bio);
    if (m) { b = +m[1]; d = +m[2]; }
    else {
      d = hebDeathYear(it.he_death); m = /Born (\d{4})/.exec(bio); if (m) b = +m[1];
      m = /Died (\d{4}), aged (\d+)/.exec(bio); if (m) b = +m[1] - +m[2];
    }
    s = it.year;
  } else {
    const m = /^(\d{4})–(\d{4})/.exec(p.he.when || ''); if (m) { b = +m[1]; d = +m[2]; }
    if (p.coll === 'others' || p.more) s = p.year; else if (p.sayings.some(x => x.n === 1)) s = 1978;
  }
  return { p, b, d, s, book: p.coll === 'territories' && !p.more };
});

function chart(lang) {
  const c = C[lang], t = L[lang], rtl = isRtl(lang), cw = { am: 9.4, ru: 6.6 }[code(lang)] || (rtl ? 6.1 : 5.9);
  const P = 8.5, Y0 = 1858, Y1 = 2022, PADE = 150, PADL = 26, RH = 19;
  const W = PADE + (Y1 - Y0) * P + PADL;
  const X = y => rtl ? W - PADE - (y - Y0) * P : PADE + (y - Y0) * P;
  const span = (a, b) => [Math.min(X(a), X(b)), Math.abs(X(b) - X(a))];
  const before = rtl ? 1 : -1;               // direction pointing to earlier years
  const anchorBefore = rtl ? 'start' : 'end', anchorAfter = rtl ? 'end' : 'start';
  const o = [], labels = [];
  let y = 0;
  // era band
  const eraY = y; y += 18;
  ERAS.forEach(([k, a, b]) => { const [x, w] = span(a, b); o.push(`<rect class="era era-${k}" x="${x.toFixed(1)}" y="${eraY}" width="${w.toFixed(1)}" height="16"><title>${esc0(c.eras[k])}</title></rect>`); if (w > c.eras[k].length * (cw + 0.3) + 8) o.push(`<text class="eral" x="${(x + w / 2).toFixed(1)}" y="${eraY + 12}" text-anchor="middle">${esc0(c.eras[k])}</text>`); });
  labels.push([eraY, c.rule, 'lane']);
  // scales
  const scaleY = y; y += 40;
  const gridTop = y;
  const grid = [];
  for (let hy = 5620; hy <= 5780; hy += 10) { const x = X(hy - 3761 + 0.72); o.push(`<text class="hy" x="${x.toFixed(1)}" y="${scaleY + 17}" text-anchor="middle">${rtl ? HEB_DECADE[hy] : hy}</text>`); }
  for (let cy = 1860; cy <= 2020; cy += 10) { const x = X(cy); o.push(`<text class="cy" x="${x.toFixed(1)}" y="${scaleY + 33}" text-anchor="middle">${cy}</text>`); grid.push(x); }
  const body = [];
  // community bands
  usedComms.forEach(cm => {
    const rows = LIVES.filter(l => l.p.comm === cm.id).sort((a, b) => (a.b || (a.s || a.d || 1980) - 70) - (b.b || (b.s || b.d || 1980) - 70));
    body.push(`<rect class="bandh" x="0" y="${y}" width="${W}" height="20" style="fill:var(--c-${cm.id})"/>`);
    labels.push([y, `${rows.length} · ${cm[lang]}`, 'band', cm.id]); y += 22;
    rows.forEach(l => {
      const cy0 = y + RH / 2, name = plain(lang, l.p), col = `var(--c-${cm.id})`, g = [];
      if (l.b && l.d) { const [x, w] = span(l.b, l.d + 0.99); g.push(`<rect class="life" x="${x.toFixed(1)}" y="${y + 3}" width="${w.toFixed(1)}" height="${RH - 6}" rx="3" style="fill:${col}"/>`); }
      else if (l.d && l.s) { g.push(`<path class="tail" d="M${X(l.s + 0.5).toFixed(1)},${cy0}L${X(l.d + 0.5).toFixed(1)},${cy0}" style="stroke:${col}"/><path class="tail" d="M${X(l.d + 0.5).toFixed(1)},${y + 4}v${RH - 8}" style="stroke:${col}"/>`); }
      const dia = (yr, cls) => { const x = X(yr + 0.5); return `<path class="${cls}" d="M${x.toFixed(1)},${y + 2.5}l6,7l-6,7l-6,-7z"/>`; };
      if (l.book) g.push(dia(1980, 'dia open'));
      if (l.s) g.push(dia(l.s, 'dia'));
      g.push(`<text class="nm" x="${(X((l.s || 1980) + 0.5) + before * 10).toFixed(1)}" y="${y + 13.5}" text-anchor="${anchorBefore}">${esc0(name)}</text>`);
      const tip = `${name}${l.b && l.d ? ` (${l.b}–${l.d})` : ''}`;
      body.push(`<a href="${url(lang, 'rabbis/' + l.p.slug + '/')}"><title>${esc0(tip)}</title><rect class="rowhit" x="0" y="${y}" width="${W}" height="${RH}"/>${g.join('')}</a>`);
      y += RH;
    });
    y += 6;
  });
  // elections row
  const elY = y; labels.push([elY + 2, c.elections, 'lane']); y += 26;
  const elCols = [];
  ELECTION_DATES.forEach(([yr, mo], i) => { const x = X(yr + (mo - 0.5) / 12); elCols.push(`<rect class="elcol" x="${(x - P / 2).toFixed(1)}" y="${gridTop}" width="${P}" height="${elY - gridTop + 24}"/>`); body.push(`<circle class="eln" cx="${x.toFixed(1)}" cy="${elY + 12}" r="8"/><text class="elt" x="${x.toFixed(1)}" y="${elY + 15.5}" text-anchor="middle">${i + 1}</text>`); });
  // shmita strip
  const shY = y; labels.push([shY - 1, c.shmita, 'lane']); y += 20;
  for (let hy = 5619; hy <= 5781; hy++) { const [x, w] = span(hy - 3761 + 0.72, hy - 3760 + 0.72); const sh = hy % 7 === 0; body.push(`<rect class="${sh ? 'shm on' : 'shm'}" x="${x.toFixed(1)}" y="${shY}" width="${w.toFixed(1)}" height="14"/>${sh ? `<text class="sht" x="${(x + w / 2).toFixed(1)}" y="${shY + 10.5}" text-anchor="middle">ש</text>` : ''}`); }
  // event lanes
  const lane = (title, evs, cls) => {
    const top = y; labels.push([top, title, 'lane']); y += 22;
    const rowsEnd = [];
    const placed = evs.map(([yr, txt, end, gold]) => {
      const x0 = X(yr + 0.5), wTxt = txt.length * cw + 14;
      const a = rtl ? x0 - wTxt : x0, b = rtl ? x0 : x0 + wTxt;
      let r = 0; while (rowsEnd[r] && rowsEnd[r].some(([p, q]) => a < q + 6 && b > p - 6)) r++;
      (rowsEnd[r] ||= []).push([a, b]);
      return { yr, txt, end, gold, r, x0 };
    });
    placed.forEach(e => {
      const ty = y + e.r * 17 + 12;
      if (e.end) { const [x, w] = span(e.yr, e.end + 0.99); body.push(`<rect class="dur ${cls}" x="${x.toFixed(1)}" y="${top + 12}" width="${w.toFixed(1)}" height="5"/>`); }
      body.push(`<path class="evl ${cls}" d="M${e.x0.toFixed(1)},${top + 17}V${ty - 3}h${-before * 6}"/><text class="evt${e.gold ? ' gold' : ''}" x="${(e.x0 - before * 9).toFixed(1)}" y="${ty}" text-anchor="${anchorAfter}">${esc0(e.txt)}</text>`);
    });
    y += rowsEnd.length * 17 + 10;
  };
  lane(c.jewish, c.ev, 'j'); lane(c.world, c.wv, 'w');
  const H = y + 4;
  const gridLines = grid.map(x => `<path class="grid" d="M${x.toFixed(1)},${gridTop}V${H}"/>`).join('');
  const svg = `<svg class="lchart" width="${W.toFixed(0)}" height="${H}" viewBox="0 0 ${W.toFixed(0)} ${H}" role="img" aria-label="${esc0(c.h)}">${elCols.join('')}${gridLines}${o.join('')}${body.join('')}</svg>`;
  const lab = labels.map(([top, txt, kind, id]) => `<span class="cl cl-${kind}" style="top:${top}px${id ? `;--cc:var(--c-${id})` : ''}">${esc(txt)}</span>`).join('');
  const lg = `<ul class="clegend"><li><i class="k-life"></i>${esc(c.lg[0])}</li><li><i class="k-dia"></i>${esc(c.lg[1])}</li><li><i class="k-open"></i>${esc(c.lg[2])}</li><li><i class="k-el"></i>${esc(c.lg[3])}</li><li><i class="k-sh">ש</i>${esc(c.lg[4])}</li>${['lab', 'lik', 'uni', 'kad'].map(k => `<li><i class="k-era era-${k}"></i>${esc(c.eras[k])}</li>`).join('')}</ul>`;
  return `<section class="wrap wide chartsec"><div class="tlhead"><div><h2>${esc(c.h)}</h2><p class="lede">${esc(c.p)}</p></div></div>
${lg}
<div class="cnav" dir="ltr"><button type="button" class="carrow" data-d="-1" aria-label="${esc0(c.left)}">◀</button><div class="ctrack" aria-hidden="true"><div class="cthumb"></div></div><button type="button" class="carrow" data-d="1" aria-label="${esc0(c.right)}">▶</button></div>
<div class="cscroll${rtl ? ' rtl' : ''}" id="cscroll" dir="ltr" tabindex="0" data-focus="${(X(1964) / W).toFixed(4)}"><div class="cinner" style="width:${W.toFixed(0)}px"><div class="clabels" dir="${t.dir}">${lab}</div>${svg}</div></div>
<div class="cnav" dir="ltr"><button type="button" class="carrow" data-d="-1" aria-label="${esc0(c.left)}">◀</button><div class="ctrack" aria-hidden="true"><div class="cthumb"></div></div><button type="button" class="carrow" data-d="1" aria-label="${esc0(c.right)}">▶</button></div>
${lg}</section>`;
}

function timeline(lang) {
  const t = L[lang], h = H[lang];
  const byYear = {};
  const add = (y, e) => (byYear[y] ||= []).push(e);
  const dlg = {};
  for (const it of EL) {
    const p = bySlug[it.slug];
    dlg[it.n] = { name: p[lang].name, title: p[lang].title, quote: lang === 'he' ? it.he_quote : it.en_quote, date: lang === 'he' ? it.he_date : it.en_date, img: `/img/zb/${it.scan}`, url: url(lang, 'rabbis/' + it.slug + '/'), comm: COMM[it.community][lang], c: it.community };
    add(it.year || 9999, { kind: 'el', n: it.n, p });
  }
  const decl = TR.opening.find(o => o.kind === 'decl');
  add(1937, { kind: 'doc', title: lang === 'he' ? decl.hhe : decl.hen, quote: lang === 'he' ? decl.he : decl.en });
  for (const p of people.filter(x => x.coll === 'others')) add(p.year, { kind: 'tr', s: { he_quote: p.sayings[0].he, en_quote: p.sayings[0].en }, p });
  for (const p of people.filter(x => x.more)) add(p.year, { kind: 'tr', s: { he_quote: said('he', p.sayings[0]), en_quote: said('en', p.sayings[0]) }, p });
  for (const s of TR.sayings) add(s.n === 1 ? 1978 : 1980, { kind: 'tr', s, p: people.find(x => x.coll === 'territories' && x.sayings.some(y => y.n === s.n)) });
  const years = [...new Set([...Object.keys(byYear).map(Number), ...Object.keys(h.ctx).map(Number)])].sort((a, b) => a - b);
  const elCard = e => `<button type="button" class="tcard c-${e.p.comm}" data-n="${e.n}"><img src="/img/zb/t/${e.p.sayings[0].scan}" alt="" loading="lazy" width="420" height="606"><span class="tn">${esc(plain(lang, e.p))}</span></button>`;
  const trCard = e => `<a class="tcard text c-${e.p.comm}" href="${url(lang, 'rabbis/' + e.p.slug + '/')}"><span class="tq" lang="${code(lang)}">${esc(lang === 'he' ? e.s.he_quote : e.s.en_quote)}</span><span class="tn">${esc(shortName(lang, e.p))}</span></a>`;
  const sections = years.map(y => {
    const es = byYear[y] || [], els = es.filter(e => e.kind === 'el'), trs = es.filter(e => e.kind === 'tr'), docs = es.filter(e => e.kind === 'doc');
    const ctx = (y !== 9999 && h.ctx[y] || []).map(c => `<p class="ctx ctx-${c[0]}">${esc(c[1])}</p>`).join('');
    const extra = y === 1980 ? `<p class="ctx ctx-w">${esc(h.book1980)}</p>` : y === 2009 ? `<p class="ctx ctx-k">${esc(h.pamph2009)}</p>` : '';
    return `<section class="yr${es.length ? '' : ' quiet'}${y === 9999 ? ' undated' : ''}"><h3 class="y"${y === 9999 ? ' aria-hidden="true"' : ''}>${y === 9999 ? '' : y}</h3><div class="ybody">${ctx}${extra}
      ${docs.map(d => `<a class="tdoc" href="${url(lang, 'territories/')}"><b>${esc(d.title)}</b><span lang="${code(lang)}">${esc(d.quote)}</span></a>`).join('')}
      ${trs.length ? `<div class="tgrid text">${trs.map(trCard).join('')}</div>` : ''}
      ${els.length ? `<div class="tgrid">${els.map(elCard).join('')}</div>` : ''}</div></section>`;
  }).join('');
  return `<section class="wrap wide tlsec"><div class="tlhead"><div><h2>${esc(h.tlH)}</h2><p class="lede">${esc(h.tlP)}</p></div>
    <div class="seg" role="group"><button type="button" id="tl-old" aria-pressed="true">${esc(h.oldest)}</button><button type="button" id="tl-new" aria-pressed="false">${esc(h.newest)}</button></div></div>
    <div class="tl" id="tl">${sections}</div></section>
<dialog id="tdlg" aria-labelledby="tdlg-name"><button type="button" class="dx" id="tdlg-x" aria-label="${esc0(h.close)}">×</button><div class="dgrid"><a id="tdlg-a" target="_blank" rel="noopener"><img id="tdlg-img" alt=""></a><div class="dtext"><span class="chip" id="tdlg-comm"></span><h3 id="tdlg-name"></h3><p class="ttl" id="tdlg-title"></p><blockquote class="q${isRtl(lang) ? '' : ' en'}" lang="${code(lang)}"><p id="tdlg-q"></p></blockquote><p class="src" id="tdlg-date"></p><a class="more" id="tdlg-url">${esc(h.toRabbi)} ${arrow(lang)}</a></div></div></dialog>
<script>window.TL=${JSON.stringify(dlg)};</script><script src="/assets/home.js"></script>`;
}

// The advertisement: a small page for other sites to show in a frame, with the stone turning in it.
// Its width decides its shape (a tall card when narrow, a band when wide); "?f=band" keeps it short on a phone.
let LAST_STONE = null;
const AD = {
  he: { k: 'gedoleitorah.com', h: 'מה פסקו גדולי התורה', p: '{n} רבנים, שתי שאלות: החזרת שטחים, והבחירות לכנסת. כל פאה באבן פותחת את דברי אחד הרבנים.', b: 'סובבו את האבן', aria: 'האבן: {n} רבנים, פאה לכל אחד. מסתובבת מעצמה.' },
  en: { k: 'gedoleitorah.com', h: 'What the Torah Leaders Ruled', p: '{n} rabbis, two questions: giving up land, and voting for the Knesset. Each facet opens one rabbi’s words.', b: 'Turn the stone', aria: 'The stone: {n} rabbis, one facet each. It turns by itself.' },
};
function adPage(lang, src) {
  const a = AD[lang], t = L[lang], N = people.length, q = '?s=' + src, n = x => x.replace('{n}', N);
  // Cyrillic and Ge'ez letters need their own faces, as on the site itself
  const fam = { ru: ['Noto+Serif:wght@500;700', 'Noto+Sans:wght@400;500;700', "'Noto Serif',", "'Noto Sans',"], am: ['Noto+Serif+Ethiopic:wght@500;700', 'Noto+Sans+Ethiopic:wght@400;500;700', "'Noto Serif Ethiopic',", "'Noto Sans Ethiopic',"] }[code(lang)] || ['', '', '', ''];
  const serif = `${fam[2]}"Frank Ruhl Libre","Times New Roman",serif`, sans = `${fam[3]}Heebo,"Segoe UI",Arial,sans-serif`;
  const st = JSON.parse(JSON.stringify(LAST_STONE)); st.d.forEach(d => { d.u += q; });
  return `<!doctype html>
<html lang="${code(lang)}" dir="${isRtl(lang) ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>${esc0(t.site)}</title><base target="_top">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@500;700&family=Heebo:wght@400;500;700${fam[0] ? `&family=${fam[0]}&family=${fam[1]}` : ''}&display=swap">
<style>
html,body{margin:0;height:100%}
body{overflow:hidden;color:#f1e9d6;font-family:${sans};background:radial-gradient(120% 90% at 34% 40%,#1c2c62 0%,#0d1530 48%,#060a1a 100%)}
a{color:inherit;text-decoration:none}
.gtbox{box-sizing:border-box;height:100%;display:flex;flex-direction:column;border:1px solid #b9923f;outline:1px solid rgba(227,191,98,.28);outline-offset:-5px}
.gtgem{flex:1 1 0;min-height:0}
#st-gem{display:block;width:100%;height:100%;cursor:grab;touch-action:pan-y}#st-gem.onfacet{cursor:pointer}#st-gem.dragging{cursor:grabbing}
.gttext{flex:none;display:flex;flex-direction:column;align-items:center;text-align:center;gap:7px;padding:0 18px 16px}
.gtk{margin:0;font-size:.68rem;letter-spacing:.16em;text-transform:uppercase;color:#e3bf62}
h1{margin:0;font:700 1.5rem/1.14 ${serif};color:#f6ead2;text-wrap:balance}
.gtp{margin:0;font-size:.9rem;line-height:1.42;color:#c9d0e8;max-width:34ch}
.gtnow{width:100%;min-height:4.9em;display:flex;flex-direction:column;gap:2px;font-size:.86rem;line-height:1.4;transition:opacity .28s ease;border-top:1px solid #2b3766;padding-top:8px;margin-top:2px}
.gtnow.swap{opacity:0}
#st-chip,#st-meta{display:none!important}
#st-name{font:700 .98rem/1.25 ${serif};color:#e9c877}
#st-quote{color:#dfe4f4;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;font-family:${serif}}
.gtbtn{display:inline-block;margin-top:4px;padding:8px 20px;border-radius:999px;font-weight:700;font-size:.93rem;color:#21160a;background:linear-gradient(#f3d98a,#d7aa43);box-shadow:0 1px 0 rgba(255,255,255,.35) inset,0 4px 14px rgba(0,0,0,.35)}
.gtbtn:hover{background:linear-gradient(#f8e3a2,#e0b651)}
.off{position:absolute;inset-inline-start:0;top:0;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
@media (min-width:540px){
  .gtbox{flex-direction:row;align-items:stretch}
  .gtgem{flex:0 0 42%}
  .gttext{flex:1 1 0;align-items:flex-start;text-align:start;justify-content:center;padding-block:12px;padding-inline:2px 22px;gap:6px}
  h1{font-size:1.62rem}.gtnow{min-height:0;flex:none}.gtp{max-width:none}
  #st-quote{min-height:2.8em}
  html.fit1 h1{font-size:1.34rem}html.fit1 .gtp{font-size:.82rem;line-height:1.34}html.fit1 .gttext{gap:4px}html.fit1 .gtbtn{padding:6px 18px;font-size:.88rem}
  html.fit2 #st-quote{min-height:1.4em;-webkit-line-clamp:1}
  html.fit3 .gtp{display:none}
}
@media (max-width:539px){html.band .gtp{display:none}html.band h1{font-size:1.35rem}html.band .gtnow{min-height:4.2em}}
@media (prefers-reduced-motion:reduce){.gtnow{transition:none}}
</style><script>if(/[?&]f=band/.test(location.search))document.documentElement.className='band'</script></head>
<body><div class="gtbox" id="stone">
<div class="gtgem"><canvas id="st-gem" tabindex="0" role="img" aria-label="${esc0(n(a.aria))}"></canvas></div>
<div class="gttext"><p class="gtk">${esc(a.k)}</p><h1><a href="${url(lang) + q}" data-k="ad">${esc(a.h)}</a></h1><p class="gtp">${esc(n(a.p))}</p>
<div class="gtnow" id="st-words" aria-live="off"><span id="st-chip"><i></i><span></span></span><span id="st-name"></span><span id="st-meta" hidden></span><span id="st-quote"></span></div>
<a class="gtbtn" href="${url(lang) + q}" data-k="ad">${esc(a.b)} ${arrow(lang)}</a></div>
</div>
<div class="off" aria-hidden="true"><a id="st-more" href="${url(lang) + q}" tabindex="-1"></a><button type="button" id="st-jewelbtn" tabindex="-1"></button><canvas id="st-jewel"></canvas><button type="button" id="st-auto" tabindex="-1"></button></div>
<script>
// A longer language may not fit the band at its full size: step the text down until it does.
(function(){var r=document.documentElement,t=document.querySelector('.gttext'),lv=['fit1','fit2','fit3'];
function fit(){lv.forEach(function(c){r.classList.remove(c)});for(var i=0;i<lv.length&&t.scrollHeight>t.clientHeight+1;i++)r.classList.add(lv[i])}
addEventListener('resize',fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);fit()})();
</script>
<script>window.STONE=${JSON.stringify(st).replace(/</g, '\\u003c')};</script><script src="/assets/diamond.js"></script>
</body></html>
`;
}

function home(lang) {
  const t = L[lang], h = H[lang];
  const card = (k, label, title, q, meta) => `<a class="qcard b-${k}" href="${url(lang, k + '/')}"><span class="qlabel">${esc(label)}</span><span class="qtitle">${esc(title)}</span><span class="qq">${esc(q)}</span><span class="qmeta">${esc(meta)}</span><span class="qgo">${esc(t.toCollection)} ${arrow(lang)}</span></a>`;
  // the stone: a facet for each rabbi, set in the crown of the Aron and shown full size under it
  const s = h.stone, N = people.length, nOf = x => x.replace('{n}', N);
  const cutq = (q, n) => { q = String(q).replace(/\s+/g, ' ').trim(); if (q.length <= n) return q; const c = q.slice(0, n); return c.slice(0, c.lastIndexOf(' ')).replace(/[\s,;:.…–-]+$/, '') + '…'; };
  const plainName = x => String(x).replace(/\s*(זצוק״ל|זצ״ל|הי״ד|שליט״א|זי״ע|ז״ל)$/, '');
  const stoneData = people.map(p => { const v = p[lang], nm = plainName(v.name);
    return { g: p.coll === 'elections' ? 'el' : p.coll === 'territories' ? 'tr' : 'ot', u: url(lang, `rabbis/${p.slug}/`), n: v.name, f: nm.includes(',') ? '' : nm, s: v.short ? plainName(v.short) : '', t: [v.title, p.coll === 'others' ? s.topNote : ''].filter(Boolean).join(' · '), q: cutq(said(lang, p.sayings[0]), lang === 'he' ? 210 : 250) }; });
  const cnt = g => stoneData.filter(d => d.g === g).length;
  // a symmetrical cut can leave one facet over in a half; it carries the name of that half's book and opens its collection
  const bookName = x => String(x).replace(/\s*\([^)]*\)\s*$/, '').replace(/^[\s״«»“”"]+|[\s״«»“”"]+$/g, '');
  stoneData.push({ g: 'bel', u: url(lang, 'elections/'), n: bookName(t.zbArchive), f: bookName(t.zbArchive), s: '', t: '', q: t.elMeta.replace('{n}', EL.length), m: t.toCollection },
    { g: 'btr', u: url(lang, 'territories/'), n: bookName(t.terrArchive), f: bookName(t.terrArchive), s: '', t: '', q: t.terrMeta, m: t.toCollection });
  const stoneFont = { ru: "'Noto Serif'", am: "'Noto Serif Ethiopic'" }[code(lang)];
  const STONE = { d: stoneData, font: `${stoneFont ? stoneFont + ',' : ''}'Frank Ruhl Libre',David,'Times New Roman',serif`,
    t: { upper: s.upper, lower: s.lower, el: t.elTitle, tr: t.terrTitle, top: s.top, more: s.more, arrow: arrow(lang) } };
  LAST_STONE = STONE;
  const stone = `<section class="stonestage" id="stone" hidden><div class="stonegrid">
<div class="stonehead"><p class="skick">${esc(s.kicker)}</p><h2>${esc(nOf(s.h))}</h2></div>
<div class="stonecv"><canvas id="st-gem" tabindex="0" role="img" aria-label="${esc0(nOf(s.aria))}"></canvas></div>
<div class="stonewords" id="st-words" aria-live="off"><span class="schip" id="st-chip"><i></i><span></span></span><h3 id="st-name"></h3><p class="smeta" id="st-meta"></p><p class="squote" id="st-quote"></p><a class="smore" id="st-more" data-k="stone-more" href="${url(lang, 'rabbis/')}">${esc(s.more)} ${arrow(lang)}</a></div>
<div class="stonebar"><ul class="slegend"><li><i class="sw-el"></i><b>${esc(t.elTitle)}</b><span>${esc(s.upper)} · ${cnt('el')}</span></li><li><i class="sw-tr"></i><b>${esc(t.terrTitle)}</b><span>${esc(s.lower)} · ${cnt('tr')}</span></li></ul>
<div class="sctl"><button type="button" id="st-auto" aria-pressed="true">${esc(s.auto)}</button></div></div>
</div></section>
<script>window.STONE=${JSON.stringify(STONE).replace(/</g, '\\u003c')};</script><script src="/assets/diamond.js"></script>`;
  const body = `<section class="heroband"><button type="button" class="jewel" id="st-jewelbtn" data-k="stone" aria-label="${esc0(nOf(s.open))}" hidden><canvas id="st-jewel"></canvas><img class="claws" src="/assets/keter-claws.svg?v=2" alt=""></button><div class="wrap wide hero2"><p class="kicker">${esc(h.kicker)}</p><h1>${esc(t.site)}</h1>
<div class="stats"><span><b>${people.length}</b> ${h.statR}</span><span><b>${usedComms.length}</b> ${h.statC}</span><span><b>${usedPlaces.size}</b> ${h.statP}</span><span><b>6</b> ${h.statK}</span></div></div></section>
${stone}
${mapBlock(lang, false)}
${chart(lang)}
${timeline(lang)}
<section class="wrap wide"><h2>${esc(h.twoQ)}</h2><div class="qcards">
${card('territories', t.q1, t.terrTitle, t.terrQ, t.terrMeta)}
${card('elections', t.q2, t.elTitle, t.elQ, t.elMeta.replace('{n}', EL.length))}
${card('others', OTX[lang].label, OTX[lang].title, OTX[lang].q, OTX[lang].meta)}
</div>
<div class="prose">${t.how.map(x => `<p>${esc(x)}</p>`).join('')}<p><a class="more" href="${url(lang, 'questions/')}">${esc(QA[lang].link)} ${arrow(lang)}</a></p></div></section>`;
  return layout(lang, '', { title: '', body, active: 'home', bleed: true });
}

function mapPage(lang) {
  const t = L[lang];
  return layout(lang, 'map/', { title: t.mapTitle, desc: t.mapLede, body: mapBlock(lang, true), active: 'map', bleed: true });
}

function territories(lang) {
  const t = L[lang];
  const th = Object.fromEntries(TR.themes.map(x => [x.id, x]));
  const open = TR.opening.map(o => {
    const note = lang === 'he' ? o.nhe : o.nen, bio = lang === 'he' ? o.bhe : o.ben;
    const src = o.p ? `${t.page} ${o.p}` : (lang === 'he' ? o.plhe : o.plen);
    return `<article class="doc"><h3>${esc(lang === 'he' ? o.hhe : o.hen)}</h3>${bio ? `<p class="note">${esc(bio)}</p>` : ''}${o.list ? `<ul class="members">${o.list.map(m => `<li>${esc(lang === 'he' ? m[0] : m[1])}</li>`).join('')}</ul>` : ''}${note ? `<p class="note">${esc(note)}</p>` : ''}${o.yi ? yiQuote(lang, o) : o.he ? quotes(lang, o.he, o.en) : ''}<p class="src">${esc(src)}</p></article>`;
  }).join('');
  const items = TR.sayings.map(s => {
    const p = people.find(x => x.coll === 'territories' && x.sayings.some(y => y.n === s.n));
    const note = lang === 'he' ? s.he_note : s.en_note;
    return `<li class="say" id="s${s.n}"><div class="saytop"><span class="num">${s.n}</span><span class="chip t-${s.theme}">${esc(th[s.theme][lang])}</span></div>
      ${quotes(lang, s.he_quote, s.en_quote)}
      <p class="who"><a href="${url(lang, 'rabbis/' + p.slug + '/')}">${esc(p[lang].name)}</a></p>
      <p class="src">${t.page} ${s.page}${s.appendix ? ` (${t.inAppendix})` : ''}${note ? ' · ' + esc(note) : ''}</p></li>`;
  }).join('');
  const moreItems = people.filter(p => p.more).map(p => { const s = p.sayings[0]; return `<li class="say" id="s${s.n}"><div class="saytop">${commChip(lang, p.comm)}</div>
      ${leadP(lang, s)}${quotes(lang, s.he, s.en)}
      <p class="who"><a href="${url(lang, 'rabbis/' + p.slug + '/')}">${esc(p[lang].name)}</a></p>
      <p class="src">${esc(lang === 'he' ? s.he_src : s.en_src)}</p></li>`; }).join('');
  const more = moreItems ? `<section><h2>${esc(t.terrMoreH)}</h2><p class="note">${esc(t.terrMoreP)}</p><ol class="sayings">${moreItems}</ol></section>` : '';
  const appx = `<section class="prose"><h2>${esc(t.appendixDocs)}</h2><ul>${TR.appendix_docs.map(d => `<li>${esc(d[lang])} (${t.page} ${d.p})</li>`).join('')}</ul></section>`;
  const body = `<header class="phead b-territories"><p class="qlabel">${esc(t.q1)}</p><h1>${esc(t.terrTitle)}</h1><p class="qq">${esc(t.terrQ)}</p><p class="srcline">${esc(t.terrSource)}</p><p class="tools"><a class="sb" href="${url(lang, 'territories/sheet/')}">${esc(t.sheet.link)}</a></p></header>
${together(lang, 'territories')}
<section><h2>${esc(t.opening)}</h2><div class="docs">${open}</div></section>
<section><h2>${esc(t.theSayings)}</h2><ol class="sayings">${items}</ol></section>
${more}
${appx}`;
  return layout(lang, 'territories/', { title: t.terrTitle, desc: t.terrQ, body, active: 'territories' });
}

function elections(lang) {
  const t = L[lang];
  const items = EL.map(it => {
    const p = bySlug[it.slug];
    return `<li class="say" id="s${it.n}"><div class="saytop"><span class="num">${it.no}</span>${commChip(lang, it.community)}</div>
      ${quotes(lang, it.he_quote, it.en_quote)}
      <p class="who"><a href="${url(lang, 'rabbis/' + it.slug + '/')}">${esc(p[lang].name)}</a><span class="ttl">${esc(p[lang].title)}</span></p>
      <p class="src">${esc(lang === 'he' ? it.he_date : it.en_date)} · <a href="/img/zb/${it.scan}" target="_blank" rel="noopener">${esc(t.origPage)}</a>${it.verify ? ` · <em>${esc(t.verify)}</em>` : ''}</p></li>`;
  }).join('');
  const body = `<header class="phead b-elections"><p class="qlabel">${esc(t.q2)}</p><h1>${esc(t.elTitle)}</h1><p class="qq">${esc(t.elQ)}</p><p class="srcline">${esc(t.elSource)}</p><p class="tools"><a class="sb" href="${url(lang, 'elections/sheet/')}">${esc(t.sheet.link)}</a></p></header>
${together(lang, 'elections')}
<section><h2>${esc(t.theSayings)}</h2><p class="note">${esc(t.elOrder)}</p><ol class="sayings">${items}</ol></section>`;
  return layout(lang, 'elections/', { title: t.elTitle, desc: t.elQ, body, active: 'elections', og: '/img/zb/00a.jpg' });
}

function others(lang) {
  const t = L[lang], x = OTX[lang];
  const items = people.filter(p => p.coll === 'others').map(p => { const s = p.sayings[0]; return `<li class="say" id="s${s.n}"><div class="saytop"><span class="num">${s.n}</span>${commChip(lang, p.comm)}</div>
      ${quotes(lang, s.he, s.en)}
      <p class="who"><a href="${url(lang, 'rabbis/' + p.slug + '/')}">${esc(p[lang].name)}</a><span class="ttl">${esc(p[lang].title)}</span></p>
      <p class="src">${esc(lang === 'he' ? s.he_src : s.en_src)}</p></li>`; }).join('');
  const body = `<header class="phead b-others"><p class="qlabel">${esc(x.label)}</p><h1>${esc(x.title)}</h1><p class="qq">${esc(x.q)}</p><p class="srcline">${esc(x.src)}</p></header>
<section><h2>${esc(t.theSayings)}</h2><ol class="sayings">${items}</ol></section>`;
  return layout(lang, 'others/', { title: x.title, desc: x.q, body, active: 'others' });
}

function placeList(lang, p) {
  const t = L[lang], out = [];
  if (p.born && PLACES[p.born]) out.push(`${t.born}${lang === 'he' ? '' : ' '}${esc(PLACES[p.born][lang])}`);
  if (p.served.length) out.push(`${t.served}${lang === 'he' ? '' : ' '}${p.served.map(s => esc(PLACES[s][lang])).join(lang === 'he' ? ', ' : ', ')}`);
  return out.length ? `<p class="places"><b>${t.places}:</b> ${out.join(' · ')}</p>` : '';
}

// the height of a JPEG, read from its header, so the page keeps its shape while the picture loads
function jpegHeight(file) {
  const b = fs.readFileSync(file);
  for (let i = 2; i < b.length - 9;) {
    if (b[i] !== 0xFF) { i++; continue; }
    const m = b[i + 1];
    if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) return b.readUInt16BE(i + 5);
    i += 2 + b.readUInt16BE(i + 2);
  }
  return 1080;
}

function rabbiPage(lang, p) {
  const t = L[lang], d = p[lang];
  const says = p.sayings.map(s => `<div class="say solo">${leadP(lang, s)}${quotes(lang, s.he, s.en)}<p class="src">${esc(lang === 'he' ? s.he_src : s.en_src)}${(lang === 'he' ? s.he_note : s.en_note) ? ' · ' + esc(lang === 'he' ? s.he_note : s.en_note) : ''} · <a href="${url(lang, p.coll + '/')}#s${s.n}">${esc(collName(lang, p.coll))}${p.more ? '' : ', ' + (s.no || s.n)}</a>${p.verify ? ` · <em>${esc(t.verify)}</em>` : ''}</p><p class="picrow"><button type="button" class="sb" data-k="pic" data-card="${esc0(said(lang, s))}" data-name="${esc0(bare(d.name))}" data-title="${esc0(d.title || '')}" data-site="${esc0(t.site)}"${s.scan ? ` data-img="/img/zb/p/${s.scan}"` : p.photo ? ` data-img="/img/ot/p/${p.photo.photo}"` : ''} data-file="${p.slug}-${code(lang)}${p.sayings.length > 1 ? '-' + (p.sayings.indexOf(s) + 1) : ''}">${esc(t.share.pic)}</button></p></div>`).join('');
  const links = p.links.length ? `<section class="links"><h2>${esc(t.sources)}</h2><ul>${p.links.map(l => `<li><a href="${esc0(l[1])}" target="_blank" rel="noopener">${esc(l[0])}</a></li>`).join('')}</ul></section>` : '';
  const ctx = d.context ? `<aside class="context"><b>${esc(t.note)}</b> ${esc(d.context)}</aside>` : '';
  const vd = VIDEOS[p.slug];
  const video = vd ? `<section class="video"><h2>${esc(t.video.h)}</h2><p>${esc(vd[lang])}</p><div class="player"><script src="https://embed.chabad.org/multimedia/mediaplayer/embedded/embed.js.asp?aid=${vd.aid}&amp;width=auto&amp;height=auto"></script></div><p class="src">${esc(t.video.credit)} <a data-k="video" href="${vd.page}" target="_blank" rel="noopener">${esc(t.video.watch)}</a></p></section>` : '';
  // a fuller life and the last words, where we have them from a printed source
  const lf = p.life, tx = f => lf[(lang === 'he' ? 'he_' : 'en_') + f];
  const yiPage = lang !== 'he' && code(lang) === 'yi';
  const lastQ = lf ? (yiPage
    ? `<blockquote class="q lastq" lang="yi" dir="rtl">${lf.yi_last.map(x => `<p>${esc(x)}</p>`).join('')}</blockquote>`
    : `<blockquote class="q lastq">${['last1', 'last2'].map(f => `<p>${esc(tx(f))}</p>`).join('')}</blockquote><details class="orig"><summary>${lang === 'he' ? '' : 'יידיש · '}${esc0(t.yiOrig)}</summary><blockquote class="q" lang="yi" dir="rtl">${lf.yi_last.map(x => `<p>${esc(x)}</p>`).join('')}</blockquote></details>`) : '';
  const life = lf ? `<section class="life"><h2>${esc(t.lifeH)}</h2>${['life1', 'life2', 'life3'].map(f => `<p>${esc(tx(f))}</p>`).join('')}</section>
<section class="lastwords"><h2>${esc(t.lastH)}</h2><p>${esc(tx('lastpre'))}</p>${lastQ}<p>${esc(tx('lastpost'))}</p><p class="src">${esc(tx('lifesrc'))}</p></section>` : '';
  const q0 = said(lang, p.sayings[0]);
  const shareText = `${bare(d.name)}:\n${q0.length > 260 ? q0.slice(0, 259).replace(/\s+\S*$/, '') + '…' : q0}`;
  const when = d.when ? `<p class="when">${esc(d.when)}</p>` : '';
  const scan = (p.sayings.find(s => s.scan) || {}).scan;
  const card = scan ? `<figure class="rcard"><a href="/img/zb/${scan}" target="_blank" rel="noopener" data-k="card"><img src="/img/zb/${scan}" alt="${esc0(bare(d.name))}" width="760" height="${jpegHeight(path.join(ROOT, 'img', 'zb', scan))}"></a><figcaption>${esc(t.origPage)}</figcaption></figure>` : p.photo ? `<figure class="rcard"><a href="/img/ot/${p.photo.photo}" target="_blank" rel="noopener" data-k="card"><img src="/img/ot/${p.photo.photo}" alt="${esc0(bare(d.name))}" width="482" height="${jpegHeight(path.join(ROOT, 'img', 'ot', p.photo.photo))}"></a><figcaption>${esc(lang === 'he' ? p.photo.he_photo : p.photo.en_photo)} <a href="${esc0(p.photo.photo_page)}" target="_blank" rel="noopener">Wikimedia Commons</a> · <a href="${esc0(p.photo.photo_license[1])}" target="_blank" rel="noopener">${esc(p.photo.photo_license[0])}</a></figcaption></figure>` : '';
  const body = `<p class="crumbs"><a href="${url(lang, 'rabbis/')}">${esc(t.allRabbis)}</a></p>
<div class="rtop${card ? ' hascard' : ''}">
<header class="rhead"><div class="badges">${collBadge(lang, p.coll)} ${commChip(lang, p.comm)}</div><h1>${esc(d.name)}</h1>${d.title ? `<p class="rtitle">${esc(d.title)}</p>` : ''}${when}</header>
${card}
<section class="bio">${d.fromBook ? `<p class="label">${esc(t.fromBook)}</p>` : ''}<p>${esc(d.bio)}</p>${placeList(lang, p)}</section>
${card ? `<section class="rsays">${says}</section>` : ''}
</div>
${p.more ? '' : ctx}
${card ? '' : `<section>${says}</section>`}
${p.more ? ctx : ''}
<div class="sharehere">${shareRow(lang, `rabbis/${p.slug}/`, shareText, `${bare(d.name)} | ${t.site}`)}</div><script src="/assets/card.js" defer></script>
${life}
${video}
${links}`;
  const first = p.sayings[0];
  return layout(lang, `rabbis/${p.slug}/`, { title: bare(d.name), desc: said(lang, first), body, active: 'rabbis', og: first.scan ? `/img/zb/t/${first.scan}` : null, share: false });
}

function rabbisIndex(lang) {
  const t = L[lang];
  const block = coll => {
    const ps = people.filter(p => p.coll === coll);
    return `<section class="rindex b-${coll}"><h2><a href="${url(lang, coll + '/')}">${esc(collName(lang, coll))}</a> <span class="count">${ps.length}</span></h2>
    ${COMMON.communities.map(c => { const l = ps.filter(p => p.comm === c.id).sort((a, b) => a.n - b.n); return l.length ? `<h3>${esc(c[lang])}</h3><ul class="rlist">${l.map(p => `<li><a href="${url(lang, 'rabbis/' + p.slug + '/')}"><span class="rn">${esc(bare(p[lang].name))}</span>${p[lang].title ? `<span class="rt">${esc(p[lang].title)}</span>` : ''}</a></li>`).join('')}</ul>` : ''; }).join('')}</section>`;
  };
  const body = `<header class="phead"><h1>${esc(t.nav.rabbis)}</h1><p class="lede">${esc(t.rabbisLede)}</p></header><div class="rcols">${block('territories')}${block('elections')}${block('others')}</div>`;
  return layout(lang, 'rabbis/', { title: t.nav.rabbis, body, active: 'rabbis', wide: true });
}

const CN = {
  he: { title: 'שתי שאלות, נקודת מפגש אחת',
    p1: 'האוסף הראשון באתר עוסק בשאלה אם מותר למסור חלק מארץ ישראל. האוסף השני עוסק בשאלה אם מותר להשתתף בבחירות לכנסת. אלה שתי שאלות נפרדות, ושתי קבוצות שונות של רבנים השיבו עליהן. אף רב אינו מופיע בשני האוספים, ואין לייחס לאיש מהם עמדה בשאלה שלא השיב עליה.',
    p1b: 'לרבני האתר לא הייתה דעה אחת על המדינה. הרב זוין, למשל, כותב ששלוש השבועות אינן אוסרות את מלחמות ישראל, בתשובה ל״גדול בתורה אחד״ שסבר שהן אוסרות. המשותף לרבני האוסף הראשון הוא הפסק עצמו: אדמה שבידי ישראל אסור למוסרה.',
    h0: 'מתנגדים למדינה, ואוסרים למסור את הארץ',
    p0: 'הפסק הזה אינו תלוי בדעתו של הרב על המדינה. כך כתבו רבנים מן האוסף הראשון עצמם:',
    q1: 'הנה זה ברור לכל מבין שאף מי שמתנגד לרעיון הציוני, כמו שרוב גדולי ישראל בזמן שעבר... ומי שאינו מקבל את הסברא שיש אצל כמה מבנ״י שכאילו ח״ו יש אתחלתא דגאולה וכדומה אלא אדרבא... שהוא חושך כפול ומכופל... ודאי שאין לזה שום קשר לשאלה הנז׳ שמשום פיקוח נפשות, ואפילו משום ספק ספיקא של סכנת נפשות הרי יש איסור מפורש בפוסקים ואין מערער ע״ז.',
    q2: 'כל ילד יודע שאין הערבים מבחינים בין יהודי מהישוב הישן לבין יהודי מן המחנה החילוני, ואם ח״ו תהא בידם האפשרות, ישמידו את כ״א, בין יהודי ׳נטורי קרתא׳ ובין יהודי ׳מזרחי׳ או ׳מפא״י׳... דעתי זו אינה קשורה כאמור לעמדה פוליטית כלשהי כי אם לדעת תורה: את השטחים אסור להחזיר כי זה יסכן אלפים מישראל.',
    p0b: 'וכך מוגדרת התקופה בספר ״דעת תורה״ של הרב שלום דב וולפא, המיוסד על שיחותיו של הרבי מליובאוויטש:',
    q3: 'הצלת נפשות — כן! אפשרות של לימוד תורה וקיום מצות מתוך מנוחה — כן! אבל האם ׳זו משהו׳ בכיוון הגאולה או התחלתה ע״י הקמת השלטון העצמי של היהודים בארה״ק — לא ולא! כי ברור הדבר שאין לזה שום שייכות לגאולה או לאתחלתא דגאולה.',
    c3: '״דעת תורה בעניני המצב בארץ הקדש״, פרק א׳, עמ׳ 24',
    p2: 'ושתי השאלות עצמן נפגשות בנקודה אחת: בבוחר עצמו.', h1: 'הבוחר שולח שליח',
    p3: 'הטיעון המרכזי של רבני ״זכרון בספר״ הוא השליחות. הנציג פועל בשם מי שבחר בו, ו[[שלוחו של אדם כמותו]]. מכאן שמי ששולח נציג לכנסת נעשה שותף למה שנעשה בה:',
    p4: 'יש שיענו ש[[אין שליח לדבר עבירה]]. אבל הרבנים האלה לא נשענו על השליחות בלבד. הם כתבו שהבוחר עצמו מודה בשלטון ונותן לו כוח, וזה מעשה שלו, לא של שלוחו:',
    h2: 'והכנסת מחליטה על הארץ', p5: 'רבני ״גדולי תורה על החזרת שטחים״ קבעו שאסור למסור שום חלק מארץ ישראל, ושאין לשום ממשלה רשות לעשות זאת:',
    p6: 'ממשלה שמוסרת שטח מקבלת את כוחה מהכנסת, והכנסת מקבלת את כוחה מהבוחרים. מי שמקבל את שני הפסקים יחד, שמסירת הארץ אסורה ושהבוחר שותף למעשי נציגיו, אינו יכול לראות בקולו עניין פרטי. זו מסקנה של מי שקורא את שני האוספים זה לצד זה, ולא דבריו של רב מסוים.',
    toTerr: 'להחזרת שטחים', toEl: 'לבחירות לכנסת' },
  en: { title: 'Two Questions, One Meeting Point',
    p1: 'The first collection on this site asks whether any part of the Land of Israel may be handed over. The second asks whether a Jew may take part in the Knesset elections. These are separate questions, answered by two different groups of rabbis. No rabbi appears in both collections, and none of them should be credited with a position on a question he did not answer.',
    p1b: 'The rabbis on this site did not share one view of the state. Rabbi Zevin, for one, writes that the Three Oaths do not forbid Israel\u2019s wars, in answer to \u201cone great Torah scholar\u201d who held that they do. What the rabbis of the first collection share is the ruling itself: land in Jewish hands may not be handed over.',
    h0: 'Opposing the state, and forbidding the surrender of land',
    p0: 'That ruling does not depend on a rabbi\u2019s view of the state. Rabbis of the first collection say so themselves:',
    q1: 'It is clear to anyone who understands that even one who opposes the Zionist idea, as most of the great rabbis of Israel did in times past\u2026 and who does not accept the notion held by some that this is, Heaven forbid, the beginning of the redemption, but holds on the contrary\u2026 that it is a doubled and redoubled darkness\u2026 certainly this has no connection to the question at hand. For on grounds of danger to life, even a doubt of a doubt of danger to life, there is an explicit prohibition in the poskim, and no one disputes it.',
    q2: 'Every child knows that the Arabs do not distinguish between a Jew of the old yishuv and a Jew of the secular camp, and if, Heaven forbid, they had the chance, they would destroy every one: a \u2018Neturei Karta\u2019 Jew, a \u2018Mizrachi\u2019 Jew or a \u2018Mapai\u2019 Jew alike\u2026 This view of mine, as I said, is tied to no political position, only to Da\u2019at Torah: the territories may not be returned, for that would endanger thousands of Jews.',
    p0b: 'And this is how the period is defined in Da\u2019at Torah, the book by Rabbi Shalom Dov Wolpo based on the talks of the Lubavitcher Rebbe:',
    q3: 'Rescue of lives: yes! The possibility of Torah study and keeping the mitzvot in tranquility: yes! But is this \u2018something\u2019 in the direction of the redemption, or its beginning, through the establishment of the Jews\u2019 own rule in the Holy Land? No and no! For it is clear that this has no connection to the redemption or to the beginning of the redemption.',
    c3: 'Da\u2019at Torah be\u2019Inyanei haMatzav be\u2019Eretz haKodesh, chapter 1, p. 24',
    p2: 'The two questions themselves meet at one point: the voter himself.', h1: 'The voter sends an agent',
    p3: 'The central argument of the Zichron BaSefer rabbis is agency. A representative acts in the name of those who chose him, and [[a person\u2019s agent is like himself]]. So whoever sends a representative to the Knesset becomes a partner in what is done there:',
    p4: 'Some will answer that [[there is no agency for a transgression]]. But these rabbis did not rest on agency alone. They wrote that the voter himself acknowledges the regime and gives it strength, and that is his own act, not his agent\u2019s:',
    h2: 'And the Knesset decides about the Land', p5: 'The rabbis of Gedolei Torah al Hachzarat Shetachim ruled that no part of the Land of Israel may be handed over, and that no government has the authority to do it:',
    p6: 'A government that hands over land draws its power from the Knesset, and the Knesset draws its power from the voters. Whoever accepts both rulings together, that handing over the Land is forbidden and that the voter is a partner in what his representatives do, cannot treat his vote as a private matter. That is the conclusion of a reader who sets the two collections side by side, not the words of any one rabbi.',
    toTerr: 'Giving up land', toEl: 'Knesset elections' },
};
function connect(lang) {
  const q = n => EL.find(x => x.n === n);
  const tq = n => TR.sayings.find(x => x.n === n);
  const pr = slug => url(lang, 'rabbis/' + slug + '/');
  const cite = (it, he) => `<p class="src"><a href="${pr(it.slug)}">${esc(he ? bySlug[it.slug].he.name : bySlug[it.slug].en.name)}</a>, ${esc(he ? it.he_date : it.en_date)}</p>`;
  const s14 = tq(14), nissim = people.find(p => p.coll === 'territories' && p.sayings.some(s => s.n === 14));
  const tp = key => people.find(p => p.coll === 'territories' && p.slug === TR.rabbis[key].slug);
  const tcite = (key, pg, he) => `<p class="src"><a href="${pr(tp(key).slug)}">${esc(bare(he ? tp(key).he.name : tp(key).en.name))}</a>, ${he ? 'עמ׳' : L.en.page} ${pg}</p>`;
  const sef41 = 'https://www.sefaria.org/Kiddushin.41b', sef42 = 'https://www.sefaria.org/Kiddushin.42b';
  const he = `
<h1>שתי שאלות, נקודת מפגש אחת</h1>
<p>האוסף הראשון באתר עוסק בשאלה אם מותר למסור חלק מארץ ישראל. האוסף השני עוסק בשאלה אם מותר להשתתף בבחירות לכנסת. אלה שתי שאלות נפרדות, ושתי קבוצות שונות של רבנים השיבו עליהן. אף רב אינו מופיע בשני האוספים, ואין לייחס לאיש מהם עמדה בשאלה שלא השיב עליה.</p>
<p>${esc(CN.he.p1b)}</p>
<h2>${esc(CN.he.h0)}</h2>
<p>${esc(CN.he.p0)}</p>
${quoteHe(CN.he.q1)}${tcite('trebnik', 69, true)}
${quoteHe(CN.he.q2)}${tcite('sawitzki', 76, true)}
<p>${esc(CN.he.p0b)}</p>
${quoteHe(CN.he.q3)}<p class="src">${esc(CN.he.c3)}</p>
<p>${esc(CN.he.p2)}</p>
<h2>הבוחר שולח שליח</h2>
<p>הטיעון המרכזי של רבני ״זכרון בספר״ הוא השליחות. הנציג פועל בשם מי שבחר בו, ו<a href="${sef41}?lang=he" target="_blank" rel="noopener">שלוחו של אדם כמותו</a>. מכאן שמי ששולח נציג לכנסת נעשה שותף למה שנעשה בה:</p>
${quoteHe(q(30).he_quote)}${cite(q(30), true)}
${quoteHe(q(31).he_quote)}${cite(q(31), true)}
<p>יש שיענו ש<a href="${sef42}?lang=he" target="_blank" rel="noopener">אין שליח לדבר עבירה</a>. אבל הרבנים האלה לא נשענו על השליחות בלבד. הם כתבו שהבוחר עצמו מודה בשלטון ונותן לו כוח, וזה מעשה שלו, לא של שלוחו:</p>
${quoteHe(q(19).he_quote)}${cite(q(19), true)}
<h2>והכנסת מחליטה על הארץ</h2>
<p>רבני ״גדולי תורה על החזרת שטחים״ קבעו שאסור למסור שום חלק מארץ ישראל, ושאין לשום ממשלה רשות לעשות זאת:</p>
${quoteHe(s14.he_quote)}<p class="src"><a href="${pr(nissim.slug)}">${esc(nissim.he.name)}</a>, עמ׳ ${s14.page}</p>
<p>ממשלה שמוסרת שטח מקבלת את כוחה מהכנסת, והכנסת מקבלת את כוחה מהבוחרים. מי שמקבל את שני הפסקים יחד, שמסירת הארץ אסורה ושהבוחר שותף למעשי נציגיו, אינו יכול לראות בקולו עניין פרטי. זו מסקנה של מי שקורא את שני האוספים זה לצד זה, ולא דבריו של רב מסוים.</p>
<p><a class="more" href="${url(lang, 'territories/')}">להחזרת שטחים ←</a> &nbsp; <a class="more" href="${url(lang, 'elections/')}">לבחירות לכנסת ←</a></p>
<p><a class="more" href="${url(lang, 'questions/')}">${esc(QA.he.link)} ←</a></p>`;
  const k = CN.en, link = (txt, href) => txt.replace('[[', `<a href="${href}" target="_blank" rel="noopener">`).replace(']]', '</a>');
  const en = `
<h1>${esc(k.title)}</h1>
<p>${esc(k.p1)}</p>
<p>${esc(k.p1b)}</p>
<h2>${esc(k.h0)}</h2>
<p>${esc(k.p0)}</p>
${quoteEn(k.q1)}${tcite('trebnik', 69, false)}
${quoteEn(k.q2)}${tcite('sawitzki', 76, false)}
<p>${esc(k.p0b)}</p>
${quoteEn(k.q3)}<p class="src">${esc(k.c3)}</p>
<p>${esc(k.p2)}</p>
<h2>${esc(k.h1)}</h2>
<p>${link(esc(k.p3), sef41)}</p>
${quoteEn(q(30).en_quote)}${cite(q(30), false)}
${quoteEn(q(31).en_quote)}${cite(q(31), false)}
<p>${link(esc(k.p4), sef42)}</p>
${quoteEn(q(19).en_quote)}${cite(q(19), false)}
<h2>${esc(k.h2)}</h2>
<p>${esc(k.p5)}</p>
${quoteEn(s14.en_quote)}<p class="src"><a href="${pr(nissim.slug)}">${esc(nissim.en.name)}</a>, ${L.en.page} ${s14.page}</p>
<p>${esc(k.p6)}</p>
<p><a class="more" href="${url(lang, 'territories/')}">${esc(k.toTerr)} ${arrow('en')}</a> &nbsp; <a class="more" href="${url(lang, 'elections/')}">${esc(k.toEl)} ${arrow('en')}</a></p>
<p><a class="more" href="${url(lang, 'questions/')}">${esc(QA.en.link)} ${arrow('en')}</a></p>`;
  return layout(lang, 'connect/', { title: lang === 'he' ? CN.he.title : CN.en.title, body: `<article class="prose long">${lang === 'he' ? he : en}</article>`, active: 'connect' });
}

function archive(lang) {
  const t = L[lang];
  const cap = f => {
    if (f === '00a') return t.cover; if (f === '00b') return t.titlePage; if (f === '43') return t.note43; if (f === '44') return t.back;
    const it = EL.find(x => x.n === +f); return `${it.no}. ${bare(lang === 'he' ? it.he_name : it.en_name)}`;
  };
  const files = ['00a', '00b', ...EL.map(x => String(x.n).padStart(2, '0')), '43', '44'];
  const grid = files.map(f => `<figure><a href="/img/zb/${f}.jpg" target="_blank" rel="noopener"><img src="/img/zb/t/${f}.jpg" alt="${esc0(cap(f))}" loading="lazy" width="420" height="606"></a><figcaption>${esc(cap(f))}</figcaption></figure>`).join('');
  const body = `<header class="phead"><h1>${esc(t.archiveTitle)}</h1><p class="lede">${esc(t.archiveLede)}</p></header>
<section><h2>${esc(t.zbArchive)}</h2><div class="scans">${grid}</div></section>
<section><h2>${esc(t.terrArchive)}</h2><p class="note">${esc(t.terrScans)}</p></section>`;
  return layout(lang, 'archive/', { title: t.archiveTitle, desc: t.archiveLede, body, active: 'archive', wide: true });
}

function questions(lang) {
  const a = QA[lang];
  const body = `<header class="phead"><h1>${esc(a.title)}</h1></header>
<article class="prose long qa">${a.items.map(it => `<h2>${esc(it.q)}</h2>${it.a.map(x => `<p>${esc(x)}</p>`).join('')}${it.connect ? `<p><a class="more" href="${url(lang, 'connect/')}">${esc(a.full)} ${arrow(lang)}</a></p>` : ''}`).join('')}</article>`;
  return layout(lang, 'questions/', { title: a.title, desc: a.items[0].a[0], body, active: 'questions' });
}

function about(lang) {
  const t = L[lang], a = ABOUT[lang];
  const body = `<header class="phead"><h1>${esc(a.title)}</h1></header>
<div class="prose"><p>${esc(a.p1)}</p>
<ul><li><a href="${url(lang, 'territories/')}">${esc(t.terrQ)}</a></li><li><a href="${url(lang, 'elections/')}">${esc(t.elQ)}</a></li></ul>
<p><a class="more" href="${url(lang, 'questions/')}">${esc(QA[lang].link)} ${arrow(lang)}</a></p>
<p>${esc(a.p2)} <a href="mailto:${CONTACT}" dir="ltr">${CONTACT}</a></p>
<h2>${esc(a.privacyH)}</h2><p>${esc(a.privacyP)}</p>
<p class="rights"><a href="mailto:${CONTACT}">${esc(a.rights.replace('{y}', String(new Date().getFullYear())))}</a></p></div>`;
  return layout(lang, 'about/', { title: a.title, desc: a.p1, body, active: 'about' });
}

function support(lang) {
  const t = L[lang], u = SUP[lang];
  const body = `<p class="thanks" id="thanks" hidden>${esc(u.thanks)}</p><script>if(/[?&]thanks=1/.test(location.search))document.getElementById('thanks').hidden=false</script>
<header class="phead"><h1>${esc(u.title)}</h1><p class="lede">${esc(u.lede)}</p></header>
<div class="prose"><p>${esc(u.p1)}</p><p>${esc(u.p2)}</p></div>
<div class="supgrid">
<section class="supcard"><h2>${esc(u.giveH)}</h2><p>${esc(u.giveP)}</p><p><a class="givebtn" data-k="paypal" href="${PAYPAL}" target="_blank" rel="noopener">${esc(u.giveBtn)}</a></p>${CARD ? `<p class="cardrow"><span>${esc(u.cardP)}</span> ${CARD_AMOUNTS.map(a => `<a class="sb" data-k="card-${a}" href="https://mordechaisones.com/give/gedoleitorah?a=${a}&amp;l=${code(lang)}" rel="nofollow">$${a}</a>`).join(' ')}</p>` : ''}<a class="qr" data-k="paypal" href="${PAYPAL}" target="_blank" rel="noopener"><img src="/img/paypal-qr.png" alt="${esc0(u.qrAlt)}" width="176" height="200" loading="lazy"></a></section>
<section class="supcard"><h2>${esc(t.share.h)}</h2><p>${esc(u.shareP)}</p>${shareRow(lang, '', `${t.site}: ${t.tagline}`, t.site)}</section>
</div>`;
  return layout(lang, 'support/', { title: u.title, desc: u.lede, body, active: 'support', share: false });
}

// A sheet to print and hand out: one collection, every statement in full, set small in two columns.
const SHEET_FIT = (() => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'sheet.json'), 'utf8')); } catch (e) { return {}; } })();
function sheet(lang, coll) {
  const t = L[lang], cur = code(lang), el = coll === 'elections';
  const entry = (name, title, he, en, no) => `<li><b>${no ? `<i>${no}</i> ` : ''}${esc(bare(name))}</b>${title ? ` <span>${esc(title)}</span>` : ''}<br>${esc(lang === 'he' ? he : en)}</li>`;
  const main = el ? EL.map(it => entry(bySlug[it.slug][lang].name, bySlug[it.slug][lang].title, it.he_quote, it.en_quote, it.no))
    : TR.sayings.map(s => { const p = people.find(x => x.coll === 'territories' && x.sayings.some(y => y.n === s.n)); return entry(p[lang].name, '', s.he_quote, s.en_quote, s.n); });
  const more = el ? [] : people.filter(p => p.more).map(p => entry(p[lang].name, p[lang].title, said('he', p.sayings[0]), said('en', p.sayings[0]), ''));
  const fonts = { ru: '&family=Noto+Serif:wght@400;700&family=Noto+Sans:wght@400;700', am: '&family=Noto+Serif+Ethiopic:wght@400;700&family=Noto+Sans+Ethiopic:wght@400;700' }[cur] || '';
  const size = (SHEET_FIT[cur] || {})[coll] || 8.4;
  const title = el ? t.elTitle : t.terrTitle;
  return `<!doctype html>
<html lang="${cur}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${esc0(`${title} | ${t.site}`)}</title>
<link rel="icon" href="/assets/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@400;700&family=Heebo:wght@400;700${fonts}&display=swap">
<link rel="stylesheet" href="/assets/site.css">
</head>
<body class="${cur} sheetpage" style="--fs:${size}pt">
<p class="sheetbar"><a href="${url(lang, coll + '/')}">${arrow(lang) === '→' ? '←' : '→'} ${esc(title)}</a><button type="button" class="sb" data-k="print" onclick="print()">${esc(t.sheet.print)}</button></p>
<main class="sheet">
<header><p class="ssite">${esc(t.site)} · gedoleitorah.com</p><h1>${esc(title)}</h1><p class="sq">${esc(el ? t.elQ : t.terrQ)}</p><p class="ssrc">${esc(el ? t.elSource : t.terrSource)}</p></header>
<ol class="scol">${main.join('')}</ol>
${more.length ? `<h2>${esc(t.terrMoreH)}</h2><ol class="scol">${more.join('')}</ol>` : ''}
<footer><p>${esc(t.sheet.more)}</p></footer>
</main>
<script src="/assets/count.js" defer></script>
</body>
</html>
`;
}

function notFound(lang) {
  return layout(lang, '', { title: '404', body: `<section class="prose"><h1>${esc(L[lang].notFound)}</h1><p><a href="${url(lang)}">${esc(L[lang].site)}</a></p></section>` });
}

// ---------- write ----------
const VER = Object.fromEntries(['site.css', 'map.js', 'home.js', 'diamond.js', 'count.js', 'card.js'].map(a => [a, require('crypto').createHash('md5').update(fs.readFileSync(path.join(ROOT, 'assets', a))).digest('hex').slice(0, 8)]));
const written = [];
function out(rel, html) {
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  html = html.replace(/\/assets\/(site\.css|map\.js|home\.js|diamond\.js|count\.js|card\.js)"/g, (m, a) => `/assets/${a}?v=${VER[a]}"`);
  fs.writeFileSync(f, rel.startsWith('en/') ? html.replace(/\bGod\b/g, 'G-d') : html);
  written.push(rel);
}
// ---------- translation packs ----------
// Every English string on the site is bound to a key. flatten() lists them with their Hebrew counterpart
// (i18n/source.json, what translators work from); applyPack() puts a translation into the English slots.
const B = [];
const bind = (key, he, obj, prop) => { if (typeof obj[prop] === 'string' && obj[prop]) B.push({ key, he: he || '', obj, prop, orig: obj[prop] }); };
const walk = (pre, en, he, skip) => { for (const k of Object.keys(en)) { const v = en[k], h = he == null ? undefined : he[k]; if (skip && skip(k, v)) continue; if (typeof v === 'string') { if (v.length > 1) bind(`${pre}.${k}`, typeof h === 'string' ? h : '', en, k); } else if (v && typeof v === 'object') walk(`${pre}.${k}`, v, h, skip); } };
walk('ui', L.en, L.he, k => ['dir', 'other', 'otherName'].includes(k));
walk('home', H.en, H.he); walk('support', SUP.en, SUP.he); walk('about', ABOUT.en, ABOUT.he); walk('qa', QA.en, QA.he); walk('ad', AD.en, AD.he, k => k === 'k'); Object.entries(VIDEOS).forEach(([k, v]) => bind(`video.${k}`, v.he, v, 'en')); walk('chart', C.en, C.he); walk('more', OTX.en, OTX.he); walk('connect', CN.en, CN.he);
COMMON.communities.forEach(c => bind(`comm.${c.id}`, c.he, c, 'en'));
Object.entries(PLACES).forEach(([k, v]) => { if (usedPlaces.has(k)) bind(`place.${k}`, v.he, v, 'en'); });
EL.forEach(it => ['name', 'title', 'quote', 'date', 'bio'].forEach(f => bind(`el.${it.n}.${f}`, it['he_' + f], it, 'en_' + f)));
TR.themes.forEach(x => bind(`tr.theme.${x.id}`, x.he, x, 'en'));
Object.entries(TR.rabbis).forEach(([k, r]) => ['name', 'short', 'bio', 'context'].forEach(f => bind(`tr.rabbi.${k}.${f}`, r['he_' + f], r, 'en_' + f)));
TR.sayings.forEach(x => ['quote', 'note'].forEach(f => bind(`tr.say.${x.n}.${f}`, x['he_' + f], x, 'en_' + f)));
{ let oi = 0; TR.opening.forEach(o => { const i = o.key || oi++; [['hen', 'hhe', 'title'], ['en', 'he', 'text'], ['nen', 'nhe', 'note'], ['ben', 'bhe', 'bio'], ['plen', 'plhe', 'place']].forEach(([e, h, f]) => bind(`tr.open.${i}.${f}`, o[h], o, e)); (o.list || []).forEach((m, j) => bind(`tr.open.${i}.member.${j}`, m[0], m, 1)); }); }
TR.appendix_docs.forEach((d, i) => bind(`tr.appx.${i}`, d.he, d, 'en'));
bind('tr.pending', TR.pending_bio.he, TR.pending_bio, 'en');
(TR.more || []).forEach(o => ['name', 'short', 'title', 'bio', 'lead', 'quote', 'src', 'context'].forEach(f => bind(`tr.more.${o.key}.${f}`, o['he_' + f], o, 'en_' + f)));
OT.forEach(o => ['name', 'short', 'title', 'bio', 'quote', 'src', 'photo', 'life1', 'life2', 'life3', 'lastpre', 'last1', 'last2', 'lastpost', 'lifesrc'].forEach(f => bind(`more.${o.slug}.${f}`, o['he_' + f], o, 'en_' + f)));
const flatten = () => B.map(b => ({ k: b.key, he: b.he, en: b.orig }));
function applyPack(pack, dir) { const missing = []; B.forEach(b => { const v = pack[b.key]; if (typeof v === 'string' && v.trim()) b.obj[b.prop] = v; else { b.obj[b.prop] = b.orig; missing.push(b.key); } }); L.en.dir = dir; return missing; }
function restore() { B.forEach(b => { b.obj[b.prop] = b.orig; }); L.en.dir = 'ltr'; }

if (process.argv.includes('--source')) {
  fs.mkdirSync(path.join(ROOT, 'i18n'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'i18n', 'source.json'), JSON.stringify(flatten(), null, 1));
  console.log(`Wrote i18n/source.json with ${B.length} strings.`); process.exit(0);
}
const packOf = c => { const f = path.join(ROOT, 'i18n', c + '.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null; };
// A language goes on the site only once its pack has passed independent review and is listed in i18n/published.json.
const PUBLISHED = JSON.parse(fs.readFileSync(path.join(ROOT, 'i18n', 'published.json'), 'utf8'));
const SITE_LANGS = LANGS.filter(l => l.code === 'he' || l.code === 'en' || (PUBLISHED.includes(l.code) && packOf(l.code)));
// The advertisement page of a language is made only once every line of it has been translated.
let AD_OK = true;
function buildLang(lang, pre) {
  out(pre + 'index.html', home(lang));
  out(pre + 'territories/index.html', territories(lang));
  out(pre + 'elections/index.html', elections(lang));
  out(pre + 'others/index.html', others(lang));
  out(pre + 'rabbis/index.html', rabbisIndex(lang));
  for (const p of people) out(pre + `rabbis/${p.slug}/index.html`, rabbiPage(lang, p));
  out(pre + 'map/index.html', mapPage(lang));
  out(pre + 'connect/index.html', connect(lang));
  out(pre + 'archive/index.html', archive(lang));
  out(pre + 'support/index.html', support(lang));
  out(pre + 'about/index.html', about(lang));
  out(pre + 'questions/index.html', questions(lang));
  // The page is called "stone", and nothing in it is named "ad": browsers' advertisement blockers refuse frames and
  // hide buttons by such names (the English page stays at its first address too, for pages that still frame it there).
  if (AD_OK) out(pre + 'stone/index.html', adPage(lang, 'jhn'));
  if (pre === 'en/') out(pre + 'ad/index.html', adPage(lang, 'jhn'));
  out(pre + 'territories/sheet/index.html', sheet(lang, 'territories'));
  out(pre + 'elections/sheet/index.html', sheet(lang, 'elections'));
}
buildLang('he', ''); buildLang('en', 'en/');
for (const l of SITE_LANGS.filter(l => l.code !== 'he' && l.code !== 'en')) {
  const missing = applyPack(packOf(l.code), l.dir); CUR = l.code; AD_OK = !missing.some(k => k.startsWith('ad.'));
  buildLang('en', l.code + '/');
  CUR = null; AD_OK = true; restore();
  if (missing.length) console.log(`${l.code}: ${missing.length} strings missing, shown in English (first: ${missing.slice(0, 5).join(', ')})`);
}
out('404.html', notFound('he'));
out('admin/index.html', `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Admin</title><meta http-equiv="refresh" content="0;url=${COUNT}"><p><a href="${COUNT}">Admin</a></p>`);
// When the site is opened to search engines, they are handed the list of pages too.
if (INDEX) {
  const pages = written.filter(f => f.endsWith('index.html') && !/(^|\/)(admin|sheet|ad|stone)\//.test(f)).map(f => 'https://gedoleitorah.com/' + f.replace(/index\.html$/, ''));
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(u => `<url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);
  fs.writeFileSync(path.join(ROOT, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: https://gedoleitorah.com/sitemap.xml\n');
}
console.log(`Wrote ${written.length} pages; ${people.length} rabbis.`);
