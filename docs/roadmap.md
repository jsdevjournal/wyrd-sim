# Roadmap and handoff

[Start here](../README.md) · [Current mechanics](simulation.md)

## Current checkpoint

Playable browser prototype with six slimes, two fruits, individual estimates, a mana swap, pause and speed controls, and local saves. The automated checks cover narrow model properties. Player comprehension and enjoyment remain open questions.

## Next task · W01 — Collect a baseline

**Owner or facilitator.** Run [the playtest](playtest.md) on the current main commit. Save anonymized observations in a dated Markdown file under docs/playtests. Record cases where a prediction was impossible to explain. Done when each observation has a session ID and build, and the summary recommends one change or gives a reason to keep the current experience.

## Next coding task · W02 — Preserve evidence for one choice

**Agent.** A selected slime can move away from the spot where it chose its target. Current visibility cannot reliably explain a past decision. Prototype the following change on a branch, keeping the baseline available.

1. In [world.js](../world.js), capture one decision snapshot only when a new food target is chosen. Store the tick, selected plant index, whether the exploration branch ran and copies of the available plant IDs, distances, estimates and scores. Use the existing sampled values. Extra random calls would change choices.
2. In [ui.js](../ui.js), add a collapsed view for the selected slime. Distinguish “at decision time” from “visible now”. Follow the current UI language and include English descriptions in docs. Never display the hidden rich flag as a reason for choosing.
3. Keep one snapshot per slime. Older saves lacking this field should show a short empty state until a decision occurs. A new goal replaces the snapshot.
4. Extend [the tests](../tests/world.test.cjs) with a moving slime, a target that disappears and a controlled exploration choice. Compare identical random sequences before and after, excluding the new field. Check that selection, pause, swap and save/reload still work on a narrow and a wide screen.

**Done when** the player can identify the actual choice set after moving, exploration is labeled accurately even when it picks the highest score, and a mana swap alone never rewrites that evidence. Repeat W01 to see if the evidence helps. Keep UI changes small if the baseline already reads well.

## Later candidates

| ID | Trigger | Smallest useful experiment | Check |
|---|---|---|---|
| W03 | Hard to reproduce a report | Seeded random source plus a record of intervention ticks | Same seed and inputs produce identical decisions at 1× and 4× after equal tick counts |
| W04 | Players ask why a target disappeared | Record one lost-target event | Two slimes converge, exactly one eats, the other can choose again |
| W05 | Players can explain a meal and want a longer arc | Compare two developmental rates under the same meal sequence | Record how experience and age differ before introducing generations |

**Hold for evidence** — New maps, combat, multiplayer, cloud saves and a framework rewrite increase the work needed to test the first question. Evaluate them separately when a specific experience requires them.

## Decision log

| Date | Status | Decision and reason |
|---|---|---|
| 2026-12-31 | Owner direction | Keep the fantasy experiment small, browser-based and free to try. Preserve autonomous choices and learning through experience. |
| 2026-12-31 | Owner direction | Use English throughout the project, including the game interface. Keep durable handoffs in Git. |
| 2026-12-31 | Current implementation | Plain HTML, CSS and JavaScript with English UI. Static hosting configuration exists. Cloud deployment is unverified. |
| 2026-12-31 | Proposed | Test player understanding before adding systems. The six slimes are an experiment, not a permanent cast decision. |

When a decision changes, add a dated row with the evidence and affected task. Keep rejected ideas out of the active implementation queue.
