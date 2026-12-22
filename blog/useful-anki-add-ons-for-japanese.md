---
title: "Useful Anki add-ons for Japanese"
date: 1609282554
tags: ["anki", "guide"]
position: [0, 14]
updated: "22 December 2026"
---

In this article,
I'll cover the Anki add-ons I recommend for studying Japanese.
Anki add-ons are small Python programs that extend or modify Anki's functionality.

To install an add-on,
open Anki and go to "Tools" > "Add-ons" > "Get Add-ons",
then paste in the add-on's code.
To find the code,
open the add-on's page on
[AnkiWeb](https://ankiweb.net/shared/addons/)
and scroll down to the "Download" section.

****

## Install add-ons I use

Anki lets you install multiple add-ons at once.
Follow the instructions below to install the add-ons I use in my day-to-day studies.
This won't install every add-on listed on this page.

1) Open Anki and go to "Tools" > "Add-ons" > "Get Add-ons...".
1) Paste multiple codes separated by spaces.
   ```
   1995103628 182970692 1021636467 1772763629 1715096333 1344485230 1151815987 1425504015 1255924302 819023663 196231552
   ```
1) Restart Anki.

## Add-ons worth trying

### [Japanese](https://ankiweb.net/shared/info/1344485230)

> Main article: [Japanese support for Anki](anki-japanese-support.html)

The most important add-on you'll need is AJT Japanese.
It's primary feature is generating [furigana](https://wikipedia.org/wiki/Furigana?lang=en),
which you're going to need every day.

<p align="center"><img class="shadow" alt="demo" src="https://raw.githubusercontent.com/Ajatt-Tools/Furigana/main/img/furigana_demo.webp"></p>

This add-on is similar to
[Japanese support](https://ankiweb.net/shared/info/3918629684).

To configure the add-on, open Anki and select "AJT" > "Japanese Options...".

The add-on can add [pitch accent](japanese-pitch-accents.html) graphs to your cards.
Note that
[Rikaitan](setting-up-yomichan.html)
has a similar feature,
but this add-on can be used when Rikaitan doesn't have pitch graphs for the target word.
It also lets you mass-generate pitches for all cards in your sentence bank.

<p align="center"><img class="shadow" alt="demo" src="https://raw.githubusercontent.com/Ajatt-Tools/PitchAccent/main/img/pitch_accent_demo.webp"></p>

### [Browser Play Button](https://ankiweb.net/shared/info/182970692)

This add-on lets you play audio on your cards right from the Anki Browser window.
Additionally, it has a configurable toolbar button and context menu actions.

<p align="center"><img alt="browser play button" src="https://raw.githubusercontent.com/Ajatt-Tools/BrowserPlayButton/41-44/.github/play_button.webp"></p>

### [Flexible Grading](https://ankiweb.net/shared/info/1715096333)

Add keyboard-driven reviewing to Anki 2.1.
Use Vim-style keyboard shortcuts to grade cards,
answer cards from the front side,
and disable the "Hard" and "Easy" buttons.

<p align="center"><img alt="flexible grading" src="https://raw.githubusercontent.com/Ajatt-Tools/FlexibleGrading/main/img/flexible_grading.webp"></p>

### [Review Heatmap](https://github.com/glutanimate/review-heatmap)

A lot of people seem to use this add-on.
It visualizes your study progress
and might encourage you to stay motivated
to do your reviews every day and keep your streak going.

Set yourself a goal: no empty squares for the next 1,000 days.
And decide how you'll punish yourself if you miss one.

<p align="center"><img alt="heatmap-screenshot" class="shadow" src="img/review-heatmap.png"></p>
<p align="center"><i>Maintaining long streaks is very easy.</i></p>

### [Speed Focus Mode](https://docs.ankiweb.net/manual/deck-options#auto-advance)

It is not uncommon for people to spend more time than they need to on reviews.
They may get stuck on certain material for too long,
read slowly,
or start to lose focus.
This add-on helps you stay focused and get through your reviews faster.

It takes a few days to get used to the add-on,
but after that, you'll get used to reading sentences faster.
I don't recommend it for beginners, though.
If you've just started
[mining sentences](sentence-mining.html),
you'll be lucky to read them at all,
let alone quickly.
The add-on is useful at the intermediate level,
but becomes unnecessary once you're advanced.

<p align="center"><img alt="speed-focus-mode" class="shadow" src="img/speed-focus-mode.png"></p>
<p align="center"><i>Screenshot.</i></p>

Since the answers are revealed automatically,
you can't spend too long on a card
unless you want to re-read the target word's definition.
This also encourages you to add shorter sentences to your deck,
which is good practice.

### [Reset Card Scheduling](https://ankiweb.net/shared/info/1021636467)

This add-on turns selected cards back into new cards
and erases their recorded lapse and review counts.
It's especially useful for dealing with
[leeches](setting-up-anki.html#lapses)
because you can reset a card,
update its contents to make it easier to remember,
and then learn it again.

<p align="center"><img alt="reset-card" class="shadow" src="img/reset-card.webp"></p>
<p align="center"><i>Screenshot.</i></p>

### [Mortician](https://ankiweb.net/shared/info/1255924302)

Postpone difficult cards to the next day.

Still can't remember a card after several Agains?
Unfortunately, some knowledge just won't stick, and it happens randomly.
`Mortician` will automatically bury cards
that you've failed too many times in a given period of time.
Usually the next day you find that the cards have become easy.
That's how weird our brains are.

<p align="center"><img alt="mortician" class="shadow" src="https://user-images.githubusercontent.com/69171671/92833937-ef2e0200-f3c8-11ea-9749-a44013a441e4.png"></p>

### [Quick Color changing](https://ankiweb.net/shared/info/2491935955)

Select a word,
press a keyboard shortcut,
and it changes to a color you've set in Settings.
You can set up multiple shortcuts, one for each color you need.
This add-on is also useful for marking a word's pitch accent.

### [Kanji Grid](https://ankiweb.net/shared/info/1344485230)

Tells you exactly which kanji from a given deck you have learned
and how many kanji you know overall.
To use the add-on, Press "AJT" > "Analyze known kanji...".
You can group the kanji by Kentei level, JLPT level, or school grade.
Comes with the ability to limit results to the required field name
and has a nice interface that shows kanji in a colored grid.

<p align="center"><img alt="kanji-grid" class="shadow" src="img/kanji-grid.webp"></p>

### [Cross Profile Search and Import](https://ankiweb.net/shared/info/1772763629)

> Main article: [Cross Profile Search And Import](cross-profile-search-and-import.html)

With this add-on, you can keep your
[sentence bank](cross-profile-search-and-import.html#sentence-banks)
created with [subs2srs](our-immersion-learning-toolset.html#subs2srs) or similar tools
in a separate profile
and copy cards to your main profile whenever you need them.
This helps keep your main profile clean
and avoids using hundreds of megabytes of AnkiWeb storage for media files.
You can choose which decks to import from and search for cards containing specific words.

<p align="center"><img alt="cropro" class="shadow" src="img/cropro.webp"></p>

### [Advanced Browser](https://ankiweb.net/shared/info/874215009)

This add-on lets you sort your cards by many additional parameters and fields.
It's especially useful for sorting a subs2srs deck by the audio timestamps in its notes,
or for sorting a premade deck with a
[frequency list](yomichan-and-epwing-dictionaries.html#frequency-lists)
without exporting it as a TSV file.

<p align="center"><img alt="advanced-browser" class="shadow" src="img/advanced-browser.webp"></p>

### [ResetEase](https://ankiweb.net/shared/info/819023663)

It is believed that the Ease factor can be harmful
when memorizing items with similar intrinsic difficulties, such as sentence cards.
After a card gets graded "Again" too many times, its Ease factor becomes smaller
and prevents the card's interval from growing at a normal rate.
ResetEase lets you control Ease of cards in your collection.
Run this add-on once to set Ease of your cards to 131%
and change Interval Modifier and Starting Ease of your decks accordingly.
This is in my opinion the best way to solve the Ease Hell problem once and for all
because in Anki any given card can't have Ease lower than 130%.
After applying the settings you can uninstall the add-on.

* [Ease hell](setting-up-anki.html#ease-hell)
* [The Ease Factor Problem](https://web.archive.org/web/20200926103540/https://massimmersionapproach.com/table-of-contents/anki/low-key-anki/the-ease-factor-problem/)
* [Guide to Anki Intervals and Learning Steps](https://redirect.invidious.io/watch?v=1XaJjbCSXT0)

<p align="center"><img alt="reset-ease" class="shadow" src="img/reset-ease.webp"></p>
<p align="center"><i>Settings.</i></p>

### [Learn now & Grade now](https://ankiweb.net/shared/info/1021636467)

This add-on adds new buttons to the card browser.
The `Learn now` button immediately puts selected new cards in the learning queue.
The `Grade now` button lets you grade selected cards without opening Reviewer.

> Easier than faffing about in the menus to do the same thing in 10 clicks.
>
> &mdash; Review on AnkiWeb

<p align="center"><img alt="learn-now-button" class="shadow" src="https://user-images.githubusercontent.com/69171671/197412891-fcef27e4-49ed-4175-a42d-a50ef2252151.png"></p>
<p align="center"><i>Context menu.</i></p>

**Learn Now** moves selected new cards to the learning queue.
The cards will be shown to you next time you go to the review screen.
You can use this feature if you have a big collection of cards,
and you find a card that you want to learn right away without manually repositioning it.

**Grade Now** answers selected cards right from the Browser window.
For example, imagine that you learn a new Japanese word.
Then one day when reading a book in Japanese you see the word but can't recall it.
In this case it would be rational to open Anki and fail the corresponding card.
The card will be put in the relearning queue.

### [Add Hyperlink](https://ankiweb.net/shared/info/318752047)

As you know from the [rule 18](https://www.supermemo.com/de/archives1990-2015/articles/20rules)
of formulating knowledge:

> It is highly recommended that you include sources from which you have gathered your knowledge.

The add-on makes it simple to insert hyperlinks to provide sources on your cards.

### [Edit Field During Review](https://ankiweb.net/shared/info/385888438)

An Anki add-on that makes it quicker and easier to edit cards while reviewing.
You can edit cards while reviewing without having to open up a separate editor window.
Simply click the field you want to edit and make changes directly on the card.

<p align="center"><img alt="edit-during-review" class="shadow" src="https://i.imgur.com/Wzg6Snl.gif"></p>

### [Media Converter](https://ankiweb.net/shared/info/1151815987)

Convert images to
[WebP](https://developers.google.com/speed/webp)
on-the-fly when you create Anki cards.

Since you'll use Anki for years, your collection will gradually grow.
It's a good idea to keep your media files small,
both to reduce the load on AnkiWeb's servers and to speed up syncing.
Media Converter helps compress images as you create Anki cards.
As the name suggests, it does this by converting images to
[WebP](https://wikipedia.org/wiki/WebP?lang=en) format,
which is known for its excellent compression.

The add-on comes with many settings,
including options for setting the resolution and quality.
A [video demo](https://redirect.invidious.io/watch?v=kEsIykks1WY) is available on YouTube.

<p align="center"><img alt="paste_images_as_webp" src="https://user-images.githubusercontent.com/69171671/104761753-3f441900-575b-11eb-8773-0f7b036775cc.png"></p>
<p align="center"><i>Settings.</i></p>

### [MergeNotes](https://ankiweb.net/shared/info/1425504015)

The add-on is designed to fix premade subs2srs decks.
Due to the way subs2srs works usually many sentences in the produced decks
are split between two and more notes.
`MergeNotes` lets you merge content of selected cards without copy-pasting.

<p align="center"><img class="shadow" alt="merge notes" src="img/mergenotes.webp"></p>
<p align="center"><i>Context menu and settings.</i></p>

### [Advanced Copy Fields](https://ankiweb.net/shared/info/1898445115)

I use this add-on when editing Ankidrone decks.
It helps mass-generate/replace/copy data.
[Repo](https://github.com/Ambriel/advanced_copy_fields).

### [Ze Frozen Fields](https://ankiweb.net/shared/info/94610912)

When you add many cards at once manually, it lets you keep what's typed in a field.

<p align="center"><img alt="frozen-fields" class="shadow" src="https://raw.githubusercontent.com/glutanimate/frozen-fields/master/screenshots/screenshot.png"></p>

**Note:**
This add-on is no longer needed on newer versions of Anki.
You can achieve the same functionality by pressing the 📌 button.

### [AnkiWebView Inspector](https://ankiweb.net/shared/info/31746032)

This add-on adds a new button named *Inspect* to the right-click context menu in an Anki's WebView.
For example, by clicking it in the Review screen you can see what HTML code Anki adds to your cards.
It helps users tweak their Card Templates and developers make new Anki add-ons.

### [Autocopy](https://ankiweb.net/shared/info/1995103628)

This simple add-on automatically copies text from a card to the clipboard.
It's designed to make it easier to edit large batches of cards.
For example, when you select a fresh subs2srs (or mpvacious) card in the Anki browser,
the add-on copies the sentence to your clipboard.
You can then look it up with [Rikaitan Search](what-is-yomichan-search.html)
and add dictionary definitions to the card.

<p align="center"><img alt="screenshot" src="https://user-images.githubusercontent.com/69171671/210455938-a84d8bfc-9f87-4608-9c6f-0e52b0fe0da4.png"></p>
<p align="center"><i>Autocopy - Settings.</i></p>

### [Anki Preview Reloader](https://ankiweb.net/shared/info/571150035)

This add-on helps when editing card templates.
It allows you to edit your card templates in Vscodium
and automatically reload the preview.

### [True Retention](https://ankiweb.net/shared/info/613684242)

Adds more info to the "Stats" window.
Check your True Retention over the past month and adjust your
[Interval Modifier](setting-up-anki.html#reviews)
to aim for a True Retention of around 75% to 90%.
If you remember your cards too well,
consider increasing your IM
and studying more cards each day
or spending more time immersing.

This is how True Retention is calculated:

```
tr = passed / (passed + flunked)
```

where `passed` is a number of `review` cards that you answered `hard`, `good` or `easy`,
and `flunked` is a number of `review` cards that you answered `again` on.

**Note:** on Anki 2.1.35+ you need to hold `Shift` down when you click "Stats"
in order to view add-on based stats information.
If you open the new Stats window,
True Retention will be available without having to install this add-on.

<p align="center"><img alt="true-retention-addon" class="shadow" src="img/true-retention-addon.png"></p>

****

## Add-ons to avoid

All Anki add-ons by design add some new functionality to the program.
But among them are those that just feel like a fifth wheel
and don't bring a lot of value for language learners.
Nevertheless, they're popular, so I might as well mention them.

### Kanji Colorizer

If you want to add stroke diagrams to your cards,
use the `KanjiStrokeOrders` font instead.
The font can be stored in your `collection.media` folder
and used to display kanji on your writing cards.
It comes with the [example mining deck](setting-up-anki.html#import-an-example-mining-deck)
or can be downloaded separately from [here](https://disk.yandex.com/d/cj0hetiqGjhDiA/Stroke%20order).

<p align="center"><img alt="writing-card" class="shadow" src="img/mpvacious-writing-card.png"></p>

<p align="center"><i>Example mpvacious writing card.</i></p>

### Awesome TTS

The plugin adds computer-generated audio to your Anki cards using text-to-speech.
Obviously, listening to robotic voice
[is not ideal](is-listening-to-texttospeech-bad.html)
when you're learning a language.
To acquire phonetics of your target language you need to listen to native speech,
you don't want to pick up weird habits from the robot.
And due to abundance of voiced native media in Japanese
and the ability to mine sentences [with mpv scripts](mining-from-movies-and-tv-shows.html)
there won't be many times when you actually need it.

### Add-ons that modify Anki Scheduler

Basically everything that modifies the scheduler is completely unreliable and prone to breakage.

* If an add-on tunes the **Ease** factor on a card by card basis,
  you can't predict your retention and will likely be forgetting more cards.
* If an add-on modifies the **Due** value,
  a card may come up for review too early or too late, resulting in more forgetting.

I provide some examples below.

*Straight Reward*
messes your Anki cards when you rate them "Good" or "Easy".
The idea is that the add-on will eventually restore your Ease after a lapse.
After trying it for a week with Anki's default settings, I found that it simply didn't work,
and it didn't modify my cards at all.
So the only thing I can recommend is setting your Ease to 131%
with [ResetEase](#resetease)
and keeping your Anki setup simple.

*Load Balancer*
keeps you from reviewing your cards on the day they're due.
Note that vanilla Anki includes a similar feature.
It's called "Easy days."
You should avoid using it.

*Auto Ease Factor*
is similar to Straight Reward.
It automatically adjusts a card's ease factor after each review.
It's a terrible idea.
