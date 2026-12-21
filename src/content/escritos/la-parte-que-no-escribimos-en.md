---
title: "The part we don't write on purpose"
description: "AI doesn't make our messages false. It strips out what they said about us without our deciding to."
date: 2026-12-16
idioma: en
traduccion: la-parte-que-no-escribimos
traduccionAuto: true
---

In February 2023, a few days after a shooting at Michigan State University, an office at Vanderbilt University sent its students an email about the importance of caring for one another and building community. It was a good email: proper, warm, well organized. At the bottom, in small print, a line explained that the text was a paraphrase from ChatGPT.

The reaction was immediate. One student said there was ["a sick and twisted irony"](https://www.cbsnews.com/news/vanderbilt-apology-chatgpt-generated-message-msu-shooting) in asking a computer to write a message about community and togetherness. The dean of the school said she was deeply troubled that a message from her office had missed "the crucial need for personal connection." There was a public apology, and two staff members briefly stepped back from their roles.

The odd thing is that nobody found a mistake in that email. It didn't lie. It said what needed saying. The problem was something else: the students weren't looking for information. They were looking for proof that a particular person had sat down and thought about them. And that proof was never in what the message said, but in how it had been made.

This essay is about that second layer.

Every message carries two things. One is what we mean to say. The other is what we say without meaning to: the words we pick without thinking, the order in which ideas come to us, what we over-explain, the clumsiness, the mistakes. We control the first. The second is what, through the whole history of writing, has let other people know who they were talking to.

My thesis is this: **AI tools are improving the first layer at the cost of erasing the second, and they are doing it at both ends of the conversation at once.** The result isn't a falser kind of communication. It's a more effective one in which it gets harder and harder to know who wrote and whether the other person understood.

## 1. What the small words say

For decades, the psychologist James Pennebaker has studied something almost nobody looks at when reading: function words. Pronouns, articles, prepositions, words like "but" or "except." His argument is that these words say more about us than nouns and verbs do, precisely because [they are less subject to conscious control](https://www.scientificamerican.com/article/you-are-what-you-say/). We choose carefully what we talk about. We don't choose as carefully how many times we say "I."

His studies found, for example, that people telling the truth tend to use more first-person words and more words of exception, and that pronoun use shifts in people who are depressed or after a collective tragedy. These are statistical tendencies, not infallible detectors. But they point to something important: writing leaks information about whoever produces it, and it does so mostly through the part nobody decided.

In August 2026, a team led by Zhivar Sourati published [a study](https://www.nature.com/articles/s41562-026-02550-0) in *Nature Human Behaviour* that measures what happens to that leak when a language model rewrites a text. They analyzed more than 880,000 texts: Reddit stories, news, academic papers, essays, social media posts and political speeches. They asked GPT-3.5, Llama 3 and Gemini to rewrite them. The results, according to [the journal's press release](https://www.natureasia.com/en/info/press-releases/detail/9427):

- In 87% of cases, the meaning was kept almost intact.
- The variation in writing complexity shrank by between 21% and 50%.
- Models that infer personal traits from a text were, on average, 6 percentage points less accurate with the rewritten versions.

Most revealing is which associations weakened: the link between pronoun use and extraversion, between words about friendship and loyalty, between words about the future and age. Others survived, like the link between negative emotion and neuroticism.

<aside class="destacada" aria-hidden="true"><p>There's no deception to call out. There's just less person in the text.</p></aside>

Put simply: **the rewriting kept what people meant to say and erased part of what people revealed without meaning to.** It pulled the two layers apart.

That doesn't turn the message into a lie. The person hid nothing; they simply stopped sending information they had never decided to send. That's why the phenomenon is so hard to see. There's no deception to call out. There's just less person in the text.


<figure class="dibujo"><svg class="d" viewBox="0 0 400 240" role="img" aria-label="A page with two layers, what I meant and what I revealed by accident, goes through an AI and comes out with only the first layer"><defs><filter id="pf1" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter></defs><g filter="url(#pf1)"><path class="s" d="M24 50h96v120h-96z"/><path class="s" d="M36 74h72M36 92h60M36 110h70"/><path class="a" d="M36 136q10-6 18 0t18 0 18 0M36 152q8 6 16 0t16 2M88 156l4-6 4 6"/><path class="s" d="M166 82h68v56h-68z"/><path class="s" d="M178 98h44M178 114h44"/><circle class="af" cx="200" cy="128" r="3"/><path class="s" d="M128 110h30M150 102l8 8-8 8M240 110h30M262 102l8 8-8 8"/><path class="s" d="M280 50h96v120h-96z"/><path class="s" d="M292 74h72M292 92h60M292 110h70"/><path class="l dash" d="M292 136h60M292 152h40"/></g><text x="72" y="36" text-anchor="middle">what I wrote</text><text x="200" y="70" class="dm" text-anchor="middle">the AI</text><text x="328" y="36" text-anchor="middle">what arrives</text><text x="72" y="196" class="dm" text-anchor="middle">what I meant</text><text x="80" y="218" class="ac" text-anchor="middle">and what slipped out</text><text x="328" y="196" class="dm" text-anchor="middle">what I meant</text><text x="328" y="218" class="dm" text-anchor="middle">and little else</text></svg><figcaption>The message arrives whole. The person, not so much.</figcaption></figure>

## 2. Why we don't notice

If the loss were obvious, we would make up for it. It isn't.

In 2023, Maurice Jakesch, Jeffrey Hancock and Mor Naaman published [six experiments](https://pmc.ncbi.nlm.nih.gov/articles/PMC10089155) in *PNAS* in which 4,600 participants judged 7,600 self-presentations: professional, dating and home-rental profiles. They had to say which ones a person had written and which ones an AI had. They were right between 50% and 52% of the time, that is, at chance. Neither money nor feedback made them better.

The most interesting part was why they failed. The cues they used to recognize a human were first-person pronouns, family topics and contractions. Exactly Pennebaker's small words. But those cues told nothing apart, and one of them pointed the wrong way: contractions showed up more in the AI's texts. When the researchers tuned the machine's texts to exploit those intuitions, people judged them human 65.7% of the time, more often than texts written by real people.

And it's not just that we don't detect it: we don't suspect it either. Jiaqi Zhu and Andras Molnar [found](https://arxiv.org/abs/2501.15678) that readers don't penalize possible AI help as long as nobody discloses it explicitly; they form impressions just as positive as with texts they know are human. They called it, fairly, a blissful ignorance. In their own sample, 46% of participants had used these tools to write messages in the previous two weeks.

Meanwhile, the messages work. In two preregistered experiments with 1,637 participants, Zoe Purcell and her team [showed](https://www.sciencedirect.com/science/article/pii/S2589004225023533) that people writing with AI help built the same trust as people writing alone, in less time. Their messages were warmer and more elaborate, and slightly less authentic according to linguistic analysis. In another study, algorithmic [suggested replies](https://pmc.ncbi.nlm.nih.gov/articles/PMC10073210) made conversations faster and more positive, and conversation partners rated each other as more cooperative. But whoever was suspected of using them was judged worse.

That's the whole pattern. While nobody is looking, the help improves the message and costs nothing. When someone finds out it was there, the cost arrives all at once, as it did at Vanderbilt. A [review published in November 2026](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2026.1970730/full) in *Frontiers in Psychology*, which brought together 13 main experiments and 4 supplementary ones, sorts these results like this: the cost shows up mainly when the help is disclosed or suspected, when the message carries emotional weight, and it grows with the share of help. According to the authors, the problem isn't the decision to use the tool or not, but how much of the message still belongs to the person.

The same review points out a gap: it didn't find a single longitudinal study within existing relationships. We know what happens to a message between strangers. We don't know what happens to years of messages between friends.

## 3. What has been said and what's missing

It would be dishonest to present this idea as new in its general form. Economists and biologists have talked about costly signals for half a century: a signal is believable when it costs something to produce. Writing well used to cost time and effort, and that's why a careful message showed you cared. Zhu and Molnar put it directly in 2025: [when anyone can produce high-quality text effortlessly, the value of writing as a social signal declines](https://sciety.org/articles/activity/10.31234/osf.io/j8zgv_v1). Shira Gur-Arieh and Sina Fazelpour call it [decoupling](https://arxiv.org/pdf/2609.32637): AI lets us produce a text without going through the process that used to produce it, and that process served, among other things, as evidence of traits we couldn't see.

I agree with them. But I think the effort framework leaves out two things, and those two things are what interest me.

The first: what's lost isn't only the signal of effort. Effort is something we show on purpose. What Sourati measured is something else: involuntary information, the kind nobody decided to send. A clumsy message didn't prove affection by being clumsy. It proved who the person was, even if they didn't want it to.

The second: decoupling doesn't happen only to whoever writes. It also happens to whoever reads. And when it happens at both ends at once, the question stops being who wrote and becomes another, more uncomfortable one: how do we know the other person understood?

## 4. Misunderstandings were work

We tend to think of misunderstandings as failures. The evidence says they're part of how conversation normally works.

In 2015, Mark Dingemanse and an international team [analyzed 48.5 hours of informal conversation](https://pmc.ncbi.nlm.nih.gov/articles/PMC4573759) in 12 languages from 8 language families. They found 2,053 moments where someone asked the other to clarify something they hadn't understood: a "what?", a "who?", a "what do you mean you're not going?". On average they happened once every 1.4 minutes, with very similar patterns across all the languages.

Once every minute and a half. That's not an accident. It's the mechanism. Psycholinguistics has described it for decades: conversing isn't transmitting a package of information, it's building common ground with the other person, and for that we need continuous evidence that we understand the same thing. The clumsy question, the wrong answer and the correction are that evidence.

Think of something as simple as this:

<div class="dialogo">

"I don't think I'll be able to go."
"You can't, or you don't want to?"
"It's not that I don't want to. I just don't know yet if I'll get the day off."

</div>

In three lines, the second person caught an ambiguity, the first had to decide what they meant, and both ended up knowing something the first message didn't contain. Neither of them planned it. The misunderstanding produced the understanding.

<aside class="destacada" aria-hidden="true"><p>A clumsy mistake invites a question. A fluent mistake reads as intent.</p></aside>

Now let's put a machine in the middle. In 2022, Samantha Robertson and Mark Díaz [studied conversations](https://facctconference.org/static/pdfs_2022/facct22-3534638.pdf) between people who didn't share a language and talked through machine translation: 19 conversations in four pairings, from English to Spanish, Farsi, Tagalog and Igbo. Participants had a hard time telling a translation error from a misunderstanding with the other person. One said they didn't know whether something had been the translator or the person who wrote it. To another, a badly translated clarifying question sounded rude, and they concluded their partner was already tired of talking to them.

That detail changes the problem. The tool doesn't only erase true signals about a person. It also manufactures false ones and attributes them to that person. A clumsy mistake invites a question. A fluent mistake reads as intent.

And here is what seems to me the center of it all: the clumsiness of someone writing in a language they haven't mastered is uncomfortable, but it opens the door to repair. The other person notices something doesn't fit and asks. A polished text closes that door. There's nothing to ask because everything sounds fine. The misunderstanding is still there; it just stops being visible.


<figure class="dibujo"><svg class="d" viewBox="0 0 400 250" role="img" aria-label="A message with a double check mark for seen and a reply that never comes, with the question: but did they understand?"><defs><filter id="pf2" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter></defs><g filter="url(#pf2)"><path class="s" d="M60 40h200q12 0 12 12v40q0 12-12 12H92l-20 18 2-18h-14q-12 0-12-12V52q0-12 12-12z"/><path class="s" d="M74 62h150M74 82h110"/><path class="a" style="stroke-width:3" d="M236 92l6 6 12-14M248 92l6 6 12-14"/><path class="s" d="M140 140h200q12 0 12 12v34q0 12-12 12h-20l2 16-18-16H140q-12 0-12-12v-34q0-12 12-12z"/><circle class="cf" cx="204" cy="169" r="4"/><circle class="cf" cx="222" cy="169" r="4"/><circle class="cf" cx="240" cy="169" r="4"/></g><text x="300" y="70" class="ac">seen</text><text x="40" y="176" class="ac">but understood?</text><text x="200" y="236" class="dm" text-anchor="middle">plenty of receipt, little understanding</text></svg><figcaption>We know they read it. We don’t know what they understood.</figcaption></figure>

## 5. On the other side: "seen"

So far I've talked about whoever writes. But the machine has also settled in on the side of whoever reads.

Phones already summarize notifications before we open them. In January 2025, Apple [paused its automatic news summaries](https://techcrunch.com/2025/01/16/apple-pauses-ai-notification-summaries-for-news-after-generating-false-alerts) after one of them turned a BBC article into a false alert: it said Luigi Mangione, accused of murdering an executive, had shot himself. News summaries were paused; summaries for other apps, messages included, kept working. It's easy to imagine the extreme case: someone writes three ideas, a tool turns them into a friendly five-paragraph email, and on the other side another tool shrinks it back to three ideas. Nobody read the text that actually traveled. I don't know of a study that measures how often this happens, and I'm not going to invent a number. But it doesn't need to be common for us to understand what kind of communication it describes.

Add to that the signals platforms invented to tell us what happened to our message: delivered, typing, online, seen. In 2017, Roberto Hoyle and his colleagues [asked 718 users](https://www.cs.oberlin.edu/~rhoyle/papers/hoyle-chi17.pdf) of Facebook Messenger how they experienced those marks. Many recipients avoided opening messages so it wouldn't look like they'd seen them; others opened them on purpose to show they weren't ignoring anyone. On the sender's side, a message seen and not answered caused more anger than an unread one: about 43% felt annoyed or angry, against about 30% when the message was still unopened.

The platform records a technical fact: the message was opened. People turn it into a conclusion about another person: they're ignoring me. And recipients, knowing that, start acting for the mark and not for the conversation.

<aside class="destacada" aria-hidden="true"><p>We've never had so much evidence of receipt and so little evidence of understanding.</p></aside>

Notice what all these signals have in common. They all confirm the message arrived. None confirms it was understood. And human conversation, as we saw, needs the second thing, not the first. We've never had so much evidence of receipt and so little evidence of understanding.

My hypothesis, and I mark it as a hypothesis because it hasn't been measured, is that this abundance pushes out the other kind of evidence. When we know precisely that the other person read, we ask less whether they understood. "Seen" takes the place of "does that make sense?"

## 6. The best argument against

There is a serious objection to all of the above, and it's worth taking seriously because it's partly right.

<strong class="entrada">The involuntary layer was never fair.</strong> What our way of writing revealed wasn't only character. It was social class, schooling, origin, first language. In 2010, Shiri Lev-Ari and Boaz Keysar [showed](https://news.uchicago.edu/story/foreign-accents-make-speakers-seem-less-truthful-listeners-research-shows) that people judge the same statements as less true when they're read by someone with a foreign accent, even knowing that person is only reading a script. We mistake the difficulty of understanding for a lack of sincerity. If clumsiness was information, a lot of that information served to discriminate. A tool that lets someone write in English without their grammar deciding whether they get hired isn't a loss. It's justice.

I agree, with a nuance the evidence itself provides. Inyoung Shin, Hyesun Choung and Mina Choi [studied 327 people](https://escholarship.org/uc/item/0q91t81t), native and non-native English speakers, revising a cover letter with the help of AI-generated text. Among those with little confidence in their writing, non-native speakers took in more simple content and native speakers more advanced content. Their conclusion: AI can help less skilled groups with specific tasks, but sociolinguistic gaps remain. The tool doesn't erase inequality. It moves it somewhere else.

<strong class="entrada">Go-betweens aren't new.</strong> Under the arcades of the Plaza de Santo Domingo, in Mexico City, [public scribes](https://www.chilango.com/noticias/escribano-antiguo-oficio-de-santo-domingo-sobrevive-en-tiempos-de-ia/) still work, the *evangelistas*, who since the nineteenth century have written letters, paperwork and, for a long time, love letters for those who couldn't write them. Their guild was registered in 1926. Cyrano de Bergerac wrote to Roxane in another man's name. Greeting cards come with the poem printed. Nobody thought that destroyed human communication.

True. But there are three differences. That go-between was visible: whoever received a letter written by an *evangelista* knew, or could guess, that an *evangelista* had written it, and whoever ordered it had to walk to the plaza and pay. It was an exception, not the keyboard's factory setting. And it sat at only one end. Today the go-between is invisible, free, on by default, and shows up on both sides of the conversation. One of those scribes summed it up without meaning to: "People used to express themselves better in a letter; now they just send a WhatsApp and that's it." The problem was never that someone helped write. It was not knowing how much they helped.

<strong class="entrada">Most messages don't need the person.</strong> An appointment confirmation, a complaint to an airline, a work email. There, the message is what matters, and Purcell shows that help doesn't reduce trust. Agreed. The loss is concentrated where the person was the message: the condolence note, the apology, the declaration, the recommendation letter, the cover letter where a stranger tries to guess what you're like. The *Frontiers* review finds exactly that: the cost grows with the emotional weight of the message.

## 7. The second layer is flattening too

There's one last reason to take this seriously, and it's the one I find most unsettling.

We might think it's enough to stop using these tools when it matters. To write the condolence note by hand, so to speak. But the involuntary layer is also changing in people who aren't using the machine at that moment.

Hiromu Yakura and his colleagues at the Max Planck Institute [analyzed some 280,000 transcripts](https://arxiv.org/html/2409.01754v1) of talks and lectures on academic YouTube channels. After ChatGPT's launch, words the model uses often started showing up more in people's speech: within 18 months, "delve" grew 48%, "realm" 35%, "meticulous" 40% and "adept" 51%. Not in texts written with AI. In people speaking out loud.

It's a small effect, in a particular group. But it shows the direction. If we write with the tool and read what others wrote with the tool, we start to talk like it. The part of our language nobody used to decide starts being decided by the average. And then not even doing without the machine fully gives back what was lost.

## 8. What will count

If this is right, the next ten or twenty years will redistribute what means something in a message. I'll venture three predictions, which are just that, predictions.

<strong class="entrada">Fluency will stop saying anything.</strong> When a flawless text costs nothing, writing well will say about a person what good spelling in a spell-checked email says today: almost nothing. What will say something is what the tool can't supply for you: a detail only you know, a reference to something you lived through together, an opinion that's hard for you to stand behind.

<strong class="entrada">Value will move from the text to the exchange.</strong> A single message can be polished. A real-time conversation is much harder to polish. What will reveal someone isn't how they write once, but how they answer the second question. Schools are already finding this out: a correct answer doesn't prove understanding. In a small MIT experiment, still a preprint, people who wrote essays with a language model [struggled to quote their own text accurately](https://arxiv.org/abs/2506.08872) and felt less ownership of it. If the writer may not really know what they wrote, the only way to know what they think is to ask them.

<strong class="entrada">Proof of understanding will have to become explicit.</strong> For millennia we did it without noticing, once every minute and a half. If tools smooth over misunderstandings before they show and platforms replace understanding with "seen," we'll have to ask for it out loud again: tell me in your own words what you understood. It sounds like a grade-school teacher. It may well be the most useful sentence of the next decade.

Ted Chiang wrote that it's very easy to get ChatGPT to produce the sentence "I'm happy to see you," and that the one thing we can be sure of is that [ChatGPT is not happy to see you](https://longreads.com/2024/09/04/why-a-i-isnt-going-to-make-art/). He's right, but the case that worries me is a different one. When a friend sends you that same sentence polished by a machine, they probably are happy to see you. The feeling isn't false. It's just that the sentence no longer proves it. And the platform will tell you, to the second, when they read your reply. It won't tell you what it meant to them.

Writing well was never what mattered. What mattered was that you could tell who was writing. We're about to find out how much we depended on that.

---

### Studies cited

- Dingemanse et al. (2015). [Universal principles in the repair of communication problems](https://pmc.ncbi.nlm.nih.gov/articles/PMC4573759). PLOS ONE.
- Gur-Arieh and Fazelpour. [Generative AI & two forms of decoupling](https://arxiv.org/pdf/2609.32637). Preprint.
- Hohenstein et al. (2023). [Artificial intelligence in communication impacts language and social relationships](https://pmc.ncbi.nlm.nih.gov/articles/PMC10073210). Scientific Reports.
- Hoyle, Das, Kapadia, Lee and Vaniea (2017). [Was my message read? Privacy and signaling on Facebook Messenger](https://www.cs.oberlin.edu/~rhoyle/papers/hoyle-chi17.pdf). CHI 2017.
- Jakesch, Hancock and Naaman (2023). [Human heuristics for AI-generated language are flawed](https://pmc.ncbi.nlm.nih.gov/articles/PMC10089155). PNAS.
- Kosmyna et al. (2025). [Your brain on ChatGPT](https://arxiv.org/abs/2506.08872). Preprint, small sample.
- Lev-Ari and Keysar (2010). [Why don't we believe non-native speakers?](https://news.uchicago.edu/story/foreign-accents-make-speakers-seem-less-truthful-listeners-research-shows) Journal of Experimental Social Psychology.
- Purcell et al. (2025). [Writing with AI boosts trust-building efficiency](https://www.sciencedirect.com/science/article/pii/S2589004225023533). iScience.
- Robertson and Díaz (2022). [Understanding and being understood](https://facctconference.org/static/pdfs_2022/facct22-3534638.pdf). FAccT 2022.
- Shin, Choung and Choi (2026). [Bridging or broadening gaps?](https://escholarship.org/uc/item/0q91t81t) Computers in Human Behavior.
- Sourati et al. (2026). [The shrinking landscape of linguistic diversity in the age of large language models](https://www.nature.com/articles/s41562-026-02550-0). Nature Human Behaviour.
- Yakura et al. [Empirical evidence of large language model's influence on human spoken communication](https://arxiv.org/html/2409.01754v1). Preprint, Max Planck Institute for Human Development.
- Zheltukhina et al. (2026). [When does AI assistance undermine relational authenticity?](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2026.1970730/full) Frontiers in Psychology.
- Zhu and Molnar (2025). [Blissful (A)Ignorance](https://arxiv.org/abs/2501.15678) and [The end of writing as we know it?](https://sciety.org/articles/activity/10.31234/osf.io/j8zgv_v1) Preprints.
