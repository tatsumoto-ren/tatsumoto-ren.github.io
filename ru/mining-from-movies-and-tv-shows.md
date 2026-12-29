---
title: "Как майнить предложения из фильмов и сериалов"
date: 1622909216
tags: ["guide", "mpv"]
position: [43, 0]
updated: "29 December 2026"
---

[Майнинг предложений](sentence-mining.html) (sentence mining)
заключается в том, что вы выбираете предложения во время иммерсии (immersion) и создаёте по ним карточки (cards) в Anki.
В каждом таком предложении есть один незнакомый вам элемент,
который называют *таргет-словом* (target word).

Чтобы майнить предложения из фильмов и сериалов,
вам понадобятся видеоплеер `mpv`
и дополнение к нему под названием Mpvacious.

****

## MPV

<img float="right" src="../blog/img/movies.webp" alt="Фильмы и сериалы">

[mpv](https://wiki.archlinux.org/title/Mpv) лучший видеоплеер для тех, кто изучает языки.
Он быстрый, в нём нет ничего лишнего, он поддерживает расширения и все форматы видео.
`mpv` доступен в большинстве дистрибутивов GNU/Linux.
Чтобы установить его в [Arch Linux](https://wiki.archlinux.org/title/Arch_Linux),
выполните следующую команду:

```
$ sudo pacman -S mpv
```

Убедитесь, что у вас установлена версия 0.33.0 или новее.
Если в вашем дистрибутиве такой версии нет,
[здесь](https://mpv.io/installation/)
описаны другие способы установки.

## Настройка mpv

Запустите `mpv` хотя бы один раз, чтобы он создал папку с настройками
по адресу `~/.config/mpv/`.

`mpv` читает настройки из следующих папок и файлов:

* `~/.config/mpv/mpv.conf`.
  Основной файл конфигурации (configuration file).
  В нём хранятся настройки самого плеера.
* `~/.config/mpv/input.conf`. Привязки клавиш (key bindings).
  Помимо клавиш для управления самим плеером,
  здесь можно назначить клавиши для сторонних скриптов.
* `~/.config/mpv/scripts`.
  Здесь хранятся пользовательские скрипты (user scripts).
  Это небольшие программы, которые расширяют возможности плеера.
  Обычно каждый скрипт устанавливают в отдельную папку.
* `~/.config/mpv/script-opts`.
  Файлы настроек установленных скриптов.
  У некоторых скриптов таких файлов нет.

Обратите внимание,
что не все перечисленные папки и файлы создаются автоматически.

Чтобы настроить mpv,
создайте и откройте файл `~/.config/mpv/mpv.conf`.
Этот шаг можно пропустить.

<details>

<summary>Пример файла конфигурации</summary>

```
# Define language preferences
alang=ja,jp,jpn,japanese,en,eng,english,English,enUS,en-US
slang=ja,jp,jpn,japanese,en,eng,english,English,enUS,en-US

# mpv will resume where you left off when you reopen a media file
save-position-on-quit=yes

# Automatically use external subtitle files that contain the name of the media file
sub-auto=fuzzy
subs-with-matching-audio=yes

# Additional folders for storing subtitle files.
# You can drop all subs in the "subs" folder to keep files organized.
sub-file-paths=ass:srt:sub:subs:subtitles

# Subtitle font. Make sure the font you select is installed
# and contains all characters that are included in your subtitle files.
# https://archlinux.org/packages/extra/any/noto-fonts-cjk/
sub-font="Noto Sans CJK JP Regular"

# Change subtitle font size.
sub-font-size=40

# Uncomment this if you want mpv to override styles from SubStation Alpha (.ssa/.ass) subtitles
# sub-ass-override=force

# Improves audio when the playback speed is changed.
af-add=scaletempo2

# Screenshots
screenshot-directory="~/Pictures/Screenshots/"
screenshot-template="%F_%wHh%wMm%wSs%wTms"
screenshot-format=jpg
screenshot-jpeg-quality=90
screenshot-high-bit-depth=yes
```

</details>

**Примечание:**
Чтобы mpv показывал субтитры тем шрифтом, который вы выбрали в настройках, нажмите `u`.
Чтобы этот шрифт использовался всегда, добавьте `sub-ass-override=force` в `mpv.conf`.

В файле `~/.config/mpv/input.conf` задаются привязки клавиш.
Все доступные привязки перечислены в `/usr/share/doc/mpv/input.conf`.

<details>

<summary>Пример input.conf</summary>

```
# Increase / decrease subtitle font size
# Works only when sub-ass-override=force
# https://www.reddit.com/r/mpv/comments/dg5yzj/trouble_decreasing_subtitles_size/
/ add sub-scale +0.1
? add sub-scale -0.1

# Cycle video aspect ratios; "-1" is the container aspect
A cycle-values video-aspect "16:9" "16:10" "4:3" "2.35:1" "-1"

# Vim-like seeking
l seek  5
h seek -5
j seek -60
k seek  60

# Cycle between subtitle files
K cycle sub
J cycle sub down

# Skip to previous/next subtitle line (disabled - use Mpvacioius)
#H no-osd sub-seek -1
#L no-osd sub-seek 1

# Search sub-text on Jisho.org
# https://github.com/mpv-player/mpv/issues/4695#issuecomment-609876072
Ctrl+j run "/bin/sh" "-c" "xdg-open 'https://jisho.org/search?keyword=${sub-text}'"

# skip to next/previous file
> playlist-next
< playlist-prev

# Add/subtract 50 ms delay from subs
Z add sub-delay +0.05
z add sub-delay -0.05

# Adjust timing to previous/next subtitle
X sub-step 1
x sub-step -1

# Toggle OSD visibility
V script-binding visibility
```

</details>

## Где брать видео

Всегда скачивайте то, что смотрите.
Так удобнее работать с файлами,
создавать карточки в Anki,
делать снимки экрана,
вырезать фрагменты видео,
[делать аудиозаписи без пауз между репликами](passive-listening.html) (condensed audio)
и так далее.
Не пользуйтесь «сервисами», которые за вами следят, такими как Netflix, Hulu, VRV, Funimation или Crunchyroll.

При просмотре потокового видео часто не удаётся создать карточку.
Есть обходной путь:
можно вручную записать звук и сделать снимок экрана,
но это очень неудобно.

Видео на японском ищите в разделе [«Материалы для иммерсии»](resources.html#materialy-dlia-immersii),
а о том, как их скачать, читайте в разделе [«Программы для скачивания»](resources.html#programmy-dlia-skachivaniia).

## Где найти субтитры

Чтобы учить японский по видео, например по аниме или японским дорамам,
вам понадобятся японские субтитры.
Найти их можно на странице [«Ресурсы»](resources.html#iaponskie-subtitry).
Не забывайте, что с английскими субтитрами
вы в лучшем случае подтянете английский,
а вот ваш японский лучше не станет.

Мне проще сразу скачать все субтитры ко всем сериалам и хранить их у себя на компьютере.
Это может занять несколько гибибайт на диске,
зато не придётся заходить на сайты с каталогами субтитров
каждый раз, когда вам понадобятся субтитры.
Например, если вы скачаете
[зеркало Kitsunekko](https://github.com/Ajatt-Tools/kitsunekko-mirror),
то сможете
просматривать файлы в [lf](https://wiki.archlinux.org/title/Lf),
а искать их с помощью [fzf](https://wiki.archlinux.org/title/Fzf).
[Посмотрите, как это работает, на ![YouTube](../blog/img/youtube_logo.webp)](https://redirect.invidious.io/watch?v=WVDRbR7C6js).

<video width="1920" controls>
	<source src="../blog/vid/search_anime_subtitles.mp4" type="video/mp4">
	<source src="https://tatsumoto-ren.github.io/blog/vid/search_anime_subtitles.mp4" type="video/mp4">
	<source src="https://ajatt.top/blog/vid/search_anime_subtitles.mp4" type="video/mp4">
</video>

В этом видео
я использую [псевдоним команды](https://wiki.archlinux.org/title/Bash#Aliases) (shell alias),
чтобы перейти в папку с японскими субтитрами к аниме.
А для запуска `fzf` и `lf` я использую сочетания клавиш.
Сочетания клавиш и псевдонимы можно
[настроить](https://wiki.archlinux.org/title/Zsh#Configure_Zsh) в файле `.zshrc`.

```
# Change directory
alias subs='cd -- "/path/to/directory"'
# Ctrl+O to launch lf file manager.
bindkey -s '^o' '^ulf\n'
# Ctrl+F to search directory with fzf.
bindkey -s '^f' '^ucd -- "$(dirname -- "$(fzf)")"\n'
```

Чтобы создать локальное зеркало (local mirror) `kitsunekko`,
воспользуйтесь [kitsunekko-tools](https://github.com/Ajatt-Tools/kitsunekko-tools).
Эта простая программа скачивает все файлы с `kitsunekko`
и сохраняет их в указанной папке на вашем жёстком диске.
Вам понадобится около `8` ГиБ свободного места на диске,
чтобы сохранить копию всего каталога субтитров.

Чтобы mpv загружал нужные субтитры для каждой серии,
[переименуйте файлы субтитров](retiming-subtitles.html#pereimenovanie-subtitrov) так, чтобы их имена совпадали с именами видеофайлов.
О том, как синхронизировать субтитры с видео, читайте в статье
[«Изменение таймингов субтитров»](retiming-subtitles.html).

## Как сгенерировать субтитры

Если вы не можете найти субтитры к видео на изучаемом языке,
их можно сгенерировать с помощью [pyTranscriber](https://aur.archlinux.org/packages/pytranscriber-bin).
Получатся <abbr title="с ошибками">кривые субтитры</abbr>, но это лучше, чем ничего.
Я несколько раз пользовался этой программой для японского.
Ещё один вариант: [Whisper](https://github.com/openai/whisper).

Если у вас установлен [uv](https://archlinux.org/packages/extra/x86_64/uv/), выполните следующую команду:

```
uvx --from openai-whisper whisper "/path/to/video.mkv" \
  --model medium \
  --language ja \
  --output_format srt \
  --output_dir /path/to \
  --verbose False \
  --threads "$(nproc)"
```

Параметр `--model medium` задаёт модель распознавания речи среднего размера.
Вы можете выбрать `large`, `small`
или [другую модель](https://github.com/openai/whisper/blob/86098128c0b4f24f0e2aa2994de830614b474227/README.md#available-models-and-languages)
в зависимости от того, сколько видеопамяти (VRAM) у вас доступно.

## Субтитры в формате SUP

Иногда к видео удаётся найти только субтитры
в виде изображений (`.sup` или `.sub`).
Особенно часто такое бывает с фильмами.
В таких файлах нет текста, поэтому сами по себе они мало чем полезны.
Субтитры в формате SUP можно преобразовать в обычный текст (`.srt`)
с помощью программ для оптического распознавания символов (Optical Character Recognition, OCR),
например [Subtitle Edit](https://aur.archlinux.org/packages/subtitleedit).

## Пользовательские скрипты для mpv

У `mpv` много настроек, и его возможности легко расширить.
Вы можете подстроить под себя и интерфейс, и функции плеера.
Например, можно установить пользовательские скрипты,
которые меняют поведение `mpv` и добавляют новые функции.
Их пишут на таких языках, как Lua и JavaScript.

Список пользовательских скриптов для `mpv` вы найдёте [здесь](https://github.com/mpv-player/mpv/wiki/User-Scripts).

## Mpvacious

[Mpvacious](https://github.com/Ajatt-Tools/mpvacious) это
пользовательский скрипт для видеоплеера mpv,
с помощью которого можно создавать карточки в Anki
во время просмотра фильмов и сериалов на изучаемом языке.

Mpvacious умеет обновлять карточки, которые вы добавляете в Anki с помощью
[GoldenDict](setting-up-goldendict.html),
[Rikaitan](setting-up-yomichan.html)
или любой другой программы, которая работает с AnkiConnect.
Когда вы создаёте новую запись (note),
Mpvacious добавляет в неё медиафайлы (аудиозаписи и изображения).
[Посмотрите, как это работает, на ![YouTube](../blog/img/youtube_logo.webp)](https://redirect.invidious.io/watch?v=vU85ramvyo4).

<video width="1920" controls>
	<source src="../blog/vid/sentence_mining_with_mpvacious.mp4" type="video/mp4">
	<source src="https://tatsumoto-ren.github.io/blog/vid/sentence_mining_with_mpvacious.mp4" type="video/mp4">
	<source src="https://ajatt.top/blog/vid/sentence_mining_with_mpvacious.mp4" type="video/mp4">
</video>

У скрипта много функций и настроек.
Подробности вы найдёте в [документации на GitHub](https://github.com/Ajatt-Tools/mpvacious/blob/master/README.md).
Ниже я расскажу, как сам им пользуюсь.

### Что понадобится

Для работы Mpvacious понадобится дополнение
[AnkiConnect](https://ankiweb.net/shared/info/2055492159)
для Anki.
Если вы пользуетесь X11 ([XLibre](https://wiki.archlinux.org/title/XLibre)), установите
[xclip](https://archlinux.org/packages/extra/x86_64/xclip/)
для копирования текста в буфер обмена (clipboard).
В Wayland для этого нужна программа
[wl-copy](https://archlinux.org/packages/extra/x86_64/wl-clipboard/).

### Установка

Mpvacious можно установить с помощью `git`:

```
$ git clone 'https://github.com/Ajatt-Tools/mpvacious.git' ~/.config/mpv/scripts/mpvacious
```

### Настройка

Скачайте
[образец файла настроек](https://github.com/Ajatt-Tools/mpvacious/blob/master/mpvacious/config/default_config.conf)
и сохраните его под именем `~/.config/mpv/script-opts/subs2srs.conf`.
Если вы используете тип записи (Note Type) из
[рекомендуемой колоды для майнинга](setting-up-anki.html#import-obraztsa-kolody-dlia-maininga),
менять настройки вообще не придётся.
Иначе обязательно измените значения хотя бы следующих переменных:
* `sentence_field`
* `audio_field`
* `image_field`

### Как пользоваться Mpvacious

1) Убедитесь, что Anki запущена.
1) Откройте видео в mpv.
1) Нажмите <kbd>Ctrl</kbd>+<kbd>T</kbd>, чтобы включить автоматическое копирование субтитров в буфер обмена.
1) Откройте GoldenDict
   или запустите браузер и откройте [страницу поиска Rikaitan](what-is-yomichan-search.html) (Rikaitan Search).
1) Включите всплывающее окно (Scan Popup) в GoldenDict или отслеживание буфера обмена в Rikaitan Search.
1) Когда встретите слово, которое хотите замайнить, создайте новую карточку.
1) По умолчанию
   Mpvacious автоматически добавит медиафайлы на карточку.

   Если таймер отслеживания новых записей (new note timer) отключён,
   вернитесь в окно `mpv` и нажмите <kbd>Ctrl</kbd>+<kbd>M</kbd>.

   Если предложение занимает несколько строк субтитров,
   нажмите <kbd>A</kbd>, чтобы открыть расширенное меню (advanced menu).
   Затем отметьте строки, которые хотите добавить на карточку:
   нажмите <kbd>C</kbd> и перемещайтесь по строкам клавишами <kbd>Shift</kbd>+<kbd>H</kbd> и <kbd>Shift</kbd>+<kbd>L</kbd>.
   В конце нажмите <kbd>M</kbd>.
1) Должно открыться окно списка карточек Anki (Browser) с обновлённой карточкой.

Более подробные инструкции вы найдёте в разделе [How to](https://github.com/Ajatt-Tools/mpvacious/tree/master/howto).

### Как создавать карточки без пауз

Можно сохранять предложения на потом, пока не добавляя определений.
Так вы меньше отвлекаетесь от просмотра, ведь не приходится ставить видео на паузу, чтобы заглянуть в словарь.
Нажмите `Ctrl+n`, чтобы создать в Anki карточку с текущей строкой субтитров.
После просмотра откройте список карточек Anki и введите `added:1`, чтобы увидеть все карточки, добавленные сегодня.
Остаётся добавить на карточки определения из словаря.

Если вы хотите создать карточку из нескольких идущих подряд строк субтитров,
воспользуйтесь расширенным меню, как описано в предыдущем разделе.

### Обновление

Чтобы обновить Mpvacious, выполните следующую команду:

```
$ cd ~/.config/mpv/scripts/mpvacious && git pull
```

## Стоит ли пользоваться страницей для перехвата текста (text hooker)?

Нет.

Хотя такие советы встречаются часто,
по-моему, это только усложняет настройку.
С помощью GoldenDict или
Rikaitan Search
добиться того же результата гораздо проще.
