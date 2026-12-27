---
title: "Retiming subtitles"
date: 1634149975
tags: ["guide", "mpv"]
position: [48, 0]
updated: "27 December 2026"
---

Reading target language subtitles
is a great way to improve at your target language
and grow your vocabulary when watching movies and TV-shows.
Often,
after downloading an archive with subtitles for a show
you find that the subtitles are not in sync with the video files you have on your computer.
In this article let's discuss what you can do to sync them.

****

## Obtaining subtitles

Japanese subtitles can be found in
[Resources](resources.html#japanese-subtitles).

## Loading subtitles

[mpv](https://wiki.archlinux.org/title/Mpv)
can automatically detect and load subtitle files when you open a video.
To make mpv load subtitle files whose names contain the media filename, enable **fuzzy** searching.
To store subtitles in a separate subfolder,
list the folder names to search, separated by colons, in the `sub-file-paths` parameter.

Add the following settings to `~/.config/mpv/mpv.conf`.

```
sub-auto=fuzzy
subs-with-matching-audio=yes
sub-file-paths=ass:srt:sub:subs:subtitles:subs.en:subs.ja
```

Although you can load a subtitle file by dragging and dropping it into an mpv window,
you need a graphical file manager to do that.
These days, many people use file managers that run in the terminal.
I use [lf](https://github.com/gokcehan/lf) as my file manager.
I recommend renaming subtitle files before opening a video so mpv loads them automatically.
To do that, use
[vidir](https://archlinux.org/packages/extra/x86_64/moreutils/)
or the [bulkrename](https://github.com/tatsumoto-ren/dotfiles/blob/f610dd8d0c6903a805835d311824340215b420de/.config/lf/lfrc#L179-L198)
command.

## Extracting archives

Another useful program is
[atool](https://archlinux.org/packages/community/any/atool/).
If you download subtitles in archives, use atool to extract them.
Add this line to `~/.config/lf/lfrc` to extract selected archives by pressing <kbd>E</kbd>:

```
# Extract archives by pressing `E`.
map E !atool -x $fx
```

## Renaming subtitles

`mpv` will load subtitles automatically if each subtitle file has
the same name as the corresponding video, but keeps its original extension.
For example, if the video is `Steins;Gate 01.mkv`, name the subtitle file `Steins;Gate 01.srt`.
I prefer to rename the subtitle files once so mpv loads the right subtitles every time.
You can rename an entire folder or selected files at once in
[lf](https://github.com/gokcehan/lf),
a file manager that runs in the terminal.

To bulk rename files in `lf`, set the `EDITOR`
[environment variable](how-do-i-change-an-environment-variable.html)
to your preferred text editor.
I use [Neovim](https://wiki.archlinux.org/title/Neovim),
so I have `export EDITOR="nvim"` in my shell configuration.

### Using bulkrename

Add the following [command](https://github.com/tatsumoto-ren/dotfiles/blob/f610dd8d0c6903a805835d311824340215b420de/.config/lf/lfrc#L179-L198)
and [key binding](https://github.com/tatsumoto-ren/dotfiles/blob/f610dd8d0c6903a805835d311824340215b420de/.config/lf/lfrc#L313)
to `~/.config/lf/lfrc`.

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

1. Open the directory containing the subtitles in lf.
2. Press `Space` to select each subtitle file you want to rename.
   If you leave everything unselected, the command lists all files and directories, including hidden ones.
3. Press `b` to open the list of filenames in your editor.
4. Edit the filenames in place, keeping one filename per line.
   Don't add, delete, or reorder lines.
   The command matches each new name to the original by line number.
5. Save the file and exit the editor to rename the subtitle files.
   The command skips any rename if the destination already exists.

I use these [Zsh settings](https://github.com/tatsumoto-ren/dotfiles/blob/f610dd8d0c6903a805835d311824340215b420de/.config/lf/lfrc#L16-L18)
so lf splits the list of selected filenames at line breaks and preserves spaces within filenames.

### Using vidir

[vidir](https://archlinux.org/packages/extra/x86_64/moreutils/)
is another tool for renaming multiple files at once.
Install `moreutils` and add this binding in `~/.config/lf/lfrc` to use it:

```
# Set the `b` key to call vidir.
map b $vidir
```

Follow the same steps as in [Using bulkrename](#using-bulkrename):
open the subtitle directory in lf, press `b`,
edit the filenames,
leave the numbers at the start of each line unchanged,
then save and quit.

Watch
[this video on ![YouTube](img/youtube_logo.webp)](https://redirect.invidious.io/watch?v=qasLFv8Rv7o)
to see how it works.

<video width="1920" muted controls>
	<source src="vid/bulk_renaming_japanese_subtitles.mp4" type="video/mp4">
	<source src="https://tatsumoto-ren.github.io/blog/vid/bulk_renaming_japanese_subtitles.mp4" type="video/mp4">
	<source src="https://ajatt.top/blog/vid/bulk_renaming_japanese_subtitles.mp4" type="video/mp4">
</video>

For this example, I downloaded
[subs](https://kitsunekko.net/dirlist.php?dir=subtitles/japanese/Stein;Gate/&sort=date&order=desc)
for
[Steins;Gate](https://myanimelist.net/anime/9253/)
from
[Kitsunekko.net](resources.html#japanese-subtitles).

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

<p align="center"><img class="shadow" alt="subs2srs retimer" src="img/subs2srs-retimer.webp"></p>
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
