# Review brief: independent check of 23 new strings (a page of questions and answers about the site)

You are the independent reviewer. Someone else translated these strings. You have not seen their notes and should not
look for them. Find and fix every error before the page is published.

Read first:
- `/home/claude/gedoleitorah/i18n/BRIEF.md` and `/home/claude/gedoleitorah/i18n/QA.md`: the rules the translator was
  given. They bind you too.
- `/home/claude/gedoleitorah/i18n/tmp-delta/delta.json`: the 23 items, each with `k`, `he`, `en`.
- `/home/claude/gedoleitorah/i18n/<code>.json`: the pack. **Correct it in place.** Touch only these 23 keys.

For each key compare the translation with its Hebrew and English and ask:
1. **Meaning.** Nothing added, dropped, softened or sharpened. The page is careful about who said what: "the rabbis of
   the first collection hold…", "the writer who reports Rabbi Dushinsky's words concludes…", "that is the conclusion of
   a reader… not the words of any one rabbi", "this is a reading of the design; none of the rabbis ranked the two
   questions". The translation must be exactly as careful.
2. **Consistency with the pack.** Sentences and quoted words that repeat the "How they connect" page and the other
   keys listed in QA.md use the pack's existing wording. Names, book titles, "the stone", "facet", "the State", the
   Three Oaths are written as the pack writes them.
3. **Language.** Correct and natural for an educated Orthodox reader; right register and orthography. Questions read
   as questions a reader would really ask.
4. **Mechanics.** Years 1980, 2009, 1941 and 1948 present as digits; no other four-digit year; your language's
   quotation marks; `qa.link` says plainly what the page answers.

`node /home/claude/gedoleitorah/i18n/check.js <code>` must print `OK: 767 of 767 strings.` when you finish.
Do not edit any other file. Do not run the site build. Do not use git.

Report in under 150 words: which keys you changed and why (old text, new text), anything you could not settle,
and your verdict: fit to publish?

## One correction to the source after translation began
`qa.items.3.a.1`: the English first read "…is bound by it: “certainly this has no connection to the question.”" The
words "is bound by it" are not in the Hebrew and have been removed. The sentence now reads: "Rabbi Trebnik writes that
even for one who opposes the Zionist idea, and sees here no beginning of the redemption but “a doubled and redoubled
darkness,” “certainly this has no connection to the question.”" Make the translation follow the Hebrew: if it carries
any equivalent of "is bound by it", take it out.
