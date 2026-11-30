# Translation brief: 57 new or changed strings (seven more rabbis on giving up land, and one answer from 1937)

The site gedoleitorah.com records what leading rabbis said on giving up land. Seven more rabbis are being added, all
from the book *Da'at Torah be'Inyanei haMatzav be'Eretz haKodesh* by Rabbi Shalom Dov Wolpo, and one answer given in
1937 by the Gerer Rebbe, the Imrei Emes. Only the strings in `/home/claude/gedoleitorah/i18n/tmp-delta/delta.json` need
work. Each item has `k`, `he`, `en` and `status`: `new` (not in the pack yet) or `changed` (the pack holds a translation
of the OLD text, given as `old_he` / `old_en`; replace it with a translation of the new text).

Everything in `/home/claude/gedoleitorah/i18n/BRIEF.md` binds you. Read it first. In addition:

- **Edit the pack in place** (`/home/claude/gedoleitorah/i18n/<code>.json`): add the new keys, replace the changed one,
  leave every other key exactly as it is. The file stays one flat JSON object.
  `node /home/claude/gedoleitorah/i18n/check.js <code>` must print `OK: 744 of 744 strings.`
- **What the strings are.**
  - `tr.more.<rabbi>.name / short / title / bio`: the rabbi's name, the brief form of it used in lists and on a small
    facet of a stone (keep it short), his position, and two or three plain lines about his life.
  - `tr.more.<rabbi>.quote`: his words. **Translate from the Hebrew**; the English shows how it was understood. Keep
    every ellipsis (…) where it stands. Add nothing, drop nothing, do not soften or sharpen.
  - `tr.more.<rabbi>.lead` (two rabbis only): a line that stands directly before the quotation and says who reports
    it. It ends with a colon and is read together with the quote that follows.
  - `tr.more.<rabbi>.src`: where the words come from: the letter or occasion with its date, then the book and page.
  - `tr.more.dushinsky.context`: a note under Rabbi Dushinsky's statement. It says the words are not his own writing,
    quotes the unnamed writer's own conclusion, and reports what the writer says the Satmar Rebbe did. Translate
    exactly that. The quoted conclusion inside it is translated from the Hebrew, with its two ellipses.
  - `tr.open.imreiemes.title / note / text / place`: the Gerer Rebbe (the Imrei Emes) at Marienbad in 1937. `note`
    introduces his answer and ends with a colon; `text` is the answer; `place` is the source line.
  - `place.*`: seven place names for the map. Use your language's standard name; keep the Jewish name in brackets
    where the English has one.
  - `ui.terrMoreP` (changed): the words "from the same years" were removed. Nothing else changes.
- **Stay consistent with the pack.** Before translating, look up how the pack already writes these things and write
  them the same way:
  - the book and its author: `tr.more.schneerson.src` ends "Printed in Da'at Torah be'Inyanei haMatzav be'Eretz
    haKodesh by Rabbi Shalom Dov Wolpo, pp. …". Use the same words for "Printed in", the title and the author in all
    seven `src` lines and in `tr.open.imreiemes.place`. "Da'at Torah" inside the quotes (Rabbi Messas, the Imrei Emes
    note) is written the way the pack writes the book's title.
  - dates: Hebrew date first, civil date in brackets, month names as the pack has them (`tr.more.schneerson.src`,
    `tr.say.*.note`).
  - names that already appear: Rabbi Yosef Tzvi Dushinsky (`tr.open.1.member.13`), his son (`el.6.name`), the Gerer
    Rebbe Rabbi Avraham Mordechai Alter (`tr.open.1.member.0`), Rabbi Elchanan Wasserman
    (`more.elchanan-wasserman.name`), the Satmar Rebbe Rabbi Yoel Teitelbaum (`el.15.name`), Baranovich
    (`place.baranovich`), Khust (`place.khust`).
  - terms: Council of Torah Sages (`tr.open.0.title`), Edah HaChareidis and head of its rabbinical court (`comm.edah`,
    `el.*.title`), the Three Oaths (`connect.*`), danger to life / pikuach nefesh, halacha, Shulchan Aruch, rosh
    yeshiva, dayan, responsum, Western Wall, Judea and Samaria, "returning territories" (`ui.terrTitle`), chasid.
- **Help with the Hebrew of the quotes.**
  - Abbreviations: ע״ז = על זה (for it); ח״ו = חס ושלום (Heaven forbid); וכ״ש = וכל שכן (all the more so); שו״ד = שום
    דבר (anything at all); סכ״נ = סכנת נפשות (danger to life).
  - Rabbi Messas: בשאט נפש = with contempt, as a thing of no worth. עיר שחוברה לה יחדיו is Psalm 122:3 ("a city
    joined together"): put it in your language's secondary quotation marks.
  - Rabbi Cohen: צועקים ככרוכיא = cry out loudly. יהרג ואל יעבור = "be killed rather than transgress": secondary
    quotation marks. ונתכסה באיצטלא של הצלת כלל ישראל = and cloak ourselves in the mantle of saving the Jewish people.
  - Rabbi Grossman: מתכוון למרוד בו = means to rebel against it (against the truth he knows in his heart).
  - Rabbi Druk: פיהם דבר שוא וימינם ימין שקר is Psalm 144:8; ובשפת שקר ידבר = and they speak with lying lips.
    No quotation marks are needed. בפיהם ובכתבם = their spoken word and their written word.
  - Rabbi Partzovitz: the speaker is his student, Rabbi Havlin. "He told me himself" = Rabbi Partzovitz told Rabbi
    Havlin. Keep "329:6".
  - The Gerer Rebbe: אפילו באים על עסקי קש ותבן מחללים עליהם את השבת is the law of Shulchan Aruch, Orach Chaim 329:6:
    when enemies come against a border town, even only to take straw and hay, one goes out against them with weapons
    and desecrates Shabbat to do so. Translate the words as they stand; add no gloss.
  - Rabbi Dushinsky: the quote is reported speech and begins in the middle of a sentence, after the lead line.
- **The Imrei Emes spoke in Yiddish.** His words as printed: דאס קען מען זיך ארויסלערנען פון פשט פון פסוק אין יואל
  קאפיטל ד׳: וקבצתי את כל הגוים והורדתים אל עמק יהושפט ונשפטתי עמם שם על עמי ונחלתי ישראל אשר פזרו בגוים ואת ארצי חלקו.
  Translate `tr.open.imreiemes.text` from that. The verse is Joel 4:2; render it faithfully and put it in secondary
  quotation marks (or none, as your language prefers after a colon). "My people", "My inheritance", "My land" refer to
  G-d: capitalize if your language does.
  **Yiddish pack only:** `tr.open.imreiemes.text` is exactly the printed Yiddish above, unchanged (the verse stays in
  Hebrew), and the `note` ends "…און האט געענטפערט:" without saying "in Yiddish".
- **Rabbi Druk's title** says he is "head of Givat Shapira" (ראש גבעת שפירא). Givat Shapira is a name; translate "head
  of" plainly and add nothing.
- **Honorifics.** As in the rest of the pack: drop זצ״ל except in Yiddish, which keeps it where the Hebrew name has it.
- **Spanish only:** the edition addresses the reader as usted, and "Torah leaders / Torah Sages" is "sabios de la Torá"
  ("Consejo de Sabios de la Torá" follows whatever `tr.open.0.title` already has).
- **Dates and numbers stay exactly**: every Hebrew year, civil year, day, page number and "329:6" in the English must
  be in your translation.

Do not edit any other file. Do not run the site build. Do not use git.

Report back in under 150 words: the keys you were unsure of, and anything in the source that looked wrong.
