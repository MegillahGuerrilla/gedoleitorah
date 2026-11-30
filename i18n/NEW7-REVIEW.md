# Review brief: independent check of 57 new or changed strings (seven more rabbis, and one answer from 1937)

You are the independent reviewer. Someone else translated these strings. You have not seen their notes and should not
look for them. Find and fix every error before the text is published beside the words of leading rabbis.

Read first:
- `/home/claude/gedoleitorah/i18n/BRIEF.md` and `/home/claude/gedoleitorah/i18n/NEW7.md`: the rules the translator
  was given. They bind you too.
- `/home/claude/gedoleitorah/i18n/tmp-delta/delta.json`: the 57 items, each with `k`, `he`, `en`, `status`.
- `/home/claude/gedoleitorah/i18n/<code>.json`: the pack. **Correct it in place.** Touch only these 57 keys.

For each key compare the translation with its Hebrew and English and ask:
1. **Meaning.** Nothing added, dropped, softened or sharpened. The rabbis' quotes are checked against the **Hebrew**
   (the Imrei Emes against the Yiddish printed in NEW7.md). Every ellipsis is where the source has it.
   `tr.more.dushinsky.context` says no more and no less than the source about whose words these are.
2. **Facts.** Every date (Hebrew year, civil year, day), page number, "329:6", place and name is present and correct.
3. **Language.** Correct and natural for an educated Orthodox reader; right register and orthography for this language.
4. **Consistency.** The book's title and author, "Printed in", dates, month names, rabbis' names and terms are written
   as the pack already writes them (the keys to compare with are listed in NEW7.md). Each rabbi's `name`, `short` and
   the mentions of him in other strings agree.
5. **Mechanics.** No outer quotation marks on quotes; secondary marks for a quotation inside a quote; `lead` and
   `tr.open.imreiemes.note` end with a colon; `ui.terrMoreP` no longer says "from the same years".

`node /home/claude/gedoleitorah/i18n/check.js <code>` must print `OK: 744 of 744 strings.` when you finish.
Do not edit any other file. Do not run the site build. Do not use git.

Report in under 150 words: which keys you changed and why (old text, new text), anything you could not settle,
and your verdict: fit to publish?
