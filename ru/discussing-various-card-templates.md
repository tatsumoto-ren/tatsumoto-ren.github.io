---
title: "Discussing various card templates"
date: 1610646660
tags: ["guide", "anki"]
position: [15, 0]
updated: "23 December 2026"
---

<div class="translation-note">

**Примечание:** Обратите внимание, что эта статья ещё не переведена полностью.
Если вы хотите помочь, [присоединяйтесь к нашему сообществу](join-our-community.html)
и [создайте pull request на GitHub](https://github.com/tatsumoto-ren/tatsumoto-ren.github.io).

</div>

<p align="center"><img alt="flashcards" class="shadow" src="../blog/img/bluepilled-flashcards.webp"></p>

Many learners agree that the most effective way to acquire Japanese
is to combine the SRS with immersion.
After finishing learning
[kana](learning-kana-in-two-days.html) and [kanji](jp1k-anki-deck.html)
you're going to continue to use Anki
in your study time to memorize vocabulary.
When memorizing new vocabulary, there are various card templates you can choose from.

Card templates are differentiated by what you put on the front of the card.
There are two major card templates that people tend to use: `sentence cards` and `word cards`.
Both have their variations depending on what other information they contain.

This article covers **recognition** cards.
Production cards are covered [here](writing-japanese.html).

****

## How cards are created

In Anki, the user creates *notes* that store information the user intends to remember.
A note is divided into fields, and each field can store some text.
The simplest note has only two fields, "Question" and "Answer", or "Front" and "Back".
Anki generates *cards* from the notes the user has made using *card templates*.
A *card template*, or *card type* is an HTML and CSS template that defines how a card will look.
You can have several cards per note, depending on the card templates you have created.
For example, each sentence item would have
a card to test reading and a card to test writing by hand.

## Various card templates

The division of card templates is arbitrary.
We introduce it because from the perspective of language learning
it is important what we test ourselves on.
Here, a card template is characterized by the field of the note
that is placed on the front.
The fields on the back of the card are less significant.
Their purpose is to help increase your understanding of what is on the front.

* **Word Cards** test your reading comprehension of a single word.
  * **[Simple Word Cards](#simple-word-cards)** contain the minimum of information necessary to understand the word.
  * **[Word Context Cards](#word-context-cards)** must additionally have an example sentence on the back of the card.
* **[Sentence Cards](#sentence-cards)** test your reading comprehension of a sentence or a part of a sentence.
* **[Targeted Sentence Cards](#targeted-sentence-cards)** test your reading comprehension of a single word in context.
* Other types of cards are rarely used, including cards with audio on the front.

We approach card templates based on the idea that
your practice in Anki should mimic real world situations.
In other words, you should *practice how you play*.
And in real world we read sentences, and we write sentences.
So the preference is given to card formats that have sentences in them.
Having said that, word cards have their place in your SRS.
They are very effective for studying concrete nouns.

Regardless of the card template,
you create your cards from words and sentences you encounter while consuming Japanese.
Learners utilize
[GoldenDict](setting-up-goldendict.html)
[Qolibri](setting-up-qolibri.html),
[mpv scripts](mining-from-movies-and-tv-shows.html#user-scripts-for-mpv),
[Rikaitan](setting-up-yomichan.html),
and [other software](resources.html#slovari)
to make card creation faster and easier.

## Simple word cards

By simple word cards I mean a word in the target language on the front of the card
and a definition and usually audio and a picture on the back.
No context is present on this type of cards.

<p align="center"><img alt="word-card" class="shadow" src="../blog/img/example-word-card.webp"></p>
<p align="center"><i>A simple word card.</i></p>

SWCs are the easiest to make and the fastest to review.

### How to review SWCs

1) Read the target word.
2) Recall the meaning and the reading of the word.

Pass the card if you understand the meaning and the reading of the target word.
Otherwise, choose `Again` to review the card again sooner.

### Pros and cons of SWCs

As mentioned in the beginning of this article,
simple word cards are very powerful when learning concrete nouns.
A *concrete noun* is a noun that you can see or touch.
The nouns `phone`, `dog`, `car` are concrete nouns.
If a word is not a concrete noun,
learning it through a simple word card is not going to be effective.
For example, words like <span title="ふっかつ ー restore, revive">復活</span>
or <span title="はしる ー to run">走る</span> require context to understand their meaning and usage.
Without it, you will almost certainly misunderstand the meaning
and won't know which grammar constructions should be used with the word.

But because most concrete nouns
have clear meanings,
are used similarly
and are surrounded by similar grammar patterns
that can be easily picked up from repeated exposure,
providing context is completely unnecessary in my opinion.
Often you can understand the meaning of a concrete noun even without a dictionary.
To understand what <span title="ねこ ー a cat">猫</span> means,
it's enough to look at a photo of it.

The time saved by using SWCs for nouns outweighs the benefits of using sentence cards
because one can add many more SWCs than sentence cards
and can rep them much more quickly as well without thinking about context.
By simply thinking of the reading and the meaning of a word you're making SWCs very low effort.

I would argue that word cards should comprise around 15% of your total number of cards.

## Word context cards

WCCs contain the target word on the front.
The front of the card sometimes also contains hints
that disambiguate certain aspects of the target word.

The back of the card contains everything you need to understand the target word:

* Readings and [pitch accents](japanese-pitch-accents.html)
* Example sentence
* Definitions
* Audio
* and so on.

<p align="center"><img alt="example-wcc" class="shadow" src="../blog/img/example-word-context-card.webp"></p>

<p align="center"><i>A word context card.</i></p>

### How to review word context cards

WCCs test your reading comprehension of a single word.
Similarly to SWCs,
press `Good` only if you understand how the word is read and what it means.

The first time that you learn a new card,
you read the sentence on the back of the card and listen to the audio
to understand the usage of the word.
After that whenever the card comes up for review
you see the isolated word on the front,
recall the meaning,
and if you are able to recall the meaning well
then you move on to the next card
without listening to the audio
or reading the sentence on the back.

When using this card template you can go through the reviews extremely quickly
because unless you forget the word,
you don't need the sentence,
and you don't force yourself to read it.
You can just skip the sentence and go to the next card.

### Pros and cons of WCCs

Like SWCs, WCCs should work great for concrete nouns.
If you happen to find a concrete noun in context,
mining a WCC would be a natural choice.
The cons present themselves when learning other types of speech.

WCCs take more time to make than SWCs.
Some extra time is needed to add the context (sentence, image, audio) to the card.
However, there are tools that can automate this process.
For example, mpv scripts.

WCCs should be as fast to review as SWCs.
All you need to do is recall what the target word means.
For words other than concrete nouns WCCs could take additional time to recall the meaning.
If the word is abstract,
it can be hard to tell whether you understand the meaning or not
without context on the front.

WCCs strip the context information from the front of the card
forcing you to recall the meaning and the reading regardless of the context.
This makes cards harder to learn and review.

* Because words other than concrete nouns are rarely seen in isolation,
  such practice is unnatural.
* Because the piece of knowledge you're testing yourself on is so small,
  it is difficult to associate the word directly to its meaning.
* You spend more time and effort recalling the meaning
  compared to a card with context on the front.
  It is easier to read an example sentence and understand the word in a sentence.
* If you can remember the meaning of an isolated word,
  that doesn't necessarily mean that when you read the word in a sentence
  you're going to understand the sentence.

Because the context is missing on the front
there's often a need to rely on additional field
that serves to reduce memory interference &mdash; the hint field.
The hint field is needed when a word has multiple meanings.
For such word you can't recall the right meaning without looking at an example.
A WCC with context on the front in essence turns into a type of sentence card.
In this case I would definitely choose to create a targeted sentence card instead.

If you choose to use them,
Word Context Cards, much like Simple Word Cards,
can be useful,
but I wouldn't recommend using them as your primary card template.

## Sentence cards

A sentence card
is an SRS card with a sentence in the question field.
The sentence has **one** unknown word or phrase.
Sentence cards originate from [Antimoon](http://www.antimoon.com/how/usingsm-makeitems-sentence.htm).

Some people might make cards with multiple unknowns,
but it comes at the expense of harder reviews.
If you have a sentence card that tests two (or more) words at the same time,
you will need to make repetitions
that are frequent enough to keep the more difficult word in memory.

On the back you find readings and dictionary definitions.
Optimally you also want to add audio for the entire sentence and/or the target word,
[pitch accent](japanese-pitch-accents.html) information
and a picture if the sentence comes from a video.

<p align="center"><img alt="example-sentence-card" class="shadow" src="../blog/img/example-sentence-card.webp"></p>

<p align="center"><i>A sentence card.</i></p>

### How to review sentence cards

The algorithm was originally
[explained](https://web.archive.org/web/20081122063325/http://www.alljapaneseallthetime.com/blog/10000-sentences-how/)
in Khatz's blog.
I simplified it a bit, below are the main steps:

1) You read the full sentence.
2) Know the meaning of every word in the sentence.
3) Understand the meaning of the entire sentence.

If the above requirements are satisfied, press `Good`.
Otherwise, choose `Again` so that you will see the card sooner.

There are other steps and nuances that Khatz suggested
but most sentence cards users skip them.
In particular, I don't think many people read sentences out loud
or copy them by hand onto a piece of paper.
These are not helpful and only make reviews longer.

### Pros and cons of sentence cards

The first advantage of sentence cards is that they are easy to remember.
You have a whole sentence as context shown to you.
The context helps your brain remember what the target word means.
If you just have a word on the front,
especially if it's a word with a more abstract meaning,
it can be hard to tell whether you understand the meaning or not.

Sentence cards are natural and organic.
What I mean by this is that
the practice of reading sentences closely resembles real world situations.
It's more akin to what you're doing in real life when reading a book.
The target word is embedded in a context that helps make the meaning of the word clear.

But they have certain weaknesses, the main being **review time**.
On a sentence card the target word is not emphasized in any way.
As a result during each rep you have to read the whole sentence
and essentially test yourself on every word in it.
On average, it takes 20 seconds to answer a sentence card.
This is a lot of time compared to reading and recalling just the target word.
Thankfully, there are some tricks to do reps faster, which are described in the TSC section.

Sentence cards are criticized a lot
because they can create **context-dependent memories**.
If you always recall the meaning of a word
when that word is contained within a certain sentence,
sometimes you end up just memorizing that sentence instead of the target word.
Then when you see that target word out of context or in a different context
you're not able to draw the connection and recall what the word means
or even realize that you learned that word.
To a lesser extent this also happens with word cards
because having no context is a type of context in itself.
When seeing the word in immersion,
one might be unable to draw the connection and recall it.
It is likely that context-dependent memories can form when using any type of card templates.
To combat context-dependent memories, immersion is key.
The knowledge of a word internalizes
after seeing it enough times in different contexts in the wild.

Sometimes you see people say that by reviewing sentences
you will build internal grammar and remember word usages,
which is helpful in your output.
I think it comes from a misunderstanding of the AJATT site.
There's an embedded assumption that
SRS can be used to learn how to output.
In reality the role of the SRS is to aid comprehension
by helping you memorize meanings and readings of words.
Output can only come from lots of exposure and seeing words in different contexts.
Reading sentences in the SRS can only play a minor role.

Nevertheless, there is some truth to the statement.
Though according to Wozniak passive recognition doesn't guarantee active recall,
reading the same piece many times has an effect similar to TV commercials.
You sometimes can recite them from memory just from repeated exposure.
You can expect to memorize many sentences this way,
but you will almost certainly not memorize all of them.
I must point out that it's a mere side effect
and shouldn't be treated as an advantage of using sentence cards.

## Targeted sentence cards

TSC is an optimized card template designed for speed and ease of repetition.
They are similar to [sentence cards](#sentence-cards),
but with a key difference: you always **highlight** the target word.

The front side of a TSC typically includes a sentence, phrase, or a few sentences
that provide **context** for the word you are learning.
The **target word** should be highlighted to mark the part of the sentence
which you're trying to memorize.
If you accidentally forget some part that is not highlighted,
it shouldn't be taken into account when grading the card.

On the back side,
it is enough to write the definition (or translation) of the target word.
You can also include the translation of the entire sentence,
although in the AJATT method,
this is [usually not practiced](should-i-put-english-translations-on-bilingual-tscs.html).
If available,
consider adding audio recordings, pictures, or screenshots to the back of the card.
Additional information helps you remember the target word better.

To highlight the target word in Anki,
select it and press <kbd>Ctrl</kbd>+<kbd>B</kbd>, nice and simple.
[Rikaitan](setting-up-yomichan.html)
can also be used to highlight the target word if its settings are adjusted accordingly.

<p align="center"><img alt="example-mpvacious-card" class="shadow" src="../blog/img/example-mpvacious-card.webp"></p>
<p align="center"><i>A targeted sentence card.</i></p>

### How to review targeted sentence cards

TSCs offer flexibility in how you review them,
allowing you to tailor the process to your preferences.
Here are some options:

* Read the entire sentence
  and decide whether you understood all the bits and pieces.
  This approach is similar to reviewing **regular sentence cards**.
* Read the whole sentence
  but only test yourself on the **target word**.
  This method helps reduce the mental burden of testing yourself on too many things simultaneously.
  We think it is more preferable as it follows the Wozniak's
  [minimum information principle](https://web.archive.org/web/20140605022438if_/http://www.super-memory.com/articles/20rules.htm#minimum%20information%20principle) better.
* Read only the target word,
  and probably a few words surrounding it.
  This way of reviewing TSCs is similar to WCCs and SWCs,
  and it can save a significant amount of review time.
  If a sentence is too long,
  start reading a few words behind the target word
  and stop as soon as you've understood the clause.
  Grade yourself based on the target word only.
  Don't penalize yourself for failing to understand other words.

When learning a targeted sentence card for the first time,
make sure to read and understand the sentence fully
even if you don't want to read it every time the card comes up.
Understanding the context greatly helps in understanding the target word.

It is also important that you already know all the words besides the target word.
You don't want to stumble upon unfamiliar words each time you review the card.
This concept is called "one target sentences"
and is [discussed later](one-target-sentences.html) on this site.

To download a deck with example Targeted Sentence Cards,
follow [this link](setting-up-anki.html#import-obraztsa-kolody-dlia-maininga).

### Make Rikaitan highlight the target word for you

I recommend setting up Rikaitan to mark the target word automatically when a new card is made.
This saves you the extra step
that you'd otherwise have to take every time you make a new targeted sentence card.
[mpvacious](https://github.com/Ajatt-Tools/mpvacious)
is aware of this setting and preserves highlighted words when updating sentences.

Go to Rikaitan Settings > "Anki" > "Configure Anki card format…".

<p align="center"><img alt="highlight-target-word" class="shadow" src="../blog/img/highlight-target-word.png"></p>
<p align="center"><i>Rikaitan settings.</i></p>

**Note:**
All Rikaitan settings are covered in [Setting up Rikaitan](setting-up-yomichan.html#nastroiki-anki) later.

### Why TSCs?

* **TSCs are stress-free.**
  Because you do not have to read the entire sentence for every single card,
  you can review TSCs much faster.
  But at the same time you always have access to the full sentence on the front,
  so you can read it if you want,
  or skip reading if you don't have time to spend on your reviews.
  Drop the weight quickly and go back to the fun stuff.
* **TSCs are easy to make.**
  You can use mpv scripts such as [mpvacious](https://github.com/Ajatt-Tools/mpvacious)
  to make each card in just a few seconds.
  When you're reading a novel, Rikaitan alone can handle everything.
* **Context is always there.**
  You don't deprive yourself of the full sentence, and it makes your reviews easier.
* **You see how the word is used.**
  Because words are rarely found outside of sentences,
  you ensure that your practice in Anki closely resembles reading out in the wild.
  Even if you test yourself just on the target word,
  the information on the card should help you understand its usage.
* **Eliminate the fatigue.**
  You don't have to test yourself on every word.
  If you think that sentence cards test you on too many items at the same time
  which causes you to burn out mentally,
  then evaluate yourself only on the target word.
  TSCs give you the freedom of choice.
* **TSCs are forgiving to beginners.**
  When I just started learning sentence items,
  the ability to test myself only on the target word saved me lots of gray hair
  because I didn't have to recall meanings and readings of all the other words in a sentence
  that I still knew poorly or didn't know at all yet.
* **Save yourself decisions when creating cards.**
  You don't need to choose between various card templates because TSCs
  fuse *word cards* and *sentence cards* together in their own unique way.
* **Any length will do.**
  TSCs free you from the need to mine shorter sentences.
  Often short sentences lack enough context.
  Sentence cards users have to seek shorter sentences in order to shorten the reviews.
  You don't have to keep things short for the sake of quicker reps.
  At the same time long sentences won't overwhelm you because you aren't obliged to read them.
* **Stay on target.**
  Due to the format of the card template and the combination of the note fields
  TSCs always have only one target word per card,
  but they can contain more than one unknown word total.
  Adding only one-target sentences to the SRS is a good practice,
  it guarantees that all cards in the collection have similar intrinsic difficulties
  which makes reviews smooth and effortless.
  On the other hand,
  if you have to make a TSC with many unknown words,
  it does not become a burden
  &mdash; when grading yourself you skip everything but the main target.
* **Keep your cards.**
  There's an idea that cards should get deleted or suspended
  after they reach a certain interval.
  The idea is justified by an assumption that immersion alone is enough
  to keep any word in memory after it's been acquired.
  I think it's just a cope invented to deal with the fact
  that sentence cards take forever to finish one's daily reviews.
  If you're a TSC user, your reviews are quick,
  so don't buy into deleting all your old cards.

### Are TSCs too easy?

Since TSCs allow you to look at the context,
they are easier than word cards, but it's a good thing.

On the contrary,
by reviewing words in isolation you basically create unnecessary difficulty for yourself.
You also violate the *practice how you play* principle
by testing yourself on something that is rarely seen in real life.

> But what if I memorize the meaning of the sentence as a whole,
> and become unable to recognize or understand the target word in other contexts?

First you won't be able to read very well at all
until you actually practice reading and put in the hours.
The SRS can only help a little.
Second, it doesn't happen often.
Yes, sometimes you will form context-dependent memories.
To fully acquire a word
and transfer the knowledge from being context-dependent to context-independent
it has to be seen a few times in the wild.
Most of the time it happens quickly.

The reality is that the SRS doesn't guarantee that you will remember a word 100% anyway.
You could make a **word card** for it
only to find yourself not being able to recall it in the right time
because of the flaw in the algorithm
or because the memory of the word is still context-dependent.
This can even happen to the cards that you nail every time in the SRS.

Thankfully, most words according to Krashen are encountered in **friendly contexts**.
It is actually less likely that you will fail to understand the meaning of a word
when you read Japanese content
so don't worry about being unable to recall what you've learned in the SRS.

Lastly, the biggest problem Japanese learners face when learning how to read
is remembering kanji readings.
For most people failed attempts to recall readings comprise the majority of lapses in Anki,
but meanings often come for free
thanks to friendly contexts and **semantic hints** that kanji provide.

### Performance gains

Time-wise you can expect the following gains:

* When you read the full sentence,
  you can rep TSCs up to 2 times faster compared to sentence cards.
  This is achieved by using
  [Speed Focus Mode](useful-anki-add-ons-for-japanese.html#speed-focus-mode)
  Anki add-on.
  You might as well only test yourself on the target word
  to speed up reviews a bit more.
* When you rep TSCs by only reading the target word,
  you are able to do it up to 4 times faster compared to sentence cards.
  This is achieved simply by skipping everything but the target word.
  You're still going to hear the sentence's audio (if provided)
  or read the sentence once the back of the card is revealed,
  but it's totally optional.

For many years I studied with sentence cards.
Although I achieved great results,
my time investments were far from optimal.
After you've seen a card enough times
you don't need to continue reading the whole sentence
every time it comes up.
You can skip to the target word if you want.
But with regular sentence cards **you don't know what the target word was**
until you reveal the answer.
With TSCs you highlight the target word when you create a card.
Then, when the card comes up for review,
you always have a choice to read just the target word.

Keep in mind that any time you spend in the SRS is time you can't spend on immersion.
So the purpose of these tips is to reduce the time spent reviewing
and leverage the mental load of SRSing.
By applying them you slightly reduce the benefits of using sentence cards,
but I think that ultimately any technique that helps you stay in the game is a good trade-off.
If you keep unhealthy relations with the SRS
it is easy to start hating it and quit completely,
which is the worst outcome compared to forgetting some words here and there.

You can review TSCs really quickly,
and you can either learn more cards in the same amount of time
or just learn the same number of cards in less time and then have more time for immersion.

It is also important to note that
the SRS helps you keep mental dictionary entries for the words you put in.
Even if you don't remember the exact meaning of a word,
having a mental dictionary entry allows your brain to
more successfully notice it in your immersion
and store any new information about that word.

### Can the hint field save the day?

Users of WCCs employ a 'hint' field to disambiguate the correct readings
and pinpoint one of the possible meanings in some words.
I don't think it's a good idea.
The need to create a separate field is far from the best solution, and it feels like a crutch.
First for any card you review you have to identify
that you're unable to grasp the meaning without a hint.
Then you have to copy a part of the sentence to the hint field.
Finally, when you review the card you have to read the target word
and then jump to the hint and read it too.

Because TSCs put sentences first, you are given all the tools to disambiguate
both kanji readings and multiple meanings for free, and you don't need to invent anything.
Reading phrases is easier than reading separate words with some text at the bottom,
and it more closely resembles the way we read actual books.

#### Distinguishing meanings

Some words only appear in certain expressions.
Some can have multiple meanings.
The good news is that you don't have to worry about it when reviewing TSCs.
The context on the front helps you identify the right meaning.
You can also make a second card for another meaning if you want.

<p align="center"><img alt="hint-field-replacement" class="shadow" src="../blog/img/hint-field-replacement.png"></p>

<p align="center"><i>TSCs provide a natural alternative to the hint field.</i></p>

> What if an expression does not have an entry in a Japanese to Japanese dictionary?

It most certainly has. If you can't find it in a Rikaitan dictionary,
look it up on
[www.weblio.jp](https://www.weblio.jp/)
or use the web search.
For example, [here](https://www.weblio.jp/content/%E9%A0%AD%E8%A7%92%E3%82%92%E7%8F%BE%E3%81%99)
you can find a definition for 「頭角を現す」.

> What if it's not voiced in the Rikaitan audio?

It's not a big deal,
but you can try searching on
[Forvo](https://forvo.com/word/%E9%A0%AD%E8%A7%92%E3%82%92%E7%8F%BE%E3%81%99/#ja).
If you have added audio for the sentence,
adding audio for the target expression is not necessary.

#### Distinguishing readings

If a word has many readings,
there are two words that are written with the same kanji but pronounced differently,
or if you want to avoid failing a card due to a common reading mistake you tend to make,
TSCs let you use furigana on top to pinpoint the correct one.

Make sure that your front template allows displaying furigana:
```
{{furigana:SentKanji}}
```
And to add furigana on the front you simply specify it in square brackets as usual:
```
稀に日蝕の 最中[×さいちゅう]に姿を消す者がある
```
<p align="center"><img alt="reading-1" class="shadow" src="../blog/img/doukatsu.png"></p>

<p align="center"><i>A way to prevent yourself from repeating the same mistake.</i></p>

<p align="center"><img alt="reading-2" class="shadow" src="../blog/img/sanaka.png"></p>

<p align="center"><i>Point to the right reading.</i></p>

### Fallback cards

The idea behind fallback cards is similar to that of targeted sentence cards,
but the front side is different.
When a fallback card comes up for review, it looks like a regular **word card**,
but you can hover over the target word to reveal the full sentence.
Fallback cards basically give their users all the benefits of targeted sentence cards
but are designed for people who worry about forming context-dependent memories.

<p align="center"><img alt="fallback card" class="shadow" src="../blog/img/fallback_card.webp"></p>
<p align="center"><i>Front side of a fallback card.</i></p>

One disadvantage is that this card template is somewhat tricky to make yourself.
You have to play around with CSS and HTML of your cards
to make the context appear when you hover over the word.

A DJT user shared his card template on [Pastebin](https://pastebin.com/pAVvqLPd),
take a look if you need help setting up fallback cards.
The template configures the **shift** key to toggle sentence visibility,
you may want to install the
[Refocus Card when Reviewing](https://ankiweb.net/shared/info/1642550423)
Anki add-on to be able to use it.

From
[here](https://github.com/Ajatt-Tools/AnkiNoteTypes/tree/main/templates/Japanese%20fallback)
you can download the Japanese fallback Note Type made by `ﾌｪﾘﾍﾟ`.

## Cloze cards

Cloze cards (cloze deletions) are a type of flashcard
where you have a piece of information occluded.
They are different from other card templates
in that they require you to fill in the missing information on an existing piece of text
instead of simply recalling the answer to a question.
For example, a cloze card might have a sentence with a word missing,
and you have to fill in the word to complete the sentence.

### How to review cloze cards

The front of the card shows some text with a part blanked out.
You have to fill in the blank.

Recall the hidden piece and reveal the back side of the card.
Press "Good" if your guess was correct.
Press "Again" if you couldn't recall the right answer.

### Pros and cons of cloze cards

Medical students
use cloze deletion flashcards
and [image occlusion](https://ankiweb.net/shared/info/1374772155) flashcards a lot.
People who make Anki tutorials,
many of whom are medical students,
advocate for cloze deletion flashcards
as the most important card template for learning.
I think they are right.
Cloze cards can be used to learn all kinds of things.
For example,
I have been using them to learn programming for many years.
But the consensus is that
while they can be powerful for memorizing facts,
they are generally considered **ineffective** for language study.

Cloze deletion flashcards work well when the task is to recall a specific fact,
but they fall short when it comes to language learning.
Typically,
on a cloze card there is a target language sentence,
the target language sentence has something missing,
and you have to fill in the blank.
The problem is that
there is always an infinite number of possible answers
for any given "fill in the blank" question.
But the card only allows for one correct answer,
so basically you have to memorize the card,
and this knowledge is different from understanding the target language.
Cloze cards only work well for questions where alternative answers are not possible,
but language is never like this.
Language is fluid,
with many ways to express the same idea,
which cloze deletion flashcards fail to capture.

The problem gets worse especially if the card is old.
As the intervals between reviews grow longer,
cloze deletion flashcards become even less effective.
When a card comes up for review,
it becomes difficult to recall the specific word you entered as the answer
when creating the card.
You either memorize the card itself,
and your mind goes,
"oh, it's *that* card, so the answer should be *this*."
Or you just try to guess the word that goes in the blank.

Another reason cloze cards are not good for language learning
is that they aim to train you to **produce** the language.
However,
language learning is primarily about comprehending and acquiring the language,
not just producing it.
The exercise is to drill which words go with which sentences.
It is based on the skill-building methodology and mindset.
Skill building assumes that if you want to get good at expressing a certain idea,
you should practice saying that idea repeatedly using a concrete formula,
and then you'll be good to go.
The problem with this approach is that
you don't get good at saying something in your target language
solely by practicing saying it over and over.
Every word in a language has an entire web of nuances
and connotations associated with it,
and you should not attempt to use a word
until you have fully acquired that web of connotations.
Essentially,
you cannot use a word until you have heard it said many times
by different people in a myriad of different situations.
Your brain first needs to internalize the word and **acquire it through immersion**.

Often beginners ask questions like,
"what's the difference between 嫌い(きらい) and 憎い(にくい)",
and where should you use which.
If you're trying to learn those differences through a cloze card,
by trying to memorize in what situation you should say what word,
you don't acquire an intuitive sense for exactly when one is used versus the other.
It's going to lead to you probably using that word
in cases where it doesn't fit.

Cloze cards are rarely used in language learning, and for good reason.
Your ultimate goal should be to learn to comprehend your target language
so that you can acquire it naturally.
So,
if you want to get better at comprehending your target language,
practice comprehending your target language in the SRS.
For remembering vocabulary and grammar,
[TSCs](#targeted-sentence-cards) and [SWCs](#simple-word-cards)
are more effective.
TSCs challenge you to understand words in context.
This works very well because it replicates real-life situations
such as reading texts (novels, manga, websites, etc).
SWCs test your understanding of specific words (nouns),
helping you build a larger vocabulary in your target language.

Filling in a cloze card is a very different mental activity
from understanding a target language sentence.
When you engage this "filling in a cloze card" type of activity,
you're not activating your language acquisition part of the brain.
Instead,
you're using your crossword-solving skills.
It's like a puzzle.
This approach may help you answer intellectual questions,
but it's not an effective way to learn a language.
Getting good at answering these little mini crossword puzzles
is a totally different skill than understanding **native input** in your language.

So,
there is no good application for cloze cards in general when learning languages.
However,
it's essential to remember that the cloze card template
is in your tool belt.
It is included in Anki by default,
and you can use it when necessary.
Cloze cards are just not for language learning.

The screenshot below illustrates a good application of the cloze card template.
It doesn't teach you how to say something in a language,
it tests you on specific knowledge.
The language used is irrelevant in this context.

<p align="center"><img class="shadow" src="../blog/img/cloze_card.webp" alt="cloze card"></p>
<p align="center"><i>A cloze card.</i></p>

## Audio-based cards

Audio-based cards,
or audio cards,
are a type of flashcard that features only an audio recording on the front side.
On the back,
you'll find the spoken piece in text form,
along with its meaning.
This type of card can be helpful for those who want to improve their listening skills
by memorizing words based on how they sound.

### How to review audio cards

When you review an audio card,
the front side plays an audio file with a word, phrase, or sentence in the target language.
Your task is to recognize it and understand what it means.

Try to recall the meaning,
then flip the card over to see the back side.
If your guess was correct, press "Good".
If you couldn't recall the right answer, press "Again".

### Pros and cons of audio cards

I think audio cards can be beneficial for some people.
But I don't think they're the most essential or effective tool for the job.
Personally, I didn't use them when I learned my target languages.
To improve your listening skills,
it's way more effective and fun to just listen to a lot of content,
like watching anime, movies, or TV shows.

One downside of audio cards is that they're easier to cheat on
compared to text-based cards.
When you listen to the same recordings in Anki,
you might find yourself getting trained to answer those specific recordings
instead of actually learning to recognize the sounds.
This can lead to memorizing the answer based on the audio clip
rather than truly hearing the sounds and understanding the language.

It's also unclear whether audio-based cards can actually help develop your listening ability,
since listening to the same audio clip over and over isn't the same
as listening to different representations of words being spoken in authentic content.

## Conclusion

The lack of context makes word cards harder to learn,
but they are quick to review and are effective for concrete nouns.

Sentence cards take longer to complete your daily reviews,
but because the target word has context,
it makes meaning and usage of the word clear.

Targeted sentence cards take the speed of word cards
and combine it with the effectiveness of in-context learning with sentence cards,
which makes them the best card template.
