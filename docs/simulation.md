# How today's simulation works

Audited against [the original simulation](https://github.com/jsdevjournal/wyrd-sim/blob/5018123af007b75ee1cc82a62223d7b9a2125f20/world.js). Keep this page aligned with changes to the model.

| File | Responsibility |
|---|---|
| [world.js](../world.js) | World creation, distance, perception, decisions, movement, meals and events |
| [ui.js](../ui.js) | Clock scheduling, rendering, roster, controls and browser saves |
| [index.html](../index.html) | Thai labels, layout and script order. Load world before UI. |
| [map.webp](../map.webp) | Decorative background. Movement uses abstract coordinates. |
| [wrangler.jsonc](../wrangler.jsonc) and [.assetsignore](../.assetsignore) | Cloudflare static hosting configuration. GitHub source is separate from hosting. |

## Trace one decision

1. One tick advances simulated time by five minutes and drains 0.44 energy, down to zero. At 1× the requested interval is 320 ms. A hidden tab or open dialog suspends ticks. Speed changes scheduling only.
2. After eating, a slime waits five ticks. Otherwise it keeps its target while it remains ripe. A new food choice requires energy below 82. The visible set contains ripe plants strictly less than 28 simulation units away. A plant becomes available 32 ticks after a meal.
3. Each visible fruit scores `estimate + 8 / (1 + times tasted) − 0.33 × distance + random noise in [0, 4)`. With probability 0.12 to 0.345 depending on the slime, it samples a visible option uniformly instead. Otherwise it picks the highest score. An existing goal can persist even after a swap. Without a food goal it explores the clearing.
4. Movement is at most 1.5 units per tick. Within 1.6 units of a target, a slime tastes it. The current mana setting determines yield (34 or 7). Energy caps at 100. Learning uses the nominal yield even if the cap reduces the actual gain.
5. Only the tasted kind changes. `new = old + rate × (yield − old)`. Estimates start at 16. The rate ranges from 0.20 to 0.375 by roster index. These differences are authored. The learned values arise from individual meals.

## Limits that matter for interpretation

- The observer sees the world's rich fruit. The choice formula does not read that flag. The UI shows a current visibility count and a short reason, without the original alternatives or scores.
- The same roster order runs each tick. This can bias a simultaneous race. A slime may change course because another ate first. A single switch does not establish that learning caused it.
- The model uses Math.random. The live game cannot replay a seeded run. Tests substitute a controlled random source in isolation. Zero energy does not stop movement. There is no death, maturation, teaching or long-term survival model.
- Browser storage uses key `wyrd1`, saves every 12 ticks, on page exit and after interventions or reset. Only 60 global and 12 individual events are retained. Tabs at the same origin share storage, so use a separate profile for independent tests. Use a disposable profile before resetting.
- No build step, cloud database or authenticated backend is required. The last Wrangler rehearsal read extra files at the repository root. An isolated directory with the four runtime files read four. Verify the deployment file list in a staging directory before publishing. The presence of configuration alone does not prove a live deployment.
