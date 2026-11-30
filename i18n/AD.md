# Advertisement text: translation brief

A small advertisement for gedoleitorah.com will appear on the language editions of Jewish Home News. It shows the site's turning stone (a cut gem with one facet per rabbi) beside four short lines. Translate those four lines.

## The four lines (Hebrew is the original; English is its counterpart)

- `ad.h`
  - he: מה פסקו גדולי התורה
  - en: What the Torah Leaders Ruled
- `ad.p`
  - he: {n} רבנים, שתי שאלות: החזרת שטחים, והבחירות לכנסת. כל פאה באבן פותחת את דברי אחד הרבנים.
  - en: {n} rabbis, two questions: giving up land, and voting for the Knesset. Each facet opens one rabbi’s words.
- `ad.b`
  - he: סובבו את האבן
  - en: Turn the stone
- `ad.aria`
  - he: האבן: {n} רבנים, פאה לכל אחד. מסתובבת מעצמה.
  - en: The stone: {n} rabbis, one facet each. It turns by itself.

Notes on each line:
- `ad.h`: the headline, in large letters. Short. "Torah leaders" must be the same term this language's edition already uses in its site title (see the reference strings below).
- `ad.p`: one sentence under the headline. `{n}` is replaced by the number of rabbis (69): keep `{n}` exactly. The two questions must be named with the terms this edition already uses for its two collections (land / Knesset elections); the grammar may be adapted so the sentence reads naturally. "Facet" must be the word this edition already uses for the stone's facets.
- `ad.b`: the button. An invitation to the reader to turn the stone. Use the form of address this edition already uses for the reader (see `home.stone.hint` and `home.stone.open`).
- `ad.aria`: a hidden label read aloud by screen readers. Keep `{n}`. Plain and literal.

## Rules
- Follow the terms already used on the site in this language. Do not introduce new terms for rabbis, facets, the stone, or the two questions.
- Yiddish: Hasidic spelling as on yi.jewishhome.news (no vowel points, no ligatures, נישט), not YIVO.
- Do not add or drop meaning. No exclamation marks. No quotation marks around the lines.
- Keep each line about as short as the English; the headline must fit on one or two lines in a narrow card.
- `{n}` will be 69 today and may grow. Where the language's grammar makes the noun depend on the number (Russian), write the form that is right for 69 and for the numbers near it that are likely (70 to 80), i.e. the genitive plural.

## Reference strings from each edition (already published; do not change them)

### fr
- `ui.site` (en: Torah Leaders on the Questions of the Hour): Les Grands de la Torah face aux questions de l’heure
- `ui.tagline` (en: What the Torah leaders said on the questions facing the Jewish people, in their own words,): Ce que les Grands de la Torah ont dit sur les questions qui se posaient au peuple juif, dans leurs propres termes, avec la source et la date.
- `ui.terrTitle` (en: Giving Up Land): Céder des territoires
- `ui.elTitle` (en: Knesset Elections): Les élections à la Knesset
- `ui.terrQ` (en: May any part of the Land of Israel be handed over?): Est-il permis de céder une partie quelconque de la Terre d’Israël ?
- `ui.elQ` (en: May a Jew take part in the Knesset elections?): Est-il permis à un Juif de participer aux élections à la Knesset ?
- `ui.nav.rabbis` (en: The rabbis): Les rabbins
- `home.statR` (en: rabbis): rabbins
- `home.stone.hint` (en: Touch the stone): Touchez la pierre
- `home.stone.open` (en: Open the stone: {n} facets, one rabbi on each): Ouvrir la pierre : {n} facettes, un rabbin sur chacune
- `home.stone.h` (en: {n} rabbis, one facet each): {n} rabbins, une facette pour chacun
- `home.stone.auto` (en: Turns by itself): Tourne d’elle-même
- `home.stone.top` (en: The top facet): La facette du sommet
- `home.stone.more` (en: Read the full statement): Lire les propos en entier
- `qa.items.7.q` (en: What are the two facets that carry a book’s name?): Quelles sont les deux facettes qui portent le nom d’un livre ?
- `qa.items.7.a.0` (en: A symmetrical cut can leave one facet over in a half of the stone. That facet carries the ): Une taille symétrique peut laisser une facette en surnombre dans une moitié de la pierre. Cette facette porte le nom du livre de cette moitié et ouvre son recueil.
- `ui.toCollection` (en: Open the collection): Ouvrir le recueil

### ru
- `ui.site` (en: Torah Leaders on the Questions of the Hour): Великие мудрецы Торы о насущных вопросах
- `ui.tagline` (en: What the Torah leaders said on the questions facing the Jewish people, in their own words,): Что говорили великие мудрецы Торы о вопросах, стоявших перед еврейским народом: их собственными словами, с указанием источника и даты.
- `ui.terrTitle` (en: Giving Up Land): Отдача территорий
- `ui.elTitle` (en: Knesset Elections): Выборы в Кнессет
- `ui.terrQ` (en: May any part of the Land of Israel be handed over?): Дозволено ли отдавать какую-либо часть Земли Израиля?
- `ui.elQ` (en: May a Jew take part in the Knesset elections?): Дозволено ли еврею участвовать в выборах в Кнессет?
- `ui.nav.rabbis` (en: The rabbis): Раввины
- `home.statR` (en: rabbis): раввина
- `home.stone.hint` (en: Touch the stone): Коснитесь камня
- `home.stone.open` (en: Open the stone: {n} facets, one rabbi on each): Открыть камень: {n} грани, на каждой — один раввин
- `home.stone.h` (en: {n} rabbis, one facet each): {n} раввина, каждому — своя грань
- `home.stone.auto` (en: Turns by itself): Вращается сам
- `home.stone.top` (en: The top facet): Верхняя грань
- `home.stone.more` (en: Read the full statement): Читать высказывание полностью
- `qa.items.7.q` (en: What are the two facets that carry a book’s name?): Что за две грани, на которых стоит название книги?
- `qa.items.7.a.0` (en: A symmetrical cut can leave one facet over in a half of the stone. That facet carries the ): Симметричная огранка может оставить в половине камня одну лишнюю грань. На этой грани стоит название книги этой половины, и она открывает её собрание.
- `ui.toCollection` (en: Open the collection): Открыть собрание

### yi
- `ui.site` (en: Torah Leaders on the Questions of the Hour): גדולי התורה איבער די שאלות השעה
- `ui.tagline` (en: What the Torah leaders said on the questions facing the Jewish people, in their own words,): וואס די גדולי התורה האבן געזאגט איבער די שאלות וואס זענען געשטאנען פאר כלל ישראל, מיט זייערע אייגענע ווערטער, מיטן מקור און דעם דאטום.
- `ui.terrTitle` (en: Giving Up Land): צוריקגעבן שטחים
- `ui.elTitle` (en: Knesset Elections): די בחירות צום כנסת
- `ui.terrQ` (en: May any part of the Land of Israel be handed over?): מעג מען איבערגעבן א חלק פון ארץ ישראל?
- `ui.elQ` (en: May a Jew take part in the Knesset elections?): מעג א איד זיך באטייליגן אין די בחירות צום כנסת?
- `ui.nav.rabbis` (en: The rabbis): די רבנים
- `home.statR` (en: rabbis): רבנים
- `home.stone.hint` (en: Touch the stone): רירט אן דעם שטיין
- `home.stone.open` (en: Open the stone: {n} facets, one rabbi on each): עפענען דעם שטיין: {n} זייטן, איין רב אויף יעדער
- `home.stone.h` (en: {n} rabbis, one facet each): {n} רבנים, א זייט פאר יעדן
- `home.stone.auto` (en: Turns by itself): דרייט זיך אליין
- `home.stone.top` (en: The top facet): די אויבערשטע זייט
- `home.stone.more` (en: Read the full statement): ליינען די ווערטער אינגאנצן
- `qa.items.7.q` (en: What are the two facets that carry a book’s name?): וואס זענען די צוויי זייטן וואס טראגן דעם נאמען פון א ספר?
- `qa.items.7.a.0` (en: A symmetrical cut can leave one facet over in a half of the stone. That facet carries the ): ווען מען שלייפט א שטיין סימעטריש, בלייבט אמאל איבער איין עקסטרע זייט אין א העלפט פונעם שטיין. אויף דער דאזיגער זייט שטייט אויסגעקריצט דער נאמען פונעם ספר פון יענער העלפט, און זי עפנט זיין זאמלונג.
- `ui.toCollection` (en: Open the collection): צו דער זאמלונג

### am
- `ui.site` (en: Torah Leaders on the Questions of the Hour): የቶራ ታላላቆች በወቅቱ ጥያቄዎች ላይ
- `ui.tagline` (en: What the Torah leaders said on the questions facing the Jewish people, in their own words,): የቶራ ታላላቆች በእስራኤል ሕዝብ ፊት በቆሙ ጥያቄዎች ላይ የተናገሩት፣ በራሳቸው ቃል፣ ከምንጩና ከቀኑ ጋር።
- `ui.terrTitle` (en: Giving Up Land): መሬትን መልቀቅ
- `ui.elTitle` (en: Knesset Elections): የክኔሴት ምርጫ
- `ui.terrQ` (en: May any part of the Land of Israel be handed over?): ከእስራኤል ምድር የትኛውንም ክፍል አሳልፎ መስጠት ይፈቀዳል?
- `ui.elQ` (en: May a Jew take part in the Knesset elections?): አንድ አይሁዳዊ በክኔሴት ምርጫ መሳተፍ ይፈቀድለታል?
- `ui.nav.rabbis` (en: The rabbis): ረቢዎቹ
- `home.statR` (en: rabbis): ረቢዎች
- `home.stone.hint` (en: Touch the stone): ድንጋዩን ይንኩ
- `home.stone.open` (en: Open the stone: {n} facets, one rabbi on each): ድንጋዩን ይክፈቱ፦ {n} ገጽታዎች፣ በእያንዳንዱ ላይ አንድ ረቢ
- `home.stone.h` (en: {n} rabbis, one facet each): {n} ረቢዎች፣ ለእያንዳንዳቸው አንድ ገጽታ
- `home.stone.auto` (en: Turns by itself): በራሱ ይዞራል
- `home.stone.top` (en: The top facet): የላይኛው ገጽታ
- `home.stone.more` (en: Read the full statement): ሙሉውን ንግግር ያንብቡ
- `qa.items.7.q` (en: What are the two facets that carry a book’s name?): የመጽሐፍ ስም ያለባቸው ሁለቱ ገጽታዎች ምንድን ናቸው?
- `qa.items.7.a.0` (en: A symmetrical cut can leave one facet over in a half of the stone. That facet carries the ): ተመጣጣኝ የድንጋይ አቆራረጥ በአንድ የድንጋዩ ግማሽ ውስጥ አንድ ትርፍ ገጽታ ሊያስቀር ይችላል። ያ ገጽታ የዚያን ግማሽ መጽሐፍ ስም ይይዛል፤ የመጽሐፉንም ስብስብ ይከፍታል።
- `ui.toCollection` (en: Open the collection): ስብስቡን ይክፈቱ

## What to hand back
Write one JSON file per language at `/home/claude/gedoleitorah/i18n/tmp-delta/ad-<code>.json` (codes: fr, ru, yi, am), an object with exactly the four keys `ad.h`, `ad.p`, `ad.b`, `ad.aria`. UTF-8, real characters (no \u escapes). Do not touch any other file.
