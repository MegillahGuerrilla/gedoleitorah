# Review brief: independent check of 6 new strings (picture button, print sheet, gift by card)

You are the independent reviewer. Someone else translated these strings. You have not seen their notes and should not
look for them. Find and fix every error before the text goes on a public site that carries the words of leading rabbis.

## What the strings are for
gedoleitorah.com is an archive of what leading rabbis said on two questions (giving up land; the Knesset elections).

- `ui.share.pic`: a small button under each rabbi's statement. Pressing it saves the statement as a picture
  (an image file with his words and name) that the reader can send to others. Short; polite form or infinitive,
  whichever the pack uses for buttons (compare `ui.share.copy`).
- `ui.sheet.link`: a button on each collection page that opens a version of the whole collection laid out for printing
  on paper, to hand out. `ui.sheet.print`: the button on that version that starts printing.
- `ui.sheet.more`: one line at the foot of the printed sheet, telling the reader that the sources of the statements,
  their dates and the original printed pages can be found on the site. Keep "gedoleitorah.com" as written.
  Use the pack's own words for "source" (see `ui.sources`) and "original page" (see `ui.origPage`).
- `support.cardP`: on the support page, after the PayPal button: a short lead-in before a row of amounts
  ($18, $36 ...) for giving by credit or debit card. It ends with a colon.
- `support.thanks`: shown at the top of the support page after a gift by card has gone through. Two short sentences.
  Use the pack's own word for the gift (see `support.giveP`).

## Files
- `/home/claude/gedoleitorah/i18n/BRIEF.md`: the rules every translator of this site was given. They bind you too. Read it first.
- `/home/claude/gedoleitorah/i18n/tmp-delta/delta.json`: the 6 items, each with `k`, `he` (Hebrew) and `en` (English).
- `/home/claude/gedoleitorah/i18n/<code>.json`: the pack. **Correct it in place.** Touch only these 6 keys.

## For each key ask
1. **Meaning.** Nothing added, dropped, softened or sharpened, against both the Hebrew and the English.
2. **Language.** Correct and natural for an educated Orthodox reader; right register and orthography; the form of address
   the pack already uses. Button texts must be short.
3. **Consistency with the rest of the pack.** Look terms up in the pack before you decide.
4. **Mechanics.** No outer quotation marks; the colon kept in `support.cardP`; "gedoleitorah.com" in Latin letters.

`node /home/claude/gedoleitorah/i18n/check.js <code>` must print `OK: 649 of 649 strings.` when you finish.
Do not edit any other file. Do not run the site build. Do not use git.

Report in under 120 words: which of the 6 you changed and why (old text, new text), anything you could not settle,
and your verdict: fit to publish?
