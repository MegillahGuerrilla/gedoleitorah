# Translation brief: 22 new or changed strings (source lines under the sayings)

The site gedoleitorah.com carries what leading rabbis said on giving up land. Each of the twenty sayings from the book
Gedolei Torah al Hachzarat Shetachim (Bnei Brak, 1980) now gets one line under it saying where it comes from.
Only the strings in `/home/claude/gedoleitorah/i18n/tmp-delta/delta.json` need work. Each item has `k`, `he`, `en` and
`status`: `new` (not in the pack yet) or `changed` (the pack holds a translation of the OLD text, given as `old_en` /
`old_he`; replace it with a translation of the new text).

Everything in `/home/claude/gedoleitorah/i18n/BRIEF.md` binds you. Read it first. In addition:

- **Edit the pack in place** (`/home/claude/gedoleitorah/i18n/<code>.json`): add the new keys, replace the changed ones,
  leave every other key exactly as it is. The file stays one flat JSON object.
  `node /home/claude/gedoleitorah/i18n/check.js <code>` must print `OK: 676 of 676 strings.`
- **What the strings are.**
  - `tr.say.N.note` (N = 1..20): a short source line shown under saying N: the book, journal, letter or occasion the
    words come from, with its date. Plain, factual, no added words. Several are identical in the source
    (7 and 13; 9, 17 and 18): translate identical lines identically.
  - `tr.rabbi.yosef.context`: a note beside Rav Ovadia Yosef's name. It replaces an older note. It says the book prints
    a summary given by his office's spokesman; that the question turns on danger to life (pikuach nefesh); that if the
    heads of the army together with the government find that returning territory endangers lives, halacha forbids it;
    and that a newspaper reported he led about a thousand people at the Western Wall against the withdrawal from Sinai.
    Translate exactly that, no more.
  - `tr.rabbi.klausner.bio`: one line about Rabbi Klausner: he taught (as a ר״מ, a Talmud lecturer in a yeshiva) in
    Kiryat Malachi.
- **Stay consistent with the pack.** Before translating, look up how the pack already renders: dates (Hebrew date first,
  civil date in brackets; see `ui.elSource`, `tr.say.*`, `tr.more.*`), Hebrew month names, "responsa/responsum",
  "halacha", "pikuach nefesh"/danger to life, "giving up/returning territory" (`ui.terrTitle`), the Western Wall,
  Sinai, the Six-Day War, Agudath Israel, Jerusalem, Rav Ovadia Yosef's name (`tr.rabbi.yosef.*`), and the way book
  and journal titles are written (transliterated in your language's usual way, as `ui.terrSource` does).
- **Titles of works and journals** are names, not words to translate: Minchat Yehuda VeYerushalayim, Dvar Yehoshua,
  Yaskil Avdi, HaPardes, Tzofar, Torah Shebe'al Peh (an annual volume of lectures; the conference has the same name),
  Algemeiner Journal, Diglenu, Shearim. Mossad HaRav Kook is an institution in Jerusalem. Yarchei Kallah is a
  Torah-study gathering. Elon Moreh is a settlement. In Yiddish keep Hebrew-origin titles in Hebrew letters.
- **Dates and numbers stay exactly**: every Hebrew year, civil year, day and section number in the English must be in
  your translation. Where the English gives a civil day ("December 22, 1967"), keep the day.
- `tr.say.19.note`: "as a layman, not as a halachic authority" renders the Hebrew כבעל בית ולא כפוסק: a householder,
  an ordinary Jew, not one who issues rulings.
- `tr.say.8.note`: the quoted words "with full attention" are the Prime Minister's; keep them in your language's
  quotation marks as the pack uses them.

Do not edit any other file. Do not run the site build. Do not use git.

Report back in under 150 words: the keys you were unsure of, and anything in the source that looked wrong.
