# Review brief: independent check of 13 strings on Rav Elchanan Wasserman's page

You are the independent reviewer. Someone else translated these strings. You have not seen their notes and should not
look for them. Find and fix every error before the text is published.

Read first:
- `/home/claude/gedoleitorah/i18n/BRIEF.md` and `/home/claude/gedoleitorah/i18n/LIFE.md`: the rules the translator was given. They bind you too.
- `/home/claude/gedoleitorah/i18n/tmp-delta/delta.json`: the 13 items, each with `k`, `he`, `en`, `status`.
- `/home/claude/gedoleitorah/i18n/<code>.json`: the pack. **Correct it in place.** Touch only these 13 keys.

For each key compare the translation with its Hebrew and English and ask:
1. **Meaning.** Nothing added, dropped, softened or sharpened.
2. **The last words (`last1`, `last2`).** Compare them with the Yiddish original printed in LIFE.md, sentence by sentence.
   These are a martyr's last words: they must be exact and plain. "the Ninth Fort" as he said it; "pigul" kept as a term.
   In the Yiddish pack they must equal the printed Yiddish letter for letter.
3. **Facts.** Every Hebrew year, civil year, date, name and place is present and correct.
4. **Language.** Correct and natural for an educated Orthodox reader; right register and orthography for this language.
5. **Consistency.** Names, places and terms as the pack already writes them. In `bio`, the unchanged part still reads as before.
6. **Mechanics.** No outer quotation marks on `last1`/`last2`; the pack's inner quotation marks for the words quoted inside;
   the headings short.

`node /home/claude/gedoleitorah/i18n/check.js <code>` must print `OK: 688 of 688 strings.` when you finish.
Do not edit any other file. Do not run the site build. Do not use git.

Report in under 150 words: which keys you changed and why (old text, new text), anything you could not settle,
and your verdict: fit to publish?

## Three points already known (the English was corrected after the translators finished; make the pack agree)
- `life3`: the verse quoted is Exodus 23:8, יעוור פקחים: a bribe "blinds the clear-sighted" (not "the eyes of the wise").
- `last1`: מסתמא is "presumably" (the English first said "it seems").
- `last2`: the Nachem words are addressed to G-d: "With fire You set her ablaze (הצתה), and with fire You will rebuild her."
  "Set ablaze / burned", not merely "destroyed". Where the language marks address to G-d (capital pronoun), mark it.
Also: in `last1` the Yiddish has no word for "and so" before "we will save". Either reading is acceptable
("...better offerings if we repent, and so we will save..." or "...better offerings; if we repent, we will save...");
do not change the translation over this alone.
