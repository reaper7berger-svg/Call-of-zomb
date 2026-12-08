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
Room `X` (MAP row 0, above the courtyard) is behind a sealed door (LINKS price -1 = secret, no purchase prompt). `BEAR_POS` = 4 teddy bears (start room, power room, armory, courtyard corners). A bear is "found" within 3.2 m; after that every zombie kill within `BEAR_R` (14 m; found within 6 m; a floor ring `b.ring` shows it once found) of the nearest unfinished bear counts for it (`bearKill`, called from `hitZombie`), 30 each (`BEAR_KILLS`). When all 4 are done: `VAULT` opening sequence (rumble sound, camera shake, door shake then slide, `openDoor`). Progress HUD = `#bears`. The Pack-a-Punch machine now lives in the vault (needs power). Upgraded guns get per-weapon colours (`PAP_COL`): tracer, muzzle flash, viewmodel glow + strip.

## v0.10 difficulty progression
`applyDifficulty(z)` (called in `spawnZ`) sets every per-zombie stat from the round: gait (walk/run/sprint mix via `pRun`/`pSprint`), speed, hp (`zHealth`), and an aggression value `a` (0..1 by round 25) driving damage, attack cooldown, wind-up, sight range, turn rate, barricade tear speed, stagger resistance and far-away catch-up speed. Animation reads `z.run`. Round size/spawn delay formulas are in `updateWaves`. Tune everything from `applyDifficulty`/`zHealth`.

## v0.11 knife + frag grenades
Section `Equipment: knife (V) and frag grenades (G)` (before `Health`). Tuning tables: `KN` (knife: dmg 150, range 2.2, cd .55, swing .45 s, hit lands at .19 s) and `GR` (start 2, max 4, cd 1.6 s, fuse 2.4 s, blast R 5 m, full dmg 650 inside 1.2 m falling linearly to 120, self damage max 60 within 3.8 m, throw speed 15).
- `ACT` = the viewmodel action in progress (`knife`|`nade`); while `ACT.t > 0` shooting and reloading are blocked and the reload timer pauses. `updateEquip(dt)` (called from `update`) advances it, poses `knifeVM`/`nadeVM` via keyframes (`KF_SLASH`, `KF_STAB` alternate, `KF_NADE`), lowers the gun, runs `updateNades`/`updateBooms`, and redraws the `#eq` HUD line.
- Knife: `melee()` starts the swing, `knifeStrike()` hits the nearest zombie in front (wall-checked with `blastLos`) through `hitZombie(..., KN.dmg, 'knife')`, so Insta-Kill works; knife kills pay 130 (`src` param of `hitZombie`; also `'nade'`).
- Grenades: `throwNade()` -> pin sound, `releaseNade()` (stock is only spent at release; getting downed mid-throw cancels for free) -> `stepNade()` (sub-stepped sphere vs `colliders`, ground, room ceilings, bounce + friction) -> `explode(pos)`: area damage through `hitZombie`, knockback + stun for survivors, self damage, `S.bshake` camera shake, one persistent `boomLight` (never add/remove lights at runtime, it recompiles shaders), sprite/mesh effects driven by `Booms` closures. Sounds are WebAudio (`noise()`, `tone()`).
- Stock: `resupplyNades()` at each round start (tops up to `GR.start`), `maxAmmo()` sets `GR.max`, `resetEquip()` in `reset()`.
- Fixed: `reset()` had `S.slot = 0; updatePerkHud();` swallowed by a `//` comment (restarting after dying with slot 2 selected crashed `loadSlot`). `dmgNum` now skips points behind the camera.

## v0.12 zombie body collision
`bodyBlock()` (called at the end of `updateWaves`) keeps the player and live zombies `BODY` (0.8 m) apart; keep it below `ATK`. Zombies are also pushed back out of walls after zombie-zombie separation.

## v0.13 The 47
Section `The 47` (before Health). Manifest appears when all 4 bears are done; parts in rooms S, A, P, C (`PARTS47`); workbench in power room (-34,8). State `L47`, reset by `reset47()`. Tap = slug, 1 s hold = sticky.

## v0.14 upper level + Freight Fizz
Courtyard deck and stairs (x 10..28, z -30..-22). Height comes from `floorH(x,z)`; keep it in sync with the `deckBox` calls. Zombies and nav use it (`stepOk`, `los`, `pushOut`). Not a stacked floor. Freight Fizz (`S.perks.freight`): sprint ram in `bodyBlock`.

## v0.15 spawn room second floor
Stacked floor at y 4.3 (x 6..18, z 30..42), stairs x -8..6, z 35..38. Nav has two layers (`node`, `link`). `floorH(x,z,y)` must match the geometry. TODO: explosions, `blastLos` and E-prompts do not account for floors.

## v0.16 blackout
`updateBlackout(dt)`: active during every 8th round; lamps use `o.dim`. Ends when the round ends.

## v0.17 full upstairs
Upper floor covers the spawn room (`isUp`), enclosed with `shut()` walls. Paid door `UPD` (1000) -> catwalk over north hall -> stairs into courtyard. `Use` entries have optional `y`.

## v0.18
Only `deck` colliders can be stood on. Workbench is a table. Upstairs has 4 rooms; Rush Hour perk (25% move speed); barrels and shelves.

## v0.19
Outside stairs now run west (x -15..-1, z -15..-12) from a landing, clear of the courtyard door at (3,-12). Catwalk uses `rail()`. Spawn bear is upstairs.

## v0.20
Kills near a found bear send a soul (`spawnSoul`). Bear HUD and count labels removed. A bear icon appears on the HUD per completed bear (`bearIcons`).

## v0.21
New zombies rise from the ground (`z.rise`, `RISE` s) with the user's MP3 embedded as `RISE_MP3` (`riseSound`).

## v0.22 Lost Shipment rework
Manifest removed. Order: 4 parts -> assemble base 47 at workbench (`L47.built`) -> operator test -> calibration -> MK-II. Parts are live from the start; `quest47()` plays a hiss+clank cue from the nearest part within 10 m. Workbench: 4 parts -> operator test -> `spawnPanzer()` (hp 4000 +800 per spawn, cap 16000, x1.7 scale, 150 melee, flamethrower cone DoT 7.5 s cd, faceplate = 10% hp on head hits -> 10 s berserk). `hitPanzer()`: bullets 10%, shotgun 15%, explosives 50%; ignores Insta-Kill. Kill -> `L47.passed`, then E = 20 s calibration within 3.05 m (leaving restarts). Success -> `L47.mk2`, music box, MK-II: V with the 47 = `mkSwing()` (150 dmg blast, 1.5 s stun + knockback, 1.5 s cd). Panzer recurs every 4th round after the test. Perk limit 4 (`S.order`, oldest dropped).
TODO: claw grab, power-core weak point, co-op scaling (no co-op), Gorg, Inventory Check event, Map Browser menu.

## v0.23 "Assemble Load 47" flow (replaces v0.22 order)
All 4 bears done (`bearsDone()`) -> workbench hiss+clank cue within 12 m -> inspect (`L47.found`, parts go live) -> parts, metallic tick every 1.5 s while in the same room (`zoneAt`) as an uncollected part, click on pickup -> operator test (Panzer) -> "TEST PASSED. ASSEMBLY READY." -> 20 s calibration -> 3 s assembly -> base 47 -> Pack-a-Punch it (`R47()`; `shelf47` bears next to PaP light one by one while it works) -> `L47.filled` -> each following round is a Red Shift (`markRed` in spawnZ, `redKill` in hitZombie; count `redCount()` 8/12/16 at rounds 10/15/20+; killing a non-red invalidates the round) -> `L47.mkReady` -> workbench installs melee head: `L47.mk2`, PAPW.t47 renamed THE 47 MK-II.

## v0.24 wall perk bottles
Perk machines replaced by wall displays: `perkWall(key,x,z,face,y)` (backboard 0.38 m behind the old machine centre, shelf, sign) + `perkBottle(key,g)` unique models: Jug barrel (bobs), Speed Cola slim soda + spinning ring, Double Tap shell with twin necks, Quick Revive round flask + pulsing cross, Rush Hour turning hourglass, Freight Fizz jerrycan. All purchases go through `buyPerk(key, note)` (4-perk limit now covers Rush Hour and Freight Fizz too). Old machine colliders are gone. If a backboard floats off a wall, adjust the 0.38 offset in perkWall.

## v0.25 Mystery Box flip + teddy bear move
Box is now a group `boxG` (body + `lidPivot`, hinge on the wall side so the lid opens away from the player) with a movable collider `boxCol` (nav:false). `BOX_LOCS` = 4 spots (courtyard E, armory E, power room W, courtyard W); `placeBox(i)` moves body, light, beam and the `boxUse` prompt. After `BOX.limit` uses (4-8, random) each roll has a 35% teddy bear chance: "BYE BYE!", cost refunded, state 'leaving' (box lifts and spins away, 4 s), then it reappears at a different spot. `resetBox()` returns it to spot 0.

## v0.26 robot Panzer
`robotize(z)` in spawnPanzer: gunmetal armour, helmet + glass faceplate (`z.plateM`, hidden when the faceplate breaks), red visor, orange chest power-core slit, shoulder pads, jetpack with blue thrusters, claw + red light on the right arm. Speed 3.1 (was 1.9), berserk 5.4 (was 4.2).

## v0.27 Panzer claw grab
`G47` grab state, `startGrab/releaseGrab/updateGrab` (called from quest47). 7 s cooldown, 3-12 m range with line of sight, not while berserk or during a grab; pulls the player in at 7 m/s with a steel cable mesh `cable47`, holds 1.5 s then punches (z.dmg). A head hit or explosive damage on the grabbing Panzer (`hitPanzer`) breaks free: claw off for 12 s, Panzer staggers. Times out after 5 s.

## v0.28 gun models + new box guns + flamethrower
`mkSkin(key)` builds a detailed model per weapon (pistol, m4, smg, shotgun, rifle, ray, lmg, sniper, revolver, flame, t47); `applySkin()` in loadSlot shows it on the viewmodel (old generic parts hidden, `cur.vm` scaling no longer used) and positions the shared `mag` (reload anim uses `mag.userData.y`). Box previews use the same models. New box guns: HEAVY LMG, LONGSHOT .50, IRON SIX, FIRESTARTER (with PaP names/colours). Flamethrower `FL`: infinite fuel, cone 7 m / ~22°, heat +1.1% per tick, overheat at 100% = 3 s lockout, cools 30%/s when not firing; ammo HUD shows heat.

## v0.29 zombie hands + perk machines are back
Zombies have hands (palm, 4 randomly curled fingers, thumb; shared `zG.palm`/`zG.finger`, hand group at the end of each arm). `perkWall()` now builds a full machine again at the old centre (solid cabinet, plinth, side trims, dispenser slot, coin panel, sign) with that perk's unique bottle (`perkBottle`) inside a glass case on top.

## v0.30 first-person arms
`mkArm(dir, side)` gloved hand + bare wrist + jacket sleeve; `armR`/`armL` are children of `gun` (move with recoil, reload, knife/grenade dips). Per-weapon grip/foregrip positions in `HANDS`, applied by `placeArms(k)` from `applySkin`.
