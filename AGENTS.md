# Working on WYRD

Use English for new project documents, code comments, commit messages and handoffs. The prototype currently has Thai player-facing labels. Preserve them during unrelated work and keep the README glossary in sync.

## Before editing

1. Read [README](README.md), [design](docs/design.md), [simulation](docs/simulation.md) and [roadmap](docs/roadmap.md). The decision log distinguishes owner direction from proposals.
2. Check the current branch, HEAD and working tree. Preserve unrelated edits. Follow the owner's requested task. For an open-ended coding handoff, W02 is the first scoped candidate. W01 requires human observations. Never invent playtest results.
3. Keep changes focused. The core question is whether someone's experience can explain a later choice. Preserve the difference between what the world knows and what a creature has perceived.

## Implementation and checks

- Keep simulation logic in world.js independent of the DOM. UI text should explain decisions that actually occurred. Avoid giving agents the hidden mana state or writing plot outcomes into the decision loop.
- Preserve existing saves when adding fields. Test a save without the new field. Keep random draws out of display code.
- Run `node --check world.js`, `node --check ui.js` and `node --test tests/world.test.cjs` from the repository root. Tests use only Node built-ins.
- For UI changes, serve locally as in the README. Try selecting each slime, pausing, swapping while paused, resuming, switching speed, reloading and resetting a disposable save. Check phone and desktop sizes. Report missing browser coverage honestly.
- For model changes, update docs/simulation.md and add a controlled example. For hosting changes, verify only intended runtime assets are served. Never commit credentials or local save data.

## Hand off in Git

Summarize the question, changes, checks and unresolved risk. Include the commit or PR link, any visible behavior change, and the next small task. Keep roadmap status aligned with completed work. A merged source change and a verified deployment are separate milestones.

Example task to give another agent:

> Read AGENTS.md and docs/roadmap.md. Implement W02 as a focused change. Preserve the current decision algorithm and save compatibility. Add controlled tests, report actual verification and update the handoff. Leave hosting and unrelated systems alone.
