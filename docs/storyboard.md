# Six moments in the first session

[Design brief](design.md) · [Run the test](playtest.md)

A storyboard lets us rehearse the player's experience cheaply. Here the panels follow the observer. The simulation determines which events occur. These sketches show an illustrative controlled example with rounded values and proposed annotations. Live runs vary.

![Six panels showing a slime, its old expectation, a mana swap, competing choices, a possible meal and a changed expectation](storyboard.svg)

| Panel | What the player does | What should be legible | What might go wrong |
|---|---|---|---|
| 1 · Notice | Open the clearing and follow Lumi | The ring and name identify the same moving slime | Overlapping sprites hide her. Use the roster. |
| 2 · Predict | Pause after two rich ruby meals | Lumi estimates about 22.5 for ruby. Ask which fruit she might choose. | A dash means never tasted. It does not mean zero. |
| 3 · Intervene | Swap mana while paused | Indigo now yields 34. Ruby yields 7. Lumi still expects 22.5 from ruby. | The player assumes all creatures instantly know the change. |
| 4 · Wait | Resume and watch the next decision | A nearby ripe ruby may still look worthwhile | She may explore, keep an existing goal, or see no fruit. |
| 5 · Compare | If she tastes ruby, inspect the meal | Its yield is 7. Her estimate moves down by only part of the error. | Another slime may eat it first. Watch what she tries next. |
| 6 · Ask again | Compare memory and make another prediction | After that bite she expects about 19.4. The next choice is open. | Lowering the estimate does not guarantee a switch. |

### Why these numbers?

Lumi starts at 16 and learns 20% of the difference each time. Two ruby meals at 34 give 19.6 and 22.48. One at 7 gives 19.384. A controlled [test](../tests/world.test.cjs) checks this example. The main game never forces these meals.

### Branches to sketch before changing the UI

```mermaid
flowchart TD
  A["Player swaps mana"] --> B{"What happens next?"}
  B --> C["Old favorite tasted"]
  B --> D["Other fruit tasted"]
  B --> E["No meal yet"]
  C --> F["Compare old estimate with lower yield"]
  D --> G["Check which memory changed"]
  E --> H["Inspect energy, target and visible options"]
  H --> I["Wait for the next decision"]
  F --> J["Make a new prediction"]
  G --> J
  I --> J
```

**Paper exercise** — Cover panels 5 and 6. Ask a friend to sketch two believable endings. If both need information the screen does not show, sketch that missing evidence before adding mechanics. Use shot-by-shot storyboards later for any authored opening or cutscene.
