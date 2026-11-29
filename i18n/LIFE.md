# Translator brief: Rav Elchanan Wasserman's page (13 strings)

Read `/home/claude/gedoleitorah/i18n/BRIEF.md` first: the rules every translator of this site was given. They bind you.

## What these strings are
The page of Rabbi Elchanan Wasserman (killed in Kovno in 1941) is getting a portrait, a fuller life and his last words.
The items are in `/home/claude/gedoleitorah/i18n/tmp-delta/delta.json`, each with `k`, `he` (Hebrew), `en` (English), `status`.

- `ui.lifeH`, `ui.lastH`: two section headings, "His life" and "His last words". Short.
- `ui.yiOrig`: the label of a fold-out that shows the Yiddish original of the last words. Short.
- `more.elchanan-wasserman.bio`: the short biography line. The pack already has it; ONLY ITS ENDING CHANGED
  (two more works are named; the day of his death is given; "near Kovno ... together with his students"). Keep the pack's
  existing wording for the unchanged part and redo the ending.
- `more.elchanan-wasserman.photo`: the credit under the portrait. It is cut from a photograph of a memorial street sign;
  the photographer is Dr. Avishai Teicher (Hebrew: ד״ר אבישי טייכר). "Straightened and retouched" says what was done to the picture.
  Two links follow it on the page ("Wikimedia Commons" and "CC BY 3.0"); do not add those words.
- `life1`, `life2`, `life3`: three paragraphs summarizing his life from his son's account. Plain, sober narrative prose.
- `lastpre`: the lines before his last words. `lastpost`: the line after. `lifesrc`: the source line (small print).
- `last1`, `last2`: HIS LAST WORDS, two paragraphs. He spoke them in Yiddish. The Yiddish, as printed, is:

  1. אין הימעל, מסתמא, האלט מען אונז פאר צדיקים, ווייל מען וויל דאך אז מען זאל מכפר זיין מיט אונזערע גופים פאר דעם כלל ישראל. דארפן מיר טאקע תשובה טאן יעצט, גלייך אויפן ארט. די צייט איז קורץ, דער ניינטער פארט איז נאהענט. דארפן מיר אין זינען האבען אז מיר וועלען זיין בעסערע קרבנות אויב מיר וועלען תשובה טאן וועלען מיר אפראטעווען אונזערע אמעריקאנער ברידער און שוועסטער.

  2. זאל חלילה ניט אריינפאלען ביי קיינעם אין מוח א פסול׳ע מחשבה וואס איז פיגול און מאכט פסול דעם קרבן. מיר זיינען איצט מקיים די גרעסטע מצוה. באש הצתה ובאש אתה עתיד לבנותה, דאס פייער וואס ברענט אונזערע גופים, איז דאס פייער וואס וועט צוריק אויפריכטען דאס אידישע פאלק.

  Translate from the Yiddish, using the Hebrew and English in the delta as aids. Be exact: add nothing, soften nothing,
  explain nothing. "the Ninth Fort" stays as he said it. "pigul" is the halachic term for an offering made unfit by a
  wrong intention: keep the term (in this language's usual spelling of Hebrew terms) as the English does.
  The words quoted inside (“With fire you destroyed her, and with fire you will rebuild her”) are from the Nachem prayer
  of Tisha B'Av; set them in this pack's inner quotation marks. No quotation marks around the whole paragraph.

  **Yiddish pack only:** `last1` and `last2` must be the two Yiddish paragraphs above, copied letter for letter, in
  their printed spelling (do not respell them). Everything else in the Yiddish pack follows the pack's Hasidic spelling.

## Rules for this batch
- Names of people, places, yeshivas and books: write them as the pack already writes them wherever it does (search the
  pack: Baranovich, Brisk, Radin, Chafetz Chaim, Agudath Israel, Kovetz Shiurim, Ohel Torah, Kovno). New names
  (Telz, Boisk, Salant, Amtchislav, Smilovitz, Trok, Semilishok; Gordon, Shkop, Soloveitchik, Atlas, Baranchik, Oshry)
  follow the same habits of spelling.
- Every Hebrew year (5635, 5650 ...) and every civil year and date must be there, unchanged. The checker compares civil years.
- "G-d" follows BRIEF.md.
- The form of address and register the pack already uses.

## How to deliver
Edit `/home/claude/gedoleitorah/i18n/<code>.json` in place: add the 12 new keys and replace the `bio` key. Touch nothing else.
Other translators are editing the other language files in the same folder at the same time.
`node /home/claude/gedoleitorah/i18n/check.js <code>` must print `OK: 688 of 688 strings.`
Do not edit any other file. Do not run the site build. Do not use git.

Report in under 150 words: the keys you were unsure of and what you chose; anything in the source that looks wrong.
