# WYRD

**When yesterday’s best food becomes today’s worst, how can you tell that a creature has learned something?**

WYRD is a browser-based fantasy simulation. Watch six slimes forage in a clearing, follow one animal, and change which fruit holds more mana. Each slime learns only from its own meals.

**Stage** · Playable food-learning experiment. The broader vision is an unscripted world where creatures develop through experience. No human playtest results have been recorded here yet.

## Making your first game

| Step | What to do | What to leave behind |
|---|---|---|
| 1 | Read the [one-page game design](docs/design.md) | A sentence about what a player should feel and a clear scope limit |
| 2 | Walk through the [six-panel storyboard](docs/storyboard.md) | A sketch of the first interaction and its possible outcomes |
| 3 | Try the prototype below | One prediction and one surprising observation |
| 4 | Watch a new player using the [playtest sheet](docs/playtest.md) | A quote, a sticking point and evidence of understanding |
| 5 | Pick one change from the [roadmap](docs/roadmap.md) | A small task with a way to check whether it helped |

**Have ten minutes?** Play once. When a slime returns to the same fruit, ask yourself what evidence on screen explains why. Write down anything you had to guess.

## Run the prototype

Download the repository ZIP, extract it, and open `index.html` beside `world.js`, `ui.js` and `map.webp`. For a consistent local storage origin, serve the repository with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost](http://127.0.0.1:8000/). Select a slime, use 4× until it has tasted both fruits, then pause. Note its two estimates, swap mana once and resume. Follow the next few meals. The simulation pauses in hidden tabs. Saves stay in the current browser and origin when storage is available. Confirming reset replaces the previous world.

| Current Thai UI | English |
|---|---|
| ติดตามสไลม์ · ความจำเรื่องอาหาร | Follow a slime · Food memory |
| ผลทับทิม · ผลคราม | Ruby fruit · Indigo fruit |
| หยุด · เล่น · สลับมานา | Pause · Play · Swap mana |
| บันทึกของโลก · วิธีทดลอง · เริ่มใหม่ | World log · How to experiment · Reset |

## Continue the project

- **Owner** — Review the [open design decisions](docs/design.md#open-decisions) after playing.
- **Contributors and agents** — Start with [AGENTS.md](AGENTS.md), [the current simulation](docs/simulation.md) and [the next task](docs/roadmap.md).
- **Research** — [Sources, design methods and how they apply to WYRD](docs/research.md).

Run the simulation checks with Node.js 22 or later. No package installation is required.

```sh
node --test tests/world.test.cjs
```
