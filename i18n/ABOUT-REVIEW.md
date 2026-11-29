# Review brief: independent check of 7 new strings (the About page)

You are the independent reviewer. Someone else translated these strings. You have not seen their notes and should not
look for them. Find and fix every error before the text goes on a public site that carries the words of leading rabbis.

## What the strings are for
gedoleitorah.com is an archive of what leading rabbis said on two questions (giving up land; the Knesset elections).
A short About page is being added, linked from the footer of every page.

- `about.title`: the page heading. `about.foot`: the short footer link to the page.
- `about.p1`: what the site is. After it the page lists the two questions (already translated elsewhere).
  Use the pack's own words for "Torah leaders" (see `ui.site`, `ui.tagline`) and "source".
- `about.p2`: who made the site, and an invitation to write. It ends with a colon; an email address follows it on the page.
  The owner's name is written by his own choice: Spanish "Mordejai Sones", Russian "Мордехай Сонз" (decline it as the
  sentence needs), Yiddish and Hebrew "מרדכי סונז", Amharic "ሞርደካይ ሶንዝ", French and English "Mordechai Sones".
- `about.privacyH`: heading. `about.privacyP`: a plain privacy note. It says: no cookies; no visitor's address is kept;
  page views and presses on a few buttons are counted without identifying anyone; lettering (fonts) comes from Google Fonts,
  the outlines of the world map from jsDelivr, the video on one page from Chabad.org; gifts go through PayPal and Stripe;
  each of those services has its own terms. Keep every service name in Latin letters. Nothing may be added or dropped.
- `about.rights`: the copyright line. Keep `©` and `{y}` exactly (the year is put in for `{y}`), then the name as above.

## Files
- `/home/claude/gedoleitorah/i18n/BRIEF.md`: the rules every translator of this site was given. They bind you too. Read it first.
- `/home/claude/gedoleitorah/i18n/tmp-delta/delta.json`: the 7 items, each with `k`, `he` (Hebrew) and `en` (English).
- `/home/claude/gedoleitorah/i18n/<code>.json`: the pack. **Correct it in place.** Touch only these 7 keys.

## For each key ask
1. **Meaning.** Nothing added, dropped, softened or sharpened, against both the Hebrew and the English.
2. **Language.** Correct and natural for an educated Orthodox reader; right register and orthography; the pack's form of address.
3. **Consistency with the rest of the pack.** Look terms up in the pack (site, source, gift, video, page, button) before you decide.
4. **Mechanics.** No outer quotation marks; the colon kept at the end of `about.p2`; `{y}` and `©` intact; service names in Latin letters.

`node /home/claude/gedoleitorah/i18n/check.js <code>` must print `OK: 656 of 656 strings.` when you finish.
Do not edit any other file. Do not run the site build. Do not use git.

Report in under 120 words: which of the 7 you changed and why (old text, new text), anything you could not settle,
and your verdict: fit to publish?
