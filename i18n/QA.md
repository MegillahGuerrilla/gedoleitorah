# Translation brief: 23 new strings (a page of questions and answers about the site)

gedoleitorah.com is getting one new page, "Why Two Questions, and What Connects Them": nine short questions a reader
asks about the site, each with its answer. Only the strings in `/home/claude/gedoleitorah/i18n/tmp-delta/delta.json`
need work (all have `status: new`).

Everything in `/home/claude/gedoleitorah/i18n/BRIEF.md` binds you. Read it first. In addition:

- **Edit the pack in place** (`/home/claude/gedoleitorah/i18n/<code>.json`): add the 23 keys, leave every other key
  exactly as it is. The file stays one flat JSON object with its one-space indent.
  `node /home/claude/gedoleitorah/i18n/check.js <code>` must print `OK: 767 of 767 strings.`
- **What the strings are.** `qa.title` is the page heading. `qa.link` is the text of a link to the page, shown on the
  home page, the About page and elsewhere: it must say plainly what the page answers. `qa.full` is a link to the
  page that holds the rabbis' words in full. `qa.items.N.q` is a question; `qa.items.N.a.M` is a paragraph of its
  answer. Questions are short and plain. Answers are plain statements: no flourish, nothing added, nothing softened.
- **Reuse what the pack already says.** Several sentences repeat text that is already translated and reviewed on the
  "How they connect" page. Where the source repeats, repeat the pack's wording word for word:
  - `qa.items.1.a.0` repeats two sentences of `connect.p1` ("No rabbi appears in both collections, and none of them
    should be credited with a position on a question he did not answer.").
  - `qa.items.2.a.0` repeats a sentence of `connect.p1b` (Rabbi Zevin and the Three Oaths).
  - `qa.items.3.a.2` repeats sentences of `connect.p3`, `connect.p5` and the first and last sentences of `connect.p6`.
  - the quoted words in `qa.items.3.a.1` are taken from `connect.q1` (Rabbi Trebnik: "a doubled and redoubled
    darkness"; "certainly this has no connection to the question"), `connect.q2` (Rabbi Sawitzki: 'Neturei Karta',
    'Mizrachi', 'Mapai') and `tr.more.dushinsky.context` ("no connection to the matter of the Three Oaths"): use the
    pack's own words for them, inside your language's quotation marks.
  - `qa.items.4.a.0` quotes `more.elchanan-wasserman.quote` ("Let us be like all the nations"); the same.
- **Terms as the pack has them:** the two book titles (`ui.terrArchive`, `ui.zbArchive`, without the year); Knesset
  elections (`ui.elTitle`); the Land of Israel; "the State" (as in `connect.p1b` and `connect.h0`); the Three Oaths;
  the rabbis' names (`tr.rabbi.zevin.short` or `.name`, `tr.rabbi.trebnik.*`, `tr.rabbi.sawitzki.*`,
  `tr.more.dushinsky.name`, `more.elchanan-wasserman.name`; "Rabbi Elchanan" alone is how he is spoken of);
  Kovetz Shiurim (as in `more.elchanan-wasserman.*`); "killed for the sanctification of G-d's name" (as in
  `home.stone.topNote`); "the stone" and "facet" exactly as `home.stone.*` write them; "collection" as `ui.*` does.
- **The stone.** "Crown" is the jeweller's name for the upper half of a cut stone; use your language's word for a
  crown (the page plays on it: the elections question is the question of who rules). "Cut stone" = a faceted gem.
  "A symmetrical cut can leave one facet over in a half of the stone": the cut gives each half a fixed number of
  facets, and one may have no rabbi's name; it then carries the book's name.
- **Years.** "1980", "2009", "1941" and "1948" must appear as digits. "The nineteen-thirties" is written in words in
  English only so that the checker does not count it: write it as your language naturally does (e.g. "años treinta",
  "1930-е" is NOT allowed by the checker, so use words or a form without a four-digit year, such as "30-е годы").
- **Spanish only:** the edition addresses the reader as usted; "Torah leaders" is "sabios de la Torá"; "facet" is
  "cara" (as `home.stone.*` has it).
- **Yiddish only:** Hasidic spelling as in the rest of the pack.

Do not edit any other file. Do not run the site build. Do not use git.

Report back in under 150 words: the keys you were unsure of, and anything in the source that looked wrong.
