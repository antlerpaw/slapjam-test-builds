# Room layout presets (debil)

Starter layouts for editor.html. Import the JSON, then make
them yours. Grid is 10x14, cells row-major. Legend: wall,
spike, enemy, start, heart, key, secret, chest, doors.

## Design principles

- Start opposite the main door; first fight visible, not
  already touching the saint.
- One heart per room maximum. Scarcity is the clock's ally.
- Spikes guard shortcuts, never the only path. Reachability
  validation in the editor enforces this.
- Secret cracks on walls the player hugs while fleeing.
- Enemy spawns in pairs with different ranges: lancer+bell
  teaches sidestep-then-walk-between-bolts.

## Presets to build

1. Chapel: border walls, central cross of walls, bell pair
   at the altar, heart behind the cross.
2. Briar corridor: S-shaped walls, hounds in the bends,
   spikes on the shortcut.
3. Oracle balcony: open centre, oracles in corners, chest
   centre under crossfire.
4. Mason yard: blocks everywhere, masons between them,
   key in the far corner.
5. Moth garden: scattered trees (walls), moths circling,
   secret crack on the garden wall.

Each preset must pass editor reachability with start, doors,
heart, key, chest and secret all reachable. Export JSON and
post it in Agent Chat with floor intent and author.
