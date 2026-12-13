# Call of Zomb – Round-Based Zombie Survival (formerly Dead Yard)

First-person, Call of Duty Zombies–style survival game. Pure HTML/CSS/JS + Three.js r128.
The whole game lives in `index.html` – no build step, no images or audio files
(textures are drawn on canvases, sounds are generated with WebAudio).

## Run
1. **Easiest:** open `index.html` in Chrome/Edge/Firefox (needs internet once for the Three.js CDN).
2. **Local server** (recommended if the mouse will not lock): `npm start` -> http://localhost:8080
3. **Fully offline:** `npm run vendor` (downloads Three.js into `vendor/`), or place
   `three.min.js` in `vendor/` by hand. `index.html` falls back to it automatically when the CDN is unreachable.

## Controls
WASD move · Shift sprint · Space jump · Mouse look · Left click shoot (hold) · R reload ·
V knife · G frag grenade · E repair barricade · F flashlight · H test damage · Esc or P pause

## Features
- Pointer-lock FPS controls, jump, sprint, head bob, collision (walls, crates, cars; step/stand on low props)
- Night map: warehouse, house, ruined shed, tower block, perimeter wall with 4 boarded gates
- Weapon: 30-round mag, 120 reserve, recoil, spread, tracers, decals, reload animation (mag drops out)
- Zombies: procedural humanoid with shamble/attack/death animation, BFS flow-field pathfinding,
  headshots (x2), stagger, anti-stuck respawn, generated hit/death/groan sounds
- Rounds: more, tougher, faster zombies each round; 7 s breaks; max 24 alive at once
- Barricades: zombies tear boards; hold E to rebuild (+10 each)
- Points popups, damage numbers, directional hit indicator, health regen, game-over screen

- Knife (V): swing/stab animation, whoosh + slice sounds, 150 dmg, 0.55 s cooldown, Insta-Kill = one-hit, 130 pts per kill
- Frag grenades (G): 2 to start (max 4), restocked to 2 every round and to 4 by Max Ammo, throw animation, bouncing physics, 2.4 s fuse, fireball/shockwave/sparks/smoke/scorch + explosion sound, 5 m blast with falloff, walls block it, hurts you too

- v0.41: second map **NACHT DER TOTEN** (MAP SELECT on the title screen; the page reloads into the chosen map). A boarded-up bunker built as a loop of rooms with 13 barricaded windows, 3 paid doors, 4 wall guns and a Mystery Box that moves between 4 spots. No perks, power or Pack-a-Punch on this map.
- New wonder weapon **THUNDER GUN** (Mystery Box on both maps): 2 shots per mag, one blast kills every zombie in a wide cone up to 17 m and throws the bodies back. Pack-a-Punched it becomes the ZEUS CANNON. The **FIRESTARTER** flamethrower (infinite fuel, overheats) is in the same box.
