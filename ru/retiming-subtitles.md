---
title: "Изменение таймингов субтитров"
date: 1634149975
tags: ["guide", "mpv"]
position: [48, 0]
updated: "29 December 2026"
---

Чтение субтитров на изучаемом языке
помогает лучше освоить язык
и пополнить словарный запас за просмотром фильмов и сериалов.
Часто бывает так:
вы скачиваете архив с субтитрами к сериалу
и обнаруживаете, что они не совпадают по времени с видео у вас на компьютере.
В этой статье мы разберём, как синхронизировать субтитры с видео.

****

## Где найти субтитры

Ссылки на японские субтитры вы найдёте в разделе
[«Ресурсы»](resources.html#iaponskie-subtitry).

## Загрузка субтитров

[mpv](https://wiki.archlinux.org/title/Mpv)
может автоматически находить и загружать субтитры, когда вы открываете видео.
Чтобы mpv загружал файлы субтитров, в названии которых есть имя видеофайла, включите нечёткий поиск (**fuzzy**).
Если вы хотите хранить субтитры в отдельной подпапке,
перечислите в параметре `sub-file-paths` названия папок, в которых их нужно искать, через двоеточие.

Добавьте следующие настройки в `~/.config/mpv/mpv.conf`.

```
sub-auto=fuzzy
subs-with-matching-audio=yes
sub-file-paths=ass:srt:sub:subs:subtitles:subs.en:subs.ja
```

Файл субтитров можно загрузить, перетащив его в окно mpv,
но для этого нужен графический файловый менеджер (file manager).
Сегодня многие пользуются файловыми менеджерами, которые работают в терминале.
Я пользуюсь [lf](https://github.com/gokcehan/lf).
Советую переименовать файлы субтитров заранее, чтобы mpv сам загружал их при открытии видео.
Для этого подойдёт
[vidir](https://archlinux.org/packages/extra/x86_64/moreutils/)
или команда [bulkrename](https://github.com/tatsumoto-ren/dotfiles/blob/f610dd8d0c6903a805835d311824340215b420de/.config/lf/lfrc#L179-L198)
в lf.

## Распаковка архивов

Ещё одна полезная программа для работы с субтитрами называется
[atool](https://archlinux.org/packages/community/any/atool/).
Если вы скачиваете субтитры в архивах, распакуйте их с помощью atool.
Чтобы распаковывать выбранные архивы по нажатию <kbd>E</kbd>, добавьте эту строку в `~/.config/lf/lfrc`:

```
# Extract archives by pressing `E`.
map E !atool -x $fx
```

## Переименование субтитров

Чтобы `mpv` автоматически загружал субтитры, дайте каждому файлу субтитров
то же имя, что и у соответствующего видеофайла, но сохраните исходное расширение.
Например, если видеофайл называется `Steins;Gate 01.mkv`, назовите файл субтитров `Steins;Gate 01.srt`.
Я предпочитаю один раз переименовать файлы, чтобы mpv каждый раз загружал нужные субтитры.
Переименовать сразу все файлы в папке или только выбранные можно в
`lf`,
файловом менеджере для терминала.

Чтобы переименовывать несколько файлов за раз в `lf`, укажите в
[переменной окружения](how-do-i-change-an-environment-variable.html) (environment variable) `EDITOR`
свой любимый текстовый редактор.
Я пользуюсь [Neovim](https://wiki.archlinux.org/title/Neovim),
поэтому в настройках командной оболочки (shell) у меня прописано `export EDITOR="nvim"`.

### Как пользоваться bulkrename

Добавьте следующую [команду](https://github.com/tatsumoto-ren/dotfiles/blob/f610dd8d0c6903a805835d311824340215b420de/.config/lf/lfrc#L179-L198)
и [привязку клавиши](https://github.com/tatsumoto-ren/dotfiles/blob/f610dd8d0c6903a805835d311824340215b420de/.config/lf/lfrc#L313)
в `~/.config/lf/lfrc`.

```
cmd bulkrename ${{
    tmpfile_old="$(mktemp)"
    tmpfile_new="$(mktemp)"

    [ -n "$fs" ] && fs=$(basename -a $fs) || fs=$(ls -A)

    echo "$fs" > "$tmpfile_old"
    echo "$fs" > "$tmpfile_new"
    $EDITOR "$tmpfile_new"

    [ "$(wc -l < "$tmpfile_old")" -eq "$(wc -l < "$tmpfile_new")" ] || { rm -f "$tmpfile_old" "$tmpfile_new"; exit 1; }

    paste "$tmpfile_old" "$tmpfile_new" | while IFS="$(printf '\t')" read -r src dst
    do
        [ "$src" = "$dst" ] || [ -e "$dst" ] || mv -- "$src" "$dst"
    done

    rm -f -- "$tmpfile_old" "$tmpfile_new"
    lf -remote "send $id unselect"
}}

# Set the `b` key to call bulkrename.
map b bulkrename
```

1. Откройте в lf папку с субтитрами.
2. Выберите пробелом (`Space`) каждый файл субтитров, который хотите переименовать.
   Если ничего не выбрать, в список попадут все файлы и папки, в том числе скрытые.
3. Нажмите `b`, чтобы открыть список имён файлов в текстовом редакторе.
4. Отредактируйте имена прямо в списке, оставляя по одному имени на строку.
   Не добавляйте и не удаляйте строки и не меняйте их порядок.
   Команда сопоставляет новые имена со старыми по номерам строк.
5. Сохраните изменения и закройте редактор, чтобы переименовать файлы субтитров.
   Если файл с новым именем уже существует, команда пропустит этот пункт списка.

Я использую эти [настройки Zsh](https://github.com/tatsumoto-ren/dotfiles/blob/f610dd8d0c6903a805835d311824340215b420de/.config/lf/lfrc#L16-L18),
чтобы lf разбивал список выбранных файлов по строкам и сохранял пробелы в именах файлов.

### Как пользоваться vidir

`vidir`
тоже позволяет переименовать сразу несколько файлов.
Установите `moreutils` и добавьте в `~/.config/lf/lfrc` следующую привязку клавиши:

```
# Set the `b` key to call vidir.
map b $vidir
```

Действуйте так же, как в разделе [«Как пользоваться bulkrename»](#kak-polzovatsia-bulkrename):
откройте папку с субтитрами в lf, нажмите `b`,
отредактируйте имена файлов,
оставив номера в начале каждой строки без изменений,
затем сохраните изменения и закройте редактор.

Посмотрите
[это видео на ![YouTube](../blog/img/youtube_logo.webp)](https://redirect.invidious.io/watch?v=qasLFv8Rv7o),
чтобы увидеть, как это работает.

<video width="1920" muted controls>
	<source src="../blog/vid/bulk_renaming_japanese_subtitles.mp4" type="video/mp4">
	<source src="https://tatsumoto-ren.github.io/blog/vid/bulk_renaming_japanese_subtitles.mp4" type="video/mp4">
	<source src="https://ajatt.top/blog/vid/bulk_renaming_japanese_subtitles.mp4" type="video/mp4">
</video>

Для этого примера я скачал
[субтитры](https://kitsunekko.net/dirlist.php?dir=subtitles/japanese/Stein;Gate/&sort=date&order=desc)
к аниме
[Steins;Gate](https://myanimelist.net/anime/9253/)
с сайта
[Kitsunekko.net](resources.html#iaponskie-subtitry).

## Извлечение встроенных субтитров

Часто бывает полезно извлечь встроенные субтитры, чтобы по ним подогнать время показа других субтитров.
Скорее всего, в видео встроены любительские субтитры на английском,
а подогнать вы хотите японские субтитры, скачанные с Kitsunekko.

Чтобы за один раз извлечь встроенные субтитры из всех видео в папке, воспользуйтесь циклом в Bash.

```bash
for video in ./*.mkv; do
	ffmpeg -i "$video" -f srt "${video%.*}".srt
done
```

Иногда в видео несколько дорожек субтитров.
Чтобы узнать, какую из них извлечь, воспользуйтесь `ffprobe`.

```bash
ffprobe -loglevel error -select_streams s -show_entries stream_tags=language,title:stream=index -of compact video.mkv
```

Чтобы указать, какой поток извлечь, используйте параметр `-map`.
Например, для дорожки номер 1 укажите `-map 0:1`.

```bash
ffmpeg -i video.mkv -map 0:1 -f srt subs.srt
```

С помощью похожего цикла в Bash можно преобразовать имеющиеся субтитры из одного формата в другой.
В этом примере можно поменять `ass` и `srt` местами.

```bash
for sub in ./*.ass; do
	ffmpeg -i "$sub" -f srt "${sub%.*}".srt
done
```

## Способы синхронизации субтитров

Сегодня синхронизировать субтитры можно двумя способами:

1) Вручную подогнать время показа субтитров с помощью утилиты из комплекта
   [subs2srs](our-immersion-learning-toolset.html#subs2srs)
   или настроить задержку субтитров в mpv.
2) Воспользоваться программой для автоматической синхронизации:
   [ffsubsync](https://github.com/smacke/ffsubsync)
   или
   [alass](https://github.com/kaegi/alass).

Если в субтитрах много пауз на рекламу, FFsubsync и alass не справятся с синхронизацией,
разве что в самом видео есть точно такие же паузы, а такое почти не встречается.
В остальных случаях автоматически подогнать субтитры почти всегда быстрее, чем вручную.

## Синхронизация вручную

### В mpv

Если субтитры лишь немного отстают от видео или опережают его, помогут встроенные команды mpv.

Добавьте следующие строки в `~/.config/mpv/input.conf`.

```
# Add/subtract 100 ms delay from subs
Z add sub-delay +0.1
z add sub-delay -0.1

# Adjust timing to previous/next subtitle
X sub-step 1
x sub-step -1
```

Попробуйте подобрать подходящее время показа субтитров,
нажимая `z`, `Z`, `x` и `X`.

* `z` и `Z` меняют задержку субтитров.
* `x` и `X` позволяют перейти к предыдущей или следующей реплике.

По моему опыту,
обычно этого хватает.
Но бывает,
что одними средствами mpv подогнать субтитры не удаётся.
Тогда стоит попробовать другие способы.

### В subs2srs

В комплект subs2srs входит
[утилита для изменения таймингов субтитров](http://subs2srs.sourceforge.net/SubsReTimer/usage.html).
После установки subs2srs вы найдёте её в меню приложений.
Она пригодится, если у вас есть другой файл субтитров, уже синхронизированный с видео.
Выберите строки субтитров и нажмите `Time shift`,
чтобы «скопировать» время показа из одного файла в другой.
Утилита автоматически сдвинет на тот же промежуток времени
все строки субтитров, которые идут после выбранной.

<p align="center"><img class="shadow" alt="Утилита для синхронизации субтитров из комплекта subs2srs" src="../blog/img/subs2srs-retimer.webp"></p>
<p align="center"><i>Снимок экрана.</i></p>

## Автоматическая синхронизация

### С помощью FFsubsync

Программа FFsubsync
автоматически синхронизирует субтитры.
За основу при синхронизации
можно взять другой файл субтитров с правильными таймингами
или само видео.

Сначала установите `ffmpeg` и `pipx`, затем саму программу FFsubsync.

```bash
sudo pacman -S --needed ffmpeg python-pipx
pipx install ffsubsync
```

Прочитайте [инструкцию по применению](https://github.com/smacke/ffsubsync#usage) на GitHub,
чтобы узнать, как синхронизировать отдельные файлы.

Я советую синхронизировать сразу несколько файлов с помощью цикла в Bash.
Допустим, видеофайлы лежат в текущей папке,
субтитры, которые я хочу синхронизировать, находятся в папке `subs.ja`,
субтитры с правильными таймингами лежат в папке `subs.en`,
а все файлы субтитров имеют формат `ass`.

Этот цикл подгоняет все японские субтитры в папке по соответствующим английским субтитрам.

```bash
for reference in ./subs.en/*.ass; do
	to_retime=${reference//.en/.ja}
	retimed=${to_retime%.*}_retimed.${to_retime##*.}
	ffsubsync "$reference" -i "$to_retime" -o "$retimed"
done
```

А этот цикл подгоняет все японские субтитры по соответствующим видеофайлам.

```bash
for reference in ./*.mkv; do
	to_retime=./subs.ja/$(basename "${reference/.mkv/.ass}")
	retimed=${to_retime%.*}_retimed.${to_retime##*.}
	ffsubsync "$reference" -i "$to_retime" -o "$retimed"
done
```

### С помощью alass

Программа alass
похожа на FFsubsync.
Работает она точно так же, только интерфейс командной строки (command line interface) немного отличается.
В Arch Linux установить alass можно из
[AUR](https://aur.archlinux.org/packages/?O=0&K=alass).
Примеры циклов на Bash, приведённые выше, подойдут и для alass,
если убрать параметры `-i` и `-o`, которые этой программе не нужны.
Подробные инструкции вы найдёте в документации на GitHub.

### С помощью autosubsync-mpv

Чтобы ещё больше автоматизировать работу с FFsubsync и alass, воспользуйтесь
[autosubsync-mpv](https://github.com/Ajatt-Tools/autosubsync-mpv).
Это дополнение для медиаплеера mpv.
Посмотрите
[это видео](https://redirect.invidious.io/watch?v=w1vwnUiF6Bc),
чтобы узнать, как оно работает и как его настроить.

Прежде чем пользоваться autosubsync-mpv, убедитесь, что у вас установлены `mpv`, `ffmpeg`, `pipx` и `ffsubsync`.
Выполните следующие команды.

```bash
sudo pacman -S --needed mpv ffmpeg python-pipx
pipx install ffsubsync
```

Скачайте и установите дополнение для mpv.

```bash
mkdir -p ~/.config/mpv/scripts/
git clone 'https://github.com/Ajatt-Tools/autosubsync-mpv' ~/.config/mpv/scripts/autosubsync
```

Во время просмотра видео в mpv
нажмите `n`, чтобы открыть меню дополнения.
В нём три пункта:

* Синхронизировать по звуку (`Sync to audio`)
* Синхронизировать по другим субтитрам (`Sync to another subtitle`)
* Сохранить текущие тайминги (`Save current timings`).

Если у вас есть синхронизированные субтитры на другом языке, выберите `Sync to another subtitle`.
В противном случае выберите `Sync to audio`.
Если вы подогнали время показа субтитров клавишами `z` и `Z` в mpv,
выберите `Save current timings`, чтобы сохранить изменения в файле.
