---
title: "Sentence mining"
date: 1638303348
tags: ["guide"]
position: [39]
updated: "28 December 2026"
---

<div class="translation-note">

**Примечание:** Обратите внимание, что эта статья ещё не переведена полностью.
Если вы хотите помочь, [присоединяйтесь к нашему сообществу](join-our-community.html)
и [создайте pull request на GitHub](https://github.com/tatsumoto-ren/tatsumoto-ren.github.io).

</div>

**Sentence mining** is a process of extracting sentences
that contain unknown words
from the content you read, watch or listen to in your target language
and adding them to Anki in a form of
[targeted sentence cards](discussing-various-card-templates.html#kartochki-s-target-slovom-v-predlozhenii) (TSCs).
You put an example sentence in the question field
and the definitions, pictures and pronunciations in the answer field (fields).

Sentence mining and immersion are the two most important components of our method.
Immersion provides you with new vocabulary to be mined,
and mined sentences become fuel that advances your language learning.

Finding your own sentences is much more fun than learning from a premade deck,
or, god forbid, a textbook.
Because you're creating Anki cards out of vocabulary found in your immersion,
you're always learning what is relevant to you.
Once you reach this stage, it is way harder to quit Japanese,
as the foundation is already in place.

****

## Preparations

Before you really get into sentence mining,
I recommend learning basic grammar and basic vocabulary.
Once you do it, you are going to encounter way more
[1T](one-target-sentences.html)
sentences in your immersion.

I started doing sentence mining after I learned 1,000 words.
At first, I mixed sentence mining with learning sentences from a premade deck,
but eventually I stopped using premade decks
and switched to solely using my immersion to find new sentences.

* If you haven't finished [Ankidrone Foundation](jp1k-anki-deck.html), do it now.
* If you wish to continue supplementing your study with a premade deck,
  go back to the [Basic vocabulary](basic-vocabulary.html).

## Mining process

The process of mining sentences roughly consists of:

1) Noticing an unknown word in your immersion.
2) Looking it up in a dictionary.
4) Selecting a [1T](one-target-sentences.html) example sentence.
4) Creating an Anki card with the sentence and the definition of the unknown word.
5) Learning the card later.

We recommend picking the original sentence you found the word in.
Using a sentence from a familiar source greatly aids memorization.
Try to abstain from picking <abbr title="multi target">MT</abbr> sentences.
When reviewing a card,
you shouldn't force yourself to recall more than one difficult thing at the same time.
If for some reason the sentence is not comprehensible to you,
substitute it with a different sentence from your [sentence bank](cross-profile-search-and-import.html)
or from an online sentence bank.
You can generate a large sentence bank by processing several TV shows
with [subs2srs](our-immersion-learning-toolset.html#subs2srs).
See [Examples and pronunciations](resources.html#primery-predlozhenii-i-zapisi-proiznosheniia)
for available sources of sentences.

When you notice an unknown word,
there are two ways you can go about mining it.

1) Pause your immersion and make a card.
1) Save the sentence you wish to mine somewhere else to deal with it later.

The first method is the most straightforward,
but you need to pause and properly create a card every time.
The advantage of the second method is that you are not pausing your immersion.
Reading definitions and adding them to cards takes time,
so some people may prefer to do it after they finish their immersion session.

* Generate a subs2srs deck before watching a TV show.
  While immersing, mark the 1T sentences in the subs2srs deck by pressing `Ctrl+K` or by tagging them.
  Delete the cards you haven't marked.
* [Mpvacious](mining-from-movies-and-tv-shows.html#mpvacious)
  allows you to send sentences directly to Anki by pressing `Ctrl+N`.
* When reading manga, screenshot the part of the page that contains a 1T sentence.

Later go back to the sentences you've saved and finish making the cards.

## Words and sentences

Though in certain cases it's fine to make a word card,
making a [targeted sentence card](discussing-various-card-templates.html#kartochki-s-target-slovom-v-predlozhenii)
instead brings more advantage.
The meaning is only half of the picture.
To understand a word, how it's used, and be able to use it correctly when speaking
you need to know how the word connects with other words.
Without an example you may misunderstand the word's meaning without realizing it.
That's why making word cards is only recommended
[for concrete nouns](discussing-various-card-templates.html#pliusy-i-minusy-swc).
It is unlikely that you will misunderstand the meaning of a concrete noun,
but you can cut a corner and save some time if you don't add an example to your card.

If a word has multiple meanings,
the context on the targeted sentence card will tell you which meaning to focus on.
Make separate cards for other meanings when it's necessary.

The role of example sentences is to provide context.
Thus, the question field may contain more than one sentence
if it helps clarify the usage of the target word.
However, prefer examples that aren't too long.
You can affect your review time if you often choose long context.
It's okay to add parts of longer sentences to Anki.
The clause must remain grammatically correct and retain a distinct meaning.

## How to choose words

Being a hardcore ajatter,
you probably want to eventually learn every word in your target language.
Most of us pursue the same goal.
Bearing this goal in mind,
there are certain words you might prioritize learning now
and others you can hold off on until later.
Useful words should be added to the SRS
to ensure you don't forget them.

When it comes to identifying which words deserve attention,
there are a couple of major strategies to follow:

* Take advantage of [frequency lists](yomichan-and-epwing-dictionaries.html#frequency-lists).
  Choose frequency lists that align with the material
  you're consuming during your immersion.
  If a word is not included in your frequency lists,
  perhaps don't mine it.
  If the word is present but is not ranked as a frequent term,
  you might decide to mine it,
  but then keep it for later
  by repositioning or suspending it in your SRS,
  instead of learning it right away.
* Mine all words you come across, but don't learn them.
  Hold them off.
  Later,
  if you notice that you're about to make a card for a word
  that is already in your SRS,
  that's your cue to learn it.
  This way you're only learning the words that
  have appeared at least twice in your immersion.

In the beginning it will be impossible to mine every sentence you come across each day.
To manage this,
you're going to have to decide when to stop adding new cards to Anki,
or you'll go crazy trying to chase every word.
Determine your daily sentence quota.
Once you hit that number,
stop collecting new sentences
and just continue [immersing freely](active-immersion.html#free-flow-immersion).
But continue paying attention to your [active immersion](active-immersion.html) during the time.

Setting the daily quota will quickly become unnecessary
as your comprehension of the language improves.
As you advance,
you'll be coming across fewer unknown words.
At some point you turn the tables and have to look for more difficult content
to maintain the same number of words you mine per day.

Frequency lists gradually
[become useless](when-do-i-make-a-card-and-when-do-i-just-keep-going.html)
as you progress.
Once you have mined most common words,
essential or core vocabulary,
the relative frequency of less common words becomes more variable,
shifting notably based on the [domain](language-domains.html) of the language
and the genre of your immersion content.
If at that point you continue relying too much on frequency lists,
it can cause you to skip words that are actually useful to you,
given the input you are consuming.
Frequency lists are inherently incapable of accurately reflecting the frequency of rarer words,
so advnaced learners can move past them.
At this stage,
feel free to mine any word that simply looks interesting.

## Many cards for one word

Avoid making multiple cards for the same meaning of the same word.
In specific cases this might be helpful
since memorizing different representations tends to improve memories,
increase the expected recall rate,
but normally it's not recommended.
Let's say that making multiple cards for the same meaning of a word
only makes sense for about 3% to 5% of all cards in your collection.

However,
if a word has multiple meanings,
then creating separate cards for each meaning can be necessary.
You don't have to do it for every word with multiple meanings,
but only when a new meaning is ambiguous.
Since the word in isolation is not enough to differentiate between different meanings,
you should use *targeted sentence cards*.

## Card template

To help you learn a word effectively,
you should always choose the most suitable card template for the word.
In a nutshell,
SWCs work best for concrete nouns, whereas TSCs are used for everything else.

Refer to [Discussing various card templates](discussing-various-card-templates.html)
to get an idea of what to put on your cards
and how they should look.
If you're using the card template
[introduced in the beginning](setting-up-anki.html#import-obraztsa-kolody-dlia-maininga) of this guide,
you don't have to set up everything yourself.
If you wish to make your own card template, follow these rules.

* Put an example sentence and/or the target word on the front.
  It should be the only thing you have on the front.
* All hints should go on the back.
  Furigana, pronunciation, meaning is what you test yourself on.
  Having any of them on the front will spoil the target word.
* Focus on comprehension.
  The reason you're mining sentences is to understand Japanese.
  Speaking comes naturally through absorbing input.

## Extra information on the front

When creating cards for new words,
it is inadvisable to include extra cues or context, such as images, on the fronts of cards,
as this can result in the formation of memories that are reliant on the extra cues
&mdash; context-dependent memories.
Context-dependent memories hinder your ability to recall the target word when you see it in your immersion.

Your cards should imitate reading practice in real life situations.
Therefore, don't put pictures or audio clips on the front.
Out in the wild the hints won't be there to help you.
Normally, on the front side you see only the target word
or an example sentence that contains the target word.

## Aim for high quality cards

Cards that contain audio recordings,
pictures or screenshots of the scenes they were taken from on the back
are referred to as *high quality cards*.
Additional information on them helps you remember the target word better.
If the target word is a noun,
a picture can be even more helpful than a definition.

Try to make more high quality cards instead of cards that contain only text.
There are many tools available to streamline adding audio and images to your cards.
They are linked on the [Resources](resources.html#programmy) page.

<p align="center"><img src="../blog/img/example-tsc.webp"></p>
<p align="center"><i><a target="_blank" href="setting-up-anki.html#import-obraztsa-kolody-dlia-maininga">Recommended card format</a>.</i></p>

## Grammar

In essence [grammar](learning-grammar.html) is a set of special words or phrases
which don't bear any meanings themselves,
but are used to connect the words that surround them.
For example, the particle `は`, commonly referred to as the "topic particle",
connects the topic of a sentence with the rest of the sentence that describes it.
By itself it means nothing.
There's no need to make a distinction between regular words and grammar points when sentence mining.
TSCs can be used to learn both vocabulary and grammar the same way.
Grammar points can be looked up in a regular dictionary,
both bilingual like `JMdict` and monolingual like `大辞林`.

Let's say you want to learn what
[によって](https://guidetojapanese.org/learn/grammar/comparison#part5)
means.
Make a TSC with the grammar point as the target.
On the back of the card, put a definition from a dictionary or from a grammar guide.
Personally,
I [mined sentences from grammar guides](learning-grammar.html#mining-grammar-points)
in my beginner days.
Although it may seem dry, I recommend this practice.

## Translations

You can consult a translation
while you're immersing
to clarify certain nuances of the original word or sentence,
but putting full translations on cards
[is discouraged](should-i-put-english-translations-on-bilingual-tscs.html).
Translations are [never accurate](could-machine-translation-be-useful-to-language-learners.html)
and don't make any sense
if you compare them with the original word-for-word.
Even in premade decks like Core and Tango the translations are far from perfect.
Machine translations are the least preferable.

## Daily amount of cards

Every day you **create** or import a number of new cards and **learn** a number of new cards.
These two numbers don't have to match.
If you make more cards than you learn, the extras sit in your sentence bank.

There's no fixed number of cards we recommend you should **make**.
Some people batch-create cards on weekends and learn them slowly during the week.
Some people make cards and learn them immediately.
Others learn the cards they made the day before.
You can create more cards than you learn each day.
It's fine to keep them in your sentence bank.
You might need them later.
What matters is that you always have sentences in your deck ready to learn.

Choose how many new cards you want to **learn** each day, and stick to that number.
We recommend learning **10–30 new cards per day**,
depending on your preference, schedule, and how much time you have for Anki each day.
One way to determine your organic limit is to start with 10 new cards a day and see how it goes.
Increase the daily amount if you can handle more.

Don't introduce too many new cards at once.
The number of new cards and your retention rate determine
how many reviews you'll need to complete.
If you feel overwhelmed by daily reviews,
you can *influence* future review load by lowering your daily new-card count
or stopping learning new cards entirely for a while.
If you have headroom, raise the number of new cards.

You can get away with more new cards if you raise your
[Interval Modifier](setting-up-anki.html#modifikator-intervala),
but expect your retention to drop.

Don't cap reviews by lowering the
[Maximum reviews/day](setting-up-anki.html#maksimum-povtoriaemykh-v-den-maximum-reviews-day)
setting to make room for more new cards.
It only *hides* due cards from you.
Not completing reviews on schedule creates a backlog.
Worse,
the backlog stays invisible because Anki hides it.
