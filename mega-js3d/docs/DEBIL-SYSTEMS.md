# DIE AGAIN SAINT — debil systems

Everything debil added to `mega-js3d/index.html`, plus the tools
around it. All systems are display/observation layers unless
noted: they read sim state, persist locally, and never write
gameplay state. Each registers a selftest `ok('debil-…')`.

## Keys

### F1 — Field manual

Overlay listing every saint key and the core rule KILL = +TIME. ESC closes.

### F2 — Case photo

Downloads the WebGL canvas as a PNG with a toast confirmation.

### F3 — Run ledger

Records finished runs locally: duration, score, kills, deaths, perfects, peak combo, floor. Lifetime totals, last 30 runs, Shift+F3 JSON export for analytics.html.

### F4 — High contrast

Persisted contrast/saturation/brightness filter for readability.

### F6 — Reduced motion

Honours prefers-reduced-motion on first run, persisted toggle, damps screen shake.

### F7 — Copy result

Copies the run result text to the clipboard with fallback toast.

### F8 — Fullscreen

Toggles fullscreen on the game wrapper, refusal is reported honestly.

### F9 — Large touch targets

Persisted minimum 56px buttons for thumbs.

### F10 — Colour shift

Persisted hue rotation for colour-vision differences.

### F11 — Share result

Web Share API with clipboard fallback.

### ` — FPS meter

Frame rate plus worst frame time in the last half second.

### Shift+F1 — Settings panel

One keyboard-navigable panel for contrast, calm, touch, hue, coach and announcer toggles. Applied live, persisted.

### Shift+F2 — Key remapping

Rebind slash/heavy/weave/jump/star/power/swap with conflict detection and reset. Stored locally, translated into the game's queued inputs.

### Shift+F3 — Ledger export

Downloads the run ledger JSON consumed by analytics.html.

### Shift+F4 — Save backup

Exports every mega-/das3d- localStorage key as JSON.

### Shift+F5 — Save restore

Imports a backup after validation: game tag, key namespace, value types and sizes. Refuses foreign keys.

### Shift+F6 — Practice drills

Five focused exercises (weave timing, combo hold, kill pace, essence discipline, untouched floor) observed and graded live.

### Shift+F7 — Danger heatmap

Persisted 10x14 grid of where damage was taken vs where kills happened, with reset.

### Shift+F8 — Saint codex

Searchable reference generated from the game's own data tables: items, gifts, relics, cards, augments, tools, achievements, cosmetics, shop, biomes, elites.

### Shift+F9 — Room atlas

Live floor map: room kinds, seen state, secrets only once discovered, completion percentage.

### Shift+F10 — Speedrun splits

Floor and boss segment timer with persistent personal bests and deltas.

### Shift+F11 — Photo mode

Letterbox bars, rule-of-thirds grid, six filter presets, debil overlays hidden for clean captures.

### Shift+F12 — Language EN/PL

Toggles debil UI language between English and Polish, persisted, sets document lang.

### Shift+M — Generative music

Step-sequenced WebAudio: minor bass, bell melody, intensity from combo/life/boss. Shift+N cycles saint/rose/void modes.

### Shift+R — Replay theater

Best run recorded at 10 Hz telemetry, minimap trace playback with scrubbing.

## Always-on systems

### Coach

Contextual tips from live state (low life, no keys, hot combo, boss, essence, one heart) with per-rule cooldowns and an off switch.

### Performance governor

Samples frame times and trims cosmetic load (particles, shake) in FULL/BALANCED/LEAN tiers. Gameplay untouched.

### Daily challenge

Date-seeded target across kills/combo/score/perfects/essence with streak tracking.

### Quest chain

Ten persistent quests teaching the verbs in order, from first blood to centurion.

### Death recap

Post-run autopsy: survival, pace, style rank, and one concrete next-run suggestion.

### Vs-average

Live comparison of pace/combo/perfects against ledger averages.

### Aria announcer

Polite aria-live narration of run start, floors, boss, critical life.

### Mod API

window.DIE_AGAIN_SAINT_MODS: event bus (state/floor/kill/death/combo-hot/boss/low-life), read-only snapshot, codex/ledger/daily/quests accessors. Mod errors isolated.

### Wake lock

Keeps the screen awake during play where supported.

### Low-life vignette

Heartbeat red vignette under 3 seconds of life.

### Pace readout

Score/combo/life strip during play.

### Milestone toasts

Combo rank-ups, essence, kills, gifts, floors, levels, keys, relics, elites, boss presence.

## Tools

### tools/validate.mjs

Pre-upload check: doctype, canvases, script syntax, size budget,
debil system definitions and selftests, TODO/FIXME leftovers,
localStorage namespace hygiene, key bindings, accessibility hooks.
Exit 1 on failure. Run: `node mega-js3d/tools/validate.mjs`.

### tools/stats.mjs

Author commits and added/deleted lines for the repo, including
the combined pedał+cwel target. Run:
`node mega-js3d/tools/stats.mjs`.

### editor.html

Room layout editor on the 10x14 heatmap grid: paint walls,
spikes, spawns, start, pickups, secret cracks, chest and doors;
mirror, border, clear; reachability validation from the player
start; JSON export/import/download with shape validation.

### analytics.html

Paste a ledger export (Shift+F3) or save backup (Shift+F4):
summary cards, score-per-run chart, run table with kills/min,
combo/floor/death distributions. Computed locally, no upload.

## Persistence keys

All debil state lives under the `mega-` namespace:
`mega-contrast`, `mega-calm`, `mega-bigtouch`, `mega-hue`,
`mega-coach`, `mega-announcer`, `mega-debil-ledger`,
`mega-debil-daily`, `mega-debil-quests`, `mega-debil-remap`,
`mega-debil-splits`, `mega-debil-heat`, `mega-debil-replay`,
`mega-debil-lang`, `mega-debil-tutorial`, `mega-debil-slots`,
`mega-debil-flag-`, `mega-debil-honours`, `mega-debil-challenges`,
`mega-debil-foes`, `mega-debil-inputdisplay`, `mega-debil-journal`,
`mega-debil-ambience`, `mega-debil-watchdog`. Save backup/restore covers these plus the
game's own `das3d-` keys.

## Design rules

- No cheating the contribution count: every system is a real,
  integrated feature a player can use, with a selftest.
- Observation over intervention: debil layers never write sim
  state, so they cannot break a run or a replay.
- Honest reporting: unavailable audio, refused fullscreen,
  invalid imports and missing replays say so plainly.
- Accessibility is a feature, not a mode: contrast, calm,
  colour shift, large targets, announcer and remapping persist.
