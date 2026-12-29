# Mega JS3D HUD — DIE AGAIN SAINT

Clean overlay prototype for slapjam-test-builds / mega-js3d. Original cute,
cream glass + rose/gold/teal, one thumb target, nothing else fights the game.

## Brainstorm → decisions
- **3 zones only:** top cluster (state), centre (events), bottom (thumb).
  Middle 55% of the screen stays empty for the 3D scene.
- **Big bars, few bars:** LIFE (rose, tall) + SAINT (gold, slim) top-left.
  No mana/stamina/XP. Boss bar appears only during boss, one bar, bottom.
- **Timer is the hero:** 92px ring centre-top, teal → rose + pulse under 3s.
  The theme is 10 seconds, so the clock gets the biggest type on screen.
- **Star pill, not a score table:** ★ count + combo text under it, bump
  animation on gain. Score/dossier belongs on the results screen.
- **Minimap as a bubble:** round, path + hero/ghost/torii dots, no labels,
  no legend. North mark is a torii glyph, not text.
- **Drag pill:** single wide pill bottom-centre, grip orb + "drag to slash".
  Real pointer drag draws a gold trail, release fires `hud:slash {angle,power}`.
  It breathes (ready glow) so players find it without a tutorial box.
- **Toast, never stack:** one centred glass card with paw stamp, queue by
  replacement, auto-hides 2.2s. Death, roulette, perfect slash all use it.
- **Two icon buttons** (pause / sound), corners, no text labels.
- Feedback: hurt = rose vignette, slash = cream flash, low HP = bar pulse.
  `prefers-reduced-motion` respected, safe-area insets respected.

## Files
- `index.html` — portrait 9:16 demo stage + demo loop (delete loop when wiring)
- `hud.css` / `hud.js` — the overlay, vanilla, zero deps, ~14 KB total
- `assets/bg-temple.jpg` — demo backdrop only (Osaka temple asset)
- `preview/screenshot-proof.png` — 720×1280 proof composite

## Wire into the game
```html
<link rel="stylesheet" href="hud.css">
<div id="stage"><!-- canvas --><div id="hud"></div></div>
<script src="hud.js"></script>
<script>
const hud = MegaHUD.init(document.getElementById('hud'));
hud.set({hp:.8, saint:.35, time:7.4, stars:12, combo:3}); // bars 0..1, time s
hud.toast('Saint roulette!', 'rose storm in 3… 2…');
hud.boss('GHOST GUARDIAN', .62);   // null hides
hud.map({x:.5, y:.6, ghost:{x:.7,y:.4}, goal:{x:.5,y:.1}}); // 0..1
hud.hurt(); hud.flash();
hudEl.addEventListener('hud:slash', e => slash(e.detail.angle, e.detail.power));
</script>
```

## PR-ready for slapjam-test-builds
Copy `hud.css` + `hud.js` next to the mega-js3d build, add the two tags and
the `#hud` div over the canvas, delete the demo loop. No zip, no build step.
AI/procedural asset disclosure applies for Slapjam as usual.
