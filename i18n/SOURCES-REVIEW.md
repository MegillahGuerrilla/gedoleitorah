# Review brief: independent check of 22 new or changed strings (source lines under the sayings)

You are the independent reviewer. Someone else translated these strings. You have not seen their notes and should not
look for them. Find and fix every error before the text is published beside the words of leading rabbis.

Read first:
- `/home/claude/gedoleitorah/i18n/BRIEF.md` and `/home/claude/gedoleitorah/i18n/SOURCES.md`: the rules the translator
  was given. They bind you too.
- `/home/claude/gedoleitorah/i18n/tmp-delta/delta.json`: the 22 items, each with `k`, `he`, `en`, `status`.
- `/home/claude/gedoleitorah/i18n/<code>.json`: the pack. **Correct it in place.** Touch only these 22 keys.

For each key compare the translation with its Hebrew and English and ask:
1. **Meaning.** Nothing added, dropped, softened or sharpened. `tr.rabbi.yosef.context` must translate the NEW text,
   not the old, and must not say more than the source about what is permitted or forbidden.
2. **Facts.** Every date (Hebrew year, civil year, day), section number, place and title is present and correct.
3. **Language.** Correct and natural for an educated Orthodox reader; right register and orthography for this language.
4. **Consistency.** Identical source lines (7 and 13; 9, 17 and 18) are identical in translation. Dates, month names,
   titles and terms are written as the pack already writes them.
5. **Mechanics.** No outer quotation marks; the pack's own quotation marks around the quoted words in `tr.say.8.note`.

`node /home/claude/gedoleitorah/i18n/check.js <code>` must print `OK: 676 of 676 strings.` when you finish.
Do not edit any other file. Do not run the site build. Do not use git.

Report in under 150 words: which keys you changed and why (old text, new text), anything you could not settle,
and your verdict: fit to publish?
