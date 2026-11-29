# Review brief: independent check of 20 new strings (support page, share buttons, one video)

You are the independent reviewer. Someone else translated these strings. You have not seen their notes and should not
look for them. Find and fix every error before the text goes on a public site that carries the words of leading rabbis.

## What the strings are for
gedoleitorah.com is an archive of what leading rabbis said on two questions (giving up land; the Knesset elections).
Three things are being added:

1. **A support page** (`support.*`), linked from the menu (`ui.nav.support`) and the footer (`support.foot`).
   It says the archive is free to read, that building it costs money, and that a reader can help in two ways:
   by giving through PayPal, or by sending the site to someone. The tone is plain and dignified, not a sales pitch.
   - `title`: the page heading. `foot`: the same idea as a footer link.
   - `lede`: two short sentences under the heading.
   - `p1`, `p2`: the appeal. "The archive" is this site. "Seven languages" stays seven.
   - `giveH`: the heading of the box about giving money (a noun or a verb, whichever is natural). `giveP`: its text.
     `giveBtn`: the button that opens PayPal. `qrAlt`: the description of the picture of a PayPal QR code.
   - `shareP`: the text of the second box, whose heading is `ui.share.h`.
2. **Share buttons** (`ui.share.*`) at the foot of every page and under each rabbi's statement.
   - `h`: a short heading, an invitation to pass the page on to others (polite form, as the pack addresses readers elsewhere).
   - `copy`: a button that copies the page's link. `copied`: what the button says for a moment afterwards.
   - `email`: a button that opens the reader's email program. `native`: a button that opens the phone's own share menu.
   The names WhatsApp, Telegram, X and Facebook are not translated and are not in the list.
3. **A video on the Lubavitcher Rebbe's page** (`ui.video.*`, `video.menachem-mendel-schneerson`).
   - `ui.video.h`: the section heading. `watch`: a link to the same video on Chabad.org.
   - `credit`: the film is from the series "Living Torah" (keep that name in English), made by Jewish Educational Media (JEM),
     and it is shown in Chabad.org's video player. The Rebbe speaks Yiddish; the subtitles are in English.
   - `video.menachem-mendel-schneerson`: the caption. "Land for Peace?" is the title of the clip, translated.
     The talk was given on Purim 5740, March 2, 1980. Its subject: the law of a town near the border
     (Shulchan Aruch, Orach Chaim, section 329: when enemies come against a border town, one goes out against them
     with weapons even on Shabbat), and what follows from that law for handing over land. Write the Hebrew date and the
     civil date the way the pack writes dates elsewhere, and "Shulchan Aruch, Orach Chaim" the way the pack writes
     the names of such works. Use the pack's own term for "giving up land" (see `ui.terrTitle`).

## Files
- `/home/claude/gedoleitorah/i18n/BRIEF.md`: the rules every translator of this site was given. They bind you too. Read it first.
- `/home/claude/gedoleitorah/i18n/tmp-delta/delta.json`: the 20 items, each with `k`, `he` (Hebrew) and `en` (English).
- `/home/claude/gedoleitorah/i18n/<code>.json`: the pack. **Correct it in place.** Touch only these 20 keys.

## For each key ask
1. **Meaning.** Nothing added, dropped, softened or sharpened, against both the Hebrew and the English.
   The appeal must promise nothing the source does not: no "tax-deductible", no "non-profit", no named use of the money.
2. **Language.** Correct and natural for an educated Orthodox reader; the right register and orthography for this language;
   the form of address the pack already uses. Button texts must be short.
3. **Consistency with the rest of the pack.** The same terms the pack already uses for rabbi, statement, Torah leaders,
   the site, source, giving up land. Look them up in the pack before you decide.
4. **Mechanics.** No outer quotation marks; the quotation marks customary in this pack; "PayPal", "Chabad.org",
   "Jewish Educational Media (JEM)" and "Living Torah" left in Latin letters; 5740, 1980 and 329 present in the caption.

`node /home/claude/gedoleitorah/i18n/check.js <code>` must print `OK: 643 of 643 strings.` when you finish.
Do not edit any other file. Do not run the site build. Do not use git.

Report in under 200 words: which of the 20 you changed and why (old text, new text), anything you could not settle,
and your verdict: fit to publish?
