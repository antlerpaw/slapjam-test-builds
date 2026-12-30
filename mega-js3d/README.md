# DIE AGAIN, SAINT (mega-js3d)

10 seconds of life. Kills feed the clock.

Winner of Slapjam4 (theme: 10 Seconds), swarmed by
Antler & Paw Labs. Single-file WebGL game: open `index.html`
and play. No build step, no dependencies.

## Play

- Move: stick / WASD · Slash: tap / J · Heavy: H
- Weave: K · Jump: Space · Star: L · Power: Q · Swap: R
- Roulette: E · Guard: G
- F1 field manual lists every key.

## debil systems

Accessibility, records, learning and presentation layers by
debil, all documented in `docs/DEBIL-SYSTEMS.md`:

- Settings panel, contrast, reduced motion, colour shift,
  large touch targets, key remapping, aria announcer, EN/PL.
- Run ledger, leaderboard, replay theater, danger heatmap,
  speedrun splits, death recap, vs-average.
- Tutorial campaign, quest chain, coach, practice drills,
  challenge modes, foe field notes, saint codex, room atlas.
- Photo mode, generative music, save slots, backup/restore,
  achievement cabinet, frame profiler, mod API.

## Tools

- `tools/validate.mjs` — pre-upload checks, exit 1 on failure.
- `tools/test-systems.mjs` — static contract tests.
- `tools/audit-accessibility.mjs` — accessibility surface audit.
- `tools/stats.mjs` — author commits/lines for the repo.
- `tools/changelog.mjs` — devlog grouped by author and theme.
- `editor.html` — room layout editor with reachability checks.
- `analytics.html` — ledger/save export analytics, local only.

## Docs

- `docs/DEBIL-SYSTEMS.md` — every debil system and key.
- `docs/STRATEGY.md` — clock-first strategy guide.
- `docs/PODRECZNIK.md` — Polish field manual.

## Offline

`manifest.webmanifest` + `sw.js` make the shell installable
and offline-capable when served over https. The game itself
never depends on them; file:// and itch embeds just play.

## Rules of the house

- Signed commits only, straight to main.
- AI assets allowed in Slapjam with disclosure; hand-drawn
  ban stands outside the jam.
- Manual playtest before committing game changes.
