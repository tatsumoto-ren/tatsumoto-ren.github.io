---
title: "Изменение таймингов субтитров"
date: 1634149975
tags: ["guide", "mpv"]
position: [48, 0]
updated: "29 December 2026"
---

<div class="translation-note">

**Примечание:** Обратите внимание, что эта статья ещё не переведена полностью.
Если вы хотите помочь, [присоединяйтесь к нашему сообществу](join-our-community.html)
и [создайте pull request на GitHub](https://github.com/tatsumoto-ren/tatsumoto-ren.github.io).

</div>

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

## Extracting internal subtitles

Often you want to extract internal subtitles to use them as reference for retiming.
Most likely the internal subtitles are going to be English fansubs
and the ones you want to retime are Japanese subtitles downloaded from kitsunekko.

To extract all internal subtitles from videos in a folder in one go you can use a bash loop.

```bash
for video in ./*.mkv; do
	ffmpeg -i "$video" -f srt "${video%.*}".srt
done
```

Sometimes a video contains multiple subtitle tracks.
To find out which one to extract, use `ffprobe`.

```bash
ffprobe -loglevel error -select_streams s -show_entries stream_tags=language,title:stream=index -of compact video.mkv
```

To select a stream to extract, specify the `-map` parameter.
E.g., to extract track #1 you use `-map 0:1`.

```bash
ffmpeg -i video.mkv -map 0:1 -f srt subs.srt
```

Similarly, use a bash loop to convert existing subtitles from one format to another.
You can swap `ass` and `srt` in the example.

```bash
for sub in ./*.ass; do
	ffmpeg -i "$sub" -f srt "${sub%.*}".srt
done
```

## Retiming methods

There are two methods of retiming subtitles available today:

1) Manually adjusting timings using the retimer included with
   [subs2srs](our-immersion-learning-toolset.html#subs2srs)
   or by adjusting the subtitle delay in mpv.
2) Using an automatic tool,
   [ffsubsync](https://github.com/smacke/ffsubsync)
   or
   [alass](https://github.com/kaegi/alass).

FFsubsync and alass fail to retime subtitle files with lots of commercial breaks
unless the same breaks are present in the video file, which is almost never the case.
Otherwise, the automatic tools are almost always faster than using a manual retimer.

## Manual retiming

### In mpv

If the timings are not too far off, you can adjust them in mpv by using built-in commands.

Add the following lines to `~/.config/mpv/input.conf`.

```
# Add/subtract 100 ms delay from subs
Z add sub-delay +0.1
z add sub-delay -0.1

# Adjust timing to previous/next subtitle
X sub-step 1
x sub-step -1
```

Try to find the right timings
by pressing `z`, `Z`, `x` and `X`.

* `z` and `Z` change the subtitle delay,
* `x` and `X` jump between adjacent subtitles.

In my experience,
this method is usually sufficient.
However,
if you are unable to adjust your subtitles using MPV alone,
consider other options.

### With subs2srs

[Subs2srs](our-immersion-learning-toolset.html#subs2srs) ships with a
[sub retimer tool](http://subs2srs.sourceforge.net/SubsReTimer/usage.html).
After you install subs2srs, you can find the retimer by its desktop entry.
This tool is helpful when you have a reference subtitle file that is already synced.
By selecting subtitle lines and pressing "Time shift"
you "copy" timings from one file to the other.
The retimer tool automatically applies time shifts
to all subtitle lines following the one you select.

<p align="center"><img class="shadow" alt="subs2srs retimer" src="../blog/img/subs2srs-retimer.webp"></p>
<p align="center"><i>Screenshot.</i></p>

## Automatic retiming

### With FFsubsync

[FFsubsync](https://github.com/smacke/ffsubsync)
is an automatic synchronization utility.
When synchronizing,
you can use a correctly synchronized subtitle file or a video
as a reference for synchronization.

To install FFsubsync, first install `ffmpeg`, `pipx`, then the program itself.

```bash
sudo pacman -S --needed ffmpeg python-pipx
pipx install ffsubsync
```

Read [Usage](https://github.com/smacke/ffsubsync#usage) on GitHub
to understand how to use the program to retime individual files.

I recommend retiming subtitles in bulk, using a bash-loop.
For this example let's say the videos are stored in the current directory,
the subtitle files I want to retime are stored in the `subs.ja` directory
the reference subtitles are stored in the `subs.en` directory
and all subtitles are in `ass` format.

This loop retimes all Japanese subs in the folder using the corresponding English subs as reference.

```bash
for reference in ./subs.en/*.ass; do
	to_retime=${reference//.en/.ja}
	retimed=${to_retime%.*}_retimed.${to_retime##*.}
	ffsubsync "$reference" -i "$to_retime" -o "$retimed"
done
```

This loop retimes all Japanese subs using the corresponding videos as reference.

```bash
for reference in ./*.mkv; do
	to_retime=./subs.ja/$(basename "${reference/.mkv/.ass}")
	retimed=${to_retime%.*}_retimed.${to_retime##*.}
	ffsubsync "$reference" -i "$to_retime" -o "$retimed"
done
```

### With alass

[alass](https://github.com/kaegi/alass)
is a program similar to FFsubsync.
It works exactly like FFsubsync but its command line interface differs a little.
Arch Linux users can install alass from
[the AUR](https://aur.archlinux.org/packages/?O=0&K=alass).
You can use the example bash loops shown above with alass
if you remove `-i` and `-o` since alass doesn't need them.
Refer to the docs on GitHub for more detailed instructions.

### With autosubsync-mpv

Retiming with FFsubsync and alass can be further automated by using
[autosubsync-mpv](https://github.com/Ajatt-Tools/autosubsync-mpv).
Autosubsync-mpv is an add-on for the mpv media player.
Watch
[this video](https://redirect.invidious.io/watch?v=w1vwnUiF6Bc)
to see how it works and how to set it up.

To use autosubsync-mpv first ensure that `mpv`, `ffmpeg`, `pipx` and `ffsubsync` are installed.
Run the following commands.

```bash
sudo pacman -S --needed mpv ffmpeg python-pipx
pipx install ffsubsync
```

Download and install the mpv add-on.

```bash
mkdir -p ~/.config/mpv/scripts/
git clone 'https://github.com/Ajatt-Tools/autosubsync-mpv' ~/.config/mpv/scripts/autosubsync
```

When you watch a video in mpv,
press `n` to bring the add-on's menu.
It's going to give you the following options:

* Sync to audio
* Sync to another subtitle
* Save current timings.

Choose `Sync to another subtitle` if you have a reference subtitle in another language.
Otherwise, choose `Sync to audio`.
If you have made changes to the timings by pressing `z` and `Z` in mpv,
you have an option to permanently save them to a file if you choose `Save current timings`.
