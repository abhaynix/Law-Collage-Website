# Design engineering skills

Vendored third-party guidance. Each folder keeps its upstream licence.

| Folder | Source | Commit | Used for |
|---|---|---|---|
| emil-design-eng, animate, review-animations | github.com/emilkowalski/skills | 82d613b | Easing, durations, reduced motion |
| transitions-dev | github.com/Jakubantalik/transitions.dev | c9e1950 | Skeletons, accordion, modal, drawer, tabs |
| stageshow | github.com/benjitaylor/skills | 299140f | Bento grids and mini UI previews |
| design-taste-frontend | github.com/Leonxlnx/taste-skill | bada7b7 | Visual hierarchy, restraint, contrast |
| upskill, break, variant | github.com/jakubkrehel/skills | 2c72762 | Workflow review, stress tests, variants |

## Trimmed on purpose

- transitions-dev: only the recipes this site uses. The licence does not allow republishing the library.
- design-taste-frontend: SKILL.md and references only. Image assets, scripts and the Stop hook are left out, so commands that call them need the upstream install.
- stageshow: SKILL.md and references only (no kit, examples or brand artwork).

## House rules (override the skills where they differ)

- UI transitions run 150 to 260ms, modals and drawers included. Exits are faster than entries.
- Tokens live in `client/src/app/globals.css`.
- No decorative gradients or glows. One focal point per section.
