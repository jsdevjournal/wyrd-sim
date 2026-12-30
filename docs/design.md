# WYRD · Game design brief

[Start here](../README.md) · [Storyboard](storyboard.md) · [Current mechanics](simulation.md)

## The promise

“I think Lumi keeps going back because that tree used to feed her well. I want to see what happens after one more bite.”

That is an example of the curiosity we want to elicit. A player should be able to make a prediction, see evidence and revise their interpretation. The game leaves room for the prediction to be wrong.

**Owner direction** — A small fantasy world runs on its own while observed. Creatures perceive a limited part of it, learn from the start of life and act without a predetermined plot. Keep experiments accessible on the web and inexpensive to run.

**First audience hypothesis** — People who enjoy watching animals or sandbox games may enjoy a few minutes of predicting a single creature’s choices. Test this before commissioning more environments.

## The clearing

Six newborn slimes share a meadow at the edge of an enchanted village. Three ruby plants and three indigo plants bear fruit. Mana makes one kind richer. The observer knows where the mana flows. Each slime discovers the effect through eating.

The player can select a creature, change the pace and swap the flow of mana. The player cannot order a slime to eat. Houses and trees are scenery. There is no scripted ending, score or victory screen.

**Player loop** — Follow → inspect a memory → predict → wait or intervene → compare the outcome → ask another question.

**Creature loop** — Sense ripe fruit → weigh experience, novelty and distance → move → taste if still available → update the estimate → reconsider.

## How rules can produce a story

| Rule the designer writes | Possible consequence | Evidence the player needs |
|---|---|---|
| Fruit takes time to regrow | Two slimes race and one changes course | The original target and when it disappeared |
| A meal changes one estimate gradually | Two slimes disagree about the same food | Their estimates and individual meal counts |
| A mana swap changes yields immediately | A slime may return to a formerly rich plant | Swap time and meals on either side of it |
| Perception has a short range | A slime may walk past a richer distant plant | Options visible at decision time |

Some of this evidence is missing in the current UI. The [next experiment](roadmap.md) addresses that gap. A fixed set of rules still constrains every choice. The prototype models a narrow kind of learning.

## Production scope

Keep one map, one species, two food types and one intervention until the player can follow a single choice. Save quests, families, aging, economies, combat, LLM dialogue, 3D and persistent multiplayer for separate proposals. The age label currently measures elapsed time only.

**Art and sound proposal** — Keep the overhead pixel meadow and selection ring. Give fruits distinct silhouettes and text labels so hue is optional. Check touch targets, keyboard selection and contrast over bright grass. Keep the experiment usable in silence. If sound helps later, prototype a bite cue and a mana cue with equivalent visual feedback.

**Asset checklist** — The current map is a generated WebP. Slimes and fruits are inline SVG in the UI. Before producing more art, sketch one memory comparison panel on paper. Record provenance and reuse terms for any new assets.

## Open decisions

| Question for the owner | Working assumption | Revisit when |
|---|---|---|
| How often should I intervene? | One world-level switch | Players ask for another action and can say why |
| How much math should I see? | A short summary with optional evidence | Players read values but cannot explain a choice |
| Are slimes the long-term cast? | They are the first learning experiment | Before new character art or life stages |
| What should zero energy do? | Keep movement possible for now | Before adding rest or consequences for starvation |

These are proposals. Record owner decisions, dates and reasons in the [decision log](roadmap.md#decision-log).
