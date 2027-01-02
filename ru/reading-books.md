---
title: "Чтение книг"
date: 1678350776
tags: ["guide"]
position: [46]
updated: "02 January 2027"
---

Читать книги просто.
Для этого не нужно много технических средств.
Для сравнения:
когда вы смотрите фильм,
вам нужна программа, которая умеет создавать карточки Anki из субтитров.
Или, например,
когда вы читаете мангу,
вам нужна программа оптического распознавания символов (OCR), чтобы извлекать текст из изображений.
А для чтения книги порой достаточно
держать под рукой словарь, чтобы узнавать значения незнакомых слов.
И, конечно, нужна программа, в которой можно открыть и прочитать книгу.
Если же книга бумажная, вам даже компьютер не нужен.
И всё же я хотел бы поделиться несколькими советами.

В этой статье мы разберём несколько приёмов, которые помогут вам
читать книги на японском с большей лёгкостью и удовольствием.

****

## Где брать книги

Достать книги можно разными способами.
Для вашего удобства
я собрал ссылки на разные источники в [списке ресурсов](resources.html#knigi).
По моему опыту, на `Zlibrary` и торрент-трекерах можно найти почти всё, что нужно.

Стоит избегать [Amazon](https://stallman.org/amazon.html)
и книг с [DRM](https://drm.info/what-is-drm.en.html).

## Программы для чтения книг

Большинство читалок,
[перечисленных на ArchWiki](https://wiki.archlinux.org/title/List_of_applications/Documents#Readers_and_viewers),
никуда не годятся.
Но есть и неплохие.
[crqt-ng](#crqt-ng)
я пользуюсь чаще всего.

<p align="center"><img src="../blog/img/coolreader-yomichan.webp" alt="crqt-ng и Rikaitan Search"></p>
<p align="center"><i>Окна crqt-ng и Rikaitan Search рядом в i3wm.</i></p>

**Примечание:** другие читалки вы найдёте в разделе
[«Список программ»](#spisok-programm).

## Чтение на Android

Если у вас есть устройство на [Android](our-immersion-learning-toolset.html#android),
попробуйте [KOReader](https://f-droid.org/en/packages/org.koreader.launcher.fdroid/) из F-Droid.
KOReader это читалка,
которую разработали для устройств с экранами на электронных чернилах (E-Ink),
но пользоваться ею можно и на Android.
Она правильно отображает фуригану.

Программа [поддерживает](https://github.com/koreader/koreader/wiki/Dictionary-support) словари `StarDict`.
Словари можно скачать
[отсюда](https://mega.nz/folder/rIIHhAxb#d6GV9ZNTj9gUEaQtfGluqg/folder/LYAmgLLI)
или использовать свои,
предварительно преобразовав их в формат `StarDict`
с помощью [PyGlossary](https://github.com/ilius/pyglossary).
Поместите словари в каталог `/sdcard/koreader/data/dict`.
[В вики KOReader](https://github.com/koreader/koreader/wiki/Dictionary-support)
вы найдёте подробные инструкции.

Если хотите создавать карточки Anki,
установите [плагин Anki для KOReader](https://github.com/Ajatt-Tools/anki.koplugin).

## Чтение с аудиокнигой

Этот совет для тех, кто ещё не привык читать на иностранном языке.
Если во время чтения слушать аудиокнигу, легче понять, что происходит,
и запомнить, как произносятся слова, которые вы читаете.

Если книга написана давно,
например если это одно из произведений Нацумэ Сосэки (`夏目漱石`),
аудиокнигу можно скачать прямо [с YouTube](immersion-with-youtube.html#yt-dlp).
А вот аудиоверсии большинства современных книг
придётся искать на торрент-трекерах или где-нибудь ещё.

[mpvacious](mining-from-movies-and-tv-shows.html#mpvacious) умеет создавать карточки Anki из аудиофайлов.
Карточки по аудиокнигам создаются почти так же, как по фильмам и сериалам,
только начало и конец фрагмента нужно отмечать вручную,
а снимка кадра не будет, поскольку в файле нет видеодорожки.
Если у вас установлен mpvacious, откройте аудиокнигу в mpv командой `mpv /path/to/file`.
Каждый раз, когда захотите создать карточку,
нажмите <kbd>a</kbd>, чтобы открыть расширенное меню,
нажмите <kbd>s</kbd>, чтобы отметить начало фрагмента,
перемотайте запись до конца фразы с помощью стрелок или клавиш `h` и `l`
и нажмите <kbd>e</kbd>, чтобы отметить конец фрагмента.
Нажмите <kbd>n</kbd>, чтобы создать карточку,
или <kbd>m</kbd>, чтобы обновить существующую.

Иногда вместе с аудиокнигами на торрентах раздают и файлы субтитров,
например [в этой раздаче](https://nyaa.si/view/2077196).
Когда вы откроете аудиокнигу в mpv, субтитры должны загрузиться автоматически.
Можно слушать аудиокнигу и создавать карточки так же, как при просмотре
[серии аниме](mining-from-movies-and-tv-shows.html).

## Как убрать паузы из аудиокниги

Прежде чем слушать аудиокнигу,
возможно, вы захотите вырезать из неё все фрагменты, в которых нет речи, то есть паузы.
Для этого должно хватить следующей команды.
Чтобы её выполнить, нужно установить FFmpeg.

```
ffmpeg -i /path/to/audiobook -af silenceremove=stop_periods=-1:stop_duration=0.3:stop_threshold=-50dB -c:a libopus /path/to/output.opus
```

* Добавьте эту команду в `.bashrc` в виде функции, чтобы не копировать её каждый раз.
* См. [справку по фильтру silenceremove](http://underpop.online.fr/f/ffmpeg/help/silenceremove.htm.gz).

## Портативные устройства для чтения

Есть портативные устройства, предназначенные специально для чтения книг.
Мой совет тот же, что и в случае с [Android](our-immersion-learning-toolset.html#android):
найдите устройство, которым можно пользоваться без несвободных программ.
И уж точно не покупайте [Amazon Swindle](should-i-buy-a-kindle-to-read-japanese-books.html).

Многие хотят читать с экрана на электронных чернилах.
У меня никогда не было такого устройства.
Главное преимущество, судя по всему, в том, что глаза устают меньше,
чем при чтении с экрана компьютера.
Один из примеров таких устройств: [PineNote](https://wiki.pine64.org/wiki/PineNote).

[KOReader](resources.html#chtenie-elektronnykh-knig)
это программа для чтения книг на устройствах с экранами на электронных чернилах.
В ней можно устанавливать словари,
что очень удобно для тех, кто изучает языки.
Если у вас есть такое устройство, попробуйте KOReader.

## Список программ

### [crqt-ng](https://gitlab.com/coolreader-ng/crqt-ng/)

Читалка электронных книг.
[Пакет в AUR](https://aur.archlinux.org/packages?K=crqt).

В crqt-ng многое сделано как надо.

* В интерфейсе используются штатные элементы управления Qt (native widgets), без всякой гадости вроде Electron и JavaScript.
* Правильно отображает фуригану.
* Вместо китайских шрифтов можно выбрать японские.
  Это важно, потому что в китайском и японском языках одни и те же иероглифы
  в печати [выглядят по-разному](japanese-fonts.html#kitaiskie-nachertaniia-ieroglifov).
* Программа не тормозит.
* Есть режим непрерывной прокрутки.
* Можно создавать закладки.
  К ним легко перейти,
  их количество ничем не ограничено,
  и они хорошо заметны.
* При выделении текста программа может автоматически копировать его в системный буфер обмена.
  Это особенно удобно,
  если вы хотите пользоваться `crqt-ng` вместе с [Rikaitan Search](what-is-yomichan-search.html),
  [Qolibri](setting-up-qolibri.html#watch-clipboard)
  или [GoldenDict](setting-up-goldendict.html#kak-vkliuchit-otslezhivanie-bufera-obmena).

После установки откройте настройки (Settings), перейдите на вкладку «Styles»
и в поле «Default font» выберите японский шрифт, который вам нравится,
чтобы программа не подставляла [китайские начертания](japanese-fonts.html#kitaiskie-nachertaniia-ieroglifov).
Мне подошёл [Yu Mincho](https://disk.yandex.com/d/cj0hetiqGjhDiA/Yu%20Mincho).
С японскими шрифтами `Noto` часть знаков по-прежнему отображалась в китайском начертании.
На вкладке «Page» можно выбрать режим просмотра (View Mode).
У меня выбран «Scroll View».
На вкладке «Window»
можно включить свою тему [kvantum](setting-up-anki.html#kvantum).
В crqt-ng можно настроить автоматическое копирование выделенного текста в буфер обмена.
Это удобно при работе с [Rikaitan Search](what-is-yomichan-search.html).
Для этого на вкладке «Window» включите пункт «automatically copy when selected».

Чтобы добавить закладку, выделите текст и нажмите <kbd>Ctrl</kbd>+<kbd>B</kbd>.
Чтобы посмотреть сохранённые закладки, нажмите <kbd>F6</kbd>.

### [Foliate](https://johnfactotum.github.io/foliate/)

Простая современная читалка.
[Пакет для Arch Linux](https://archlinux.org/packages/?name=foliate).

Если книги не открываются, выполните команду `chmod`
из [обсуждения ошибки](https://github.com/johnfactotum/foliate/issues/668).
В **Preferences** выберите «Copy» для параметра «When a word is selected»
и «Copy» для «When multiple words are selected».
Этого должно хватить для удобной работы в Foliate с
[Rikaitan Search](what-is-yomichan-search.html).
В разделе меню «Advanced» выберите для «Layout» значение «Scrolled»,
чтобы страницы не тормозили и вёрстка не менялась.

Клавиша `n` открывает следующую страницу, а `p` возвращает на предыдущую.
Для прокрутки без мыши используйте `j` и `k`.

### [KOReader](https://koreader.rocks/)

[KOReader](https://github.com/koreader/koreader) это читалка,
которую разработали для устройств с экранами на электронных чернилах, но пользоваться ею можно и на компьютере.
Она правильно отображает фуригану.

Рекомендую установить
[пакет AppImage из AUR](https://aur.archlinux.org/packages/koreader-appimage/).
Можно попробовать и пакет
[koreader-bin](https://aur.archlinux.org/packages/koreader-bin)
из AUR, но он работает не у всех.

Программа [поддерживает](https://github.com/koreader/koreader/wiki/Dictionary-support) словари `StarDict`.
Словари можно скачать
[отсюда](https://mega.nz/folder/rIIHhAxb#d6GV9ZNTj9gUEaQtfGluqg/folder/LYAmgLLI)
или использовать свои,
предварительно преобразовав их в формат `StarDict`
с помощью [PyGlossary](https://github.com/ilius/pyglossary).
В GNU/Linux поместите словари в каталог `~/.config/koreader/data/dict`.
Для других платформ см. [инструкцию в вики](https://github.com/koreader/koreader/wiki/Dictionary-support).

В разделе «Font» отметьте «Enable system fonts» (флажок в начале списка шрифтов),
чтобы получить доступ к своим [японским шрифтам](japanese-fonts.html).
Затем в настройках документа выберите `Noto Serif CJK JP` или аналогичный японский шрифт.

Для создания карточек Anki установите [плагин Anki для KOReader](https://github.com/Ajatt-Tools/anki.koplugin).

### [Zathura](https://wiki.archlinux.org/title/Zathura)

Минималистичная программа для просмотра документов.
Неправильно отображает фуригану.

### [calibre](https://archlinux.org/packages/community/x86_64/calibre/)

Программа для управления электронной библиотекой.
Её используют в основном для преобразования книг из разных форматов, в том числе azw3, в epub.
Для самого чтения она не очень удобна.

### [AJATT Reader](https://reader.ajatt.top/)

Браузерная читалка с поддержкой [Rikaitan](setting-up-yomichan.html).
Чтобы ею пользоваться, нужно всё время держать браузер открытым,
поэтому я не могу рекомендовать её всем.
