---
title: "Настройка Rikaitan"
date: 1619220247
tags: ["guide", "dictionaries", "rikaitan"]
position: [33, 0, 0]
updated: "02 January 2027"
---

[Rikaitan](https://rikaitan.github.io/)
это расширение для браузера со всплывающим словарём (pop-up dictionary).
Чтобы узнать значение незнакомого слова, достаточно навести на него указатель мыши.
В Rikaitan также можно настроить создание карточек Anki для слов, которые вы ищете в словаре.

Отбор предложений во время иммерсии (immersion)
и создание из них карточек Anki
называют *майнингом предложений* (sentence mining, или sentence picking).
В каждом предложении, которое вы майните, должен быть один незнакомый элемент,
который называют *таргет-словом* (target word).

Необязательно брать предложение целиком,
но если вы используете [карточки с таргет-словом в предложении](discussing-various-card-templates.html#kartochki-s-target-slovom-v-predlozhenii) (targeted sentence cards, TSC),
то и сокращать его необязательно.
Когда майните предложения из того, что читаете или смотрите,
выбирайте те, которые вам интересны.
Ваша цель вовсе не в том, чтобы майнить каждое слово.

****

## Установка

**Примечание:** [остерегайтесь подделок под Rikaitan](avoid-fake-clones-of-rikaitan.html).

### Браузеры на базе Gecko

Rikaitan доступен для браузеров на базе [Firefox](https://wiki.archlinux.org/title/Firefox).
Для повседневного использования мы рекомендуем [LibreWolf](https://librewolf.net/).

<p align="center">
<a class="download_button" href="https://github.com/Ajatt-Tools/rikaitan/releases/latest/download/rikaitan-firefox-selfhosted.xpi">Стабильная версия</a>
</p>

<p align="center">
<a class="download_button" href="https://github.com/Ajatt-Tools/rikaitan/releases/latest/download/rikaitan-firefox-dev.xpi">Версия в разработке</a>
</p>

#### Что стоит учесть

Проверка расширений в [Mozilla](https://digdeeper.club/articles/mozilla.xhtml) может занять много времени.
Установить расширение можно и до окончания проверки, если открыть `about:config`
и задать для `xpinstall.signatures.required` значение `false`.

[Mozilla](https://digdeeper.club/articles/mozilla.xhtml)
усложняет установку расширений на Android!
Чтобы установить расширение из файла в
[Firefox для Android](https://f-droid.org/en/packages/org.mozilla.fennec_fdroid/) (Fennec),
скачайте файл расширения и сохраните его на устройстве.
В Firefox откройте «Настройки» (Settings), затем «О Firefox» (About Firefox) или «О Fennec».
Быстро нажмите на логотип Firefox пять раз, чтобы открыть скрытые пункты меню.
Вернитесь назад, снова откройте настройки и выберите *Install Extension from File*.
Найдите и откройте сохранённый файл расширения.
Когда появится запрос, нажмите «Добавить» (Add).
Расширение появится в списке установленных расширений, и им можно будет пользоваться.

### Браузеры на базе Chromium

Rikaitan доступен для браузеров на базе [Chromium](https://wiki.archlinux.org/title/Chromium).
Для повседневного использования мы рекомендуем [ungoogled-chromium](https://aur.archlinux.org/packages/ungoogled-chromium).

<p align="center">
<a class="download_button" href="https://chromewebstore.google.com/detail/rikaitan/pnjdahdadbkhcfamabafkjbjblbgkodk">Chrome Web Store</a>
</p>

#### Выпуски на GitHub

Официальная [страница выпусков на GitHub](https://github.com/Ajatt-Tools/rikaitan/releases).

1. Сохраните `zip`-архив с последней версией.
   Нажмите правой кнопкой мыши на [эту ссылку](https://github.com/Ajatt-Tools/rikaitan/releases/latest/download/rikaitan-chrome.zip)
   и выберите «Сохранить ссылку как...» (Save Link As...).
4. Откройте страницу управления расширениями `chrome://extensions/` и включите режим разработчика (developer mode).
5. Обновите страницу.
6. Перетащите на неё файл `rikaitan-chrome.zip`.

### Дополнение AnkiConnect

Чтобы в дальнейшем создавать карточки Anki, вам понадобится
дополнение [AnkiConnect](https://ankiweb.net/shared/info/2055492159).
Для установки откройте Anki и выберите
«Инструменты» (Tools) > «Дополнения» (Add-ons) > «Загрузить дополнения...» (Get Add-ons...) > «Код» (Code): `2055492159` > OK.

### Мобильные устройства

На устройствах с [Android](our-immersion-learning-toolset.html#android)
можно установить
[Fennec](https://f-droid.org/packages/org.mozilla.fennec_fdroid/)
и затем установить Rikaitan по [инструкции для Firefox](#brauzery-na-baze-gecko).

## Где скачать словари

Для работы Rikaitan нужны файлы словарей.
Словари распространяются в архивах `.zip`.
Распаковывать архивы перед установкой не нужно.

Файлы словарей можно найти [здесь](rikaitan-dictionaries.html).

## Настройка

Rikaitan хорош тем, что его можно настроить под себя.
Чтобы открыть страницу настроек, нажмите на значок
![Настройки Rikaitan](https://raw.githubusercontent.com/Ajatt-Tools/rikaitan/dc12cc05c4cfedfab355f8d6516063c417c2eb33/ext/images/rikaitan-icon.svg)
на панели инструментов браузера и выберите «Settings».
В левом нижнем углу включите «Advanced», чтобы увидеть скрытые настройки, о которых пойдёт речь ниже.

![Переключатель расширенных настроек](../blog/img/rikaitan-advanced-toggle.webp)

### Резервные копии

Если вы устанавливаете расширение на новое устройство,
экспортируйте настройки на старом устройстве и импортируйте их на новом через меню
«Settings» > «Backup» > «Export/Import settings».

### Установка словарей

Чтобы установить новый словарь, выберите «Dictionaries» на боковой панели,
затем нажмите «Configure installed and enabled dictionaries…».
Кнопка «Import» внизу окна позволяет выбрать файл словаря.

Первый месяц или два после того, как вы освоите
[кандзи](jp1k-anki-deck.html)
и
[базовую лексику](basic-vocabulary.html),
вам понадобится только английская версия JMdict и, по желанию, английская версия KANJIDIC.
Первый из них это очень популярный японско-английский словарь,
который можно найти на [jisho.org](https://jisho.org/).
Во втором можно посмотреть сведения об отдельных кандзи.
Помимо обычных словарей, в которых вы ищете слова,
есть ещё словари грамматики и частотные списки (frequency lists).
Они необязательны, но с ними тоже стоит познакомиться.

Когда начнёте переходить на японские толковые словари, установите и их.
Мои любимые словари: `大辞林`, `明鏡` и `新明解`.

### Питч-акцент

К [питч-акценту](japanese-pitch-accents.html) (pitch accent)
люди, изучающие японский, относятся очень серьёзно.
Если вы не знаете питч-акцента слова,
вы не знаете, как оно произносится.

Чтобы во всплывающих окнах Rikaitan отображались сведения о питч-акценте,
установите **словарь Kanjium**.
Он есть в архиве с остальными словарями, который вы скачали ранее.

Чтобы настроить отображение питч-акцента,
откройте «Settings» > «Appearance» > «Pitch accent display styles».
Включите «Downstep notation» и «Downstep position».
Я не рекомендую включать «Graph»,
поскольку на графике не показана связь между каждой морой и соответствующей ей высотой тона.

### Настройки Anki

Чтобы настроить интеграцию с Anki,
откройте «Settings» > «Anki».
Убедитесь, что параметр «Enable Anki integration» включён,
Anki запущена, а AnkiConnect установлен.

Советую отключить «Check for card duplicates»,
если вы не уверены, что вам нужна проверка на дубликаты карточек.
Хотя эта функция очень полезна,
известно, что она может значительно снизить производительность,
вплоть до того, что Rikaitan и Anki зависают и пользоваться ими становится невозможно.

Прокрутите страницу вниз и нажмите «Configure Anki card format...»,
чтобы выбрать тип записи (Note Type) для колоды, в которую вы майните предложения (mining deck).

Ниже приведены настройки для типа записи
[Japanese sentences](https://github.com/Ajatt-Tools/AnkiNoteTypes/tree/main/templates/Japanese%20sentences)
из нашей коллекции.
Чтобы установить этот тип записи, импортируйте [образец колоды](setting-up-anki.html#import-obraztsa-kolody-dlia-maininga).

У нас есть
[репозиторий](https://github.com/Ajatt-Tools/AnkiNoteTypes)
с типами записей, которые создали сами пользователи.
В нём есть удобная система импорта и экспорта типов записей,
и любой желающий может добавить свои шаблоны, отправив pull request.

#### Обзор настроек

| Поле                | Значение                                                                       |
| -----------         | -----------                                                                    |
| `SentKanji`         | `{cloze-prefix}<b>{cloze-body}</b>{cloze-suffix}`                              |
| `VocabKanji`        | `{expression}`                                                                 |
| `VocabFurigana`     | `{furigana-plain}`                                                             |
| `VocabPitchPattern` | `{pitch-accents}`                                                              |
| `VocabPitchNum`     | `{pitch-accent-positions}`                                                     |
| `VocabDef`          | `{glossary-plain}` или `{glossary-brief}`, если вас не смущает форматирование. |

<details>
<summary>Снимок экрана</summary>
<p align="center"><img class="shadow" alt="Настройки карточек Anki в Rikaitan" src="../blog/img/yomichan_anki_settings.webp"></p>
<p align="center"><i>Настройки карточек Anki.</i></p>
</details>

#### Пояснения

* При таком значении `SentKanji` таргет-слово автоматически выделяется жирным.
  Если выделение вам не нужно, замените это значение на `{sentence}`.
* Поле `SentFurigana` оставьте пустым.
  Возможно, вы заметили, что Rikaitan умеет добавлять фуригану к предложениям
  с помощью тега `{sentence-furigana}`.
  К сожалению, Rikaitan ошибается и использует HTML-разметку `ruby`,
  которую трудно редактировать вручную.
  Рекомендую оставить поле `SentFurigana` пустым
  и воспользоваться дополнением [AJT Japanese](anki-japanese-support.html)
  для создания фуриганы.
* Поле `SentEng` пригодится при работе с
  [subs2srs](our-immersion-learning-toolset.html#subs2srs)
  и готовыми колодами, такими как
  [Ankidrone Essentials](ankidrone-essentials.html).
* Поля `SentAudio` и `Image` заполняет [mpvacious](mining-from-movies-and-tv-shows.html).
* Если задать для `VocabDef` значение `{clipboard-text}`,
  вы сможете сами выделить нужную часть определения
  и нажать `Ctrl+C` перед созданием карточки.
* Поле `VocabAudio` оставьте пустым.
  Я не рекомендую указывать в нём `{audio}`,
  потому что все стандартные источники аудио в Rikaitan
  часто выдают аудиофайлы с **неправильным произношением** и неверным питч-акцентом.
  Например, вместо `はば` вы услышите `はは`, а вместо `ほせい` услышите `ぼせい`.
  Для изучения языка это плохо и даже вредно.
  Кроме того, с `{audio}` карточки создаются заметно медленнее,
  поскольку Rikaitan каждый раз обращается к серверам произношения и скачивает аудиофайл.
  Вместо этого можно использовать [источники аудио](anki-japanese-support.html#audio-files) из AJT Japanese.

### Handlebars

Под *Handlebars* обычно подразумевают форматирование карточек Anki, которые создаёт Rikaitan.
Настройки Handlebars находятся в разделе
«Settings» > «Anki» > «Configure Anki card templates...».
Вам могут посоветовать изменить шаблоны Handlebars,
но что бы вы ни сделали, ваши настройки
всё равно слетят при следующем обновлении Rikaitan, и предотвратить это нельзя.

Лучше изменить оформление типа записи прямо в Anki.
Например, чтобы убрать маркеры списков из словарных статей, скопируйте код ниже.
Этот фрагмент взят из типа записи
[Japanese sentences](https://github.com/Ajatt-Tools/AnkiNoteTypes/tree/main/templates/Japanese%20sentences)
из нашей коллекции.

```
ul, ol {
    list-style-type: none;
    display: inline;
    margin: 0px;
    padding: 0px;
}
```

### Размер всплывающего окна

По умолчанию всплывающее окно довольно маленькое,
из-за чего трудно пользоваться моноязычными словарями.
Чтобы увеличить окно, откройте «Settings» > «Position & Size» и задайте больший размер.
Я использую `480x480`.

### Оформление

Благодаря поддержке CSS в Rikaitan можно многое изменить в оформлении.
Чтобы настроить внешний вид всплывающего окна, откройте
«Settings» > «Appearance» > «Configure custom CSS...».

Большинство пользователей обходится простыми настройками,
но я хотел бы рассказать о нескольких важных изменениях.

1) **Скройте фуригану.**
   Во всплывающем окне сразу видны чтения всех кандзи.
   Это нежелательно: прежде чем подсматривать чтение, лучше попытаться вспомнить его самостоятельно.
   С кодом ниже фуригана появится только при наведении указателя мыши на слово.

   ```
   ruby rt { visibility: hidden; }
   ruby:hover rt { visibility: visible; }
   ```
1) **Увеличьте размер шрифта.**
   По умолчанию шрифт в Rikaitan очень мелкий.
   Если вы пользуетесь моноязычными словарями, читать такой мелкий текст будет неудобно.
   Чтобы увеличить шрифт, можно использовать следующий код.

   ```
   .gloss-content { font-size: 1.5em; }
   ```

   Или более сложный набор правил с отдельными стилями для всплывающих окон и страницы поиска.

   ```
   /* popup */
   [data-page-type="popup"] .gloss-content  {
       font-size: clamp(1rem, 6.5vw, 4rem);
       font-weight: 300;
   }
   /* search page */
   [data-page-type="search"] .gloss-content {
       font-size: 2rem;
   }
   ```

   Подберите удобный для вас размер.
   Вы также можете [задать другой шрифт](japanese-fonts.html#rikaitan)
   с помощью свойства `font-family`.
1) **Уменьшите теги.**
   Теги не так уж важны, поэтому ради экономии места их можно немного уменьшить.

   ```
   .tag-label-content { font-size: 12px; }
   ```

   ```
   [data-page-type="popup"] .tag-label-content {
       font-size: 3vw;
       font-weight: 300;
   }
   ```
1) **Оформите всплывающее окно в стиле карточки Anki.**
   Тогда всплывающие окна будут похожи на ваши карточки с таргет-словом в предложении.

   ```
   .content-body {
       background-color: #fffaf0;
       color: #2a1b0a;
   }
   [class^=tag],
   [class*=icon] {
       filter: sepia(50%);
   }
   [class^=tag] {
       font-size: 0.9rem;
       font-weight: 300;
   }
   ```
1) **Прочее.**
   С помощью CSS можно сделать почти всё.

   Чтобы узнать имя класса, к которому нужно применить стили,
   щёлкните правой кнопкой мыши по нужной части всплывающего окна и выберите «Inspect».
   Вы увидите HTML-структуру окна.
   Классы указаны внутри HTML-тегов.
   Например, у тега ниже имя класса `gloss-content`.

   ```
   <span class="gloss-content" lang="ja">...</span>
   ```

### Профили

Настройте второй профиль, чтобы при майнинге было проще переключаться между созданием
[простых карточек со словами](discussing-various-card-templates.html#prostye-kartochki-so-slovami) (simple word cards)
и
[карточек с таргет-словом в предложении](discussing-various-card-templates.html#kartochki-s-target-slovom-v-predlozhenii) (targeted sentence cards).
Откройте «Settings» > «Profile» > «Configure profiles...».
В разделе «Conditions» выберите:

```
if "Modifier Keys" "Include" "Ctrl"
```

<p align="center"><img alt="Условия выбора профиля" src="../blog/img/yomichan-profile-conditions.webp"></p>
<p align="center"><i>Условия выбора профиля.</i></p>

В качестве клавиши-модификатора (modifier key) можно выбрать любую клавишу.
Чтобы указать `Ctrl`, иногда приходится одновременно нажимать Ctrl и Shift.
Похоже, это ошибка в Rikaitan.

Выберите другой профиль для редактирования в разделе «Profile» > «Editing profile»,
вернитесь в [настройки Anki](#nastroiki-anki) и настройте второй тип записи для майнинга простых карточек со словами.
Образец типа записи можно найти
[здесь](https://github.com/Ajatt-Tools/AnkiNoteTypes/tree/main/templates/Japanese%20words).
Теперь при нажатии `Shift+Ctrl` во время чтения
Rikaitan будет использовать новый профиль.

### Шаблоны замены

Если Rikaitan не находит такие слова, как
`近々` или `屡々`,
попробуйте добавить следующий шаблон замены (replacement pattern).
Откройте «Settings» > «Translation» > «Configure custom text replacement patterns…»,
затем нажмите «Add».

* Pattern: `(.)々`
* Replacement: `$1$1`

### Рекурсивный поиск

Если вы только начали пользоваться моноязычными словарями,
вам, вероятно, часто приходится искать значения слов из самих определений.

<p align="center"><img alt="Вложенное всплывающее окно" src="../blog/img/child-popup.webp"></p>
<p align="center"><i>Рекурсивный поиск (recursive lookups).</i></p>

Чтобы включить эту функцию, откройте «Settings» > «Popup».
Измените следующие настройки:

* «Allow scanning popup content»: включите.
* «Maximum number of child popups»: укажите любое большое число.
  Когда вы пользуетесь [моноязычными словарями](going-monolingual.html),
  важно иметь возможность искать любые незнакомые слова **внутри** определений.
* «Allow scanning popup source terms»: включите.

<p align="center"><img class="shadow" alt="Настройки вложенных всплывающих окон" src="../blog/img/child-popups-settings.webp"></p>
<p align="center"><i>Настройки.</i></p>

### Сочетания клавиш

В Rikaitan есть одна вещь, которая, пожалуй, раздражает всех.
Чтобы найти нужное определение, приходится прокручивать список вниз.
Пока это не свело вас с ума,
измените пару сочетаний клавиш.
Откройте «Settings» > «Shortcuts» > «Configure standard keyboard shortcuts…».

* Переход к предыдущей статье (Go to previous entry): `Shift`+`K` или `K`.
* Переход к следующей статье (Go to next entry): `Shift`+`J` или `J`.

С этими клавишами вы сможете быстрее переходить от одной словарной статьи к другой.
Вам больше не придётся прокручивать список,
что особенно удобно, если у вас установлено много моноязычных словарей.

<p align="center"><img class="shadow" alt="Настройка сочетаний клавиш" src="../blog/img/yomichan-shortcuts.webp"></p>
<p align="center"><i>Сочетания клавиш.</i></p>

### Как свернуть словари

Откройте «Appearance» > «Configure collapsible dictionaries…».
Здесь можно скрыть определения из отдельных словарей.

<p align="center"><img alt="Как свернуть JMdict" src="../blog/img/yomichan-collapse.webp"></p>
<p align="center"><i>Снимок экрана.</i></p>

Эта функция может пригодиться при переходе на моноязычные словари (going monolingual).
После установки японских толковых словарей (Jp-Jp)
скройте JMdict и другие двуязычные словари,
чтобы не ассоциировать японские слова с их английскими переводами.

Скрыть двуязычные словари и удалить их не одно и то же.
Часто встречаются слова, для которых в японских толковых словарях нет определений.
Без JMdict Rikaitan не сможет разобрать такие слова.

### Звук

Поскольку в предлагаемых аудиофайлах слова произносятся неправильно,
просто отключите их и используйте другие источники аудио.
Добавлять аудиофайлы на карточки Anki умеет AJT Japanese.

* «Auto-play search result audio»: отключите.
* «Enable audio playback for terms»: отключите.

### Прочие настройки

* «General» > «Show the welcome guide on browser startup»: отключите.
* «Scanning» > «Scan delay»: укажите `0`. Лишние задержки вам ни к чему.
* «Popup Position & Size» > «Scale»: подберите удобный масштаб.
* «Text Parsing» > «Show space between parsed words»: отключите.
* «Clipboard» > «Enable search page clipboard text monitoring»: включите.

<p align="center"><img alt="Настройка задержки сканирования" class="shadow" src="../blog/img/rikaitan-scan-delay.webp"></p>
<p align="center"><i>Задержка сканирования.</i></p>

## Как пользоваться Rikaitan

Чтобы открыть всплывающее окно Rikaitan, наведите указатель мыши на японский текст, удерживая Shift.

Попробуйте на этом примере:

```
私達はイラク出身です。
```

<p align="center"><img class="shadow" alt="Всплывающее окно Rikaitan" src="../blog/img/yomichan_popup.webp"></p>
<p align="center"><i>Всплывающее окно Rikaitan.</i></p>

Во всплывающем окне определения сгруппированы по словарям.
Чтобы закрыть окно, нажмите `Esc` или щёлкните мышью за его пределами.
Если у вас установлен словарь кандзи
(например, [KANJIDIC](rikaitan-dictionaries.html#slovari-dlia-nachinaiushchikh)),
нажмите на любой кандзи в выражении, чтобы узнать о нём больше.

[Rikaitan Search](what-is-yomichan-search.html)
это страница поиска по словарям.
Если включить отслеживание буфера обмена (clipboard monitoring),
Rikaitan сможет автоматически искать текст, который вы туда копируете.
Это удобно, когда вы читаете мангу, книги или смотрите видео в `mpv`.

Чтобы услышать, как примерно произносится слово,
включите воспроизведение звука в настройках (Settings), затем нажмите
![Воспроизвести звук](https://raw.githubusercontent.com/Ajatt-Tools/rikaitan/dc12cc05c4cfedfab355f8d6516063c417c2eb33/ext/images/play-audio.svg).
Rikaitan использует те источники аудио, которые вы настроили.
Стандартные онлайн-источники удобны, но произношение в них бывает неточным,
особенно для японского языка.
**Не доверяйте** стандартным источникам аудио
и не добавляйте аудиофайлы из них в Anki по причинам, о которых я говорил выше.
Чтобы получить более точное произношение,
настройте собственный источник аудио, в котором слова произносят носители языка.

[AJT Japanese](https://ankiweb.net/shared/info/1344485230)
для Anki
решает эту проблему с произношением:
дополнение позволяет настроить собственный источник аудио
с аудиозаписями, на которых слова произносят носители языка.
Аудиофайлы можно автоматически скачивать и добавлять в Anki
при создании новой карточки или обновлении существующей.

Кнопка ![Добавить запись с выражением](https://raw.githubusercontent.com/Ajatt-Tools/rikaitan/dc12cc05c4cfedfab355f8d6516063c417c2eb33/ext/images/big-circle.svg)
добавляет запись (note) в Anki одним щелчком.
Rikaitan поддерживает несколько форматов карточек,
для каждого можно выбрать тип записи (note type), настроить соответствие полей (field mappings) и задать значок.
Когда вы настроите [тип записи и колоду](setting-up-yomichan.html#nastroiki-anki),
вы сможете создавать правильно оформленные
[карточки с таргет-словом в предложении](discussing-various-card-templates.html#kartochki-s-target-slovom-v-predlozhenii) (targeted sentence cards)
прямо во время чтения.

## Rikaitan PDF Viewer

[Rikaitan PDF Viewer](https://rikaitan.github.io/rikaitan-pdf-viewer/web/).
Читайте PDF-файлы с поддержкой сканирования текста в Rikaitan.
