---
title: "Setting up Anki"
date: 1609127492
tags: ["anki", "guide"]
position: [-9999, 13]
updated: "08 December 2026"
---

[Anki](https://wiki.archlinux.org/title/Anki)
is a
[Spaced repetition](https://wikipedia.org/wiki/Spaced_repetition?lang=en)
system (SRS), a program which allows you to create, manage and review
[flashcards](https://wikipedia.org/wiki/Flashcard?lang=en).

Many language learners find Anki useful to quickly memorize (front-load)
core vocabulary of their target language (TL),
as well as help them remember new material later.

One of the downsides of Anki is that it can be *a little* difficult to learn how to use.
Depending on how you use it,
you can either greatly decrease your time spent studying
or make using Anki a living hell for yourself.
If you find yourself confused about how Anki works,
it is recommended that you read the [Anki manual](https://docs.ankiweb.net/manual/intro).
However, because it's highly detailed and technical,
the bulk of this article will focus on explaining the most useful Anki settings
to help you get things up and running as quickly as possible.

****

## Installation

<img alt="anki logo" src="img/anki_logo.webp" float="right">

There are several ways to install Anki.

* Using your distribution's package manager ([pacman](https://wiki.archlinux.org/title/Pacman), apt, dnf, etc.).
* Using [pipx](https://pipx.pypa.io/stable/), a software installer for Python programs.
* By downloading a release from the official website.

The first method guarantees that you'll have the right dependencies installed,
but you may get an old version of Anki.
Distro maintainers are not very good at keeping Anki up-to-date,
although on rolling release GNU distributions this is not as noticeable.
The second method guarantees that you get the latest version,
but you need to make sure you have all the dependencies installed.
And the third method is for operating systems that don't have package managers.

Please don't install Anki via [FlatPak](https://flatkill.org/),
Snap packages or other non-native package managers.
People have been reporting various problems connected to these installation methods.

If you are running [Wayland](https://gist.github.com/probonopd/9feb7c20257af5dd915e3a9f2d1f2277),
please upgrade to X11 ([XLibre](https://wiki.archlinux.org/title/XLibre))
to avoid possible issues.

### Using your package manager

* On [Arch Linux](https://wiki.archlinux.org/) and other pacman-based distributions
  Anki is available in the [official repositories](https://wiki.archlinux.org/title/Anki).
  Install Anki with `sudo pacman -S anki` as any other package.
* If you're not an Arch Linux user,
  I'm sure you'll find Anki in repositories of your distribution.
  To find Anki for your OS you can use [pkgs.org](https://pkgs.org/search/?q=Anki).
  Note: `pkgs.org` requires JavaScript to be enabled.
* [Ubuntu](https://ubuntu.com/) users can use the *App Center* to install Anki.
  However, be aware that under the hood it installs a Snap package.
  In addition, your collection will be stored in `~/snap/anki-desktop/`
  instead of the usual `~/.local/share/Anki2`.
* Debian users and users of other *stable* distros should note that
  outdated versions of Anki work poorly with most add-ons, especially new ones.
  Use a version released at least 6 months ago or newer.

### Using pipx

The latest version can be installed with the [aqt](https://pypi.org/project/aqt/) package.

```
$ pipx install aqt
```

<details>
<summary>Notes</summary>

* `pipx` places executable files in `~/.local/bin/` by default.
  Don't forget to add this directory to the
  [PATH](how-do-i-add-a-directory-to-the-path.html).
* To run Anki, type `anki` in the terminal and press Enter.
  However, having a
  [desktop entry](https://wiki.archlinux.org/title/Desktop_entries)
  is more convenient.
  Download
  [this file](https://github.com/tatsumoto-ren/dotfiles/blob/main/.local/share/applications/anki.desktop)
  and save it in `~/.local/share/applications`.
* If after installing Anki with `pipx`
  [Fcitx](https://wiki.archlinux.org/title/Fcitx5)
  doesn't work,
  add `export QT_PLUGIN_PATH=/usr/lib/qt/plugins`
  to the list of [environment variables](how-do-i-change-an-environment-variable.html).
* Anki depends on [mpv](https://mpv.io/) to play audio.
  You have to install it separately with `pacman` or another package manager.
* With [aqt 26.9.5](https://pypi.org/pypi/aqt/26.9.5/json), `pipx` installs PyQt6 and PyQt6-WebEngine automatically.
  The optional `qt` extra pins their versions. You don't need it to install Anki.
  The package does not list PyQt type stubs as runtime dependencies.
* If Anki installs but won't start on GNU+Linux, Qt or WebEngine may be missing a system library.
  Check the startup error against the Anki manual's [Missing Libraries](https://docs.ankiweb.net/manual/platform/linux/missing-libraries) page.
  Use your distribution's package manager to install the missing library.
  By default, Python packages installed by your distribution are not visible inside the `pipx` environment.
  To make those packages available to Anki, use `pipx install --system-site-packages aqt`.

You can tell `pipx` to install a specific version.
This is handy when the latest version malfunctions.
In [aqt 2.1.60](https://pypi.org/pypi/aqt/2.1.60/json), the Qt bindings and WebEngine were optional dependencies.
For that version, request the `qt6` extra to install both:

```
pipx install "aqt[qt6]==2.1.60"
```

</details>

### From the official website

If your operating system has a package manager, like most GNU+Linux distros,
it is not recommended to install directly from the official website,
since a package manager can automate downloading, installing, uninstalling and updating.

But some operating systems, especially Windows-like OSes such as [ReactOS](https://reactos.org/),
don't have this feature.
In this case, head to [apps.ankiweb.net](https://apps.ankiweb.net/) and read the instructions there.

### Troubleshooting

* If you're still unable to install or run Anki, refer to
  [Anki Manual](https://docs.ankiweb.net/manual/platform/linux/installing)
  and
  [Anki Betas guide](https://betas.ankiweb.net/).
* Some people report that they see a black screen on startup,
  and that you should run Anki with the no sandbox parameter: `anki --no-sandbox` to avoid it.

## Sync your devices

By [signing up](https://ankiweb.net/account/register) for AnkiWeb
you can keep your cards synchronized across multiple devices,
like computers, phones, and tablets.

To sync your collection on desktop, press <kbd>Y</kbd> or click "Sync" on the toolbar.

## Anki for Android

Install [AnkiDroid](https://f-droid.org/en/packages/com.ichi2.anki/)
on your Android device and sync your collection.
That lets you review your flashcards when you're out
and do not have access to your computer.

I prefer downloading the latest AnkiDroid alpha from
[GitHub](https://github.com/ankidroid/Anki-Android/releases)
because F-Droid releases tend to lag behind.

## Import an example mining deck

After you install Anki, you need to set up a `Note Type`
to keep your flashcards formatted as you like.
Anki comes with a few basic Note Types, but they aren't suited for learning Japanese.

Because making your own `Note Type` is a tedious process
consisting of essentially adding the fields you need and copy-pasting HTML and CSS,
I recommend you to import a pre-made mining deck.

A sample mining deck can be found here:

* [AnkiWeb](https://ankiweb.net/shared/info/1557722832)
* [Mirror](https://disk.yandex.com/d/BSmZ2mCRgMZHgQ)

## Japanese language support

Press "Tools" > "Add-ons" > "Get Add-ons" to download and install the
[AJT Japanese](https://ankiweb.net/shared/info/1344485230)
add-on.
Then restart.
The add-on is bundled with
[Mecab](https://aur.archlinux.org/packages/mecab-git),
so you don't need to install any additional dependencies.

## Anki settings

In Anki you can learn languages, biology, math, physics, etc.,
and Anki isn't optimized for any of them in particular.

To optimize Anki for language learning
I recommend the following settings.

## Preferences

Preferences control behavior of your Anki collection.
They apply to all decks.
You can access preferences by going to `Tools > Preferences…` on Anki’s main window.

### Appearance

####  Video driver

`Vulkan` is supposed to be the latest and greatest thing out there.
If you encounter visual glitches, set this to `OpenGL` or `Software`.

#### Style

Enabling `Native` styles allows the user to apply their preferred [kvantum](#kvantum) theme
and disables the childish Apple-esque theme that is set by default.

#### Minimalist mode

Newer versions of Anki come with an absolutely horrendous UI.
The minimalist mode was added after a widespread backlash from the users.
Enable it to debloat the UI.

### Review

#### Learn ahead limit

I recommend keeping the value close to the default of 20 minutes.
Mine is `35` minutes.

When you finish your daily reviews and new cards,
Anki will start ignoring intervals of cards in the learning queue
**less** than this value
and will start showing the cards to you right away.
This is good for cards with small intervals because it lets you finish your reps
without breaking the flow and waiting for your cards to become ready to be reviewed.
But if you set the *Learn ahead limit* too high,
cards with longer learning steps will be shown to you too early.
Keeping the value on the lower side enforces the wait time of your steps.
If you set this to `0`, Anki will always wait the full delay, so it's not optimal either.

#### Show play buttons on cards with audio

When learning a foreign language,
adding audio files to your flashcards is essential for learning accurate pronunciations.

#### Spacebar (or Enter) also answers card

I recommend disabling this checkbox.
It is possible to accidentally press <kbd>Space</kbd> twice when grading.
It's also confusing when one key serves two different purposes at the same time.

### Editing

#### Paste clipboard images as PNG

Disable.
PNG images take more disk space than `WebP` or `Avif` images.
To paste images as WebP, install
[this addon](https://ankiweb.net/shared/info/1151815987).

### Syncing

Here you need to ensure that your profile is synced with AnkiWeb.
Log in and enable *synchronize audio and images*.

### Third-party services

Ignore this tab because it suggests using non-free network services.
This tab should be removed from Anki completely.

### Other

<details>

<summary>Deprecated</summary>

* **Show new cards after reviews.**
  You always want to finish your reviews first,
  and you don't want new cards to slow you down.
  You can choose `Show new cards before reviews`
  if you are consistent and feel confident that you will never have a backlog of Anki reviews.
  Mixing is probably the worst way and will confuse you when
  a new card pops up after a streak of mature cards.

  **Note:** This option has been [moved](#display-order) in newer versions.
* **Anki 2021 scheduler.**
  This is a
  [new scheduler](https://docs.ankiweb.net/faqs/the-2021-scheduler)
  that comes with Anki 2.1.45+.
  If your version of Anki doesn't show this option, it has been already enabled by default.
  Otherwise, make sure to enable it.

<p align="center"><img alt="preferences" class="shadow" src="img/anki-preferences.webp"></p>
<p align="center"><i>Preferences.</i></p>

</details>

## Options Groups

Each deck has an Options Group attached to it.
Options Groups define deck-specific settings.
Every deck can have different settings depending on its Options Group.
The sub-deck options will override the parent deck options.
Click `Deck > Options` to access Options Groups settings.
You can hit Manage to create additional options groups.

**Warning:**
If you're running Anki 2.1.45+,
you will be presented with a new "Options Groups" settings dialog.
As usual, Anki developers are making the app worse with each release.
The new UI is bloated and is built with HTML and JavaScript instead of native widgets as before.
If you want to bring up the old version of the dialog,
click "Deck Options" while holding `Shift`.

Consider creating separate Options Groups for *each type of material* you learn.
You can assign each Options group to multiple decks.
This is useful for making small adjustments to individual decks based on the cards the decks store.

<details>

<summary>New menu</summary>

The new Options Groups settings menu
can be seen on Anki starting from 2.1.45.
The options are described later in this article.

<p align="center"><img alt="options groups" src="img/anki-options-groups.webp"></p>
<p align="center"><i>Settings.</i></p>

</details>

Below are the options I recommended using.

### Daily limits

<p align="center"><img alt="new cards" class="shadow" src="img/anki-daily-limits.webp"></p>
<p align="center"><i>Daily limits.</i></p>

#### New cards/day

In general,
this option controls how many cards you learn each day,
but you can always learn more if you want.
The default value of `20` cards is very reasonable and manageable for most users.
However, if you feel overwhelmed by the amount of reviews you have to do,
lower it to about `10` new cards a day.
Doing more cards is also possible if you can keep up with the review load,
but generally in the AJATT community [it is advised](how-to-review.html#new-cards)
to learn no more than `30` new cards a day.

I keep my setting at `0`.
This is because I use [Learn Now Button](https://ankiweb.net/shared/info/1021636467)
to **manually pick** and learn cards from my Sentence Bank.
For me personally it's better than having Anki decide for me.

#### Maximum reviews/day

This value sets an arbitrary cap on the amount of reviews you can do each day.
If the cap is low, your due cards won't magically disappear after you've done with the reviews.
Instead, they will form a backlog of likely forgotten cards.
Because you want to review **all** your due cards every day,
set this at a high value like 9999.

### New cards

<p align="center"><img alt="new cards" class="shadow" src="img/options-groups-new-cards.webp"></p>
<p align="center"><i>New cards.</i></p>

<p align="center"><img alt="new cards" class="shadow" src="img/anki-new-cards-settings.webp"></p>
<p align="center"><i>New cards &mdash; new UI.</i></p>

#### Learning steps

This is the number of times you have to answer `good` on the card before it graduates.
Pressing `Again` on a new card resets the learning steps.

I recommend beginners to stick to the default learning steps of `1 10`.
When you get more familiar with Anki,
you can add your custom steps and experiment with them.
But don't overdo it.
Too many steps will make you spend too much time in Anki
for no substantial gain in retention.
The `learn ahead` option set in the previous section
will make sure that you won't be shown cards with large steps too early.

You can experiment with so-called micro steps
if you see that remembering new cards is more difficult than you thought.
This means specifying an interval in seconds instead of minutes.
For the new settings menu you just type `30s` for 30 seconds.
For the old menu you need to specify a decimal like this: `0.5`.

#### Graduating interval

Every new card eventually passes its final learning step and graduates,
becoming a *review* card.
This parameter sets the first interval that a card gets after it graduates.
`1` day means that you'll have to review the card the next day.

### Reviews

<p align="center"><img alt="reviews" class="shadow" src="img/options-groups-reviews.webp"></p>
<p align="center"><i>Reviews.</i></p>

Most settings that were here have been moved to [Advanced](#advanced) due to an unfortunate UI update.

### Lapses

<p align="center"><img alt="lapses" class="shadow" src="img/options-groups-lapses.webp"></p>
<p align="center"><i>Lapses.</i></p>

<p align="center"><img alt="lapses" class="shadow" src="img/anki-lapses-settings.webp"></p>
<p align="center"><i>Lapses &mdash; new UI.</i></p>

#### Steps (in minutes)

Works similar to the setting in the `New Cards` tab,
except it’s for cards you've pressed “Again” on.
It affects how well you will relearn your lapsed cards.
Beginners should set one learning step and observe their experience.
The default of `10` minutes is okay, but I prefer a slightly bigger one.
Later you can experiment with more learning steps.

#### Leech threshold and Leech action

*Leeches* are cards that you keep on forgetting and relearning over and over.
Keep the leech threshold low (4-6 lapses) and suspend the cards when they become leeches.
You have to properly deal with leeches instead of letting them rotate in your deck and slow you down.
Possible ways to deal with leeches will be explained in [How to review](how-to-review.html#leeches).

### Display order

Here most settings are not that significant.
They control how cards are ordered when you review them.
Feel free to experiment for yourself.

<p align="center"><img alt="display order" class="shadow" src="img/anki-display-order-settings.webp"></p>
<p align="center"><i>Display order &mdash; new UI.</i></p>

#### New/review order

*New/review order* appears to be the new equivalent
of the **Show new cards after reviews** setting that was formerly under [Preferences](#preferences).
To maintain the same behavior, set it to "Show after reviews".
You always want to finish your reviews first before learning new cards.
New cards may slow you down and prevent you from finishing your reviews.

If you have [New cards/day](#new-cards) set to 0, this setting should have no effect.

#### Review sort order

In newer versions of Anki (24.11+) descending retrievability is recommended.
But this option is not for everybody
because it will always try to show easy cards first.

According to Dae,

> Decks can be sorted by descending retrievability.
> Simulations have shown this is a better choice
> [when you have a backlog](how-to-review.html#fighting-backlogs),
> and this sort order is likely to become the default in the future.

### Advanced

#### FSRS

FSRS is a new scheduler that replaces the default one (named `SM2`).
For some reason the setting is located in "Options Groups",
but it applies to the entire Collection (profile).
Leave it disabled.
FSRS isn't mature enough to say it's better than the default scheduler.

Update: FSRS appears to be a dead end.
The best solution would be to deprecate it and invent a completely new scheduling algorithm.
I don't think FSRS will ever be "ready".
Even its creators have admitted it.

One community member tried FSRS and reported:

> I tried FSRS once.
> After about six months it finally optimized to roughly match the early learning intervals
> I was already using with SM2, and they were actually slightly shorter, so it was more work.
> To get there I had to endure its dumb default behavior: 1d → 8d → "you got it wrong" rescheduling,
> or on some older cards it did 18d → 7 months(!),
> and then of course I didn't remember it when it came back.
> It was a massive waste of time.
>
> Even after six months,
> FSRS had worse "ease hell" than SM2.
> It fell into a weird loop of 5d → 5d → 5d intervals repeatedly,
> and sometimes the next interval was shorter than the previous one (e.g., 15d → 11d),
> even though I'd just recalled it after 15 days.
> That was supposedly the "lots of data, well optimized" endpoint,
> and I gave up because it was wasting so much time.

#### Maximum interval

Intervals of your cards can never increase beyond this limit.
I advise setting it as big as possible.
The default is `36500` days, which is equal to `100` years.
However, you can decrease this to a smaller number if you want to ensure long-term retention.

#### Starting ease

Every card has a property called *Ease factor*.
Over time the Ease factor can change and cause negative side effects.
Set the Starting Ease to `131%` to avoid the side effects.
More about it [later](#ease-hell).

#### Easy bonus and Hard interval

Extra multipliers
that are applied to a review card's interval
when you rate it "Easy" or "Hard".

Ignore these settings as you should never use the "Hard" and "Easy" buttons
and don't need to introduce additional variables in the grading process.

<p align="center"><img alt="hard-easy" class="shadow" src="img/anki-buttons.webp"></p>
<p align="center"><i>Hard and Easy buttons.</i></p>

The "Hard" and "Easy" buttons have counter-intuitive effects on Anki's algorithm,
which causes long-term problems with Ease of your cards.

**Note**: [AJT Flexible Grading](https://ankiweb.net/shared/info/1715096333) can hide unwanted buttons.
It is covered in greater detail later.
An alternative way to make "Hard", "Good" and "Easy" buttons behave the same would be
[using the V3 scheduler's custom scheduling mechanism](https://forums.ankiweb.net/t/low-key-anki-with-v3-scheduler-s-custom-scheduling/19707).

#### Interval modifier

A multiplier that is applied to a review interval when answering Again.
When you answer **Good** on a card, its interval is recalculated.

```
New interval = current interval * Card's ease * Interval Modifier
```

By default, new interval is `2.5 * last interval`.
At its default value of 100%, `Interval Modifier` does nothing.
However, this is not what you want
because you've just lowered `Starting Ease` to 131% in a previous setting.
To restore the balance bump `Interval Modifier` up to 192%.
`1.92 * 1.31` is roughly equal to `2.5`.

Later after you've used Anki for a couple of months and have had high *retention rate*,
you can increase the value further and do fewer reviews.
If you forget too many cards, it is recommended to lower it a bit.

#### New interval

You often still somewhat remember a word in Japanese even if you fail the card.
A different context or another word, or studying it on a different day may jog your memory.
Thus, we don't need to *fully* penalize a fail here.

For example, if you use a new interval of 50%,
when you lapse a card and relearn it,
the interval won't be reset back to 1 day.
It will be half of the previous interval.
The recommended range in the AJATT community is between 50 and 75%.

For a `word cards` deck you may set it to about 30-40%
because word cards are noticeably harder than `sentence cards`.
I explain differences between card templates [later](discussing-various-card-templates.html).

## Synchronizing large collections

Don't sync your collection with AnkiWeb
if you store large files in it
or if you are a heavy user of [subs2srs](our-immersion-learning-toolset.html#subs2srs).
`subs2srs` decks take a lot of disk space.
Use a different Anki profile to store them.
The extra profile should not be synced.

To make multiple profiles, press "File" > "Switch profile".

Alternatively, use a personal Anki sync server.
[anki-sync-server](https://aur.archlinux.org/packages/anki-sync-server-git)
is a sync server for Anki which you can sync against instead of AnkiWeb.

## Ease Hell

Ease Hell is when Anki gradually lowers Ease factors of your flashcards,
assuming they are more difficult than they actually are.
A card with a low Ease factor has to be reviewed more often.
As a result, you are forced to review too many cards each day.

Anki decreases the Ease factor of a card every time you fail it or answer "Hard".
This leads to intervals growing slower,
and eventually most of your cards end up having a low Ease factor.
This is when you are in **Ease Hell**.

Similarly, pressing "Easy" causes the Ease to increase.
The intervals of such cards grow faster than normal,
which leads to forgetting in the future.

Side effects of each answer button:

* Again - Ease decreases by 20%.
* Hard - Ease decreases by 15%.
* Good - No side effect.
* Easy - Ease increases by 15%.

The reason I recommend never pressing "Hard" and "Easy" is to avoid the side effects.
But this still leaves the problem with the "Again" button unsolved.
The lowest possible Starting Ease in Anki is `131%`.
By setting **Starting Ease** to the lowest possible value
while simultaneously increasing **Interval Modifier**
you make sure Ease factors of your cards can't decrease anymore,
essentially fixing the issue.

There's a legitimate possibility
that some cards in your collection are more difficult than the others.
To account for that fact
I recommend having a low **Leech threshold**.
The hard cards are going to be suspended sooner.
Once a card *becomes a leech*, you should investigate why it happened.

> Open the Anki Browser and type `tag:leech` to display your leeches.

If you've been using Anki for a while before reading this page
then you'll need to update your collection to reset the Ease factor of the older cards.
To update older cards, use the [ResetEase](https://ankiweb.net/shared/info/819023663) add-on.

More about the Ease Hell:

* [Guide to Anki Intervals and Learning Steps](https://redirect.invidious.io/watch?v=1XaJjbCSXT0)
* [The Ease Factor Problem](https://web.archive.org/web/20200926103540/https://massimmersionapproach.com/table-of-contents/anki/low-key-anki/the-ease-factor-problem/)
* [Ease Hell in Anki](https://readbroca.com/anki/ease-hell/)

## GTK theme

Anki uses the
[Qt](https://wiki.archlinux.org/title/Qt)
toolkit.
If you're not running Plasma (or possibly another Qt-based desktop environment)
Qt applications won't be styled
according to the GTK theme you may have selected.

There are multiple ways
to tell Anki to use your GTK theme.
But before you proceed, go to "Preferences" > "Appearance"
and make sure that "Style" is set to "Native".

### qt5-styleplugins

1) If your version of Anki uses `Qt5`,
   install [qt5-styleplugins](https://aur.archlinux.org/packages/qt5-styleplugins/).
   If your version of Anki uses `Qt6`,
   install [qt6gtk2](https://aur.archlinux.org/packages/qt6gtk2).
2) Set the following
   [environment variable](how-do-i-change-an-environment-variable.html):

   ```
   export QT_QPA_PLATFORMTHEME=gtk2
   ```

Then re-login or reboot.

### kvantum

Install the requirements: `kvantum`, `qt5ct`, `qt6ct`.

```
$ sudo pacman -S kvantum qt5ct qt6ct
```

1) Launch `kvantummanager`,
   select "Change/Delete Theme"
   and select your theme from the combo box.
2) Press "Use this theme", then "Quit".
3) Open `qt5ct`, then `qt6ct`.
   Select `kvantum` as theme engine.
   Apply changes.
4) Set the following
   [environment variable](how-do-i-change-an-environment-variable.html):

   * If your version of Anki uses `Qt6`: `export QT_QPA_PLATFORMTHEME=qt6ct`
   * If your version of Anki uses `Qt5`: `export QT_QPA_PLATFORMTHEME=qt5ct`

Then re-login or reboot.

This method consistently works if Anki uses `Qt5`.
Currently, there are problems with `Qt6`.
To work around it,
install the `Qt5` version of Anki
(and/or [uninstall](https://pip.pypa.io/en/stable/cli/pip_uninstall/) `PyQt6-*` packages with `pip` if they were installed)
and instead of setting the environment variable system-wide,
set it locally.
It can be achieved by launching Anki like this:

```
QT_QPA_PLATFORMTHEME=qt5ct anki
```

To make the setting persist,
in the `.desktop` file (see `pipx` [install notes](setting-up-anki.html#using-pipx)) change `Exec=` to:

```
Exec=env QT_QPA_PLATFORMTHEME=qt5ct anki %f
```

## Trying different versions

If you want to install and test multiple versions of Anki at the same time,
use the following functions.
Add them to your
[~/.bashrc](https://wiki.archlinux.org/title/Bash#Configuration_files)
or
[~/.zshrc](https://wiki.archlinux.org/title/Zsh#Configure_Zsh).

Install a specific version.
For example, run `anki_test_install 2.1.45` to install Anki `2.1.45`.

```
anki_test_install() {
	local -r version=${1:?No version provided.}
	local -r dir=~/.local/share/anki_builds/"anki_$version"
	(
		mkdir -p -- "$dir" && cd -- "$dir" || exit
		python -m venv --system-site-packages pyenv
		./pyenv/bin/pip3 install --upgrade pip
		./pyenv/bin/pip3 install --upgrade --pre "aqt==$version"
	)
}
```

Run a specific version.
This script uses [dmenu](https://wiki.archlinux.org/title/Dmenu) to ask what version you want to run.

```
anki_test_run() {
	local -r dir=~/.local/share/anki_builds
	if [[ $* ]]; then
		local -r choice=$*
	else
		local -r choice=$(find "$dir" -mindepth 1 -maxdepth 1 -type d -printf '%f\n' | dmenu)
	fi
	if [[ -n $choice ]]; then
		(cd -- "$dir/$choice" && ./pyenv/bin/anki)
	fi
}
```

These functions are
[available on my GitHub](https://github.com/tatsumoto-ren/dotfiles/blob/main/.config/shell/functionrc).

## Unicode normalization

If you are studying certain
<abbr title="traditional kanji used in Japan before 1946">旧字体</abbr>
characters,
you may have noticed that when you put them in Anki,
they are [automatically converted](https://docs.ankiweb.net/manual/editing#unicode-normalization)
to their
<abbr title="simplified form of kanji used in Japan since 1946">新字体</abbr>
versions.
For example, you make a card with 「[禎](https://kanji.jitenon.jp/kanjim/6401.html)」,
and when you open the card again,
the kanji is replaced with 「[禎](https://kanji.jitenon.jp/kanjif/2754.html)」.

If you are studying `旧字体` characters,
including certain `人名用漢字`,
and wish to prevent them from being converted into modern equivalents,
open the debug console by pressing <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>;</kbd>
and paste the following.
Press <kbd>Ctrl</kbd>+<kbd>Enter</kbd> to apply.

```
mw.col.conf["normalize_note_text"] = False
```

This setting should be applied **to each collection** (Anki profile) individually.

Read this [Anki forum post](https://forums.ankiweb.net/t/inconsistent-unicode-normalization/22634)
for reference.

## Note Types for Anki

The AJATT community has developed a variety of note types to use in Anki for different purposes,
including language learning.
We store all of our note types in one Git repository for convenience.
You can find the repository [on GitHub](https://github.com/Ajatt-Tools/AnkiNoteTypes).
