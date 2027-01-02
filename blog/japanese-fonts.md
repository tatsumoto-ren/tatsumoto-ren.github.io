---
title: "Japanese fonts"
date: 1624216840
tags: ["guide"]
position: [16]
updated: "02 January 2027"
---

On a freshly installed GNU/Linux distro,
Japanese characters may not look pretty.
This can be fixed by installing
[Japanese fonts](https://wiki.archlinux.org/title/Localization/Japanese#Fonts)
and creating a proper
[Fontconfig](https://wiki.archlinux.org/title/Font_configuration)
configuration file.

****

## Chinese glyphs

> Unicode is a retarded pile of crap maintained by morons.
>
> *― A comment on Ask Ubuntu*

One thing to beware of is Chinese glyphs.
Unicode uses a unified database for CJK characters called Unihan.
Unfortunately, kanji characters in Chinese and Japanese don't look the same.
Depending on the font used,
a single Unicode character may be represented by different glyphs.
If your system prioritizes Chinese fonts over Japanese fonts,
it will display kanji with a Chinese font instead of a Japanese one,
and it's not what you want.
No matter what OS or device you use, you may be affected if your settings are off.

Certain kanji characters may look drastically different if a Chinese font is used.
A prominent example is `直`.
This kanji is quite common and can be seen in words like `正直` or `直ぐ`.

<p align="center"><img src="img/glyph_comparison.webp"></p>
<p align="center"><i>Noto Serif CJK SC vs Noto Serif CJK JP.</i></p>

<img src="img/unihan test.webp" float="right">

If `直` and `置` render without the vertical line on the left side,
your browser is using Chinese fonts for Japanese.
You need to install Japanese fonts and change your system settings.

## Locale

First and foremost, ensure that you have [generated the Japanese locale](japanese-locale.html).
You may have font-rendering issues if you don't do that.

## Installing fonts

Essential fonts are
[otf-ipafont](https://archlinux.org/packages/extra/any/otf-ipafont/)
or
[noto-fonts-cjk](https://archlinux.org/packages/extra/any/noto-fonts-cjk/).
I also recommend installing Noto fonts for non-Asian languages and the Noto Emoji font.

On Arch-based distros, you can do everything with this command:

```
sudo pacman -S --needed otf-ipafont noto-fonts noto-fonts-cjk noto-fonts-emoji
```

In [Resources](resources.html#fonts), you will find other fonts I recommend.
For example, `花園明朝` is a good fallback font.
It supports over 100,000 characters.

If you're installing fonts manually,
they need to be saved in a directory known to Fontconfig.
Use `~/.local/share/fonts/` for your account or `/usr/local/share/fonts/` for all users.

To list installed fonts, run `fc-list`.
To update the font cache, run `fc-cache -fv`
(usually unnecessary as software using the fontconfig library does this).

## Managing fonts

<img alt="screenshot" float="right" src="img/font-compare.webp">

Install [font-manager](https://archlinux.org/packages/extra/x86_64/font-manager/)
to preview and manage fonts.
This program lets you compare fonts side by side, which is really useful.
To compare two or more fonts,
press the *three-dot* button in the top left corner of the window and select "Compare".

## Fontconfig

[Fontconfig](https://wiki.archlinux.org/title/Font_configuration)
determines the system-wide font settings.
You can use Fontconfig to set the fonts for all the programs you use at once,
instead of adjusting them one by one.
This affects the fonts in your browser, Rikaitan popups, Anki, and so on.
The settings below apply only to your user account.

**Note:** As with most configurations,
it is necessary to manually create the corresponding folder in your home directory
before creating the configuration file:

```
mkdir -p -- ~/.config/fontconfig/conf.d/
```

Then, create a config file named `~/.config/fontconfig/conf.d/99-japanese-fonts.conf`.
The filename must start with a digit.
Fontconfig reads the numbered `.conf` files in this directory in alphabetical order.
The system reads this file to discover the preferred fonts and rendering settings.
After making changes to the configuration file,
you may need to restart the applications to load the new settings.

Below you will find the recommended configuration file for rendering Japanese fonts.

<p align="center"><a class="download_button" href="https://github.com/tatsumoto-ren/dotfiles/blob/main/.config/fontconfig/conf.d/99-japanese-fonts.conf">Download</a></p>

To check whether Fontconfig loaded the file and see which font it picks for `直` and `置`,
run these commands:

```
fc-conflist | grep -F '99-japanese-fonts.conf'
fc-match 'sans-serif:lang=ja:charset=76f4 7f6e'
```

In the first command's output, look for a `+` next to the file path.
The second command shows which sans-serif font Fontconfig selects for those two kanji in Japanese.
On my computer, it's `Noto Sans CJK JP`.

Without the settings, Japanese text looks pixelated.
Truly a nightmare.

<p align="center"><img alt="comparison" src="img/fontconfig_difference.webp"></p>
<p align="center"><i>A file manager app before and after applying Fontconfig settings.</i></p>

## Disable text glowing

With sub-pixel rendering
[set to "rgb"](https://wiki.archlinux.org/title/Font_configuration#Subpixel_layout),
colored fringes appear around letters, making the text glow and become hard to read.
Chances are, your system enables it by default.

To disable sub-pixel RGB rendering with Fontconfig,
remove the corresponding symlink from `/etc/fonts/conf.d` if it's present.

```
if [ -L /etc/fonts/conf.d/10-sub-pixel-rgb.conf ]; then
    sudo rm -- /etc/fonts/conf.d/10-sub-pixel-rgb.conf
fi
```

Copy (or symlink) the file that disables sub-pixel RGB rendering
from `/usr/share/fontconfig/conf.avail`
to `/etc/fonts/conf.d` or `~/.config/fontconfig/conf.d`.

```
cp -- /usr/share/fontconfig/conf.avail/10-sub-pixel-none.conf ~/.config/fontconfig/conf.d/
```

In case this file is not available on your system,
[get it from my dotfiles](https://github.com/tatsumoto-ren/dotfiles/blob/main/.config/fontconfig/conf.d/10-no-sub-pixel.conf).
Or save the following as `~/.config/fontconfig/conf.d/10-no-sub-pixel.conf`:

```
<?xml version="1.0"?>
<!DOCTYPE fontconfig SYSTEM "urn:fontconfig:fonts.dtd">
<fontconfig>
  <description>Disable sub-pixel rendering</description>
  <match target="pattern">
    <edit name="rgba" mode="append"><const>none</const></edit>
  </match>
</fontconfig>
```

To check whether Fontconfig has disabled sub-pixel rendering, run:

```
fc-match -v 'sans-serif:lang=ja' | grep -w rgba
```

If you see `rgba: 5(i)(w)`, the `5` means `none` (sub-pixel rendering is off).

**Tip:** Install `etckeeper` to see when software updates mess with your `/etc` directory.

## Bitmap fonts

According to the ArchWiki,
bitmap fonts are sometimes used as fallbacks for missing fonts,
which may cause text to be rendered pixelated.
If you think you need them, open `99-japanese-fonts.conf` and set `embeddedbitmap` to `true`.
Otherwise, set it to `false`.

```
<match target="font">
	<edit name="embeddedbitmap" mode="assign">
	    <bool>true</bool>
	</edit>
</match>
```

## Fonts in GTK apps

Install [lxappearance](https://archlinux.org/packages/?name=lxappearance).
The program lets you change various font settings.
In the "Widget" tab, select a font that can display Japanese characters.
For example, "Noto Sans CJK JP".
Antialiasing and hinting aren't too noticeable, so
feel free to experiment for yourself.
I just leave them on.

<p align="center"><img class="shadow" alt="lxappearance" src="img/lxappearance_font_settings.webp"></p>

The setting that does noticeably affect how text looks is sub-pixel geometry.
If it's set to "RGB", the text turns into a rainbow, so I recommend keeping it at "none".

<p align="center"><img alt="comparison" src="img/rgb_on_off.webp"></p>
<p align="center"><i>RGB on and off.</i></p>

Some X11 applications ignore Fontconfig settings.
If they use Xft, you can try
[X resources](https://wiki.archlinux.org/title/X_resources).
This also works for X11 applications running under XWayland.
Below is a snippet from my `~/.Xresources` file.

```
Xft.antialias:	1
Xft.autohint:	0
Xft.dpi:	96
Xft.hinting:	1
Xft.hintstyle:	hintslight
Xft.lcdfilter:	lcddefault
Xft.rgba:	none
```

On Arch Linux, `xrdb` comes with the `xorg-xrdb` package.
Run `xrdb -merge ~/.Xresources` and restart the application.

**Note:** Make sure that you load the X resources file on login.
If you use `startx` and the file isn't loaded automatically,
add `xrdb -merge ~/.Xresources` to `~/.xinitrc` before the line that starts your window manager.
Refer to the ArchWiki for instructions.

## i3wm

To render Japanese characters in window titles and in the bar,
[i3wm](https://i3wm.org/) users can specify Japanese fonts in the config file.

Edit `~/.config/i3/config` and define a list of fonts separated by commas.
Font size is added once at the end of the line.
Here's an example:

```
font pango: Hack, IPAPGothic, Noto Sans Mono CJK JP, FontAwesome, Hack Nerd Font Mono 9
```

If your `bar` block has its own `font` line, update that line too.
Save the file and run `i3 reload` to apply the changes.

* My `i3` config can be found [in my dotfiles](https://github.com/tatsumoto-ren/dotfiles/blob/main/.config/i3/config).
* [i3 config reference](https://i3wm.org/docs/userguide.html#fonts).

## Firefox

[Firefox](https://wiki.archlinux.org/title/List_of_applications/Internet#Gecko-based)
should automatically pick up your Fontconfig settings.
These instructions also apply to Firefox forks, including [LibreWolf](https://librewolf.net/).
If it doesn't, go to "Settings", search for "Fonts" and open the advanced font settings.
Choose "Japanese" under "Fonts for" and select the Japanese fonts you installed.

It is a good idea to disable the
"Allow pages to choose their own fonts, instead of your selections above" setting.
It can interfere with the fonts set with Fontconfig.

## Rikaitan

Likewise, no special configuration is required.
If you wish to specify a different font, edit the Popup CSS.

Go to Rikaitan Settings > "Appearance" > "Configure custom CSS...".
Use the browser's "Inspect" feature to find out the names of the CSS classes you want to apply font settings to.
For example, the content of dictionary definitions
can be styled by editing rules for `.gloss-content`.
Alternatively, you can apply settings to `body` to change the font of the entire Popup.

```
.gloss-content {
   font-family: Yu Mincho;
}
```

## Anki

Anki has a feature that allows you to
[store font files](https://docs.ankiweb.net/manual/templates/styling#installing-fonts) in the `collection.media` folder
and sync them across all your devices, including mobile.
This feature isn't needed for Anki to display the fonts correctly.
They should work as long as you've followed the steps above.
Instead, it lets you use the same fonts on all your devices
without having to install them on each device separately.

The
[recommended example deck](setting-up-anki.html#import-an-example-mining-deck)
comes with built-in Japanese fonts, so no additional action is needed.
If you wish to use a different deck, follow the steps below.

1) Copy the font file of your choice to `~/.local/share/Anki2/PROFILE/collection.media`,
where `PROFILE` is your profile name.
Start the filename with `_` so Anki won't list the font as unused when you run "Tools" > "Check Media".
For this example, I'm going to use a font called `_yumin.ttf`.
2) Open your Note Type settings.
Go to "Tools" > "Manage Note Types" > choose your Note Type > "Cards" > "Styling".
3) Paste the following CSS to tell Anki to load the font when you open the Reviewer.

	```
	@font-face {
		font-family: "My Yu Mincho";
		src:
			local("Yu Mincho"),
			local("游明朝"),
			url("_yumin.ttf");
	}
	```

	The `local` setting makes sure the font doesn't get loaded
	if it's already installed system-wide.
	Mind what name you specify for the font.
	It is better if you make it unique because on certain systems you may run into a bug
	that prevents different weights of the same font from loading
	if a locally installed font has been found.
4) Scroll down to the `.card` class and replace the font name in `font-family` or add it to the list.

	```
	.card {
		font-family: "My Yu Mincho";
	}
	```

If you review on Android,
note that there's a bug that causes AnkiDroid to run out of memory
and crash when using fonts stored in `collection.media`.
If this happens to you,
consider installing a different WebView implementation or not using custom fonts at all.

## Android

If you happen to see Chinese fonts on Android,
simply add Japanese to the list of system languages.
To do so, go to "Settings" > "System" > "Language and input".

<p align="center"><img style="width: 400px;" alt="android settings" src="img/android_languages.webp"></p>
<p align="center"><i>A list of system languages.</i></p>

## Conclusion

Now that you've configured Japanese fonts, you're ready to learn Japanese.
You won't accidentally learn Chinese versions of kanji
because your computer refuses to render them with Japanese glyphs.

<p align="center"><img style="width: 600px;" src="img/japanese_text.webp"></p>
<p align="center"><i>How Japanese looks on my computer.</i></p>

Now I hope you see why GNU/Linux is the best OS for learning Japanese.
On Windows, fonts look like shit no matter what you do to fix them.
They're pixelated, and they literally glow.

<p align="center"><img alt="comparison" src="img/windows_ui_example.webp"></p>
<p align="center"><i>How fonts typically look on Windows.</i></p>
