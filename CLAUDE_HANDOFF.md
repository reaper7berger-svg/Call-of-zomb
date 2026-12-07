# Handoff notes for continuing development in a new Claude conversation

**How to resume:** upload this ZIP (or `index.html` + this file) and say:
"Continue developing this Three.js zombie game. Read CLAUDE_HANDOFF.md first. Keep all existing features; make edits, don't rewrite."

## Tech
Single file `index.html`; Three.js **r128** global (`THREE`), IIFE with `'use strict'`. No modules, no external assets.
NOTE for r128: no CapsuleGeometry, no THREE.OrbitControls, CanvasTexture used for all textures.

## Code map (section comments in index.html, search for `/* ------`)
| Section | Contents |
|---|---|
| Config & state | `CFG` (speeds, ammo, regen, bounds), `S` (hp, ammo, points, kills, mode: menu/playing/paused/dead), `keys` |
| Renderer / scene | fog, moon light + shadows, flashlight SpotLight on camera |
| Textures, World helpers | `makeTex`, `mat`, `box()` (mesh + collider), `wall()` with door/window openings, `building()` |
| The map | perimeter walls (4 gaps = `GATE`), buildings, props, targets, ammo crate, stars |
| Weapon viewmodel | `gun` group, `mag` part, muzzle flash |
| Player | `P`, `resolve()` circle-vs-AABB collision + step/stand heights, `updatePlayer()` |
| Audio | `sfx()` generated gun/click noise |
| Shooting | `shoot()` raycast vs `solids` and live zombies, `burst()` particles, `reload()` |
| Health / HUD | `damage()`, `die()`, `hud()`, `msg()` |
| Zombie audio | `zsfx(type,pos)` types: hit, die, groan, hurt, wood (add new ones in table `T`) |
| Navigation | grid 108x108, 1 m cells (`blocked`, `dist`), `buildFlow()` BFS from player every 0.3 s, `steer()`, `los()`, `pushOut()` |
| Zombies | `mkZombie()`, `spawnZ()`, `updateZ()` (move, attack, tear boards, anti-stuck, animation), `hitZombie()`, wave logic `updateWaves()`, `W` wave state |
| HUD feedback | `award()` point popups, `dmgNum()`, `dirHit()` |
| Barricades | `Bars` (one per gate in `GATES`), `setBoards()`, `breakBoard()`, `updateBars()` (repair with E) |
| Game loop / menus / input | `update(dt)`, `frame()`, pointer-lock pause menu, key and mouse handlers |

## Tuning constants
- Zombie HP `100 + (round-1)*30`; speed `min(3.2, 1.1 + round*0.13)`; count `6 + (round-1)*4`; max alive `min(24, 6+3*round)` (in `updateWaves`)
- `DMG = 34` per bullet (headshot x2), `ATK = 1.4` melee range, zombie damage 20 per 1.2 s
- Points: +10 hit, +60 kill, +100 headshot kill, +10 repair, +100 round bonus (see `award()` calls)

## Design decisions worth keeping
- Zombies use a flow field + line-of-sight shortcut; barricade colliders are added to `colliders` AFTER the nav grid is built, so zombies path to gates and then tear boards.
- Anti-stuck: nudge, then respawn at a gate if >10 m from player or unreachable; zombies outside the wall are exempt.
- Raycaster ignores `visible`, so boards/zombies are kept out of `solids`.

## v0.4 additions
`WPN` weapon table (+ `cur`, 2 slots `S.slots`, Q swaps, `loadSlot/saveSlot`), multi-pellet `pellet()`, wall-buys (`wallBuy`), perk machines (`perkMachine`: Juggernog, Speed Cola, Double Tap), generic interact list `Use` + `updateUse()` (E is edge-triggered in keydown). Shop block sits BEFORE the nav grid so machine colliders are blocked in it.

## Not built yet / good next steps
Mystery box, more perks (Quick Revive needs a downed state), power-ups (Max Ammo, Insta-Kill),
zombie variants (runners, crawlers), zombie spawn rise animation, minimap, settings menu (FOV), mobile controls,
real audio assets, split code into ES modules/Vite when the file gets too large.

## Known caveats
Pointer lock can be blocked inside sandboxed iframes; open the file directly or via `npm start`.
Code was written iteratively and has not had a full automated test pass.

## v0.5 facility map
The yard map was replaced by a room grid (`MAP`, 14x14 cells of 6 m; letters = rooms, '.' = void). Walls are generated per cell edge; `LINKS` = doorways (price 0 = open archway), `GATE_AT` = boarded spawn windows (zone = room they belong to). Locked doors are collider boxes in `colliders`; `openDoor()` removes the collider, calls `buildNav()` (nav grid is rebuildable; colliders with `nav:false`, i.e. barricades, are ignored) and `recalcZones()`. Zombies only spawn at gates of `activeZones` (rooms reachable from start through open doorways). Perks need `S.power` (lever in the power room). Minimap = `drawMap()`, shows rooms in `explored`. The old yard (buildings, targets, 4 gates) is gone from the code; v0.4 zip has it.

## v0.6 weapons + mystery box
`WPN` now has pistol (start), m4 (assault rifle), smg, shotgun, rifle, ray (wonder, box-only; splash damage). Fields: mag, res, dly, rld, dmg, pel, spr, rec (recoil), cost, semi, vm (viewmodel scale), splash/col/glow. 3 slots (`S.slots`), keys 1-3 `selectSlot`, Q `swapGun`; `giveGun(key)` is the single entry point for buying/receiving a gun. Mystery Box (`BOX`, courtyard east side, 950 pts): states idle -> rolling (4 s, cycling 3D preview `pvModels`) -> ready (take within 10 s) -> idle; `WONDER_CHANCE` = .06. Blue light = `boxLight` + `beam`.

## v0.7 perks + Pack-a-Punch
`PERKS` = [name, price, colour, HUD icon]: jug (250 max HP), speed (reload x0.5), dt (fire delay x0.67, damage x1.5), revive (500; at 0 HP `startDown()` -> 3 s invulnerable downed state -> `revive()` full HP + zombies pushed back; the perk is consumed; also regen delay 2 s while owned). All need `S.power`. Each machine has its own decor in `perkDecor()` (animated via `perkAnim`), HUD badges via `updatePerkHud()`, screen flash `pfx(colour)`. Pack-a-Punch (`PAP`, armory, 5000): state idle -> working (3 s, gun hidden, `PAP.busy` blocks shooting/reload/switching/other buys) -> ready (take within 10 s, else auto-taken). Upgraded slots carry `pap:1`; `PAPW[key]` is generated from `WPN[key]` (1.8x dmg, 1.5x mag/reserve, new name, purple glow/tracers, `papStrip` on the viewmodel). Use `def(slot)` to get a slot's weapon definition. Everything is cleared by `reset()` (i.e. on death/restart).

## v0.8 power-ups
`PUP` table (insta, max, dp, carp). `maybeDrop(pos)` is called from `hitZombie` on every kill: chance .015 + .005 per kill since last drop (`dropPity`), max 2 on the map, 15 s apart, never outside the walls, Carpenter only when a barricade is damaged. Pickups live 30 s (`PU_LIFE`, blink in the last 8 s). Insta-Kill = `S.insta` timer (hitZombie does 1e9), Double Points = `S.dpts` timer (`award()` doubles), Max Ammo = `maxAmmo()` refills every owned slot via `def()`, Carpenter = `setBoards(b, BOARDS)` on all `Bars` + 200 pts. Sounds are synthesized in `puSound()`. Knife = V (see v0.11).

## v0.8.1 two-weapon limit
`S.slots` is exactly 2 long (keys 1-2, Q toggles). `giveGun(key)` is the only way a gun enters the inventory (wall-buy, Mystery Box, anything new): owned -> refill that slot (upgrade state kept); free slot -> fill it; both full -> replace the HELD gun. `repl(key)` adds "REPLACES <gun>" to prompts. Pack-a-Punch upgrades the held slot in place (`PAP.slot`), so it never changes the count. Ammo is stored per slot (`saveSlot`/`loadSlot`).

## v0.9 secret Pack-a-Punch vault
Room `X` (MAP row 0, above the courtyard) is behind a sealed door (LINKS price -1 = secret, no purchase prompt). `BEAR_POS` = 4 teddy bears (start room, power room, armory, courtyard corners). A bear is "found" within 3.2 m; after that every zombie kill within `BEAR_R` (14 m; found within 6 m) of the nearest unfinished bear counts for it (`bearKill`, called from `hitZombie`), 30 each (`BEAR_KILLS`). When all 4 are done: `VAULT` opening sequence (rumble sound, camera shake, door shake then slide, `openDoor`). Progress HUD = `#bears`. The Pack-a-Punch machine now lives in the vault (needs power). Upgraded guns get per-weapon colours (`PAP_COL`): tracer, muzzle flash, viewmodel glow + strip.

## v0.10 difficulty progression
`applyDifficulty(z)` (called in `spawnZ`) sets every per-zombie stat from the round: gait (walk/run/sprint mix via `pRun`/`pSprint`), speed, hp (`zHealth`), and an aggression value `a` (0..1 by round 25) driving damage, attack cooldown, wind-up, sight range, turn rate, barricade tear speed, stagger resistance and far-away catch-up speed. Animation reads `z.run`. Round size/spawn delay formulas are in `updateWaves`. Tune everything from `applyDifficulty`/`zHealth`.

## v0.11 knife + frag grenades
Section `Equipment: knife (V) and frag grenades (G)` (before `Health`). Tuning tables: `KN` (knife: dmg 150, range 2.2, cd .55, swing .45 s, hit lands at .19 s) and `GR` (start 2, max 4, cd 1.6 s, fuse 2.4 s, blast R 5 m, full dmg 650 inside 1.2 m falling linearly to 120, self damage max 60 within 3.8 m, throw speed 15).
- `ACT` = the viewmodel action in progress (`knife`|`nade`); while `ACT.t > 0` shooting and reloading are blocked and the reload timer pauses. `updateEquip(dt)` (called from `update`) advances it, poses `knifeVM`/`nadeVM` via keyframes (`KF_SLASH`, `KF_STAB` alternate, `KF_NADE`), lowers the gun, runs `updateNades`/`updateBooms`, and redraws the `#eq` HUD line.
- Knife: `melee()` starts the swing, `knifeStrike()` hits the nearest zombie in front (wall-checked with `blastLos`) through `hitZombie(..., KN.dmg, 'knife')`, so Insta-Kill works; knife kills pay 130 (`src` param of `hitZombie`; also `'nade'`).
- Grenades: `throwNade()` -> pin sound, `releaseNade()` (stock is only spent at release; getting downed mid-throw cancels for free) -> `stepNade()` (sub-stepped sphere vs `colliders`, ground, room ceilings, bounce + friction) -> `explode(pos)`: area damage through `hitZombie`, knockback + stun for survivors, self damage, `S.bshake` camera shake, one persistent `boomLight` (never add/remove lights at runtime, it recompiles shaders), sprite/mesh effects driven by `Booms` closures. Sounds are WebAudio (`noise()`, `tone()`).
- Stock: `resupplyNades()` at each round start (tops up to `GR.start`), `maxAmmo()` sets `GR.max`, `resetEquip()` in `reset()`.
- Fixed: `reset()` had `S.slot = 0; updatePerkHud();` swallowed by a `//` comment (restarting after dying with slot 2 selected crashed `loadSlot`). `dmgNum` now skips points behind the camera.
