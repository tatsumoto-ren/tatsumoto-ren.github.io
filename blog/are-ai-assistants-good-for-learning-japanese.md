---
title: "Are AI assistants good for learning Japanese?"
tags: ["faq"]
date: "29 December 2026"
---

> Is ChatGPT a good tool for learning Japanese?
> I'm mainly relying on it to tell me which kanji readings are archaic and not worth learning.
> I mostly use Jisho.org to look up kanji,
> but it lists words for every reading.
> ChatGPT says many of those readings are archaic and rarely used.
> I'm not sure how to approach kanji or sort out outdated, rarely used entries
> from the readings and words that are actually useful in everyday Japanese.

In your case, using an AI assistant is probably fine, but unnecessary.
In other cases, it depends, and it can be a bad idea.
Learn from the content you immerse yourself in every day.
Look up new words in a dictionary instead of asking a chatbot.

****

## Chatbots and freedom

Chatbots like ChatGPT have a fundamental flaw, as Richard Stallman discusses on his site.

> Another reason to reject ChatGPT in particular is that users cannot get a copy of it.
> It is unreleased software.
> Users cannot get even an executable to run, let alone the source code.
> The only way to use it is by talking to a server which keeps users at arm's length.
> Doing your own computing via software running
> on someone else's server inherently [trashes your computing freedom](https://www.gnu.org/philosophy/who-does-that-server-really-serve.html).
>
> *&mdash; [Reasons not to use ChatGPT](https://stallman.org/chatgpt.html)*

So ChatGPT isn't available to install and run locally.
It's proprietary, so users can't access its source code.
Your prompts are sent to remote servers, so there's no privacy.
Consider running a local model with a tool such as [Ollama](https://wiki.archlinux.org/title/Ollama).

## Chatbots and language learning

The thing about LLMs is that although they can be useful for many things,
using them for language learning hardly makes sense.
Language acquisition depends on [immersion](whats-immersion.html)
and [comprehensible input](what-is-comprehensible-input.html) in the target language.
Language [cannot be explained](have-you-ever-tried-using-ai-to-analyze-grammar.html#acquisition-vs-study),
only [acquired](acquisition-vs-learning.html#acquisition).
LLMs mostly generate textual explanations.

Generating input (content in the target language)
with LLMs also makes little sense because we already have an abundance of native input.
You can, however, ask your agent to search for [example sentences](resources.html#sentence-banks).
For example, query Massif with `https://massif.la/ja/search?q=<query>&fmt=json`.
But that's more of a task automation problem.

## Mistakes

[AI](https://gnu.org/philosophy/words-to-avoid.html#ArtificialIntelligence)
explanations can be wrong.
In short,
LLMs generate text based on probabilities.
You give them input, and they autocomplete it.
They don't actually understand what they're producing.
It only appears that way.

Richard Stallman calls LLMs "[bullshit generators](https://stallman.org/chatgpt.html)."
Trusting them 100% would be too much.
LLMs are often quite accurate,
but you still have to verify their output.
The problem is that beginner language learners can't easily tell what's correct and what isn't.
One option is to use another large language model
to review and verify an explanation from the first model,
but that still doesn't guarantee it's correct.
A more reliable approach is to consult
a [grammar book](resources.html#grammar)
or a [dictionary](yomichan-and-epwing-dictionaries.html).

## Which words to learn

Don't learn readings in isolation.
Learn words.
Some kanji have 10 or more readings.
The best way to learn the useful ones is to see which words use them.
If you come across a new word in your immersion, [mine](sentence-mining.html) that word.
Don't mine random words from a dictionary.
Even if some are used often, you may not come across them in your immersion,
so learning them wouldn't make much sense.

As I see it,
you're approaching this backward: you look up kanji first, then
look up their readings and the words they appear in.
Sure, every kanji can be used to form some words,
but most of those words aren't useful.

A more natural approach is to watch anime, read manga, or browse Japanese sites,
find unknown words, and then learn them.
It doesn't matter which kanji those words use.
Learn each word as a whole.
I usually don't use Jisho to look up individual kanji.
I only use dictionaries to look up words.

* See [this page](learning-kanji.html) for detailed instructions.
* [This program](setting-up-goldendict.html) helps a lot.
  You can import a huge collection of dictionaries into it.

When you look up a kanji in Jisho or another dictionary,
it lists all the words that use it.
If you'd rather learn those words than pick words from your immersion,
then it's fine to ask an LLM which ones are more common.
You can also consult a frequency list
or simply [search example sentences](resources.html#sentence-banks) for those words.
Rare words will have very few example sentences, or only very obscure ones.
