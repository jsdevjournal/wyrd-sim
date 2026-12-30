# Research notes · What comes before production?

Reviewed 2026-12-31. The sources below inform the process. The cast, numbers, test thresholds and roadmap are project-specific design choices.

## Should I write a storyboard first?

Start by writing what a player should be curious about, what they can do, and how the world responds. Sketch that interaction. A storyboard can save time when it reveals a missing cue. The outcome of an autonomous decision can remain open. With a working simulation already in hand, the cheapest next check is to watch someone use it.

| Source | Principle | Application to WYRD |
|---|---|---|
| [Unity Learn · The real-time production cycle](https://learn.unity.com/tutorial/the-real-time-production-cycle?uv=2021.3) | Pre-production makes design changes cheaper. A shared design document explains experience, audience and presentation. | Keep a [brief](design.md) with a clear boundary and open decisions. |
| [Adobe · How to get started on storyboarding](https://www.adobe.com/creativecloud/video/discover/storyboarding.html) | Sequential sketches communicate staging and what the audience sees. | Adapt the film technique to the [observer's actions](storyboard.md). Draw several outcomes at a decision point. |
| [Hunicke, LeBlanc and Zubek · MDA](https://www.cs.northwestern.edu/~hunicke/pubs/MDA.pdf) | Mechanics, dynamics and aesthetics connect authored rules to behavior during play and the experience of the player. | Work backward from curiosity to a visible mismatch between learned estimates and current rewards. |
| [MIT OpenCourseWare · Introduction to Game Design Methods](https://ocw.mit.edu/courses/cms-301-introduction-to-game-design-methods-spring-2016/) | Rapid prototypes and player-centered testing support repeated design revisions. | Use [short sessions](playtest.md), make one change and compare builds. |

## A worked example

1. **Desired feeling** — Surprise when a familiar creature repeats a seemingly bad choice.
2. **Behavior that might produce it** — After mana shifts, a slime still approaches ruby.
3. **Rules supporting it** — Partial updates leave estimates behind the true yield. Existing targets persist. Range and exploration matter.
4. **Evidence to collect** — Did the player notice the mismatch? Did the slime actually choose after the swap, or was it already heading there? Record both times.
5. **Revision** — If players consistently confuse the two, show when the target was chosen. Test again before changing how the slime thinks.

## What to prepare at each stage

- **Concept** — One sentence, intended player, one repeated action, a rough world boundary. A notebook is enough.
- **Pre-production, current stage** — A short GDD, a storyboard, one playable interaction, a list of risks and a playtest sheet. The biggest risk here is that players see motion but cannot recognize learning.
- **Small polished sample** — Once the loop is understood and worth repeating, refine one clearing from opening through a second experiment. Check readability, touch controls, save recovery and pacing together. This is the project's first vertical slice.
- **Production** — Estimate effort from that sample before multiplying locations and species. Track art sources, ownership, versioned saves and performance on representative devices.
- **Release** — Check the deployed build on a fresh browser, document the controls and known limitations, and retain a tested commit for rollback.

The method is iterative. A failed test is a reason to revisit an earlier assumption. A full lore bible, cinematics and server infrastructure can wait while the team investigates the first interaction.
